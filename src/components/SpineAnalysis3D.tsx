import { useState, useEffect, useRef } from 'react'
import { RotateCcw, ZoomIn, ZoomOut, Layers, Eye, EyeOff, Move } from 'lucide-react'
import Tooltip from './Tooltip'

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

interface SpineAnalysis3DProps {
  vertebrae: Quadrilateral[]
  selectedVertebra?: string | null
  onSelectVertebra?: (label: string | null) => void
}

// Vertebra color coding
const VERTEBRA_COLORS: Record<string, { main: string; light: string; dark: string }> = {
  C: { main: '#ff6b6b', light: '#ff8a8a', dark: '#cc5555' },
  T: { main: '#4ecdc4', light: '#7eded7', dark: '#3ea8a1' },
  L: { main: '#45b7d1', light: '#74cde0', dark: '#3792a8' },
  S: { main: '#96ceb4', light: '#b5dcc9', dark: '#78a590' },
}

// 3D projection utilities
const project3D = (x: number, y: number, z: number, rotationX: number, rotationY: number, scale: number) => {
  // Rotate around Y axis
  const cosY = Math.cos(rotationY * Math.PI / 180)
  const sinY = Math.sin(rotationY * Math.PI / 180)
  let x1 = x * cosY - z * sinY
  let z1 = x * sinY + z * cosY

  // Rotate around X axis
  const cosX = Math.cos(rotationX * Math.PI / 180)
  const sinX = Math.sin(rotationX * Math.PI / 180)
  let y1 = y * cosX - z1 * sinX
  let z2 = y * sinX + z1 * cosX

  // Perspective projection
  const perspective = 500
  const factor = perspective / (perspective + z2)

  return {
    x: x1 * factor * scale,
    y: y1 * factor * scale,
    z: z2
  }
}

export default function SpineAnalysis3D({
  vertebrae,
  selectedVertebra,
  onSelectVertebra
}: SpineAnalysis3DProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const [rotation, setRotation] = useState({ x: 15, y: -20 })
  const [zoom, setZoom] = useState(1)
  const [isDragging, setIsDragging] = useState(false)
  const [lastMouse, setLastMouse] = useState({ x: 0, y: 0 })
  const [showDiscs, setShowDiscs] = useState(true)
  const [showLabels, setShowLabels] = useState(true)
  const [autoRotate, setAutoRotate] = useState(false)

  // Auto-rotation effect
  useEffect(() => {
    if (!autoRotate) return
    const interval = setInterval(() => {
      setRotation(r => ({ ...r, y: r.y + 0.5 }))
    }, 50)
    return () => clearInterval(interval)
  }, [autoRotate])

  // Mouse handlers for rotation
  const handleMouseDown = (e: React.MouseEvent) => {
    setIsDragging(true)
    setLastMouse({ x: e.clientX, y: e.clientY })
    setAutoRotate(false)
  }

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging) return
    const dx = e.clientX - lastMouse.x
    const dy = e.clientY - lastMouse.y
    setRotation(r => ({
      x: Math.max(-60, Math.min(60, r.x + dy * 0.5)),
      y: r.y + dx * 0.5
    }))
    setLastMouse({ x: e.clientX, y: e.clientY })
  }

  const handleMouseUp = () => {
    setIsDragging(false)
  }

  // Generate 3D vertebra data
  const generate3DVertebrae = () => {
    if (!vertebrae.length) return []

    // Normalize positions based on detected vertebrae
    const minY = Math.min(...vertebrae.map(v => v.centerY))
    const maxY = Math.max(...vertebrae.map(v => v.centerY))
    const rangeY = maxY - minY || 1

    return vertebrae.map((v) => {
      // Calculate normalized position
      const normalizedY = (v.centerY - minY) / rangeY
      const y = normalizedY * 300 - 150 // Map to -150 to 150

      // Calculate size based on area
      const avgArea = vertebrae.reduce((sum, vb) => sum + vb.area, 0) / vertebrae.length
      const sizeRatio = Math.sqrt(v.area / avgArea)
      const width = 50 * sizeRatio
      const depth = 30 * sizeRatio
      const height = 25 * sizeRatio

      // Get region color
      const region = v.label.charAt(0)
      const colors = VERTEBRA_COLORS[region] || VERTEBRA_COLORS.L

      return {
        ...v,
        y3d: y,
        width,
        depth,
        height,
        colors,
        region
      }
    })
  }

  const vertebrae3D = generate3DVertebrae()

  // Render a single vertebra as 3D box
  const render3DVertebra = (v: ReturnType<typeof generate3DVertebrae>[0], _index: number) => {
    const isSelected = selectedVertebra === v.label
    const centerX = 0
    const centerY = v.y3d
    const centerZ = 0

    const hw = v.width / 2  // half width
    const hh = v.height / 2 // half height
    const hd = v.depth / 2  // half depth

    // Define the 8 corners of the vertebra body (as a box)
    const corners = [
      { x: centerX - hw, y: centerY - hh, z: centerZ - hd }, // 0: front-top-left
      { x: centerX + hw, y: centerY - hh, z: centerZ - hd }, // 1: front-top-right
      { x: centerX + hw, y: centerY + hh, z: centerZ - hd }, // 2: front-bottom-right
      { x: centerX - hw, y: centerY + hh, z: centerZ - hd }, // 3: front-bottom-left
      { x: centerX - hw, y: centerY - hh, z: centerZ + hd }, // 4: back-top-left
      { x: centerX + hw, y: centerY - hh, z: centerZ + hd }, // 5: back-top-right
      { x: centerX + hw, y: centerY + hh, z: centerZ + hd }, // 6: back-bottom-right
      { x: centerX - hw, y: centerY + hh, z: centerZ + hd }, // 7: back-bottom-left
    ]

    // Project corners to 2D
    const projected = corners.map(c => project3D(c.x, c.y, c.z, rotation.x, rotation.y, zoom))

    // Define faces with their corner indices and determine visibility
    const faces = [
      { indices: [0, 1, 2, 3], name: 'front', color: v.colors.main },
      { indices: [5, 4, 7, 6], name: 'back', color: v.colors.dark },
      { indices: [4, 0, 3, 7], name: 'left', color: v.colors.light },
      { indices: [1, 5, 6, 2], name: 'right', color: v.colors.light },
      { indices: [4, 5, 1, 0], name: 'top', color: v.colors.main },
      { indices: [3, 2, 6, 7], name: 'bottom', color: v.colors.dark },
    ]

    // Calculate face normals and sort by z-depth
    const sortedFaces = faces.map(face => {
      const points = face.indices.map(i => projected[i])
      const avgZ = points.reduce((sum, p) => sum + p.z, 0) / 4

      // Calculate normal using cross product
      const v1 = { x: points[1].x - points[0].x, y: points[1].y - points[0].y }
      const v2 = { x: points[3].x - points[0].x, y: points[3].y - points[0].y }
      const normal = v1.x * v2.y - v1.y * v2.x

      return { ...face, points, avgZ, normal, visible: normal > 0 }
    }).filter(f => f.visible).sort((a, b) => b.avgZ - a.avgZ)

    // Render spinous process (back extension)
    const spinousProcess = (() => {
      const spY = centerY + hh * 0.3
      const spCorners = [
        { x: centerX - 5, y: spY - 5, z: centerZ + hd },
        { x: centerX + 5, y: spY - 5, z: centerZ + hd },
        { x: centerX + 5, y: spY + 20, z: centerZ + hd + 15 },
        { x: centerX - 5, y: spY + 20, z: centerZ + hd + 15 },
      ]
      const spProjected = spCorners.map(c => project3D(c.x, c.y, c.z, rotation.x, rotation.y, zoom))
      return spProjected
    })()

    // Render pedicles (side extensions)
    const pedicles = (() => {
      const result: { points: { x: number; y: number }[]; color: string }[] = []

      // Left pedicle
      const leftCorners = [
        { x: centerX - hw - 15, y: centerY - 5, z: centerZ },
        { x: centerX - hw, y: centerY - 5, z: centerZ },
        { x: centerX - hw, y: centerY + 5, z: centerZ },
        { x: centerX - hw - 15, y: centerY + 5, z: centerZ },
      ]
      result.push({
        points: leftCorners.map(c => project3D(c.x, c.y, c.z, rotation.x, rotation.y, zoom)),
        color: v.colors.light
      })

      // Right pedicle
      const rightCorners = [
        { x: centerX + hw, y: centerY - 5, z: centerZ },
        { x: centerX + hw + 15, y: centerY - 5, z: centerZ },
        { x: centerX + hw + 15, y: centerY + 5, z: centerZ },
        { x: centerX + hw, y: centerY + 5, z: centerZ },
      ]
      result.push({
        points: rightCorners.map(c => project3D(c.x, c.y, c.z, rotation.x, rotation.y, zoom)),
        color: v.colors.light
      })

      return result
    })()

    const cx = 250 // Center X of SVG
    const cy = 250 // Center Y of SVG

    return (
      <g
        key={v.label}
        className="cursor-pointer"
        onClick={() => onSelectVertebra?.(selectedVertebra === v.label ? null : v.label)}
        style={{ opacity: isSelected ? 1 : 0.85 }}
      >
        {/* Pedicles */}
        {pedicles.map((p, i) => (
          <polygon
            key={`pedicle-${i}`}
            points={p.points.map(pt => `${cx + pt.x},${cy + pt.y}`).join(' ')}
            fill={p.color}
            stroke={isSelected ? '#ffff00' : '#333'}
            strokeWidth={isSelected ? 2 : 1}
          />
        ))}

        {/* Spinous process */}
        <polygon
          points={spinousProcess.map(pt => `${cx + pt.x},${cy + pt.y}`).join(' ')}
          fill={v.colors.dark}
          stroke={isSelected ? '#ffff00' : '#333'}
          strokeWidth={isSelected ? 2 : 1}
        />

        {/* Main body faces */}
        {sortedFaces.map((face, faceIndex) => (
          <polygon
            key={`face-${faceIndex}`}
            points={face.points.map(pt => `${cx + pt.x},${cy + pt.y}`).join(' ')}
            fill={face.color}
            stroke={isSelected ? '#ffff00' : '#333'}
            strokeWidth={isSelected ? 2 : 1}
          />
        ))}

        {/* Label */}
        {showLabels && (
          <>
            <rect
              x={cx + projected[0].x - 20}
              y={cy + (projected[0].y + projected[3].y) / 2 - 10}
              width="40"
              height="20"
              fill="rgba(0,0,0,0.8)"
              rx="4"
            />
            <text
              x={cx + projected[0].x}
              y={cy + (projected[0].y + projected[3].y) / 2 + 4}
              textAnchor="middle"
              fill="white"
              fontSize="12"
              fontWeight="bold"
            >
              {v.label}
            </text>
          </>
        )}
      </g>
    )
  }

  // Render intervertebral discs
  const renderDiscs = () => {
    if (!showDiscs || vertebrae3D.length < 2) return null

    return vertebrae3D.slice(0, -1).map((v, i) => {
      const nextV = vertebrae3D[i + 1]
      const discY = (v.y3d + nextV.y3d) / 2
      const discWidth = Math.min(v.width, nextV.width) * 0.9
      const discDepth = Math.min(v.depth, nextV.depth) * 0.9

      const corners = [
        project3D(-discWidth / 2, discY - 3, -discDepth / 2, rotation.x, rotation.y, zoom),
        project3D(discWidth / 2, discY - 3, -discDepth / 2, rotation.x, rotation.y, zoom),
        project3D(discWidth / 2, discY + 3, -discDepth / 2, rotation.x, rotation.y, zoom),
        project3D(-discWidth / 2, discY + 3, -discDepth / 2, rotation.x, rotation.y, zoom),
      ]

      const cx = 250
      const cy = 250

      return (
        <polygon
          key={`disc-${i}`}
          points={corners.map(pt => `${cx + pt.x},${cy + pt.y}`).join(' ')}
          fill="#1e40af"
          opacity={0.6}
          stroke="#1e3a8a"
          strokeWidth={1}
        />
      )
    })
  }

  // Sort vertebrae by z-depth for proper rendering
  const sortedVertebrae = [...vertebrae3D].sort((a, b) => {
    const aZ = project3D(0, a.y3d, 0, rotation.x, rotation.y, zoom).z
    const bZ = project3D(0, b.y3d, 0, rotation.x, rotation.y, zoom).z
    return bZ - aZ
  })

  return (
    <div className="h-full flex flex-col bg-slate-50 dark:bg-slate-900 transition-colors">
      {/* Toolbar */}
      <div className="bg-white dark:bg-slate-800 px-4 py-2 flex items-center justify-between border-b border-slate-200 dark:border-slate-700 transition-colors">
        <h3 className="text-sm font-medium text-slate-800 dark:text-white">3D Spine Visualization</h3>

        <div className="flex items-center gap-2">
          {/* View Controls */}
          <Tooltip
            content={showLabels ? "Hide Labels" : "Show Labels"}
            description="Toggle vertebra labels (C1-S5) on the 3D model. Labels help identify specific vertebrae during surgical planning discussions."
            position="bottom"
          >
            <button
              onClick={() => setShowLabels(!showLabels)}
              className={`p-1.5 rounded transition-colors ${showLabels ? 'bg-cyan-600' : 'bg-slate-100 dark:bg-slate-700'}`}
            >
              {showLabels ? <Eye className="w-4 h-4 text-white" /> : <EyeOff className="w-4 h-4 text-slate-500 dark:text-slate-300" />}
            </button>
          </Tooltip>
          <Tooltip
            content={showDiscs ? "Hide Intervertebral Discs" : "Show Intervertebral Discs"}
            description="Toggle disc visualization between vertebrae. Useful for assessing disc space narrowing, herniation, and planning discectomy procedures."
            position="bottom"
          >
            <button
              onClick={() => setShowDiscs(!showDiscs)}
              className={`p-1.5 rounded transition-colors ${showDiscs ? 'bg-blue-600' : 'bg-slate-100 dark:bg-slate-700'}`}
            >
              <Layers className="w-4 h-4 text-white" />
            </button>
          </Tooltip>

          <div className="h-6 w-px bg-slate-700" />

          {/* Zoom */}
          <div className="flex items-center gap-1 bg-slate-100 dark:bg-slate-700 rounded p-1 transition-colors">
            <Tooltip content="Zoom Out" description="Reduce 3D model size to see the full spine structure." position="bottom">
              <button
                onClick={() => setZoom(z => Math.max(0.5, z - 0.1))}
                className="p-1 hover:bg-white dark:hover:bg-slate-600 rounded transition-colors"
              >
                <ZoomOut className="w-4 h-4 text-slate-500 dark:text-slate-300" />
              </button>
            </Tooltip>
            <span className="text-xs text-slate-500 dark:text-slate-400 px-2 w-12 text-center transition-colors">
              {(zoom * 100).toFixed(0)}%
            </span>
            <Tooltip content="Zoom In" description="Enlarge 3D model for detailed view of vertebral bodies, pedicles, and spinous processes." position="bottom">
              <button
                onClick={() => setZoom(z => Math.min(2, z + 0.1))}
                className="p-1 hover:bg-white dark:hover:bg-slate-600 rounded transition-colors"
              >
                <ZoomIn className="w-4 h-4 text-slate-500 dark:text-slate-300" />
              </button>
            </Tooltip>
          </div>

          {/* Reset */}
          <Tooltip content="Reset View" description="Return to default viewing angle and zoom level. Resets rotation to standard anterior-posterior orientation." position="bottom">
            <button
              onClick={() => {
                setRotation({ x: 15, y: -20 })
                setZoom(1)
              }}
              className="p-1.5 hover:bg-slate-100 dark:hover:bg-slate-700 rounded transition-colors"
            >
              <RotateCcw className="w-4 h-4 text-slate-500 dark:text-slate-300" />
            </button>
          </Tooltip>

          {/* Auto Rotate */}
          <Tooltip
            content={autoRotate ? "Stop Auto Rotation" : "Start Auto Rotation"}
            description="Automatically rotate the 3D spine model 360 degrees. Helpful for presentations or examining the spine from all angles without manual dragging."
            position="bottom"
          >
            <button
              onClick={() => setAutoRotate(!autoRotate)}
              className={`p-1.5 rounded ${autoRotate ? 'bg-emerald-600' : 'hover:bg-slate-700'}`}
            >
              <Move className="w-4 h-4 text-white" />
            </button>
          </Tooltip>
        </div>
      </div>

      {/* 3D View */}
      <div
        ref={containerRef}
        className="flex-1 relative cursor-grab active:cursor-grabbing select-none"
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseUp}
      >
        {vertebrae.length === 0 ? (
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-center text-slate-500">
              <Layers className="w-12 h-12 mx-auto mb-4 opacity-50" />
              <p>No vertebrae data available</p>
              <p className="text-sm mt-1">Analyze an image in 2D view first</p>
            </div>
          </div>
        ) : (
          <svg
            viewBox="0 0 500 500"
            className="w-full h-full"
            style={{ background: 'linear-gradient(180deg, #0f172a 0%, #1e293b 100%)' }}
          >
            {/* Grid lines for depth reference */}
            <defs>
              <pattern id="grid3d" width="40" height="40" patternUnits="userSpaceOnUse">
                <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#1e293b" strokeWidth="0.5" />
              </pattern>
            </defs>

            {/* Discs (rendered first, behind vertebrae) */}
            {renderDiscs()}

            {/* Vertebrae */}
            {sortedVertebrae.map((v, i) => render3DVertebra(v, i))}

            {/* Axis indicators */}
            <g transform="translate(50, 450)">
              <line x1="0" y1="0" x2="30" y2="0" stroke="#ff6b6b" strokeWidth="2" />
              <text x="35" y="4" fill="#ff6b6b" fontSize="10">X</text>
              <line x1="0" y1="0" x2="0" y2="-30" stroke="#4ecdc4" strokeWidth="2" />
              <text x="-5" y="-35" fill="#4ecdc4" fontSize="10">Y</text>
              <line x1="0" y1="0" x2="-15" y2="15" stroke="#45b7d1" strokeWidth="2" />
              <text x="-25" y="25" fill="#45b7d1" fontSize="10">Z</text>
            </g>
          </svg>
        )}

        {/* Rotation info */}
        <div className="absolute bottom-4 right-4 bg-white/80 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 rounded px-3 py-2 text-xs text-slate-600 dark:text-slate-400 shadow-sm transition-colors">
          <p>X: {rotation.x.toFixed(0)}° Y: {rotation.y.toFixed(0)}°</p>
          <p className="mt-1 text-slate-400 dark:text-slate-500">Drag to rotate</p>
        </div>

        {/* Legend */}
        <div className="absolute bottom-4 left-4 bg-white/80 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 shadow-lg rounded-lg p-3 text-xs transition-colors">
          <div className="flex items-center gap-2 mb-2">
            <div className="w-3 h-3 rounded" style={{ backgroundColor: VERTEBRA_COLORS.C.main }} />
            <span className="text-slate-300">Cervical</span>
          </div>
          <div className="flex items-center gap-2 mb-2">
            <div className="w-3 h-3 rounded" style={{ backgroundColor: VERTEBRA_COLORS.T.main }} />
            <span className="text-slate-300">Thoracic</span>
          </div>
          <div className="flex items-center gap-2 mb-2">
            <div className="w-3 h-3 rounded" style={{ backgroundColor: VERTEBRA_COLORS.L.main }} />
            <span className="text-slate-300">Lumbar</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded bg-blue-700" />
            <span className="text-slate-300">Disc</span>
          </div>
        </div>
      </div>
    </div>
  )
}
