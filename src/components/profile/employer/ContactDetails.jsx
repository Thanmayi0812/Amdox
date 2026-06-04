import { useState } from 'react'
import { Mail, Phone, Globe, Save, CheckCircle } from 'lucide-react'

const ContactDetails = ({ data, onUpdate }) => {
  const [form, setForm] = useState({
    email:   data.email   || '',
    phone:   data.phone   || '',
    website: data.website || '',
  })
  const [errors, setErrors] = useState({})
  const [saved, setSaved]   = useState(false)

  const validate = () => {
    const errs = {}
    if (!form.email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) errs.email = 'Enter a valid email address'
    if (form.phone && !/^\+?[\d\s\-().]{7,15}$/.test(form.phone)) errs.phone = 'Enter a valid phone number'
    if (form.website && !/^https?:\/\//i.test(form.website)) errs.website = 'Website URL must start with http:// or https://'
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
  const iconCls = "absolute left-3.5 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 group-focus-within:text-fuchsia-500 transition-colors"
  const inputCls = (f) => `w-full pl-11 pr-4 py-3 rounded-xl border text-sm font-medium text-gray-900 placeholder-gray-400 outline-none transition-all duration-200 ${errors[f] ? 'border-red-300 bg-red-50/30 focus:border-red-400 focus:ring-2 focus:ring-red-500/20' : 'border-gray-200 bg-gray-50/50 focus:bg-white focus:border-fuchsia-500 focus:ring-2 focus:ring-fuchsia-500/20 hover:border-gray-300'}`

  return (
    <form onSubmit={handleSave} className="space-y-6">
      <div>
        <h3 className="text-base font-bold text-gray-800 mb-1">Contact Details</h3>
        <p className="text-sm text-gray-400">Provide your official contact information for candidates to reach you.</p>
      </div>

      {/* Official Email */}
      <div className="space-y-1">
        <label className="text-sm font-semibold text-gray-700">Official Email <span className="text-red-400">*</span></label>
        <div className={inputWrap}>
          <Mail className={iconCls} />
          <input type="email" name="email" value={form.email} onChange={handleChange}
            className={inputCls('email')} placeholder="hr@company.com" />
        </div>
        {errors.email && <p className="text-red-500 text-xs">{errors.email}</p>}
      </div>

      {/* Phone */}
      <div className="space-y-1">
        <label className="text-sm font-semibold text-gray-700">Phone Number</label>
        <div className={inputWrap}>
          <Phone className={iconCls} />
          <input type="tel" name="phone" value={form.phone} onChange={handleChange}
            className={inputCls('phone')} placeholder="+1 (800) 000-0000" />
        </div>
        {errors.phone && <p className="text-red-500 text-xs">{errors.phone}</p>}
      </div>

      {/* Website */}
      <div className="space-y-1">
        <label className="text-sm font-semibold text-gray-700">Company Website</label>
        <div className={inputWrap}>
          <Globe className={iconCls} />
          <input type="url" name="website" value={form.website} onChange={handleChange}
            className={inputCls('website')} placeholder="https://www.company.com" />
        </div>
        {errors.website && <p className="text-red-500 text-xs">{errors.website}</p>}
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

export default ContactDetails
