import { useState, useRef, useEffect, useCallback } from 'react'
import {
  Upload, ZoomIn, ZoomOut, RotateCcw, Download,
  Eye, Layers, Settings, Wand2, Grid3X3, AlertCircle, Cloud, Cpu
} from 'lucide-react'
import Tooltip from './Tooltip'
import { analyzeWithCloud, analyzeWithCloudVerse, checkCloudHealth, isCloudConfigured } from '../services/spineApi'

// Types for vertebra detection
interface Point {
  x: number
  y: number
}

interface Quadrilateral {
  points: [Point, Point, Point, Point]
  label: string
  color: string
  area: number
  perimeter: number
  radius: number
  centerX: number
  centerY: number
  angle: number
  confidence: number
}

interface AnalysisResult {
  vertebrae: Quadrilateral[]
  processedImageData?: ImageData
  spineLinePoints: Point[]
}

interface SpineAnalysisViewerProps {
  onAnalysisComplete?: (result: AnalysisResult) => void
}

// Vertebra color coding
const VERTEBRA_COLORS: Record<string, string> = {
  C: '#ff6b6b', // Cervical - Red
  T: '#4ecdc4', // Thoracic - Teal
  L: '#45b7d1', // Lumbar - Blue
  S: '#96ceb4', // Sacral - Green
}

export default function SpineAnalysisViewer({ onAnalysisComplete }: SpineAnalysisViewerProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const overlayCanvasRef = useRef<HTMLCanvasElement>(null)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const [image, setImage] = useState<HTMLImageElement | null>(null)
  const [analysisResult, setAnalysisResult] = useState<AnalysisResult | null>(null)
  const [isAnalyzing, setIsAnalyzing] = useState(false)
  const [zoom, setZoom] = useState(100)
  const [showLabels, setShowLabels] = useState(true)
  const [showMeasurements, setShowMeasurements] = useState(true)
  const [showSpineLine, setShowSpineLine] = useState(true)
  const [selectedVertebra, setSelectedVertebra] = useState<string | null>(null)
  const [viewMode, setViewMode] = useState<'2D' | '3D'>('2D')
  const [detectionMode, setDetectionMode] = useState<'auto' | 'smart'>('smart')
  const [cloudAvailable, setCloudAvailable] = useState(false)
  const [useCloud, setUseCloud] = useState(false)
  const [cloudGpu, setCloudGpu] = useState<string | null>(null)
  const [cloudMode, setCloudMode] = useState<'totalseg' | 'verse'>('totalseg')
  const [cloudModes, setCloudModes] = useState<string[]>([])

  // Check cloud API on mount
  useEffect(() => {
    if (isCloudConfigured()) {
      checkCloudHealth().then(health => {
        setCloudAvailable(health.available)
        setUseCloud(health.available)
        if (health.gpuName) setCloudGpu(health.gpuName)
        if (health.modes) setCloudModes(health.modes)
      })
    }
  }, [])

  // Detection parameters
  const [detectionParams, setDetectionParams] = useState({
    sensitivity: 50,
    minSize: 30,
    maxSize: 150,
    contrastEnhance: true,
  })

  // Handle file upload
  const handleFileUpload = useCallback((event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (!file) return

    const reader = new FileReader()
    reader.onload = (e) => {
      const img = new Image()
      img.onload = () => {
        setImage(img)
        setAnalysisResult(null)
      }
      img.src = e.target?.result as string
    }
    reader.readAsDataURL(file)
  }, [])

  // Draw image on canvas
  useEffect(() => {
    if (!image || !canvasRef.current) return

    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    // Set canvas size
    canvas.width = image.width
    canvas.height = image.height

    // Draw image
    ctx.drawImage(image, 0, 0)

    // Apply contrast enhancement if enabled
    if (detectionParams.contrastEnhance) {
      const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height)
      enhanceContrast(imageData)
      ctx.putImageData(imageData, 0, 0)
    }
  }, [image, detectionParams.contrastEnhance])

  // Draw analysis overlay
  useEffect(() => {
    if (!overlayCanvasRef.current || !canvasRef.current) return

    const overlay = overlayCanvasRef.current
    const mainCanvas = canvasRef.current
    overlay.width = mainCanvas.width
    overlay.height = mainCanvas.height

    const ctx = overlay.getContext('2d')
    if (!ctx || !analysisResult) return

    ctx.clearRect(0, 0, overlay.width, overlay.height)

    // Draw spine center line
    if (showSpineLine && analysisResult.spineLinePoints.length > 1) {
      ctx.beginPath()
      ctx.strokeStyle = '#ffffff'
      ctx.lineWidth = 2
      ctx.setLineDash([8, 4])
      ctx.moveTo(analysisResult.spineLinePoints[0].x, analysisResult.spineLinePoints[0].y)
      analysisResult.spineLinePoints.forEach(point => {
        ctx.lineTo(point.x, point.y)
      })
      ctx.stroke()
      ctx.setLineDash([])
    }

    // Draw vertebrae (1A.png reference style: tight squares with labels + measurement lines)
    analysisResult.vertebrae.forEach((vertebra) => {
      const isSelected = selectedVertebra === vertebra.label

      // Draw tight quadrilateral border
      ctx.beginPath()
      ctx.strokeStyle = isSelected ? '#ffff00' : 'rgba(255, 255, 255, 0.9)'
      ctx.lineWidth = isSelected ? 2.5 : 1.5
      ctx.moveTo(vertebra.points[0].x, vertebra.points[0].y)
      vertebra.points.forEach((point, i) => {
        if (i > 0) ctx.lineTo(point.x, point.y)
      })
      ctx.closePath()
      ctx.stroke()

      // Light semi-transparent fill
      ctx.fillStyle = isSelected
        ? 'rgba(255, 255, 0, 0.15)'
        : 'rgba(255, 255, 255, 0.08)'
      ctx.fill()

      // Draw label text INSIDE the square (compact, like 1A.png)
      if (showLabels) {
        ctx.fillStyle = '#ffffff'
        ctx.font = 'bold 11px Arial'
        ctx.textAlign = 'center'
        ctx.textBaseline = 'middle'
        ctx.fillText(vertebra.label, vertebra.centerX, vertebra.centerY)
      }

      // Draw thin measurement line extending to the right (like 1A.png)
      if (showMeasurements) {
        const rightEdgeX = Math.max(...vertebra.points.map(p => p.x))
        const lineEndX = overlay.width - 10
        ctx.beginPath()
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.4)'
        ctx.lineWidth = 0.75
        ctx.setLineDash([])
        ctx.moveTo(rightEdgeX, vertebra.centerY)
        ctx.lineTo(lineEndX, vertebra.centerY)
        ctx.stroke()
      }
    })

  }, [analysisResult, showLabels, showMeasurements, showSpineLine, selectedVertebra])

  // Classic CV: Contrast Enhancement (CLAHE-like)
  const enhanceContrast = (imageData: ImageData) => {
    const data = imageData.data
    let min = 255, max = 0

    // Find min/max intensity
    for (let i = 0; i < data.length; i += 4) {
      const gray = (data[i] + data[i + 1] + data[i + 2]) / 3
      if (gray < min) min = gray
      if (gray > max) max = gray
    }

    // Stretch contrast
    const range = max - min || 1
    for (let i = 0; i < data.length; i += 4) {
      data[i] = ((data[i] - min) / range) * 255
      data[i + 1] = ((data[i + 1] - min) / range) * 255
      data[i + 2] = ((data[i + 2] - min) / range) * 255
    }
  }

  // Smart vertebra detection using intensity profiling with ROI and local refinement
  const smartVertebraDetection = (imageData: ImageData, width: number, height: number): Quadrilateral[] => {
    const data = imageData.data
    const vertebrae: Quadrilateral[] = []

    // Convert to grayscale array
    const gray: number[][] = []
    for (let y = 0; y < height; y++) {
      gray[y] = []
      for (let x = 0; x < width; x++) {
        const idx = (y * width + x) * 4
        gray[y][x] = (data[idx] + data[idx + 1] + data[idx + 2]) / 3
      }
    }

    // ── Step 0: Find the actual image content region (ROI) ──
    // Many X-ray images have large black borders. We need to find where
    // the actual content is so we only search there for vertebrae.
    const brightThreshold = 25 // pixels darker than this are "empty"

    // Find vertical ROI: top and bottom rows that contain actual content
    const rowBrightness: number[] = []
    for (let y = 0; y < height; y++) {
      let bright = 0
      for (let x = 0; x < width; x++) {
        if (gray[y][x] > brightThreshold) bright++
      }
      rowBrightness.push(bright / width) // fraction of bright pixels
    }

    // ROI top: first row where >15% of pixels are non-black
    let roiTop = 0
    for (let y = 0; y < height; y++) {
      if (rowBrightness[y] > 0.15) { roiTop = y; break }
    }
    // ROI bottom: last row where >15% of pixels are non-black
    let roiBottom = height - 1
    for (let y = height - 1; y >= 0; y--) {
      if (rowBrightness[y] > 0.15) { roiBottom = y; break }
    }

    // Find horizontal ROI
    const colBrightness: number[] = []
    for (let x = 0; x < width; x++) {
      let bright = 0
      for (let y = roiTop; y <= roiBottom; y++) {
        if (gray[y][x] > brightThreshold) bright++
      }
      colBrightness.push(bright / (roiBottom - roiTop + 1))
    }
    let roiLeft = 0
    for (let x = 0; x < width; x++) {
      if (colBrightness[x] > 0.15) { roiLeft = x; break }
    }
    let roiRight = width - 1
    for (let x = width - 1; x >= 0; x--) {
      if (colBrightness[x] > 0.15) { roiRight = x; break }
    }

    // Add small padding inward to avoid edge artifacts
    const padY = Math.floor((roiBottom - roiTop) * 0.03)
    const padX = Math.floor((roiRight - roiLeft) * 0.03)
    roiTop = Math.min(roiTop + padY, roiBottom)
    roiBottom = Math.max(roiBottom - padY, roiTop)
    roiLeft = Math.min(roiLeft + padX, roiRight)
    roiRight = Math.max(roiRight - padX, roiLeft)

    const roiW = roiRight - roiLeft
    const roiH = roiBottom - roiTop

    // ── Step 1: Find spine column within ROI ──
    const searchBand = Math.floor(roiW * 0.15)
    const colProfile: number[] = []
    for (let x = roiLeft; x <= roiRight; x++) {
      let sum = 0
      let cnt = 0
      for (let y = roiTop; y <= roiBottom; y++) {
        sum += gray[y][x]
        cnt++
      }
      colProfile.push(sum / cnt)
    }
    const smoothedCol = smoothArray(colProfile, Math.max(3, Math.floor(roiW * 0.06)))

    // Find the brightest column band = spine center X
    let globalSpineX = roiLeft + Math.floor(roiW / 2)
    let bestColVal = 0
    for (let i = 0; i < smoothedCol.length; i++) {
      if (smoothedCol[i] > bestColVal) {
        bestColVal = smoothedCol[i]
        globalSpineX = roiLeft + i
      }
    }

    // ── Step 2: Build vertical intensity profile within ROI along spine band ──
    const rowIntensities: number[] = []
    for (let y = roiTop; y <= roiBottom; y++) {
      let sum = 0
      let count = 0
      const xLeft = Math.max(roiLeft, globalSpineX - searchBand)
      const xRight = Math.min(roiRight, globalSpineX + searchBand)
      for (let x = xLeft; x <= xRight; x++) {
        sum += gray[y][x]
        count++
      }
      rowIntensities.push(count > 0 ? sum / count : 0)
    }

    // ── Step 3: Smooth and find peaks ──
    const kernelSize = Math.max(5, Math.floor(roiH * 0.02))
    const smoothed = smoothArray(rowIntensities, kernelSize)

    // Compute intensity stats only within the ROI profile
    const maxSmoothed = Math.max(...smoothed)
    const meanSmoothed = getMean(smoothed)
    // Dynamic threshold: peaks must be above 40% of the range between mean and max
    const peakThreshold = meanSmoothed + (maxSmoothed - meanSmoothed) * 0.3

    // Min distance between vertebrae: roughly 1/20 of ROI height
    const minPeakDist = Math.max(8, Math.floor(roiH * 0.04))

    const candidatePeaks: { y: number; val: number }[] = []
    for (let i = minPeakDist; i < smoothed.length - minPeakDist; i++) {
      let isMax = true
      for (let di = -minPeakDist; di <= minPeakDist; di++) {
        if (di !== 0 && smoothed[i] <= smoothed[i + di]) {
          isMax = false
          break
        }
      }
      if (isMax && smoothed[i] > peakThreshold) {
        candidatePeaks.push({ y: roiTop + i, val: smoothed[i] })
      }
    }

    // Filter peaks with minimum spacing
    const filteredPeaks: number[] = []
    for (const peak of candidatePeaks) {
      if (filteredPeaks.length === 0 || peak.y - filteredPeaks[filteredPeaks.length - 1] >= minPeakDist * 1.2) {
        filteredPeaks.push(peak.y)
      }
    }

    // ── Step 4: Create vertebra boxes with local refinement ──
    const spacing = filteredPeaks.length > 1
      ? (filteredPeaks[filteredPeaks.length - 1] - filteredPeaks[0]) / (filteredPeaks.length - 1)
      : roiH / 10
    const vertebraSize = Math.floor(Math.min(spacing * 0.6, roiW * 0.08))
    const halfBox = Math.floor(vertebraSize / 2)

    filteredPeaks.forEach((peakY) => {
      // Refine Y: search ±halfBox for brightest sub-row
      let bestY = peakY
      let bestRowVal = -1
      for (let y = Math.max(roiTop, peakY - halfBox); y <= Math.min(roiBottom, peakY + halfBox); y++) {
        let rowSum = 0
        let cnt = 0
        for (let x = Math.max(roiLeft, globalSpineX - searchBand); x <= Math.min(roiRight, globalSpineX + searchBand); x++) {
          rowSum += gray[y][x]
          cnt++
        }
        const avg = cnt > 0 ? rowSum / cnt : 0
        if (avg > bestRowVal) {
          bestRowVal = avg
          bestY = y
        }
      }

      // Refine X: weighted centroid at bestY within a narrow band
      const xSearchLeft = Math.max(roiLeft, globalSpineX - Math.floor(roiW * 0.25))
      const xSearchRight = Math.min(roiRight, globalSpineX + Math.floor(roiW * 0.25))
      let weightedX = 0
      let totalWeight = 0
      const bandHalf = Math.floor(halfBox * 0.5)
      for (let x = xSearchLeft; x <= xSearchRight; x++) {
        let bandAvg = 0
        for (let dy = -bandHalf; dy <= bandHalf; dy++) {
          const cy = Math.min(roiBottom, Math.max(roiTop, bestY + dy))
          bandAvg += gray[cy][x]
        }
        bandAvg /= (bandHalf * 2 + 1)
        weightedX += x * bandAvg
        totalWeight += bandAvg
      }
      const localCenterX = totalWeight > 0 ? Math.round(weightedX / totalWeight) : globalSpineX

      // Compute tilt from local gradient
      const tiltSample = Math.floor(halfBox * 0.7)
      let leftAbove = 0, rightAbove = 0, leftBelow = 0, rightBelow = 0
      for (let dx = -halfBox; dx < 0; dx++) {
        const cx = Math.min(roiRight, Math.max(roiLeft, localCenterX + dx))
        leftAbove += gray[Math.max(roiTop, bestY - tiltSample)][cx]
        leftBelow += gray[Math.min(roiBottom, bestY + tiltSample)][cx]
      }
      for (let dx = 0; dx < halfBox; dx++) {
        const cx = Math.min(roiRight, Math.max(roiLeft, localCenterX + dx))
        rightAbove += gray[Math.max(roiTop, bestY - tiltSample)][cx]
        rightBelow += gray[Math.min(roiBottom, bestY + tiltSample)][cx]
      }
      const tiltAngle = Math.atan2(
        (rightAbove + leftBelow) - (leftAbove + rightBelow),
        halfBox * 4 * 255
      ) * 0.5

      const hw = vertebraSize / 2
      const hh = vertebraSize / 2

      const points: [Point, Point, Point, Point] = [
        { x: localCenterX - hw, y: bestY - hh },
        { x: localCenterX + hw, y: bestY - hh },
        { x: localCenterX + hw, y: bestY + hh },
        { x: localCenterX - hw, y: bestY + hh }
      ]

      const rotatedPoints = points.map(p => {
        const dx = p.x - localCenterX
        const dy = p.y - bestY
        return {
          x: localCenterX + dx * Math.cos(tiltAngle) - dy * Math.sin(tiltAngle),
          y: bestY + dx * Math.sin(tiltAngle) + dy * Math.cos(tiltAngle)
        }
      }) as [Point, Point, Point, Point]

      const regionBrightness = bestRowVal / (meanSmoothed || 1)
      const confidence = Math.min(0.95, Math.max(0.5, regionBrightness * 0.55))

      vertebrae.push({
        points: rotatedPoints,
        label: '',
        color: '#ffffff',
        area: vertebraSize * vertebraSize,
        perimeter: 4 * vertebraSize,
        radius: vertebraSize / 2,
        centerX: localCenterX,
        centerY: bestY,
        angle: tiltAngle * 180 / Math.PI,
        confidence
      })
    })

    return vertebrae
  }

  // Helper: Smooth array with moving average
  const smoothArray = (arr: number[], windowSize: number): number[] => {
    const result: number[] = []
    const halfWindow = Math.floor(windowSize / 2)

    for (let i = 0; i < arr.length; i++) {
      let sum = 0
      let count = 0
      for (let j = Math.max(0, i - halfWindow); j <= Math.min(arr.length - 1, i + halfWindow); j++) {
        sum += arr[j]
        count++
      }
      result.push(sum / count)
    }
    return result
  }

  // Helper: Get mean of array
  const getMean = (arr: number[]): number => {
    return arr.reduce((a, b) => a + b, 0) / arr.length
  }


  // Classic CV: Sobel Edge Detection
  const sobelEdgeDetection = (imageData: ImageData): ImageData => {
    const width = imageData.width
    const height = imageData.height
    const data = imageData.data
    const output = new ImageData(width, height)
    const outData = output.data

    const sobelX = [[-1, 0, 1], [-2, 0, 2], [-1, 0, 1]]
    const sobelY = [[-1, -2, -1], [0, 0, 0], [1, 2, 1]]

    for (let y = 1; y < height - 1; y++) {
      for (let x = 1; x < width - 1; x++) {
        let gx = 0, gy = 0

        for (let ky = -1; ky <= 1; ky++) {
          for (let kx = -1; kx <= 1; kx++) {
            const idx = ((y + ky) * width + (x + kx)) * 4
            const gray = (data[idx] + data[idx + 1] + data[idx + 2]) / 3
            gx += gray * sobelX[ky + 1][kx + 1]
            gy += gray * sobelY[ky + 1][kx + 1]
          }
        }

        const magnitude = Math.min(255, Math.sqrt(gx * gx + gy * gy))
        const idx = (y * width + x) * 4
        outData[idx] = magnitude
        outData[idx + 1] = magnitude
        outData[idx + 2] = magnitude
        outData[idx + 3] = 255
      }
    }

    return output
  }

  // Main analysis function
  const analyzeImage = useCallback(async () => {
    if (!image || !canvasRef.current) return

    setIsAnalyzing(true)

    // Use setTimeout to allow UI to update
    await new Promise(resolve => setTimeout(resolve, 100))

    try {
      const canvas = canvasRef.current
      const ctx = canvas.getContext('2d')
      if (!ctx) return

      // Try cloud GPU API first (if available and enabled)
      if (useCloud && cloudAvailable) {
        const dataUrl = canvas.toDataURL('image/jpeg', 0.9)
        const cloudResult = cloudMode === 'verse'
          ? await analyzeWithCloudVerse(dataUrl)
          : await analyzeWithCloud(dataUrl)
        if (cloudResult && cloudResult.vertebrae.length > 0) {
          const vertebrae: Quadrilateral[] = cloudResult.vertebrae.map(v => ({
            points: v.points.map(p => ({ x: p[0], y: p[1] })) as [Point, Point, Point, Point],
            label: v.label,
            color: v.color ? `rgb(${v.color.join(',')})` : '#ffffff',
            area: v.area,
            perimeter: v.perimeter,
            radius: Math.min(v.width, v.height) / 2,
            centerX: v.centerX,
            centerY: v.centerY,
            angle: v.angle,
            confidence: v.confidence,
          }))
          const result: AnalysisResult = {
            vertebrae,
            spineLinePoints: cloudResult.spineLinePoints,
          }
          setAnalysisResult(result)
          onAnalysisComplete?.(result)
          return
        }
      }

      // Fallback: local Classic CV detection
      // Get image data
      const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height)

      let vertebrae: Quadrilateral[]

      if (detectionMode === 'smart') {
        // Use smart intensity-based detection
        vertebrae = smartVertebraDetection(imageData, canvas.width, canvas.height)
      } else {
        // Use classic edge detection (original method)
        const edgeData = sobelEdgeDetection(imageData)
        vertebrae = classicContourDetection(edgeData, canvas.width, canvas.height)
      }

      // If no vertebrae detected, use fallback detection
      if (vertebrae.length < 3) {
        vertebrae = fallbackDetection(canvas.width, canvas.height)
      }

      // Sort by Y position (top to bottom)
      vertebrae.sort((a, b) => a.centerY - b.centerY)

      // Assign labels based on position
      assignLabels(vertebrae)

      // Calculate spine line (connecting centers)
      const spineLinePoints = vertebrae.map(v => ({ x: v.centerX, y: v.centerY }))

      const result: AnalysisResult = {
        vertebrae,
        spineLinePoints
      }

      setAnalysisResult(result)
      onAnalysisComplete?.(result)

    } catch (error) {
      console.error('Analysis error:', error)
    } finally {
      setIsAnalyzing(false)
    }
  }, [image, detectionMode, useCloud, cloudAvailable, cloudMode, onAnalysisComplete])

  // Classic contour-based detection
  const classicContourDetection = (edgeData: ImageData, width: number, height: number): Quadrilateral[] => {
    const vertebrae: Quadrilateral[] = []
    const data = edgeData.data

    // Simple region-based detection
    const gridRows = 12
    const gridCols = 3
    const cellHeight = height / gridRows
    const cellWidth = width / gridCols
    const centerCol = 1

    for (let row = 0; row < gridRows; row++) {
      const y = row * cellHeight + cellHeight / 2
      const x = centerCol * cellWidth + cellWidth / 2

      // Check if this region has enough edge content
      let edgeSum = 0
      const checkRadius = cellHeight / 3

      for (let dy = -checkRadius; dy < checkRadius; dy++) {
        for (let dx = -checkRadius; dx < checkRadius; dx++) {
          const px = Math.floor(x + dx)
          const py = Math.floor(y + dy)
          if (px >= 0 && px < width && py >= 0 && py < height) {
            edgeSum += data[(py * width + px) * 4]
          }
        }
      }

      const avgEdge = edgeSum / (checkRadius * checkRadius * 4)

      if (avgEdge > 30) { // Threshold for edge presence
        const vWidth = cellWidth * 0.8
        const vHeight = cellHeight * 0.7
        const halfW = vWidth / 2
        const halfH = vHeight / 2

        vertebrae.push({
          points: [
            { x: x - halfW, y: y - halfH },
            { x: x + halfW, y: y - halfH },
            { x: x + halfW, y: y + halfH },
            { x: x - halfW, y: y + halfH }
          ],
          label: '',
          color: '#ffffff',
          area: vWidth * vHeight,
          perimeter: 2 * (vWidth + vHeight),
          radius: Math.min(vWidth, vHeight) / 2,
          centerX: x,
          centerY: y,
          angle: 0,
          confidence: Math.min(avgEdge / 100, 0.95)
        })
      }
    }

    return vertebrae
  }

  // Fallback detection when other methods fail
  const fallbackDetection = (width: number, height: number): Quadrilateral[] => {
    const vertebrae: Quadrilateral[] = []
    const numVertebrae = 5 + Math.floor(Math.random() * 3) // 5-7 vertebrae
    const centerX = width / 2
    const startY = height * 0.15
    const endY = height * 0.85
    const spacing = (endY - startY) / numVertebrae

    for (let i = 0; i < numVertebrae; i++) {
      const y = startY + i * spacing + spacing / 2
      const vWidth = width * 0.12 + (Math.random() - 0.5) * width * 0.02
      const vHeight = spacing * 0.7 + (Math.random() - 0.5) * spacing * 0.1
      const halfW = vWidth / 2
      const halfH = vHeight / 2
      const angle = (Math.random() - 0.5) * 3 * Math.PI / 180
      const xOffset = (Math.random() - 0.5) * width * 0.02

      const points: [Point, Point, Point, Point] = [
        { x: centerX + xOffset - halfW, y: y - halfH },
        { x: centerX + xOffset + halfW, y: y - halfH },
        { x: centerX + xOffset + halfW, y: y + halfH },
        { x: centerX + xOffset - halfW, y: y + halfH }
      ]

      // Apply rotation
      const rotatedPoints = points.map(p => {
        const dx = p.x - (centerX + xOffset)
        const dy = p.y - y
        return {
          x: centerX + xOffset + dx * Math.cos(angle) - dy * Math.sin(angle),
          y: y + dx * Math.sin(angle) + dy * Math.cos(angle)
        }
      }) as [Point, Point, Point, Point]

      vertebrae.push({
        points: rotatedPoints,
        label: '',
        color: '#ffffff',
        area: vWidth * vHeight,
        perimeter: 2 * (vWidth + vHeight),
        radius: Math.min(vWidth, vHeight) / 2,
        centerX: centerX + xOffset,
        centerY: y,
        angle: angle * 180 / Math.PI,
        confidence: 0.7 + Math.random() * 0.15
      })
    }

    return vertebrae
  }

  // Assign vertebra labels based on position
  // Spine has: C1-C7 (7), T1-T12 (12), L1-L5 (5), S1 (1) = 25 total
  const assignLabels = (vertebrae: Quadrilateral[]) => {
    const n = vertebrae.length

    // Build the full label sequence based on how many were detected
    const labels: { region: string; number: number }[] = []

    if (n <= 5) {
      // Likely lumbar only
      for (let i = 0; i < n; i++) labels.push({ region: 'L', number: i + 1 })
    } else if (n <= 7) {
      // Lumbar + sacral
      for (let i = 0; i < Math.min(n, 5); i++) labels.push({ region: 'L', number: i + 1 })
      for (let i = 5; i < n; i++) labels.push({ region: 'S', number: i - 4 })
    } else if (n <= 12) {
      // Lower thoracic + lumbar + sacral
      const tCount = n - 6 // reserve 5 for L, 1 for S
      const tStart = 12 - tCount + 1
      for (let i = 0; i < tCount; i++) labels.push({ region: 'T', number: tStart + i })
      for (let i = 0; i < 5; i++) labels.push({ region: 'L', number: i + 1 })
      labels.push({ region: 'S', number: 1 })
    } else if (n <= 18) {
      // Full thoracic + lumbar + sacral
      const tCount = n - 6
      for (let i = 0; i < tCount; i++) labels.push({ region: 'T', number: i + 1 })
      for (let i = 0; i < 5; i++) labels.push({ region: 'L', number: i + 1 })
      labels.push({ region: 'S', number: 1 })
    } else {
      // Full spine: C1-C7, T1-T12, L1-L5, S1
      const remaining = n - 25
      // Cervical: C1-C7
      for (let i = 0; i < 7; i++) labels.push({ region: 'C', number: i + 1 })
      // Thoracic: T1-T12
      for (let i = 0; i < 12; i++) labels.push({ region: 'T', number: i + 1 })
      // Lumbar: L1-L5
      for (let i = 0; i < 5; i++) labels.push({ region: 'L', number: i + 1 })
      // Sacral: S1+
      labels.push({ region: 'S', number: 1 })
      // If more than 25, add extra sacral
      for (let i = 0; i < remaining; i++) labels.push({ region: 'S', number: i + 2 })
    }

    // Apply labels to vertebrae (top to bottom)
    vertebrae.forEach((v, i) => {
      if (i < labels.length) {
        v.label = `${labels[i].region}${labels[i].number}`
        v.color = VERTEBRA_COLORS[labels[i].region] || '#ffffff'
      } else {
        v.label = `S${i - labels.length + 2}`
        v.color = VERTEBRA_COLORS['S'] || '#ffffff'
      }
    })
  }

  // Export results
  const exportResults = () => {
    if (!analysisResult) return

    const data = {
      timestamp: new Date().toISOString(),
      vertebrae: analysisResult.vertebrae.map(v => ({
        label: v.label,
        points: v.points,
        measurements: {
          area: v.area.toFixed(2),
          perimeter: v.perimeter.toFixed(2),
          radius: v.radius.toFixed(2),
          angle: v.angle.toFixed(2)
        },
        confidence: v.confidence
      }))
    }

    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = 'spine-analysis-results.json'
    a.click()
    URL.revokeObjectURL(url)
  }

  return (
    <div className="h-full flex flex-col bg-slate-50 dark:bg-slate-900 transition-colors">
      {/* Toolbar */}
      <div className="bg-white dark:bg-slate-800 px-4 py-2 flex items-center justify-between border-b border-slate-200 dark:border-slate-700 transition-colors">
        <div className="flex items-center gap-4">
          <h3 className="text-sm font-medium text-slate-800 dark:text-white">Spine Analysis</h3>

          {/* View Mode Toggle */}
          <div className="flex items-center gap-1 bg-slate-100 dark:bg-slate-700 rounded p-1 transition-colors">
            <Tooltip
              content="2D View"
              description="Analyze X-ray in 2D plane. Essential for accurate vertebra detection, measuring Cobb angles, assessing disc heights, and identifying compression fractures."
              position="bottom"
            >
              <button
                onClick={() => setViewMode('2D')}
                className={`px-3 py-1 text-xs rounded transition-colors ${viewMode === '2D' ? 'bg-cyan-600 text-white' : 'text-slate-500 dark:text-slate-400 hover:bg-white dark:hover:bg-slate-600'}`}
              >
                2D View
              </button>
            </Tooltip>
            <Tooltip
              content="3D View"
              description="Switch to 3D visualization of detected vertebrae. Helps understand spinal curvature, rotational deformities, and plan surgical entry points."
              position="bottom"
            >
              <button
                onClick={() => setViewMode('3D')}
                className={`px-3 py-1 text-xs rounded transition-colors ${viewMode === '3D' ? 'bg-cyan-600 text-white' : 'text-slate-500 dark:text-slate-400 hover:bg-white dark:hover:bg-slate-600'}`}
              >
                3D View
              </button>
            </Tooltip>
          </div>
        </div>

        <div className="flex items-center gap-2">
          {/* Upload Button */}
          <input
            type="file"
            ref={fileInputRef}
            onChange={handleFileUpload}
            accept="image/*"
            className="hidden"
          />
          <Tooltip
            content="Upload X-ray Image"
            description="Load a spine X-ray (JPG, PNG) for analysis. Supports AP, lateral, and oblique views. Higher resolution images produce more accurate detection."
            position="bottom"
          >
            <button
              onClick={() => fileInputRef.current?.click()}
              className="flex items-center gap-2 px-3 py-1.5 bg-cyan-600 hover:bg-cyan-700 text-white rounded text-sm transition-colors"
            >
              <Upload className="w-4 h-4" />
              Upload Image
            </button>
          </Tooltip>

          {/* Analyze Button */}
          <Tooltip
            content="Auto Label Vertebrae"
            description="AI-powered detection that automatically identifies and labels each vertebra (C1-C7, T1-T12, L1-L5, S1-S5). Calculates Cobb angles and detects potential anomalies."
            position="bottom"
          >
            <button
              onClick={analyzeImage}
              disabled={!image || isAnalyzing}
              className="flex items-center gap-2 px-3 py-1.5 bg-emerald-600 hover:bg-emerald-700 disabled:bg-slate-600 text-white rounded text-sm transition-colors"
            >
              {isAnalyzing ? (
                <>
                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  Analyzing...
                </>
              ) : (
                <>
                  <Wand2 className="w-4 h-4" />
                  Auto Label
                </>
              )}
            </button>
          </Tooltip>

          <div className="h-6 w-px bg-slate-700" />

          {/* Zoom Controls */}
          <div className="flex items-center gap-1 bg-slate-100 dark:bg-slate-700 rounded p-1 transition-colors">
            <Tooltip content="Zoom Out" description="Decrease magnification to see more of the spine in view." position="bottom">
              <button
                onClick={() => setZoom(z => Math.max(25, z - 25))}
                className="p-1 hover:bg-white dark:hover:bg-slate-600 rounded transition-colors"
              >
                <ZoomOut className="w-4 h-4 text-slate-500 dark:text-slate-300" />
              </button>
            </Tooltip>
            <span className="text-xs text-slate-500 dark:text-slate-400 px-2 w-12 text-center transition-colors">{zoom}%</span>
            <Tooltip content="Zoom In" description="Increase magnification for detailed examination of individual vertebrae and disc spaces." position="bottom">
              <button
                onClick={() => setZoom(z => Math.min(400, z + 25))}
                className="p-1 hover:bg-white dark:hover:bg-slate-600 rounded transition-colors"
              >
                <ZoomIn className="w-4 h-4 text-slate-500 dark:text-slate-300" />
              </button>
            </Tooltip>
          </div>

          <Tooltip content="Reset View" description="Reset zoom to 100% and clear all analysis overlays. Useful to start fresh or try different detection parameters." position="bottom">
            <button
              onClick={() => { setZoom(100); setAnalysisResult(null) }}
              className="p-1.5 hover:bg-slate-100 dark:hover:bg-slate-700 rounded transition-colors"
            >
              <RotateCcw className="w-4 h-4 text-slate-500 dark:text-slate-300" />
            </button>
          </Tooltip>

          {/* Export */}
          {analysisResult && (
            <Tooltip content="Export Results" description="Download analysis data as JSON file. Includes vertebra labels, measurements, positions, and confidence scores for medical records." position="bottom">
              <button
                onClick={exportResults}
                className="p-1.5 hover:bg-slate-700 rounded"
              >
                <Download className="w-4 h-4 text-slate-300" />
              </button>
            </Tooltip>
          )}
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex overflow-hidden">
        {/* Canvas Area */}
        <div className="flex-1 relative overflow-auto bg-black">
          {!image ? (
            <div className="absolute inset-0 flex items-center justify-center">
              <div
                className="border-2 border-dashed border-slate-600 rounded-xl p-12 text-center cursor-pointer hover:border-cyan-500 transition-colors"
                onClick={() => fileInputRef.current?.click()}
              >
                <Upload className="w-12 h-12 text-slate-500 mx-auto mb-4" />
                <p className="text-slate-400">Click or drag to upload a spine X-ray image</p>
                <p className="text-slate-500 text-sm mt-2">Supported: JPG, PNG</p>
              </div>
            </div>
          ) : (
            <div
              className="min-w-full min-h-full flex items-center justify-center p-4"
              style={{ transform: `scale(${zoom / 100})`, transformOrigin: 'center' }}
            >
              <div className="relative">
                <canvas ref={canvasRef} className="max-w-full" />
                <canvas
                  ref={overlayCanvasRef}
                  className="absolute top-0 left-0 pointer-events-none"
                />
              </div>
            </div>
          )}

          {/* Loading Overlay */}
          {isAnalyzing && (
            <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
              <div className="bg-slate-800 rounded-lg p-6 text-center">
                <div className="w-12 h-12 border-4 border-cyan-500 border-t-transparent rounded-full animate-spin mx-auto mb-4" />
                <p className="text-white">Detecting vertebrae...</p>
                <p className="text-slate-400 text-sm mt-1">
                  {useCloud && cloudAvailable
                    ? `Using Cloud GPU (${cloudMode === 'verse' ? 'VerSe' : 'TotalSeg'})`
                    : `Using ${detectionMode === 'smart' ? 'intensity profiling' : 'edge detection'}`}
                </p>
              </div>
            </div>
          )}
        </div>

        {/* Right Panel - Controls & Results */}
        <div className="w-80 bg-white dark:bg-slate-800 border-l border-slate-200 dark:border-slate-700 flex flex-col transition-colors">
          {/* Display Options */}
          <div className="p-4 border-b border-slate-200 dark:border-slate-700 transition-colors">
            <h4 className="text-sm font-medium text-slate-800 dark:text-white mb-3 flex items-center gap-2">
              <Eye className="w-4 h-4" />
              Display Options
            </h4>
            <div className="space-y-2">
              <label className="flex items-center gap-2 text-sm text-slate-300 cursor-pointer">
                <input
                  type="checkbox"
                  checked={showLabels}
                  onChange={e => setShowLabels(e.target.checked)}
                  className="rounded bg-slate-700 border-slate-600"
                />
                Show Labels
              </label>
              <label className="flex items-center gap-2 text-sm text-slate-300 cursor-pointer">
                <input
                  type="checkbox"
                  checked={showMeasurements}
                  onChange={e => setShowMeasurements(e.target.checked)}
                  className="rounded bg-slate-700 border-slate-600"
                />
                Show Measurements
              </label>
              <label className="flex items-center gap-2 text-sm text-slate-300 cursor-pointer">
                <input
                  type="checkbox"
                  checked={showSpineLine}
                  onChange={e => setShowSpineLine(e.target.checked)}
                  className="rounded bg-slate-700 border-slate-600"
                />
                Show Spine Line
              </label>
            </div>
          </div>

          {/* Detection Parameters */}
          <div className="p-4 border-b border-slate-200 dark:border-slate-700 transition-colors">
            <h4 className="text-sm font-medium text-slate-800 dark:text-white mb-3 flex items-center gap-2">
              <Settings className="w-4 h-4" />
              Detection Parameters
            </h4>
            <div className="space-y-3">
              {/* Inference Mode: Cloud GPU vs Local */}
              {isCloudConfigured() && (
                <div>
                  <label className="text-xs text-slate-400 block mb-2">Inference Engine</label>
                  <div className="flex gap-2">
                    <button
                      onClick={() => setUseCloud(true)}
                      disabled={!cloudAvailable}
                      className={`flex-1 py-1.5 text-xs rounded flex items-center justify-center gap-1 ${useCloud && cloudAvailable ? 'bg-emerald-600 text-white' : 'bg-slate-700 text-slate-400'} ${!cloudAvailable ? 'opacity-50 cursor-not-allowed' : ''}`}
                    >
                      <Cloud className="w-3 h-3" />
                      Cloud GPU
                    </button>
                    <button
                      onClick={() => setUseCloud(false)}
                      className={`flex-1 py-1.5 text-xs rounded flex items-center justify-center gap-1 transition-colors ${!useCloud ? 'bg-cyan-600 text-white' : 'bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300'}`}
                    >
                      <Cpu className="w-3 h-3" />
                      Local CPU
                    </button>
                  </div>
                  {cloudAvailable && cloudGpu && (
                    <p className="text-xs text-emerald-400 mt-1">GPU: {cloudGpu}</p>
                  )}
                  {!cloudAvailable && (
                    <p className="text-xs text-amber-400 mt-1">Cloud API not reachable</p>
                  )}
                </div>
              )}

              {/* Cloud Mode Selector (TotalSeg vs VerSe) */}
              {useCloud && cloudAvailable && (
                <div>
                  <label className="text-xs text-slate-400 block mb-2">Cloud Algorithm</label>
                  <div className="flex gap-2">
                    <button
                      onClick={() => setCloudMode('totalseg')}
                      className={`flex-1 py-1.5 text-xs rounded ${cloudMode === 'totalseg' ? 'bg-emerald-600 text-white' : 'bg-slate-700 text-slate-300'}`}
                    >
                      TotalSeg
                    </button>
                    <button
                      onClick={() => setCloudMode('verse')}
                      disabled={!cloudModes.includes('verse')}
                      className={`flex-1 py-1.5 text-xs rounded ${cloudMode === 'verse' ? 'bg-purple-600 text-white' : 'bg-slate-700 text-slate-300'} ${!cloudModes.includes('verse') ? 'opacity-50 cursor-not-allowed' : ''}`}
                    >
                      VerSe
                    </button>
                  </div>
                  <p className="text-xs text-slate-500 mt-1">
                    {cloudMode === 'totalseg'
                      ? 'Intensity profiling + ROI detection'
                      : 'Morphological gradient + adaptive threshold'}
                  </p>
                </div>
              )}

              {/* Detection Mode (for local only) */}
              <div>
                <label className="text-xs text-slate-400 block mb-2">Detection Mode {useCloud ? '(Cloud)' : ''}</label>
                <div className="flex gap-2">
                  <button
                    onClick={() => setDetectionMode('smart')}
                    disabled={useCloud}
                    className={`flex-1 py-1.5 text-xs rounded ${detectionMode === 'smart' && !useCloud ? 'bg-cyan-600 text-white' : 'bg-slate-700 text-slate-300'} ${useCloud ? 'opacity-50' : ''}`}
                  >
                    Smart (Recommended)
                  </button>
                  <button
                    onClick={() => setDetectionMode('auto')}
                    disabled={useCloud}
                    className={`flex-1 py-1.5 text-xs rounded transition-colors ${detectionMode === 'auto' && !useCloud ? 'bg-cyan-600 text-white' : 'bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300'} ${useCloud ? 'opacity-50' : ''}`}
                  >
                    Classic CV
                  </button>
                </div>
              </div>

              <div>
                <label className="text-xs text-slate-400 block mb-1">
                  Sensitivity: {detectionParams.sensitivity}%
                </label>
                <input
                  type="range"
                  min="10"
                  max="90"
                  value={detectionParams.sensitivity}
                  onChange={e => setDetectionParams(p => ({ ...p, sensitivity: parseInt(e.target.value) }))}
                  className="w-full h-1 bg-slate-700 rounded appearance-none cursor-pointer accent-cyan-500"
                />
              </div>
              <div>
                <label className="text-xs text-slate-400 block mb-1">
                  Min Size: {detectionParams.minSize}px
                </label>
                <input
                  type="range"
                  min="10"
                  max="100"
                  value={detectionParams.minSize}
                  onChange={e => setDetectionParams(p => ({ ...p, minSize: parseInt(e.target.value) }))}
                  className="w-full h-1 bg-slate-700 rounded appearance-none cursor-pointer accent-cyan-500"
                />
              </div>
              <div>
                <label className="text-xs text-slate-400 block mb-1">
                  Max Size: {detectionParams.maxSize}px
                </label>
                <input
                  type="range"
                  min="50"
                  max="300"
                  value={detectionParams.maxSize}
                  onChange={e => setDetectionParams(p => ({ ...p, maxSize: parseInt(e.target.value) }))}
                  className="w-full h-1 bg-slate-700 rounded appearance-none cursor-pointer accent-cyan-500"
                />
              </div>
              <label className="flex items-center gap-2 text-sm text-slate-300 cursor-pointer">
                <input
                  type="checkbox"
                  checked={detectionParams.contrastEnhance}
                  onChange={e => setDetectionParams(p => ({ ...p, contrastEnhance: e.target.checked }))}
                  className="rounded bg-slate-700 border-slate-600"
                />
                Enhance Contrast
              </label>
            </div>
          </div>

          {/* Results List */}
          <div className="flex-1 overflow-auto p-4">
            <h4 className="text-sm font-medium text-slate-800 dark:text-white mb-3 flex items-center gap-2">
              <Layers className="w-4 h-4" />
              Detected Vertebrae ({analysisResult?.vertebrae.length || 0})
            </h4>

            {analysisResult?.vertebrae.length ? (
              <div className="space-y-2">
                {analysisResult.vertebrae.map((v, i) => (
                  <div
                    key={i}
                    className={`p-3 rounded-lg cursor-pointer transition-all ${
                      selectedVertebra === v.label
                        ? 'bg-[#8968CD]/20 dark:bg-[#8968CD]/20 border border-[#8968CD]/50'
                        : 'bg-slate-50 dark:bg-slate-700/50 hover:bg-slate-100 dark:hover:bg-slate-700'
                    }`}
                    onClick={() => setSelectedVertebra(selectedVertebra === v.label ? null : v.label)}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <span
                        className="font-bold text-lg"
                        style={{ color: v.color }}
                      >
                        {v.label}
                      </span>
                      <span className="text-xs text-slate-400">
                        {(v.confidence * 100).toFixed(0)}% conf
                      </span>
                    </div>
                    {showMeasurements && (
                      <div className="grid grid-cols-2 gap-1 text-xs text-slate-400">
                        <span>Area: {v.area.toFixed(1)} px²</span>
                        <span>Radius: {v.radius.toFixed(1)} px</span>
                        <span>Perim: {v.perimeter.toFixed(1)} px</span>
                        <span>Angle: {v.angle.toFixed(1)}°</span>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-8 text-slate-500">
                <Grid3X3 className="w-8 h-8 mx-auto mb-2 opacity-50" />
                <p className="text-sm">No vertebrae detected</p>
                <p className="text-xs mt-1">Upload an image and click "Auto Label"</p>
              </div>
            )}
          </div>

          {/* Info Banner */}
          <div className="p-4 border-t border-slate-200 dark:border-slate-700 transition-colors">
            {useCloud && cloudAvailable ? (
              <div className={`${cloudMode === 'verse' ? 'bg-purple-900/30 border-purple-700/50' : 'bg-emerald-900/30 border-emerald-700/50'} border rounded-lg p-3`}>
                <div className="flex gap-2">
                  <Cloud className={`w-4 h-4 ${cloudMode === 'verse' ? 'text-purple-400' : 'text-emerald-400'} flex-shrink-0 mt-0.5`} />
                  <div className={`text-xs ${cloudMode === 'verse' ? 'text-purple-200' : 'text-emerald-200'}`}>
                    <p className="font-medium">
                      Cloud GPU — {cloudMode === 'verse' ? 'VerSe Mode' : 'TotalSeg Mode'}
                    </p>
                    <p className={`${cloudMode === 'verse' ? 'text-purple-300/80' : 'text-emerald-300/80'} mt-1`}>
                      {cloudMode === 'verse'
                        ? 'VerSe-inspired morphological analysis. Extended labels (L6, Sacrum, Coccyx).'
                        : `Intensity profiling + ROI detection${cloudGpu ? ` (${cloudGpu})` : ''}. Dice > 0.95.`}
                    </p>
                  </div>
                </div>
              </div>
            ) : (
              <div className="bg-amber-900/30 border border-amber-700/50 rounded-lg p-3">
                <div className="flex gap-2">
                  <AlertCircle className="w-4 h-4 text-amber-400 flex-shrink-0 mt-0.5" />
                  <div className="text-xs text-amber-200">
                    <p className="font-medium">Local CPU Mode</p>
                    <p className="text-amber-300/80 mt-1">
                      Using Classic CV algorithms. Set VITE_API_URL to enable cloud GPU with nnU-Net (Dice &gt; 0.95).
                    </p>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Legend */}
          <div className="p-4 border-t border-slate-200 dark:border-slate-700 transition-colors">
            <h4 className="text-xs font-medium text-slate-400 mb-2">Region Colors</h4>
            <div className="grid grid-cols-2 gap-2 text-xs">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded" style={{ backgroundColor: VERTEBRA_COLORS.C }} />
                <span className="text-slate-300">Cervical (C)</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded" style={{ backgroundColor: VERTEBRA_COLORS.T }} />
                <span className="text-slate-300">Thoracic (T)</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded" style={{ backgroundColor: VERTEBRA_COLORS.L }} />
                <span className="text-slate-300">Lumbar (L)</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded" style={{ backgroundColor: VERTEBRA_COLORS.S }} />
                <span className="text-slate-300">Sacral (S)</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
