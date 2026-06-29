import { useState, useEffect } from 'react'
import { fetchAllEnquiries, markEnquiryContacted, deleteEnquiry } from '../../services/api'

function formatDate(iso) {
  if (!iso) return '—'
  const d = new Date(iso)
  return d.toLocaleString('en-IN', {
    day: '2-digit', month: 'short', year: 'numeric',
    hour: '2-digit', minute: '2-digit',
  })
}

export default function Enquiries() {
  const [enquiries, setEnquiries] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(false)
  const [filter, setFilter] = useState('ALL') // ALL | PENDING | CONTACTED

  const load = async () => {
    setLoading(true)
    setError(false)
    try {
      const data = await fetchAllEnquiries()
      setEnquiries(data)
    } catch (e) {
      console.error(e)
      setError(true)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => { load() }, [])

  const handleMarkContacted = async (id) => {
    try {
      await markEnquiryContacted(id)
      setEnquiries((prev) => prev.map((e) => (e.id === id ? { ...e, contacted: true } : e)))
    } catch (e) {
      console.error(e)
    }
  }

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this enquiry? This cannot be undone.')) return
    try {
      await deleteEnquiry(id)
      setEnquiries((prev) => prev.filter((e) => e.id !== id))
    } catch (e) {
      console.error(e)
    }
  }

  const filtered = enquiries.filter((e) => {
    if (filter === 'PENDING') return !e.contacted
    if (filter === 'CONTACTED') return e.contacted
    return true
  })

  const pendingCount = enquiries.filter((e) => !e.contacted).length

  return (
    <div className="p-8 max-w-6xl">
      <div className="flex items-end justify-between mb-6 flex-wrap gap-3">
        <div>
          <h1 className="text-2xl font-semibold text-gray-900">Enquiries</h1>
          <p className="text-sm text-gray-500 mt-1">
            {loading ? 'Loading…' : `${enquiries.length} total · ${pendingCount} pending callback`}
          </p>
        </div>

        <div className="flex gap-2">
          {['ALL', 'PENDING', 'CONTACTED'].map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={
                filter === f
                  ? 'px-4 py-1.5 rounded-full text-xs font-medium bg-brand text-white'
                  : 'px-4 py-1.5 rounded-full text-xs font-medium border border-gray-200 text-gray-600 hover:border-brand hover:text-brand'
              }
            >
              {f === 'ALL' ? 'All' : f === 'PENDING' ? 'Pending' : 'Contacted'}
            </button>
          ))}
        </div>
      </div>

      {loading && (
        <div className="flex justify-center py-16">
          <div className="w-8 h-8 rounded-full border-[3px] border-purple-200 border-t-brand animate-spin" />
        </div>
      )}

      {!loading && error && (
        <div className="bg-red-50 border border-red-200 text-red-700 text-sm rounded-xl px-5 py-4">
          Couldn't load enquiries. Is the backend running?
        </div>
      )}

      {!loading && !error && filtered.length === 0 && (
        <p className="text-sm text-gray-400 text-center py-16">No enquiries to show.</p>
      )}

      {!loading && !error && filtered.length > 0 && (
        <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-gray-50 text-left text-gray-500 text-xs uppercase tracking-wide">
                <th className="px-5 py-3 font-medium">Name</th>
                <th className="px-5 py-3 font-medium">Mobile</th>
                <th className="px-5 py-3 font-medium">Target exam</th>
                <th className="px-5 py-3 font-medium">City</th>
                <th className="px-5 py-3 font-medium">Submitted</th>
                <th className="px-5 py-3 font-medium">Status</th>
                <th className="px-5 py-3 font-medium text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((e) => (
                <tr key={e.id} className="border-t border-gray-100">
                  <td className="px-5 py-3.5 font-medium text-gray-900">{e.fullName}</td>
                  <td className="px-5 py-3.5">
                    <a href={`tel:${e.mobile}`} className="text-brand hover:underline">{e.mobile}</a>
                  </td>
                  <td className="px-5 py-3.5 text-gray-600">{e.targetExam}</td>
                  <td className="px-5 py-3.5 text-gray-600">{e.city || '—'}</td>
                  <td className="px-5 py-3.5 text-gray-400 text-xs">{formatDate(e.createdAt)}</td>
                  <td className="px-5 py-3.5">
                    {e.contacted ? (
                      <span className="inline-flex items-center gap-1 text-xs font-medium text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-full">
                        <i className="ti ti-circle-check text-sm" /> Contacted
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 text-xs font-medium text-amber-700 bg-amber-50 px-2.5 py-1 rounded-full">
                        <i className="ti ti-clock text-sm" /> Pending
                      </span>
                    )}
                  </td>
                  <td className="px-5 py-3.5 text-right">
                    <div className="flex items-center justify-end gap-2">
                      {!e.contacted && (
                        <button
                          onClick={() => handleMarkContacted(e.id)}
                          className="text-xs text-brand hover:text-brand-mid font-medium"
                        >
                          Mark contacted
                        </button>
                      )}
                      <button
                        onClick={() => handleDelete(e.id)}
                        className="text-gray-400 hover:text-red-600 transition-colors"
                        aria-label="Delete enquiry"
                      >
                        <i className="ti ti-trash text-base" />
                      </button>
                    </div>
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
