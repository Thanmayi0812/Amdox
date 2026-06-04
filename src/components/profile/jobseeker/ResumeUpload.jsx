import { useState, useRef } from 'react'
import { Upload, FileText, X, CheckCircle, AlertCircle, File } from 'lucide-react'

const ACCEPTED = ['application/pdf', 'application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document']
const ACCEPTED_EXT = ['.pdf', '.doc', '.docx']

const ResumeUpload = ({ data, onUpdate }) => {
  const [dragOver, setDragOver] = useState(false)
  const [uploading, setUploading] = useState(false)
  const [progress, setProgress] = useState(0)
  const [error, setError] = useState('')
  const [uploadedFile, setUploadedFile] = useState(data.resume || null)
  const fileRef = useRef(null)

  const processFile = (file) => {
    setError('')
    if (!ACCEPTED.includes(file.type)) {
      setError('Only PDF and Word documents (.pdf, .doc, .docx) are accepted.')
      return
    }
    if (file.size > 5 * 1024 * 1024) {
      setError('File size must be 5 MB or less.')
      return
    }
    setUploading(true)
    setProgress(0)
    // Simulate upload progress
    const interval = setInterval(() => {
      setProgress(p => {
        if (p >= 100) {
          clearInterval(interval)
          setUploading(false)
          const f = { name: file.name, size: file.size, type: file.type }
          setUploadedFile(f)
          onUpdate({ resume: f })
          return 100
        }
        return p + 20
      })
    }, 250)
  }

  const handleDrop = (e) => {
    e.preventDefault()
    setDragOver(false)
    const file = e.dataTransfer.files[0]
    if (file) processFile(file)
  }

  const handleFileInput = (e) => {
    const file = e.target.files[0]
    if (file) processFile(file)
  }

  const removeFile = () => {
    setUploadedFile(null)
    setProgress(0)
    onUpdate({ resume: null })
    if (fileRef.current) fileRef.current.value = ''
  }

  const formatSize = (bytes) => {
    if (bytes < 1024) return bytes + ' B'
    if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + ' KB'
    return (bytes / (1024 * 1024)).toFixed(1) + ' MB'
  }

  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-base font-bold text-gray-800 mb-1">Resume Upload</h3>
        <p className="text-sm text-gray-400">Upload your resume in PDF or Word format. Max file size: 5 MB.</p>
      </div>

      {/* Drop Zone */}
      {!uploadedFile && (
        <div
          onDragOver={(e) => { e.preventDefault(); setDragOver(true) }}
          onDragLeave={() => setDragOver(false)}
          onDrop={handleDrop}
          onClick={() => fileRef.current?.click()}
          className={`border-2 border-dashed rounded-2xl p-10 flex flex-col items-center justify-center gap-4 cursor-pointer transition-all duration-200
            ${dragOver ? 'border-indigo-500 bg-indigo-50 scale-[1.01]' : 'border-gray-200 bg-gray-50/50 hover:border-indigo-300 hover:bg-indigo-50/30'}`}
        >
          <div className={`w-16 h-16 rounded-2xl flex items-center justify-center transition-all duration-200 ${dragOver ? 'bg-indigo-100' : 'bg-gray-100'}`}>
            <Upload className={`w-7 h-7 ${dragOver ? 'text-indigo-500' : 'text-gray-400'}`} />
          </div>
          <div className="text-center">
            <p className="text-sm font-semibold text-gray-700">
              {dragOver ? 'Drop your file here' : 'Drag & drop your resume, or'}{' '}
              {!dragOver && <span className="text-indigo-600">browse files</span>}
            </p>
            <p className="text-xs text-gray-400 mt-1">Supports: {ACCEPTED_EXT.join(', ')} · Max 5 MB</p>
          </div>
          <input ref={fileRef} type="file" className="hidden" accept={ACCEPTED_EXT.join(',')} onChange={handleFileInput} />
        </div>
      )}

      {/* Upload Progress */}
      {uploading && (
        <div className="bg-indigo-50 border border-indigo-100 rounded-2xl p-5 space-y-3">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-indigo-100 flex items-center justify-center">
              <File className="w-5 h-5 text-indigo-600" />
            </div>
            <div className="flex-1">
              <p className="text-sm font-semibold text-gray-800">Uploading...</p>
              <p className="text-xs text-gray-400">{progress}% complete</p>
            </div>
          </div>
          <div className="w-full bg-indigo-100 rounded-full h-2">
            <div className="bg-indigo-500 h-2 rounded-full transition-all duration-300" style={{ width: `${progress}%` }} />
          </div>
        </div>
      )}

      {/* Uploaded File Preview */}
      {uploadedFile && !uploading && (
        <div className="flex items-center gap-4 bg-green-50 border border-green-100 rounded-2xl p-5">
          <div className="w-12 h-12 rounded-xl bg-green-100 flex items-center justify-center shrink-0">
            <FileText className="w-6 h-6 text-green-600" />
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-bold text-gray-800 truncate">{uploadedFile.name}</p>
            <div className="flex items-center gap-2 mt-0.5">
              <CheckCircle className="w-3.5 h-3.5 text-green-500" />
              <span className="text-xs text-green-600 font-semibold">Uploaded successfully</span>
              <span className="text-xs text-gray-400">· {formatSize(uploadedFile.size)}</span>
            </div>
          </div>
          <button onClick={removeFile}
            className="w-8 h-8 flex items-center justify-center rounded-xl bg-red-100 text-red-500 hover:bg-red-200 transition-colors shrink-0">
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* Error */}
      {error && (
        <div className="flex items-center gap-2 bg-red-50 border border-red-200 text-red-600 text-sm font-medium px-4 py-3 rounded-xl">
          <AlertCircle className="w-4 h-4 shrink-0" />
          {error}
        </div>
      )}

      {/* Tips */}
      <div className="bg-gray-50 rounded-2xl p-5">
        <p className="text-xs font-bold text-gray-600 uppercase tracking-wide mb-3">Resume Tips</p>
        <ul className="space-y-2">
          {[
            'Keep your resume to 1–2 pages for best results',
            'Use a clean, ATS-friendly format',
            'Include measurable achievements when possible',
          ].map(tip => (
            <li key={tip} className="flex items-start gap-2 text-sm text-gray-500">
              <span className="w-1.5 h-1.5 rounded-full bg-indigo-400 mt-1.5 shrink-0" />
              {tip}
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}

export default ResumeUpload
