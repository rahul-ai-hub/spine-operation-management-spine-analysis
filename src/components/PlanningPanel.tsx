import { useState } from 'react'
import { ChevronDown, ChevronUp, CheckCircle, AlertTriangle, Sparkles, Download, Share2, Loader2, X, ShieldCheck, AlertCircle, CheckCircle2 } from 'lucide-react'
import { jsPDF } from 'jspdf'
import { Patient } from '../data/mockPatients'

interface ScrewPlan {
  level: string
  side: 'L' | 'R'
  diameter: number
  length: number
  transverseAngle: number
  sagittalAngle: number
  entryPoint: { x: number; y: number; z: number }
  status: 'optimal' | 'warning' | 'error'
  confidence: number
}

const mockScrewPlans: ScrewPlan[] = [
  {
    level: 'L4',
    side: 'L',
    diameter: 6.5,
    length: 45,
    transverseAngle: 15,
    sagittalAngle: 5,
    entryPoint: { x: 12.3, y: 45.6, z: 78.9 },
    status: 'optimal',
    confidence: 98,
  },
  {
    level: 'L4',
    side: 'R',
    diameter: 6.5,
    length: 45,
    transverseAngle: 14,
    sagittalAngle: 4,
    entryPoint: { x: -12.5, y: 45.8, z: 79.1 },
    status: 'optimal',
    confidence: 97,
  },
  {
    level: 'L5',
    side: 'L',
    diameter: 7.0,
    length: 50,
    transverseAngle: 20,
    sagittalAngle: 8,
    entryPoint: { x: 14.2, y: 52.3, z: 85.4 },
    status: 'warning',
    confidence: 89,
  },
  {
    level: 'L5',
    side: 'R',
    diameter: 7.0,
    length: 50,
    transverseAngle: 18,
    sagittalAngle: 7,
    entryPoint: { x: -14.0, y: 52.1, z: 85.2 },
    status: 'optimal',
    confidence: 95,
  },
]

interface PlanningPanelProps {
  patient: Patient | null
}

export default function PlanningPanel({ patient }: PlanningPanelProps) {
  const [screws, setScrews] = useState<ScrewPlan[]>(mockScrewPlans)
  const [expandedScrew, setExpandedScrew] = useState<string | null>('L4-L')
  const [isExporting, setIsExporting] = useState(false)
  const [showToast, setShowToast] = useState(false)
  const [isOptimizing, setIsOptimizing] = useState(false)
  const [isFinalizeModalOpen, setIsFinalizeModalOpen] = useState(false)
  const [savingState, setSavingState] = useState<string | null>(null) // To track feedback for "Apply Changes"
  const [isPlanApproved, setIsPlanApproved] = useState(false)

  const handleOptimize = async () => {
    setIsOptimizing(true)
    // Simulate AI processing
    await new Promise(resolve => setTimeout(resolve, 2500))
    
    setScrews(prev => prev.map(screw => ({
      ...screw,
      status: 'optimal' as const,
      confidence: Math.max(96, screw.confidence + 2)
    })))
    
    setIsOptimizing(false)
  }

  const handleScrewUpdate = (level: string, side: 'L' | 'R', field: keyof ScrewPlan | string, value: any) => {
    setScrews(prev => prev.map(screw => {
      if (screw.level === level && screw.side === side) {
        if (field.includes('.')) {
          const [parent, child] = field.split('.')
          return {
            ...screw,
            [parent]: {
              ...(screw[parent as keyof ScrewPlan] as any),
              [child]: value
            }
          }
        }
        return { ...screw, [field]: value }
      }
      return screw
    }))
  }

  const handleApplyChanges = async (key: string) => {
    setSavingState(key)
    await new Promise(resolve => setTimeout(resolve, 600))
    setSavingState(null)
  }

  const generatePDF = () => {
    console.log('PDF Generation initiated for patient:', patient?.name)
    if (!patient) {
      alert('No patient data available for PDF generation.')
      return
    }
    setIsExporting(true)

    try {
      console.log('Initializing jsPDF...')
      const doc = new jsPDF({
        orientation: 'p',
        unit: 'mm',
        format: 'a4'
      })
      
      const timestamp = new Date().toLocaleString()
      console.log('Generating content at:', timestamp)

      // Header
      doc.setFillColor(137, 104, 205) // Amethyst Purple RGB
      doc.rect(0, 0, 210, 40, 'F')
      
      doc.setTextColor(255, 255, 255)
      doc.setFontSize(24)
      doc.setFont('helvetica', 'bold')
      doc.text('AI Surgical Plan Report', 15, 20)
      
      doc.setFontSize(10)
      doc.setFont('helvetica', 'normal')
      doc.text(`Generated on: ${timestamp}`, 15, 30)

      // Patient Info Section
      doc.setTextColor(30, 41, 59) // slate-800
      doc.setFontSize(16)
      doc.setFont('helvetica', 'bold')
      doc.text('Patient Information', 15, 55)
      
      doc.setDrawColor(226, 232, 240) // slate-200
      doc.line(15, 58, 195, 58)

      doc.setFontSize(11)
      doc.setFont('helvetica', 'normal')
      doc.text(`Name: ${patient.name}`, 15, 68)
      doc.text(`MRN: ${patient.mrn}`, 15, 75)
      doc.text(`Gender/Age: ${patient.gender === 'M' ? 'Male' : 'Female'} / ${patient.age} yrs`, 110, 68)
      doc.text(`Diagnosis: ${patient.diagnosis}`, 15, 82)

      // Screw Planning Table
      doc.setFontSize(16)
      doc.setFont('helvetica', 'bold')
      doc.text('Screw Planning Details', 15, 100)
      doc.line(15, 103, 195, 103)

      let y = 115
      doc.setFontSize(10)
      doc.setFont('helvetica', 'bold')
      doc.text('Level', 15, y)
      doc.text('Side', 40, y)
      doc.text('Diameter', 65, y)
      doc.text('Length', 95, y)
      doc.text('Trans. Angle', 125, y)
      doc.text('Sag. Angle', 160, y)
      
      doc.setDrawColor(203, 213, 225) // slate-300
      doc.line(15, y + 2, 195, y + 2)
      
      y += 10
      doc.setFont('helvetica', 'normal')
      
      screws.forEach((screw) => {
        doc.text(String(screw.level), 15, y)
        doc.text(screw.side === 'L' ? 'Left' : 'Right', 40, y)
        doc.text(`${screw.diameter} mm`, 65, y)
        doc.text(`${screw.length} mm`, 95, y)
        doc.text(`${screw.transverseAngle}°`, 125, y)
        doc.text(`${screw.sagittalAngle}°`, 160, y)
        y += 8
      })

      // Visual Metadata
      y += 15
      doc.setFillColor(248, 250, 252) // slate-50
      doc.rect(15, y, 180, 25, 'F')
      doc.setTextColor(71, 85, 105) // slate-600
      doc.setFontSize(9)
      doc.text('Note: This document contains adjusted surgical trajectories based on surgeon review.', 20, y + 10)
      doc.text('Final clinical decisions remain the responsibility of the attending surgeon.', 20, y + 15)

      // Footer
      doc.setTextColor(148, 163, 184) // slate-400
      doc.text('SpineGuide AI - Intelligent Spine Navigation', 105, 285, { align: 'center' })
      const sanitizedName = patient.name.replace(/[^a-z0-9]/gi, '_').replace(/_{2,}/g, '_')
      const fileName = `Surgical_Plan_${sanitizedName}.pdf`
      doc.save(fileName)
      console.log('PDF Save command issued.')
      
      // Show success toast
      setShowToast(true)
      setTimeout(() => setShowToast(false), 3000)
    } catch (error) {
      console.error('PDF Generation failed:', error)
      alert('Failed to generate PDF. Check console for details.')
    } finally {
      setIsExporting(false)
    }
  }

  return (
    <aside className="w-80 bg-white dark:bg-slate-800 border-l border-slate-200 dark:border-slate-700 flex flex-col overflow-hidden">
      {/* Approval Banner */}
      <div className={`w-full py-2.5 px-4 flex items-center justify-center gap-2 transition-all duration-500 border-b ${
        isPlanApproved 
          ? 'bg-emerald-500 text-white border-emerald-600 shadow-sm' 
          : 'bg-gradient-to-r from-amber-500 to-orange-500 text-white border-amber-600 animate-pulse-subtle shadow-md'
      }`}>
        {isPlanApproved ? (
          <ShieldCheck className="w-4 h-4" />
        ) : (
          <AlertCircle className="w-4 h-4" />
        )}
        <span className="text-[11px] font-bold uppercase tracking-[0.1em]">
          {isPlanApproved ? 'Surgeon Approved Plan' : 'Plan Pending Review'}
        </span>
      </div>

      {/* Header */}
      <div className="p-4 border-b border-slate-200 dark:border-slate-700 bg-slate-50/50 dark:bg-slate-900/50">
        <div className="flex items-center justify-between mb-3">
          <h3 className="font-bold text-slate-800 dark:text-white tracking-tight">Screw Planning</h3>
        </div>

        <div className="flex gap-2">
          <button 
            onClick={handleOptimize}
            disabled={isOptimizing}
            className={`flex-1 flex items-center justify-center gap-2 py-2 bg-gradient-to-r from-[#8968CD] to-[#6F4685] text-white rounded-lg text-sm font-medium hover:opacity-90 transition-all shadow-sm active:scale-95 ${isOptimizing ? 'opacity-80 cursor-not-allowed' : ''}`}
          >
            {isOptimizing ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : (
              <Sparkles className="w-4 h-4 animate-bounce-subtle" />
            )}
            {isOptimizing ? 'Optimizing...' : 'AI Care'}
          </button>
          <button 
            onClick={generatePDF}
            disabled={isExporting}
            className={`p-2 border border-slate-200 dark:border-slate-700 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors ${isExporting ? 'opacity-50 cursor-not-allowed' : ''}`}
            title="Download PDF"
          >
            <Download className={`w-4 h-4 ${isExporting ? 'animate-pulse' : 'text-[#8968CD] dark:text-[#A58BF1]'}`} />
          </button>
          <button className="p-2 border border-slate-200 dark:border-slate-700 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors">
            <Share2 className="w-4 h-4 text-slate-600 dark:text-slate-400" />
          </button>
        </div>
      </div>
      {/* Toast Notification */}
      {showToast && (
        <div className="fixed bottom-8 left-1/2 -translate-x-1/2 z-[100] animate-in fade-in slide-in-from-bottom-4 duration-300">
          <div className="bg-[#8968CD] text-white px-6 py-3 rounded-2xl shadow-2xl flex items-center gap-3 border border-purple-400/30">
            <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center">
              <CheckCircle2 className="w-5 h-5 text-white" />
            </div>
            <div>
              <p className="font-bold text-sm">Report downloaded successfully</p>
              <p className="text-[10px] text-white/70">Surgical plan saved to local storage</p>
            </div>
          </div>
        </div>
      )}
      {/* Screw List */}
      <div className="flex-1 overflow-y-auto relative bg-white dark:bg-slate-800">
        {isOptimizing && (
          <div className="absolute inset-0 bg-white/60 dark:bg-slate-900/60 backdrop-blur-[2px] z-10 flex flex-col items-center justify-center p-6 text-center animate-in fade-in duration-500">
            <div className="w-full max-w-[200px] h-1.5 bg-slate-100 dark:bg-slate-700 rounded-full overflow-hidden mb-6 shadow-inner">
              <div className="h-full bg-gradient-to-r from-[#8968CD] to-[#6F4685] animate-progress-fast shadow-[0_0_12px_rgba(137,104,205,0.4)]"></div>
            </div>
            <div className="space-y-2">
              <p className="text-[11px] font-bold text-[#8968CD] dark:text-[#A58BF1] animate-pulse tracking-widest uppercase">Optimizing Trajectories</p>
              <p className="text-[10px] text-slate-500 dark:text-slate-400 font-medium">AI is recalculating medial cortex clearance...</p>
            </div>
          </div>
        )}
        {screws.map((screw) => {
          const key = `${screw.level}-${screw.side}`
          const isExpanded = expandedScrew === key

          return (
            <div key={key} className="border-b border-slate-100 dark:border-slate-700 last:border-0 transition-colors">
              <button
                onClick={() => setExpandedScrew(isExpanded ? null : key)}
                className={`w-full px-4 py-3.5 flex items-center justify-between hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-all ${isExpanded ? 'bg-slate-50/50 dark:bg-slate-700/30' : ''}`}
              >
                <div className="flex items-center gap-3">
                  <div className={`w-9 h-9 rounded-xl flex items-center justify-center shadow-sm transition-colors ${
                    screw.status === 'optimal' ? 'bg-emerald-50' :
                    screw.status === 'warning' ? 'bg-amber-50' : 'bg-red-50'
                  }`}>
                    {screw.status === 'optimal' ? (
                      <CheckCircle className="w-5 h-5 text-emerald-600" />
                    ) : screw.status === 'warning' ? (
                      <AlertTriangle className="w-5 h-5 text-amber-600" />
                    ) : (
                      <AlertTriangle className="w-5 h-5 text-red-600" />
                    )}
                  </div>
                  <div className="text-left">
                    <p className="font-semibold text-slate-800 dark:text-white text-sm transition-colors">{screw.level} {screw.side === 'L' ? 'Left' : 'Right'}</p>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400 font-medium">{screw.diameter}mm x {screw.length}mm</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="text-right">
                    <p className={`text-[10px] font-bold uppercase tracking-wider ${
                      screw.confidence >= 95 ? 'text-emerald-600' :
                      screw.confidence >= 85 ? 'text-amber-600' : 'text-red-600'
                    }`}>
                      {screw.confidence}%
                    </p>
                    <p className="text-[9px] text-slate-400 dark:text-slate-500 font-medium">Confidence</p>
                  </div>
                  {isExpanded ? (
                    <ChevronUp className="w-4 h-4 text-slate-400 dark:text-slate-500" />
                  ) : (
                    <ChevronDown className="w-4 h-4 text-slate-400 dark:text-slate-500" />
                  )}
                </div>
              </button>

              {isExpanded && (
                <div className="px-4 pb-4 space-y-4 animate-in slide-in-from-top-2 duration-200">
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-tight block mb-1.5 ml-1">Diameter</label>
                      <div className="relative">
                        <input
                          type="number"
                          value={screw.diameter}
                          step="0.5"
                          onChange={(e) => handleScrewUpdate(screw.level, screw.side, 'diameter', parseFloat(e.target.value) || 0)}
                          className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl text-sm font-medium focus:outline-none focus:ring-2 focus:ring-[#8968CD] transition-all text-slate-700 dark:text-slate-200"
                        />
                        <span className="absolute right-3 top-1/2 -translate-y-1/2 text-[10px] font-bold text-slate-400 dark:text-slate-500">mm</span>
                      </div>
                    </div>
                    <div>
                      <label className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-tight block mb-1.5 ml-1">Length</label>
                      <div className="relative">
                        <input
                          type="number"
                          value={screw.length}
                          onChange={(e) => handleScrewUpdate(screw.level, screw.side, 'length', parseFloat(e.target.value) || 0)}
                          className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl text-sm font-medium focus:outline-none focus:ring-2 focus:ring-[#8968CD] transition-all text-slate-700 dark:text-slate-200"
                        />
                        <span className="absolute right-3 top-1/2 -translate-y-1/2 text-[10px] font-bold text-slate-400 dark:text-slate-500">mm</span>
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-tight block mb-1.5 ml-1">Trans. Angle</label>
                      <div className="relative">
                        <input
                          type="number"
                          value={screw.transverseAngle}
                          onChange={(e) => handleScrewUpdate(screw.level, screw.side, 'transverseAngle', parseFloat(e.target.value) || 0)}
                          className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl text-sm font-medium focus:outline-none focus:ring-2 focus:ring-[#8968CD] transition-all text-slate-700 dark:text-slate-200"
                        />
                        <span className="absolute right-3 top-1/2 -translate-y-1/2 text-[10px] font-bold text-slate-400 dark:text-slate-500">°</span>
                      </div>
                    </div>
                    <div>
                      <label className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-tight block mb-1.5 ml-1">Sag. Angle</label>
                      <div className="relative">
                        <input
                          type="number"
                          value={screw.sagittalAngle}
                          onChange={(e) => handleScrewUpdate(screw.level, screw.side, 'sagittalAngle', parseFloat(e.target.value) || 0)}
                          className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl text-sm font-medium focus:outline-none focus:ring-2 focus:ring-[#8968CD] transition-all text-slate-700 dark:text-slate-200"
                        />
                        <span className="absolute right-3 top-1/2 -translate-y-1/2 text-[10px] font-bold text-slate-400 dark:text-slate-500">°</span>
                      </div>
                    </div>
                  </div>

                  <div>
                    <label className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-tight block mb-1.5 ml-1">Entry Point (X, Y, Z)</label>
                    <div className="grid grid-cols-3 gap-2">
                      <input
                        type="number"
                        value={screw.entryPoint.x}
                        onChange={(e) => handleScrewUpdate(screw.level, screw.side, 'entryPoint.x', parseFloat(e.target.value) || 0)}
                        className="px-2 py-2.5 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl text-xs font-bold text-center focus:outline-none focus:ring-2 focus:ring-[#8968CD] text-slate-700 dark:text-slate-200 transition-colors"
                      />
                      <input
                        type="number"
                        value={screw.entryPoint.y}
                        onChange={(e) => handleScrewUpdate(screw.level, screw.side, 'entryPoint.y', parseFloat(e.target.value) || 0)}
                        className="px-2 py-2.5 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl text-xs font-bold text-center focus:outline-none focus:ring-2 focus:ring-[#8968CD] text-slate-700 dark:text-slate-200 transition-colors"
                      />
                      <input
                        type="number"
                        value={screw.entryPoint.z}
                        onChange={(e) => handleScrewUpdate(screw.level, screw.side, 'entryPoint.z', parseFloat(e.target.value) || 0)}
                        className="px-2 py-2.5 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl text-xs font-bold text-center focus:outline-none focus:ring-2 focus:ring-[#8968CD] text-slate-700 dark:text-slate-200 transition-colors"
                      />
                    </div>
                  </div>

                  {screw.status === 'warning' && (
                    <div className="flex items-start gap-2.5 p-3 bg-amber-50/50 dark:bg-amber-900/10 border border-amber-100 dark:border-amber-900/30 rounded-xl animate-pulse-subtle">
                      <AlertTriangle className="w-4 h-4 text-amber-600 dark:text-amber-400 mt-0.5 flex-shrink-0" />
                      <p className="text-[11px] text-amber-800 dark:text-amber-200 leading-relaxed font-medium">
                        Medial cortex clearance is 1.8mm. AI suggests a 2.5° lateral adjustment to optimize safety margin.
                      </p>
                    </div>
                  )}

                  <div className="flex gap-2 pt-2 border-t border-slate-100 dark:border-slate-700">
                    <button 
                      onClick={() => {
                        setScrews(prev => prev.map(s => s.level === screw.level && s.side === screw.side ? mockScrewPlans.find(m => m.level === s.level && m.side === s.side)! : s))
                      }}
                      className="flex-1 py-2.5 border border-slate-200 dark:border-slate-700 rounded-xl text-xs font-bold text-slate-500 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-700 transition-all active:scale-95 transition-colors"
                    >
                      Reset
                    </button>
                    <button 
                      onClick={() => handleApplyChanges(key)}
                      className="flex-1 py-2.5 bg-slate-100 dark:bg-slate-700 text-slate-800 dark:text-white rounded-xl text-xs font-bold hover:bg-slate-200 dark:hover:bg-slate-600 transition-all active:scale-95 flex items-center justify-center gap-2 transition-colors"
                    >
                      {savingState === key ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : null}
                      {savingState === key ? 'Saving...' : 'Apply Changes'}
                    </button>
                  </div>
                </div>
              )}
            </div>
          )
        })}
      </div>

      {/* Summary */}
      <div className="p-5 bg-slate-50/80 dark:bg-slate-900/80 border-t border-slate-200 dark:border-slate-700 transition-colors">
        <h4 className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest mb-4 ml-1">Planning Summary</h4>
        <div className="grid grid-cols-2 gap-4 text-xs">
          <div className="space-y-1">
            <span className="text-slate-500 dark:text-slate-400 font-medium">Total Screws</span>
            <p className="text-lg font-bold text-slate-800 dark:text-white">{screws.length}</p>
          </div>
          <div className="space-y-1 text-right">
            <span className="text-slate-500 dark:text-slate-400 font-medium">Avg Confidence</span>
            <p className={`text-lg font-bold ${
              Math.round(screws.reduce((acc, s) => acc + s.confidence, 0) / screws.length) >= 95 ? 'text-emerald-600 dark:text-emerald-400' : 'text-amber-600 dark:text-amber-400'
            }`}>
              {Math.round(screws.reduce((acc, s) => acc + s.confidence, 0) / screws.length)}%
            </p>
          </div>
          <div className="flex items-center gap-2 bg-emerald-50 dark:bg-emerald-900/20 px-3 py-2 rounded-xl border border-emerald-100 dark:border-emerald-900/30 shadow-sm">
            <CheckCircle className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
            <span className="font-bold text-emerald-700 dark:text-emerald-300">{screws.filter(s => s.status === 'optimal').length} <span className="text-[10px] font-medium opacity-70">Optimal</span></span>
          </div>
          <div className="flex items-center gap-2 bg-amber-50 dark:bg-amber-900/20 px-3 py-2 rounded-xl border border-amber-100 dark:border-amber-900/30 shadow-sm">
            <AlertTriangle className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400" />
            <span className="font-bold text-amber-700 dark:text-amber-300">{screws.filter(s => s.status === 'warning').length} <span className="text-[10px] font-medium opacity-70">Warnings</span></span>
          </div>
        </div>
        <button 
          onClick={() => setIsFinalizeModalOpen(true)}
          className={`w-full mt-6 py-3 rounded-2xl text-sm font-bold shadow-lg transition-all flex items-center justify-center gap-2 active:scale-95 group transition-colors ${
            isPlanApproved 
              ? 'bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-600 hover:bg-slate-200 dark:hover:bg-slate-600 shadow-none' 
              : 'bg-emerald-600 text-white shadow-emerald-600/20 hover:bg-emerald-700 hover:shadow-emerald-600/30'
          }`}
        >
          <CheckCircle className={`w-4 h-4 transition-transform group-hover:scale-110 ${isPlanApproved ? 'text-emerald-600 dark:text-emerald-400' : ''}`} />
          {isPlanApproved ? 'Plan Finalized' : 'Finalize Plan'}
        </button>
      </div>

      {/* Finalize Plan Disclaimer Modal */}
      {isFinalizeModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-300">
          <div className="bg-white dark:bg-slate-800 w-full max-w-md rounded-3xl shadow-2xl border border-slate-100 dark:border-slate-700 overflow-hidden animate-in zoom-in-95 duration-200">
            {/* Modal Header */}
            <div className="relative p-6 bg-gradient-to-br from-slate-50 to-white dark:from-slate-900/50 dark:to-slate-800 border-b border-slate-100 dark:border-slate-700">
              <button 
                onClick={() => setIsFinalizeModalOpen(false)}
                className="absolute right-4 top-4 p-2 text-slate-400 dark:text-slate-500 hover:text-slate-600 dark:hover:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-full transition-colors"
                title="Close"
              >
                <X className="w-5 h-5" />
              </button>
              <div className="w-12 h-12 bg-amber-100 dark:bg-amber-900/30 rounded-2xl flex items-center justify-center mb-4 transition-colors">
                <AlertCircle className="w-6 h-6 text-amber-600 dark:text-amber-400" />
              </div>
              <h3 className="text-xl font-bold text-slate-800 dark:text-white transition-colors">Final Review Required</h3>
              <p className="text-sm text-slate-500 dark:text-slate-400 mt-1 transition-colors">Please confirm you have reviewed the AI suggestions.</p>
            </div>

            {/* Modal Content */}
            <div className="p-6 space-y-4">
              <div className="p-4 bg-slate-50 dark:bg-slate-900/50 rounded-2xl border border-slate-200 dark:border-slate-700 transition-colors">
                <div className="flex gap-3">
                  <ShieldCheck className="w-5 h-5 text-emerald-600 dark:text-emerald-400 mt-0.5 flex-shrink-0" />
                  <div className="space-y-2">
                    <p className="text-sm font-bold text-slate-700 dark:text-slate-200 transition-colors">Surgeon's Disclaimer</p>
                    <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed font-medium transition-colors">
                      The trajectories and screw dimensions shown are <span className="text-emerald-700 dark:text-emerald-400 font-bold">AI-generated suggestions</span> based on pre-operative scan data. 
                    </p>
                    <p className="text-xs text-slate-500 dark:text-slate-500 leading-relaxed italic transition-colors">
                      "I hereby confirm that I have thoroughly reviewed the proposed surgical plan, verified the screw placements across all levels, and manually accepted these trajectories for navigation."
                    </p>
                  </div>
                </div>
              </div>

              <div className="flex gap-2 p-1 bg-red-50/50 dark:bg-red-900/10 rounded-xl border border-red-100 dark:border-red-900/30 transition-colors">
                <div className="p-1 px-2">
                  <p className="text-[10px] text-red-700 dark:text-red-400 font-bold uppercase tracking-wider transition-colors">Note</p>
                  <p className="text-[10px] text-red-600 dark:text-red-500 font-medium transition-colors">Final clinical decision remains the sole responsibility of the attending surgeon.</p>
                </div>
              </div>
            </div>

            {/* Modal Footer */}
            <div className="p-6 pt-0 flex gap-3">
              <button 
                onClick={() => setIsFinalizeModalOpen(false)}
                className="flex-1 py-3 px-4 border border-slate-200 dark:border-slate-700 rounded-2xl text-sm font-bold text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-700 transition-all active:scale-95 transition-colors"
              >
                Cancel
              </button>
              <button 
                onClick={() => {
                  setIsFinalizeModalOpen(false);
                  setIsPlanApproved(true);
                }}
                className="flex-1 py-3 px-4 bg-emerald-600 text-white rounded-2xl text-sm font-bold shadow-lg shadow-emerald-600/20 hover:bg-emerald-700 transition-all active:scale-95"
              >
                I Understand & Accept
              </button>
            </div>
          </div>
        </div>
      )}
    </aside>
  )
}
