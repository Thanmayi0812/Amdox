import { Building2, Mail, Phone, Globe, MapPin, Tag, Edit2, Image, CheckCircle } from 'lucide-react'

const InfoRow = ({ icon: Icon, label, value, color = 'text-gray-500' }) => {
  if (!value) return null
  return (
    <div className="flex items-start gap-3">
      <div className="w-8 h-8 rounded-lg bg-gray-50 border border-gray-100 flex items-center justify-center shrink-0">
        <Icon className={`w-4 h-4 ${color}`} />
      </div>
      <div>
        <p className="text-xs font-semibold text-gray-400 uppercase tracking-wide">{label}</p>
        <p className="text-sm font-medium text-gray-800 mt-0.5">{value}</p>
      </div>
    </div>
  )
}

const EmployerDashboard = ({ data, onEdit }) => {
  const completedFields = [data.name, data.industry, data.location, data.description, data.email, data.phone, data.website].filter(Boolean).length
  const completionPct = Math.round(completedFields / 7 * 100)

  return (
    <div className="space-y-6">
      {/* Company Card */}
      <div className="border border-gray-100 rounded-2xl overflow-hidden shadow-sm">
        {/* Banner */}
        {data.banner ? (
          <img src={data.banner.dataUrl} alt="Company banner" className="w-full h-28 object-cover" />
        ) : (
          <div className="h-28 bg-gradient-to-r from-fuchsia-500 via-pink-500 to-rose-400" />
        )}

        <div className="px-6 pb-6 relative">
          {/* Logo + Name */}
          <div className="flex items-end gap-4 -mt-10 mb-5">
            <div className="w-20 h-20 rounded-2xl ring-4 ring-white shadow-lg overflow-hidden shrink-0 bg-white border border-gray-100 flex items-center justify-center">
              {data.logo ? (
                <img src={data.logo.dataUrl} alt="Company logo" className="w-full h-full object-cover" />
              ) : (
                <Building2 className="w-9 h-9 text-fuchsia-300" />
              )}
            </div>
            <div className="pb-1 flex-1 min-w-0">
              <h2 className="text-xl font-extrabold text-gray-900 leading-tight truncate">
                {data.name || <span className="text-gray-300 italic text-base">Company Name</span>}
              </h2>
              <span className="text-xs bg-fuchsia-100 text-fuchsia-600 font-semibold px-2 py-0.5 rounded-full">Employer</span>
            </div>
          </div>

          {/* Description */}
          {data.description && (
            <p className="text-sm text-gray-500 leading-relaxed mb-6 border-l-2 border-fuchsia-200 pl-4">{data.description}</p>
          )}

          {/* Details Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
            <InfoRow icon={Tag}      label="Industry"  value={data.industry}                          color="text-fuchsia-500" />
            <InfoRow icon={MapPin}   label="Location"  value={data.location}                          color="text-rose-400" />
            <InfoRow icon={Mail}     label="Email"     value={data.email}                             color="text-blue-400" />
            <InfoRow icon={Phone}    label="Phone"     value={data.phone}                             color="text-emerald-500" />
            <InfoRow icon={Globe}    label="Website"   value={data.website}                           color="text-indigo-400" />
          </div>

          {/* Branding status */}
          <div className="flex items-center gap-3 flex-wrap">
            <div className={`flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-xl ${data.logo ? 'bg-green-50 text-green-600 border border-green-100' : 'bg-gray-50 text-gray-400 border border-gray-100'}`}>
              <Image className="w-3.5 h-3.5" /> {data.logo ? 'Logo uploaded' : 'No logo yet'}
              {data.logo && <CheckCircle className="w-3.5 h-3.5" />}
            </div>
            <div className={`flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-xl ${data.banner ? 'bg-green-50 text-green-600 border border-green-100' : 'bg-gray-50 text-gray-400 border border-gray-100'}`}>
              <Image className="w-3.5 h-3.5" /> {data.banner ? 'Banner uploaded' : 'No banner yet'}
              {data.banner && <CheckCircle className="w-3.5 h-3.5" />}
            </div>
          </div>
        </div>
      </div>

      {/* Completion Card */}
      <div className="bg-gradient-to-r from-fuchsia-50 to-pink-50 border border-fuchsia-100 rounded-2xl p-5">
        <div className="flex items-center justify-between mb-3">
          <div>
            <p className="text-sm font-bold text-gray-800">Profile Completion</p>
            <p className="text-xs text-gray-400">{completedFields} of 7 fields filled</p>
          </div>
          <span className={`text-2xl font-extrabold ${completionPct === 100 ? 'text-green-500' : 'text-fuchsia-600'}`}>
            {completionPct}%
          </span>
        </div>
        <div className="w-full bg-white rounded-full h-2.5 shadow-inner">
          <div className="bg-gradient-to-r from-fuchsia-500 to-pink-500 h-2.5 rounded-full transition-all duration-700"
            style={{ width: `${completionPct}%` }} />
        </div>
      </div>

      {/* Quick Edit Buttons */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {[
          { label: 'Edit Company Info',    section: 'company',  color: 'fuchsia' },
          { label: 'Edit Contact Details', section: 'contact',  color: 'pink' },
          { label: 'Edit Branding',        section: 'branding', color: 'rose' },
        ].map(({ label, section, color }) => (
          <button key={section} onClick={() => onEdit(section)}
            className={`flex items-center justify-center gap-2 py-3 px-4 rounded-xl border border-${color}-100 bg-${color}-50 text-${color}-700 text-sm font-semibold hover:bg-${color}-100 transition-colors`}>
            <Edit2 className="w-4 h-4" /> {label}
          </button>
        ))}
      </div>
    </div>
  )
}

export default EmployerDashboard
