import { useState } from 'react'
import Navbar from '../Navbar.jsx'
import CompanyInfo from './CompanyInfo.jsx'
import ContactDetails from './ContactDetails.jsx'
import CompanyBranding from './CompanyBranding.jsx'
import EmployerDashboard from './EmployerDashboard.jsx'
import JobListings from './JobListings.jsx'
import ApplicationsManagement from './ApplicationsManagement.jsx'
import { Building2, Phone, Image, LayoutDashboard, Menu, Briefcase, Users } from 'lucide-react'

const sections = [
  { id: 'dashboard',  label: 'Dashboard',         icon: LayoutDashboard },
  { id: 'jobs',       label: 'Job Listings',      icon: Briefcase },
  { id: 'applications',label: 'Applications',     icon: Users },
  { id: 'company',    label: 'Company Info',      icon: Building2 },
  { id: 'contact',    label: 'Contact Details',   icon: Phone },
  { id: 'branding',   label: 'Company Branding',  icon: Image },
]

const EmployerProfile = ({ user, onLogout }) => {
  const [activeSection, setActiveSection] = useState('dashboard')
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [companyData, setCompanyData] = useState({
    name: user?.name || '',
    industry: '',
    location: '',
    description: '',
    email: user?.email || '',
    phone: '',
    website: '',
    logo: null,
    banner: null,
  })

  const updateCompanyData = (patch) => setCompanyData(prev => ({ ...prev, ...patch }))

  const renderSection = () => {
    switch (activeSection) {
      case 'dashboard': return <EmployerDashboard data={companyData} onEdit={(sec) => setActiveSection(sec)} />
      case 'jobs':      return <JobListings data={companyData} onViewApplications={() => setActiveSection('applications')} />
      case 'applications': return <ApplicationsManagement />
      case 'company':   return <CompanyInfo data={companyData} onUpdate={updateCompanyData} />
      case 'contact':   return <ContactDetails data={companyData} onUpdate={updateCompanyData} />
      case 'branding':  return <CompanyBranding data={companyData} onUpdate={updateCompanyData} />
      default:          return null
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-fuchsia-50/20 to-pink-50/20 flex flex-col">
      <Navbar user={user} onLogout={onLogout} />

      <div className="flex flex-1 relative">
        {/* Mobile overlay */}
        {sidebarOpen && (
          <div className="fixed inset-0 bg-black/30 z-30 lg:hidden" onClick={() => setSidebarOpen(false)} />
        )}

        {/* Sidebar */}
        <aside className={`fixed lg:sticky top-16 h-[calc(100vh-4rem)] w-64 bg-white border-r border-gray-100 shadow-sm z-40 transition-transform duration-300 flex flex-col
          ${sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}`}>
          <div className="p-5 border-b border-gray-50">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-fuchsia-500 to-pink-600 flex items-center justify-center text-white font-bold text-base shadow-md">
                {user?.name?.split(' ').map(w => w[0]).join('').toUpperCase().slice(0, 2) || 'EM'}
              </div>
              <div>
                <div className="text-sm font-bold text-gray-800 leading-tight truncate max-w-[130px]">{user?.name}</div>
                <span className="text-xs bg-fuchsia-100 text-fuchsia-600 font-semibold px-2 py-0.5 rounded-full">Employer</span>
              </div>
            </div>
          </div>

          <nav className="flex-1 p-3 space-y-1 overflow-y-auto">
            {sections.map(({ id, label, icon: Icon }) => (
              <button
                key={id}
                onClick={() => { setActiveSection(id); setSidebarOpen(false) }}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold transition-all duration-200 text-left
                  ${activeSection === id
                    ? 'bg-fuchsia-600 text-white shadow-md shadow-fuchsia-200'
                    : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'}`}
              >
                <Icon size={18} className="shrink-0" />
                {label}
              </button>
            ))}
          </nav>

          <div className="p-4 border-t border-gray-50">
            <div className="text-xs text-gray-400 font-medium text-center">Profile completion</div>
            <div className="mt-2 w-full bg-gray-100 rounded-full h-1.5">
              <div className="bg-gradient-to-r from-fuchsia-500 to-pink-500 h-1.5 rounded-full transition-all duration-500"
                style={{ width: `${[companyData.name, companyData.industry, companyData.location, companyData.description, companyData.email, companyData.phone, companyData.website].filter(Boolean).length / 7 * 100}%` }} />
            </div>
          </div>
        </aside>

        {/* Main Content */}
        <main className="flex-1 min-w-0 p-4 sm:p-6 lg:p-8">
          <div className="lg:hidden flex items-center gap-3 mb-6">
            <button onClick={() => setSidebarOpen(true)}
              className="p-2 rounded-xl bg-white border border-gray-200 shadow-sm text-gray-600 hover:bg-gray-50 transition-colors">
              <Menu className="w-5 h-5" />
            </button>
            <h2 className="text-lg font-bold text-gray-800">
              {sections.find(s => s.id === activeSection)?.label}
            </h2>
          </div>

          <div className="max-w-3xl mx-auto">
            <div className="hidden lg:flex items-center gap-3 mb-8">
              {(() => {
                const s = sections.find(s => s.id === activeSection)
                const Icon = s?.icon
                return (
                  <>
                    <div className="w-10 h-10 rounded-2xl bg-fuchsia-100 flex items-center justify-center">
                      {Icon && <Icon className="w-5 h-5 text-fuchsia-600" />}
                    </div>
                    <div>
                      <h1 className="text-2xl font-extrabold text-gray-900 leading-tight">{s?.label}</h1>
                      <p className="text-sm text-gray-400">Manage your {s?.label?.toLowerCase()}</p>
                    </div>
                  </>
                )
              })()}
            </div>

            <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-6 sm:p-8 animate-fade-in">
              {renderSection()}
            </div>
          </div>
        </main>
      </div>
    </div>
  )
}

export default EmployerProfile
