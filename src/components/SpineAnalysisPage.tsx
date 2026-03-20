import { useState, useCallback } from 'react'
import SpineAnalysisViewer from './SpineAnalysisViewer'
import SpineAnalysis3D from './SpineAnalysis3D'
import Tooltip from './Tooltip'
import { Grid, Columns, Maximize2, Info, FileText } from 'lucide-react'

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

type LayoutMode = 'split' | '2d-only' | '3d-only'

export default function SpineAnalysisPage() {
  const [analysisResult, setAnalysisResult] = useState<AnalysisResult | null>(null)
  const [selectedVertebra, setSelectedVertebra] = useState<string | null>(null)
  const [layoutMode, setLayoutMode] = useState<LayoutMode>('split')

  const handleAnalysisComplete = useCallback((result: AnalysisResult) => {
    setAnalysisResult(result)
  }, [])

  // Calculate spine metrics
  const calculateSpineMetrics = () => {
    if (!analysisResult?.vertebrae.length) return null

    const vertebrae = analysisResult.vertebrae
    const angles = vertebrae.map(v => v.angle)

    // Cobb angle approximation (max curvature)
    const maxAngle = Math.max(...angles)
    const minAngle = Math.min(...angles)
    const cobbAngle = Math.abs(maxAngle - minAngle)

    // Lordosis/Kyphosis detection
    const avgAngle = angles.reduce((a, b) => a + b, 0) / angles.length

    // Vertebral body heights
    const heights = vertebrae.map(v => {
      const topY = Math.min(v.points[0].y, v.points[1].y)
      const bottomY = Math.max(v.points[2].y, v.points[3].y)
      return bottomY - topY
    })
    const avgHeight = heights.reduce((a, b) => a + b, 0) / heights.length

    // Detect anomalies (simplified)
    const anomalies: string[] = []
    heights.forEach((h, i) => {
      if (h < avgHeight * 0.7) {
        anomalies.push(`${vertebrae[i].label}: Reduced height (possible compression)`)
      }
    })

    return {
      totalVertebrae: vertebrae.length,
      cobbAngle: cobbAngle.toFixed(1),
      avgAngle: avgAngle.toFixed(1),
      avgHeight: avgHeight.toFixed(1),
      anomalies,
      regions: {
        cervical: vertebrae.filter(v => v.label.startsWith('C')).length,
        thoracic: vertebrae.filter(v => v.label.startsWith('T')).length,
        lumbar: vertebrae.filter(v => v.label.startsWith('L')).length,
        sacral: vertebrae.filter(v => v.label.startsWith('S')).length,
      }
    }
  }

  const metrics = calculateSpineMetrics()

  const generateReport = () => {
    if (!analysisResult || !metrics) return

    const report = `
SPINE ANALYSIS REPORT
=====================
Generated: ${new Date().toLocaleString()}

SUMMARY
-------
Total Vertebrae Detected: ${metrics.totalVertebrae}
- Cervical: ${metrics.regions.cervical}
- Thoracic: ${metrics.regions.thoracic}
- Lumbar: ${metrics.regions.lumbar}
- Sacral: ${metrics.regions.sacral}

MEASUREMENTS
------------
Cobb Angle (Approx): ${metrics.cobbAngle}°
Average Vertebral Angle: ${metrics.avgAngle}°
Average Vertebral Height: ${metrics.avgHeight} px

VERTEBRAE DETAILS
-----------------
${analysisResult.vertebrae.map(v => `
${v.label}:
  - Position: (${v.centerX.toFixed(0)}, ${v.centerY.toFixed(0)})
  - Area: ${v.area.toFixed(2)} mm²
  - Perimeter: ${v.perimeter.toFixed(2)} mm
  - Angle: ${v.angle.toFixed(2)}°
  - Confidence: ${(v.confidence * 100).toFixed(0)}%
`).join('')}

POTENTIAL ANOMALIES
-------------------
${metrics.anomalies.length ? metrics.anomalies.join('\n') : 'No significant anomalies detected'}

---
Note: This analysis is for informational purposes only and should be verified by a qualified medical professional.
    `.trim()

    const blob = new Blob([report], { type: 'text/plain' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = 'spine-analysis-report.txt'
    a.click()
    URL.revokeObjectURL(url)
  }

  return (
    <div className="h-full flex flex-col bg-slate-100 dark:bg-slate-900 transition-colors">
      {/* Page Header */}
      <div className="bg-white dark:bg-slate-800 border-b border-slate-200 dark:border-slate-700 px-6 py-4 flex items-center justify-between transition-colors">
        <div>
          <h2 className="text-xl font-bold text-slate-800 dark:text-white">Spine Analysis & Labeling</h2>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
            Upload spine X-ray images for automatic vertebra detection and labeling
          </p>
        </div>

        <div className="flex items-center gap-4">
          {/* Layout Controls */}
          <div className="flex items-center gap-1 bg-slate-100 dark:bg-slate-900/50 rounded-lg p-1 transition-colors">
            <Tooltip
              content="Split View"
              description="Display 2D X-ray analysis and 3D model side-by-side. Best for comparing detection results with spatial visualization during diagnosis."
              position="bottom"
            >
              <button
                onClick={() => setLayoutMode('split')}
                className={`p-2 rounded transition-all ${layoutMode === 'split' ? 'bg-white dark:bg-slate-700 shadow text-cyan-600 dark:text-cyan-400' : 'text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-200'}`}
              >
                <Columns className="w-4 h-4" />
              </button>
            </Tooltip>
            <Tooltip
              content="2D View Only"
              description="Focus on X-ray image analysis. Ideal for precise vertebra labeling, measurements, and detecting abnormalities like fractures or disc degeneration."
              position="bottom"
            >
              <button
                onClick={() => setLayoutMode('2d-only')}
                className={`p-2 rounded transition-all ${layoutMode === '2d-only' ? 'bg-white dark:bg-slate-700 shadow text-cyan-600 dark:text-cyan-400' : 'text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-200'}`}
              >
                <Grid className="w-4 h-4" />
              </button>
            </Tooltip>
            <Tooltip
              content="3D View Only"
              description="Full-screen 3D spine model. Rotate and explore vertebral anatomy, understand spatial relationships between vertebrae, and plan surgical approaches."
              position="bottom"
            >
              <button
                onClick={() => setLayoutMode('3d-only')}
                className={`p-2 rounded transition-all ${layoutMode === '3d-only' ? 'bg-white dark:bg-slate-700 shadow text-cyan-600 dark:text-cyan-400' : 'text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-200'}`}
              >
                <Maximize2 className="w-4 h-4" />
              </button>
            </Tooltip>
          </div>

          {/* Generate Report */}
          {analysisResult && (
            <button
              onClick={generateReport}
              className="flex items-center gap-2 px-4 py-2 bg-cyan-600 hover:bg-cyan-700 text-white rounded-lg text-sm transition-colors"
            >
              <FileText className="w-4 h-4" />
              Generate Report
            </button>
          )}
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex overflow-hidden">
        {/* 2D View */}
        {(layoutMode === 'split' || layoutMode === '2d-only') && (
          <div className={`${layoutMode === 'split' ? 'w-1/2 border-r border-slate-300 dark:border-slate-700' : 'w-full'} h-full transition-all`}>
            <SpineAnalysisViewer onAnalysisComplete={handleAnalysisComplete} />
          </div>
        )}

        {/* 3D View */}
        {(layoutMode === 'split' || layoutMode === '3d-only') && (
          <div className={`${layoutMode === 'split' ? 'w-1/2' : 'w-full'} h-full flex flex-col`}>
            <div className="flex-1">
              <SpineAnalysis3D
                vertebrae={analysisResult?.vertebrae || []}
                selectedVertebra={selectedVertebra}
                onSelectVertebra={setSelectedVertebra}
              />
            </div>

            {/* Metrics Panel */}
            {metrics && (
              <div className="bg-slate-800 dark:bg-slate-900 border-t border-slate-700 dark:border-slate-800 p-4 transition-colors">
                <div className="flex items-center gap-2 mb-3">
                  <Info className="w-4 h-4 text-cyan-400 dark:text-cyan-300" />
                  <h4 className="text-sm font-medium text-white">Analysis Metrics</h4>
                </div>

                <div className="grid grid-cols-4 gap-4">
                  <div className="bg-slate-700/50 dark:bg-slate-800/50 rounded-lg p-3 transition-colors">
                    <p className="text-xs text-slate-400 dark:text-slate-500">Total Vertebrae</p>
                    <p className="text-xl font-bold text-white">{metrics.totalVertebrae}</p>
                  </div>
                  <div className="bg-slate-700/50 dark:bg-slate-800/50 rounded-lg p-3 transition-colors">
                    <p className="text-xs text-slate-400 dark:text-slate-500">Cobb Angle</p>
                    <p className="text-xl font-bold text-cyan-400 dark:text-cyan-300">{metrics.cobbAngle}°</p>
                  </div>
                  <div className="bg-slate-700/50 dark:bg-slate-800/50 rounded-lg p-3 transition-colors">
                    <p className="text-xs text-slate-400 dark:text-slate-500">Avg Height</p>
                    <p className="text-xl font-bold text-white">{metrics.avgHeight}px</p>
                  </div>
                  <div className="bg-slate-700/50 dark:bg-slate-800/50 rounded-lg p-3 transition-colors">
                    <p className="text-xs text-slate-400 dark:text-slate-500">Anomalies</p>
                    <p className={`text-xl font-bold transition-colors ${metrics.anomalies.length ? 'text-amber-400' : 'text-emerald-400'}`}>
                      {metrics.anomalies.length || 'None'}
                    </p>
                  </div>
                </div>

                {/* Region breakdown */}
                <div className="mt-3 flex items-center gap-4 text-xs">
                  <span className="text-slate-400">Regions:</span>
                  {metrics.regions.cervical > 0 && (
                    <span className="px-2 py-1 bg-red-500/20 text-red-400 rounded">
                      C: {metrics.regions.cervical}
                    </span>
                  )}
                  {metrics.regions.thoracic > 0 && (
                    <span className="px-2 py-1 bg-teal-500/20 text-teal-400 rounded">
                      T: {metrics.regions.thoracic}
                    </span>
                  )}
                  {metrics.regions.lumbar > 0 && (
                    <span className="px-2 py-1 bg-blue-500/20 text-blue-400 rounded">
                      L: {metrics.regions.lumbar}
                    </span>
                  )}
                  {metrics.regions.sacral > 0 && (
                    <span className="px-2 py-1 bg-green-500/20 text-green-400 rounded">
                      S: {metrics.regions.sacral}
                    </span>
                  )}
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  )
}
