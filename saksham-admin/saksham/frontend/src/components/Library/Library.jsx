const FEATURES = [
  { icon: 'ti-clock-24',   title: '24 / 7 open access', desc: 'No closing time, ever.' },
  { icon: 'ti-wifi',       title: 'High-speed Wi-Fi',   desc: 'Fast internet at every desk.' },
  { icon: 'ti-plug',       title: 'Charging slots',     desc: 'Personal charging at each seat.' },
  { icon: 'ti-mood-quiet', title: 'Quiet zone',         desc: 'Strictly distraction-free.' },
]

export default function Library() {
  return (
    <section id="library" className="py-14 bg-brand-light">
      <div className="max-w-7xl mx-auto px-7">
        <p className="flex items-center gap-2 text-xs font-medium text-brand uppercase tracking-widest mb-2">
          <span className="w-4 h-0.5 bg-accent inline-block" /> Premium Library
        </p>
        <h2 className="text-2xl font-medium text-brand-dark mb-2">A space that never closes</h2>
        <p className="text-sm text-gray-500 leading-relaxed max-w-lg mb-10">
          Every facility an aspirant needs — open around the clock, seven days a week.
        </p>

        <div className="rounded-2xl overflow-hidden border border-purple-100 grid md:grid-cols-2">
          {/* Left */}
          <div className="bg-brand p-9 flex flex-col justify-between">
            <div>
              <h3 className="text-xl font-medium text-white mb-3">Study on your schedule.</h3>
              <p className="text-sm text-white/60 leading-relaxed mb-8">
                Midnight, early morning, or any hour — Saksham's library is always ready.
                Walk in without any prior booking.
              </p>
            </div>
            <div className="inline-flex items-center gap-2 bg-white/10 border border-white/20 text-white px-4 py-2.5 rounded-lg text-sm w-fit">
              <span className="w-2 h-2 rounded-full bg-green-300" />
              Open right now — 24 / 7
            </div>
          </div>

          {/* Right grid */}
          <div className="grid grid-cols-2 bg-white">
            {FEATURES.map((f, i) => (
              <div
                key={f.title}
                className={`p-5 border-l border-b border-gray-100
                  ${i >= 2 ? 'border-b-0' : ''}`}
              >
                <i className={`ti ${f.icon} text-2xl text-brand mb-2 block`} />
                <p className="text-sm font-medium text-brand-dark mb-1">{f.title}</p>
                <p className="text-xs text-gray-400 leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
