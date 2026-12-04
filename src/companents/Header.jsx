import { NavLink } from 'react-router-dom'
import './header.css'

export default function Header() {
  return (
    <header className="nav">
      <NavLink
        to="/"
        end
        className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}
      >
        Task Manager
      </NavLink>
      <NavLink
        to="/about"
        className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}
      >
        About
      </NavLink>
    </header>
  )
}