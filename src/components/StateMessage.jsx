import { Alert, Button, Spinner } from "react-bootstrap";

// tre stati :caricamento, errore (con "Riprova") e nessun risultato.
export function Loading({ label = "Caricamento…" }) {
  return (
    <div className="state-message" role="status">
      <Spinner animation="border" size="sm" className="me-2" />
      {label}
    </div>
  );
}

export function ErrorMessage({ message, onRetry }) {
  return (
    <Alert variant="danger" className="state-alert">
      <span>⚠️ {message}</span>
      {onRetry && (
        <Button
          variant="outline-danger"
          size="sm"
          className="ms-3"
          onClick={onRetry}
        >
          Riprova
        </Button>
      )}
    </Alert>
  );
}

export function EmptyMessage({ children }) {
  return <p className="state-message state-message--empty">{children}</p>;
}
