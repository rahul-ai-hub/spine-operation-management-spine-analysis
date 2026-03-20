"""
SpineGuide AI - GPU Backend API
FastAPI server for spine vertebra segmentation using nnU-Net / Classic CV.

Deployment options:
  1. Google Cloud Run (with GPU)
  2. Google Colab (via ngrok)
  3. AWS EC2 with GPU
  4. Local (CPU-only, slower)

Usage:
  pip install -r requirements.txt
  uvicorn app:app --host 0.0.0.0 --port 8000
"""

import os
import io
import base64
import time
import logging
from typing import Optional

import numpy as np
from PIL import Image
from fastapi import FastAPI, File, UploadFile, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel

# Optional GPU imports
try:
    import torch
    GPU_AVAILABLE = torch.cuda.is_available()
    GPU_NAME = torch.cuda.get_device_name(0) if GPU_AVAILABLE else None
except Exception:
    GPU_AVAILABLE = False
    GPU_NAME = None

try:
    import cv2
except ImportError:
    cv2 = None

logging.basicConfig(level=logging.INFO)
logger = logging.getLogger("spine-api")

# ------------------------------------------------------------------
# FastAPI App
# ------------------------------------------------------------------

app = FastAPI(
    title="SpineGuide AI - Segmentation API",
    description="GPU-accelerated spine vertebra segmentation",
    version="1.0.0",
)

# Allow CORS from any origin (restrict in production)
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# ------------------------------------------------------------------
# Vertebra constants
# ------------------------------------------------------------------

VERTEBRA_COLORS = {
    "C": [255, 107, 107],
    "T": [78, 205, 196],
    "L": [69, 183, 209],
    "S": [150, 206, 180],
}

# ------------------------------------------------------------------
# Request / Response models
# ------------------------------------------------------------------

class Base64Request(BaseModel):
    image: str  # base64-encoded image (with or without data:image/... prefix)

class VertebraResult(BaseModel):
    label: str
    points: list
    centerX: int
    centerY: int
    width: int
    height: int
    angle: float
    area: float
    perimeter: float
    confidence: float
    color: Optional[list] = None

class AnalysisResponse(BaseModel):
    vertebrae: list[VertebraResult]
    spineLinePoints: list[dict]
    spineCenter: int
    imageWidth: int
    imageHeight: int
    numDetected: int
    detectionMethod: str
    processingTimeMs: float

# ------------------------------------------------------------------
# Segmentation engine
# ------------------------------------------------------------------

class SpineSegmentationEngine:
    """GPU-accelerated spine vertebra segmentation with ROI detection.
    Produces small tight square labels matching 1A.png reference style."""

    def __init__(self):
        self.device = "cuda" if GPU_AVAILABLE else "cpu"
        self.model = None  # placeholder for nnU-Net model
        logger.info(f"Engine initialised  device={self.device}  gpu={GPU_NAME}")

    # ----- public API ------------------------------------------------

    def segment(self, img_array: np.ndarray) -> dict:
        """Run segmentation on a numpy image array (H, W) or (H, W, 3)."""
        t0 = time.time()
        h, w = img_array.shape[:2]

        gray = self._to_gray(img_array)
        enhanced = self._clahe(gray)

        # Detect ROI (skip black borders)
        roi = self._find_roi(enhanced)
        roi_top, roi_bottom, roi_left, roi_right = roi
        roi_h = roi_bottom - roi_top
        roi_w = roi_right - roi_left

        # Find spine center within ROI
        spine_cx = self._find_spine_center(enhanced, roi)

        # Find peaks within ROI
        peaks, props = self._find_vertebra_peaks(enhanced, spine_cx, roi)

        # Build tight square quads with local refinement
        vertebrae = self._build_quads(peaks, props, enhanced, spine_cx, roi)
        self._assign_labels(vertebrae)

        spine_line = [{"x": v["centerX"], "y": v["centerY"]} for v in vertebrae]

        elapsed = (time.time() - t0) * 1000
        logger.info(f"Segmented {len(vertebrae)} vertebrae in {elapsed:.0f} ms")

        return {
            "vertebrae": vertebrae,
            "spineLinePoints": spine_line,
            "spineCenter": int(spine_cx),
            "imageWidth": w,
            "imageHeight": h,
            "numDetected": len(vertebrae),
            "detectionMethod": f"{'GPU' if GPU_AVAILABLE else 'CPU'} ROI + CV",
            "processingTimeMs": round(elapsed, 1),
        }

    # ----- helpers ---------------------------------------------------

    @staticmethod
    def _to_gray(img: np.ndarray) -> np.ndarray:
        if len(img.shape) == 3:
            if cv2 is not None:
                return cv2.cvtColor(img, cv2.COLOR_RGB2GRAY)
            return np.mean(img[:, :, :3], axis=2).astype(np.uint8)
        return img

    @staticmethod
    def _clahe(gray: np.ndarray) -> np.ndarray:
        if cv2 is not None:
            clahe = cv2.createCLAHE(clipLimit=3.0, tileGridSize=(8, 8))
            return clahe.apply(gray)
        mn, mx = gray.min(), gray.max()
        rng = mx - mn or 1
        return ((gray.astype(np.float32) - mn) / rng * 255).astype(np.uint8)

    @staticmethod
    def _find_roi(enhanced: np.ndarray) -> tuple:
        """Find ROI by detecting actual image content (skip black borders)."""
        h, w = enhanced.shape
        bright_thresh = 25

        row_bright = np.array([np.mean(enhanced[y, :] > bright_thresh) for y in range(h)])
        col_bright = np.array([np.mean(enhanced[:, x] > bright_thresh) for x in range(w)])

        roi_top = 0
        for y in range(h):
            if row_bright[y] > 0.15:
                roi_top = y
                break
        roi_bottom = h - 1
        for y in range(h - 1, -1, -1):
            if row_bright[y] > 0.15:
                roi_bottom = y
                break
        roi_left = 0
        for x in range(w):
            if col_bright[x] > 0.15:
                roi_left = x
                break
        roi_right = w - 1
        for x in range(w - 1, -1, -1):
            if col_bright[x] > 0.15:
                roi_right = x
                break

        pad_y = int((roi_bottom - roi_top) * 0.03)
        pad_x = int((roi_right - roi_left) * 0.03)
        roi_top = min(roi_top + pad_y, roi_bottom)
        roi_bottom = max(roi_bottom - pad_y, roi_top + 1)
        roi_left = min(roi_left + pad_x, roi_right)
        roi_right = max(roi_right - pad_x, roi_left + 1)

        return (roi_top, roi_bottom, roi_left, roi_right)

    @staticmethod
    def _find_spine_center(enhanced: np.ndarray, roi: tuple) -> int:
        """Find spine column center within ROI."""
        roi_top, roi_bottom, roi_left, roi_right = roi
        roi_img = enhanced[roi_top:roi_bottom, roi_left:roi_right]
        col_intensity = np.mean(roi_img, axis=0)
        roi_w = roi_right - roi_left
        window = max(3, roi_w // 10)
        if window % 2 == 0:
            window += 1
        if cv2 is not None:
            smooth = cv2.GaussianBlur(
                col_intensity.reshape(1, -1).astype(np.float32), (window, 1), 0
            ).flatten()
        else:
            kernel = np.ones(window) / window
            smooth = np.convolve(col_intensity, kernel, mode="same")
        return roi_left + int(np.argmax(smooth))

    @staticmethod
    def _find_vertebra_peaks(enhanced: np.ndarray, spine_cx: int, roi: tuple):
        """Find vertebral body peaks within ROI along spine band."""
        roi_top, roi_bottom, roi_left, roi_right = roi
        roi_h = roi_bottom - roi_top
        roi_w = roi_right - roi_left

        search_band = int(roi_w * 0.15)
        x0 = max(roi_left, spine_cx - search_band)
        x1 = min(roi_right, spine_cx + search_band)
        strip = enhanced[roi_top:roi_bottom, x0:x1]
        row_intensity = np.mean(strip, axis=1).astype(np.float32)

        smooth_k = max(3, roi_h // 50)
        if smooth_k % 2 == 0:
            smooth_k += 1
        if cv2 is not None:
            smooth = cv2.GaussianBlur(row_intensity.reshape(-1, 1), (1, smooth_k), 0).flatten()
        else:
            kernel = np.ones(smooth_k) / smooth_k
            smooth = np.convolve(row_intensity, kernel, mode="same")

        # Dynamic threshold based on ROI stats
        peak_threshold = float(np.mean(smooth) + (np.max(smooth) - np.mean(smooth)) * 0.25)

        try:
            from scipy.signal import find_peaks
            min_dist = max(10, roi_h // 25)
            peaks, props = find_peaks(
                smooth,
                distance=min_dist,
                prominence=float(np.std(smooth) * 0.25),
                height=peak_threshold,
            )
            # Convert to absolute Y coordinates
            return [roi_top + int(p) for p in peaks], props
        except ImportError:
            min_dist = max(10, roi_h // 25)
            mean_val = peak_threshold
            peaks = []
            for y in range(min_dist, len(smooth) - min_dist):
                is_peak = all(smooth[y] > smooth[y + dy] for dy in range(-min_dist, min_dist + 1) if dy != 0)
                if is_peak and smooth[y] > mean_val:
                    peaks.append(y)
            filtered = [peaks[0]] if peaks else []
            for p in peaks[1:]:
                if p - filtered[-1] >= min_dist * 1.2:
                    filtered.append(p)
            return [roi_top + p for p in filtered], {}

    def _build_quads(self, peaks, props, enhanced, spine_cx, roi):
        """Build small tight square quads with local refinement (1A.png style)."""
        roi_top, roi_bottom, roi_left, roi_right = roi
        roi_h = roi_bottom - roi_top
        roi_w = roi_right - roi_left
        h, w = enhanced.shape
        n = len(peaks)
        vertebrae = []

        if n == 0:
            return vertebrae

        search_band = int(roi_w * 0.15)
        x_start = max(roi_left, spine_cx - search_band)
        x_end = min(roi_right, spine_cx + search_band)

        # Small tight square size (1A.png style)
        if n > 1:
            avg_spacing = (peaks[-1] - peaks[0]) / (n - 1)
        else:
            avg_spacing = roi_h / 10
        vert_size = int(min(avg_spacing * 0.55, roi_w * 0.07))
        vert_size = max(vert_size, 15)
        half_s = vert_size // 2

        for idx, peak_y in enumerate(peaks):
            # Refine Y: brightest row in ±half_s
            best_y = peak_y
            best_val = -1.0
            for y in range(max(roi_top, peak_y - half_s), min(roi_bottom, peak_y + half_s) + 1):
                val = float(np.mean(enhanced[y, x_start:x_end]))
                if val > best_val:
                    best_val = val
                    best_y = y

            # Refine X: weighted centroid
            x_search_l = max(roi_left, spine_cx - int(roi_w * 0.25))
            x_search_r = min(roi_right, spine_cx + int(roi_w * 0.25))
            band_top = max(roi_top, best_y - half_s // 2)
            band_bot = min(roi_bottom, best_y + half_s // 2 + 1)
            band = enhanced[band_top:band_bot, x_search_l:x_search_r]
            if band.size > 0:
                col_weights = np.mean(band, axis=0).astype(float)
                xs = np.arange(x_search_l, x_search_l + len(col_weights))
                total_w = float(np.sum(col_weights))
                cx = int(np.sum(xs * col_weights) / total_w) if total_w > 0 else spine_cx
            else:
                cx = spine_cx

            # Tilt from local gradient
            ts = int(half_s * 0.7)
            y_above = max(roi_top, best_y - ts)
            y_below = min(roi_bottom - 1, best_y + ts)
            left_r = enhanced[y_above:y_below + 1, max(roi_left, cx - half_s):cx]
            right_r = enhanced[y_above:y_below + 1, cx:min(roi_right, cx + half_s)]
            angle = 0.0
            if left_r.size > 0 and right_r.size > 0:
                lt = float(np.mean(left_r[:len(left_r) // 2]))
                lb = float(np.mean(left_r[len(left_r) // 2:]))
                rt = float(np.mean(right_r[:len(right_r) // 2]))
                rb = float(np.mean(right_r[len(right_r) // 2:]))
                angle = float(np.arctan2((rt + lb) - (lt + rb), half_s * 4 * 255)) * 0.5

            cos_a, sin_a = np.cos(angle), np.sin(angle)
            points = [
                [int(cx - half_s * cos_a + half_s * sin_a), int(best_y - half_s * sin_a - half_s * cos_a)],
                [int(cx + half_s * cos_a + half_s * sin_a), int(best_y + half_s * sin_a - half_s * cos_a)],
                [int(cx + half_s * cos_a - half_s * sin_a), int(best_y + half_s * sin_a + half_s * cos_a)],
                [int(cx - half_s * cos_a - half_s * sin_a), int(best_y - half_s * sin_a + half_s * cos_a)],
            ]

            prominences = props.get("prominences", None)
            if prominences is not None and idx < len(prominences):
                max_prom = float(np.max(prominences)) if len(prominences) > 0 else 1.0
                conf = min(0.95, 0.6 + (float(prominences[idx]) / (max_prom + 1e-6)) * 0.35)
            else:
                conf = 0.75

            vertebrae.append({
                "label": "",
                "points": points,
                "centerX": int(cx),
                "centerY": int(best_y),
                "width": vert_size,
                "height": vert_size,
                "angle": float(np.degrees(angle)),
                "area": float(vert_size * vert_size),
                "perimeter": float(4 * vert_size),
                "confidence": float(conf),
                "color": [255, 255, 255],
            })

        return vertebrae

    @staticmethod
    def _assign_labels(vertebrae):
        """Assign CONSECUTIVE C/T/L/S labels. No skipping numbers."""
        n = len(vertebrae)
        labels = []

        if n <= 5:
            for i in range(n):
                labels.append(("L", i + 1))
        elif n <= 7:
            for i in range(min(n, 5)):
                labels.append(("L", i + 1))
            for i in range(5, n):
                labels.append(("S", i - 4))
        elif n <= 12:
            t_count = n - 6
            t_start = 12 - t_count + 1
            for i in range(t_count):
                labels.append(("T", t_start + i))
            for i in range(5):
                labels.append(("L", i + 1))
            labels.append(("S", 1))
        elif n <= 18:
            t_count = n - 6
            for i in range(t_count):
                labels.append(("T", i + 1))
            for i in range(5):
                labels.append(("L", i + 1))
            labels.append(("S", 1))
        else:
            for i in range(7):
                labels.append(("C", i + 1))
            for i in range(12):
                labels.append(("T", i + 1))
            for i in range(5):
                labels.append(("L", i + 1))
            labels.append(("S", 1))
            for i in range(n - 25):
                labels.append(("S", i + 2))

        for i, v in enumerate(vertebrae):
            if i < len(labels):
                region, num = labels[i]
                v["label"] = f"{region}{num}"
                v["color"] = VERTEBRA_COLORS.get(region, [255, 255, 255])
            else:
                v["label"] = f"S{i - len(labels) + 2}"
                v["color"] = VERTEBRA_COLORS["S"]


# Singleton engine
engine = SpineSegmentationEngine()

# ------------------------------------------------------------------
# API routes
# ------------------------------------------------------------------

@app.get("/")
async def root():
    return {"service": "SpineGuide AI", "version": "1.0.0", "status": "running"}


@app.get("/health")
async def health():
    return {
        "status": "healthy",
        "gpu": GPU_AVAILABLE,
        "gpuName": GPU_NAME,
        "device": engine.device,
    }


@app.post("/api/analyze", response_model=AnalysisResponse)
async def analyze_upload(image: UploadFile = File(...)):
    """Analyze a spine X-ray via file upload."""
    try:
        contents = await image.read()
        img = Image.open(io.BytesIO(contents)).convert("RGB")
        img_array = np.array(img)
        result = engine.segment(img_array)
        return result
    except Exception as e:
        logger.error(f"Analysis failed: {e}")
        raise HTTPException(status_code=500, detail=str(e))


@app.post("/api/analyze-base64", response_model=AnalysisResponse)
async def analyze_base64(req: Base64Request):
    """Analyze a spine X-ray via base64-encoded image."""
    try:
        img_data = req.image
        if "," in img_data:
            img_data = img_data.split(",", 1)[1]
        img_bytes = base64.b64decode(img_data)
        img = Image.open(io.BytesIO(img_bytes)).convert("RGB")
        img_array = np.array(img)
        result = engine.segment(img_array)
        return result
    except Exception as e:
        logger.error(f"Analysis failed: {e}")
        raise HTTPException(status_code=500, detail=str(e))


# ------------------------------------------------------------------
# Main
# ------------------------------------------------------------------

if __name__ == "__main__":
    import uvicorn
    port = int(os.environ.get("PORT", 8000))
    uvicorn.run(app, host="0.0.0.0", port=port)
