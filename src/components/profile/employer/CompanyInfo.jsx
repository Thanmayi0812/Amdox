import { useState } from 'react'
import { Building2, MapPin, Tag, AlignLeft, Save, CheckCircle } from 'lucide-react'

const INDUSTRIES = [
  'Technology', 'Finance', 'Healthcare', 'Education', 'Retail',
  'Manufacturing', 'Media & Entertainment', 'Real Estate', 'Consulting', 'Other',
]

const CompanyInfo = ({ data, onUpdate }) => {
  const [form, setForm] = useState({
    name: data.name || '',
    industry: data.industry || '',
    location: data.location || '',
    description: data.description || '',
  })
  const [errors, setErrors] = useState({})
  const [saved, setSaved] = useState(false)

  const validate = () => {
    const errs = {}
    if (!form.name.trim()) errs.name = 'Company name is required'
    if (!form.industry) errs.industry = 'Please select an industry'
    if (form.description.length > 800) errs.description = 'Description must be 800 characters or less'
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

  const inputCls = (f) => `w-full px-4 py-3 rounded-xl border text-sm font-medium text-gray-900 placeholder-gray-400 outline-none transition-all duration-200 ${errors[f] ? 'border-red-300 bg-red-50/30 focus:border-red-400 focus:ring-2 focus:ring-red-500/20' : 'border-gray-200 bg-gray-50/50 focus:bg-white focus:border-fuchsia-500 focus:ring-2 focus:ring-fuchsia-500/20 hover:border-gray-300'}`

  return (
    <form onSubmit={handleSave} className="space-y-6">
      <div>
        <h3 className="text-base font-bold text-gray-800 mb-1">Company Information</h3>
        <p className="text-sm text-gray-400">Provide your company's basic information to attract the right candidates.</p>
      </div>

      {/* Company Name */}
      <div className="space-y-1">
        <label className="text-sm font-semibold text-gray-700 flex items-center gap-1.5">
          <Building2 className="w-4 h-4 text-gray-400" /> Company Name <span className="text-red-400">*</span>
        </label>
        <input type="text" name="name" value={form.name} onChange={handleChange}
          className={inputCls('name')} placeholder="Acme Corporation" />
        {errors.name && <p className="text-red-500 text-xs">{errors.name}</p>}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        {/* Industry */}
        <div className="space-y-1">
          <label className="text-sm font-semibold text-gray-700 flex items-center gap-1.5">
            <Tag className="w-4 h-4 text-gray-400" /> Industry <span className="text-red-400">*</span>
          </label>
          <select name="industry" value={form.industry} onChange={handleChange}
            className={`${inputCls('industry')} appearance-none cursor-pointer`}>
            <option value="">Select industry</option>
            {INDUSTRIES.map(i => <option key={i} value={i}>{i}</option>)}
          </select>
          {errors.industry && <p className="text-red-500 text-xs">{errors.industry}</p>}
        </div>

        {/* Location */}
        <div className="space-y-1">
          <label className="text-sm font-semibold text-gray-700 flex items-center gap-1.5">
            <MapPin className="w-4 h-4 text-gray-400" /> Location
          </label>
          <input type="text" name="location" value={form.location} onChange={handleChange}
            className={inputCls('location')} placeholder="New York, NY" />
        </div>
      </div>

      {/* Description */}
      <div className="space-y-1">
        <div className="flex items-center justify-between">
          <label className="text-sm font-semibold text-gray-700 flex items-center gap-1.5">
            <AlignLeft className="w-4 h-4 text-gray-400" /> Company Description
          </label>
          <span className={`text-xs font-medium ${form.description.length > 700 ? 'text-red-500' : 'text-gray-400'}`}>
            {form.description.length}/800
          </span>
        </div>
        <textarea name="description" value={form.description} onChange={handleChange} rows={5}
          className={`${inputCls('description')} resize-none`}
          placeholder="Describe your company, mission, culture, and what makes it a great place to work..." />
        {errors.description && <p className="text-red-500 text-xs">{errors.description}</p>}
      </div>

      <div className="flex items-center gap-4 pt-2">
        <button type="submit"
          className="flex items-center gap-2 bg-fuchsia-600 text-white text-sm font-semibold px-6 py-3 rounded-xl hover:bg-fuchsia-700 shadow-md shadow-fuchsia-200 transition-all duration-200 hover:-translate-y-0.5 active:scale-[0.98]">
          <Save className="w-4 h-4" /> Save Changes
        </button>
        {saved && (
          <div className="flex items-center gap-1.5 text-green-600 text-sm font-semibold animate-fade-in">
            <CheckCircle className="w-4 h-4" /> Saved!
          </div>
        )}
      </div>
    </form>
  )
}

export default CompanyInfo
