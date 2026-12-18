import { createSlice } from "@reduxjs/toolkit";
import { playQueue } from "../player/playerSlice";

// "Ascoltati di recente".

export const MAX_RECENT = 8;

const initialState = { items: [] };

const recentSlice = createSlice({
  name: "recent",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder.addCase(playQueue, (state, action) => {
      const song = action.payload.queue[action.payload.index];
      if (!song) return;
      // niente doppioni
      const others = state.items.filter((s) => s.id !== song.id);
      state.items = [song, ...others].slice(0, MAX_RECENT);
    });
  },
});

export default recentSlice.reducer;

export const selectRecent = (state) => state.recent.items;
