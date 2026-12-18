import { Button } from "react-bootstrap";
import { BsPlayFill } from "react-icons/bs";
import { useParams } from "react-router-dom";
import { useGetArtistSongsQuery } from "../api/deezerApi";
import SongGrid from "../components/SongGrid";
import {
  EmptyMessage,
  ErrorMessage,
  Loading,
} from "../components/StateMessage";
import { playQueue } from "../features/player/playerSlice";
import { useDispatch } from "react-redux";

export default function Artist() {
  const dispatch = useDispatch();

  const { nome = "" } = useParams();
  // RTK Query
  const {
    data: songs = [],
    isLoading,
    isError,
    refetch,
  } = useGetArtistSongsQuery(nome);
  const picture = songs[0]?.artist.picture;
  return (
    <div className="page">
      <div className="artist-hero">
        {picture && (
          <img
            src={picture}
            alt={`Foto di ${nome}`}
            className="artist-hero__photo"
          />
        )}
        <div>
          <p className="eyebrow">Artista</p>
          <h1 className="artist-hero__name">{nome}</h1>
          {!isLoading && !isError && songs.length > 0 && (
            <p className="page-subtitle">{songs.length} brani</p>
          )}
        </div>
      </div>

      {isLoading ? (
        <Loading />
      ) : isError ? (
        <ErrorMessage
          message="Impossibile caricare i brani dell'artista."
          onRetry={refetch}
        />
      ) : songs.length === 0 ? (
        <EmptyMessage>Nessun brano trovato per “{nome}”.</EmptyMessage>
      ) : (
        <>
          <div className="page-actions mb-4">
            <Button
              className="btn-spotify"
              onClick={() => dispatch(playQueue({ queue: songs, index: 0 }))}
            >
              <BsPlayFill /> Riproduci
            </Button>
          </div>
          <SongGrid songs={songs} />
        </>
      )}
    </div>
  );
}
