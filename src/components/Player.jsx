import { useEffect, useRef, useState } from "react";
import {
  BsPauseFill,
  BsPlayFill,
  BsRepeat,
  BsShuffle,
  BsSkipEndFill,
  BsSkipStartFill,
  BsVolumeDownFill,
  BsVolumeMuteFill,
  BsVolumeUpFill,
} from "react-icons/bs";
import { Link } from "react-router-dom";
import {
  playNext,
  playPrevious,
  selectCurrentSong,
  selectPlayer,
  setPlaying,
  setVolume,
  toggleRepeat,
  toggleShuffle,
} from "../features/player/playerSlice";
import { useDispatch, useSelector } from "react-redux";
import { formatTime } from "../utils/format";


// Player  in basso.

export default function Player() {
  const dispatch = useDispatch();
  const song = useSelector(selectCurrentSong);
  const { queue, index, isPlaying, repeat, shuffle, volume, session } =
    useSelector(selectPlayer);
  const audioRef = useRef(null);
  // Tempo trascorso e durata cambiano ~4 volte al secondo
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const hasSong = Boolean(song);
  const previewUrl = song?.preview;
  //Cambia il brano 
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio || !previewUrl) return;
    audio.src = previewUrl;
    setCurrentTime(0);
    setDuration(0);
  }, [previewUrl, session]);
  // Play/pausa
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio || !previewUrl) return;
    if (isPlaying) {
      audio.play().catch((error) => {

        if (error instanceof DOMException && error.name === "AbortError")
          return;
        dispatch(setPlaying(false));
      });
    } else {
      audio.pause();
    }
  }, [isPlaying, previewUrl, session, dispatch]);
  // Volume
  useEffect(() => {
    if (audioRef.current) audioRef.current.volume = volume;
  }, [volume]);
  // Clic sulla barra
  const handleSeek = (event) => {
    const audio = audioRef.current;
    if (!audio || !duration) return;
    const rect = event.currentTarget.getBoundingClientRect();
    const ratio = Math.min(
      1,
      Math.max(0, (event.clientX - rect.left) / rect.width),
    );
    audio.currentTime = ratio * duration;
  };
  // frecce sinistra/destra spostano di 5 secondi
  const handleSeekKey = (event) => {
    const audio = audioRef.current;
    if (!audio || !duration) return;
    if (event.key === "ArrowRight")
      audio.currentTime = Math.min(duration, audio.currentTime + 5);
    if (event.key === "ArrowLeft")
      audio.currentTime = Math.max(0, audio.currentTime - 5);
  };
  // Successivo disattivato all'ultimo brano della coda (a meno di ripeti o casuale)
  const nextDisabled = index === queue.length - 1 && !repeat && !shuffle;
  const progress = duration > 0 ? (currentTime / duration) * 100 : 0;
  const VolumeIcon =
    volume === 0
      ? BsVolumeMuteFill
      : volume < 0.5
        ? BsVolumeDownFill
        : BsVolumeUpFill;
  return (
    <footer className="player" aria-label="Player">
      {/* audio non si vede*/}
      <audio
        ref={audioRef}
        onTimeUpdate={(e) => setCurrentTime(e.currentTarget.currentTime)}
        onLoadedMetadata={(e) => setDuration(e.currentTarget.duration)}
        onEnded={() => dispatch(playNext(true))} // fine brano → parte il successivo
        onPlay={() => dispatch(setPlaying(true))}
        onPause={(e) => {

          if (!e.currentTarget.ended) dispatch(setPlaying(false));
        }}
      />

      {/* brano in riproduzione */}
      <div className="player__track">
        {song ? (
          <>
            <img
              src={song.album.cover}
              alt={`Copertina di ${song.album.title}`}
              className="player__cover"
            />
            <div className="player__meta">
              <span className="player__title">{song.title}</span>
              <Link
                to={`/artista/${encodeURIComponent(song.artist.name)}`}
                className="player__artist"
              >
                {song.artist.name}
              </Link>
            </div>
          </>
        ) : (
          <span className="player__hint">Scegli un brano da ascoltare</span>
        )}
      </div>

      {/* controlli + barra di avanzamento */}
      <div className="player__center">
        <div className="player__controls">
          <button
            type="button"
            className={`ctrl-btn${shuffle ? " ctrl-btn--on" : ""}`}
            onClick={() => dispatch(toggleShuffle())}
            aria-pressed={shuffle}
            aria-label="Riproduzione casuale"
          >
            <BsShuffle />
          </button>
          <button
            type="button"
            className="ctrl-btn"
            onClick={() => dispatch(playPrevious())}
            disabled={!hasSong}
            aria-label="Brano precedente"
          >
            <BsSkipStartFill />
          </button>
          <button
            type="button"
            className="play-btn"
            onClick={() => dispatch(setPlaying(!isPlaying))}
            disabled={!hasSong}
            aria-label={isPlaying ? "Pausa" : "Riproduci"}
          >
            {isPlaying ? <BsPauseFill /> : <BsPlayFill />}
          </button>
          <button
            type="button"
            className="ctrl-btn"
            onClick={() => dispatch(playNext())}
            disabled={!hasSong || nextDisabled}
            aria-label="Brano successivo"
          >
            <BsSkipEndFill />
          </button>
          <button
            type="button"
            className={`ctrl-btn${repeat ? " ctrl-btn--on" : ""}`}
            onClick={() => dispatch(toggleRepeat())}
            aria-pressed={repeat}
            aria-label="Ripeti"
          >
            <BsRepeat />
          </button>
        </div>

        <div className="player__progress">
          <span className="player__time">{formatTime(currentTime)}</span>
          <div
            className="progress-track"
            role="slider"
            tabIndex={0}
            aria-label="Avanzamento del brano"
            aria-valuemin={0}
            aria-valuemax={Math.round(duration)}
            aria-valuenow={Math.round(currentTime)}
            onClick={handleSeek}
            onKeyDown={handleSeekKey}
          >
            <div
              className="progress-track__fill"
              style={{ width: `${progress}%` }}
            />
          </div>
          <span className="player__time">{formatTime(duration)}</span>
        </div>
      </div>

      {/* controllo volume */}
      <div className="player__volume">
        <VolumeIcon aria-hidden="true" />
        <input
          type="range"
          min={0}
          max={100}
          value={Math.round(volume * 100)}
          onChange={(e) => dispatch(setVolume(Number(e.target.value) / 100))}
          aria-label="Volume"
        />
      </div>
    </footer>
  );
}
