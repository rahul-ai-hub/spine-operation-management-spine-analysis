/**
 * SpineGuide AI - Cloud API Integration
 *
 * Connects the React frontend to the GPU backend for
 * nnU-Net / deep-learning-powered spine segmentation.
 *
 * When VITE_API_URL is set, images are sent to the cloud GPU.
 * Otherwise, falls back to local Classic CV (in-browser).
 */

// Read from environment (set in .env or AWS Amplify console)
const API_URL = import.meta.env.VITE_API_URL as string | undefined

export interface CloudVertebra {
  label: string
  points: number[][]
  centerX: number
  centerY: number
  width: number
  height: number
  angle: number
  area: number
  perimeter: number
  confidence: number
  color?: number[]
}

export interface CloudAnalysisResult {
  vertebrae: CloudVertebra[]
  spineLinePoints: { x: number; y: number }[]
  spineCenter: number
  imageWidth: number
  imageHeight: number
  numDetected: number
  detectionMethod: string
  processingTimeMs: number
}

/**
 * Check if cloud API is configured and reachable.
 */
export async function checkCloudHealth(): Promise<{
  available: boolean
  gpu: boolean
  gpuName?: string
  modes?: string[]
}> {
  if (!API_URL) return { available: false, gpu: false }

  try {
    const resp = await fetch(`${API_URL}/health`, {
      signal: AbortSignal.timeout(5000),
      headers: { 'ngrok-skip-browser-warning': 'true' },
    })
    if (!resp.ok) return { available: false, gpu: false }
    const data = await resp.json()
    return {
      available: true,
      gpu: data.gpu,
      gpuName: data.gpuName,
      modes: data.modes || ['totalseg'],
    }
  } catch {
    return { available: false, gpu: false }
  }
}

/**
 * Send an image to the cloud GPU for analysis.
 * Falls back to null if cloud is not available.
 */
export async function analyzeWithCloud(
  imageDataUrl: string,
): Promise<CloudAnalysisResult | null> {
  if (!API_URL) return null

  try {
    const resp = await fetch(`${API_URL}/api/analyze-base64`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'ngrok-skip-browser-warning': 'true',
      },
      body: JSON.stringify({ image: imageDataUrl }),
      signal: AbortSignal.timeout(30000), // 30s for GPU inference
    })

    if (!resp.ok) {
      console.warn('Cloud API error:', resp.status, await resp.text())
      return null
    }

    return (await resp.json()) as CloudAnalysisResult
  } catch (err) {
    console.warn('Cloud API unreachable, using local detection:', err)
    return null
  }
}

/**
 * Upload image file directly to cloud API.
 */
export async function analyzeFileWithCloud(
  file: File,
): Promise<CloudAnalysisResult | null> {
  if (!API_URL) return null

  try {
    const formData = new FormData()
    formData.append('image', file)

    const resp = await fetch(`${API_URL}/api/analyze`, {
      method: 'POST',
      headers: { 'ngrok-skip-browser-warning': 'true' },
      body: formData,
      signal: AbortSignal.timeout(30000),
    })

    if (!resp.ok) {
      console.warn('Cloud API error:', resp.status)
      return null
    }

    return (await resp.json()) as CloudAnalysisResult
  } catch (err) {
    console.warn('Cloud API unreachable:', err)
    return null
  }
}

/**
 * Send an image to the cloud GPU for VerSe-mode analysis.
 * Uses morphological gradient + adaptive threshold (different algorithm).
 */
export async function analyzeWithCloudVerse(
  imageDataUrl: string,
): Promise<CloudAnalysisResult | null> {
  if (!API_URL) return null

  try {
    const resp = await fetch(`${API_URL}/api/analyze-verse-base64`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'ngrok-skip-browser-warning': 'true',
      },
      body: JSON.stringify({ image: imageDataUrl }),
      signal: AbortSignal.timeout(30000),
    })

    if (!resp.ok) {
      console.warn('Cloud API (VerSe) error:', resp.status, await resp.text())
      return null
    }

    return (await resp.json()) as CloudAnalysisResult
  } catch (err) {
    console.warn('Cloud API (VerSe) unreachable:', err)
    return null
  }
}

/**
 * Whether cloud API is configured.
 */
export function isCloudConfigured(): boolean {
  return !!API_URL
}
