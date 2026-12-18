import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { searchUrl, toSong } from "../../api/deezer";

// homeSlice: le tre sezioni di brani della Home

export const HOME_SECTIONS = [
  { id: "rock", title: "Rock Classics", query: "queen" },
  { id: "pop", title: "Pop Culture", query: "katy perry" },
  { id: "hiphop", title: "Hip Hop Essentials", query: "eminem" },
];

const emptySection = () => ({ songs: [], status: "idle", error: null });

const initialState = {
  sections: Object.fromEntries(
    HOME_SECTIONS.map((s) => [s.id, emptySection()]),
  ),
};

// genera da solo le tre azioni pending / fulfilled / rejected
export const fetchHomeSection = createAsyncThunk(
  "home/fetchSection",
  async (section, { signal }) => {
    const response = await fetch(searchUrl(section.query), { signal });
    if (!response.ok) throw new Error(`Errore ${response.status} dal server`);
    const json = await response.json();
    // un solo brano per album
    const seenAlbums = new Set();
    const songs = json.data
      .map((track) => toSong(track))
      .filter((song) => {
        if (seenAlbums.has(song.album.id)) return false;
        seenAlbums.add(song.album.id);
        return true;
      })
      .slice(0, 8);
    return { id: section.id, songs };
  },
  {

    condition: (section, { getState }) => {
      const status = getState().home.sections[section.id]?.status;
      return status === "idle" || status === "failed";
    },
  },
);

const homeSlice = createSlice({
  name: "home",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchHomeSection.pending, (state, action) => {
        state.sections[action.meta.arg.id] = {
          ...emptySection(),
          status: "loading",
        };
      })
      .addCase(fetchHomeSection.fulfilled, (state, action) => {
        state.sections[action.payload.id] = {
          songs: action.payload.songs,
          status: "succeeded",
          error: null,
        };
      })
      .addCase(fetchHomeSection.rejected, (state, action) => {
        state.sections[action.meta.arg.id] = {
          songs: [],
          status: "failed",
          error: action.error.message ?? "Errore sconosciuto",
        };
      });
  },
});

export default homeSlice.reducer;

export const selectHomeSections = (state) => state.home.sections;
