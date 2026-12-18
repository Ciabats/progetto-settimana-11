import { Nav, Navbar } from 'react-bootstrap'
import { BsMusicNoteBeamed } from 'react-icons/bs'
import { Link, NavLink } from 'react-router-dom'
import { selectLikedCount } from '../features/liked/likedSlice'
import { useSelector } from 'react-redux'
import SearchForm from './SearchForm'
import ThemeToggle from './ThemeToggle'

// Barra in alto per gli schermi stretti (< 936px): prende il posto della sidebar.

export default function MobileBar() {
  const likedCount = useSelector(selectLikedCount)
  const lastQuery = useSelector((state) => state.search.query)

  const searchLink = lastQuery ? `/search?q=${encodeURIComponent(lastQuery)}` : '/search'
  return (
    <Navbar className="mobile-bar" as="header">
      <div className="mobile-bar__row">
        <Navbar.Brand as={Link} to="/" className="brand brand--small">
          <span className="brand__icon">
            <BsMusicNoteBeamed />
          </span>
          Spotify
        </Navbar.Brand>
        <Nav className="mobile-bar__nav" as="nav" aria-label="Navigazione mobile">
          <Nav.Link as={NavLink} to="/" end>
            Home
          </Nav.Link>
          <Nav.Link as={NavLink} to="/preferiti">
            Preferiti ({likedCount})
          </Nav.Link>
          <Nav.Link as={NavLink} to={searchLink}>
            Risultati di ricerca
          </Nav.Link>
        </Nav>
        <ThemeToggle />
      </div>
      <SearchForm />
    </Navbar>
  )
}
