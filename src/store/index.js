import { combineReducers, configureStore } from "@reduxjs/toolkit";
import { deezerApi } from "../api/deezerApi";
import homeReducer from "../features/home/homeSlice";
import likedReducer from "../features/liked/likedSlice";
import playerReducer from "../features/player/playerSlice";
import recentReducer from "../features/recent/recentSlice";
import searchReducer from "../features/search/searchSlice";
import { loadState, saveState } from "./storage";

// Unisce tutti gli slice
const rootReducer = combineReducers({
  home: homeReducer,
  search: searchReducer,
  liked: likedReducer,
  recent: recentReducer,
  player: playerReducer,
  [deezerApi.reducerPath]: deezerApi.reducer, // cache di RTK Query
});


export function makeStore(preloadedState) {
  return configureStore({
    reducer: rootReducer,
    preloadedState,
    // RTK Query ha il suo middleware (gestisce cache e richieste)
    middleware: (getDefaultMiddleware) =>
      getDefaultMiddleware().concat(deezerApi.middleware),
  });
}

// Persistenza
export function setupPersistence(store) {
  let previous = store.getState();
  return store.subscribe(() => {
    const current = store.getState();
    if (
      current.liked.items !== previous.liked.items ||
      current.recent.items !== previous.recent.items
    ) {
      saveState(current);
    }
    previous = current;
  });
}

// Lo store dell'app
export const store = makeStore(loadState());
setupPersistence(store);
