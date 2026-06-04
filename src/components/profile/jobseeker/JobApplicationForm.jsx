import { useState } from 'react'
import { applyForJob } from '../../../api/applications'
import { X, Send, AlertCircle, CheckCircle2, Loader2, FileText, User, Mail } from 'lucide-react'

const JobApplicationForm = ({ job, user, onClose }) => {
  const [formData, setFormData] = useState({
    coverLetter: '',
    resumeUrl: '' // In a real app, this would be a file upload to S3/Cloudinary
  })
  
  const [status, setStatus] = useState('idle') // idle, loading, success, error
  const [errorMsg, setErrorMsg] = useState('')

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setStatus('loading')
    setErrorMsg('')

    try {
      await applyForJob({
        jobId: job._id,
        coverLetter: formData.coverLetter,
        resumeUrl: formData.resumeUrl || 'default_resume.pdf' // Fallback for demo
      })
      setStatus('success')
    } catch (error) {
      console.error(error)
      setStatus('error')
      setErrorMsg(error.response?.data?.message || 'Failed to submit application. Please try again.')
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-gray-900/60 backdrop-blur-sm animate-fade-in">
      <div 
        className="bg-white rounded-[2rem] shadow-2xl w-full max-w-xl overflow-hidden relative"
        onClick={e => e.stopPropagation()}
      >
        <button 
          onClick={onClose}
          className="absolute top-5 right-5 p-2 bg-gray-100 hover:bg-gray-200 text-gray-600 rounded-full transition-colors z-10"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="bg-gradient-to-r from-indigo-50 to-violet-50 p-6 sm:p-8 border-b border-indigo-100/50">
          <div className="flex items-center gap-4">
             <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center shadow-sm border border-indigo-100 shrink-0">
                <span className="font-extrabold text-indigo-600 text-2xl">{job.employer?.name?.charAt(0) || 'C'}</span>
             </div>
             <div>
                <h2 className="text-xl font-bold text-gray-900 leading-tight mb-1">Apply for {job.title}</h2>
                <p className="text-gray-500 font-medium text-sm">at {job.employer?.name || 'Company'}</p>
             </div>
          </div>
        </div>

        <div className="p-6 sm:p-8">
          {status === 'success' ? (
            <div className="text-center py-8">
              <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <CheckCircle2 className="w-10 h-10 text-green-500" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-2">Application Submitted!</h3>
              <p className="text-gray-500 font-medium max-w-sm mx-auto mb-8">
                Your application has been sent to {job.employer?.name || 'the employer'}. Good luck!
              </p>
              <button 
                onClick={onClose}
                className="bg-gray-900 hover:bg-gray-800 text-white font-semibold py-3 px-8 rounded-xl transition-all"
              >
                Close & Return
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              
              {status === 'error' && (
                <div className="bg-red-50 border border-red-200 text-red-600 px-4 py-3 rounded-xl text-sm font-medium flex items-center gap-2">
                  <AlertCircle className="w-5 h-5 shrink-0" /> {errorMsg}
                </div>
              )}

              {/* Review Info */}
              <div className="bg-gray-50 rounded-2xl p-4 border border-gray-100 space-y-3">
                 <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">Review Contact Details</h4>
                 <div className="flex items-center gap-3 text-sm font-medium text-gray-700">
                    <User className="w-4 h-4 text-indigo-500" /> {user?.name || 'Your Name'}
                 </div>
                 <div className="flex items-center gap-3 text-sm font-medium text-gray-700">
                    <Mail className="w-4 h-4 text-indigo-500" /> {user?.email || 'Your Email'}
                 </div>
              </div>

              {/* Resume Note */}
              <div className="space-y-2">
                <label className="block text-sm font-bold text-gray-700">Resume Link (Optional)</label>
                <div className="relative">
                  <FileText className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input 
                    type="url" 
                    name="resumeUrl"
                    value={formData.resumeUrl}
                    onChange={handleChange}
                    placeholder="Link to your portfolio or resume (e.g. Drive, OneDrive)"
                    className="w-full pl-12 pr-4 py-3.5 bg-white border border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 outline-none transition-all placeholder-gray-400 text-sm font-medium"
                  />
                </div>
                <p className="text-xs text-gray-500 font-medium ml-1">Leave blank to use the default resume on your profile.</p>
              </div>

              {/* Cover Letter */}
              <div className="space-y-2">
                <label className="block text-sm font-bold text-gray-700">Cover Letter (Optional)</label>
                <textarea 
                  name="coverLetter"
                  value={formData.coverLetter}
                  onChange={handleChange}
                  rows={4}
                  placeholder="Why are you a great fit for this role?"
                  className="w-full p-4 bg-white border border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 outline-none transition-all placeholder-gray-400 text-sm font-medium resize-none"
                />
              </div>

              {/* Actions */}
              <div className="flex gap-3 pt-4 border-t border-gray-100">
                <button 
                  type="button" 
                  onClick={onClose}
                  className="flex-1 py-3.5 px-4 bg-white border-2 border-gray-100 text-gray-600 font-bold rounded-xl hover:bg-gray-50 focus:ring-2 disabled:opacity-50 transition-all"
                  disabled={status === 'loading'}
                >
                  Cancel
                </button>
                <button 
                  type="submit" 
                  disabled={status === 'loading'}
                  className="flex-[2] flex items-center justify-center gap-2 py-3.5 px-4 bg-indigo-600 text-white font-bold rounded-xl hover:bg-indigo-700 focus:ring-4 focus:ring-indigo-500/30 shadow-lg shadow-indigo-500/20 transition-all disabled:opacity-70"
                >
                  {status === 'loading' ? (
                    <><Loader2 className="w-5 h-5 animate-spin" /> Submitting...</>
                  ) : (
                    <><Send className="w-5 h-5" /> Submit Application</>
                  )}
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  )
}

export default JobApplicationForm
