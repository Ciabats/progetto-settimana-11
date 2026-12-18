import { BsHeart, BsHeartFill, BsPauseFill, BsPlayFill } from "react-icons/bs";
import { Link } from "react-router-dom";

// Il contenitore
export default function SongCard({
  song,
  isCurrent,
  isPlaying,
  isLiked,
  onPlay,
  onToggleLike,
}) {
  const showPause = isCurrent && isPlaying;
  return (
    <article className={`song-card${isCurrent ? " song-card--current" : ""}`}>
      {/* La copertina*/}
      <button
        type="button"
        className="song-card__cover"
        onClick={onPlay}
        aria-label={`${showPause ? "Metti in pausa" : "Riproduci"} ${song.title}`}
      >
        <img
          src={song.album.cover}
          alt={`Copertina di ${song.album.title}`}
          loading="lazy"
        />
        <span className="song-card__play">
          {showPause ? <BsPauseFill /> : <BsPlayFill />}
        </span>
      </button>

      <p className="song-card__line">
        Track: <span className="song-card__title">“{song.title}”</span>
      </p>
      <p className="song-card__line">
        Artist:{" "}
        {}
        <Link to={`/artista/${encodeURIComponent(song.artist.name)}`}>
          {song.artist.name}
        </Link>
      </p>
      <p className="song-card__line">
        Album:{" "}
        {song.album.id ? (
          <Link to={`/album/${song.album.id}`}>{song.album.title}</Link>
        ) : (
          song.album.title
        )}
      </p>

      <button
        type="button"
        className={`like-btn${isLiked ? " like-btn--on" : ""}`}
        onClick={onToggleLike}
        aria-pressed={isLiked}
        aria-label={
          isLiked
            ? `Togli “${song.title}” dai preferiti`
            : `Aggiungi “${song.title}” ai preferiti`
        }
      >
        {isLiked ? <BsHeartFill /> : <BsHeart />}
      </button>
    </article>
  );
}
