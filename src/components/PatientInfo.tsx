import { Calendar, FileText, AlertCircle, ArrowLeft } from 'lucide-react'

import { Patient } from '../data/mockPatients'

interface PatientInfoProps {
  patient: Patient | null
  onBack?: () => void
}

export default function PatientInfo({ patient, onBack }: PatientInfoProps) {
  if (!patient) return null

  // Derived metadata (mocking a bit of modality specific for the theme)
  const modality = patient.region === 'Lumbar' ? 'CT Spine' : 'MRI Spine'
  const studyDate = patient.lastUpdated || '2026-01-28'
  const slices = 512

  return (
    <div className="bg-white dark:bg-slate-800 border-b border-slate-200 dark:border-slate-700 px-4 py-3 transition-colors">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-6">
          {onBack && (
            <button 
              onClick={onBack}
              className="p-2 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg transition-colors text-slate-500 dark:text-slate-400 hover:text-sky-600 dark:hover:text-sky-400"
              title="Back to Patient Details"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>
          )}
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-gradient-to-br from-cyan-400 to-blue-500 rounded-full flex items-center justify-center text-white font-bold text-lg">
              {patient.name.split(' ').map(n => n[0]).join('')}
            </div>
            <div>
              <h2 className="font-semibold text-slate-800 dark:text-white">{patient.name}</h2>
              <p className="text-sm text-slate-500 dark:text-slate-400">{patient.age} yrs | {patient.gender === 'M' ? 'Male' : 'Female'} | {patient.mrn}</p>
            </div>
          </div>

          <div className="h-10 w-px bg-slate-200 dark:bg-slate-700"></div>

          <div className="flex items-center gap-2">
            <AlertCircle className="w-5 h-5 text-amber-500" />
            <div>
              <p className="text-sm font-medium text-slate-700 dark:text-slate-200">Diagnosis</p>
              <p className="text-sm text-slate-500 dark:text-slate-400">{patient.diagnosis}</p>
            </div>
          </div>

          <div className="h-10 w-px bg-slate-200 dark:bg-slate-700"></div>

          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <FileText className="w-4 h-4 text-slate-400 dark:text-slate-500" />
              <span className="text-sm text-slate-600 dark:text-slate-300">{modality}</span>
            </div>
            <div className="flex items-center gap-2">
              <Calendar className="w-4 h-4 text-slate-400 dark:text-slate-500" />
              <span className="text-sm text-slate-600 dark:text-slate-300">{studyDate}</span>
            </div>
            <span className="px-2 py-1 bg-cyan-100 text-cyan-700 text-xs font-medium rounded">
              {slices} slices
            </span>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <span className="px-3 py-1.5 bg-amber-100 dark:bg-amber-900/20 text-amber-700 dark:text-amber-400 text-sm font-medium rounded-lg border border-amber-200 dark:border-amber-900/30">
            Planning in Progress
          </span>
        </div>
      </div>
    </div>
  )
}
