import { Button } from "react-bootstrap";
import { BsPlayFill } from "react-icons/bs";
import { Link, useParams } from "react-router-dom";
import { useGetAlbumQuery } from "../api/deezerApi";
import {
  EmptyMessage,
  ErrorMessage,
  Loading,
} from "../components/StateMessage";
import TrackList from "../components/TrackList";
import { playQueue } from "../features/player/playerSlice";
import { useDispatch } from "react-redux";
import { formatTotalDuration } from "../utils/format";

// Pagina Album 
export default function Album() {
  const dispatch = useDispatch();
  const { id } = useParams();
  const albumId = Number(id);
  // `skip`
  const {
    data: album,
    isLoading,
    isError,
    refetch,
  } = useGetAlbumQuery(albumId, { skip: Number.isNaN(albumId) });
  if (Number.isNaN(albumId))
    return (
      <div className="page">
        <EmptyMessage>Album non valido.</EmptyMessage>
      </div>
    );
  if (isLoading)
    return (
      <div className="page">
        <Loading />
      </div>
    );
  if (isError)
    return (
      <div className="page">
        <ErrorMessage
          message="Impossibile caricare l'album."
          onRetry={refetch}
        />
      </div>
    );
  if (!album || album.songs.length === 0)
    return (
      <div className="page">
        <EmptyMessage>Nessun brano trovato in questo album.</EmptyMessage>
      </div>
    );
  const year = album.releaseDate.slice(0, 4);
  return (
    <div className="page">
      <div className="album-hero">
        <img
          src={album.cover}
          alt={`Copertina di ${album.title}`}
          className="album-hero__cover"
        />
        <div>
          <p className="eyebrow">Album</p>
          <h1 className="album-hero__title">{album.title}</h1>
          <p className="page-subtitle">
            <Link to={`/artista/${encodeURIComponent(album.artist.name)}`}>
              {album.artist.name}
            </Link>
            {year && ` · ${year}`} · {album.songs.length} brani ·{" "}
            {formatTotalDuration(album.duration)}
          </p>
        </div>
      </div>

      <div className="page-actions mb-4">
        <Button
          className="btn-spotify"
          onClick={() => dispatch(playQueue({ queue: album.songs, index: 0 }))}
        >
          <BsPlayFill /> Riproduci
        </Button>
      </div>

      <TrackList songs={album.songs} />
    </div>
  );
}
