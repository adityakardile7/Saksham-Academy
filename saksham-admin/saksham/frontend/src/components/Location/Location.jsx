import { useState, useEffect, useRef } from 'react'

// Replace these with Saksham's real campus/student photos when available
const SLIDES = [
  'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=900&q=80',
  'https://images.unsplash.com/photo-1571260899304-425eee4c7efc?w=900&q=80',
  'https://images.unsplash.com/photo-1517486808906-6ca8b3f04846?w=900&q=80',
  'https://images.unsplash.com/photo-1524178232363-1fb2b075b655?w=900&q=80',
  'https://images.unsplash.com/photo-1577896851231-70ef18881754?w=900&q=80',
]

const MAP_EMBED_URL =
  'https://www.google.com/maps?q=Saksham+IAS+Academy+Balikashram+Road+Ahilyanagar&output=embed'

const MAP_DIRECTIONS_URL =
  'https://www.google.com/maps/dir/?api=1&destination=Saksham+IAS+Academy+Balikashram+Road+Ahilyanagar+Maharashtra+414001'

export default function Location() {
  const [active, setActive] = useState(0)
  const timerRef = useRef(null)

  useEffect(() => {
    timerRef.current = setInterval(() => {
      setActive((prev) => (prev + 1) % SLIDES.length)
    }, 3000)
    return () => clearInterval(timerRef.current)
  }, [])

  const goTo = (index) => {
    setActive(index)
    clearInterval(timerRef.current)
    timerRef.current = setInterval(() => {
      setActive((prev) => (prev + 1) % SLIDES.length)
    }, 3000)
  }

  return (
    <section id="location" className="bg-brand-dark py-16 px-7">
      <div className="max-w-7xl mx-auto bg-white/[0.06] border border-white/10 rounded-3xl p-6 md:p-9">
        <div className="grid md:grid-cols-2 gap-9 items-start">

          {/* Left — auto-scrolling image carousel */}
          <div>
            {/*
              Fixed pixel height (not aspect-ratio) on a `relative` parent is
              what keeps this stable on every screen size — aspect-ratio boxes
              can collapse to near-zero height inside a CSS grid column
              until the browser finishes laying out the sibling column.
            */}
            <div className="relative w-full h-[220px] sm:h-[280px] md:h-[320px] rounded-2xl overflow-hidden bg-black/40">
              {SLIDES.map((src, i) => (
                <img
                  key={src}
                  src={src}
                  alt={`Saksham IAS Academy campus ${i + 1}`}
                  className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-700 ${
                    i === active ? 'opacity-100' : 'opacity-0'
                  }`}
                />
              ))}
            </div>
            {/* Dot indicators */}
            <div className="flex justify-center gap-2 mt-4">
              {SLIDES.map((_, i) => (
                <button
                  key={i}
                  onClick={() => goTo(i)}
                  aria-label={`Go to slide ${i + 1}`}
                  className={`w-2.5 h-2.5 rounded-full transition-colors ${
                    i === active ? 'bg-amber-400' : 'bg-white/20'
                  }`}
                />
              ))}
            </div>
          </div>

          {/* Right — address + map + directions */}
          <div>
            <h3 className="text-white font-semibold text-xl text-center md:text-left mb-1">
              Address
            </h3>
            <div className="w-10 h-0.5 bg-amber-400 mx-auto md:mx-0 mb-4" />
            <p className="text-purple-100/70 text-sm text-center md:text-left leading-relaxed mb-6">
              Saksham IAS Academy &amp; Library, Near Snehalay, Lendkar Mala,
              Balikashram Road, Behind Kamal Ayurveda Hospital, Ahilyanagar – 414001, Maharashtra
            </p>

            {/* Embedded Google Map */}
            <div className="rounded-2xl overflow-hidden border border-white/10 mb-6 h-[220px] sm:h-[240px]">
              <iframe
                title="Saksham IAS Academy location on Google Maps"
                src={MAP_EMBED_URL}
                width="100%"
                height="100%"
                style={{ border: 0, display: 'block' }}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>

            <a
              href={MAP_DIRECTIONS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 bg-amber-500 hover:bg-amber-600 text-brand-dark rounded-xl py-3.5 text-sm font-semibold transition-colors"
            >
              Get Direction On Google Map
              <i className="ti ti-map-pin-filled" />
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
