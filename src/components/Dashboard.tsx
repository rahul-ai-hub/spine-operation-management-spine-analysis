import { useState, useMemo } from 'react'
import { Users, Target, CheckCircle, Clock, ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react'
import { Patient } from '../data/mockPatients'

interface DashboardProps {
  patientList: Patient[]
  onSelectPatient: (id: string) => void
  onViewChange: (view: any) => void
  onFilterChange: (filter: string) => void
}

const themeClasses: Record<string, { bg: string, text: string }> = {
  sky: { bg: 'bg-[#8968CD]/20', text: 'text-[#8968CD]' },
  blue: { bg: 'bg-blue-100', text: 'text-blue-600' },
  emerald: { bg: 'bg-emerald-100', text: 'text-emerald-600' },
  amber: { bg: 'bg-amber-100', text: 'text-amber-600' },
}

const today = new Date()
const TODAY_DATE = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}-${String(today.getDate()).padStart(2, '0')}`

export default function Dashboard({ patientList, onSelectPatient, onViewChange, onFilterChange }: DashboardProps) {
  const [recentPage, setRecentPage] = useState(0)
  const ITEMS_PER_PAGE = 4
  
  const totalPages = Math.ceil(patientList.length / ITEMS_PER_PAGE)
  const recentPatients = useMemo(() => {
    const start = recentPage * ITEMS_PER_PAGE
    return patientList.slice(start, start + ITEMS_PER_PAGE)
  }, [patientList, recentPage])

  const stats = [
    { label: 'Total Cases', value: patientList.length.toString(), change: '+2', icon: Users, theme: 'sky', filter: 'all' },
    { label: 'Active Plans', value: patientList.filter(p => p.status === 'scheduled' || p.status === 'pre-op').length.toString(), change: '+1', icon: Target, theme: 'blue', filter: 'scheduled' },
    { label: 'Completed', value: patientList.filter(p => p.status === 'discharged').length.toString(), change: '0', icon: CheckCircle, theme: 'emerald', filter: 'discharged' },
    { label: 'Pending Review', value: patientList.filter(p => p.imagingStatus === 'pending').length.toString(), change: '-1', icon: Clock, theme: 'amber', filter: 'pending-imaging' },
  ]
  
  return (
    <div className="p-6 h-full bg-slate-50 dark:bg-slate-900 transition-colors duration-300">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-slate-800 dark:text-white">Clinical Overview</h2>
          <p className="text-slate-500 dark:text-slate-400 mt-1">Real-time surgical planning and patient status monitoring</p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat, idx) => {
            const Icon = stat.icon
            const colors = themeClasses[stat.theme] || themeClasses.sky
            return (
              <div 
                key={idx} 
                onClick={() => {
                  onFilterChange(stat.filter)
                  onViewChange('patient-worklist')
                }}
                className="bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-700 hover:shadow-md transition-all cursor-pointer group transition-colors"
              >
                <div className="flex items-center justify-between mb-4">
                  <div className={`w-12 h-12 ${colors.bg} dark:bg-opacity-10 rounded-xl flex items-center justify-center transition-transform group-hover:scale-110`}>
                    <Icon className={`w-6 h-6 ${colors.text}`} />
                  </div>
                  <span className="text-emerald-500 text-sm font-bold bg-emerald-50 dark:bg-emerald-500/10 px-2 py-1 rounded-lg">
                    {stat.change}
                  </span>
                </div>
                <h3 className="text-3xl font-bold text-slate-800 dark:text-white mb-1 group-hover:text-[#8968CD] transition-colors">{stat.value}</h3>
                <p className="text-sm font-medium text-slate-500 dark:text-slate-400 uppercase tracking-wider">{stat.label}</p>
              </div>
            )
          })}
        </div>

        {/* Lower Grid: Recent Patients & Schedule */}
        <div className="grid grid-cols-3 gap-6 pb-8">
          {/* Recent Patients */}
          <div className="col-span-2 bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 flex flex-col overflow-hidden transition-colors">
            <div className="p-5 border-b border-slate-200 dark:border-slate-700 flex items-center justify-between transition-colors">
              <h3 className="font-bold text-slate-800 dark:text-white tracking-tight">Recent Patients</h3>
              <button 
                onClick={() => onViewChange('patient-worklist')}
                className="text-xs font-bold text-[#8968CD] hover:text-[#A58BF1] uppercase tracking-widest transition-colors"
              >
                View All
              </button>
            </div>
            <div className="divide-y divide-slate-100 dark:divide-slate-700 flex-1 transition-colors">
              {recentPatients.map((patient) => (
                <div
                  key={patient.id}
                  className="p-4 flex items-center justify-between hover:bg-slate-50 dark:hover:bg-slate-700/50 cursor-pointer transition-all group"
                  onClick={() => onSelectPatient(patient.id)}
                >
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 bg-gradient-to-br from-[#8968CD] to-[#6F4685] rounded-full flex items-center justify-center text-white font-bold shadow-md transition-transform group-hover:scale-110">
                      {patient.name.split(' ').map(n => n[0]).join('')}
                    </div>
                    <div>
                      <p className="font-bold text-slate-800 dark:text-white transition-colors">{patient.name}</p>
                      <p className="text-sm text-slate-500 dark:text-slate-400">{patient.age} yrs | {patient.diagnosis}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                      patient.status === 'discharged' ? 'bg-emerald-100 text-emerald-700' :
                      patient.status === 'in-surgery' ? 'bg-amber-100 text-amber-700' :
                      patient.status === 'scheduled' || patient.status === 'pre-op' ? 'bg-[#8968CD]/20 text-[#8968CD]' :
                      'bg-slate-100 text-slate-700'
                    }`}>
                      {patient.status.replace('-', ' ')}
                    </span>
                    <ArrowRight className="w-5 h-5 text-slate-300 group-hover:text-[#8968CD] transition-colors" />
                  </div>
                </div>
              ))}
            </div>

            {/* Pagination Controls */}
            {totalPages > 1 && (
              <div className="p-4 border-t border-slate-100 dark:border-slate-700 flex items-center justify-between bg-slate-50/50 dark:bg-slate-900/50 transition-colors">
                <span className="text-xs text-slate-500 dark:text-slate-400 font-medium tracking-tight">
                  Showing {recentPage * ITEMS_PER_PAGE + 1} to {Math.min((recentPage + 1) * ITEMS_PER_PAGE, patientList.length)} of {patientList.length} patients
                </span>
                <div className="flex gap-2">
                  <button 
                    onClick={() => setRecentPage(p => Math.max(0, p - 1))}
                    disabled={recentPage === 0}
                    className="p-2 border border-slate-200 dark:border-slate-700 rounded-lg bg-white dark:bg-slate-800 hover:bg-slate-50 dark:hover:bg-slate-700 disabled:opacity-30 transition-all active:scale-95 shadow-sm"
                  >
                    <ChevronLeft className="w-4 h-4 text-slate-600 dark:text-slate-300" />
                  </button>
                  <button 
                    onClick={() => setRecentPage(p => Math.min(totalPages - 1, p + 1))}
                    disabled={recentPage === totalPages - 1}
                    className="p-2 border border-slate-200 dark:border-slate-700 rounded-lg bg-white dark:bg-slate-800 hover:bg-slate-50 dark:hover:bg-slate-700 disabled:opacity-30 transition-all active:scale-95 shadow-sm"
                  >
                    <ChevronRight className="w-4 h-4 text-slate-600 dark:text-slate-300" />
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Quick Actions & Stats */}
          <div className="space-y-6">
            <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 p-5">
              <div className="flex items-center justify-between mb-5">
                <h3 className="font-bold text-slate-800 dark:text-white tracking-tight">Today's Schedule</h3>
                <div className="flex items-center gap-1.5 px-3 py-1 bg-slate-50 dark:bg-slate-900/50 border border-slate-100 dark:border-slate-700 rounded-full">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
                  <span className="text-[10px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">{today.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</span>
                </div>
              </div>
              <div className="space-y-4">
                {patientList.filter(p => (p.status === 'scheduled' || p.status === 'pre-op') && p.surgeryDate === TODAY_DATE).slice(0, 3).map((patient, idx) => (
                  <div 
                    key={patient.id}
                    className="flex gap-4 p-4 bg-slate-50/50 dark:bg-slate-900/40 hover:bg-sky-50 dark:hover:bg-[#8968CD]/10 transition-all duration-300 border border-slate-100 dark:border-slate-700 hover:border-sky-100 dark:hover:border-[#8968CD]/30 rounded-2xl cursor-pointer shadow-sm hover:shadow-md group transition-colors"
                    onClick={() => onSelectPatient(patient.id)}
                  >
                    <div className="flex flex-col items-center justify-center pr-4 border-r border-slate-100 dark:border-slate-700 min-w-[64px] transition-colors">
                      <p className="text-xs font-bold text-[#8968CD] dark:text-[#A58BF1] uppercase tracking-widest">{idx === 0 ? '09:00' : idx === 1 ? '11:45' : '14:30'}</p>
                      <p className="text-[10px] font-medium text-slate-400 dark:text-slate-500">AM</p>
                    </div>
                    <div className="flex-1 space-y-1">
                      <div className="flex items-center justify-between">
                        <p className="text-sm font-bold text-slate-800 dark:text-slate-100 group-hover:text-[#8968CD] transition-colors uppercase tracking-tight">{patient.name}</p>
                        <span className="text-[10px] font-bold text-slate-400">OR {idx + 1}</span>
                      </div>
                      <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-1">{patient.diagnosis}</p>
                      <div className="flex items-center gap-2 mt-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#8968CD]"></span>
                        <span className="text-[10px] font-medium text-slate-400 uppercase tracking-widest">Pre-Op Analysis ready</span>
                      </div>
                    </div>
                  </div>
                ))}
                {patientList.filter(p => (p.status === 'scheduled' || p.status === 'pre-op') && p.surgeryDate === TODAY_DATE).length === 0 && (
                  <p className="text-sm text-slate-500 text-center py-8 bg-slate-50/50 dark:bg-slate-900/50 rounded-2xl border border-dashed border-slate-200 dark:border-slate-700">No surgeries scheduled for today.</p>
                )}
              </div>
            </div>

            <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 p-5 transition-colors">
              <h3 className="font-bold text-slate-800 dark:text-white mb-2 tracking-tight">AI Accuracy Stats</h3>
              <div className="space-y-4 mt-4">
                <div>
                  <div className="flex justify-between text-sm mb-1.5">
                    <span className="text-slate-500 dark:text-slate-400 font-medium tracking-tight">Trajectory Accuracy</span>
                    <span className="font-bold text-slate-700 dark:text-slate-200">98.2%</span>
                  </div>
                  <div className="h-2 bg-slate-100 dark:bg-slate-700 rounded-full overflow-hidden shadow-inner transition-colors">
                    <div className="h-full w-[98%] bg-gradient-to-r from-[#8968CD] to-emerald-500 rounded-full shadow-[0_0_8px_rgba(137,104,205,0.3)]"></div>
                  </div>
                </div>
                <div>
                  <div className="flex justify-between text-sm mb-1.5">
                    <span className="text-slate-500 dark:text-slate-400 font-medium tracking-tight">Segmentation Dice</span>
                    <span className="font-bold text-slate-700 dark:text-slate-200">94.7%</span>
                  </div>
                  <div className="h-2 bg-slate-100 dark:bg-slate-700 rounded-full overflow-hidden shadow-inner transition-colors">
                    <div className="h-full w-[95%] bg-gradient-to-r from-[#8968CD] to-emerald-500 rounded-full shadow-[0_0_8px_rgba(137,104,205,0.3)]"></div>
                  </div>
                </div>
                <div>
                  <div className="flex justify-between text-sm mb-1.5">
                    <span className="text-slate-500 dark:text-slate-400 font-medium tracking-tight">Screw Sizing</span>
                    <span className="font-bold text-slate-700 dark:text-slate-200">96.8%</span>
                  </div>
                  <div className="h-2 bg-slate-100 dark:bg-slate-700 rounded-full overflow-hidden shadow-inner transition-colors">
                    <div className="h-full w-[97%] bg-gradient-to-r from-[#8968CD] to-emerald-500 rounded-full shadow-[0_0_8px_rgba(137,104,205,0.3)]"></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
