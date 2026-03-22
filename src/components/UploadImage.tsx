import { useState, useRef, useCallback } from 'react'
import {
  Upload, Image, FileText, X, CheckCircle2,
  Monitor, Scan, Calendar, User, Eye, Trash2, ArrowLeft
} from 'lucide-react'
import { Patient } from '../data/mockPatients'

interface UploadImageProps {
  patientList: Patient[]
  onBack?: () => void
  onViewPlan?: (patientId: string) => void
}

interface UploadedFile {
  id: string
  name: string
  size: string
  type: string
  patient: string
  imageType: string
  region: string
  date: string
  status: 'processing' | 'complete' | 'error'
  preview?: string
}

const initialUploads: UploadedFile[] = [
  { id: '1', name: 'rajesh_kumar_xray_lateral.dcm', size: '12.4 MB', type: 'DICOM', patient: 'Rajesh Kumar', imageType: 'X-Ray', region: 'Lumbar', date: '2026-03-18', status: 'complete' },
  { id: '2', name: 'priya_patel_ct_spine.dcm', size: '245 MB', type: 'DICOM', patient: 'Priya Patel', imageType: 'CT Scan', region: 'Thoracic', date: '2026-03-17', status: 'complete' },
  { id: '3', name: 'amit_singh_mri_lumbar.dcm', size: '180 MB', type: 'DICOM', patient: 'Amit Singh', imageType: 'MRI', region: 'Lumbar', date: '2026-03-16', status: 'complete' },
  { id: '4', name: 'sunita_sharma_xray_ap.jpg', size: '4.2 MB', type: 'JPEG', patient: 'Sunita Sharma', imageType: 'X-Ray', region: 'Lumbar', date: '2026-03-16', status: 'complete' },
  { id: '5', name: 'vikram_desai_ct_cervical.dcm', size: '198 MB', type: 'DICOM', patient: 'Vikram Desai', imageType: 'CT Scan', region: 'Cervical', date: '2026-03-15', status: 'complete' },
]

export default function UploadImage({ patientList, onBack, onViewPlan }: UploadImageProps) {
  const [recentUploads, setRecentUploads] = useState<UploadedFile[]>(initialUploads)
  const [showToast, setShowToast] = useState(false)
  const [isDragOver, setIsDragOver] = useState(false)
  const [selectedFiles, setSelectedFiles] = useState<File[]>([])
  const [selectedPatient, setSelectedPatient] = useState('')
  const [imageType, setImageType] = useState('')
  const [bodyRegion, setBodyRegion] = useState('')
  const [notes, setNotes] = useState('')
  const [uploading, setUploading] = useState(false)
  const [uploadProgress, setUploadProgress] = useState(0)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    setIsDragOver(true)
  }, [])

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    setIsDragOver(false)
  }, [])

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    setIsDragOver(false)
    const files = Array.from(e.dataTransfer.files)
    setSelectedFiles(prev => [...prev, ...files])
  }, [])

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      setSelectedFiles(prev => [...prev, ...Array.from(e.target.files!)])
    }
  }

  const removeFile = (index: number) => {
    setSelectedFiles(prev => prev.filter((_, i) => i !== index))
  }

  const handleUpload = () => {
    if (!selectedFiles.length || !selectedPatient || !imageType) return
    setUploading(true)
    setUploadProgress(0)
    const interval = setInterval(() => {
      setUploadProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval)
          setTimeout(() => {
            setUploading(false)
            
            // Add uploaded files to the list
            const newUploads = selectedFiles.map((file, i) => ({
              id: Date.now().toString() + i,
              name: file.name,
              size: formatFileSize(file.size),
              type: file.name.endsWith('.dcm') ? 'DICOM' : file.name.endsWith('.nii') || file.name.endsWith('.nii.gz') ? 'NIfTI' : 'JPEG',
              patient: selectedPatient,
              imageType: imageType === 'xray' ? 'X-Ray' : imageType === 'ct' ? 'CT Scan' : imageType === 'mri' ? 'MRI' : 'DICOM Series',
              region: bodyRegion || 'Not specified',
              date: new Date().toISOString().split('T')[0],
              status: 'complete' as const
            }))
            setRecentUploads(prev => [...newUploads, ...prev])
            
            setSelectedFiles([])
            setUploadProgress(0)
            setSelectedPatient('')
            setImageType('')
            setBodyRegion('')
            setNotes('')
            
            setShowToast(true)
            setTimeout(() => setShowToast(false), 3000)
          }, 500)
          return 100
        }
        return prev + 5
      })
    }, 100)
  }

  const formatFileSize = (bytes: number) => {
    if (bytes < 1024) return bytes + ' B'
    if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + ' KB'
    return (bytes / (1024 * 1024)).toFixed(1) + ' MB'
  }

  return (
    <div className="h-full flex flex-col bg-slate-50 dark:bg-slate-900 transition-colors">
      {/* Header */}
      <div className="bg-white dark:bg-slate-800 border-b border-slate-200 dark:border-slate-700 px-6 py-5 flex items-center gap-4 transition-colors">
        {onBack && (
          <button 
            onClick={onBack}
            className="p-2 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg transition-colors text-slate-500 dark:text-slate-400 hover:text-sky-600 dark:hover:text-sky-400"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
        )}
        <div>
          <h2 className="text-2xl font-bold text-slate-800 dark:text-white transition-colors">Upload Image</h2>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1 transition-colors">Upload DICOM, X-ray, CT, or MRI images for analysis</p>
        </div>
      </div>

      <div className="flex-1 overflow-auto p-6">
        <div className="max-w-5xl mx-auto space-y-6">

          {/* Upload Zone */}
          <div className="bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 shadow-sm p-6 transition-colors">
            <h3 className="text-lg font-semibold text-slate-800 dark:text-white mb-4 flex items-center gap-2">
              <Upload className="w-5 h-5 text-sky-600 dark:text-sky-400" />
              Upload Files
            </h3>

            <div
              onDragOver={handleDragOver}
              onDragLeave={handleDragLeave}
              onDrop={handleDrop}
              onClick={() => fileInputRef.current?.click()}
              className={`relative border-2 border-dashed rounded-xl p-12 text-center cursor-pointer transition-all ${
                isDragOver
                  ? 'border-sky-500 bg-sky-50 dark:bg-sky-900/20'
                  : 'border-slate-300 dark:border-slate-700 hover:border-cyan-400 dark:hover:border-cyan-500 hover:bg-slate-50 dark:hover:bg-slate-700/50'
              }`}
            >
              <input
                ref={fileInputRef}
                type="file"
                multiple
                accept=".dcm,.jpg,.jpeg,.png,.nii,.nii.gz"
                onChange={handleFileSelect}
                className="hidden"
              />
              <div className="w-16 h-16 bg-sky-100 dark:bg-sky-900/30 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <Upload className={`w-8 h-8 ${isDragOver ? 'text-sky-600 dark:text-sky-400' : 'text-sky-700 dark:text-sky-300'}`} />
              </div>
              <p className="text-lg font-medium text-slate-700 dark:text-slate-200 mb-1">
                {isDragOver ? 'Drop files here' : 'Drag & drop files here'}
              </p>
              <p className="text-sm text-slate-400 dark:text-slate-500 mb-4">or click to browse</p>
              <div className="flex items-center justify-center gap-4 text-xs text-slate-400 dark:text-slate-500">
                <span className="px-3 py-1 bg-slate-100 dark:bg-slate-900/50 rounded-full border border-slate-200 dark:border-slate-700">DICOM (.dcm)</span>
                <span className="px-3 py-1 bg-slate-100 dark:bg-slate-900/50 rounded-full border border-slate-200 dark:border-slate-700">JPEG / PNG</span>
                <span className="px-3 py-1 bg-slate-100 dark:bg-slate-900/50 rounded-full border border-slate-200 dark:border-slate-700">NIfTI (.nii)</span>
              </div>
            </div>

            {/* Selected Files Preview */}
            {selectedFiles.length > 0 && (
              <div className="mt-4 space-y-2">
                <p className="text-sm font-medium text-slate-600 dark:text-slate-400">{selectedFiles.length} file(s) selected</p>
                {selectedFiles.map((file, i) => (
                  <div key={i} className="flex items-center gap-3 bg-slate-50 dark:bg-slate-900/50 rounded-lg px-4 py-3 border border-slate-200 dark:border-slate-700 transition-colors">
                    <Image className="w-5 h-5 text-sky-600 dark:text-sky-400" />
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-slate-700 dark:text-slate-200 truncate">{file.name}</p>
                      <p className="text-xs text-slate-400 dark:text-slate-500">{formatFileSize(file.size)}</p>
                    </div>
                    <button onClick={() => removeFile(i)} className="p-1 hover:bg-slate-200 dark:hover:bg-slate-700 rounded-full transition-colors group">
                      <X className="w-4 h-4 text-slate-400 group-hover:text-red-500 transition-colors" />
                    </button>
                  </div>
                ))}
              </div>
            )}

            {/* Upload Form */}
            {selectedFiles.length > 0 && (
              <div className="mt-6 grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">
                    <User className="w-3.5 h-3.5 inline mr-1" />
                    Patient *
                  </label>
                  <select
                    value={selectedPatient}
                    onChange={(e) => setSelectedPatient(e.target.value)}
                    className="w-full px-3 py-2.5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg text-sm text-slate-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-sky-500 transition-colors"
                  >
                    <option value="">Select patient...</option>
                    {patientList.map(p => (
                      <option key={p.id} value={p.name}>{p.name}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">
                    <Scan className="w-3.5 h-3.5 inline mr-1" />
                    Image Type *
                  </label>
                  <select
                    value={imageType}
                    onChange={(e) => setImageType(e.target.value)}
                    className="w-full px-3 py-2.5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg text-sm text-slate-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-sky-500 transition-colors"
                  >
                    <option value="">Select type...</option>
                    <option value="xray">X-Ray</option>
                    <option value="ct">CT Scan</option>
                    <option value="mri">MRI</option>
                    <option value="dicom">DICOM Series</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Body Region</label>
                  <select
                    value={bodyRegion}
                    onChange={(e) => setBodyRegion(e.target.value)}
                    className="w-full px-3 py-2.5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg text-sm text-slate-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-sky-500 transition-colors"
                  >
                    <option value="">Select region...</option>
                    <option value="cervical">Cervical Spine</option>
                    <option value="thoracic">Thoracic Spine</option>
                    <option value="lumbar">Lumbar Spine</option>
                    <option value="sacral">Sacral / Pelvis</option>
                    <option value="full">Full Spine</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">
                    <Calendar className="w-3.5 h-3.5 inline mr-1" />
                    Study Date
                  </label>
                  <input
                    type="date"
                    defaultValue="2026-03-18"
                    className="w-full px-3 py-2.5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg text-sm text-slate-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-sky-500 transition-colors"
                  />
                </div>
                <div className="col-span-2">
                  <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Clinical Notes</label>
                  <textarea
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Add clinical notes or observations..."
                    rows={2}
                    className="w-full px-3 py-2.5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg text-sm text-slate-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-sky-500 resize-none transition-colors"
                  />
                </div>
                <div className="col-span-2 flex items-center gap-3">
                  <button
                    onClick={handleUpload}
                    disabled={!selectedPatient || !imageType || uploading}
                    className="px-6 py-2.5 bg-gradient-to-r from-cyan-600 to-blue-600 text-white rounded-lg text-sm font-medium hover:from-cyan-700 hover:to-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all shadow-sm flex items-center gap-2"
                  >
                    <Upload className="w-4 h-4" />
                    {uploading ? 'Uploading...' : 'Upload & Analyze'}
                  </button>
                  {uploading && (
                    <div className="flex-1 flex items-center gap-3">
                      <div className="flex-1 h-2 bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-gradient-to-r from-cyan-500 to-blue-500 rounded-full transition-all duration-200"
                          style={{ width: `${uploadProgress}%` }}
                        />
                      </div>
                      <span className="text-sm font-medium text-slate-600 dark:text-slate-400">{uploadProgress}%</span>
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>

          {/* Recent Uploads */}
          <div className="bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 shadow-sm transition-colors">
            <div className="px-6 py-4 border-b border-slate-200 dark:border-slate-700 flex items-center justify-between">
              <h3 className="text-lg font-semibold text-slate-800 dark:text-white flex items-center gap-2">
                <FileText className="w-5 h-5 text-sky-600 dark:text-sky-400" />
                Recent Uploads
              </h3>
              <span className="text-sm text-slate-400 dark:text-slate-500">{recentUploads.length} files</span>
            </div>
            <div className="divide-y divide-slate-100 dark:divide-slate-700">
              {recentUploads.map(file => (
                <div key={file.id} className="px-6 py-4 flex items-center gap-4 hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors">
                  <div className="w-10 h-10 bg-slate-100 dark:bg-slate-700 rounded-lg flex items-center justify-center">
                    {file.type === 'DICOM' ? (
                      <Monitor className="w-5 h-5 text-sky-600 dark:text-sky-400" />
                    ) : (
                      <Image className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-slate-700 dark:text-slate-200 truncate">{file.name}</p>
                    <p className="text-xs text-slate-400 dark:text-slate-500">{file.patient} · {file.imageType} · {file.region} · {file.size}</p>
                  </div>
                  <span className="text-xs text-slate-400 dark:text-slate-500">
                    {new Date(file.date).toLocaleDateString('en-IN', { day: '2-digit', month: 'short' })}
                  </span>
                  <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-400">
                    <CheckCircle2 className="w-3 h-3" />
                    {file.status === 'complete' ? 'Complete' : file.status}
                  </span>
                  <div className="flex items-center gap-1">
                    <button 
                      className="p-1.5 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg transition-colors group" 
                      title="View"
                      onClick={() => {
                        if (onViewPlan) {
                          const patient = patientList.find(p => p.name === file.patient)
                          if (patient) onViewPlan(patient.id)
                        }
                      }}
                    >
                      <Eye className="w-4 h-4 text-slate-400 group-hover:text-sky-500 transition-colors" />
                    </button>
                    <button className="p-1.5 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg transition-colors group" title="Delete">
                      <Trash2 className="w-4 h-4 text-slate-400 group-hover:text-red-500 transition-colors" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
      {/* Toast Notification */}
      {showToast && (
        <div className="fixed bottom-8 left-1/2 -translate-x-1/2 z-[100] animate-in fade-in slide-in-from-bottom-4 duration-300">
          <div className="bg-sky-600 text-white px-6 py-3 rounded-2xl shadow-2xl flex items-center gap-3 border border-sky-400/30">
            <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center">
              <CheckCircle2 className="w-5 h-5 text-white" />
            </div>
            <div>
              <p className="font-bold text-sm">Upload Successful</p>
              <p className="text-[10px] text-white/70">Images have been added to the patient's record</p>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
