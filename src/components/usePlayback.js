import { useMemo } from "react";
import { selectLiked, toggleLike } from "../features/liked/likedSlice";
import {
  playQueue,
  selectCurrentSong,
  setPlaying,
} from "../features/player/playerSlice";
import { useDispatch, useSelector } from "react-redux";

export function usePlayback(songs) {
  const dispatch = useDispatch();
  const liked = useSelector(selectLiked);
  const current = useSelector(selectCurrentSong);
  const isPlaying = useSelector((state) => state.player.isPlaying);
  // Set degli id preferiti
  const likedIds = useMemo(
    () => new Set(liked.map((song) => song.id)),
    [liked],
  );
  const play = (index) => {
    const song = songs[index];
    if (current?.id === song.id) {
      // brano già caricato
      dispatch(setPlaying(!isPlaying));
    } else {
      // altrimenti questo brano
      dispatch(playQueue({ queue: songs, index }));
    }
  };
  const like = (song) => dispatch(toggleLike(song));
  return { current, isPlaying, likedIds, play, like };
}
