import { useState, useEffect } from 'react'
import { fetchStudents, addStudent, deleteStudent } from '../../services/api'

const EXAM_TYPES = ['UPSC', 'MPSC', 'POLICE']
const TOP_BORDERS = [
  { value: '', label: 'None' },
  { value: 'gold-top', label: 'Gold (1st)' },
  { value: 'silver-top', label: 'Silver (2nd)' },
  { value: 'bronze-top', label: 'Bronze (3rd)' },
]
const AVATAR_COLORS = ['av-p', 'av-a', 'av-b', 'av-g']

const EMPTY_FORM = {
  name: '', initials: '', rank: '', exam: '', year: '',
  examType: 'UPSC', topBorder: '', avatarColor: 'av-p',
}

export default function Students() {
  const [students, setStudents] = useState([])
  const [loading, setLoading] = useState(true)
  const [showForm, setShowForm] = useState(false)
  const [form, setForm] = useState(EMPTY_FORM)
  const [saving, setSaving] = useState(false)

  const load = async () => {
    setLoading(true)
    try {
      const data = await fetchStudents('ALL')
      setStudents(data)
    } catch (e) {
      console.error(e)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => { load() }, [])

  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }))

  const handleAdd = async (e) => {
    e.preventDefault()
    if (!form.name || !form.initials || !form.rank || !form.exam || !form.year) return
    setSaving(true)
    try {
      const newStudent = await addStudent(form)
      setStudents((prev) => [newStudent, ...prev])
      setForm(EMPTY_FORM)
      setShowForm(false)
    } catch (e) {
      console.error(e)
    } finally {
      setSaving(false)
    }
  }

  const handleDelete = async (id) => {
    if (!window.confirm('Remove this student from the Hall of Fame?')) return
    try {
      await deleteStudent(id)
      setStudents((prev) => prev.filter((s) => s.id !== id))
    } catch (e) {
      console.error(e)
    }
  }

  return (
    <div className="p-8 max-w-6xl">
      <div className="flex items-end justify-between mb-6 flex-wrap gap-3">
        <div>
          <h1 className="text-2xl font-semibold text-gray-900">Hall of fame</h1>
          <p className="text-sm text-gray-500 mt-1">
            {loading ? 'Loading…' : `${students.length} students shown on the public site`}
          </p>
        </div>
        <button
          onClick={() => setShowForm((s) => !s)}
          className="flex items-center gap-2 bg-brand hover:bg-brand-mid text-white px-4 py-2.5 rounded-lg text-sm font-medium transition-colors"
        >
          <i className="ti ti-plus" /> {showForm ? 'Cancel' : 'Add student'}
        </button>
      </div>

      {showForm && (
        <form onSubmit={handleAdd} className="bg-white border border-gray-100 rounded-2xl p-6 mb-6 grid md:grid-cols-3 gap-3">
          <input placeholder="Full name *" value={form.name} onChange={set('name')}
            className="px-3.5 py-2.5 border border-gray-200 rounded-lg text-sm outline-none focus:border-brand" />
          <input placeholder="Initials (e.g. AK) *" value={form.initials} onChange={set('initials')} maxLength={3}
            className="px-3.5 py-2.5 border border-gray-200 rounded-lg text-sm outline-none focus:border-brand" />
          <input placeholder="Rank (e.g. AIR 342) *" value={form.rank} onChange={set('rank')}
            className="px-3.5 py-2.5 border border-gray-200 rounded-lg text-sm outline-none focus:border-brand" />
          <input placeholder="Exam (e.g. UPSC IAS) *" value={form.exam} onChange={set('exam')}
            className="px-3.5 py-2.5 border border-gray-200 rounded-lg text-sm outline-none focus:border-brand" />
          <input placeholder="Year (e.g. 2024) *" value={form.year} onChange={set('year')}
            className="px-3.5 py-2.5 border border-gray-200 rounded-lg text-sm outline-none focus:border-brand" />
          <select value={form.examType} onChange={set('examType')}
            className="px-3.5 py-2.5 border border-gray-200 rounded-lg text-sm outline-none focus:border-brand text-gray-600">
            {EXAM_TYPES.map((t) => <option key={t} value={t}>{t}</option>)}
          </select>
          <select value={form.topBorder} onChange={set('topBorder')}
            className="px-3.5 py-2.5 border border-gray-200 rounded-lg text-sm outline-none focus:border-brand text-gray-600">
            {TOP_BORDERS.map((t) => <option key={t.value} value={t.value}>{t.label}</option>)}
          </select>
          <select value={form.avatarColor} onChange={set('avatarColor')}
            className="px-3.5 py-2.5 border border-gray-200 rounded-lg text-sm outline-none focus:border-brand text-gray-600">
            {AVATAR_COLORS.map((c) => <option key={c} value={c}>{c}</option>)}
          </select>
          <button type="submit" disabled={saving}
            className="md:col-span-3 bg-brand hover:bg-brand-mid text-white py-2.5 rounded-lg text-sm font-medium transition-colors disabled:opacity-60">
            {saving ? 'Saving...' : 'Save student'}
          </button>
        </form>
      )}

      {loading ? (
        <div className="flex justify-center py-16">
          <div className="w-8 h-8 rounded-full border-[3px] border-purple-200 border-t-brand animate-spin" />
        </div>
      ) : (
        <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-gray-50 text-left text-gray-500 text-xs uppercase tracking-wide">
                <th className="px-5 py-3 font-medium">Name</th>
                <th className="px-5 py-3 font-medium">Rank</th>
                <th className="px-5 py-3 font-medium">Exam</th>
                <th className="px-5 py-3 font-medium">Type</th>
                <th className="px-5 py-3 font-medium">Year</th>
                <th className="px-5 py-3 font-medium text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {students.map((s) => (
                <tr key={s.id} className="border-t border-gray-100">
                  <td className="px-5 py-3.5 font-medium text-gray-900">{s.name}</td>
                  <td className="px-5 py-3.5 text-gray-600">{s.rank}</td>
                  <td className="px-5 py-3.5 text-gray-600">{s.exam}</td>
                  <td className="px-5 py-3.5 text-gray-500 text-xs">{s.examType}</td>
                  <td className="px-5 py-3.5 text-gray-500 text-xs">{s.year}</td>
                  <td className="px-5 py-3.5 text-right">
                    <button onClick={() => handleDelete(s.id)} className="text-gray-400 hover:text-red-600 transition-colors" aria-label="Delete student">
                      <i className="ti ti-trash text-base" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}
