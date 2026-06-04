import { useState, useRef } from 'react'
import { Image, Upload, X, CheckCircle, AlertCircle } from 'lucide-react'

const ACCEPTED_IMG = ['image/jpeg', 'image/png', 'image/webp', 'image/svg+xml']

const UploadZone = ({ label, hint, aspectLabel, value, onChange, onRemove, accentColor }) => {
  const [drag, setDrag] = useState(false)
  const [error, setError] = useState('')
  const ref = useRef(null)

  const process = (file) => {
    setError('')
    if (!ACCEPTED_IMG.includes(file.type)) {
      setError('Only JPG, PNG, WebP, or SVG images are accepted.')
      return
    }
    if (file.size > 5 * 1024 * 1024) {
      setError('Image must be 5 MB or less.')
      return
    }
    const reader = new FileReader()
    reader.onload = (e) => onChange({ name: file.name, size: file.size, dataUrl: e.target.result })
    reader.readAsDataURL(file)
  }

  return (
    <div className="space-y-2">
      <label className="text-sm font-semibold text-gray-700">{label}</label>
      <p className="text-xs text-gray-400">{hint}</p>

      {value ? (
        <div className="relative rounded-2xl overflow-hidden border border-gray-100 shadow-sm group">
          <img src={value.dataUrl} alt={label} className="w-full object-cover" style={{ maxHeight: aspectLabel === 'Square' ? '160px' : '120px', objectPosition: 'center' }} />
          <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-3">
            <button onClick={() => ref.current?.click()}
              className="flex items-center gap-1.5 bg-white text-gray-800 text-xs font-bold px-3 py-2 rounded-xl shadow-lg hover:bg-gray-50 transition-colors">
              <Upload className="w-3.5 h-3.5" /> Replace
            </button>
            <button onClick={onRemove}
              className="flex items-center gap-1.5 bg-red-500 text-white text-xs font-bold px-3 py-2 rounded-xl shadow-lg hover:bg-red-600 transition-colors">
              <X className="w-3.5 h-3.5" /> Remove
            </button>
          </div>
          <div className="absolute top-2 right-2 flex items-center gap-1 bg-green-500 text-white text-xs font-bold px-2 py-1 rounded-lg shadow-sm">
            <CheckCircle className="w-3 h-3" /> Uploaded
          </div>
        </div>
      ) : (
        <div
          onDragOver={(e) => { e.preventDefault(); setDrag(true) }}
          onDragLeave={() => setDrag(false)}
          onDrop={(e) => { e.preventDefault(); setDrag(false); const f = e.dataTransfer.files[0]; if (f) process(f) }}
          onClick={() => ref.current?.click()}
          className={`border-2 border-dashed rounded-2xl p-8 flex flex-col items-center justify-center gap-3 cursor-pointer transition-all duration-200
            ${drag ? `border-${accentColor}-500 bg-${accentColor}-50` : 'border-gray-200 bg-gray-50/50 hover:border-fuchsia-300 hover:bg-fuchsia-50/30'}`}
        >
          <div className="w-12 h-12 rounded-xl bg-gray-100 flex items-center justify-center">
            <Image className="w-6 h-6 text-gray-400" />
          </div>
          <div className="text-center">
            <p className="text-sm font-semibold text-gray-700">
              Drag & drop or <span className="text-fuchsia-600">browse</span>
            </p>
            <p className="text-xs text-gray-400 mt-0.5">JPG, PNG, WebP, SVG · Max 5 MB · {aspectLabel}</p>
          </div>
        </div>
      )}

      <input ref={ref} type="file" className="hidden" accept="image/*"
        onChange={(e) => { const f = e.target.files[0]; if (f) process(f) }} />

      {error && (
        <div className="flex items-center gap-2 bg-red-50 border border-red-200 text-red-600 text-xs font-medium px-3 py-2 rounded-xl">
          <AlertCircle className="w-4 h-4 shrink-0" /> {error}
        </div>
      )}
    </div>
  )
}

const CompanyBranding = ({ data, onUpdate }) => {
  return (
    <div className="space-y-8">
      <div>
        <h3 className="text-base font-bold text-gray-800 mb-1">Company Branding</h3>
        <p className="text-sm text-gray-400">Upload your company logo and cover banner to make your profile stand out.</p>
      </div>

      {/* Logo */}
      <UploadZone
        label="Company Logo"
        hint="Recommended: square image (400×400 px) for best display."
        aspectLabel="Square"
        value={data.logo}
        accentColor="fuchsia"
        onChange={(f) => onUpdate({ logo: f })}
        onRemove={() => onUpdate({ logo: null })}
      />

      {/* Banner */}
      <UploadZone
        label="Company Banner"
        hint="Recommended: wide banner image (1200×300 px). This appears at the top of your profile."
        aspectLabel="Wide (4:1)"
        value={data.banner}
        accentColor="fuchsia"
        onChange={(f) => onUpdate({ banner: f })}
        onRemove={() => onUpdate({ banner: null })}
      />

      {/* Branding tips */}
      <div className="bg-fuchsia-50 border border-fuchsia-100 rounded-2xl p-5">
        <p className="text-xs font-bold text-fuchsia-700 uppercase tracking-wide mb-3">Branding Tips</p>
        <ul className="space-y-2">
          {[
            'Use a transparent PNG logo for a professional look',
            'Keep your brand colors consistent across logo and banner',
            'Avoid text-heavy banners — visuals communicate faster',
          ].map(tip => (
            <li key={tip} className="flex items-start gap-2 text-sm text-fuchsia-600">
              <span className="w-1.5 h-1.5 rounded-full bg-fuchsia-400 mt-1.5 shrink-0" />
              {tip}
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}

export default CompanyBranding
