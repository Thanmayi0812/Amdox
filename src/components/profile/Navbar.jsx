import { Sparkles, LogOut, Bell, ChevronDown } from 'lucide-react'
import { useState } from 'react'

const roleColors = {
  jobseeker: 'from-indigo-500 to-violet-600',
  employer: 'from-fuchsia-500 to-pink-600',
}
const roleLabels = {
  jobseeker: 'Job Seeker',
  employer: 'Employer',
}

const Navbar = ({ user, onLogout }) => {
  const [dropdownOpen, setDropdownOpen] = useState(false)
  const initials = user?.name?.split(' ').map(w => w[0]).join('').toUpperCase().slice(0, 2) || 'U'

  return (
    <header className="h-16 bg-white/80 backdrop-blur-xl border-b border-gray-100 flex items-center px-6 gap-4 sticky top-0 z-50 shadow-sm">
      {/* Logo */}
      <div className="flex items-center gap-2.5 mr-auto">
        <div className="w-9 h-9 bg-gradient-to-br from-indigo-600 to-violet-600 rounded-xl flex items-center justify-center shadow-md">
          <Sparkles className="w-5 h-5 text-white" />
        </div>
        <span className="text-lg font-extrabold text-gray-900 tracking-tight">Amdox-Tech</span>
      </div>

      {/* Notifications */}
      <button className="relative w-9 h-9 flex items-center justify-center rounded-xl text-gray-500 hover:bg-gray-100 transition-colors">
        <Bell className="w-5 h-5" />
        <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-indigo-500 rounded-full ring-2 ring-white" />
      </button>

      {/* Avatar Dropdown */}
      <div className="relative">
        <button
          onClick={() => setDropdownOpen(!dropdownOpen)}
          className="flex items-center gap-2.5 pl-2 pr-3 py-1.5 rounded-2xl hover:bg-gray-50 border border-gray-100 transition-all duration-200 group"
        >
          <div className={`w-8 h-8 rounded-xl bg-gradient-to-br ${roleColors[user?.role] || 'from-gray-400 to-gray-600'} flex items-center justify-center text-white text-xs font-bold shadow-sm`}>
            {initials}
          </div>
          <div className="hidden sm:block text-left">
            <div className="text-sm font-semibold text-gray-800 leading-tight">{user?.name}</div>
            <div className="text-xs text-gray-400 leading-tight">{roleLabels[user?.role] || 'User'}</div>
          </div>
          <ChevronDown className={`w-4 h-4 text-gray-400 transition-transform duration-200 ${dropdownOpen ? 'rotate-180' : ''}`} />
        </button>

        {dropdownOpen && (
          <div className="absolute right-0 top-full mt-2 w-52 bg-white rounded-2xl shadow-xl border border-gray-100 py-2 z-50 animate-fade-in">
            <div className="px-4 py-3 border-b border-gray-50">
              <div className="text-sm font-semibold text-gray-800">{user?.name}</div>
              <div className="text-xs text-gray-400 truncate">{user?.email}</div>
            </div>
            <button
              onClick={() => { setDropdownOpen(false); onLogout() }}
              className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-red-600 hover:bg-red-50 transition-colors font-medium"
            >
              <LogOut className="w-4 h-4" />
              Sign Out
            </button>
          </div>
        )}
      </div>
    </header>
  )
}

export default Navbar
