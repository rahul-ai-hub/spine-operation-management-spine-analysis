import { useState } from 'react'
import { 
  ClipboardList, 
  Calendar, 
  CalendarCheck,
  CheckCircle2, 
  AlertCircle, 
  TrendingUp, 
  Search, 
  User,
  ArrowRight,
  MoreVertical,
  ChevronRight,
  ChevronLeft,
  Heart,
  Pill,
  Activity as ActivityIcon,
  History,
  Clock,
  X
} from 'lucide-react'
import { Patient } from '../data/mockPatients'

interface ScheduledReview {
  id: string
  patientId: string
  patientName: string
  date: string
  type: string
}

interface CareManagementProps {
  patientList: Patient[]
}

export default function CareManagement({ patientList }: CareManagementProps) {
  const [searchQuery, setSearchQuery] = useState('')
  const [recoveryFilter, setRecoveryFilter] = useState<'all' | 'excellent' | 'good' | 'fair' | 'poor'>('all')
  const [selectedPatientId, setSelectedPatientId] = useState<string | null>(null)
  const [isScheduleOpen, setIsScheduleOpen] = useState(false)
  const [scheduleSuccess, setScheduleSuccess] = useState(false)
  const [scheduleForm, setScheduleForm] = useState({
    patientId: '',
    date: '',
    type: 'ai-review'
  })
  const [scheduledReviews, setScheduledReviews] = useState<ScheduledReview[]>([
    { id: 'rev-1', patientId: '5', patientName: 'Vikram Desai', date: '2026-03-24', type: 'ai-review' },
    { id: 'rev-2', patientId: '7', patientName: 'Arjun Mehta', date: '2026-03-22', type: 'virtual' }
  ])

  const selectedPatient = selectedPatientId ? patientList.find(p => p.id === selectedPatientId) : null

  const handleSchedule = () => {
    const patient = patientList.find(p => p.id === scheduleForm.patientId)
    if (!patient) return

    const newReview: ScheduledReview = {
      id: `rev-${Date.now()}`,
      patientId: scheduleForm.patientId,
      patientName: patient.name,
      date: scheduleForm.date,
      type: scheduleForm.type
    }

    setScheduledReviews(prev => [newReview, ...prev])
    setScheduleSuccess(true)
    setTimeout(() => {
      setScheduleSuccess(false)
      setIsScheduleOpen(false)
      setScheduleForm({ patientId: '', date: '', type: 'ai-review' })
    }, 2000)
  }

  // Filter patients who are post-op or discharged (those who need care management)
  const carePatients = patientList.filter(p => 
    (p.status === 'post-op' || p.status === 'discharged') &&
    (p.name.toLowerCase().includes(searchQuery.toLowerCase()) || p.mrn.toLowerCase().includes(searchQuery.toLowerCase())) &&
    (recoveryFilter === 'all' || p.recoveryStatus === recoveryFilter)
  )

  const getRecoveryColor = (status?: string) => {
    switch (status) {
      case 'excellent': return 'text-emerald-500 bg-emerald-50 dark:bg-emerald-500/10'
      case 'good': return 'text-[#8968CD] bg-sky-50 dark:bg-[#8968CD]/10'
      case 'fair': return 'text-amber-500 bg-amber-50 dark:bg-amber-500/10'
      case 'poor': return 'text-rose-500 bg-rose-50 dark:bg-rose-500/10'
      default: return 'text-slate-400 bg-slate-50 dark:bg-slate-500/10'
    }
  }

  if (selectedPatient) {
    return (
      <div className="h-full flex flex-col bg-slate-50 dark:bg-slate-900 animate-in fade-in slide-in-from-right-4 duration-300 transition-colors">
        <div className="bg-white dark:bg-slate-800 border-b border-slate-200 dark:border-slate-700 px-8 py-5 flex items-center justify-between sticky top-0 z-10 transition-colors">
          <div className="flex items-center gap-6">
            <button 
              onClick={() => setSelectedPatientId(null)}
              className="p-2 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg transition-colors text-slate-500"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <div>
              <h2 className="text-2xl font-bold text-slate-800 dark:text-white">{selectedPatient.name} • Recovery History</h2>
              <p className="text-sm text-slate-500 dark:text-slate-400">{selectedPatient.mrn} • {selectedPatient.diagnosis}</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className={`px-4 py-1.5 rounded-full text-xs font-black uppercase tracking-widest ${getRecoveryColor(selectedPatient.recoveryStatus)}`}>
              Recovery: {selectedPatient.recoveryStatus}
            </div>
          </div>
        </div>

        <div className="flex-1 overflow-auto p-8 max-w-7xl mx-auto w-full">
          <div className="grid grid-cols-12 gap-8">
            {/* Left: Stats & Meds */}
            <div className="col-span-4 space-y-6">
              <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 p-6 shadow-sm">
                <h3 className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-6 flex items-center gap-2">
                  <ActivityIcon className="w-4 h-4 text-[#8968CD]" />
                  Recovery Metrics
                </h3>
                <div className="space-y-6">
                  <div>
                    <div className="flex justify-between mb-2">
                      <span className="text-xs font-bold text-slate-600 dark:text-slate-300">Pain Scale (0-10)</span>
                      <span className="text-sm font-black text-rose-500">{selectedPatient.metrics?.painScale}/10</span>
                    </div>
                    <div className="w-full h-2 bg-slate-100 dark:bg-slate-700 rounded-full overflow-hidden">
                      <div 
                        className="h-full bg-rose-500 rounded-full" 
                        style={{ width: `${(selectedPatient.metrics?.painScale || 0) * 10}%` }}
                      ></div>
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between mb-2">
                      <span className="text-xs font-bold text-slate-600 dark:text-slate-300">Mobility Progress</span>
                      <span className="text-sm font-black text-emerald-500">{selectedPatient.metrics?.mobility}%</span>
                    </div>
                    <div className="w-full h-2 bg-slate-100 dark:bg-slate-700 rounded-full overflow-hidden">
                      <div 
                        className="h-full bg-emerald-500 rounded-full" 
                        style={{ width: `${selectedPatient.metrics?.mobility || 0}%` }}
                      ></div>
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between mb-2">
                      <span className="text-xs font-bold text-slate-600 dark:text-slate-300">Medication Compliance</span>
                      <span className="text-sm font-black text-[#8968CD]">{selectedPatient.metrics?.medicationCompliance}%</span>
                    </div>
                    <div className="w-full h-2 bg-slate-100 dark:bg-slate-700 rounded-full overflow-hidden">
                      <div 
                        className="h-full bg-[#8968CD] rounded-full" 
                        style={{ width: `${selectedPatient.metrics?.medicationCompliance || 0}%` }}
                      ></div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 p-6 shadow-sm">
                <h3 className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-6 flex items-center gap-2">
                  <Pill className="w-4 h-4 text-[#8968CD]" />
                  Active Medications
                </h3>
                <div className="space-y-3">
                  {selectedPatient.medications?.map((med, idx) => (
                    <div key={idx} className="flex items-center gap-3 p-3 bg-slate-50 dark:bg-slate-900 border border-slate-100 dark:border-slate-700 rounded-xl">
                      <div className="w-2 h-2 rounded-full bg-[#8968CD]"></div>
                      <span className="text-sm text-slate-700 dark:text-slate-200 font-medium">{med}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right: History Timeline */}
            <div className="col-span-8">
              <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 p-8 shadow-sm">
                <h3 className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-8 flex items-center gap-2">
                  <History className="w-4 h-4 text-[#8968CD]" />
                  Clinical Recovery Timeline
                </h3>
                <div className="space-y-8 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px before:h-full before:w-0.5 before:bg-gradient-to-b before:from-sky-500 before:via-slate-200 dark:before:via-slate-700 before:to-transparent">
                  {selectedPatient.history?.map((event, idx) => (
                    <div key={idx} className="relative flex items-start gap-8 group">
                      <div className={`mt-1.5 w-10 h-10 rounded-full border-4 border-white dark:border-slate-700 shadow-sm flex items-center justify-center flex-shrink-0 z-10 ${
                        event.type === 'surgery' ? 'bg-rose-500' : 
                        event.type === 'milestone' ? 'bg-emerald-500' : 'bg-[#8968CD]'
                      }`}>
                        {event.type === 'surgery' ? <ActivityIcon className="w-4 h-4 text-white" /> : 
                         event.type === 'milestone' ? <CheckCircle2 className="w-4 h-4 text-white" /> :
                         <Calendar className="w-4 h-4 text-white" />}
                      </div>
                      <div className="flex-1 pb-8 border-b border-slate-50 dark:border-slate-700 group-last:border-0 group-last:pb-0">
                        <div className="flex items-center justify-between mb-1">
                          <h4 className="font-bold text-slate-800 dark:text-white uppercase tracking-tight">{event.label}</h4>
                          <span className="text-xs font-bold text-slate-400">{event.date}</span>
                        </div>
                        <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed italic">
                          "{event.description}"
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="h-full flex flex-col bg-slate-50 dark:bg-slate-900 transition-colors duration-300">
      {/* Header */}
      <div className="bg-white dark:bg-slate-800 border-b border-slate-200 dark:border-slate-700 px-8 py-6 transition-colors">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-2xl font-bold text-slate-800 dark:text-white flex items-center gap-3">
              <ClipboardList className="w-8 h-8 text-[#8968CD]" />
              Care Management
            </h1>
            <p className="text-slate-500 dark:text-slate-400 mt-1">Monitor post-operative recovery and follow-up schedules</p>
          </div>
          <div className="flex items-center gap-3">
            <div className="flex -space-x-2 mr-4">
              {[1, 2, 3].map(i => (
                <div key={i} className="w-8 h-8 rounded-full border-2 border-white dark:border-slate-700 bg-slate-200 flex items-center justify-center overflow-hidden">
                  <User className="w-4 h-4 text-slate-400" />
                </div>
              ))}
              <div className="w-8 h-8 rounded-full border-2 border-white dark:border-slate-700 bg-[#8968CD] flex items-center justify-center text-[10px] font-bold text-white">
                +12
              </div>
            </div>
            <button 
              onClick={() => setIsScheduleOpen(true)}
              className="px-4 py-2 bg-[#8968CD] hover:bg-sky-600 text-white rounded-xl font-bold text-sm transition-all shadow-md shadow-sky-500/20 active:scale-95"
            >
              Schedule Review
            </button>
          </div>
        </div>

        {/* Schedule Slide Panel */}
        {isScheduleOpen && (
          <>
            <div 
              className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-50 animate-in fade-in duration-300"
              onClick={() => setIsScheduleOpen(false)}
            />
            <div className="fixed right-0 top-0 h-full w-[450px] bg-white dark:bg-slate-800 shadow-2xl z-[60] animate-in slide-in-from-right duration-500 flex flex-col border-l border-slate-200 dark:border-slate-700 transition-colors">
              <div className="p-8 border-b border-slate-100 dark:border-slate-700 flex items-center justify-between transition-colors">
                <div>
                  <h3 className="text-xl font-bold text-slate-800 dark:text-white">Schedule Clinical Review</h3>
                  <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">Plan a post-operative follow-up</p>
                </div>
                <button 
                  onClick={() => setIsScheduleOpen(false)}
                  className="p-2 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg transition-colors"
                >
                  <X className="w-5 h-5 text-slate-400" />
                </button>
              </div>

              <div className="flex-1 overflow-auto p-8 space-y-8">
                {scheduleSuccess ? (
                  <div className="h-full flex flex-col items-center justify-center text-center animate-in zoom-in duration-300">
                    <div className="w-20 h-20 bg-emerald-100 dark:bg-emerald-500/20 text-emerald-500 rounded-full flex items-center justify-center mb-6">
                      <CheckCircle2 className="w-10 h-10" />
                    </div>
                    <h4 className="text-xl font-bold text-slate-800 dark:text-white mb-2">Review Scheduled!</h4>
                    <p className="text-slate-500 dark:text-slate-400 max-w-[280px]">The clinical team has been notified and the calendar is updated.</p>
                  </div>
                ) : (
                  <>
                    <div className="space-y-3">
                      <label className="text-xs font-bold text-slate-400 uppercase tracking-widest pl-1">Select Patient</label>
                      <select 
                        value={scheduleForm.patientId}
                        onChange={(e) => setScheduleForm({...scheduleForm, patientId: e.target.value})}
                        className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl text-slate-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-sky-500/20 transition-all font-medium"
                      >
                        <option value="">Choose a patient...</option>
                        {carePatients.map(p => (
                          <option key={p.id} value={p.id}>{p.name} ({p.mrn})</option>
                        ))}
                      </select>
                    </div>

                    <div className="space-y-3">
                      <label className="text-xs font-bold text-slate-400 uppercase tracking-widest pl-1">Review Type</label>
                      <div className="grid grid-cols-2 gap-3">
                        {[
                          { id: 'ai-review', label: 'AI Case Review', icon: ActivityIcon },
                          { id: 'virtual', label: 'Virtual Meet', icon: User },
                          { id: 'in-person', label: 'In-Person', icon: Calendar },
                          { id: 'emergency', label: 'Urgent Triage', icon: AlertCircle }
                        ].map(type => (
                          <button
                            key={type.id}
                            onClick={() => setScheduleForm({...scheduleForm, type: type.id})}
                            className={`flex items-center gap-3 p-4 rounded-2xl border-2 transition-all text-left ${
                              scheduleForm.type === type.id
                                ? 'border-sky-500 bg-sky-50 dark:bg-sky-500/10 text-[#8968CD] dark:text-sky-400'
                                : 'border-slate-100 dark:border-slate-700 hover:border-slate-200 dark:hover:border-slate-600 text-slate-600 dark:text-slate-400'
                            }`}
                          >
                            <type.icon className="w-4 h-4" />
                            <span className="text-xs font-bold">{type.label}</span>
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="space-y-3">
                      <label className="text-xs font-bold text-slate-400 uppercase tracking-widest pl-1">Review Date</label>
                      <div className="relative">
                        <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                        <input 
                          type="date" 
                          value={scheduleForm.date}
                          onChange={(e) => setScheduleForm({...scheduleForm, date: e.target.value})}
                          className="w-full pl-12 pr-4 py-3 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl text-slate-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-sky-500/20 transition-all font-medium"
                        />
                      </div>
                    </div>

                    <div className="pt-8 space-y-4">
                      <div className="flex items-center gap-3 p-4 bg-amber-50 dark:bg-amber-500/5 border border-amber-100 dark:border-amber-500/10 rounded-2xl">
                        <Clock className="w-5 h-5 text-amber-500 flex-shrink-0" />
                        <p className="text-xs text-amber-700 dark:text-amber-400 leading-snug">
                          <strong>Note:</strong> Scheduling will notify the assigned surgical team and nursing staff immediately.
                        </p>
                      </div>
                      <button 
                        onClick={handleSchedule}
                        disabled={!scheduleForm.patientId || !scheduleForm.date}
                        className="w-full py-4 bg-sky-500 hover:bg-sky-600 disabled:opacity-50 disabled:cursor-not-allowed text-white rounded-2xl font-black uppercase tracking-widest shadow-lg shadow-sky-500/20 transition-all active:scale-95 flex items-center justify-center gap-2"
                      >
                        Confirm Schedule
                        <ArrowRight className="w-4 h-4" />
                      </button>
                    </div>
                  </>
                )}
              </div>
            </div>
          </>
        )}

        <div className="flex flex-wrap items-center gap-4">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 dark:text-slate-500" />
            <input
              type="text"
              placeholder="Search by patient name or MRN..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-sky-500/20 text-slate-800 dark:text-white transition-all transition-colors"
            />
          </div>
          
          <div className="flex items-center gap-2 bg-slate-50 dark:bg-slate-900 p-1 rounded-xl border border-slate-200 dark:border-slate-700">
            {(['all', 'excellent', 'good', 'fair', 'poor'] as const).map(f => (
              <button
                key={f}
                onClick={() => setRecoveryFilter(f)}
                className={`px-4 py-1.5 rounded-lg text-xs font-bold capitalize transition-all ${
                  recoveryFilter === f 
                    ? 'bg-white dark:bg-slate-800 text-[#8968CD] dark:text-sky-400 shadow-sm' 
                    : 'text-slate-500 hover:text-slate-700 dark:hover:text-slate-300'
                }`}
              >
                {f}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Upcoming Reviews Section */}
      {scheduledReviews.length > 0 && !selectedPatientId && (
        <div className="px-8 pt-8 animate-in fade-in slide-in-from-top-4 duration-500">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest flex items-center gap-2">
              <CalendarCheck className="w-4 h-4 text-emerald-500" />
              Upcoming Clinical Reviews
            </h3>
            <span className="px-2 py-0.5 bg-emerald-100 dark:bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 text-[10px] font-black rounded-full uppercase">
              {scheduledReviews.length} Pending
            </span>
          </div>
          <div className="flex gap-4 overflow-x-auto pb-4 scrollbar-hide">
            {scheduledReviews.map(review => (
              <div 
                key={review.id}
                className="flex-shrink-0 w-80 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-2xl p-4 shadow-sm hover:shadow-md transition-all border-l-4 border-l-emerald-500"
              >
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <h4 className="font-bold text-slate-800 dark:text-white truncate max-w-[180px]">{review.patientName}</h4>
                    <div className="flex items-center gap-1.5 mt-0.5">
                      <Clock className="w-3 h-3 text-slate-400" />
                      <span className="text-[10px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-tighter">{review.date}</span>
                    </div>
                  </div>
                  <div className="px-2 py-1 bg-slate-50 dark:bg-slate-900 rounded-lg text-[10px] font-bold text-[#8968CD] dark:text-sky-400 uppercase">
                    {review.type.replace('-', ' ')}
                  </div>
                </div>
                <button 
                  onClick={() => setSelectedPatientId(review.patientId)}
                  className="w-full py-2 bg-slate-50 dark:bg-slate-900 hover:bg-sky-50 dark:hover:bg-sky-500/10 text-slate-600 dark:text-slate-300 hover:text-[#8968CD] dark:hover:text-sky-400 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-2"
                >
                  View case brief
                  <ArrowRight className="w-3 h-3" />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Grid Content */}
      <div className="flex-1 overflow-auto p-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 2xl:grid-cols-3 gap-6">
          {carePatients.map(patient => (
            <div 
              key={patient.id}
              className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-sm hover:shadow-md transition-all group overflow-hidden transition-colors"
            >
              <div className="p-5">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-gradient-to-br from-slate-100 to-slate-200 dark:from-slate-700 dark:to-slate-600 rounded-xl flex items-center justify-center text-slate-500 dark:text-slate-300 font-bold text-lg border border-slate-200 dark:border-slate-600">
                      {patient.name.split(' ').map(n => n[0]).join('')}
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <h3 className="font-bold text-slate-800 dark:text-white group-hover:text-sky-500 transition-colors uppercase tracking-tight">{patient.name}</h3>
                        {scheduledReviews.some(r => r.patientId === patient.id) && (
                          <span className="flex h-2 w-2 rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.5)]" title="Review Scheduled"></span>
                        )}
                      </div>
                      <p className="text-xs text-slate-500 dark:text-slate-400 font-medium">{patient.mrn} • {patient.diagnosis}</p>
                    </div>
                  </div>
                  <button className="p-2 hover:bg-slate-50 dark:hover:bg-slate-700 rounded-lg transition-colors">
                    <MoreVertical className="w-4 h-4 text-slate-400" />
                  </button>
                </div>

                <div className="grid grid-cols-2 gap-4 mb-5">
                  <div className="bg-slate-50 dark:bg-slate-900/50 p-3 rounded-xl border border-slate-100 dark:border-slate-700/50">
                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Next Follow-up</p>
                    <div className="flex items-center gap-2 text-slate-700 dark:text-slate-200">
                      <Calendar className="w-3.5 h-3.5 text-sky-500" />
                      <span className="text-sm font-bold">{patient.followUpDate}</span>
                    </div>
                  </div>
                  <div className={`p-3 rounded-xl border border-transparent ${getRecoveryColor(patient.recoveryStatus)}`}>
                    <p className="text-[10px] font-bold opacity-70 uppercase tracking-widest mb-1">Recovery Status</p>
                    <div className="flex items-center gap-2">
                      <TrendingUp className="w-3.5 h-3.5" />
                      <span className="text-sm font-black capitalize">{patient.recoveryStatus}</span>
                    </div>
                  </div>
                </div>

                <div className="bg-[#8968CD]/10 dark:bg-sky-900/10 rounded-xl p-4 border border-sky-100/50 dark:border-sky-500/10 mb-4">
                  <div className="flex items-center gap-2 mb-2">
                    <Heart className="w-3.5 h-3.5 text-rose-500" />
                    <span className="text-[10px] font-bold text-[#8968CD] dark:text-sky-400 uppercase tracking-widest">AI Recovery Summary</span>
                  </div>
                  <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed italic">
                    "{patient.followUpSummary}"
                  </p>
                </div>

                <div className="flex items-center justify-between pt-4 border-t border-slate-100 dark:border-slate-700">
                  <div className="flex items-center gap-3">
                    <div className="flex items-center gap-1.5">
                      <div className="w-2 h-2 rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.5)]"></div>
                      <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">In Sync</span>
                    </div>
                  </div>
                  <button 
                    onClick={() => setSelectedPatientId(patient.id)}
                    className="flex items-center gap-1.5 text-xs font-bold text-sky-500 hover:text-[#8968CD] transition-colors uppercase tracking-widest group/btn"
                  >
                    View Full History
                    <ChevronRight className="w-3.5 h-3.5 transition-transform group-hover/btn:translate-x-0.5" />
                  </button>
                </div>
              </div>
            </div>
          ))}

          {carePatients.length === 0 && (
            <div className="col-span-full flex flex-col items-center justify-center py-20 bg-white dark:bg-slate-800 rounded-3xl border-2 border-dashed border-slate-200 dark:border-slate-700">
              <div className="w-16 h-16 bg-slate-50 dark:bg-slate-900 rounded-2xl flex items-center justify-center mb-4">
                <Search className="w-8 h-8 text-slate-300" />
              </div>
              <h3 className="text-lg font-bold text-slate-800 dark:text-white">No patients found</h3>
              <p className="text-slate-500 dark:text-slate-400 text-sm">Try adjusting your filters or search query</p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
