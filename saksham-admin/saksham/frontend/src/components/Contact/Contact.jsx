import { useState } from 'react'
import { submitEnquiry } from '../../services/api'

const EXAMS = [
  'UPSC Civil Services',
  'MPSC Rajyaseva',
  'MPSC PSI / STI / ASO',
  'Police Bharti',
  'Not decided yet',
]

const INFO = [
  { icon: 'ti-map-pin',  label: 'Address', value: 'Near Snehalay, Lendkar Mala, Balikashram Road, Ahilyanagar – 414001' },
  { icon: 'ti-phone',    label: 'Phone',   value: '+91 70405 54422' },
  { icon: 'ti-clock',    label: 'Library', value: 'Open 24 hours, 7 days a week' },
  { icon: 'ti-building', label: 'Landmark',value: 'Behind Kamal Ayurveda Hospital, Near Sudke Mala' },
]

export default function Contact() {
  const [form, setForm] = useState({ fullName: '', mobile: '', targetExam: '', city: '' })
  const [status, setStatus] = useState(null) // 'loading' | 'success' | 'error'
  const [errorMsg, setErrorMsg] = useState('')

  const set = (k) => (e) => setForm(f => ({ ...f, [k]: e.target.value }))

  const handleSubmit = async () => {
    if (!form.fullName || !form.mobile || !form.targetExam) {
      setStatus('error')
      setErrorMsg('Please fill in all required fields.')
      return
    }
    setStatus('loading')
    try {
      await submitEnquiry(form)
      setStatus('success')
      setForm({ fullName: '', mobile: '', targetExam: '', city: '' })
    } catch (e) {
      setStatus('error')
      setErrorMsg(e?.response?.data?.message || 'Something went wrong. Please try again.')
    }
  }

  return (
    <section id="contact" className="bg-brand-dark py-14">
      <div className="max-w-7xl mx-auto px-7">
        <p className="flex items-center gap-2 text-xs font-medium text-purple-300 uppercase tracking-widest mb-8">
          <span className="w-4 h-0.5 bg-accent inline-block" /> Contact & Enroll
        </p>

        <div className="grid md:grid-cols-2 gap-10 items-start">
          {/* Left — contact info */}
          <div>
            <h2 className="text-xl font-medium text-white mb-2">Visit us or get in touch</h2>
            <p className="text-sm text-white/50 leading-relaxed mb-8">
              Our library never closes — drop in any time. Or fill the form and we'll call you back within 24 hours.
            </p>

            <div className="flex flex-col gap-5">
              {INFO.map(({ icon, label, value }) => (
                <div key={label} className="flex items-start gap-3">
                  <i className={`ti ${icon} text-lg text-yellow-300 mt-0.5 flex-shrink-0`} />
                  <div>
                    <p className="text-xs text-white/35 uppercase tracking-wide mb-0.5">{label}</p>
                    <p className="text-sm text-white font-medium">{value}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right — form */}
          <div className="bg-white rounded-2xl p-7">
            <h3 className="text-base font-medium text-brand-dark mb-1">Request a callback</h3>
            <p className="text-xs text-gray-400 mb-5">We'll match you with the right batch.</p>

            <div className="flex flex-col gap-3">
              <input
                type="text"
                placeholder="Full name *"
                value={form.fullName}
                onChange={set('fullName')}
                className="w-full px-4 py-2.5 border border-gray-200 rounded-lg text-sm outline-none focus:border-brand transition-colors"
              />
              <input
                type="tel"
                placeholder="Mobile number *"
                value={form.mobile}
                onChange={set('mobile')}
                className="w-full px-4 py-2.5 border border-gray-200 rounded-lg text-sm outline-none focus:border-brand transition-colors"
              />
              <select
                value={form.targetExam}
                onChange={set('targetExam')}
                className="w-full px-4 py-2.5 border border-gray-200 rounded-lg text-sm outline-none focus:border-brand transition-colors text-gray-600"
              >
                <option value="">Target exam *</option>
                {EXAMS.map(e => <option key={e} value={e}>{e}</option>)}
              </select>
              <input
                type="text"
                placeholder="Your city / district"
                value={form.city}
                onChange={set('city')}
                className="w-full px-4 py-2.5 border border-gray-200 rounded-lg text-sm outline-none focus:border-brand transition-colors"
              />

              {status === 'success' && (
                <div className="bg-green-50 border border-green-200 text-green-700 text-sm px-4 py-2.5 rounded-lg flex items-center gap-2">
                  <i className="ti ti-circle-check" /> Enquiry submitted! We'll call you back soon.
                </div>
              )}
              {status === 'error' && (
                <div className="bg-red-50 border border-red-200 text-red-600 text-sm px-4 py-2.5 rounded-lg flex items-center gap-2">
                  <i className="ti ti-alert-circle" /> {errorMsg}
                </div>
              )}

              <button
                onClick={handleSubmit}
                disabled={status === 'loading'}
                className="w-full bg-brand hover:bg-brand-mid text-white py-3 rounded-lg text-sm font-medium transition-colors disabled:opacity-60 mt-1"
              >
                {status === 'loading' ? 'Submitting...' : 'Submit Enquiry →'}
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
