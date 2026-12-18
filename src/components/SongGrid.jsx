import SongCard from "./SongCard";
import { usePlayback } from "./usePlayback";

// Griglia di card.
export default function SongGrid({ songs }) {
  const { current, isPlaying, likedIds, play, like } = usePlayback(songs);
  return (
    <div className="song-grid">
      {songs.map((song, index) => (
        <SongCard
          key={song.id}
          song={song}
          isCurrent={current?.id === song.id}
          isPlaying={isPlaying}
          isLiked={likedIds.has(song.id)}
          onPlay={() => play(index)}
          onToggleLike={() => like(song)}
        />
      ))}
    </div>
  );
}
