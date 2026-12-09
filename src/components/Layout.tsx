import { NavLink, Outlet } from 'react-router-dom'

export default function Layout() {
  const linkClass = ({ isActive }: { isActive: boolean }) =>
    `px-4 py-2 rounded-lg font-medium transition ${
      isActive
        ? 'bg-blue-600 text-white'
        : 'text-slate-700 hover:bg-slate-200'
    }`

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <header className="bg-white shadow-sm">
        <nav className="max-w-4xl mx-auto px-4 py-4 flex items-center justify-between">
          <span className="text-lg font-bold text-blue-600">
            React + TS App
          </span>
          <div className="flex gap-2">
            <NavLink to="/" end className={linkClass}>
              Главная
            </NavLink>
            <NavLink to="/fetch" className={linkClass}>
              Fetch API
            </NavLink>
            <NavLink to="/axios" className={linkClass}>
              Axios
            </NavLink>
          </div>
        </nav>
      </header>

      <main className="max-w-4xl mx-auto px-4 py-8">
        <Outlet />
      </main>
    </div>
  )
}