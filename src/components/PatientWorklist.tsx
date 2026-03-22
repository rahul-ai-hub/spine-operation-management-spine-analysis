import { useState, useMemo } from 'react'
import PatientDetailView from './PatientDetailView'
import {
  Search, Filter, ChevronDown, ChevronUp, Eye, Upload, FileText,
  AlertCircle, Clock, Activity, UserCheck, LogOut,
  Calendar, ArrowUpDown, MoreHorizontal, Flag, Plus, X, CheckCircle2
} from 'lucide-react'
import { jsPDF } from 'jspdf'

import { Patient } from '../data/mockPatients'

const _today = new Date()
const TODAY_DATE = `${_today.getFullYear()}-${String(_today.getMonth() + 1).padStart(2, '0')}-${String(_today.getDate()).padStart(2, '0')}`
const statusConfig = {
  'scheduled': { label: 'Scheduled', color: 'bg-[#8968CD]/10 text-[#8968CD]', icon: Calendar },
  'pre-op': { label: 'Pre-Op', color: 'bg-amber-100 text-amber-700', icon: Clock },
  'in-surgery': { label: 'In Surgery', color: 'bg-red-100 text-red-700', icon: Activity },
  'post-op': { label: 'Post-Op', color: 'bg-purple-100 text-purple-700', icon: UserCheck },
  'discharged': { label: 'Discharged', color: 'bg-emerald-100 text-emerald-700', icon: LogOut },
}

const priorityConfig = {
  'emergency': { label: 'Emergency', color: 'text-red-600' },
  'routine': { label: 'Routine', color: 'text-slate-500' },
  'elective': { label: 'Elective', color: 'text-[#8968CD]' },
}

const imagingConfig = {
  'pending': { label: 'Pending', color: 'bg-slate-100 text-slate-600' },
  'uploaded': { label: 'Uploaded', color: 'bg-amber-100 text-amber-700' },
  'analyzed': { label: 'Analyzed', color: 'bg-emerald-100 text-emerald-700' },
}

type SortField = 'name' | 'surgeryDate' | 'status' | 'priority'

interface PatientWorklistProps {
  patientList: Patient[]
  setPatientList: React.Dispatch<React.SetStateAction<Patient[]>>
  onSelectPatient: (id: string | null) => void
  onViewChange: (view: any) => void
  statusFilter: string
  setStatusFilter: (filter: string) => void
}

export default function PatientWorklist({ patientList, setPatientList, onSelectPatient, onViewChange, statusFilter, setStatusFilter }: PatientWorklistProps) {
  const [searchQuery, setSearchQuery] = useState('')
  const [regionFilter, setRegionFilter] = useState<string>('all')
  const [sortField, setSortField] = useState<SortField>('surgeryDate')
  const [sortAsc, setSortAsc] = useState(true)
  const [viewingPatientId, setViewingPatientId] = useState<string | null>(null)
  const [isGeneratingPDF, setIsGeneratingPDF] = useState(false)
  const [showToast, setShowToast] = useState(false)

  const generatePDF = (patient: Patient) => {
    setIsGeneratingPDF(true)
    try {
      const doc = new jsPDF({
        orientation: 'p',
        unit: 'mm',
        format: 'a4'
      })
      const timestamp = new Date().toLocaleString()
      // ... reuse logic from PlanningPanel, simplified for patient overview
      doc.setFillColor(137, 104, 205)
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
      
      const sanitizedName = patient.name.replace(/[^a-z0-9]/gi, '_').replace(/_{2,}/g, '_')
      doc.save(`Patient_Report_${sanitizedName}.pdf`)

      // Show success toast
      setShowToast(true)
      setTimeout(() => setShowToast(false), 3000)
    } finally {
      setIsGeneratingPDF(false)
    }
  }
  
  const [isAddModalOpen, setIsAddModalOpen] = useState(false)
  const [formData, setFormData] = useState({
    name: '', age: '', gender: 'M', diagnosis: '', region: 'Lumbar',
    surgeon: 'Dr. Sharma', priority: 'routine' as const
  })

  const handleAddPatient = (e: React.FormEvent) => {
    e.preventDefault()
    const newPatient: Patient = {
      id: Date.now().toString(),
      mrn: `MRN-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`,
      name: formData.name,
      age: parseInt(formData.age) || 0,
      gender: formData.gender as 'M' | 'F',
      diagnosis: formData.diagnosis,
      region: formData.region,
      surgeon: formData.surgeon,
      status: 'scheduled',
      priority: formData.priority,
      imagingStatus: 'pending',
      surgeryDate: new Date().toISOString().split('T')[0],
      lastUpdated: new Date().toISOString().split('T')[0],
      phone: '+91-98765-XXXXX'
    }
    setPatientList([newPatient, ...patientList])
    setIsAddModalOpen(false)
    setFormData({ name: '', age: '', gender: 'M', diagnosis: '', region: 'Lumbar', surgeon: 'Dr. Sharma', priority: 'routine' as const })
  }

  const handleSort = (field: SortField) => {
    if (sortField === field) {
      setSortAsc(!sortAsc)
    } else {
      setSortField(field)
      setSortAsc(true)
    }
  }

  const filtered = patientList
    .filter(p => {
      const matchesSearch = searchQuery === '' ||
        p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.mrn.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.diagnosis.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.status.toLowerCase().replace('-', ' ').includes(searchQuery.toLowerCase()) ||
        p.priority.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.imagingStatus.toLowerCase().includes(searchQuery.toLowerCase())
      
      let matchesFilter = true
      if (statusFilter === 'all') matchesFilter = true
      else if (statusFilter === 'today') matchesFilter = p.surgeryDate === TODAY_DATE
      else if (statusFilter === 'pending-imaging') matchesFilter = p.imagingStatus === 'pending'
      else if (statusFilter === 'emergency') matchesFilter = p.priority === 'emergency'
      else matchesFilter = p.status === statusFilter

      const matchesRegion = regionFilter === 'all' || p.region === regionFilter
      return matchesSearch && matchesFilter && matchesRegion
    })
    .sort((a, b) => {
      let cmp = 0
      if (sortField === 'name') cmp = a.name.localeCompare(b.name)
      else if (sortField === 'surgeryDate') cmp = a.surgeryDate.localeCompare(b.surgeryDate)
      else if (sortField === 'status') cmp = a.status.localeCompare(b.status)
      else if (sortField === 'priority') {
        const order = { emergency: 0, routine: 1, elective: 2 }
        cmp = order[a.priority] - order[b.priority]
      }
      return sortAsc ? cmp : -cmp
    })

  const stats = useMemo(() => ({
    total: patientList.length,
    todaySurgeries: patientList.filter(p => p.surgeryDate === TODAY_DATE).length,
    pendingImaging: patientList.filter(p => p.imagingStatus === 'pending').length,
    emergency: patientList.filter(p => p.priority === 'emergency').length,
  }), [patientList])

  const viewingPatient = useMemo(() => 
    viewingPatientId ? patientList.find(p => p.id === viewingPatientId) : null
  , [viewingPatientId, patientList])

  if (viewingPatient) {
    return (
      <PatientDetailView 
        patient={viewingPatient} 
        onBack={() => setViewingPatientId(null)}
        onViewPlan={(id) => {
          onSelectPatient(id)
          onViewChange('planning')
        }}
        onUpload={(id) => {
          onSelectPatient(id)
          onViewChange('upload-image')
        }}
      />
    )
  }

  return (
    <div className="h-full flex flex-col bg-slate-50 dark:bg-slate-900 transition-colors duration-300">
      {/* Header */}
      <div className="bg-white dark:bg-slate-800 border-b border-slate-200 dark:border-slate-700 px-6 py-5">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="text-2xl font-bold text-slate-800 dark:text-white">Patient Details</h2>
            <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">Manage patients and surgical schedules</p>
          </div>
          <button 
            onClick={() => setIsAddModalOpen(true)}
            className="px-4 py-2.5 bg-[#8968CD] hover:bg-[#7D5BBF] text-white rounded-lg text-sm font-medium transition-all shadow-sm flex items-center gap-2"
          >
            <Plus className="w-4 h-4" />
            Add Patient
          </button>
        </div>

        {/* Stats Bar */}
        <div className="grid grid-cols-4 gap-4">
          <div 
            onClick={() => setStatusFilter('all')}
            className={`flex items-center gap-3 bg-slate-50 dark:bg-slate-900/50 rounded-lg px-4 py-3 border transition-all cursor-pointer hover:shadow-md ${statusFilter === 'all' ? 'border-[#8968CD] ring-1 ring-[#8968CD]' : 'border-slate-200 dark:border-slate-700'}`}
          >
            <div className="w-10 h-10 bg-[#8968CD]/10 dark:bg-[#8968CD]/20 rounded-lg flex items-center justify-center">
              <Activity className="w-5 h-5 text-[#8968CD] dark:text-[#A58BF1]" />
            </div>
            <div>
              <p className="text-2xl font-bold text-slate-800 dark:text-white">{stats.total}</p>
              <p className="text-xs text-slate-500 dark:text-slate-400">Total Patients</p>
            </div>
          </div>
          <div 
            onClick={() => setStatusFilter('today')}
            className={`flex items-center gap-3 bg-slate-50 dark:bg-slate-900/50 rounded-lg px-4 py-3 border transition-all cursor-pointer hover:shadow-md ${statusFilter === 'today' ? 'border-red-500 ring-1 ring-red-500' : 'border-slate-200 dark:border-slate-700'}`}
          >
            <div className="w-10 h-10 bg-red-100 dark:bg-red-900/30 rounded-lg flex items-center justify-center">
              <Calendar className="w-5 h-5 text-red-600 dark:text-red-400" />
            </div>
            <div>
              <p className="text-2xl font-bold text-slate-800 dark:text-white">{stats.todaySurgeries}</p>
              <p className="text-xs text-slate-500 dark:text-slate-400">Today's Surgeries</p>
            </div>
          </div>
          <div 
            onClick={() => setStatusFilter('pending-imaging')}
            className={`flex items-center gap-3 bg-slate-50 dark:bg-slate-900/50 rounded-lg px-4 py-3 border transition-all cursor-pointer hover:shadow-md ${statusFilter === 'pending-imaging' ? 'border-amber-500 ring-1 ring-amber-500' : 'border-slate-200 dark:border-slate-700'}`}
          >
            <div className="w-10 h-10 bg-amber-100 dark:bg-amber-900/30 rounded-lg flex items-center justify-center">
              <AlertCircle className="w-5 h-5 text-amber-600 dark:text-amber-400" />
            </div>
            <div>
              <p className="text-2xl font-bold text-slate-800 dark:text-white">{stats.pendingImaging}</p>
              <p className="text-xs text-slate-500 dark:text-slate-400">Pending Imaging</p>
            </div>
          </div>
          <div 
            onClick={() => setStatusFilter('emergency')}
            className={`flex items-center gap-3 bg-slate-50 dark:bg-slate-900/50 rounded-lg px-4 py-3 border transition-all cursor-pointer hover:shadow-md ${statusFilter === 'emergency' ? 'border-red-500 ring-1 ring-red-500' : 'border-slate-200 dark:border-slate-700'}`}
          >
            <div className="w-10 h-10 bg-red-100 dark:bg-red-900/30 rounded-lg flex items-center justify-center">
              <Flag className="w-5 h-5 text-red-600 dark:text-red-400" />
            </div>
            <div>
              <p className="text-2xl font-bold text-slate-800 dark:text-white">{stats.emergency}</p>
              <p className="text-xs text-slate-500 dark:text-slate-400">Emergency Cases</p>
            </div>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white dark:bg-slate-800 border-b border-slate-200 dark:border-slate-700 px-6 py-3 flex items-center gap-4 transition-colors">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input
            type="text"
            placeholder="Search name, MRN, diagnosis, status, priority, or imaging..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2 border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 rounded-lg text-sm text-slate-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#8968CD] focus:border-transparent transition-colors"
          />
        </div>
        <div className="flex items-center gap-2">
          <Filter className="w-4 h-4 text-slate-400" />
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="px-3 py-2 border border-slate-200 dark:border-slate-700 rounded-lg text-sm text-slate-700 dark:text-slate-300 focus:outline-none focus:ring-2 focus:ring-[#8968CD] bg-white dark:bg-slate-900 transition-colors"
          >
            <option value="all">All Status</option>
            <option value="scheduled">Scheduled</option>
            <option value="pre-op">Pre-Op</option>
            <option value="in-surgery">In Surgery</option>
            <option value="post-op">Post-Op</option>
            <option value="discharged">Discharged</option>
          </select>
          <select
            value={regionFilter}
            onChange={(e) => setRegionFilter(e.target.value)}
            className="px-3 py-2 border border-slate-200 dark:border-slate-700 rounded-lg text-sm text-slate-700 dark:text-slate-300 focus:outline-none focus:ring-2 focus:ring-[#8968CD] bg-white dark:bg-slate-900 transition-colors"
          >
            <option value="all">All Regions</option>
            <option value="Cervical">Cervical</option>
            <option value="Thoracic">Thoracic</option>
            <option value="Lumbar">Lumbar</option>
            <option value="Sacral">Sacral</option>
          </select>
        </div>
        <span className="text-sm text-slate-500">
          {filtered.length} of {patientList.length} patients
        </span>
      </div>

      {/* Table */}
      <div className="flex-1 overflow-auto px-6 py-4">
        <div className="bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 shadow-sm overflow-hidden">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-slate-50 dark:bg-slate-900/50 border-b border-slate-200 dark:border-slate-700">
                <th className="text-left px-4 py-3 font-semibold text-slate-600 dark:text-slate-400 w-8"></th>
                <th className="text-left px-4 py-3 font-semibold text-slate-600 dark:text-slate-400">
                  <button onClick={() => handleSort('name')} className="flex items-center gap-1 hover:text-slate-900 dark:hover:text-white transition-colors">
                    Patient {sortField === 'name' && (sortAsc ? <ChevronUp className="w-3 h-3" /> : <ChevronDown className="w-3 h-3" />)}
                    {sortField !== 'name' && <ArrowUpDown className="w-3 h-3 text-slate-400 dark:text-slate-500" />}
                  </button>
                </th>
                <th className="text-left px-4 py-3 font-semibold text-slate-600 dark:text-slate-400">Diagnosis</th>
                <th className="text-left px-4 py-3 font-semibold text-slate-600 dark:text-slate-400">
                  <button onClick={() => handleSort('status')} className="flex items-center gap-1 hover:text-slate-900 dark:hover:text-white transition-colors">
                    Status {sortField === 'status' && (sortAsc ? <ChevronUp className="w-3 h-3" /> : <ChevronDown className="w-3 h-3" />)}
                    {sortField !== 'status' && <ArrowUpDown className="w-3 h-3 text-slate-400 dark:text-slate-500" />}
                  </button>
                </th>
                <th className="text-left px-4 py-3 font-semibold text-slate-600 dark:text-slate-400">
                  <button onClick={() => handleSort('priority')} className="flex items-center gap-1 hover:text-slate-900 dark:hover:text-white transition-colors">
                    Priority {sortField === 'priority' && (sortAsc ? <ChevronUp className="w-3 h-3" /> : <ChevronDown className="w-3 h-3" />)}
                    {sortField !== 'priority' && <ArrowUpDown className="w-3 h-3 text-slate-400 dark:text-slate-500" />}
                  </button>
                </th>
                <th className="text-left px-4 py-3 font-semibold text-slate-600 dark:text-slate-400">Imaging</th>
                <th className="text-left px-4 py-3 font-semibold text-slate-600 dark:text-slate-400">
                  <button onClick={() => handleSort('surgeryDate')} className="flex items-center gap-1 hover:text-slate-900 dark:hover:text-white transition-colors">
                    Surgery Date {sortField === 'surgeryDate' && (sortAsc ? <ChevronUp className="w-3 h-3" /> : <ChevronDown className="w-3 h-3" />)}
                    {sortField !== 'surgeryDate' && <ArrowUpDown className="w-3 h-3 text-slate-400 dark:text-slate-500" />}
                  </button>
                </th>
                <th className="text-left px-4 py-3 font-semibold text-slate-600 dark:text-slate-400">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-700">
              {filtered.map(patient => {
                const sc = statusConfig[patient.status]
                const pc = priorityConfig[patient.priority]
                const ic = imagingConfig[patient.imagingStatus]
                const StatusIcon = sc.icon
                const isViewing = viewingPatientId === patient.id

                return (
                  <tr
                    key={patient.id}
                    onClick={() => setViewingPatientId(patient.id)}
                    className={`hover:bg-slate-50 dark:hover:bg-slate-700/50 cursor-pointer transition-colors ${isViewing ? 'bg-[#8968CD]/5 dark:bg-[#8968CD]/10' : ''}`}
                  >
                    <td className="px-4 py-3">
                      {patient.priority === 'emergency' && (
                        <Flag className="w-4 h-4 text-red-500 fill-red-500" />
                      )}
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 bg-[#8968CD] shadow-inner rounded-full flex items-center justify-center text-white font-semibold text-xs">
                          {patient.name.split(' ').map(n => n[0]).join('')}
                        </div>
                        <div>
                          <p className="font-medium text-slate-800 dark:text-white transition-colors">{patient.name}</p>
                          <p className="text-xs text-slate-400 dark:text-slate-500">{patient.mrn} · {patient.age}{patient.gender === 'M' ? 'M' : 'F'}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      <p className="text-slate-700 dark:text-slate-200 max-w-[220px] truncate transition-colors" title={patient.diagnosis}>{patient.diagnosis}</p>
                      <p className="text-xs text-slate-400 dark:text-slate-500">{patient.region} spine</p>
                    </td>
                    <td className="px-4 py-3">
                      <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium ${sc.color}`}>
                        <StatusIcon className="w-3 h-3" />
                        {sc.label}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <span className={`text-xs font-medium ${pc.color}`}>{pc.label}</span>
                    </td>
                    <td className="px-4 py-3">
                      <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium ${ic.color}`}>
                        {ic.label}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-slate-600">
                      {new Date(patient.surgeryDate).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' })}
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-1">
                        <button 
                          className="p-1.5 hover:bg-[#8968CD]/10 rounded-lg transition-colors group/btn" 
                          title="View AI Plan"
                          onClick={(e) => {
                            e.stopPropagation()
                            onSelectPatient(patient.id)
                            onViewChange('planning')
                          }}
                        >
                          <Eye className="w-4 h-4 text-slate-500 group-hover/btn:text-[#8968CD]" />
                        </button>
                        <button 
                          className="p-1.5 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg transition-colors group/btn" 
                          title="Upload Image"
                          onClick={(e) => {
                            e.stopPropagation()
                            onSelectPatient(patient.id)
                            onViewChange('upload-image')
                          }}
                        >
                          <Upload className="w-4 h-4 text-slate-500 dark:text-slate-400 group-hover/btn:text-[#8968CD]" />
                        </button>
                        <button 
                          onClick={(e) => {
                            e.stopPropagation()
                            generatePDF(patient)
                          }}
                          disabled={isGeneratingPDF}
                          className="p-1.5 text-slate-400 hover:text-[#8968CD] dark:hover:text-[#A58BF1] hover:bg-[#8968CD]/5 dark:hover:bg-[#8968CD]/20 rounded-lg transition-all disabled:opacity-50" 
                          title="Generate Report"
                        >
                          <FileText className={`w-4 h-4 ${isGeneratingPDF ? 'animate-pulse' : ''}`} />
                        </button>
                        <button className="p-1.5 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg transition-colors group/btn" title="More">
                          <MoreHorizontal className="w-4 h-4 text-slate-500 dark:text-slate-400 group-hover/btn:text-[#8968CD]" />
                        </button>
                      </div>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
          {filtered.length === 0 && (
            <div className="py-12 text-center text-slate-400">
              <Search className="w-8 h-8 mx-auto mb-2 opacity-50" />
              <p>No patients found matching your filters.</p>
            </div>
          )}
        </div>
      </div>

      {/* Add Patient Modal */}
      {isAddModalOpen && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center z-50">
          <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-xl w-full max-w-lg overflow-hidden animate-in fade-in zoom-in-95 duration-200 border border-transparent dark:border-slate-700">
            <div className="px-6 py-4 border-b border-slate-200 dark:border-slate-700 flex items-center justify-between bg-slate-50 dark:bg-slate-900/50">
              <h3 className="text-lg font-bold text-slate-800 dark:text-white flex items-center gap-2">
                <UserCheck className="w-5 h-5 text-sky-600 dark:text-sky-400" />
                Add New Patient
              </h3>
              <button 
                onClick={() => setIsAddModalOpen(false)}
                className="p-1 hover:bg-slate-200 dark:hover:bg-slate-700 rounded-full transition-colors text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            
            <form onSubmit={handleAddPatient} className="p-6">
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="col-span-2">
                    <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Patient Name</label>
                    <input 
                      type="text" required
                      value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})}
                      className="w-full px-3 py-2 border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 rounded-lg text-sm text-slate-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#8968CD] transition-colors" 
                      placeholder="e.g. John Doe"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Age</label>
                    <input 
                      type="number" required min="1" max="120"
                      value={formData.age} onChange={e => setFormData({...formData, age: e.target.value})}
                      className="w-full px-3 py-2 border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 rounded-lg text-sm text-slate-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#8968CD] transition-colors" 
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Gender</label>
                    <select 
                      value={formData.gender} onChange={e => setFormData({...formData, gender: e.target.value})}
                      className="w-full px-3 py-2 border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 rounded-lg text-sm text-slate-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#8968CD] transition-colors"
                    >
                      <option value="M">Male</option>
                      <option value="F">Female</option>
                    </select>
                  </div>
                  <div className="col-span-2">
                    <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Diagnosis</label>
                    <input 
                      type="text" required
                      value={formData.diagnosis} onChange={e => setFormData({...formData, diagnosis: e.target.value})}
                      className="w-full px-3 py-2 border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 rounded-lg text-sm text-slate-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#8968CD] transition-colors" 
                      placeholder="e.g. L4-L5 Lumbar Stenosis"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Region</label>
                    <select 
                      value={formData.region} onChange={e => setFormData({...formData, region: e.target.value})}
                      className="w-full px-3 py-2 border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 rounded-lg text-sm text-slate-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#8968CD] transition-colors"
                    >
                      <option value="Cervical">Cervical</option>
                      <option value="Thoracic">Thoracic</option>
                      <option value="Lumbar">Lumbar</option>
                      <option value="Sacral">Sacral</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Priority</label>
                    <select 
                      value={formData.priority} onChange={e => setFormData({...formData, priority: e.target.value as any})}
                      className="w-full px-3 py-2 border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 rounded-lg text-sm text-slate-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#8968CD] transition-colors"
                    >
                      <option value="emergency">Emergency</option>
                      <option value="routine">Routine</option>
                      <option value="elective">Elective</option>
                    </select>
                  </div>
                </div>
              </div>
              
              <div className="mt-8 flex items-center justify-end gap-3 pt-4 border-t border-slate-100 dark:border-slate-700">
                <button 
                  type="button" 
                  onClick={() => setIsAddModalOpen(false)}
                  className="px-4 py-2 border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400 rounded-lg text-sm font-medium hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors"
                >
                  Cancel
                </button>
                <button 
                  type="submit"
                  className="px-6 py-2 bg-[#8968CD] hover:bg-[#7D5BBF] text-white rounded-lg text-sm font-medium transition-all shadow-sm"
                >
                  Add Patient
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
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
