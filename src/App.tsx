import { useState, useEffect } from 'react'
import Header from './components/Header'
import Sidebar from './components/Sidebar'
import DicomViewer from './components/DicomViewer'
import PlanningPanel from './components/PlanningPanel'
import SpineModel3D from './components/SpineModel3D'
import Dashboard from './components/Dashboard'
import PatientInfo from './components/PatientInfo'
import Features from './components/Features'
import CapabilityDetail from './components/CapabilityDetail'
import SpineAnalysisPage from './components/SpineAnalysisPage'
import SpineEducation from './components/SpineEducation'
import SpineQuestions from './components/SpineQuestions'
import AIAssistant, { AIAssistantButton } from './components/AIAssistant'
import PatientWorklist from './components/PatientWorklist'
import UploadImage from './components/UploadImage'
import Reports from './components/Reports'
import CareManagement from './components/CareManagement'
import { getCapabilityById } from './data/capabilityData'
import { Patient, initialPatients } from './data/mockPatients'

type View = 'dashboard' | 'planning' | 'viewer' | 'reports' | 'features' | 'spine-analysis' | 'learning' | 'ai-assistant' | 'spine-questions' | 'patient-worklist' | 'upload-image' | 'instrument-analysis' | 'care-management'

function App() {
  const [currentView, setCurrentView] = useState<View>('dashboard')
  const [selectedPatient, setSelectedPatient] = useState<string | null>(null)
  const [selectedCapability, setSelectedCapability] = useState<string | null>(null)
  const [patientList, setPatientList] = useState<Patient[]>(initialPatients)
  const [worklistFilter, setWorklistFilter] = useState<string>('all')
  const [isDarkMode, setIsDarkMode] = useState(() => {
    if (typeof window !== 'undefined') {
      return localStorage.getItem('theme') === 'dark'
    }
    return false
  })

  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark')
      localStorage.setItem('theme', 'dark')
    } else {
      document.documentElement.classList.remove('dark')
      localStorage.setItem('theme', 'light')
    }
  }, [isDarkMode])

  const handleCapabilityClick = (capabilityId: string) => {
    setSelectedCapability(capabilityId)
  }

  const handleBackToFeatures = () => {
    setSelectedCapability(null)
  }

  // Get capability data if a capability is selected
  const capabilityData = selectedCapability ? getCapabilityById(selectedCapability) : null

  return (
    <div className={`min-h-screen bg-slate-50 dark:bg-slate-900 flex flex-col transition-colors duration-300 ${isDarkMode ? 'dark' : ''}`}>
      <Header 
        isDarkMode={isDarkMode} 
        onToggleDarkMode={() => setIsDarkMode(!isDarkMode)} 
      />
      <div className="flex flex-1 overflow-hidden">
        <Sidebar currentView={currentView} onViewChange={(view) => {
          setCurrentView(view)
          // Default to first patient if none selected when entering planning view
          if (view === 'planning' && !selectedPatient && patientList.length > 0) {
            setSelectedPatient(patientList[0].id)
          }
          // Clear selected capability when navigating away
          if (view !== 'features') {
            setSelectedCapability(null)
          }
        }} />
        <main className="flex-1 overflow-hidden relative bg-slate-50 dark:bg-slate-900 transition-colors duration-300">
          {currentView === 'dashboard' && (
            <Dashboard 
              patientList={patientList}
              onSelectPatient={(id) => {
                setSelectedPatient(id)
                setCurrentView('planning')
              }} 
              onViewChange={setCurrentView}
              onFilterChange={setWorklistFilter}
            />
          )}
          {currentView === 'planning' && (
            <div className="h-full flex">
              <div className="flex-1 flex flex-col">
                <PatientInfo 
                  patient={patientList.find(p => p.id === selectedPatient) || null} 
                  onBack={() => setCurrentView('patient-worklist')}
                />
                <div className="flex-1 grid grid-cols-2 gap-4 p-4">
                  <DicomViewer patientName={patientList.find(p => p.id === selectedPatient)?.name} />
                  <SpineModel3D />
                </div>
              </div>
              <PlanningPanel patient={patientList.find(p => p.id === selectedPatient) || null} />
            </div>
          )}
          {currentView === 'viewer' && (
            <div className="h-full p-4">
              <DicomViewer fullscreen />
            </div>
          )}
          {currentView === 'reports' && (
            <Reports patientList={patientList} />
          )}
          {currentView === 'features' && (
            selectedCapability && capabilityData ? (
              <CapabilityDetail
                capability={capabilityData}
                onBack={handleBackToFeatures}
              />
            ) : (
              <Features onCapabilityClick={handleCapabilityClick} />
            )
          )}
          {currentView === 'spine-analysis' && (
            <SpineAnalysisPage />
          )}
          {currentView === 'learning' && (
            <SpineEducation />
          )}
          {currentView === 'spine-questions' && (
            <SpineQuestions />
          )}
          {currentView === 'ai-assistant' && (
            <div className="h-full p-6">
              <div className="max-w-3xl mx-auto h-full">
                <AIAssistant />
              </div>
            </div>
          )}
          {currentView === 'patient-worklist' && (
            <PatientWorklist 
              patientList={patientList} 
              setPatientList={setPatientList} 
              onSelectPatient={setSelectedPatient}
              onViewChange={setCurrentView}
              statusFilter={worklistFilter}
              setStatusFilter={setWorklistFilter}
            />
          )}
          {currentView === 'upload-image' && (
            <UploadImage 
              patientList={patientList} 
              onBack={() => setCurrentView('patient-worklist')}
              onViewPlan={(id) => {
                setSelectedPatient(id)
                setCurrentView('planning')
              }}
            />
          )}
          {currentView === 'instrument-analysis' && (
            <div className="p-6 h-full flex flex-col items-center justify-center text-center">
              <div className="w-16 h-16 bg-[#8968CD]/10 text-[#8968CD] rounded-xl flex items-center justify-center mb-4">
                <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
              </div>
              <h2 className="text-2xl font-bold text-slate-800 dark:text-white mb-2">Instrument Analysis</h2>
              <p className="text-slate-500 max-w-md">The Instrument Analysis module is currently undergoing maintenance and upgrades.</p>
            </div>
          )}
          {currentView === 'care-management' && (
            <CareManagement patientList={patientList} />
          )}
        </main>
        {/* Floating AI Assistant Button - available on all pages except AI Assistant page */}
        {currentView !== 'ai-assistant' && <AIAssistantButton />}
      </div>
    </div>
  )
}

// End of App component
export default App
