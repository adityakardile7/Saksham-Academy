import { useState, useEffect } from 'react'
import { fetchCourses, addCourse, deleteCourse } from '../../services/api'

const EXAM_TYPES = ['UPSC', 'MPSC', 'POLICE']

const EMPTY_FORM = {
  title: '', description: '', icon: 'school', examType: 'UPSC',
  featured: false, tags: '',
}

export default function Courses() {
  const [courses, setCourses] = useState([])
  const [loading, setLoading] = useState(true)
  const [showForm, setShowForm] = useState(false)
  const [form, setForm] = useState(EMPTY_FORM)
  const [saving, setSaving] = useState(false)

  const load = async () => {
    setLoading(true)
    try {
      const data = await fetchCourses()
      setCourses(data)
    } catch (e) {
      console.error(e)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => { load() }, [])

  const set = (k) => (e) => {
    const value = e.target.type === 'checkbox' ? e.target.checked : e.target.value
    setForm((f) => ({ ...f, [k]: value }))
  }

  const handleAdd = async (e) => {
    e.preventDefault()
    if (!form.title || !form.description) return
    setSaving(true)
    try {
      const payload = {
        ...form,
        tags: form.tags.split(',').map((t) => t.trim()).filter(Boolean),
      }
      const newCourse = await addCourse(payload)
      setCourses((prev) => [...prev, newCourse])
      setForm(EMPTY_FORM)
      setShowForm(false)
    } catch (e) {
      console.error(e)
    } finally {
      setSaving(false)
    }
  }

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this course?')) return
    try {
      await deleteCourse(id)
      setCourses((prev) => prev.filter((c) => c.id !== id))
    } catch (e) {
      console.error(e)
    }
  }

  return (
    <div className="p-8 max-w-6xl">
      <div className="flex items-end justify-between mb-6 flex-wrap gap-3">
        <div>
          <h1 className="text-2xl font-semibold text-gray-900">Courses</h1>
          <p className="text-sm text-gray-500 mt-1">
            {loading ? 'Loading…' : `${courses.length} courses shown on the public site`}
          </p>
        </div>
        <button
          onClick={() => setShowForm((s) => !s)}
          className="flex items-center gap-2 bg-brand hover:bg-brand-mid text-white px-4 py-2.5 rounded-lg text-sm font-medium transition-colors"
        >
          <i className="ti ti-plus" /> {showForm ? 'Cancel' : 'Add course'}
        </button>
      </div>

      {showForm && (
        <form onSubmit={handleAdd} className="bg-white border border-gray-100 rounded-2xl p-6 mb-6 flex flex-col gap-3">
          <input placeholder="Course title *" value={form.title} onChange={set('title')}
            className="px-3.5 py-2.5 border border-gray-200 rounded-lg text-sm outline-none focus:border-brand" />
          <textarea placeholder="Description *" value={form.description} onChange={set('description')} rows={3}
            className="px-3.5 py-2.5 border border-gray-200 rounded-lg text-sm outline-none focus:border-brand resize-none" />
          <div className="grid md:grid-cols-3 gap-3">
            <input placeholder="Icon name (Tabler, e.g. school)" value={form.icon} onChange={set('icon')}
              className="px-3.5 py-2.5 border border-gray-200 rounded-lg text-sm outline-none focus:border-brand" />
            <select value={form.examType} onChange={set('examType')}
              className="px-3.5 py-2.5 border border-gray-200 rounded-lg text-sm outline-none focus:border-brand text-gray-600">
              {EXAM_TYPES.map((t) => <option key={t} value={t}>{t}</option>)}
            </select>
            <label className="flex items-center gap-2 px-3.5 text-sm text-gray-600">
              <input type="checkbox" checked={form.featured} onChange={set('featured')} />
              Featured (highlighted card)
            </label>
          </div>
          <input placeholder="Tags, comma separated (e.g. GS I-IV, CSAT, Essay)" value={form.tags} onChange={set('tags')}
            className="px-3.5 py-2.5 border border-gray-200 rounded-lg text-sm outline-none focus:border-brand" />
          <button type="submit" disabled={saving}
            className="bg-brand hover:bg-brand-mid text-white py-2.5 rounded-lg text-sm font-medium transition-colors disabled:opacity-60">
            {saving ? 'Saving...' : 'Save course'}
          </button>
        </form>
      )}

      {loading ? (
        <div className="flex justify-center py-16">
          <div className="w-8 h-8 rounded-full border-[3px] border-purple-200 border-t-brand animate-spin" />
        </div>
      ) : (
        <div className="grid md:grid-cols-3 gap-4">
          {courses.map((c) => (
            <div key={c.id} className="bg-white border border-gray-100 rounded-2xl p-5 relative">
              {c.featured && (
                <span className="absolute top-4 right-4 text-[10px] font-medium bg-amber-100 text-amber-700 px-2 py-0.5 rounded-full">
                  Featured
                </span>
              )}
              <h3 className="font-medium text-gray-900 mb-1.5 pr-16">{c.title}</h3>
              <p className="text-xs text-gray-500 leading-relaxed mb-3">{c.description}</p>
              <div className="flex flex-wrap gap-1.5 mb-4">
                {c.tags?.map((tag) => (
                  <span key={tag} className="text-[11px] bg-gray-100 text-gray-500 px-2 py-0.5 rounded-full">{tag}</span>
                ))}
              </div>
              <button
                onClick={() => handleDelete(c.id)}
                className="text-xs text-red-500 hover:text-red-700 flex items-center gap-1"
              >
                <i className="ti ti-trash text-sm" /> Delete
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
