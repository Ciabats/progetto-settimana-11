import { createSlice } from "@reduxjs/toolkit";

//  serve a sapere cosa si sta ascoltando.

const initialState = {
  queue: [], // la lista da cui è partito il brano
  index: -1, // posizione del brano corrente
  isPlaying: false,
  repeat: false, // ripeti
  shuffle: false, // casual
  volume: 0.7, // da 0 a 1
  session: 0, // aumenta a ogni playQueue
};

const playerSlice = createSlice({
  name: "player",
  initialState,
  reducers: {
    playQueue(state, action) {
      state.queue = action.payload.queue;
      state.index = action.payload.index;
      state.isPlaying = true;
      state.session += 1;
    },
    setPlaying(state, action) {
      state.isPlaying = action.payload;
    },
    toggleRepeat(state) {
      state.repeat = !state.repeat;
    },
    toggleShuffle(state) {
      state.shuffle = !state.shuffle;
    },
    setVolume(state, action) {
      // teniamo il valore sempre tra 0 e 1
      state.volume = Math.min(1, Math.max(0, action.payload));
    },
  },
});

export const { playQueue, setPlaying, toggleRepeat, toggleShuffle, setVolume } =
  playerSlice.actions;

export default playerSlice.reducer;

export const selectPlayer = (state) => state.player;

export const selectCurrentSong = (state) =>
  state.player.queue[state.player.index];

// thunk

export const playNext =
  (auto = false) =>
  (dispatch, getState) => {
    const { queue, index, shuffle, repeat } = getState().player;
    if (queue.length === 0) return;
    let nextIndex;
    if (shuffle && queue.length > 1) {
      // sceglie un indice casuale DIVERSO da quello attuale
      do {
        nextIndex = Math.floor(Math.random() * queue.length);
      } while (nextIndex === index);
    } else {
      nextIndex = index + 1;
      if (nextIndex >= queue.length) {
        if (repeat) {
          nextIndex = 0; // ripeti, si ricomincia
        } else {
          // fine coda
          if (auto) dispatch(setPlaying(false));
          return;
        }
      }
    }
    dispatch(playQueue({ queue, index: nextIndex }));
  };

// Brano precedente

export const playPrevious = () => (dispatch, getState) => {
  const { queue, index } = getState().player;
  if (queue.length === 0) return;
  dispatch(playQueue({ queue, index: Math.max(0, index - 1) }));
};
