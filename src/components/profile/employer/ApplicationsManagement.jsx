import { useState, useEffect } from 'react'
import { getApplicationsForEmployer, updateApplicationStatus } from '../../../api/applications'
import { Loader2, User, MapPin, Mail, FileText, CheckCircle, XCircle, Clock, Search, ChevronDown, Filter } from 'lucide-react'

const statusOptions = [
  { value: 'applied', label: 'New/Applied', color: 'bg-blue-100 text-blue-700' },
  { value: 'under_review', label: 'Under Review', color: 'bg-amber-100 text-amber-700' },
  { value: 'interview', label: 'Interviewing', color: 'bg-purple-100 text-purple-700' },
  { value: 'accepted', label: 'Accepted', color: 'bg-green-100 text-green-700' },
  { value: 'rejected', label: 'Rejected', color: 'bg-red-100 text-red-700' },
]

const ApplicationsManagement = () => {
  const [applications, setApplications] = useState([])
  const [loading, setLoading] = useState(true)
  const [updatingId, setUpdatingId] = useState(null)
  
  const [searchTerm, setSearchTerm] = useState('')
  const [statusFilter, setStatusFilter] = useState('all')

  useEffect(() => {
    fetchApplications()
  }, [])

  const fetchApplications = async () => {
    try {
      setLoading(true)
      const data = await getApplicationsForEmployer()
      setApplications(data)
    } catch (error) {
      console.error('Error fetching applications:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleStatusChange = async (appId, newStatus) => {
    try {
      setUpdatingId(appId)
      const updatedApp = await updateApplicationStatus(appId, newStatus)
      setApplications(applications.map(app => app._id === appId ? { ...app, status: updatedApp.status } : app))
    } catch (error) {
      console.error('Failed to update status', error)
      alert('Failed to update status')
    } finally {
      setUpdatingId(null)
    }
  }

  const filteredApps = applications.filter(app => {
    const matchesSearch = 
      (app.jobSeeker?.name || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
      (app.job?.title || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
      (app.jobSeeker?.email || '').toLowerCase().includes(searchTerm.toLowerCase())
      
    const matchesStatus = statusFilter === 'all' || app.status === statusFilter
    
    return matchesSearch && matchesStatus
  })

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center py-20">
        <Loader2 className="w-10 h-10 animate-spin text-fuchsia-600 mb-4" />
        <p className="text-gray-500 font-medium cursor-pulse">Loading candidates...</p>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 py-2 border-b border-gray-100">
        <div>
          <h3 className="text-xl font-bold text-gray-900 leading-tight">Applications</h3>
          <p className="text-sm text-gray-500 mt-1">Review and manage candidates for your jobs</p>
        </div>
        <div className="flex items-center gap-3">
           <div className="bg-fuchsia-50 px-4 py-2 rounded-xl flex items-center gap-2 border border-fuchsia-100">
              <span className="text-fuchsia-600 font-extrabold text-xl">{applications.length}</span>
              <span className="text-xs text-fuchsia-800 font-semibold uppercase tracking-wide">Total<br/>Candidates</span>
           </div>
        </div>
      </div>

      {/* Filters & Search */}
      <div className="flex flex-col md:flex-row gap-4">
         <div className="relative flex-1">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input 
              type="text" 
              placeholder="Search by candidate name, email, or job title"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-11 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:bg-white focus:ring-2 focus:ring-fuchsia-500/20 focus:border-fuchsia-500 transition-colors text-sm font-medium outline-none"
            />
         </div>
         <div className="relative md:w-64">
            <Filter className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <select
               value={statusFilter}
               onChange={(e) => setStatusFilter(e.target.value)}
               className="w-full pl-11 pr-10 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:bg-white focus:ring-2 focus:ring-fuchsia-500/20 focus:border-fuchsia-500 transition-colors text-sm font-medium outline-none appearance-none"
            >
               <option value="all">All Statuses</option>
               {statusOptions.map(opt => (
                  <option key={opt.value} value={opt.value}>{opt.label}</option>
               ))}
            </select>
            <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500 pointer-events-none" />
         </div>
      </div>

      {filteredApps.length === 0 ? (
        <div className="bg-gray-50 rounded-2xl border-2 border-dashed border-gray-200 p-12 text-center shadow-sm">
           <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center mx-auto mb-4 shadow-sm border border-gray-100">
             <User className="w-8 h-8 text-gray-300" />
           </div>
           <h3 className="text-lg font-bold text-gray-900 mb-2">No candidates found</h3>
           <p className="text-gray-500 font-medium max-w-sm mx-auto text-sm">We couldn't find any applications matching your criteria. Try adjusting your filters.</p>
        </div>
      ) : (
        <div className="grid gap-4">
          {filteredApps.map(app => {
            const currentStatus = statusOptions.find(s => s.value === app.status) || statusOptions[0]
            const dateStr = new Date(app.createdAt).toLocaleDateString()

            return (
              <div key={app._id} className="bg-white border border-gray-200 rounded-2xl p-5 shadow-sm hover:border-fuchsia-300 transition-colors">
                 <div className="flex flex-col lg:flex-row gap-6">
                    
                    {/* Candidate Info */}
                    <div className="flex-1 space-y-4">
                       <div className="flex items-start justify-between gap-4">
                          <div>
                             <h4 className="text-lg font-bold text-gray-900">{app.jobSeeker?.name || 'Anonymous User'}</h4>
                             <p className="text-sm font-semibold text-fuchsia-600 mb-2">Applied for: {app.job?.title || 'Unknown Job'}</p>
                             <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-gray-500 font-medium">
                                <span className="flex items-center gap-1.5"><Mail className="w-4 h-4 text-gray-400" /> {app.jobSeeker?.email}</span>
                                <span className="flex items-center gap-1.5"><Clock className="w-4 h-4 text-gray-400" /> {dateStr}</span>
                             </div>
                          </div>
                       </div>
                       
                       {/* Cover Letter */}
                       <div className="bg-gray-50 p-4 rounded-xl border border-gray-100">
                          <h5 className="text-xs font-bold text-gray-900 uppercase tracking-wider mb-2">Cover Letter</h5>
                          <p className="text-sm text-gray-600 leading-relaxed whitespace-pre-wrap">
                             {app.coverLetter || <span className="text-gray-400 italic">No cover letter provided.</span>}
                          </p>
                       </div>
                    </div>

                    {/* Actions Panel */}
                    <div className="lg:w-64 shrink-0 flex flex-col gap-4 border-t lg:border-t-0 lg:border-l border-gray-100 pt-4 lg:pt-0 lg:pl-6">
                       
                       <div className="space-y-2">
                          <label className="text-xs font-bold text-gray-900 uppercase tracking-wider">Application Status</label>
                          <div className="relative">
                             <select
                                value={app.status}
                                onChange={(e) => handleStatusChange(app._id, e.target.value)}
                                disabled={updatingId === app._id}
                                className={`w-full appearance-none pl-4 pr-10 py-2.5 rounded-xl border font-semibold text-sm outline-none transition-colors border-transparent ${currentStatus.color}`}
                             >
                                {statusOptions.map(opt => (
                                   <option key={opt.value} value={opt.value} className="bg-white text-gray-900">{opt.label}</option>
                                ))}
                             </select>
                             {updatingId === app._id ? (
                                <Loader2 className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 animate-spin text-gray-500" />
                             ) : (
                                <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500 pointer-events-none" />
                             )}
                          </div>
                       </div>

                       <div className="space-y-2 pt-2">
                          <label className="text-xs font-bold text-gray-900 uppercase tracking-wider">Attachments</label>
                          {app.resumeUrl ? (
                             <a 
                               href={app.resumeUrl === 'default_resume.pdf' ? '#' : app.resumeUrl}
                               target="_blank"
                               rel="noreferrer" 
                               className="flex items-center justify-center gap-2 w-full py-2.5 bg-gray-900 hover:bg-gray-800 text-white text-sm font-semibold rounded-xl transition-colors"
                               onClick={(e) => {
                                  if (app.resumeUrl === 'default_resume.pdf') {
                                     e.preventDefault();
                                     alert('This is a demo resume. In production, this would open the uploaded file.');
                                  }
                               }}
                             >
                               <FileText className="w-4 h-4" /> View Resume
                             </a>
                          ) : (
                             <div className="text-sm text-gray-500 font-medium italic py-2">No resume attached</div>
                          )}
                       </div>

                    </div>

                 </div>
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}

export default ApplicationsManagement
