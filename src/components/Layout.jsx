import { Outlet } from 'react-router-dom'
import MobileBar from './MobileBar'
import Player from './Player'
import Sidebar from './Sidebar'
import ThemeToggle from './ThemeToggle'


export default function Layout() {
  return (
    <div className="app-shell">
      <Sidebar />
      <div className="app-main">
        <MobileBar />
        <ThemeToggle className="theme-toggle--floating" />
        <main className="app-content" id="contenuto">
          <Outlet />
        </main>
        <Player />
      </div>
    </div>
  )
}
