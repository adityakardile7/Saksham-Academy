export default function Hero() {
  const scrollTo = (id) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })

  return (
    <section id="home" className="relative bg-brand-light overflow-hidden">
      {/* Decorative blobs */}
      <div className="absolute right-[-60px] top-[-40px] w-80 h-80 rounded-full bg-brand/10 pointer-events-none" />
      <div className="absolute right-20 bottom-[-60px] w-48 h-48 rounded-full bg-accent/10 pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-7 py-16 md:py-20">
        {/* Pill badge */}
        <div className="inline-flex items-center gap-2 bg-brand-light border border-purple-200 text-brand text-xs font-medium px-4 py-1.5 rounded-full mb-5">
          <i className="ti ti-award text-sm" />
          Ahilyanagar's trusted civil services institute
        </div>

        {/* Headline */}
        <h1 className="text-4xl md:text-5xl font-medium text-brand-dark leading-tight mb-5 tracking-tight max-w-2xl">
          Shape your future<br />
          in <span className="text-brand-mid">public service.</span><br />
          <span className="text-accent-dark">Saksham</span> shows the way.
        </h1>

        <p className="text-base text-gray-500 leading-relaxed max-w-xl mb-8">
          Expert coaching for UPSC, MPSC &amp; Police Bharti — with a 24/7 premium library,
          ergonomic study spaces, and real selection results across Maharashtra.
        </p>

        {/* CTAs */}
        <div className="flex flex-wrap gap-3 mb-10">
          <button
            onClick={() => scrollTo('courses')}
            className="flex items-center gap-2 bg-brand hover:bg-brand-mid text-white px-6 py-3 rounded-lg text-sm font-medium transition-colors"
          >
            <i className="ti ti-school" /> Explore Courses
          </button>
          <button
            onClick={() => scrollTo('results')}
            className="flex items-center gap-2 bg-accent hover:bg-yellow-500 text-white px-6 py-3 rounded-lg text-sm font-medium transition-colors"
          >
            <i className="ti ti-trophy" /> Our Selections
          </button>
        </div>

        {/* Stats */}
        <div className="flex flex-wrap gap-8 pt-7 border-t border-purple-100">
          {[
            { num: '150+', lbl: 'Students selected' },
            { num: '24/7', lbl: 'Library open' },
            { num: '3',    lbl: 'Exam streams' },
            { num: '5★',   lbl: 'Rated by aspirants' },
          ].map(({ num, lbl }) => (
            <div key={lbl}>
              <p className="text-2xl font-medium text-brand">{num}</p>
              <p className="text-xs text-gray-400 mt-0.5">{lbl}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Announcement strip */}
      <div className="bg-accent-light border-t border-yellow-200 px-7 py-2.5 flex items-center gap-3">
        <span className="bg-accent text-white text-xs font-medium px-3 py-0.5 rounded flex-shrink-0 tracking-wide">
          NOTICE
        </span>
        <p className="text-xs text-accent-dark font-medium">
          New UPSC Prelims batch starting soon &nbsp;·&nbsp; MPSC Rajyaseva batch now open
          &nbsp;·&nbsp; Library always open — walk in anytime
        </p>
      </div>
    </section>
  )
}
