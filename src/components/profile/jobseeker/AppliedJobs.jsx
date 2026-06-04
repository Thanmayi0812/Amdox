import { useState, useEffect } from 'react'
import { getMyApplications } from '../../../api/applications'
import { Briefcase, Calendar, MapPin, Building2, ExternalLink, Loader2, ArrowUpRight } from 'lucide-react'

const statusMap = {
  applied: { label: 'Applied', color: 'bg-blue-100 text-blue-700 border-blue-200' },
  under_review: { label: 'Under Review', color: 'bg-amber-100 text-amber-700 border-amber-200' },
  interview: { label: 'Interviewing', color: 'bg-purple-100 text-purple-700 border-purple-200' },
  rejected: { label: 'Not Selected', color: 'bg-red-100 text-red-700 border-red-200' },
  accepted: { label: 'Accepted', color: 'bg-green-100 text-green-700 border-green-200' },
}

const AppliedJobs = () => {
  const [applications, setApplications] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchApplications = async () => {
      try {
        const data = await getMyApplications()
        setApplications(data)
      } catch (error) {
        console.error('Error fetching applications:', error)
      } finally {
        setLoading(false)
      }
    }
    fetchApplications()
  }, [])

  if (loading) {
     return (
        <div className="flex flex-col items-center justify-center py-20">
           <Loader2 className="w-10 h-10 animate-spin text-indigo-600 mb-4" />
           <p className="text-gray-500 font-medium cursor-pulse">Loading applications...</p>
        </div>
     )
  }

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-2xl border border-gray-100 p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-sm">
        <div>
           <h2 className="text-2xl font-bold text-gray-900 mb-1">Your Applications</h2>
           <p className="text-gray-500 font-medium text-sm">Track the status of jobs you've applied for.</p>
        </div>
        <div className="bg-indigo-50 px-4 py-2 rounded-xl flex items-center gap-3">
           <div className="text-indigo-600 font-extrabold text-2xl">{applications.length}</div>
           <div className="text-xs text-indigo-800 font-semibold uppercase leading-tight tracking-wide">Total<br/>Applied</div>
        </div>
      </div>

      {applications.length === 0 ? (
        <div className="bg-white rounded-2xl border border-gray-100 p-12 text-center shadow-sm">
           <div className="w-20 h-20 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-5 border border-gray-100">
             <Briefcase className="w-8 h-8 text-gray-400" />
           </div>
           <h3 className="text-xl font-bold text-gray-900 mb-2">No applications yet</h3>
           <p className="text-gray-500 font-medium max-w-sm mx-auto mb-6">You haven't applied to any jobs yet. Start exploring opportunities to advance your career.</p>
           {/* In a real app we'd add a link back to Job Search here */}
        </div>
      ) : (
        <div className="space-y-4">
          {applications.map(app => {
            const statusConfig = statusMap[app.status] || statusMap.applied
            const dateStr = new Date(app.createdAt).toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' })

            return (
              <div key={app._id} className="bg-white border border-gray-100 rounded-2xl p-5 sm:p-6 shadow-sm hover:shadow-md transition-shadow flex flex-col sm:flex-row sm:items-center gap-5 relative overflow-hidden group">
                 {/* Left accent bar based on status */}
                 <div className={`absolute left-0 top-0 bottom-0 w-1 ${statusConfig.color.split(' ')[0]} opacity-70`} />
                 
                 <div className="w-12 h-12 bg-gray-50 rounded-xl flex items-center justify-center shrink-0 border border-gray-100">
                    <Building2 className="w-6 h-6 text-gray-400" />
                 </div>
                 
                 <div className="flex-1">
                    <div className="flex items-center gap-3 mb-1">
                        <h4 className="text-lg font-bold text-gray-900 leading-tight group-hover:text-indigo-600 transition-colors">
                           {app.job?.title || 'Unknown Role'}
                        </h4>
                        <span className={`text-[11px] font-bold px-2.5 py-0.5 rounded-md border uppercase tracking-wider ${statusConfig.color}`}>
                           {statusConfig.label}
                        </span>
                    </div>
                    
                    <div className="flex flex-wrap items-center gap-x-5 gap-y-2 mt-2">
                        <div className="flex items-center gap-1.5 text-sm text-gray-600 font-semibold">
                           <Building2 className="w-4 h-4 text-gray-400" />
                           {app.job?.employer?.name || 'Unknown Company'}
                        </div>
                        <div className="flex items-center gap-1.5 text-sm text-gray-500 font-medium">
                           <MapPin className="w-4 h-4 text-gray-400" />
                           {app.job?.location || 'Remote'}
                        </div>
                        <div className="flex items-center gap-1.5 text-sm text-gray-500 font-medium">
                           <Calendar className="w-4 h-4 text-gray-400" />
                           Applied on {dateStr}
                        </div>
                    </div>
                 </div>

                 <div className="shrink-0 flex sm:flex-col items-center gap-3 mt-4 sm:mt-0 pt-4 sm:pt-0 border-t sm:border-t-0 border-gray-50">
                    <button className="flex items-center gap-1.5 text-sm font-semibold text-indigo-600 hover:text-indigo-700 bg-indigo-50 hover:bg-indigo-100 px-4 py-2 rounded-xl transition-colors w-full justify-center">
                       View Job <ArrowUpRight className="w-4 h-4" />
                    </button>
                 </div>
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}

export default AppliedJobs
