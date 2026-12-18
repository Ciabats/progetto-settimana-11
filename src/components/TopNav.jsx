const VOCI = [
  "Trending",
  "Podcast",
  "Moods and Genres",
  "New Releases",
  "Discover",
];

// Barra in alto 
export default function TopNav() {
  return (
    <nav className="top-nav" aria-label="Sezioni di Spotify">
      {VOCI.map((voce) => (
      
        <button key={voce} type="button" className="top-nav__item">
          {voce}
        </button>
      ))}
    </nav>
  );
}
