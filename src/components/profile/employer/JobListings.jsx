import { useState, useEffect } from 'react'
import { Plus, Briefcase, MapPin, DollarSign, Clock, Edit2, Trash2, X, Loader2, Users } from 'lucide-react'
import { getMyJobs, createJob, updateJob, deleteJob } from '../../../api/jobs'

const JobListings = ({ data, onViewApplications }) => {
  const [jobs, setJobs] = useState([])
  const [isLoading, setIsLoading] = useState(true)
  const [viewState, setViewState] = useState('list') // 'list' or 'form'
  const [editingId, setEditingId] = useState(null)
  
  const [formData, setFormData] = useState({
    title: '', description: '', qualifications: '', responsibilities: '', location: '', salaryRange: ''
  })

  const [saving, setSaving] = useState(false)

  // Fetch jobs on mount
  useEffect(() => {
    fetchJobs()
  }, [])

  const fetchJobs = async () => {
    try {
      setIsLoading(true)
      const data = await getMyJobs()
      setJobs(data || [])
    } catch (error) {
      console.error('Failed to fetch jobs:', error)
      // Mock data for UI testing if backend is down
      setJobs([
        { _id: '1', title: 'Senior Brand Designer', location: 'Remote', salaryRange: '$120k - $150k', createdAt: new Date() },
        { _id: '2', title: 'Product Manager', location: 'San Francisco, CA', salaryRange: '$140k - $180k', createdAt: new Date() }
      ])
    } finally {
      setIsLoading(false)
    }
  }

  const openForm = (job = null) => {
    if (job) {
      setEditingId(job._id)
      setFormData({ 
        title: job.title, description: job.description, qualifications: job.qualifications, 
        responsibilities: job.responsibilities, location: job.location, salaryRange: job.salaryRange 
      })
    } else {
      setEditingId(null)
      setFormData({ title: '', description: '', qualifications: '', responsibilities: '', location: '', salaryRange: '' })
    }
    setViewState('form')
  }

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this job listing?')) {
      try {
        await deleteJob(id)
        setJobs(jobs.filter(j => j._id !== id))
      } catch (error) {
        console.error('Delete failed:', error)
      }
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setSaving(true)
    try {
      if (editingId) {
        const updated = await updateJob(editingId, formData)
        setJobs(jobs.map(j => j._id === editingId ? updated : j))
      } else {
        const created = await createJob(formData)
        setJobs([created, ...jobs])
      }
      setViewState('list')
    } catch (error) {
      console.error('Submit failed:', error)
    } finally {
      setSaving(false)
    }
  }

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  if (viewState === 'form') {
    return (
      <div className="space-y-6">
        <div className="flex items-center justify-between pb-4 border-b border-gray-100">
          <h3 className="text-xl font-bold text-gray-900">{editingId ? 'Edit Job Posting' : 'Create New Job'}</h3>
          <button onClick={() => setViewState('list')} className="p-2 bg-gray-50 text-gray-500 rounded-full hover:bg-gray-100 transition-colors">
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div className="space-y-1.5 md:col-span-2">
              <label className="text-sm font-semibold text-gray-700">Job Title</label>
              <input type="text" name="title" value={formData.title} onChange={handleChange} required
                className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:bg-white focus:ring-2 focus:ring-fuchsia-500/20 focus:border-fuchsia-500 transition-colors text-sm" placeholder="e.g. Senior Brand Designer" />
            </div>

            <div className="space-y-1.5">
              <label className="text-sm font-semibold text-gray-700">Location</label>
              <input type="text" name="location" value={formData.location} onChange={handleChange} required
                className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:bg-white focus:ring-2 focus:ring-fuchsia-500/20 focus:border-fuchsia-500 transition-colors text-sm" placeholder="e.g. Remote, San Francisco" />
            </div>

            <div className="space-y-1.5">
              <label className="text-sm font-semibold text-gray-700">Salary Range</label>
              <input type="text" name="salaryRange" value={formData.salaryRange} onChange={handleChange} required
                className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:bg-white focus:ring-2 focus:ring-fuchsia-500/20 focus:border-fuchsia-500 transition-colors text-sm" placeholder="e.g. $120,000 - $150,000" />
            </div>

            <div className="space-y-1.5 md:col-span-2">
              <label className="text-sm font-semibold text-gray-700">Job Description</label>
              <textarea name="description" value={formData.description} onChange={handleChange} required rows={4}
                className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:bg-white focus:ring-2 focus:ring-fuchsia-500/20 focus:border-fuchsia-500 transition-colors text-sm" placeholder="Detailed overview of the role..." />
            </div>

            <div className="space-y-1.5 md:col-span-2">
              <label className="text-sm font-semibold text-gray-700">Key Responsibilities</label>
              <textarea name="responsibilities" value={formData.responsibilities} onChange={handleChange} required rows={3}
                className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:bg-white focus:ring-2 focus:ring-fuchsia-500/20 focus:border-fuchsia-500 transition-colors text-sm" placeholder="What will they do day-to-day?" />
            </div>

            <div className="space-y-1.5 md:col-span-2">
              <label className="text-sm font-semibold text-gray-700">Qualifications</label>
              <textarea name="qualifications" value={formData.qualifications} onChange={handleChange} required rows={3}
                className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:bg-white focus:ring-2 focus:ring-fuchsia-500/20 focus:border-fuchsia-500 transition-colors text-sm" placeholder="Required skills and experience..." />
            </div>
          </div>

          <div className="pt-4 flex justify-end gap-3">
            <button type="button" onClick={() => setViewState('list')} className="px-5 py-2.5 bg-gray-100 text-gray-700 font-semibold rounded-xl hover:bg-gray-200 transition-colors">
              Cancel
            </button>
            <button type="submit" disabled={saving} className="px-6 py-2.5 bg-fuchsia-600 text-white font-semibold rounded-xl shadow-lg shadow-fuchsia-200 hover:bg-fuchsia-700 transition-colors flex items-center gap-2">
              {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Briefcase className="w-4 h-4" />}
              {editingId ? 'Save Changes' : 'Post Job'}
            </button>
          </div>
        </form>
      </div>
    )
  }

  // LIST VIEW
  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 py-2 border-b border-gray-100">
        <div>
          <h3 className="text-xl font-bold text-gray-900 leading-tight">Job Listings</h3>
          <p className="text-sm text-gray-500 mt-1">Manage and publish job opportunities</p>
        </div>
        <button onClick={() => openForm()} className="flex shrink-0 items-center justify-center gap-2 px-5 py-2.5 bg-fuchsia-600 text-white text-sm font-bold rounded-xl shadow-[0_4px_14px_0_rgba(217,70,239,0.39)] hover:shadow-[0_6px_20px_rgba(217,70,239,0.23)] hover:bg-fuchsia-700 transition-all active:scale-95">
          <Plus className="w-4 h-4" /> Create Job Listing
        </button>
      </div>

      {isLoading ? (
        <div className="py-20 flex flex-col items-center justify-center space-y-3">
          <Loader2 className="w-8 h-8 animate-spin text-fuchsia-500" />
          <p className="text-gray-500 font-medium">Loading jobs...</p>
        </div>
      ) : jobs.length === 0 ? (
        <div className="py-16 bg-gray-50 border-2 border-dashed border-gray-200 rounded-3xl flex flex-col items-center text-center px-6">
          <div className="w-16 h-16 bg-white shadow-sm rounded-full flex items-center justify-center mb-4">
            <Briefcase className="w-8 h-8 text-gray-300" />
          </div>
          <h4 className="text-lg font-bold text-gray-900 mb-2">No jobs posted yet</h4>
          <p className="text-sm text-gray-500 max-w-sm mb-6">Create your first job listing to start attracting top talent to your company.</p>
          <button onClick={() => openForm()} className="text-fuchsia-600 font-semibold text-sm hover:underline">
            Post a job now
          </button>
        </div>
      ) : (
        <div className="grid gap-4">
          {jobs.map((job) => (
            <div key={job._id || job.title} className="group bg-white border border-gray-200 hover:border-fuchsia-300 hover:shadow-md hover:shadow-fuchsia-100/50 rounded-2xl p-5 sm:p-6 transition-all duration-300 flex flex-col sm:flex-row sm:items-center justify-between gap-5 relative overflow-hidden">
              <div className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-fuchsia-400 to-pink-500 transform scale-y-0 group-hover:scale-y-100 transition-transform duration-300 origin-top"></div>
              
              <div className="flex-1 min-w-0">
                <h4 className="text-lg font-bold text-gray-900 mb-1 truncate">{job.title}</h4>
                <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-gray-500 mt-2">
                  <div className="flex items-center gap-1.5"><MapPin className="w-4 h-4 text-rose-400" /> {job.location}</div>
                  <div className="flex items-center gap-1.5"><DollarSign className="w-4 h-4 text-emerald-500" /> {job.salaryRange}</div>
                  <div className="flex items-center gap-1.5"><Clock className="w-4 h-4 text-indigo-400" /> Posted {new Date(job.createdAt).toLocaleDateString()}</div>
                </div>
              </div>

              <div className="flex items-center gap-2 sm:shrink-0">
                <button onClick={() => onViewApplications && onViewApplications()} className="p-2.5 bg-blue-50 text-blue-600 rounded-xl hover:bg-blue-100 transition-colors shadow-sm flex items-center gap-2 text-sm font-semibold" title="View Applications">
                  <Users className="w-4 h-4" /> <span className="hidden lg:inline">Apps</span>
                </button>
                <button onClick={() => openForm(job)} className="p-2.5 bg-indigo-50 text-indigo-600 rounded-xl hover:bg-indigo-100 transition-colors shadow-sm" title="Edit Job">
                  <Edit2 className="w-4 h-4" />
                </button>
                <button onClick={() => handleDelete(job._id)} className="p-2.5 bg-rose-50 text-rose-600 rounded-xl hover:bg-rose-100 transition-colors shadow-sm" title="Delete Job">
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default JobListings
