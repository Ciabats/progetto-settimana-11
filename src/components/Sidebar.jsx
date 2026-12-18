import { Badge } from 'react-bootstrap'
import { BsHeartFill, BsHouseDoorFill, BsMusicNoteBeamed } from 'react-icons/bs'
import { Link, NavLink } from 'react-router-dom'
import { selectLikedCount } from '../features/liked/likedSlice'
import { useSelector } from 'react-redux'
import SearchForm from './SearchForm'

// Sidebar fissa a sinistra (sparisce sotto i 936px).
export default function Sidebar() {
  // Il badge si aggiorna a ogni cuore
  const likedCount = useSelector(selectLikedCount)

  const linkClass = ({ isActive }) => `side-link${isActive ? ' active' : ''}`
  return (
    <aside className="sidebar">
      <Link to="/" className="brand">
        <span className="brand__icon">
          <BsMusicNoteBeamed />
        </span>
        Spotify
      </Link>

      <nav className="side-nav" aria-label="Navigazione principale">
        {}
        <NavLink to="/" end className={linkClass}>
          <BsHouseDoorFill /> Home
        </NavLink>
        <NavLink to="/preferiti" className={linkClass}>
          <BsHeartFill /> Preferiti
          <Badge pill className="ms-auto badge-likes" aria-label={`${likedCount} preferiti`}>
            {likedCount}
          </Badge>
        </NavLink>
      </nav>

      <SearchForm />
    </aside>
  )
}
