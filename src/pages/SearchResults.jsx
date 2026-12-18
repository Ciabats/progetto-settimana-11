import { useEffect } from "react";
import { Form } from "react-bootstrap";
import { useSearchParams } from "react-router-dom";
import { MIN_QUERY_LENGTH } from "../components/SearchForm";
import SongGrid from "../components/SongGrid";
import {
  EmptyMessage,
  ErrorMessage,
  Loading,
} from "../components/StateMessage";
import {
  searchSongs,
  selectSearch,
  selectSortedResults,
  setSortBy,
} from "../features/search/searchSlice";
import { useDispatch, useSelector } from "react-redux";

const SORT_OPTIONS = [
  { value: "relevance", label: "Rilevanza" },
  { value: "title", label: "Titolo (A-Z)" },
  { value: "artist", label: "Artista (A-Z)" },
  { value: "duration", label: "Durata (dal più breve)" },
];

export default function SearchResults() {
  const dispatch = useDispatch();
  
  const [searchParams] = useSearchParams();
  const q = (searchParams.get("q") ?? "").trim();
  const { status, error, query, sortBy } = useSelector(selectSearch);
  const results = useSelector(selectSortedResults);

  // La funzione di cleanup viene eseguita prima della ricerca successiva 

  useEffect(() => {
    if (q.length < MIN_QUERY_LENGTH) return;
    const promise = dispatch(searchSongs(q));
    return () => {
      promise.abort();
    };
  }, [q, dispatch]);
  if (q.length < MIN_QUERY_LENGTH) {
    return (
      <div className="page">
        <h1>Cerca</h1>
        <EmptyMessage>
          Scrivi almeno {MIN_QUERY_LENGTH} caratteri nella barra di ricerca per
          trovare brani e artisti.
        </EmptyMessage>
      </div>
    );
  }

  const isWaiting = query !== q || status === "idle" || status === "loading";
  return (
    <div className="page">
      <div className="page-header">
        <h1>Risultati per {q}</h1>
        {!isWaiting && status === "succeeded" && results.length > 0 && (
          <Form.Group className="sort-control" controlId="sort-select">
            <Form.Label>Ordina per</Form.Label>
            <Form.Select
              size="sm"
              value={sortBy}
              onChange={(e) => dispatch(setSortBy(e.target.value))}
            >
              {SORT_OPTIONS.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </Form.Select>
          </Form.Group>
        )}
      </div>

      {isWaiting ? (
        <Loading label="Ricerca in corso…" />
      ) : status === "failed" ? (
        <ErrorMessage
          message={`Ricerca non riuscita: ${error}`}
          onRetry={() => dispatch(searchSongs(q))}
        />
      ) : results.length === 0 ? (
        <EmptyMessage>
          Nessun brano trovato per “{q}”. Prova con un altro titolo o artista.
        </EmptyMessage>
      ) : (
        <SongGrid songs={results} />
      )}
    </div>
  );
}
