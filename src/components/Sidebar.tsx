import { LayoutDashboard, Target, FileText, Settings, Layers, Scan, GraduationCap, MessageCircle, ClipboardList, Users, Upload } from 'lucide-react'

interface SidebarProps {
  currentView: string
  onViewChange: (view: 'dashboard' | 'planning' | 'reports' | 'features' | 'spine-analysis' | 'learning' | 'ai-assistant' | 'spine-questions' | 'patient-worklist' | 'upload-image' | 'instrument-analysis' | 'care-management') => void
}

type ViewType = 'dashboard' | 'planning' | 'reports' | 'features' | 'spine-analysis' | 'learning' | 'ai-assistant' | 'spine-questions' | 'patient-worklist' | 'upload-image' | 'instrument-analysis' | 'care-management'

const menuItems: { id: ViewType; icon: typeof LayoutDashboard; label: string; badge?: string }[] = [
  { id: 'dashboard', icon: LayoutDashboard, label: 'Dashboard' },
  { id: 'patient-worklist', icon: Users, label: 'Patient Details', badge: 'New' },
  { id: 'upload-image', icon: Upload, label: 'Upload Image' },
  { id: 'planning', icon: Target, label: 'AI Surgical Planning' },
  { id: 'spine-analysis', icon: Scan, label: 'Instrument Analysis', badge: 'New' },
  { id: 'care-management', icon: LayoutDashboard, label: 'Care Management', badge: 'New' },
  { id: 'reports', icon: FileText, label: 'Reports' },
  { id: 'learning', icon: GraduationCap, label: 'Learning Center', badge: 'New' },
  { id: 'spine-questions', icon: ClipboardList, label: 'Spine Questions', badge: 'Meet' },
]

export default function Sidebar({ currentView, onViewChange }: SidebarProps) {
  return (
    <aside className="w-72 bg-white dark:bg-slate-900 border-r border-slate-200 dark:border-slate-700 flex flex-col z-0 shadow-[4px_0_24px_rgba(0,0,0,0.02)] transition-colors duration-300">
      <nav className="flex-1 p-5">
        <ul className="space-y-1">
          {menuItems.map((item) => {
            const Icon = item.icon
            const isActive = currentView === item.id
            return (
              <li key={item.id}>
                <button
                  onClick={() => onViewChange(item.id)}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-2xl transition-all duration-300 ${
                    isActive
                      ? 'bg-[#8968CD] text-white font-bold shadow-lg shadow-[#8968CD]/20'
                      : 'text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800 hover:text-[#8968CD] dark:hover:text-[#A58BF1]'
                  }`}
                >
                  <Icon className={`w-5 h-5 transition-colors ${isActive ? 'text-white' : 'text-slate-400 group-hover:text-[#8968CD]'}`} />
                  <span className="flex-1 text-left">{item.label}</span>
                  {item.badge && (
                    <span className={`px-2.5 py-1 text-[10px] font-bold tracking-wide uppercase rounded-full ${
                      isActive ? 'bg-white/20 text-white' : 'bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400'
                    }`}>
                      {item.badge}
                    </span>
                  )}
                </button>
              </li>
            )
          })}
        </ul>

        <div className="mt-8 pt-6 border-t border-slate-100 dark:border-slate-700">
          <h3 className="px-4 text-[11px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest mb-4">
            Quick Actions
          </h3>
          <ul className="space-y-1">
            <li>
              <button className="w-full flex items-center gap-3 px-4 py-2.5 text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800 hover:text-[#8968CD] dark:hover:text-[#A58BF1] rounded-xl transition-colors group">
                <Layers className="w-5 h-5 text-slate-400 dark:text-slate-500 group-hover:text-[#8968CD]" />
                <span className="text-sm font-medium">System Rules</span>
              </button>
            </li>
            <li>
              <button className="w-full flex items-center gap-3 px-4 py-2.5 text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800 hover:text-[#8968CD] dark:hover:text-[#A58BF1] rounded-xl transition-colors group">
                <Settings className="w-5 h-5 text-slate-400 dark:text-slate-500 group-hover:text-[#8968CD]" />
                <span className="text-sm font-medium">Preferences</span>
              </button>
            </li>
            <li>
              <button className="w-full flex items-center gap-3 px-4 py-2.5 text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800 hover:text-[#8968CD] dark:hover:text-[#A58BF1] rounded-xl transition-colors group">
                <MessageCircle className="w-5 h-5 text-slate-400 dark:text-slate-500 group-hover:text-[#8968CD]" />
                <span className="text-sm font-medium">Feedback</span>
              </button>
            </li>
          </ul>
        </div>
      </nav>

      {/* AI Assistant Hook */}
      <div className="p-5 border-t border-slate-100 dark:border-slate-700 bg-slate-50/50 dark:bg-slate-900/50">
        <div className="bg-gradient-to-br from-[#8968CD] to-[#6F4685] border border-[#A58BF1]/30 rounded-2xl p-5 relative overflow-hidden shadow-sm">
          <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full blur-2xl -mr-10 -mt-10 pointer-events-none"></div>
          <div className="flex items-start gap-4 mb-4 relative z-10">
            <div className="w-10 h-10 rounded-xl bg-white/20 backdrop-blur-sm border border-white/30 shadow-sm flex items-center justify-center flex-shrink-0">
              <Target className="w-5 h-5 text-white" />
            </div>
            <div>
              <p className="text-sm font-bold text-white drop-shadow-sm">AI Assistant</p>
              <p className="text-xs text-purple-50 mt-1 leading-snug">Ready for analysis</p>
            </div>
          </div>
          <button 
            onClick={() => onViewChange('ai-assistant')}
            className="w-full py-2.5 bg-white hover:bg-purple-50 text-[#8968CD] border border-transparent rounded-xl text-sm font-bold transition-all shadow-md focus:outline-none focus:ring-2 focus:ring-white/50 relative z-10"
          >
            Open Chat
          </button>
        </div>
      </div>
    </aside>
  )
}
