import { useEffect, useState } from 'react'
import { fetchCourses } from '../../services/api'

const ICON_COLOR = {
  false: 'bg-brand-light text-brand',
  true:  'bg-white/10 text-yellow-300',
}

export default function Courses() {
  const [courses, setCourses] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchCourses()
      .then(setCourses)
      .finally(() => setLoading(false))
  }, [])

  if (loading) return (
    <section id="courses" className="py-14 bg-gray-50">
      <div className="flex justify-center py-16">
        <div className="w-8 h-8 rounded-full border-2 border-brand border-t-transparent animate-spin" />
      </div>
    </section>
  )

  return (
    <section id="courses" className="py-14 bg-gray-50">
      <div className="max-w-7xl mx-auto px-7">
        <p className="flex items-center gap-2 text-xs font-medium text-brand uppercase tracking-widest mb-2">
          <span className="w-4 h-0.5 bg-accent inline-block" /> Courses
        </p>
        <h2 className="text-2xl font-medium text-brand-dark mb-2">Structured exam preparation</h2>
        <p className="text-sm text-gray-400 leading-relaxed max-w-lg mb-10">
          Dedicated batches, regular evaluations, and updated materials for every major public service exam.
        </p>

        <div className="grid md:grid-cols-3 gap-0 border border-gray-100 rounded-2xl overflow-hidden">
          {courses.map((course, idx) => (
            <div
              key={course.id}
              className={`p-7 ${idx < courses.length - 1 ? 'border-r border-gray-100' : ''}
                ${course.featured ? 'bg-brand text-white' : 'bg-white'}`}
            >
              {course.featured && (
                <span className="inline-block mb-3 text-xs px-3 py-0.5 rounded-full bg-yellow-400/20 text-yellow-300 font-medium">
                  Most Popular
                </span>
              )}

              {/* Icon */}
              <div className={`w-11 h-11 rounded-xl flex items-center justify-center text-xl mb-4
                ${course.featured ? ICON_COLOR.true : ICON_COLOR.false}`}>
                <i className={`ti ti-${course.icon}`} />
              </div>

              <h3 className={`text-base font-medium mb-2 ${course.featured ? 'text-white' : 'text-brand-dark'}`}>
                {course.title}
              </h3>
              <p className={`text-sm leading-relaxed mb-4 ${course.featured ? 'text-white/55' : 'text-gray-400'}`}>
                {course.description}
              </p>

              {/* Tags */}
              <div className="flex flex-wrap gap-1.5 mb-5">
                {course.tags.map(tag => (
                  <span
                    key={tag}
                    className={`text-xs px-2.5 py-0.5 rounded-full
                      ${course.featured ? 'bg-white/10 text-white/55' : 'bg-gray-100 text-gray-500'}`}
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <button
                onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                className={`flex items-center gap-1.5 text-sm transition-colors
                  ${course.featured ? 'text-yellow-300 hover:text-yellow-200' : 'text-brand hover:text-brand-mid'}`}
              >
                Know more <i className="ti ti-arrow-right" />
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
