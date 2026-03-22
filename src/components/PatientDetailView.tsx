import { useState } from 'react'
import { 
  User, Calendar, Phone, Mail, 
  Activity, Clock, Shield, 
  ArrowLeft, Target, Eye, Upload, FileText,
  CheckCircle2
} from 'lucide-react'
import { jsPDF } from 'jspdf'
import { Patient } from '../data/mockPatients'

interface PatientDetailViewProps {
  patient: Patient
  onBack: () => void
  onViewPlan: (id: string) => void
  onUpload: (id: string) => void
}

const statusConfig = {
  'scheduled': { label: 'Scheduled', color: 'bg-[#8968CD]/10 text-[#8968CD]' },
  'pre-op': { label: 'Pre-Op', color: 'bg-amber-100 text-amber-700' },
  'in-surgery': { label: 'In Surgery', color: 'bg-red-100 text-red-700' },
  'post-op': { label: 'Post-Op', color: 'bg-purple-100 text-purple-700' },
  'discharged': { label: 'Discharged', color: 'bg-emerald-100 text-emerald-700' },
}

const priorityConfig = {
  'emergency': { label: 'Emergency', color: 'bg-red-50 text-red-600 border-red-100' },
  'routine': { label: 'Routine', color: 'bg-slate-50 text-slate-600 border-slate-100' },
  'elective': { label: 'Elective', color: 'bg-[#8968CD]/10 text-[#8968CD] border-[#8968CD]/20' },
}

export default function PatientDetailView({ patient, onBack, onViewPlan, onUpload }: PatientDetailViewProps) {
  const sc = statusConfig[patient.status]
  const pc = priorityConfig[patient.priority]
  const [showToast, setShowToast] = useState(false)

  const generatePDF = () => {
    const doc = new jsPDF()
    const timestamp = new Date().toLocaleString()
    doc.setFillColor(137, 104, 205) // Amethyst Purple RGB
    doc.rect(0, 0, 210, 40, 'F')
    doc.setTextColor(255, 255, 255)
    doc.setFontSize(24)
    doc.text('Patient Clinical Report', 15, 20)
    doc.setFontSize(10)
    doc.text(`Generated on: ${timestamp}`, 15, 30)
    doc.setTextColor(30, 41, 59)
    doc.setFontSize(16)
    doc.text('Patient Information', 15, 55)
    doc.line(15, 58, 195, 58)
    doc.setFontSize(11)
    doc.text(`Name: ${patient.name}`, 15, 68)
    doc.text(`MRN: ${patient.mrn}`, 15, 75)
    doc.text(`Diagnosis: ${patient.diagnosis}`, 15, 82)
    doc.text(`Status: ${patient.status}`, 15, 89)
    doc.save(`Patient_Report_${patient.name.replace(/\s+/g, '_')}.pdf`)
    
    // Show success toast
    setShowToast(true)
    setTimeout(() => setShowToast(false), 3000)
  }

  return (
    <div className="h-full flex flex-col bg-slate-50 dark:bg-slate-900 animate-in fade-in slide-in-from-right-4 duration-300">
      {/* Header */}
      <div className="bg-white dark:bg-slate-800 border-b border-slate-200 dark:border-slate-700 px-8 py-5 flex items-center justify-between sticky top-0 z-10">
        <div className="flex items-center gap-6">
          <button 
            onClick={onBack}
            className="p-2.5 hover:bg-slate-100 rounded-xl transition-colors text-slate-500 hover:text-[#8968CD] group"
          >
            <ArrowLeft className="w-5 h-5 group-hover:-translate-x-0.5 transition-transform" />
          </button>
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 bg-[#8968CD] rounded-2xl flex items-center justify-center text-white text-xl font-bold shadow-lg shadow-[#8968CD]/20">
              {patient.name.split(' ').map(n => n[0]).join('')}
            </div>
            <div>
              <div className="flex items-center gap-3">
                <h2 className="text-2xl font-bold text-slate-800 dark:text-white">{patient.name}</h2>
                <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider border ${pc.color}`}>
                  {pc.label}
                </span>
                <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${sc.color}`}>
                  {sc.label}
                </span>
              </div>
              <p className="text-slate-500 dark:text-slate-400 font-medium mt-0.5">{patient.mrn} · {patient.age}y {patient.gender === 'M' ? 'Male' : 'Female'}</p>
            </div>
          </div>
        </div>
        
        <div className="flex items-center gap-3">
          <button 
            onClick={() => onUpload(patient.id)}
            className="p-2.5 border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 rounded-xl transition-colors text-slate-600 dark:text-slate-400 hover:text-[#8968CD] dark:hover:text-[#A58BF1]"
            title="Upload Image"
          >
            <Upload className="w-5 h-5" />
          </button>
          <button 
            onClick={generatePDF}
            className="p-2.5 border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 rounded-xl transition-colors text-slate-600 dark:text-slate-400 hover:text-[#8968CD] dark:hover:text-[#A58BF1]"
            title="Generate Report"
          >
            <FileText className="w-5 h-5" />
          </button>
          <button 
            onClick={() => onViewPlan(patient.id)}
            className="flex items-center gap-2 px-5 py-2.5 bg-[#8968CD] hover:bg-[#7D5BBF] text-white rounded-xl font-bold transition-all shadow-md active:scale-95"
          >
            <Eye className="w-4 h-4" />
            AI Surgical Plan
          </button>
        </div>
      </div>

      <div className="flex-1 overflow-auto p-8">
        <div className="max-w-6xl mx-auto grid grid-cols-12 gap-8">
          
          {/* Main Info Column */}
          <div className="col-span-8 space-y-8">
            
            {/* Clinical Overview Card */}
            <section className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-sm overflow-hidden">
              <div className="px-6 py-4 border-b border-slate-100 dark:border-slate-700 flex items-center justify-between bg-slate-50/50 dark:bg-slate-800/50">
                <h3 className="font-bold text-slate-800 dark:text-white flex items-center gap-2 text-sm uppercase tracking-wider">
                  <Activity className="w-4 h-4 text-[#8968CD]" />
                  Clinical Overview
                </h3>
              </div>
              <div className="p-8 grid grid-cols-2 gap-y-8 gap-x-12">
                <div className="space-y-1">
                  <p className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest">Diagnosis</p>
                  <p className="text-slate-800 dark:text-white font-semibold text-lg leading-relaxed">{patient.diagnosis}</p>
                </div>
                <div className="space-y-1">
                  <p className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest">Spine Region</p>
                  <p className="text-slate-800 dark:text-white font-semibold text-lg leading-relaxed">{patient.region} Spine</p>
                </div>
                <div className="space-y-1">
                  <p className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest">Primary Surgeon</p>
                  <div className="flex items-center gap-2 mt-1">
                    <div className="w-8 h-8 rounded-full bg-slate-100 dark:bg-slate-900 flex items-center justify-center text-xs font-bold text-slate-600 dark:text-slate-400 border border-slate-200 dark:border-slate-700">
                      DS
                    </div>
                    <p className="text-slate-800 dark:text-white font-semibold">{patient.surgeon}</p>
                  </div>
                </div>
                <div className="space-y-1">
                  <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Imaging Status</p>
                  <div className="mt-1 flex items-center gap-2">
                    <span className={`px-3 py-1 rounded-lg text-sm font-bold ${
                      patient.imagingStatus === 'analyzed' ? 'bg-emerald-50 text-emerald-600' : 'bg-amber-50 text-amber-600'
                    }`}>
                      {patient.imagingStatus.charAt(0).toUpperCase() + patient.imagingStatus.slice(1)}
                    </span>
                    {patient.imagingStatus === 'analyzed' && (
                      <span className="text-[10px] text-slate-400 font-medium italic">Ready for Planning</span>
                    )}
                  </div>
                </div>
              </div>
            </section>

            {/* Surgical Timeline / Progress */}
            <section className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-sm p-8 transition-colors">
              <h3 className="font-bold text-slate-800 dark:text-white flex items-center gap-2 text-sm uppercase tracking-wider mb-8">
                <Clock className="w-4 h-4 text-[#8968CD]" />
                Planning Timeline
              </h3>
              <div className="space-y-8">
                <div className="flex gap-6 relative">
                  <div className="absolute left-4 top-8 bottom-[-32px] w-0.5 bg-slate-100 dark:bg-slate-700"></div>
                  <div className="w-8 h-8 rounded-full bg-emerald-500 flex items-center justify-center flex-shrink-0 z-10 shadow-sm">
                    <Shield className="w-4 h-4 text-white" />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-slate-800 dark:text-white">Initial Consultation</p>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">Completed by Dr. Sharma · Mar 02, 2026</p>
                    <div className="mt-3 p-4 bg-slate-50 dark:bg-slate-900/50 rounded-xl border border-slate-100 dark:border-slate-700">
                      <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed italic">
                        "Patient presents with chronic L4-L5 pain. Conservative therapy failed. Recommended decompression and fusion."
                      </p>
                    </div>
                  </div>
                </div>
                
                <div className="flex gap-6 relative">
                  <div className="absolute left-4 top-8 bottom-[-32px] w-0.5 bg-slate-100 dark:bg-slate-700"></div>
                  <div className="w-8 h-8 rounded-full bg-[#8968CD] flex items-center justify-center flex-shrink-0 z-10 shadow-sm">
                    <Target className="w-4 h-4 text-white" />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-slate-800 dark:text-white">Imaging & AI Analysis</p>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">MRI/CT Scans processed · Yesterday</p>
                    <div className="mt-4 flex gap-3">
                      <div className="px-3 py-1.5 bg-[#8968CD]/10 text-[#8968CD] rounded-lg text-xs font-bold border border-[#8968CD]/20">
                        3D Reconstruction
                      </div>
                      <div className="px-3 py-1.5 bg-[#8968CD]/10 text-[#8968CD] rounded-lg text-xs font-bold border border-[#8968CD]/20">
                        Pedicle Analysis
                      </div>
                    </div>
                  </div>
                </div>

                <div className="flex gap-6">
                  <div className="w-8 h-8 rounded-full bg-slate-100 dark:bg-slate-900/50 flex items-center justify-center flex-shrink-0 z-10 border border-slate-200 dark:border-slate-700 shadow-sm">
                    <Calendar className="w-4 h-4 text-slate-400 dark:text-slate-500" />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-slate-800 dark:text-white">Upcoming Surgery</p>
                    <p className="text-xs text-[#8968CD] dark:text-[#A58BF1] mt-1 uppercase font-bold tracking-widest transition-colors">
                      Scheduled for {new Date(patient.surgeryDate).toLocaleDateString('en-IN', { day: '2-digit', month: 'long', year: 'numeric' })}
                    </p>
                  </div>
                </div>
              </div>
            </section>
          </div>

          {/* Side Info Column */}
          <div className="col-span-4 space-y-8">
            
            {/* Quick Stats Card */}
            <section className="bg-gradient-to-br from-[#6F4685] to-[#4A2F5A] rounded-2xl p-6 text-white shadow-xl shadow-purple-900/20">
              <h4 className="text-xs font-bold uppercase tracking-widest text-sky-100 mb-6 flex items-center gap-2">
                <Activity className="w-4 h-4" />
                Vitals Status
              </h4>
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sky-100 text-[10px] font-bold uppercase tracking-wider">Blood Pressure</p>
                    <p className="text-xl font-bold">128/84</p>
                  </div>
                  <div className="px-2 py-0.5 bg-white/20 rounded-md text-[10px] font-bold">Normal</div>
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sky-100 text-[10px] font-bold uppercase tracking-wider">Heart Rate</p>
                    <p className="text-xl font-bold">72 bpm</p>
                  </div>
                </div>
                <div className="h-px bg-white/10"></div>
                <div>
                  <p className="text-sky-100 text-[10px] font-bold uppercase tracking-wider mb-2">Pain Score (VAS)</p>
                  <div className="flex items-center gap-2">
                    <p className="text-3xl font-black">7.5</p>
                    <p className="text-sky-100 text-xs font-bold">/ 10.0</p>
                  </div>
                </div>
              </div>
            </section>

            {/* Demographics & Contact */}
            <section className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-sm overflow-hidden transition-colors">
              <div className="px-6 py-4 border-b border-slate-100 dark:border-slate-700 bg-slate-50/50 dark:bg-slate-900/50">
                <h3 className="font-bold text-slate-800 dark:text-white flex items-center gap-2 text-sm uppercase tracking-wider">
                  Details
                </h3>
              </div>
              <div className="p-6 space-y-6">
                <div className="flex items-center gap-4 group">
                  <div className="w-10 h-10 rounded-xl bg-slate-50 dark:bg-slate-900 flex items-center justify-center text-slate-400 group-hover:bg-[#8968CD]/10 dark:group-hover:bg-[#8968CD]/20 group-hover:text-[#8968CD] dark:group-hover:text-[#A58BF1] transition-colors">
                    <User className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest">Gender</p>
                    <p className="text-sm font-bold text-slate-700 dark:text-white transition-colors">{patient.gender === 'M' ? 'Male' : 'Female'}</p>
                  </div>
                </div>
                <div className="flex items-center gap-4 group">
                  <div className="w-10 h-10 rounded-xl bg-slate-50 dark:bg-slate-900 flex items-center justify-center text-slate-400 group-hover:bg-[#8968CD]/10 dark:group-hover:bg-[#8968CD]/20 group-hover:text-[#8968CD] dark:group-hover:text-[#A58BF1] transition-colors">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest">Phone</p>
                    <p className="text-sm font-bold text-slate-700 dark:text-white transition-colors">{patient.phone}</p>
                  </div>
                </div>
                <div className="flex items-center gap-4 group">
                  <div className="w-10 h-10 rounded-xl bg-slate-50 dark:bg-slate-900 flex items-center justify-center text-slate-400 group-hover:bg-[#8968CD]/10 dark:group-hover:bg-[#8968CD]/20 group-hover:text-[#8968CD] dark:group-hover:text-[#A58BF1] transition-colors">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest">Email</p>
                    <p className="text-sm font-bold text-slate-700 dark:text-white transition-colors">{patient.name.toLowerCase().replace(' ', '.')}@medical.com</p>
                  </div>
                </div>
              </div>
            </section>

          </div>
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
              <p className="text-[10px] text-white/70">Clinical data saved to local storage</p>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
