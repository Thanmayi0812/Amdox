import { useState } from 'react'
import { Plus, X, Briefcase, GraduationCap, Zap, Save, CheckCircle } from 'lucide-react'

const SkillsExperience = ({ data, onUpdate }) => {
  const [skills, setSkills]         = useState(data.skills || [])
  const [experience, setExperience] = useState(data.experience || [])
  const [education, setEducation]   = useState(data.education || [])
  const [skillInput, setSkillInput] = useState('')
  const [saved, setSaved]           = useState(false)
  const [expForm, setExpForm] = useState({ title: '', company: '', duration: '', description: '' })
  const [eduForm, setEduForm] = useState({ degree: '', institution: '', year: '' })

  const addSkill = () => {
    const s = skillInput.trim()
    if (s && !skills.includes(s)) {
      const updated = [...skills, s]
      setSkills(updated)
    }
    setSkillInput('')
  }

  const removeSkill = (s) => setSkills(skills.filter(sk => sk !== s))

  const addExperience = () => {
    if (!expForm.title || !expForm.company) return
    setExperience([...experience, { ...expForm, id: Date.now() }])
    setExpForm({ title: '', company: '', duration: '', description: '' })
  }

  const removeExperience = (id) => setExperience(experience.filter(e => e.id !== id))

  const addEducation = () => {
    if (!eduForm.degree || !eduForm.institution) return
    setEducation([...education, { ...eduForm, id: Date.now() }])
    setEduForm({ degree: '', institution: '', year: '' })
  }

  const removeEducation = (id) => setEducation(education.filter(e => e.id !== id))

  const handleSave = () => {
    onUpdate({ skills, experience, education })
    setSaved(true)
    setTimeout(() => setSaved(false), 3000)
  }

  const inputCls = "w-full px-4 py-2.5 rounded-xl border border-gray-200 bg-gray-50/50 text-sm font-medium text-gray-900 placeholder-gray-400 outline-none focus:bg-white focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 hover:border-gray-300 transition-all duration-200"

  return (
    <div className="space-y-8">

      {/* Skills */}
      <section>
        <div className="flex items-center gap-2 mb-4">
          <div className="w-8 h-8 rounded-xl bg-indigo-100 flex items-center justify-center">
            <Zap className="w-4 h-4 text-indigo-600" />
          </div>
          <h3 className="text-base font-bold text-gray-800">Skills</h3>
        </div>

        {/* Tag input */}
        <div className="flex gap-2 mb-3">
          <input
            value={skillInput}
            onChange={e => setSkillInput(e.target.value)}
            onKeyDown={e => { if (e.key === 'Enter') { e.preventDefault(); addSkill() } }}
            className={inputCls}
            placeholder="Type a skill and press Enter or Add"
          />
          <button type="button" onClick={addSkill}
            className="shrink-0 flex items-center gap-1.5 bg-indigo-600 text-white text-sm font-semibold px-4 py-2.5 rounded-xl hover:bg-indigo-700 transition-colors shadow-sm">
            <Plus className="w-4 h-4" /> Add
          </button>
        </div>

        {/* Chips */}
        <div className="flex flex-wrap gap-2 min-h-[2rem]">
          {skills.length === 0 && (
            <p className="text-sm text-gray-400 italic">No skills added yet.</p>
          )}
          {skills.map(skill => (
            <span key={skill}
              className="inline-flex items-center gap-1.5 bg-indigo-50 text-indigo-700 border border-indigo-100 text-sm font-semibold px-3 py-1.5 rounded-xl group transition-all hover:bg-indigo-100">
              {skill}
              <button onClick={() => removeSkill(skill)} className="text-indigo-400 hover:text-indigo-700 transition-colors">
                <X className="w-3.5 h-3.5" />
              </button>
            </span>
          ))}
        </div>
      </section>

      {/* Work Experience */}
      <section>
        <div className="flex items-center gap-2 mb-4">
          <div className="w-8 h-8 rounded-xl bg-violet-100 flex items-center justify-center">
            <Briefcase className="w-4 h-4 text-violet-600" />
          </div>
          <h3 className="text-base font-bold text-gray-800">Work Experience</h3>
        </div>

        <div className="bg-gray-50 rounded-2xl p-4 space-y-3 mb-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <input value={expForm.title} onChange={e => setExpForm({ ...expForm, title: e.target.value })}
              className={inputCls} placeholder="Job Title *" />
            <input value={expForm.company} onChange={e => setExpForm({ ...expForm, company: e.target.value })}
              className={inputCls} placeholder="Company Name *" />
          </div>
          <input value={expForm.duration} onChange={e => setExpForm({ ...expForm, duration: e.target.value })}
            className={inputCls} placeholder="Duration (e.g. Jan 2022 – Present)" />
          <textarea value={expForm.description} onChange={e => setExpForm({ ...expForm, description: e.target.value })}
            className={`${inputCls} resize-none`} rows={3} placeholder="Brief description of your role and achievements..." />
          <button type="button" onClick={addExperience} disabled={!expForm.title || !expForm.company}
            className="flex items-center gap-2 bg-violet-600 text-white text-sm font-semibold px-4 py-2.5 rounded-xl hover:bg-violet-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed shadow-sm">
            <Plus className="w-4 h-4" /> Add Experience
          </button>
        </div>

        <div className="space-y-3">
          {experience.map(exp => (
            <div key={exp.id} className="flex items-start gap-3 bg-white border border-gray-100 rounded-2xl p-4 group hover:shadow-sm transition-shadow">
              <div className="w-10 h-10 rounded-xl bg-violet-100 flex items-center justify-center shrink-0">
                <Briefcase className="w-5 h-5 text-violet-500" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-bold text-gray-800">{exp.title}</p>
                <p className="text-sm text-gray-500">{exp.company} {exp.duration && `· ${exp.duration}`}</p>
                {exp.description && <p className="text-sm text-gray-400 mt-1 leading-relaxed">{exp.description}</p>}
              </div>
              <button onClick={() => removeExperience(exp.id)}
                className="opacity-0 group-hover:opacity-100 w-7 h-7 flex items-center justify-center rounded-lg bg-red-100 text-red-500 hover:bg-red-200 transition-all shrink-0">
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* Education */}
      <section>
        <div className="flex items-center gap-2 mb-4">
          <div className="w-8 h-8 rounded-xl bg-emerald-100 flex items-center justify-center">
            <GraduationCap className="w-4 h-4 text-emerald-600" />
          </div>
          <h3 className="text-base font-bold text-gray-800">Education</h3>
        </div>

        <div className="bg-gray-50 rounded-2xl p-4 space-y-3 mb-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <input value={eduForm.degree} onChange={e => setEduForm({ ...eduForm, degree: e.target.value })}
              className={inputCls} placeholder="Degree / Qualification *" />
            <input value={eduForm.institution} onChange={e => setEduForm({ ...eduForm, institution: e.target.value })}
              className={inputCls} placeholder="Institution Name *" />
          </div>
          <input value={eduForm.year} onChange={e => setEduForm({ ...eduForm, year: e.target.value })}
            className={inputCls} placeholder="Year of Graduation (e.g. 2023)" />
          <button type="button" onClick={addEducation} disabled={!eduForm.degree || !eduForm.institution}
            className="flex items-center gap-2 bg-emerald-600 text-white text-sm font-semibold px-4 py-2.5 rounded-xl hover:bg-emerald-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed shadow-sm">
            <Plus className="w-4 h-4" /> Add Education
          </button>
        </div>

        <div className="space-y-3">
          {education.map(edu => (
            <div key={edu.id} className="flex items-center gap-3 bg-white border border-gray-100 rounded-2xl p-4 group hover:shadow-sm transition-shadow">
              <div className="w-10 h-10 rounded-xl bg-emerald-100 flex items-center justify-center shrink-0">
                <GraduationCap className="w-5 h-5 text-emerald-500" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-bold text-gray-800">{edu.degree}</p>
                <p className="text-sm text-gray-500">{edu.institution} {edu.year && `· ${edu.year}`}</p>
              </div>
              <button onClick={() => removeEducation(edu.id)}
                className="opacity-0 group-hover:opacity-100 w-7 h-7 flex items-center justify-center rounded-lg bg-red-100 text-red-500 hover:bg-red-200 transition-all shrink-0">
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* Save */}
      <div className="flex items-center gap-4 pt-2 border-t border-gray-100">
        <button onClick={handleSave}
          className="flex items-center gap-2 bg-indigo-600 text-white text-sm font-semibold px-6 py-3 rounded-xl hover:bg-indigo-700 shadow-md shadow-indigo-200 transition-all duration-200 hover:-translate-y-0.5 active:scale-[0.98]">
          <Save className="w-4 h-4" /> Save All
        </button>
        {saved && (
          <div className="flex items-center gap-1.5 text-green-600 text-sm font-semibold animate-fade-in">
            <CheckCircle className="w-4 h-4" /> Saved!
          </div>
        )}
      </div>
    </div>
  )
}

export default SkillsExperience
