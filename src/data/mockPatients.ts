export interface HistoryEvent {
  date: string
  label: string
  description: string
  type: 'surgery' | 'follow-up' | 'medication' | 'milestone'
}

export interface RecoveryMetrics {
  painScale: number // 0-10
  mobility: number // 0-100%
  medicationCompliance: number // 0-100%
}

export interface Patient {
  id: string
  mrn: string
  name: string
  age: number
  gender: 'M' | 'F'
  diagnosis: string
  region: string
  surgeon: string
  status: 'scheduled' | 'pre-op' | 'in-surgery' | 'post-op' | 'discharged'
  priority: 'emergency' | 'routine' | 'elective'
  imagingStatus: 'pending' | 'uploaded' | 'analyzed'
  surgeryDate: string
  lastUpdated: string
  phone: string
  followUpDate?: string
  recoveryStatus?: 'excellent' | 'good' | 'fair' | 'poor'
  followUpSummary?: string
  history?: HistoryEvent[]
  metrics?: RecoveryMetrics
  medications?: string[]
}

export const initialPatients: Patient[] = [
  {
    id: '1', mrn: 'MRN-2026-0451', name: 'Rajesh Kumar', age: 52, gender: 'M',
    diagnosis: 'L4-L5 Lumbar Stenosis', region: 'Lumbar', surgeon: 'Dr. Sharma',
    status: 'post-op', priority: 'emergency', imagingStatus: 'analyzed',
    surgeryDate: '2026-03-20', lastUpdated: '2026-03-18', phone: '+91-98765-43210'
  },
  {
    id: '2', mrn: 'MRN-2026-0452', name: 'Priya Patel', age: 45, gender: 'F',
    diagnosis: 'Thoracolumbar Scoliosis (T6-L2)', region: 'Thoracic', surgeon: 'Dr. Sharma',
    status: 'pre-op', priority: 'routine', imagingStatus: 'analyzed',
    surgeryDate: '2026-03-22', lastUpdated: '2026-03-17', phone: '+91-98765-43211'
  },
  {
    id: '3', mrn: 'MRN-2026-0453', name: 'Amit Singh', age: 61, gender: 'M',
    diagnosis: 'L3-S1 Degenerative Disc Disease', region: 'Lumbar', surgeon: 'Dr. Sharma',
    status: 'post-op', priority: 'emergency', imagingStatus: 'analyzed',
    surgeryDate: '2026-03-18', lastUpdated: '2026-03-18', phone: '+91-98765-43212'
  },
  {
    id: '4', mrn: 'MRN-2026-0454', name: 'Sunita Sharma', age: 38, gender: 'F',
    diagnosis: 'L5-S1 Spondylolisthesis Grade II', region: 'Lumbar', surgeon: 'Dr. Sharma',
    status: 'scheduled', priority: 'routine', imagingStatus: 'uploaded',
    surgeryDate: '2026-03-25', lastUpdated: '2026-03-16', phone: '+91-98765-43213'
  },
  {
    id: '5', mrn: 'MRN-2026-0455', name: 'Vikram Desai', age: 67, gender: 'M',
    diagnosis: 'C5-C6 Cervical Disc Herniation', region: 'Cervical', surgeon: 'Dr. Sharma',
    status: 'post-op', priority: 'routine', imagingStatus: 'analyzed',
    surgeryDate: '2026-03-15', lastUpdated: '2026-03-18', phone: '+91-98765-43214',
    followUpDate: '2026-03-29', recoveryStatus: 'good',
    followUpSummary: 'Patient reporting 70% reduction in radicular pain. Normal wound healing. Starting physical therapy next week.',
    history: [
      { date: '2026-03-15', label: 'Surgical Procedure', description: 'C5-C6 Cervical Discectomy and Fusion (ACDF) performed without complications.', type: 'surgery' },
      { date: '2026-03-16', label: 'Initial Post-Op Review', description: 'Patient stable. Pain managed with IV medications. No neurological deficits.', type: 'milestone' },
      { date: '2026-03-18', label: 'Physical Therapy Assessment', description: 'Limited range of motion in neck. Recommended soft collar and daily walking.', type: 'follow-up' }
    ],
    metrics: { painScale: 4, mobility: 65, medicationCompliance: 95 },
    medications: ['Gabapentin 300mg TID', 'Celecoxib 200mg Daily', 'Robaxin 500mg PRN']
  },
  {
    id: '6', mrn: 'MRN-2026-0456', name: 'Meena Reddy', age: 55, gender: 'F',
    diagnosis: 'T12 Compression Fracture', region: 'Thoracic', surgeon: 'Dr. Sharma',
    status: 'post-op', priority: 'emergency', imagingStatus: 'pending',
    surgeryDate: '2026-03-19', lastUpdated: '2026-03-18', phone: '+91-98765-43215'
  },
  {
    id: '7', mrn: 'MRN-2026-0457', name: 'Arjun Mehta', age: 44, gender: 'M',
    diagnosis: 'L4-L5 Disc Herniation with Radiculopathy', region: 'Lumbar', surgeon: 'Dr. Sharma',
    status: 'discharged', priority: 'elective', imagingStatus: 'analyzed',
    surgeryDate: '2026-03-10', lastUpdated: '2026-03-14', phone: '+91-98765-43216',
    followUpDate: '2026-03-24', recoveryStatus: 'excellent',
    followUpSummary: 'Excellent recovery post-discectomy. Full mobility restored. Patient cleared for light office work.',
    history: [
      { date: '2026-03-10', label: 'Surgical Procedure', description: 'L4-L5 Microdiscectomy. Significant nerve root decompression achieved.', type: 'surgery' },
      { date: '2026-03-12', label: 'Discharge Summary', description: 'Patient ambulatory. Minimal incision site pain. Follow-up scheduled for 2 weeks.', type: 'milestone' },
      { date: '2026-03-14', label: 'Remote Monitoring Sync', description: 'Activity levels increasing. Steps per day: 4,500. Pain scale reported: 1/10.', type: 'follow-up' }
    ],
    metrics: { painScale: 1, mobility: 90, medicationCompliance: 100 },
    medications: ['NSAIDs PRN', 'Stool Softeners for 1 week']
  },
  {
    id: '8', mrn: 'MRN-2026-0458', name: 'Kavita Joshi', age: 49, gender: 'F',
    diagnosis: 'Lumbar Spinal Stenosis L3-L4', region: 'Lumbar', surgeon: 'Dr. Sharma',
    status: 'post-op', priority: 'routine', imagingStatus: 'analyzed',
    surgeryDate: '2026-03-21', lastUpdated: '2026-03-17', phone: '+91-98765-43217'
  },
  {
    id: '9', mrn: 'MRN-2026-0459', name: 'Rahul Verma', age: 58, gender: 'M',
    diagnosis: 'C3-C5 Cervical Myelopathy', region: 'Cervical', surgeon: 'Dr. Sharma',
    status: 'post-op', priority: 'emergency', imagingStatus: 'uploaded',
    surgeryDate: '2026-03-19', lastUpdated: '2026-03-18', phone: '+91-98765-43218'
  },
  {
    id: '10', mrn: 'MRN-2026-0460', name: 'Deepa Nair', age: 42, gender: 'F',
    diagnosis: 'Sacroiliac Joint Dysfunction', region: 'Sacral', surgeon: 'Dr. Sharma',
    status: 'scheduled', priority: 'elective', imagingStatus: 'pending',
    surgeryDate: '2026-03-28', lastUpdated: '2026-03-15', phone: '+91-98765-43219'
  },
]
