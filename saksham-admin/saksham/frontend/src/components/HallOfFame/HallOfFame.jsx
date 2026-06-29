import { useState, useEffect, useRef } from 'react'
import { fetchStudents } from '../../services/api'
import StudentCard from './StudentCard'

const FILTERS = [
  { key: 'ALL',    label: 'All' },
  { key: 'UPSC',   label: 'UPSC' },
  { key: 'MPSC',   label: 'MPSC' },
  { key: 'POLICE', label: 'Police' },
]

export default function HallOfFame() {
  const [students, setStudents] = useState([])
  const [active, setActive]     = useState('ALL')
  const [loading, setLoading]   = useState(true)
  const [error, setError]       = useState(false)
  const trackRef = useRef(null)

  const load = async (exam) => {
    setLoading(true)
    setError(false)
    try {
      const data = await fetchStudents(exam)
      setStudents(Array.isArray(data) ? data : [])
    } catch (e) {
      console.error('Failed to load students:', e)
      setError(true)
      setStudents([])
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => { load('ALL') }, [])

  const handleFilter = (key) => {
    if (key === active) return
    setActive(key)
    load(key)
  }

  // Scroll speed scales with card count so it never feels too fast or too slow
  const duration = Math.max(18, students.length * 2.6)

  return (
    <section id="results" className="py-16 bg-white">
      {/* Header */}
      <div className="max-w-7xl mx-auto px-7 flex flex-wrap items-end justify-between gap-4 mb-9">
        <div>
          <p className="flex items-center gap-2 text-xs font-semibold text-purple-700 uppercase tracking-widest mb-2">
            <span className="w-4 h-0.5 bg-amber-500 inline-block" />
            Hall of Fame
          </p>
          <h2 className="text-2xl md:text-3xl font-semibold text-gray-900">
            Students who got selected
          </h2>
          <p className="text-sm text-gray-500 mt-1.5">
            {loading ? 'Loading results…' : `${students.length} aspirant${students.length === 1 ? '' : 's'} shown`}
          </p>
        </div>

        {/* Filter pills */}
        <div className="flex gap-2 flex-wrap">
          {FILTERS.map(({ key, label }) => (
            <button
              key={key}
              onClick={() => handleFilter(key)}
              className={
                active === key
                  ? 'px-4 py-1.5 rounded-full text-xs font-medium bg-purple-700 text-white border border-purple-700 transition-colors'
                  : 'px-4 py-1.5 rounded-full text-xs font-medium border border-gray-200 text-gray-600 hover:border-purple-700 hover:text-purple-700 transition-colors'
              }
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      {/* Content states */}
      {loading && (
        <div className="flex justify-center py-16">
          <div className="w-9 h-9 rounded-full border-[3px] border-purple-200 border-t-purple-700 animate-spin" />
        </div>
      )}

      {!loading && error && (
        <div className="max-w-7xl mx-auto px-7">
          <div className="bg-red-50 border border-red-200 text-red-700 text-sm rounded-xl px-5 py-4 flex items-center gap-2">
            <i className="ti ti-alert-circle text-base" />
            Couldn't load student results. Make sure the backend is running at
            <code className="bg-red-100 px-1.5 py-0.5 rounded text-xs ml-1">localhost:8080</code>.
          </div>
        </div>
      )}

      {!loading && !error && students.length === 0 && (
        <div className="max-w-7xl mx-auto px-7">
          <p className="text-sm text-gray-400 text-center py-10">No students found for this filter.</p>
        </div>
      )}

      {!loading && !error && students.length > 0 && (
        <div className="relative overflow-hidden">
          {/* Fade masks on edges */}
          <div className="absolute left-0 top-0 bottom-0 w-20 bg-gradient-to-r from-white to-transparent z-10 pointer-events-none" />
          <div className="absolute right-0 top-0 bottom-0 w-20 bg-gradient-to-l from-white to-transparent z-10 pointer-events-none" />

          {/* Scrolling track — duplicated once for a seamless infinite loop */}
          <div
            ref={trackRef}
            className="flex gap-5 w-max pause-on-hover py-2 px-5"
            style={{ animation: `scrollLeft ${duration}s linear infinite` }}
          >
            {[...students, ...students].map((s, i) => (
              <StudentCard key={`${s.id ?? s.name}-${i}`} student={s} />
            ))}
          </div>
        </div>
      )}

      {!loading && !error && students.length > 0 && (
        <p className="text-center text-xs text-gray-400 mt-5">Hover over a card to pause scrolling</p>
      )}
    </section>
  )
}
