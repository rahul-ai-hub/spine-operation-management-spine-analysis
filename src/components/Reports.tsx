import { useState } from 'react'
import {
  FileText, Search, Filter, Download, Share2, Eye, CheckCircle2,
  Edit3, Calendar, ChevronDown, BarChart3, ClipboardCheck, Stethoscope,
  Printer, TrendingUp, PieChart as PieChartIcon, LineChart as LineChartIcon,
  ArrowUpRight, ChevronLeft, ChevronRight, Clock, FileCheck2,
  Activity, Heart, Timer, AlertTriangle, MapPin, Zap
} from 'lucide-react'
import { 
  PieChart, Pie, Cell, ResponsiveContainer, Tooltip, 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, LineChart, Line, Legend,
  AreaChart, Area, RadarChart, Radar, PolarGrid, PolarAngleAxis, PolarRadiusAxis
} from 'recharts'
import { jsPDF } from 'jspdf'
import { Patient } from '../data/mockPatients'

interface ReportsProps {
  patientList: Patient[]
}

interface Report {
  id: string
  title: string
  patient: string
  diagnosis: string
  type: 'surgical-plan' | 'analysis' | 'post-op' | 'follow-up'
  status: 'draft' | 'final' | 'signed'
  surgeon: string
  date: string
  summary: string
}

const typeData = [
  { name: 'Surgical Plan', value: 35, color: '#8968CD' },
  { name: 'Analysis', value: 25, color: '#6F4685' },
  { name: 'Post-Op', value: 20, color: '#A58BF1' },
  { name: 'Follow-Up', value: 20, color: '#C3B1F7' },
]

const monthlyData = [
  { month: 'Oct', cases: 45 },
  { month: 'Nov', cases: 52 },
  { month: 'Dec', cases: 48 },
  { month: 'Jan', cases: 61 },
  { month: 'Feb', cases: 55 },
  { month: 'Mar', cases: 68 },
]

const aiTrendsData = [
  { day: 'Mon', accuracy: 94, confidence: 88 },
  { day: 'Tue', accuracy: 96, confidence: 89 },
  { day: 'Wed', accuracy: 95, confidence: 91 },
  { day: 'Thu', accuracy: 97, confidence: 92 },
  { day: 'Fri', accuracy: 98, confidence: 94 },
  { day: 'Sat', accuracy: 97, confidence: 93 },
  { day: 'Sun', accuracy: 98, confidence: 95 },
]

// Surgery Outcome Success Rate by Type
const surgeryOutcomeData = [
  { type: 'Lumbar Fusion', excellent: 58, good: 24, fair: 12, poor: 6 },
  { type: 'Disc Replacement', excellent: 62, good: 26, fair: 9, poor: 3 },
  { type: 'Decompression', excellent: 70, good: 20, fair: 7, poor: 3 },
  { type: 'Kyphoplasty', excellent: 64, good: 22, fair: 10, poor: 4 },
  { type: 'Scoliosis Corr.', excellent: 55, good: 28, fair: 13, poor: 4 },
]

// Diagnoses by Spinal Region
const diagnosisByRegionData = [
  { region: 'Cervical\n(C1–C7)', stenosis: 18, disc: 22, fracture: 5, deformity: 8 },
  { region: 'Thoracic\n(T1–T12)', stenosis: 10, disc: 8, fracture: 12, deformity: 15 },
  { region: 'Lumbar\n(L1–L5)', stenosis: 35, disc: 30, fracture: 8, deformity: 12 },
  { region: 'Sacral\n(S1–S5)', stenosis: 5, disc: 4, fracture: 3, deformity: 2 },
]

// Average Procedure Duration (minutes)
const procedureDurationData = [
  { name: 'Lumbar Fusion', avg: 245, min: 180, max: 310 },
  { name: 'Disc Replacement', avg: 155, min: 120, max: 200 },
  { name: 'Decompression', avg: 90, min: 60, max: 130 },
  { name: 'Kyphoplasty', avg: 70, min: 45, max: 95 },
  { name: 'ACDF', avg: 130, min: 90, max: 175 },
  { name: 'Scoliosis Corr.', avg: 320, min: 260, max: 390 },
]

// Patient Recovery (Average Pain Score 0-10, lower=better)
const recoveryTimelineData = [
  { week: 'Pre-op', lumbar: 7.8, cervical: 7.2, thoracic: 6.5 },
  { week: 'Week 1', lumbar: 5.5, cervical: 4.8, thoracic: 4.2 },
  { week: 'Week 2', lumbar: 4.3, cervical: 3.9, thoracic: 3.5 },
  { week: 'Week 4', lumbar: 3.2, cervical: 2.8, thoracic: 2.6 },
  { week: 'Week 8', lumbar: 2.1, cervical: 1.9, thoracic: 1.8 },
  { week: 'Week 12', lumbar: 1.5, cervical: 1.3, thoracic: 1.2 },
  { week: 'Week 24', lumbar: 0.9, cervical: 0.8, thoracic: 0.7 },
]

// Monthly Complication Rates (%)
const complicationRateData = [
  { month: 'Sep', rate: 4.2, target: 3.0 },
  { month: 'Oct', rate: 3.8, target: 3.0 },
  { month: 'Nov', rate: 3.5, target: 3.0 },
  { month: 'Dec', rate: 3.1, target: 3.0 },
  { month: 'Jan', rate: 2.9, target: 3.0 },
  { month: 'Feb', rate: 2.7, target: 3.0 },
  { month: 'Mar', rate: 2.4, target: 3.0 },
]

// Report Turnaround Time (days draft→signed)
const turnaroundData = [
  { type: 'Surgical Plan', days: 1.2 },
  { type: 'Analysis', days: 0.8 },
  { type: 'Post-Op', days: 2.1 },
  { type: 'Follow-Up', days: 1.5 },
]

// Spine Level Involvement Radar (relative frequency across the practice)
const spineRadarData = [
  { level: 'C1-C3', cases: 12 },
  { level: 'C4-C7', cases: 38 },
  { level: 'T1-T6', cases: 18 },
  { level: 'T7-T12', cases: 22 },
  { level: 'L1-L3', cases: 30 },
  { level: 'L4-S1', cases: 55 },
]



const reports: Report[] = [
  {
    id: '1', title: 'L4-L5 Fusion Surgical Plan', patient: 'Rajesh Kumar',
    diagnosis: 'Lumbar Spinal Stenosis (L4-L5)',
    type: 'surgical-plan', status: 'final', surgeon: 'Dr. Sharma',
    date: '2026-03-18', summary: 'Posterior lumbar interbody fusion with bilateral pedicle screw fixation at L4-L5.'
  },
  {
    id: '2', title: 'Scoliosis Correction Plan (T6-L2)', patient: 'Priya Patel',
    diagnosis: 'Progressive Adolescent Idiopathic Scoliosis',
    type: 'surgical-plan', status: 'signed', surgeon: 'Dr. Sharma',
    date: '2026-03-17', summary: 'Multi-level posterior spinal fusion with instrumentation for progressive thoracolumbar scoliosis.'
  },
  {
    id: '3', title: 'Pre-Op Spine Analysis Report', patient: 'Amit Singh',
    diagnosis: 'Degenerative Disc Disease (C3-C7)',
    type: 'analysis', status: 'signed', surgeon: 'Dr. Sharma',
    date: '2026-03-16', summary: 'AI-assisted vertebral body labeling and Cobb angle measurement. 17 vertebrae detected, max Cobb angle 12°.'
  },
  {
    id: '4', title: 'Post-Operative Assessment', patient: 'Vikram Desai',
    diagnosis: 'Cervical Radiculopathy (C5-C6)',
    type: 'post-op', status: 'final', surgeon: 'Dr. Sharma',
    date: '2026-03-16', summary: 'Cervical discectomy C5-C6 completed. Implant positioning verified, no complications.'
  },
  {
    id: '5', title: 'L5-S1 Spondylolisthesis Analysis', patient: 'Sunita Sharma',
    diagnosis: 'Spondylolisthesis (L5-S1) Grade II',
    type: 'analysis', status: 'draft', surgeon: 'Dr. Sharma',
    date: '2026-03-15', summary: 'Grade II anterolisthesis of L5 on S1. Pars interarticularis defect bilateral. Surgical consultation recommended.'
  },
  {
    id: '6', title: '2-Week Follow-Up Assessment', patient: 'Arjun Mehta',
    diagnosis: 'Post-Op Lumbar Fusion (L4-L5)',
    type: 'follow-up', status: 'signed', surgeon: 'Dr. Sharma',
    date: '2026-03-14', summary: 'Post-op L4-L5 fusion follow-up. Adequate healing, implant position stable on X-ray. Continue rehab protocol.'
  },
  {
    id: '7', title: 'T12 Fracture Surgical Plan', patient: 'Meena Reddy',
    diagnosis: 'T12 Vertebral Compression Fracture',
    type: 'surgical-plan', status: 'draft', surgeon: 'Dr. Sharma',
    date: '2026-03-18', summary: 'Vertebroplasty planned for T12 compression fracture. Pre-operative imaging reviewed.'
  },
  {
    id: '8', title: 'Cervical Myelopathy Pre-Op Report', patient: 'Rahul Verma',
    diagnosis: 'Cervical Myelopathy and Multi-level Stenosis',
    type: 'analysis', status: 'draft', surgeon: 'Dr. Sharma',
    date: '2026-03-17', summary: 'Multi-level cervical stenosis C3-C5 with cord compression. MRI and CT reviewed.'
  },
  {
    id: '9', title: 'Lumbar Decompression Plan', patient: 'Sanjay Gupta',
    diagnosis: 'L3-L4 Canal Stenosis',
    type: 'surgical-plan', status: 'final', surgeon: 'Dr. Sharma',
    date: '2026-03-13', summary: 'Microscopic lumbar decompression at L3-L4 for canal stenosis.'
  },
  {
    id: '10', title: 'Revision Fusion Analysis', patient: 'Anita Desai',
    diagnosis: 'Adjacent Segment Disease (L3-L4)',
    type: 'analysis', status: 'signed', surgeon: 'Dr. Sharma',
    date: '2026-03-12', summary: 'Analysis of previous L4-L5 fusion with new significant stenosis at L3-L4 level.'
  },
  {
    id: '11', title: 'Post-Op Rehab Protocol', patient: 'Kiran Rao',
    diagnosis: 'Post-Op Microdiscectomy',
    type: 'follow-up', status: 'final', surgeon: 'Dr. Sharma',
    date: '2026-03-11', summary: 'Initial follow-up after microdiscectomy. Patient showing good neurological recovery.'
  },
  {
    id: '12', title: 'Kyphoplasty Planning', patient: 'Deepak Joshi',
    diagnosis: 'Osteoporotic Compression Fracture T11',
    type: 'surgical-plan', status: 'draft', surgeon: 'Dr. Sharma',
    date: '2026-03-10', summary: 'Planning for T11 balloon kyphoplasty. Assessing vertebral body height and endplate integrity.'
  },
  {
    id: '13', title: 'Cervical Disc Replacement Analysis', patient: 'Pooja Hegde',
    diagnosis: 'C6-C7 Disc Prolapse',
    type: 'analysis', status: 'final', surgeon: 'Dr. Sharma',
    date: '2026-03-09', summary: 'C6-C7 artificial disc replacement consideration. Assessing disc height and range of motion.'
  },
]

const typeConfig = {
  'surgical-plan': { label: 'Surgical Plan', color: 'bg-[#8968CD]/10 text-[#8968CD]', icon: ClipboardCheck },
  'analysis': { label: 'Analysis', color: 'bg-blue-100 text-blue-700', icon: BarChart3 },
  'post-op': { label: 'Post-Op', color: 'bg-purple-100 text-purple-700', icon: Stethoscope },
  'follow-up': { label: 'Follow-Up', color: 'bg-emerald-100 text-emerald-700', icon: TrendingUp },
}

const statusConfig = {
  'draft': { label: 'Draft', color: 'bg-amber-100 text-amber-700', icon: Edit3 },
  'final': { label: 'Final', color: 'bg-blue-100 text-blue-700', icon: CheckCircle2 },
  'signed': { label: 'Signed', color: 'bg-emerald-100 text-emerald-700', icon: CheckCircle2 },
}

export default function Reports({ patientList: _patientList }: ReportsProps) {
  const [searchQuery, setSearchQuery] = useState('')
  const [typeFilter, setTypeFilter] = useState<string>('all')
  const [statusFilter, setStatusFilter] = useState<string>('all')
  const [selectedReport, setSelectedReport] = useState<string | null>(null)
  const [viewMode, setViewMode] = useState<'list' | 'trends'>('list')
  const [isGeneratingPDF, setIsGeneratingPDF] = useState(false)
  const [showToast, setShowToast] = useState(false)
  const [currentPage, setCurrentPage] = useState(1)
  const itemsPerPage = 5

  // Reset to first page when filters change
  const [prevFilters, setPrevFilters] = useState({ search: '', type: 'all', status: 'all' })
  if (prevFilters.search !== searchQuery || prevFilters.type !== typeFilter || prevFilters.status !== statusFilter) {
    setCurrentPage(1)
    setPrevFilters({ search: searchQuery, type: typeFilter, status: statusFilter })
  }

  const handleDownloadPDF = (report: Report) => {
    setIsGeneratingPDF(true)
    try {
      const doc = new jsPDF()
      const timestamp = new Date().toLocaleString('en-IN')

      // Header Background (Amethyst Purple #8968CD)
      doc.setFillColor(137, 104, 205)
      doc.rect(0, 0, 210, 40, 'F')

      // Header Text
      doc.setTextColor(255, 255, 255)
      doc.setFontSize(22)
      doc.text('Clinical Surgical Report', 15, 20)
      doc.setFontSize(10)
      doc.text(`Generated on: ${timestamp}`, 15, 30)
      doc.text(`Report ID: ${report.id}`, 195, 30, { align: 'right' })

      // Patient Info Section
      doc.setTextColor(30, 41, 59)
      doc.setFontSize(16)
      doc.text('Patient & Case Information', 15, 55)
      doc.setDrawColor(226, 232, 240)
      doc.line(15, 58, 195, 58)

      doc.setFontSize(11)
      doc.setFont('helvetica', 'bold')
      doc.text('Patient Name:', 15, 68)
      doc.setFont('helvetica', 'normal')
      doc.text(report.patient, 50, 68)

      doc.setFont('helvetica', 'bold')
      doc.text('Diagnosis:', 15, 75)
      doc.setFont('helvetica', 'normal')
      doc.text(report.diagnosis, 50, 75)

      doc.setFont('helvetica', 'bold')
      doc.text('Primary Surgeon:', 15, 82)
      doc.setFont('helvetica', 'normal')
      doc.text(report.surgeon, 50, 82)

      doc.setFont('helvetica', 'bold')
      doc.text('Report Date:', 15, 89)
      doc.setFont('helvetica', 'normal')
      doc.text(new Date(report.date).toLocaleDateString('en-IN', { day: '2-digit', month: 'long', year: 'numeric' }), 50, 89)

      // Report Specifics
      doc.setFontSize(14)
      doc.setFont('helvetica', 'bold')
      doc.text('Clinical Summary', 15, 105)
      doc.line(15, 108, 195, 108)

      doc.setFontSize(11)
      doc.setFont('helvetica', 'normal')
      const splitSummary = doc.splitTextToSize(report.summary, 180)
      doc.text(splitSummary, 15, 115)

      // Details Table Simulation
      let currentY = 115 + (splitSummary.length * 6) + 10
      doc.setFontSize(14)
      doc.setFont('helvetica', 'bold')
      doc.text('Status & Metadata', 15, currentY)
      doc.line(15, currentY + 3, 195, currentY + 3)
      currentY += 12

      doc.setFontSize(11)
      doc.text('Report Type:', 15, currentY)
      doc.setFont('helvetica', 'normal')
      doc.text(typeConfig[report.type].label, 50, currentY)

      doc.setFont('helvetica', 'bold')
      doc.text('Approval Status:', 15, currentY + 7)
      doc.setFont('helvetica', 'normal')
      doc.text(statusConfig[report.status].label, 50, currentY + 7)

      // Footer
      doc.setDrawColor(137, 104, 205)
      doc.setLineWidth(0.5)
      doc.line(15, 280, 195, 280)
      doc.setFontSize(9)
      doc.setTextColor(148, 163, 184)
      doc.text('Confidential Clinical Document - SpineCare | Smarter Surgery. Better Recovery.', 105, 285, { align: 'center' })

      const fileName = `${report.patient.replace(/\s+/g, '_')}_${report.type}_${report.date}.pdf`
      doc.save(fileName)

      // Show success toast
      setShowToast(true)
      setTimeout(() => setShowToast(false), 3000)
    } finally {
      setIsGeneratingPDF(false)
    }
  }

  const filtered = reports.filter(r => {
    const matchesSearch = searchQuery === '' ||
      r.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      r.patient.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesType = typeFilter === 'all' || r.type === typeFilter
    const matchesStatus = statusFilter === 'all' || r.status === statusFilter
    return matchesSearch && matchesType && matchesStatus
  })

  const totalPages = Math.ceil(filtered.length / itemsPerPage)
  const paginatedReports = filtered.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage)

  const stats = {
    total: reports.length,
    drafts: reports.filter(r => r.status === 'draft').length,
    final: reports.filter(r => r.status === 'final').length,
    signed: reports.filter(r => r.status === 'signed').length,
  }

  const selectedReportData = reports.find(r => r.id === selectedReport)

  return (
    <div className="h-full flex flex-col bg-slate-50 dark:bg-slate-900 transition-colors">
      {/* Header */}
      <div className="bg-white dark:bg-slate-800 border-b border-slate-200 dark:border-slate-700 px-6 py-5 transition-colors">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="text-2xl font-bold text-slate-800 dark:text-white transition-colors">Surgical Reports</h2>
            <p className="text-sm text-slate-500 dark:text-slate-400 mt-1 transition-colors">View, manage, and export surgical documentation</p>
          </div>
          <div className="flex items-center gap-4">
            <div className="flex bg-slate-100 dark:bg-slate-700 p-1 rounded-xl border border-slate-200 dark:border-slate-600 transition-colors">
              <button
                onClick={() => setViewMode('list')}
                className={`flex items-center gap-2 px-4 py-1.5 rounded-lg text-sm font-medium transition-all ${
                  viewMode === 'list' 
                    ? 'bg-white dark:bg-slate-600 text-[#8968CD] dark:text-white shadow-sm' 
                    : 'text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-white'
                }`}
              >
                <FileText className="w-4 h-4" />
                List
              </button>
              <button
                onClick={() => setViewMode('trends')}
                className={`flex items-center gap-2 px-4 py-1.5 rounded-lg text-sm font-medium transition-all ${
                  viewMode === 'trends' 
                    ? 'bg-white dark:bg-slate-600 text-[#8968CD] dark:text-white shadow-sm' 
                    : 'text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-white'
                }`}
              >
                <BarChart3 className="w-4 h-4" />
                Trends
              </button>
            </div>
            <button className="px-4 py-2.5 bg-gradient-to-r from-[#8968CD] to-[#6F4685] text-white rounded-lg text-sm font-medium hover:opacity-90 transition-all shadow-sm flex items-center gap-2">
              <FileText className="w-4 h-4" />
              New Report
            </button>
          </div>
        </div>

        {/* Stats */}        <div className="grid grid-cols-4 gap-4">
          <div className="flex items-center gap-3 bg-slate-50 dark:bg-slate-900/50 rounded-lg px-4 py-3 border border-slate-200 dark:border-slate-700 transition-colors">
            <div className="w-10 h-10 bg-blue-100 dark:bg-blue-900/20 rounded-lg flex items-center justify-center">
              <FileText className="w-5 h-5 text-blue-600" />
            </div>
            <div>
              <p className="text-2xl font-bold text-slate-800 dark:text-white transition-colors">{stats.total}</p>
              <p className="text-xs text-slate-500 dark:text-slate-400">Total Reports</p>
            </div>
          </div>
          <div className="flex items-center gap-3 bg-slate-50 dark:bg-slate-900/50 rounded-lg px-4 py-3 border border-slate-200 dark:border-slate-700 transition-colors">
            <div className="w-10 h-10 bg-amber-100 dark:bg-amber-900/20 rounded-lg flex items-center justify-center">
              <Clock className="w-5 h-5 text-amber-600" />
            </div>
            <div>
              <p className="text-2xl font-bold text-slate-800 dark:text-white transition-colors">{stats.drafts}</p>
              <p className="text-xs text-slate-500 dark:text-slate-400">Drafts</p>
            </div>
          </div>
          <div className="flex items-center gap-3 bg-slate-50 dark:bg-slate-900/50 rounded-lg px-4 py-3 border border-slate-200 dark:border-slate-700 transition-colors">
            <div className="w-10 h-10 bg-purple-100 dark:bg-purple-900/20 rounded-lg flex items-center justify-center">
              <FileCheck2 className="w-5 h-5 text-purple-600" />
            </div>
            <div>
              <p className="text-2xl font-bold text-slate-800 dark:text-white transition-colors">{stats.final}</p>
              <p className="text-xs text-slate-500 dark:text-slate-400">Finalized</p>
            </div>
          </div>
          <div className="flex items-center gap-3 bg-slate-50 dark:bg-slate-900/50 rounded-lg px-4 py-3 border border-slate-200 dark:border-slate-700 transition-colors">
            <div className="w-10 h-10 bg-emerald-100 dark:bg-emerald-900/20 rounded-lg flex items-center justify-center">
              <CheckCircle2 className="w-5 h-5 text-emerald-600" />
            </div>
            <div>
              <p className="text-2xl font-bold text-slate-800 dark:text-white transition-colors">{stats.signed}</p>
              <p className="text-xs text-slate-500 dark:text-slate-400">Signed</p>
            </div>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white dark:bg-slate-800 border-b border-slate-200 dark:border-slate-700 px-6 py-3 flex items-center gap-4 transition-colors">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 dark:text-slate-500" />
          <input
            type="text"
            placeholder="Search reports by title or patient..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg text-sm text-slate-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#8968CD] focus:border-transparent transition-colors"
          />
        </div>
        <div className="flex items-center gap-2">
          <Filter className="w-4 h-4 text-slate-400 dark:text-slate-500" />
          <select
            value={typeFilter}
            onChange={(e) => setTypeFilter(e.target.value)}
            className="px-3 py-2 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg text-sm text-slate-700 dark:text-slate-200 focus:outline-none focus:ring-2 focus:ring-[#8968CD] transition-colors"
          >
            <option value="all">All Types</option>
            <option value="surgical-plan">Surgical Plans</option>
            <option value="analysis">Analysis</option>
            <option value="post-op">Post-Op</option>
            <option value="follow-up">Follow-Up</option>
          </select>
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="px-3 py-2 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg text-sm text-slate-700 dark:text-slate-200 focus:outline-none focus:ring-2 focus:ring-[#8968CD] transition-colors"
          >
            <option value="all">All Status</option>
            <option value="draft">Draft</option>
            <option value="final">Final</option>
            <option value="signed">Signed</option>
          </select>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-auto p-6">
        {viewMode === 'trends' ? (
          <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="grid grid-cols-2 gap-6">
              {/* Report Distribution Pie Chart */}
              <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-sm transition-colors">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="font-bold text-slate-800 dark:text-white flex items-center gap-2">
                    <PieChartIcon className="w-5 h-5 text-[#8968CD]" />
                    Report Distribution
                  </h3>
                  <span className="text-xs font-bold text-[#8968CD] bg-[#8968CD]/10 px-2.5 py-1 rounded-full uppercase">Type</span>
                </div>
                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={typeData}
                        cx="50%"
                        cy="50%"
                        innerRadius={60}
                        outerRadius={80}
                        paddingAngle={5}
                        dataKey="value"
                      >
                        {typeData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Pie>
                      <Tooltip 
                        contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}
                      />
                      <Legend verticalAlign="bottom" height={36}/>
                    </PieChart>
                  </ResponsiveContainer>
                </div>
              </div>

              {/* Monthly Volume Bar Chart */}
              <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-sm transition-colors">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="font-bold text-slate-800 dark:text-white flex items-center gap-2">
                    <BarChart3 className="w-5 h-5 text-[#8968CD]" />
                    Clinical Volume
                  </h3>
                  <div className="flex items-center gap-1 text-emerald-600 dark:text-emerald-400 text-xs font-bold bg-emerald-50 dark:bg-emerald-900/20 px-2 py-1 rounded-lg">
                    <ArrowUpRight className="w-3 h-3" />
                    +12% vs last month
                  </div>
                </div>
                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={monthlyData}>
                      <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                      <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} />
                      <YAxis axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} />
                      <Tooltip 
                        cursor={{fill: '#f8fafc'}}
                        contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}
                      />
                      <Bar dataKey="cases" fill="#8968CD" radius={[4, 4, 0, 0]} barSize={30} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </div>

            {/* ── NEW ROW 1: Surgery Outcomes + Diagnosis by Region ── */}
            <div className="grid grid-cols-2 gap-6">
              {/* Surgery Outcome Success Rate – Stacked Bar */}
              <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-sm transition-colors">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 bg-emerald-100 dark:bg-emerald-900/20 rounded-xl flex items-center justify-center">
                      <Heart className="w-4 h-4 text-emerald-600" />
                    </div>
                    <div>
                      <h3 className="font-bold text-slate-800 dark:text-white text-sm">Surgery Outcome Success Rate</h3>
                      <p className="text-xs text-slate-500 dark:text-slate-400">% by procedure type</p>
                    </div>
                  </div>
                  <span className="text-xs font-bold text-emerald-600 bg-emerald-50 dark:bg-emerald-900/20 px-2.5 py-1 rounded-full">Outcomes</span>
                </div>
                <div className="h-60">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={surgeryOutcomeData} layout="vertical" margin={{ left: 10, right: 10 }}>
                      <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#f1f5f9" />
                      <XAxis type="number" axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 11}} domain={[0, 100]} unit="%" />
                      <YAxis dataKey="type" type="category" axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 11}} width={90} />
                      <Tooltip
                        contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}
                        formatter={(val: number, name: string) => [`${val}%`, name.charAt(0).toUpperCase() + name.slice(1)]}
                      />
                      <Legend iconType="circle" iconSize={8} />
                      <Bar dataKey="excellent" stackId="a" fill="#10b981" name="Excellent" />
                      <Bar dataKey="good" stackId="a" fill="#6ee7b7" name="Good" />
                      <Bar dataKey="fair" stackId="a" fill="#fcd34d" name="Fair" />
                      <Bar dataKey="poor" stackId="a" fill="#f87171" name="Poor" radius={[0, 4, 4, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>

              {/* Diagnosis Distribution by Spinal Region */}
              <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-sm transition-colors">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 bg-blue-100 dark:bg-blue-900/20 rounded-xl flex items-center justify-center">
                      <MapPin className="w-4 h-4 text-blue-600" />
                    </div>
                    <div>
                      <h3 className="font-bold text-slate-800 dark:text-white text-sm">Diagnosis by Spinal Region</h3>
                      <p className="text-xs text-slate-500 dark:text-slate-400">Case distribution by region & pathology</p>
                    </div>
                  </div>
                  <span className="text-xs font-bold text-blue-600 bg-blue-50 dark:bg-blue-900/20 px-2.5 py-1 rounded-full">Cases</span>
                </div>
                <div className="h-60">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={diagnosisByRegionData} margin={{ left: 0, right: 10 }}>
                      <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                      <XAxis dataKey="region" axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 11}} />
                      <YAxis axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 11}} />
                      <Tooltip contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }} />
                      <Legend iconType="circle" iconSize={8} />
                      <Bar dataKey="stenosis" stackId="b" fill="#8968CD" name="Stenosis" />
                      <Bar dataKey="disc" stackId="b" fill="#A58BF1" name="Disc Disease" />
                      <Bar dataKey="fracture" stackId="b" fill="#fbbf24" name="Fracture" />
                      <Bar dataKey="deformity" stackId="b" fill="#34d399" name="Deformity" radius={[4, 4, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </div>

            {/* ── NEW ROW 2: Complication Rate + Patient Recovery ── */}
            <div className="grid grid-cols-2 gap-6">
              {/* Complication Rate Trend – Area Chart */}
              <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-sm transition-colors">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 bg-red-100 dark:bg-red-900/20 rounded-xl flex items-center justify-center">
                      <AlertTriangle className="w-4 h-4 text-red-500" />
                    </div>
                    <div>
                      <h3 className="font-bold text-slate-800 dark:text-white text-sm">Complication Rate Trend</h3>
                      <p className="text-xs text-slate-500 dark:text-slate-400">Monthly % vs 3% target benchmark</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-1 text-emerald-600 text-xs font-bold bg-emerald-50 dark:bg-emerald-900/20 px-2 py-1 rounded-lg">
                    ↘ −1.8% in 6 months
                  </div>
                </div>
                <div className="h-60">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={complicationRateData}>
                      <defs>
                        <linearGradient id="compGrad" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#f87171" stopOpacity={0.3}/>
                          <stop offset="95%" stopColor="#f87171" stopOpacity={0}/>
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                      <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} />
                      <YAxis axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} unit="%" domain={[0, 6]} />
                      <Tooltip
                        contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}
                        formatter={(val: number, name: string) => [`${val}%`, name === 'rate' ? 'Complication Rate' : 'Target']}
                      />
                      <Legend iconType="circle" iconSize={8} formatter={(v) => v === 'rate' ? 'Complication Rate' : 'Target (3%)'} />
                      <Area type="monotone" dataKey="rate" stroke="#f87171" strokeWidth={2.5} fill="url(#compGrad)" dot={{ r: 4, fill: '#f87171', stroke: '#fff', strokeWidth: 2 }} />
                      <Line type="monotone" dataKey="target" stroke="#94a3b8" strokeWidth={2} strokeDasharray="6 4" dot={false} />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </div>

              {/* Patient Recovery Timeline – Line Chart */}
              <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-sm transition-colors">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 bg-[#8968CD]/10 rounded-xl flex items-center justify-center">
                      <Activity className="w-4 h-4 text-[#8968CD]" />
                    </div>
                    <div>
                      <h3 className="font-bold text-slate-800 dark:text-white text-sm">Patient Recovery Timeline</h3>
                      <p className="text-xs text-slate-500 dark:text-slate-400">Avg pain score (0–10) post-op by region</p>
                    </div>
                  </div>
                  <span className="text-xs font-bold text-[#8968CD] bg-[#8968CD]/10 px-2.5 py-1 rounded-full">24-Week</span>
                </div>
                <div className="h-60">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={recoveryTimelineData}>
                      <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                      <XAxis dataKey="week" axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 11}} />
                      <YAxis axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} domain={[0, 10]} />
                      <Tooltip
                        contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}
                        formatter={(val: number, name: string) => [`${val} / 10`, name.charAt(0).toUpperCase() + name.slice(1)]}
                      />
                      <Legend iconType="circle" iconSize={8} formatter={(v) => v.charAt(0).toUpperCase() + v.slice(1)} />
                      <Line type="monotone" dataKey="lumbar" stroke="#8968CD" strokeWidth={2.5} dot={{ r: 3, fill: '#8968CD', stroke: '#fff', strokeWidth: 2 }} />
                      <Line type="monotone" dataKey="cervical" stroke="#A58BF1" strokeWidth={2.5} strokeDasharray="5 5" dot={{ r: 3, fill: '#A58BF1', stroke: '#fff', strokeWidth: 2 }} />
                      <Line type="monotone" dataKey="thoracic" stroke="#34d399" strokeWidth={2.5} strokeDasharray="2 3" dot={{ r: 3, fill: '#34d399', stroke: '#fff', strokeWidth: 2 }} />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </div>

            {/* ── NEW ROW 3: Procedure Duration + Turnaround + Spine Radar ── */}
            <div className="grid grid-cols-3 gap-6">
              {/* Average Procedure Duration */}
              <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-sm transition-colors col-span-2">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 bg-amber-100 dark:bg-amber-900/20 rounded-xl flex items-center justify-center">
                      <Timer className="w-4 h-4 text-amber-600" />
                    </div>
                    <div>
                      <h3 className="font-bold text-slate-800 dark:text-white text-sm">Average Procedure Duration</h3>
                      <p className="text-xs text-slate-500 dark:text-slate-400">Mean OR time in minutes by procedure</p>
                    </div>
                  </div>
                  <span className="text-xs font-bold text-amber-600 bg-amber-50 dark:bg-amber-900/20 px-2.5 py-1 rounded-full">OR Time</span>
                </div>
                <div className="h-56">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={procedureDurationData} margin={{ left: 0, right: 10 }}>
                      <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                      <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 11}} />
                      <YAxis axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 11}} unit=" min" />
                      <Tooltip
                        contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}
                        formatter={(val: number, name: string) => [`${val} min`, name === 'avg' ? 'Avg Duration' : name === 'min' ? 'Min' : 'Max']}
                      />
                      <Legend iconType="circle" iconSize={8} formatter={(v) => v === 'avg' ? 'Avg Duration' : v === 'min' ? 'Min' : 'Max'} />
                      <Bar dataKey="min" fill="#e2e8f0" name="min" radius={[4, 4, 0, 0]} barSize={18} />
                      <Bar dataKey="avg" fill="#f59e0b" name="avg" radius={[4, 4, 0, 0]} barSize={18} />
                      <Bar dataKey="max" fill="#fcd34d" name="max" radius={[4, 4, 0, 0]} barSize={18} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>

              {/* Report Turnaround Time */}
              <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-sm transition-colors">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 bg-purple-100 dark:bg-purple-900/20 rounded-xl flex items-center justify-center">
                      <Zap className="w-4 h-4 text-purple-600" />
                    </div>
                    <div>
                      <h3 className="font-bold text-slate-800 dark:text-white text-sm">Report Turnaround</h3>
                      <p className="text-xs text-slate-500 dark:text-slate-400">Avg days draft → signed</p>
                    </div>
                  </div>
                </div>
                <div className="h-56">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={turnaroundData} layout="vertical" margin={{ left: 10, right: 20 }}>
                      <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#f1f5f9" />
                      <XAxis type="number" axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 11}} unit="d" />
                      <YAxis dataKey="type" type="category" axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 11}} width={80} />
                      <Tooltip
                        contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}
                        formatter={(val: number) => [`${val} days`, 'Turnaround']}
                      />
                      <Bar dataKey="days" fill="#8968CD" radius={[0, 6, 6, 0]} barSize={20} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </div>

            {/* ── NEW ROW 4: Spine Level Radar + AI Performance ── */}
            <div className="grid grid-cols-2 gap-6">
              {/* Spine Level Involvement – Radar Chart */}
              <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-sm transition-colors">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 bg-indigo-100 dark:bg-indigo-900/20 rounded-xl flex items-center justify-center">
                      <Stethoscope className="w-4 h-4 text-indigo-600" />
                    </div>
                    <div>
                      <h3 className="font-bold text-slate-800 dark:text-white text-sm">Spine Level Involvement</h3>
                      <p className="text-xs text-slate-500 dark:text-slate-400">Case frequency per spinal segment</p>
                    </div>
                  </div>
                  <span className="text-xs font-bold text-indigo-600 bg-indigo-50 dark:bg-indigo-900/20 px-2.5 py-1 rounded-full">Radar</span>
                </div>
                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <RadarChart data={spineRadarData} cx="50%" cy="50%" outerRadius="70%">
                      <PolarGrid stroke="#e2e8f0" />
                      <PolarAngleAxis dataKey="level" tick={{fill: '#64748b', fontSize: 12}} />
                      <PolarRadiusAxis angle={30} domain={[0, 60]} tick={{fill: '#94a3b8', fontSize: 10}} />
                      <Radar name="Cases" dataKey="cases" stroke="#8968CD" fill="#8968CD" fillOpacity={0.25} strokeWidth={2} />
                      <Tooltip contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }} formatter={(val: number) => [`${val} cases`, 'Volume']} />
                    </RadarChart>
                  </ResponsiveContainer>
                </div>
              </div>

              {/* AI Performance Line Chart (existing, moved here) */}
              <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-sm transition-colors">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 bg-[#8968CD]/10 rounded-xl flex items-center justify-center">
                      <LineChartIcon className="w-4 h-4 text-[#8968CD]" />
                    </div>
                    <div>
                      <h3 className="font-bold text-slate-800 dark:text-white text-sm">AI Model Performance</h3>
                      <p className="text-xs text-slate-500 dark:text-slate-400">Accuracy & Confidence – last 7 days</p>
                    </div>
                  </div>
                  <div className="flex gap-3">
                    <div className="flex items-center gap-1.5">
                      <div className="w-2.5 h-2.5 rounded-full bg-[#8968CD]"></div>
                      <span className="text-xs font-medium text-slate-500 dark:text-slate-400">Accuracy</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <div className="w-2.5 h-2.5 rounded-full bg-[#A58BF1]"></div>
                      <span className="text-xs font-medium text-slate-500 dark:text-slate-400">Confidence</span>
                    </div>
                  </div>
                </div>
                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={aiTrendsData}>
                      <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                      <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} dy={10} />
                      <YAxis axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} domain={[80, 100]} unit="%" />
                      <Tooltip 
                        contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}
                        formatter={(val: number, name: string) => [`${val}%`, name.charAt(0).toUpperCase() + name.slice(1)]}
                      />
                      <Line type="monotone" dataKey="accuracy" stroke="#8968CD" strokeWidth={3} dot={{ r: 4, fill: '#8968CD', strokeWidth: 2, stroke: '#fff' }} activeDot={{ r: 6 }} />
                      <Line type="monotone" dataKey="confidence" stroke="#A58BF1" strokeWidth={3} strokeDasharray="5 5" dot={{ r: 4, fill: '#A58BF1', strokeWidth: 2, stroke: '#fff' }} />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </div>

          </div>
        ) : (
          <div className="flex gap-6 animate-in fade-in slide-in-from-right-4 duration-500">
            {/* Report List */}
            <div className={`${selectedReport ? 'w-1/2' : 'w-full'} space-y-3 transition-all`}>
              {paginatedReports.map(report => {
                const tc = typeConfig[report.type]
                const sc = statusConfig[report.status]
                const TypeIcon = tc.icon
                const StatusIcon = sc.icon
                const isActive = selectedReport === report.id

                return (
                  <div
                    key={report.id}
                    onClick={() => setSelectedReport(isActive ? null : report.id)}
                    className={`bg-white dark:bg-slate-800 rounded-xl border shadow-sm p-5 cursor-pointer transition-all hover:shadow-md ${
                      isActive ? 'border-[#8968CD]/50 ring-2 ring-[#8968CD]' : 'border-slate-200 dark:border-slate-700'
                    }`}
                  >
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex items-center gap-3 text-left">
                        <div className="w-12 h-12 bg-slate-50 dark:bg-slate-900/50 rounded-xl flex items-center justify-center border border-slate-100 dark:border-slate-700">
                          <TypeIcon className="w-6 h-6 text-[#8968CD]" />
                        </div>
                        <div>
                          <h4 className="font-bold text-slate-800 dark:text-white text-lg leading-tight">{report.patient}</h4>
                          <p className="text-sm font-semibold text-[#8968CD] mt-0.5">{report.diagnosis}</p>
                          <p className="text-xs text-slate-400 dark:text-slate-500 mt-1 uppercase font-bold tracking-widest leading-none">
                            Performed by {report.surgeon}
                          </p>
                        </div>
                      </div>
                      <div className="flex flex-col items-end gap-2">
                        <span className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${tc.color}`}>
                          {tc.label}
                        </span>
                        <span className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${sc.color}`}>
                          <StatusIcon className="w-3 h-3" />
                          {sc.label}
                        </span>
                      </div>
                    </div>
                    
                    <div className="flex items-center gap-3 my-4">
                      <div className="flex-1 h-px bg-slate-100 dark:bg-slate-700"></div>
                      <span className="text-[10px] font-bold text-slate-300 dark:text-slate-500 uppercase tracking-[0.2em]">{report.title}</span>
                      <div className="flex-1 h-px bg-slate-100 dark:bg-slate-700"></div>
                    </div>

                    <p className="text-sm text-slate-600 dark:text-slate-300 line-clamp-2 leading-relaxed italic border-l-2 border-slate-100 dark:border-slate-700 pl-3">{report.summary}</p>
                  <div className="flex items-center justify-between mt-3 pt-3 border-t border-slate-100 dark:border-slate-700">
                    <span className="text-xs text-slate-400 dark:text-slate-500 flex items-center gap-1">
                      <Calendar className="w-3 h-3" />
                      {new Date(report.date).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' })}
                    </span>
                    <div className="flex items-center gap-1">
                      <button className="p-1.5 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg transition-colors text-slate-400 dark:text-slate-500 hover:text-slate-600 dark:hover:text-slate-300" title="View" onClick={(e) => { e.stopPropagation(); setSelectedReport(report.id) }}>
                        <Eye className="w-4 h-4" />
                      </button>
                      <button 
                        className="p-1.5 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg transition-colors text-slate-400 dark:text-slate-500 hover:text-slate-600 dark:hover:text-slate-300 disabled:opacity-50" 
                        title="Download PDF" 
                        disabled={isGeneratingPDF}
                        onClick={(e) => { e.stopPropagation(); handleDownloadPDF(report); }}
                      >
                        <Download className="w-4 h-4" />
                      </button>
                      <button className="p-1.5 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg transition-colors text-slate-400 dark:text-slate-500 hover:text-slate-600 dark:hover:text-slate-300" title="Print" onClick={(e) => e.stopPropagation()}>
                        <Printer className="w-4 h-4" />
                      </button>
                      <button className="p-1.5 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg transition-colors text-slate-400 dark:text-slate-500 hover:text-slate-600 dark:hover:text-slate-300" title="Share" onClick={(e) => e.stopPropagation()}>
                        <Share2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              )
            })}
            {filtered.length === 0 && (
              <div className="bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 p-12 text-center transition-colors">
                <FileText className="w-8 h-8 text-slate-300 dark:text-slate-600 mx-auto mb-2" />
                <p className="text-slate-400 dark:text-slate-500">No reports found matching your filters.</p>
              </div>
            )}

            {/* Pagination Controls */}
            {filtered.length > 0 && (
              <div className="flex items-center justify-between pt-4 pb-2 border-t border-slate-100 dark:border-slate-700 mt-4 transition-colors">
                <p className="text-xs text-slate-500 dark:text-slate-400 font-medium whitespace-nowrap">
                  Showing <span className="text-slate-900 dark:text-white font-bold">{(currentPage - 1) * itemsPerPage + 1}</span> to <span className="text-slate-900 dark:text-white font-bold">{Math.min(currentPage * itemsPerPage, filtered.length)}</span> of <span className="text-slate-900 dark:text-white font-bold">{filtered.length}</span> reports
                </p>
                <div className="flex items-center gap-1.5">
                  <button
                    disabled={currentPage === 1}
                    onClick={() => setCurrentPage(prev => prev - 1)}
                    className="p-1.5 border border-slate-200 dark:border-slate-700 rounded-lg bg-white dark:bg-slate-800 hover:bg-slate-50 dark:hover:bg-slate-700 transition-all disabled:opacity-30 disabled:cursor-not-allowed group shadow-sm"
                  >
                    <ChevronLeft className="w-4 h-4 text-slate-600 dark:text-slate-400 group-hover:text-[#8968CD] transition-colors" />
                  </button>
                  
                  <div className="flex items-center gap-1 mx-1">
                    {Array.from({ length: totalPages }, (_, i) => i + 1).map(page => (
                      <button
                        key={page}
                        onClick={() => setCurrentPage(page)}
                        className={`w-8 h-8 rounded-lg text-xs font-bold transition-all ${
                          currentPage === page
                            ? 'bg-[#8968CD] text-white shadow-md shadow-[#8968CD]/20 scale-110'
                            : 'text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-700'
                        }`}
                      >
                        {page}
                      </button>
                    ))}
                  </div>

                  <button
                    disabled={currentPage === totalPages}
                    onClick={() => setCurrentPage(prev => prev + 1)}
                    className="p-1.5 border border-slate-200 dark:border-slate-700 rounded-lg bg-white dark:bg-slate-800 hover:bg-slate-50 dark:hover:bg-slate-700 transition-all disabled:opacity-30 disabled:cursor-not-allowed group shadow-sm"
                  >
                    <ChevronRight className="w-4 h-4 text-slate-600 dark:text-slate-400 group-hover:text-[#8968CD] transition-colors" />
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Report Detail Panel */}
          {selectedReport && selectedReportData && (
            <div className="w-1/2 bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 shadow-sm overflow-hidden sticky top-0 transition-colors">
              <div className="bg-gradient-to-r from-slate-800 to-slate-900 px-6 py-5 text-white">
                <h3 className="text-lg font-semibold">{selectedReportData.title}</h3>
                <p className="text-sm text-slate-300 mt-1">{selectedReportData.patient} · {selectedReportData.surgeon}</p>
              </div>
              <div className="p-6 space-y-6">
                <div className="grid grid-cols-3 gap-4">
                  <div className="bg-slate-50 dark:bg-slate-900/50 rounded-lg p-3 border border-slate-100 dark:border-slate-700 transition-colors">
                    <p className="text-xs text-slate-400 dark:text-slate-500 mb-1">Report Type</p>
                    <p className="text-sm font-medium text-slate-700 dark:text-slate-200">{typeConfig[selectedReportData.type].label}</p>
                  </div>
                  <div className="bg-slate-50 rounded-lg p-3">
                    <p className="text-xs text-slate-400 mb-1">Status</p>
                    <p className="text-sm font-medium text-slate-700">{statusConfig[selectedReportData.status].label}</p>
                  </div>
                  <div className="bg-slate-50 rounded-lg p-3">
                    <p className="text-xs text-slate-400 mb-1">Date</p>
                    <p className="text-sm font-medium text-slate-700">
                      {new Date(selectedReportData.date).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' })}
                    </p>
                  </div>
                </div>

                <div>
                  <h4 className="text-sm font-semibold text-slate-700 mb-2">Summary</h4>
                  <p className="text-sm text-slate-600 leading-relaxed">{selectedReportData.summary}</p>
                </div>

                <div>
                  <h4 className="text-sm font-semibold text-slate-700 mb-2">Report Sections</h4>
                  <div className="space-y-2">
                    {['Patient Demographics', 'Clinical History', 'Imaging Findings', 'Surgical Approach', 'Instrumentation Details', 'Risk Assessment'].map((section, i) => (
                      <div key={i} className="flex items-center gap-3 p-3 bg-slate-50 rounded-lg hover:bg-slate-100 cursor-pointer transition-colors">
                        <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                        <span className="text-sm text-slate-700">{section}</span>
                        <ChevronDown className="w-4 h-4 text-slate-400 ml-auto" />
                      </div>
                    ))}
                  </div>
                </div>

                <div className="flex gap-3 pt-4 border-t border-slate-200">
                  <button 
                    disabled={isGeneratingPDF}
                    onClick={() => handleDownloadPDF(selectedReportData)}
                    className="flex-1 py-2.5 bg-gradient-to-r from-[#8968CD] to-[#6F4685] text-white rounded-lg text-sm font-medium hover:opacity-90 transition-all flex items-center justify-center gap-2 disabled:opacity-50"
                  >
                    <Download className="w-4 h-4" />
                    {isGeneratingPDF ? 'Generating...' : 'Download PDF'}
                  </button>
                  <button className="px-4 py-2.5 border border-slate-200 rounded-lg text-sm text-slate-600 hover:bg-slate-50 transition-colors flex items-center gap-2">
                    <Share2 className="w-4 h-4" />
                    Share
                  </button>
                  <button className="px-4 py-2.5 border border-slate-200 rounded-lg text-sm text-slate-600 hover:bg-slate-50 transition-colors flex items-center gap-2">
                    <Printer className="w-4 h-4" />
                    Print
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      )}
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
