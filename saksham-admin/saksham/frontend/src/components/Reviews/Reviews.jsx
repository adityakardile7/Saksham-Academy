const REVIEWS = [
  {
    name: 'Mahesh Lute',
    rating: 5,
    time: 'a month ago',
    avatar: 'https://i.pravatar.cc/100?img=12',
    text: "I joined Saksham IAS Academy a few months ago, and I've had the privilege of learning under guidance that is clear and structured but also very inspiring. The faculty has a deep understanding of the syllabus and explains even complex topics in a way that's easy to grasp.",
  },
  {
    name: 'Sairaj Lole',
    rating: 5,
    time: 'a month ago',
    avatar: 'https://i.pravatar.cc/100?img=33',
    text: 'Saksham stands out as a reliable and well-structured coaching institute for aspiring civil servants. Their curriculum is thoughtfully designed to bridge the gap between academic knowledge and exam expectations, with a strong focus on practical problem-solving.',
  },
  {
    name: 'Jayashree Shinde',
    rating: 5,
    time: 'a month ago',
    avatar: 'https://i.pravatar.cc/100?img=45',
    text: "I've recently joined the MPSC batch at Saksham. The classes are amazing and very well-structured. The faculty explained the concepts clearly, starting from the basics to advanced topics, making it easy to follow. This has greatly improved my confidence.",
  },
  {
    name: 'Pratik Wagh',
    rating: 5,
    time: '2 months ago',
    avatar: 'https://i.pravatar.cc/100?img=51',
    text: 'The 24/7 library access is a game changer. I could study at any hour without worrying about timings. Mock tests are regular and genuinely helped me identify my weak areas before the actual exam.',
  },
  {
    name: 'Komal Bhosale',
    rating: 5,
    time: '2 months ago',
    avatar: 'https://i.pravatar.cc/100?img=47',
    text: 'Best institute in Ahilyanagar for Police Bharti preparation. The faculty pays individual attention and the doubt-clearing sessions are very helpful. Highly recommend to anyone serious about cracking the exam.',
  },
]

export default function Reviews() {
  return (
    <section id="reviews" className="bg-brand-dark py-16 px-7">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="grid md:grid-cols-2 gap-8 items-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-white leading-tight">
            Rated{' '}
            <span className="inline-flex text-amber-400 align-middle gap-0.5">
              {Array.from({ length: 5 }).map((_, i) => (
                <i key={i} className="ti ti-star-filled" />
              ))}
            </span>{' '}
            by our happy learners on Google,<br />
            <span className="text-amber-300">See what they're saying!</span>
          </h2>

          {/* Rating summary card */}
          <div className="bg-brand/40 border border-purple-400/30 rounded-2xl p-7 text-center">
            <p className="text-4xl font-bold text-amber-400 mb-2">5.0</p>
            <div className="flex justify-center gap-1 text-amber-400 mb-3">
              {Array.from({ length: 5 }).map((_, i) => (
                <i key={i} className="ti ti-star-filled text-xl" />
              ))}
            </div>
            <p className="text-white/70 text-sm mb-5">150+ Reviews</p>
            <a
              href="https://www.google.com/maps"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block bg-amber-500 hover:bg-amber-600 text-brand-dark transition-colors rounded-full px-6 py-2 text-sm font-semibold"
            >
              Write a Review
            </a>
          </div>
        </div>

        {/* Review cards */}
        <div className="grid md:grid-cols-3 gap-5">
          {REVIEWS.slice(0, 5).map((r) => (
            <div
              key={r.name}
              className="bg-white/[0.06] border border-white/10 rounded-2xl p-5"
            >
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center gap-3">
                  <img
                    src={r.avatar}
                    alt={r.name}
                    className="w-11 h-11 rounded-full object-cover border-2 border-white/10"
                  />
                  <div>
                    <p className="text-white text-sm font-semibold">{r.name.toUpperCase()}</p>
                    <p className="text-purple-200/50 text-xs">{r.time}</p>
                  </div>
                </div>
                <div className="flex items-center gap-1 text-amber-400 text-sm flex-shrink-0">
                  <i className="ti ti-star-filled" /> {r.rating}
                </div>
              </div>
              <p className="text-purple-100/70 text-sm leading-relaxed">{r.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
