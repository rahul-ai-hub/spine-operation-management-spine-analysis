import { useState, useRef, useEffect } from 'react'
import { Activity, Bell, Settings, User, Search, Sun, Moon, LogOut } from 'lucide-react'

interface HeaderProps {
  isDarkMode: boolean
  onToggleDarkMode: () => void
}

const notifications = [
  { id: 1, text: 'AI analysis complete for Rajesh Kumar', time: '2 mins ago', unread: true },
  { id: 2, text: 'New MRI study uploaded for Priya Patel', time: '1 hour ago', unread: true },
  { id: 3, text: 'Surgical plan approved by Dr. Verma', time: '3 hours ago', unread: false },
]

export default function Header({ isDarkMode, onToggleDarkMode }: HeaderProps) {
  const [isNotifyOpen, setIsNotifyOpen] = useState(false)
  const [isProfileOpen, setIsProfileOpen] = useState(false)
  
  const notifyRef = useRef<HTMLDivElement>(null)
  const profileRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (notifyRef.current && !notifyRef.current.contains(event.target as Node)) {
        setIsNotifyOpen(false)
      }
      if (profileRef.current && !profileRef.current.contains(event.target as Node)) {
        setIsProfileOpen(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  return (
    <header className="bg-[#6F4685] dark:bg-slate-800 border-b border-white/10 dark:border-slate-700 text-white shadow-lg z-50 relative transition-all duration-300">
      <div className="px-6 py-3 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-white/20 backdrop-blur-sm rounded-xl border border-white/30 flex items-center justify-center shadow-inner">
              <Activity className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold tracking-tight text-white drop-shadow-sm">SpineSense</h1>
              <p className="text-[11px] text-purple-200/80 dark:text-slate-400 font-semibold tracking-wide font-sans mt-0.5">Intelligent Insights for Smarter Surgery</p>
            </div>
          </div>
        </div>

        <div className="flex-1 max-w-xl mx-8">
          <div className="relative group">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-purple-200/50 transition-colors group-focus-within:text-white" />
            <input
              type="text"
              placeholder="Search patients, studies, or plans..."
              className="w-full bg-white/5 border border-white/10 rounded-xl pl-10 pr-4 py-2.5 text-sm text-white placeholder-purple-200/40 focus:outline-none focus:ring-2 focus:ring-purple-400/30 focus:border-purple-400/50 focus:bg-white/10 transition-all shadow-inner"
            />
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="hidden md:flex items-center gap-2 px-3 py-1.5 bg-white/10 border border-white/20 rounded-full backdrop-blur-sm">
            <div className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse shadow-[0_0_8px_rgba(52,211,153,0.8)]"></div>
            <span className="text-xs text-white font-semibold tracking-wide">AI Engine Online</span>
          </div>

          <button 
            onClick={onToggleDarkMode}
            className="p-2.5 hover:bg-white/10 text-purple-200/70 hover:text-white rounded-xl transition-all duration-300 hover:scale-105"
            title={isDarkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
          >
            {isDarkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
          </button>

          <div className="relative" ref={notifyRef}>
            <button 
              onClick={() => setIsNotifyOpen(!isNotifyOpen)}
              className="relative p-2.5 hover:bg-white/10 text-purple-200/70 hover:text-white rounded-xl transition-colors"
            >
              <Bell className="w-5 h-5" />
              <span className="absolute top-2 right-2 w-2 h-2 bg-rose-500 rounded-full ring-2 ring-[#6F4685]"></span>
            </button>

            {isNotifyOpen && (
              <div className="absolute right-0 mt-2 w-80 bg-white dark:bg-slate-900 rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-700 py-2 animate-in fade-in zoom-in-95 duration-200 overflow-hidden">
                <div className="px-4 py-2 border-b border-slate-100 dark:border-slate-700 flex justify-between items-center">
                  <h3 className="font-bold text-slate-800 dark:text-white">Notifications</h3>
                  <span className="text-[10px] bg-sky-100 text-sky-600 dark:bg-sky-900/30 dark:text-sky-400 px-2 py-0.5 rounded-full font-bold uppercase tracking-wider">New</span>
                </div>
                <div className="max-h-80 overflow-y-auto">
                  {notifications.map(n => (
                    <div key={n.id} className="px-4 py-3 hover:bg-slate-50 dark:hover:bg-slate-800/50 cursor-pointer transition-colors border-b border-slate-50 last:border-0 dark:border-slate-700">
                      <p className="text-sm text-slate-700 dark:text-slate-300 leading-snug">{n.text}</p>
                      <p className="text-[10px] text-slate-400 mt-1 font-medium">{n.time}</p>
                    </div>
                  ))}
                </div>
                <button className="w-full py-2 text-xs font-bold text-sky-600 dark:text-sky-400 hover:bg-sky-50 dark:hover:bg-sky-900/20 transition-colors">
                  View All Notifications
                </button>
              </div>
            )}
          </div>

          <div className="relative" ref={profileRef}>
            <button 
              onClick={() => setIsProfileOpen(!isProfileOpen)}
              className="flex items-center gap-3 pl-4 border-l border-white/20 hover:opacity-80 transition-opacity"
            >
              <div className="text-right hidden sm:block">
                <p className="text-sm font-bold text-white leading-tight">Dr. Sharma</p>
                <p className="text-[10px] text-indigo-100 font-semibold uppercase tracking-wider">Spine Surgeon</p>
              </div>
              <div className="w-10 h-10 bg-white shadow-md rounded-xl flex items-center justify-center overflow-hidden ring-2 ring-white/10 group">
                <User className="w-6 h-6 text-[#6F4685] transition-transform group-hover:scale-110" />
              </div>
            </button>

            {isProfileOpen && (
              <div className="absolute right-0 mt-2 w-64 bg-white dark:bg-slate-900 rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-700 py-2 animate-in fade-in zoom-in-95 duration-200 overflow-hidden">
                <div className="px-5 py-4 border-b border-slate-100 dark:border-slate-700 bg-slate-50/50 dark:bg-slate-800/50">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-10 h-10 bg-[#6F4685] rounded-full flex items-center justify-center text-white font-bold text-sm shadow-sm">
                      AS
                    </div>
                    <div>
                      <p className="text-sm font-bold text-slate-800 dark:text-white uppercase tracking-tight">Dr. Abhishek Sharma</p>
                      <p className="text-[11px] font-medium text-sky-600 dark:text-sky-400">Senior Spine Surgeon</p>
                    </div>
                  </div>
                  
                  <div className="space-y-1.5 border-t border-slate-100 dark:border-slate-700 pt-3">
                    <div className="flex items-center justify-between text-[11px]">
                      <span className="text-slate-400 dark:text-slate-500 font-medium">License No:</span>
                      <span className="text-slate-600 dark:text-slate-200 font-bold">MD-2024-8839</span>
                    </div>
                    <div className="flex items-center justify-between text-[11px]">
                      <span className="text-slate-400 dark:text-slate-500 font-medium">Department:</span>
                      <span className="text-slate-600 dark:text-slate-200 font-bold">Neurosurgery</span>
                    </div>
                    <div className="flex items-center justify-between text-[11px]">
                      <span className="text-slate-400 dark:text-slate-500 font-medium">Hospital:</span>
                      <span className="text-slate-600 dark:text-slate-200 font-bold">Apollo Spine Center</span>
                    </div>
                    <div className="flex items-center justify-between text-[11px]">
                      <span className="text-slate-400 dark:text-slate-500 font-medium">Experience:</span>
                      <span className="text-slate-600 dark:text-slate-200 font-bold">15+ Years</span>
                    </div>
                    <div className="flex items-center justify-between text-[11px]">
                      <span className="text-slate-400 dark:text-slate-500 font-medium">Shift:</span>
                      <span className="text-slate-600 dark:text-slate-200 font-bold">09:00 - 17:00</span>
                    </div>
                  </div>
                </div>
                
                <div className="py-1">
                  <button className="w-full px-4 py-2.5 text-sm text-left text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 flex items-center gap-3 transition-colors">
                    <User className="w-4 h-4 text-slate-400" />
                    My Profile
                  </button>
                  <button className="w-full px-4 py-2.5 text-sm text-left text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 flex items-center gap-3 transition-colors">
                    <Settings className="w-4 h-4 text-slate-400" />
                    Settings
                  </button>
                  <div className="border-t border-slate-100 dark:border-slate-700 my-1"></div>
                  <button className="w-full px-4 py-2.5 text-sm text-left text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 flex items-center gap-3 transition-colors">
                    <LogOut className="w-4 h-4" />
                    Logout
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  )
}
