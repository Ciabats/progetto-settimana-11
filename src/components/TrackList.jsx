import { BsHeart, BsHeartFill, BsPauseFill, BsPlayFill } from "react-icons/bs";
import { Link } from "react-router-dom";
import { formatTime } from "../utils/format";
import { usePlayback } from "./usePlayback";

// Lista : numero, titolo, artista, cuore, durata
export default function TrackList({ songs }) {
  const { current, isPlaying, likedIds, play, like } = usePlayback(songs);
  return (
    <ol className="track-list">
      {songs.map((song, index) => {
        const isCurrent = current?.id === song.id;
        const isLiked = likedIds.has(song.id);
        return (
          <li
            key={song.id}
            className={`track-row${isCurrent ? " track-row--current" : ""}`}
          >
            <button
              type="button"
              className="track-row__play"
              onClick={() => play(index)}
              aria-label={`${isCurrent && isPlaying ? "Metti in pausa" : "Riproduci"} ${song.title}`}
            >
              <span className="track-row__number">{index + 1}</span>
              <span className="track-row__icon">
                {isCurrent && isPlaying ? <BsPauseFill /> : <BsPlayFill />}
              </span>
            </button>
            <div className="track-row__info">
              <span className="track-row__title">{song.title}</span>
              <Link
                to={`/artista/${encodeURIComponent(song.artist.name)}`}
                className="track-row__artist"
              >
                {song.artist.name}
              </Link>
            </div>
            <button
              type="button"
              className={`like-btn${isLiked ? " like-btn--on" : ""}`}
              onClick={() => like(song)}
              aria-pressed={isLiked}
              aria-label={
                isLiked
                  ? `Togli “${song.title}” dai preferiti`
                  : `Aggiungi “${song.title}” ai preferiti`
              }
            >
              {isLiked ? <BsHeartFill /> : <BsHeart />}
            </button>
            <span className="track-row__time">{formatTime(song.duration)}</span>
          </li>
        );
      })}
    </ol>
  );
}
