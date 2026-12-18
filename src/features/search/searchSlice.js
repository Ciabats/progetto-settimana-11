import {
  createAsyncThunk,
  createSelector,
  createSlice,
} from "@reduxjs/toolkit";
import { searchUrl, toSong, uniqueById } from "../../api/deezer";

//  ricerca dei brani e ordinamento  risultati.

const initialState = {
  query: "", // ultimo testo cercato
  results: [], // nell'ordine di "rilevanza"
  status: "idle",
  error: null,
  sortBy: "relevance",
  requestId: null, // id dell'ultima richiesta
};

// searchSongs: la ricerca

export const searchSongs = createAsyncThunk(
  "search/searchSongs",
  async (query, { signal, rejectWithValue }) => {
    const response = await fetch(searchUrl(query), { signal });
    if (!response.ok) {
      return rejectWithValue(
        `Il server ha risposto con errore ${response.status}`,
      );
    }
    const json = await response.json();
    return uniqueById(json.data.map((track) => toSong(track)));
  },
);

const searchSlice = createSlice({
  name: "search",
  initialState,
  reducers: {
    setSortBy(state, action) {
      state.sortBy = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(searchSongs.pending, (state, action) => {
        state.query = action.meta.arg;
        state.status = "loading";
        state.error = null;
        state.results = [];
        state.requestId = action.meta.requestId;
      })
      .addCase(searchSongs.fulfilled, (state, action) => {
    
        if (state.requestId !== action.meta.requestId) return;
        state.status = "succeeded";
        state.results = action.payload;
      })
      .addCase(searchSongs.rejected, (state, action) => {

        if (action.meta.aborted) return;
        if (state.requestId !== action.meta.requestId) return;
        state.status = "failed";
        state.error =
          action.payload ?? action.error.message ?? "Errore sconosciuto";
      });
  },
});

export const { setSortBy } = searchSlice.actions;

export default searchSlice.reducer;


export const selectSearch = (state) => state.search;

const selectResults = (state) => state.search.results;

const selectSortBy = (state) => state.search.sortBy;


export const selectSortedResults = createSelector(
  [selectResults, selectSortBy],
  (results, sortBy) => {
    switch (sortBy) {
      case "title":
        return results.toSorted((a, b) => a.title.localeCompare(b.title));
      case "artist":
        return results.toSorted((a, b) =>
          a.artist.name.localeCompare(b.artist.name),
        );
      case "duration":
        return results.toSorted((a, b) => a.duration - b.duration);
      default:
        return results; 
    }
  },
);
