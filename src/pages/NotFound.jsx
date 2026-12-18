import { Link } from "react-router-dom";

// Pagina 404
export default function NotFound() {
  return (
    <div className="page not-found">
      <p className="not-found__code">404</p>
      <h1>Pagina non trovata</h1>
      <p className="page-subtitle">L'indirizzo che hai aperto non esiste.</p>
      <Link to="/" className="btn btn-spotify">
        Torna alla Home
      </Link>
    </div>
  );
}
