// IMPORTANT: every class below is written as a full literal string.
// Tailwind's JIT scanner only picks up classes it can see verbatim in source —
// it cannot resolve `${variable}` interpolations, so dynamic lookups like
// `border-t-${color}` get silently purged from the production CSS, which is
// why cards can render with no visible border/background at all.

function getBorderClass(topBorder) {
  switch (topBorder) {
    case 'gold-top':   return 'border-t-4 border-t-amber-400'
    case 'silver-top': return 'border-t-4 border-t-slate-400'
    case 'bronze-top': return 'border-t-4 border-t-amber-700'
    default:           return 'border-t-4 border-t-transparent'
  }
}

function getAvatarClass(avatarColor) {
  switch (avatarColor) {
    case 'av-p': return 'bg-purple-50 text-purple-700'
    case 'av-a': return 'bg-amber-50 text-amber-700'
    case 'av-b': return 'bg-blue-50 text-blue-700'
    case 'av-g': return 'bg-emerald-50 text-emerald-700'
    default:     return 'bg-purple-50 text-purple-700'
  }
}

function getBadgeClass(examType) {
  switch (examType) {
    case 'UPSC':   return 'bg-amber-50 text-amber-700 ring-1 ring-amber-200'
    case 'MPSC':   return 'bg-purple-50 text-purple-700 ring-1 ring-purple-200'
    case 'POLICE': return 'bg-blue-50 text-blue-700 ring-1 ring-blue-200'
    default:       return 'bg-gray-50 text-gray-600 ring-1 ring-gray-200'
  }
}

const RANK_ICON = { 'gold-top': '🥇', 'silver-top': '🥈', 'bronze-top': '🥉' }

export default function StudentCard({ student }) {
  const { name, initials, rank, exam, year, examType, topBorder, avatarColor } = student

  return (
    <div
      className={`relative w-48 flex-shrink-0 bg-white rounded-2xl border border-gray-200 ${getBorderClass(topBorder)} p-5 text-center shadow-[0_1px_3px_rgba(0,0,0,0.06)] hover:shadow-[0_8px_24px_rgba(107,33,168,0.12)] hover:-translate-y-1 transition-all duration-200`}
    >
      {RANK_ICON[topBorder] && (
        <span className="absolute -top-2.5 -right-2.5 text-lg drop-shadow-sm">
          {RANK_ICON[topBorder]}
        </span>
      )}

      <div className={`w-16 h-16 rounded-full mx-auto mb-3 flex items-center justify-center text-lg font-semibold ${getAvatarClass(avatarColor)}`}>
        {initials}
      </div>

      <p className="text-sm font-semibold text-gray-900 mb-1.5 truncate">{name}</p>

      <span className={`inline-block text-xs px-2.5 py-1 rounded-full font-medium mb-2 ${getBadgeClass(examType)}`}>
        {rank}
      </span>

      <p className="text-xs text-gray-500 leading-tight">{exam}</p>
      <p className="text-[11px] text-gray-400 mt-1 font-medium">Batch of {year}</p>
    </div>
  )
}
