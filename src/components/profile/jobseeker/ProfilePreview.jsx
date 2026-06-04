import { Mail, Phone, MapPin, FileText, Briefcase, GraduationCap, Zap, Edit2, User } from 'lucide-react'

const ProfilePreview = ({ data, onEdit }) => {
  const initials = data.name?.split(' ').map(w => w[0]).join('').toUpperCase().slice(0, 2) || 'JS'

  return (
    <div className="space-y-6">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h3 className="text-base font-bold text-gray-800 mb-1">Profile Preview</h3>
          <p className="text-sm text-gray-400">This is how your profile appears to employers.</p>
        </div>
        <button onClick={onEdit}
          className="flex items-center gap-2 text-sm font-semibold text-indigo-600 bg-indigo-50 hover:bg-indigo-100 border border-indigo-100 px-4 py-2 rounded-xl transition-colors shrink-0">
          <Edit2 className="w-4 h-4" /> Edit Profile
        </button>
      </div>

      {/* Profile Card */}
      <div className="border border-gray-100 rounded-2xl overflow-hidden shadow-sm">
        {/* Banner */}
        <div className="h-24 bg-gradient-to-r from-indigo-500 via-violet-500 to-fuchsia-500" />

        {/* Avatar + Name */}
        <div className="px-6 pb-6 relative">
          <div className="flex items-end gap-4 -mt-10 mb-4">
            <div className="w-20 h-20 rounded-2xl bg-white ring-4 ring-white shadow-lg bg-gradient-to-br from-indigo-500 to-violet-600 flex items-center justify-center text-white text-2xl font-extrabold shrink-0">
              {initials}
            </div>
            <div className="pb-1">
              <h2 className="text-xl font-extrabold text-gray-900 leading-tight">{data.name || <span className="text-gray-300 italic text-base">No name set</span>}</h2>
              <span className="text-xs bg-indigo-100 text-indigo-600 font-semibold px-2 py-0.5 rounded-full">Job Seeker</span>
            </div>
          </div>

          {/* Contact details */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 mb-5">
            {data.email && (
              <div className="flex items-center gap-2 text-sm text-gray-600">
                <Mail className="w-4 h-4 text-indigo-400 shrink-0" /> {data.email}
              </div>
            )}
            {data.phone && (
              <div className="flex items-center gap-2 text-sm text-gray-600">
                <Phone className="w-4 h-4 text-indigo-400 shrink-0" /> {data.phone}
              </div>
            )}
            {data.location && (
              <div className="flex items-center gap-2 text-sm text-gray-600">
                <MapPin className="w-4 h-4 text-indigo-400 shrink-0" /> {data.location}
              </div>
            )}
            {data.resume && (
              <div className="flex items-center gap-2 text-sm text-gray-600">
                <FileText className="w-4 h-4 text-green-500 shrink-0" />
                <span className="text-green-600 font-semibold truncate">{data.resume.name}</span>
              </div>
            )}
          </div>

          {/* Summary */}
          {data.summary && (
            <div className="mb-5">
              <div className="flex items-center gap-2 mb-2">
                <User className="w-4 h-4 text-gray-400" />
                <span className="text-xs font-bold text-gray-500 uppercase tracking-wider">About</span>
              </div>
              <p className="text-sm text-gray-600 leading-relaxed">{data.summary}</p>
            </div>
          )}

          {/* Skills */}
          {data.skills?.length > 0 && (
            <div className="mb-5">
              <div className="flex items-center gap-2 mb-3">
                <Zap className="w-4 h-4 text-indigo-400" />
                <span className="text-xs font-bold text-gray-500 uppercase tracking-wider">Skills</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {data.skills.map(skill => (
                  <span key={skill} className="text-xs font-semibold bg-indigo-50 text-indigo-700 border border-indigo-100 px-3 py-1.5 rounded-xl">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Experience */}
          {data.experience?.length > 0 && (
            <div className="mb-5">
              <div className="flex items-center gap-2 mb-3">
                <Briefcase className="w-4 h-4 text-violet-400" />
                <span className="text-xs font-bold text-gray-500 uppercase tracking-wider">Experience</span>
              </div>
              <div className="space-y-3">
                {data.experience.map(exp => (
                  <div key={exp.id} className="pl-4 border-l-2 border-violet-200">
                    <p className="text-sm font-bold text-gray-800">{exp.title}</p>
                    <p className="text-xs text-gray-400">{exp.company}{exp.duration && ` · ${exp.duration}`}</p>
                    {exp.description && <p className="text-xs text-gray-500 mt-1">{exp.description}</p>}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Education */}
          {data.education?.length > 0 && (
            <div>
              <div className="flex items-center gap-2 mb-3">
                <GraduationCap className="w-4 h-4 text-emerald-400" />
                <span className="text-xs font-bold text-gray-500 uppercase tracking-wider">Education</span>
              </div>
              <div className="space-y-3">
                {data.education.map(edu => (
                  <div key={edu.id} className="pl-4 border-l-2 border-emerald-200">
                    <p className="text-sm font-bold text-gray-800">{edu.degree}</p>
                    <p className="text-xs text-gray-400">{edu.institution}{edu.year && ` · ${edu.year}`}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Empty state */}
          {!data.name && !data.summary && data.skills?.length === 0 && data.experience?.length === 0 && (
            <div className="text-center py-8">
              <div className="w-16 h-16 rounded-2xl bg-gray-100 flex items-center justify-center mx-auto mb-3">
                <User className="w-8 h-8 text-gray-300" />
              </div>
              <p className="text-sm text-gray-400 font-medium">Your profile is empty.</p>
              <p className="text-xs text-gray-300">Fill in your details to get started.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default ProfilePreview
