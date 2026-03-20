import { useState } from 'react'
import { ZoomIn, ZoomOut, RotateCw, Maximize2, Grid, Contrast, Ruler, Move } from 'lucide-react'

interface DicomViewerProps {
  fullscreen?: boolean
  patientName?: string
}

export default function DicomViewer({ fullscreen = false, patientName = 'Rajesh Kumar' }: DicomViewerProps) {
  const [activeView, setActiveView] = useState<'axial' | 'sagittal' | 'coronal'>('axial')
  const [zoom, setZoom] = useState(100)
  const [windowLevel, setWindowLevel] = useState({ width: 400, center: 40 })

  const views = [
    { id: 'axial', label: 'Axial', shortcut: 'A' },
    { id: 'sagittal', label: 'Sagittal', shortcut: 'S' },
    { id: 'coronal', label: 'Coronal', shortcut: 'C' },
  ]

  return (
    <div className={`bg-slate-900 rounded-xl overflow-hidden flex flex-col ${fullscreen ? 'h-full' : ''}`}>
      {/* Toolbar */}
      <div className="bg-slate-800 px-4 py-2 flex items-center justify-between">
        <div className="flex items-center gap-1">
          {views.map((view) => (
            <button
              key={view.id}
              onClick={() => setActiveView(view.id as typeof activeView)}
              className={`px-3 py-1.5 rounded text-sm font-medium transition-colors ${
                activeView === view.id
                  ? 'bg-cyan-600 text-white'
                  : 'text-slate-400 hover:bg-slate-700'
              }`}
            >
              {view.label}
              <span className="ml-1 text-xs opacity-60">({view.shortcut})</span>
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1 bg-slate-700 rounded p-1">
            <button
              className="p-1.5 hover:bg-slate-600 rounded transition-colors"
              title="Zoom Out"
              onClick={() => setZoom(z => Math.max(25, z - 25))}
            >
              <ZoomOut className="w-4 h-4 text-slate-300" />
            </button>
            <span className="text-xs text-slate-400 px-2">{zoom}%</span>
            <button
              className="p-1.5 hover:bg-slate-600 rounded transition-colors"
              title="Zoom In"
              onClick={() => setZoom(z => Math.min(400, z + 25))}
            >
              <ZoomIn className="w-4 h-4 text-slate-300" />
            </button>
          </div>

          <div className="h-6 w-px bg-slate-700"></div>

          <button className="p-1.5 hover:bg-slate-700 rounded transition-colors" title="Pan">
            <Move className="w-4 h-4 text-slate-300" />
          </button>
          <button
            className="p-1.5 hover:bg-slate-700 rounded transition-colors"
            title="Window/Level"
            onClick={() => setWindowLevel(wl => ({ width: wl.width + 50, center: wl.center + 10 }))}
          >
            <Contrast className="w-4 h-4 text-slate-300" />
          </button>
          <button className="p-1.5 hover:bg-slate-700 rounded transition-colors" title="Measure">
            <Ruler className="w-4 h-4 text-slate-300" />
          </button>
          <button className="p-1.5 hover:bg-slate-700 rounded transition-colors" title="Reset">
            <RotateCw className="w-4 h-4 text-slate-300" />
          </button>
          <button className="p-1.5 hover:bg-slate-700 rounded transition-colors" title="MPR">
            <Grid className="w-4 h-4 text-slate-300" />
          </button>

          <div className="h-6 w-px bg-slate-700"></div>

          <button className="p-1.5 hover:bg-slate-700 rounded transition-colors" title="Fullscreen">
            <Maximize2 className="w-4 h-4 text-slate-300" />
          </button>
        </div>
      </div>

      {/* Viewer Area */}
      <div className="flex-1 relative min-h-[400px]">
        {/* Simulated CT Image */}
        <div className="absolute inset-0 flex items-center justify-center bg-black">
          <svg viewBox="0 0 512 512" className="w-full h-full max-w-md max-h-md">
            {/* Simulated spine cross-section */}
            <ellipse cx="256" cy="256" rx="180" ry="220" fill="#1a1a1a" />
            <ellipse cx="256" cy="256" rx="160" ry="200" fill="#2a2a2a" />

            {/* Vertebral body */}
            <ellipse cx="256" cy="200" rx="60" ry="50" fill="#888" stroke="#666" strokeWidth="2" />

            {/* Spinal canal */}
            <ellipse cx="256" cy="280" rx="20" ry="15" fill="#111" stroke="#444" strokeWidth="1" />

            {/* Pedicles */}
            <ellipse cx="200" cy="250" rx="25" ry="20" fill="#777" stroke="#555" strokeWidth="1" />
            <ellipse cx="312" cy="250" rx="25" ry="20" fill="#777" stroke="#555" strokeWidth="1" />

            {/* Transverse processes */}
            <ellipse cx="140" cy="270" rx="30" ry="15" fill="#666" />
            <ellipse cx="372" cy="270" rx="30" ry="15" fill="#666" />

            {/* Spinous process */}
            <ellipse cx="256" cy="340" rx="15" ry="40" fill="#777" />

            {/* Planned screw trajectory (left) */}
            <line x1="140" y1="230" x2="200" y2="200" stroke="#00ff00" strokeWidth="2" strokeDasharray="4" />
            <circle cx="140" cy="230" r="4" fill="#00ff00" />
            <circle cx="200" cy="200" r="3" fill="#00ff00" />

            {/* Planned screw trajectory (right) */}
            <line x1="372" y1="230" x2="312" y2="200" stroke="#00ff00" strokeWidth="2" strokeDasharray="4" />
            <circle cx="372" cy="230" r="4" fill="#00ff00" />
            <circle cx="312" cy="200" r="3" fill="#00ff00" />
          </svg>
        </div>

        {/* Overlay Info */}
        <div className="absolute top-4 left-4 text-xs text-cyan-400 font-mono space-y-1">
          <p>Patient: {patientName}</p>
          <p>Study: CT Spine L-Spine</p>
          <p>Slice: 256/512</p>
          <p>L4 Vertebra</p>
        </div>

        <div className="absolute top-4 right-4 text-xs text-cyan-400 font-mono text-right space-y-1">
          <p>W: {windowLevel.width}</p>
          <p>L: {windowLevel.center}</p>
          <p>Zoom: {zoom}%</p>
        </div>

        <div className="absolute bottom-4 left-4 text-xs text-cyan-400 font-mono">
          <p>Slice Thickness: 0.625mm</p>
          <p>Pixel Spacing: 0.39 x 0.39mm</p>
        </div>

        <div className="absolute bottom-4 right-4 text-xs text-slate-500 font-mono">
          <p>View: {activeView.toUpperCase()}</p>
        </div>

        {/* Orientation markers */}
        <div className="absolute top-1/2 left-2 -translate-y-1/2 text-cyan-500 font-bold text-sm">R</div>
        <div className="absolute top-1/2 right-2 -translate-y-1/2 text-cyan-500 font-bold text-sm">L</div>
        <div className="absolute top-2 left-1/2 -translate-x-1/2 text-cyan-500 font-bold text-sm">A</div>
        <div className="absolute bottom-2 left-1/2 -translate-x-1/2 text-cyan-500 font-bold text-sm">P</div>
      </div>

      {/* Slice Navigator */}
      <div className="bg-slate-800 px-4 py-3">
        <div className="flex items-center gap-4">
          <span className="text-xs text-slate-400">Slice</span>
          <input
            type="range"
            min="1"
            max="512"
            defaultValue="256"
            className="flex-1 h-1 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-cyan-500"
          />
          <span className="text-xs text-slate-300 font-mono w-16">256 / 512</span>
        </div>
      </div>
    </div>
  )
}
