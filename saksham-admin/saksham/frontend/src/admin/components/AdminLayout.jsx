import { NavLink, Outlet, useNavigate } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'

const NAV = [
  { to: '/admin/enquiries', label: 'Enquiries', icon: 'ti-inbox' },
  { to: '/admin/students',  label: 'Hall of Fame', icon: 'ti-trophy' },
  { to: '/admin/courses',   label: 'Courses', icon: 'ti-school' },
]

export default function AdminLayout() {
  const { username, logout } = useAuth()
  const navigate = useNavigate()

  const handleLogout = () => {
    logout()
    navigate('/admin/login')
  }

  return (
    <div className="min-h-screen bg-gray-50 flex">
      <aside className="w-60 bg-brand-dark flex flex-col flex-shrink-0">
        <div className="flex items-center gap-3 px-5 py-5 border-b border-white/10">
          <img src="/assets/logo.jpeg" alt="Saksham" className="w-9 h-9 rounded-full object-cover" />
          <div>
            <p className="text-white text-sm font-medium">Saksham Admin</p>
            <p className="text-purple-200/50 text-xs">Control panel</p>
          </div>
        </div>

        <nav className="flex-1 py-4">
          {NAV.map(({ to, label, icon }) => (
            <NavLink
              key={to}
              to={to}
              className={({ isActive }) =>
                `flex items-center gap-3 px-5 py-3 text-sm transition-colors ${
                  isActive
                    ? 'bg-white/10 text-white border-r-2 border-amber-400'
                    : 'text-purple-200/60 hover:bg-white/5 hover:text-white'
                }`
              }
            >
              <i className={`ti ${icon} text-base`} />
              {label}
            </NavLink>
          ))}
        </nav>

        <div className="p-4 border-t border-white/10">
          <p className="text-xs text-purple-200/40 mb-2 px-1">Signed in as {username}</p>
          <button
            onClick={handleLogout}
            className="w-full flex items-center justify-center gap-2 text-sm text-white bg-white/5 hover:bg-white/10 border border-white/10 rounded-lg py-2.5 transition-colors"
          >
            <i className="ti ti-logout text-base" /> Log out
          </button>
        </div>
      </aside>

      <main className="flex-1 overflow-y-auto">
        <Outlet />
      </main>
    </div>
  )
}
