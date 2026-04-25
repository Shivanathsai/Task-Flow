import { Outlet, NavLink, useNavigate } from 'react-router-dom'

export default function Layout() {
  const navigate = useNavigate()
  const name = localStorage.getItem('name') || 'User'
  const email = localStorage.getItem('email') || ''

  const logout = () => {
    localStorage.clear()
    navigate('/login')
  }

  return (
    <div className="layout">
      <aside className="sidebar">
        <div className="sidebar-logo">⚡ TaskFlow</div>
        <nav className="sidebar-nav">
          <NavLink to="/dashboard" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
            📊 Dashboard
          </NavLink>
          <NavLink to="/board" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
            🗂 Kanban Board
          </NavLink>
        </nav>
        <div className="sidebar-user">
          <strong>{name}</strong>
          {email}
          <button className="btn-logout" onClick={logout}>Sign out</button>
        </div>
      </aside>
      <main className="main">
        <Outlet />
      </main>
    </div>
  )
}
