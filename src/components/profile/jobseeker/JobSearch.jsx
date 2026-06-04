import { useState, useEffect } from 'react'
import { getJobs } from '../../../api/jobs'
import { Search, MapPin, Briefcase, Filter, ArrowRight, Loader2, Sparkles } from 'lucide-react'
import JobApplicationForm from './JobApplicationForm.jsx'

const JobSearch = ({ user }) => {
  const [jobs, setJobs] = useState([])
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState('')
  const [jobTypeFilter, setJobTypeFilter] = useState('')
  const [locationFilter, setLocationFilter] = useState('')
  
  const [selectedJob, setSelectedJob] = useState(null)

  useEffect(() => {
    const fetchJobs = async () => {
      try {
        const data = await getJobs()
        setJobs(data)
      } catch (error) {
        console.error('Error fetching jobs:', error)
      } finally {
        setLoading(false)
      }
    }
    fetchJobs()
  }, [])

  const filteredJobs = jobs.filter(job => {
    const matchesSearch = job.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          (job.employer?.name || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
                          job.description.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesLocation = locationFilter ? job.location.toLowerCase().includes(locationFilter.toLowerCase()) : true
    
    // We don't have jobType in model yet, but if we did we could filter by it. We'll simulate keyword filter.
    const matchesType = jobTypeFilter ? job.description.toLowerCase().includes(jobTypeFilter.toLowerCase()) || job.title.toLowerCase().includes(jobTypeFilter.toLowerCase()) : true

    return matchesSearch && matchesLocation && matchesType
  })

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center py-20">
        <Loader2 className="w-10 h-10 animate-spin text-indigo-600 mb-4" />
        <p className="text-gray-500 font-medium cursor-pulse">Discovering opportunities...</p>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Search Header */}
      <div className="bg-gradient-to-r from-indigo-500 to-violet-600 rounded-3xl p-8 text-white shadow-lg relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3"></div>
        <div className="relative z-10">
          <h2 className="text-3xl font-extrabold mb-2 flex items-center gap-2">
            Find Your Dream Job <Sparkles className="w-6 h-6 text-indigo-200" />
          </h2>
          <p className="text-indigo-100 mb-6 max-w-lg">Discover thousands of job opportunities matching your skills and career goals.</p>
          
          <div className="flex flex-col md:flex-row gap-3">
            <div className="relative flex-1">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input 
                type="text" 
                placeholder="Job title, keywords, or company"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-12 pr-4 py-3.5 rounded-xl text-gray-900 bg-white focus:ring-4 focus:ring-white/20 outline-none shadow-sm placeholder-gray-400 font-medium"
              />
            </div>
            <div className="relative flex-1 md:max-w-xs">
              <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input 
                type="text" 
                placeholder="City, state, or remote"
                value={locationFilter}
                onChange={(e) => setLocationFilter(e.target.value)}
                className="w-full pl-12 pr-4 py-3.5 rounded-xl text-gray-900 bg-white focus:ring-4 focus:ring-white/20 outline-none shadow-sm placeholder-gray-400 font-medium"
              />
            </div>
          </div>
          
          {/* Filters row */}
          <div className="flex flex-wrap items-center gap-3 mt-4">
            <div className="flex items-center gap-2 text-indigo-100 text-sm font-medium mr-2">
              <Filter className="w-4 h-4" /> Filters:
            </div>
            {['Full-time', 'Part-time', 'Remote', 'Internship', 'Contract'].map(type => (
              <button 
                key={type}
                onClick={() => setJobTypeFilter(jobTypeFilter === type ? '' : type)}
                className={`text-xs font-semibold px-4 py-1.5 rounded-full border transition-colors ${
                  jobTypeFilter === type 
                    ? 'bg-white text-indigo-600 border-white shadow-sm' 
                    : 'bg-white/10 border-white/20 text-white hover:bg-white/20'
                }`}
              >
                {type}
              </button>
            ))}
            {jobTypeFilter && (
              <button 
                onClick={() => setJobTypeFilter('')} 
                className="text-xs text-indigo-200 hover:text-white underline ml-auto"
              >
                Clear Filters
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Results */}
      <div className="space-y-4">
        <h3 className="text-xl font-bold text-gray-800 flex items-center gap-2">
          Recommended for you
          <span className="bg-indigo-100 text-indigo-600 text-xs font-bold px-2 py-0.5 rounded-full">{filteredJobs.length}</span>
        </h3>
        
        {filteredJobs.length === 0 ? (
          <div className="bg-white rounded-2xl border border-gray-100 p-12 text-center shadow-sm">
            <div className="w-16 h-16 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-4">
              <Briefcase className="w-8 h-8 text-gray-300" />
            </div>
            <h4 className="text-lg font-bold text-gray-900 mb-1">No jobs found</h4>
            <p className="text-gray-500 max-w-md mx-auto">We couldn't find any jobs matching your search criteria. Try adjusting your filters or keywords.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-4">
            {filteredJobs.map(job => (
              <div key={job._id} className="bg-white border border-gray-100 p-5 sm:p-6 rounded-2xl shadow-sm hover:shadow-md transition-shadow group flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-6">
                <div className="w-14 h-14 bg-gradient-to-br from-indigo-50 to-blue-50 rounded-xl flex items-center justify-center shrink-0 border border-indigo-100">
                  <span className="font-bold text-indigo-600 text-xl">{job.employer?.name?.charAt(0) || 'C'}</span>
                </div>
                <div className="flex-1">
                  <h4 className="text-lg font-bold text-gray-900 leading-tight mb-1 group-hover:text-indigo-600 transition-colors">{job.title}</h4>
                  <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-gray-500 font-medium">
                    <span className="flex items-center gap-1.5"><Briefcase className="w-4 h-4 text-gray-400" /> {job.employer?.name || 'Unknown Company'}</span>
                    <span className="flex items-center gap-1.5"><MapPin className="w-4 h-4 text-gray-400" /> {job.location}</span>
                  </div>
                  <div className="mt-3 flex overflow-hidden">
                    <p className="text-sm text-gray-600 line-clamp-2">{job.description}</p>
                  </div>
                </div>
                <div className="flex sm:flex-col items-center sm:items-end justify-between sm:justify-center gap-3 mt-4 sm:mt-0 pt-4 sm:pt-0 border-t sm:border-t-0 border-gray-50 shrink-0 min-w-[120px]">
                  <div className="text-sm font-bold text-gray-900 bg-gray-100 px-3 py-1 rounded-lg">{job.salaryRange}</div>
                  <button 
                    onClick={() => setSelectedJob(job)}
                    className="flex items-center gap-2 text-indigo-600 bg-indigo-50 hover:bg-indigo-100 px-4 py-2 rounded-xl text-sm font-bold transition-colors"
                  >
                    Apply Now <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Application Modal */}
      {selectedJob && (
         <JobApplicationForm 
            job={selectedJob} 
            user={user} 
            onClose={() => setSelectedJob(null)} 
         />
      )}
    </div>
  )
}

export default JobSearch
