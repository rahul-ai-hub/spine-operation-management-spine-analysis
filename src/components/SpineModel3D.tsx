import { useState } from 'react'
import { RotateCcw, Layers, Crosshair } from 'lucide-react'

export default function SpineModel3D() {
  const [showScrews, setShowScrews] = useState(true)
  const [showVertebrae, setShowVertebrae] = useState(true)
  const [selectedLevel, setSelectedLevel] = useState<string | null>('L4')

  const vertebraeLevels = ['L1', 'L2', 'L3', 'L4', 'L5', 'S1']

  return (
    <div className="bg-slate-900 rounded-xl overflow-hidden flex flex-col">
      {/* Toolbar */}
      <div className="bg-slate-800 px-4 py-2 flex items-center justify-between">
        <h3 className="text-sm font-medium text-white">3D Spine Model</h3>
        <div className="flex items-center gap-2">
          <button
            onClick={() => setShowVertebrae(!showVertebrae)}
            className={`p-1.5 rounded transition-colors ${showVertebrae ? 'bg-cyan-600' : 'bg-slate-700'}`}
            title="Toggle Vertebrae"
          >
            <Layers className="w-4 h-4 text-white" />
          </button>
          <button
            onClick={() => setShowScrews(!showScrews)}
            className={`p-1.5 rounded transition-colors ${showScrews ? 'bg-emerald-600' : 'bg-slate-700'}`}
            title="Toggle Screws"
          >
            <Crosshair className="w-4 h-4 text-white" />
          </button>
          <button className="p-1.5 hover:bg-slate-700 rounded transition-colors" title="Reset View">
            <RotateCcw className="w-4 h-4 text-slate-300" />
          </button>
        </div>
      </div>

      {/* 3D Viewer Area */}
      <div className="flex-1 relative min-h-[400px] bg-gradient-to-b from-slate-900 to-slate-800">
        {/* Simulated 3D Spine */}
        <div className="absolute inset-0 flex items-center justify-center">
          <svg viewBox="0 0 200 500" className="h-full max-h-[450px]">
            {/* Vertebrae stack */}
            {vertebraeLevels.map((level, index) => {
              const y = 50 + index * 70
              const isSelected = selectedLevel === level
              const hasScrew = ['L4', 'L5'].includes(level)

              return (
                <g key={level} onClick={() => setSelectedLevel(level)} className="cursor-pointer">
                  {/* Vertebral body */}
                  {showVertebrae && (
                    <>
                      <ellipse
                        cx="100"
                        cy={y}
                        rx="40"
                        ry="25"
                        fill={isSelected ? '#0ea5e9' : '#4b5563'}
                        stroke={isSelected ? '#22d3ee' : '#6b7280'}
                        strokeWidth="2"
                        className="transition-colors"
                      />
                      {/* Pedicles */}
                      <ellipse cx="55" cy={y + 10} rx="12" ry="10" fill={isSelected ? '#0284c7' : '#374151'} />
                      <ellipse cx="145" cy={y + 10} rx="12" ry="10" fill={isSelected ? '#0284c7' : '#374151'} />
                      {/* Spinous process */}
                      <ellipse cx="100" cy={y + 35} rx="8" ry="20" fill={isSelected ? '#0369a1' : '#374151'} />
                    </>
                  )}

                  {/* Screws */}
                  {showScrews && hasScrew && (
                    <>
                      {/* Left screw */}
                      <line
                        x1="20"
                        y1={y - 5}
                        x2="70"
                        y2={y + 5}
                        stroke="#22c55e"
                        strokeWidth="4"
                        strokeLinecap="round"
                      />
                      <circle cx="20" cy={y - 5} r="5" fill="#22c55e" />

                      {/* Right screw */}
                      <line
                        x1="180"
                        y1={y - 5}
                        x2="130"
                        y2={y + 5}
                        stroke="#22c55e"
                        strokeWidth="4"
                        strokeLinecap="round"
                      />
                      <circle cx="180" cy={y - 5} r="5" fill="#22c55e" />
                    </>
                  )}

                  {/* Level label */}
                  <text
                    x="100"
                    y={y + 5}
                    textAnchor="middle"
                    fill={isSelected ? '#fff' : '#9ca3af'}
                    fontSize="12"
                    fontWeight="600"
                  >
                    {level}
                  </text>
                </g>
              )
            })}

            {/* Intervertebral discs */}
            {showVertebrae && vertebraeLevels.slice(0, -1).map((_, index) => (
              <ellipse
                key={`disc-${index}`}
                cx="100"
                cy={85 + index * 70}
                rx="35"
                ry="8"
                fill="#1e40af"
                opacity="0.6"
              />
            ))}
          </svg>
        </div>

        {/* Legend */}
        <div className="absolute bottom-4 left-4 bg-slate-800/80 rounded-lg p-3 text-xs">
          <div className="flex items-center gap-2 mb-2">
            <div className="w-3 h-3 rounded bg-cyan-500"></div>
            <span className="text-slate-300">Selected Vertebra</span>
          </div>
          <div className="flex items-center gap-2 mb-2">
            <div className="w-3 h-3 rounded bg-emerald-500"></div>
            <span className="text-slate-300">Planned Screws</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded bg-blue-700"></div>
            <span className="text-slate-300">Intervertebral Disc</span>
          </div>
        </div>

        {/* Rotation hint */}
        <div className="absolute bottom-4 right-4 text-xs text-slate-500">
          Click + Drag to rotate
        </div>
      </div>

      {/* Level Selector */}
      <div className="bg-slate-800 px-4 py-3">
        <div className="flex items-center gap-2">
          <span className="text-xs text-slate-400">Level:</span>
          <div className="flex gap-1">
            {vertebraeLevels.map((level) => (
              <button
                key={level}
                onClick={() => setSelectedLevel(level)}
                className={`px-3 py-1 text-xs rounded transition-colors ${
                  selectedLevel === level
                    ? 'bg-cyan-600 text-white'
                    : 'bg-slate-700 text-slate-300 hover:bg-slate-600'
                }`}
              >
                {level}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
