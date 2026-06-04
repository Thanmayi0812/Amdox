import { useState } from 'react'
import { User, Mail, Phone, MapPin, FileText, Save, CheckCircle } from 'lucide-react'

const PersonalInfo = ({ data, onUpdate }) => {
  const [form, setForm] = useState({
    name: data.name || '',
    email: data.email || '',
    phone: data.phone || '',
    location: data.location || '',
    summary: data.summary || '',
  })
  const [errors, setErrors] = useState({})
  const [saved, setSaved] = useState(false)

  const validate = () => {
    const errs = {}
    if (!form.name.trim()) errs.name = 'Full name is required'
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) errs.email = 'Enter a valid email'
    if (form.phone && !/^\+?[\d\s\-().]{7,15}$/.test(form.phone)) errs.phone = 'Enter a valid phone number'
    if (form.summary.length > 500) errs.summary = 'Summary must be 500 characters or less'
    return errs
  }

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
    if (errors[e.target.name]) setErrors({ ...errors, [e.target.name]: '' })
    setSaved(false)
  }

  const handleSave = (e) => {
    e.preventDefault()
    const errs = validate()
    if (Object.keys(errs).length > 0) { setErrors(errs); return }
    onUpdate(form)
    setSaved(true)
    setTimeout(() => setSaved(false), 3000)
  }

  const inputWrap = "relative group"
  const iconClass = "absolute left-3.5 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 group-focus-within:text-indigo-500 transition-colors"
  const inputBase = (field) => `w-full pl-11 pr-4 py-3 rounded-xl border text-sm font-medium text-gray-900 placeholder-gray-400 outline-none transition-all duration-200 ${errors[field] ? 'border-red-300 bg-red-50/30 focus:border-red-400 focus:ring-2 focus:ring-red-500/20' : 'border-gray-200 bg-gray-50/50 focus:bg-white focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 hover:border-gray-300'}`

  return (
    <form onSubmit={handleSave} className="space-y-6">
      <div>
        <h3 className="text-base font-bold text-gray-800 mb-1">Personal Information</h3>
        <p className="text-sm text-gray-400">Fill in your basic details. This information will appear on your public profile.</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        {/* Full Name */}
        <div className="space-y-1">
          <label className="text-sm font-semibold text-gray-700">Full Name <span className="text-red-400">*</span></label>
          <div className={inputWrap}>
            <User className={iconClass} />
            <input type="text" name="name" value={form.name} onChange={handleChange}
              className={inputBase('name')} placeholder="Jane Doe" />
          </div>
          {errors.name && <p className="text-red-500 text-xs">{errors.name}</p>}
        </div>

        {/* Email */}
        <div className="space-y-1">
          <label className="text-sm font-semibold text-gray-700">Email Address <span className="text-red-400">*</span></label>
          <div className={inputWrap}>
            <Mail className={iconClass} />
            <input type="email" name="email" value={form.email} onChange={handleChange}
              className={inputBase('email')} placeholder="jane@example.com" />
          </div>
          {errors.email && <p className="text-red-500 text-xs">{errors.email}</p>}
        </div>

        {/* Phone */}
        <div className="space-y-1">
          <label className="text-sm font-semibold text-gray-700">Phone Number</label>
          <div className={inputWrap}>
            <Phone className={iconClass} />
            <input type="tel" name="phone" value={form.phone} onChange={handleChange}
              className={inputBase('phone')} placeholder="+1 (555) 000-0000" />
          </div>
          {errors.phone && <p className="text-red-500 text-xs">{errors.phone}</p>}
        </div>

        {/* Location */}
        <div className="space-y-1">
          <label className="text-sm font-semibold text-gray-700">Location</label>
          <div className={inputWrap}>
            <MapPin className={iconClass} />
            <input type="text" name="location" value={form.location} onChange={handleChange}
              className={inputBase('location')} placeholder="San Francisco, CA" />
          </div>
        </div>
      </div>

      {/* Professional Summary */}
      <div className="space-y-1">
        <div className="flex items-center justify-between">
          <label className="text-sm font-semibold text-gray-700 flex items-center gap-1.5">
            <FileText className="w-4 h-4 text-gray-400" /> Professional Summary
          </label>
          <span className={`text-xs font-medium ${form.summary.length > 450 ? 'text-red-500' : 'text-gray-400'}`}>
            {form.summary.length}/500
          </span>
        </div>
        <textarea
          name="summary" value={form.summary} onChange={handleChange} rows={4}
          className={`w-full px-4 py-3 rounded-xl border text-sm font-medium text-gray-900 placeholder-gray-400 outline-none transition-all duration-200 resize-none ${errors.summary ? 'border-red-300 bg-red-50/30 focus:border-red-400 focus:ring-2 focus:ring-red-500/20' : 'border-gray-200 bg-gray-50/50 focus:bg-white focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 hover:border-gray-300'}`}
          placeholder="Write a brief summary highlighting your key skills, experience, and career goals..."
        />
        {errors.summary && <p className="text-red-500 text-xs">{errors.summary}</p>}
      </div>

      {/* Save Button */}
      <div className="flex items-center gap-4 pt-2">
        <button type="submit"
          className="flex items-center gap-2 bg-indigo-600 text-white text-sm font-semibold px-6 py-3 rounded-xl hover:bg-indigo-700 shadow-md shadow-indigo-200 transition-all duration-200 hover:-translate-y-0.5 active:scale-[0.98]">
          <Save className="w-4 h-4" /> Save Changes
        </button>
        {saved && (
          <div className="flex items-center gap-1.5 text-green-600 text-sm font-semibold animate-fade-in">
            <CheckCircle className="w-4 h-4" /> Saved successfully!
          </div>
        )}
      </div>
    </form>
  )
}

export default PersonalInfo
