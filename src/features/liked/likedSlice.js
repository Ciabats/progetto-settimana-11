import { createSelector, createSlice } from '@reduxjs/toolkit'

// ---------------------------------------------------------------------------
// likedSlice (W11-D1): i brani preferiti.
// Salviamo il BRANO INTERO (non solo l'id): così la pagina Preferiti può
// mostrarlo anche dopo un refresh, senza richiamare l'API.
// ---------------------------------------------------------------------------

const initialState = { items: [] }

const likedSlice = createSlice({
  name: 'liked',
  initialState,
  reducers: {
    // Un solo reducer per aggiungere E togliere: "toggle" = interruttore.
    // Grazie a Immer possiamo scrivere push/splice "mutando" lo state:
    // sotto il cofano RTK produce comunque un nuovo oggetto immutabile.
    toggleLike(state, action) {
      const index = state.items.findIndex((song) => song.id === action.payload.id)
      if (index === -1) {
        state.items.push(action.payload)
      } else {
        state.items.splice(index, 1)
      }
    },
    // "Svuota": torna alla lista vuota
    clearLiked(state) {
      state.items = []
    },
  },
})

export const { toggleLike, clearLiked } = likedSlice.actions

export default likedSlice.reducer

// ------------------------------- SELETTORI ---------------------------------
// Un selettore è una funzione che "pesca" (o calcola) un dato dallo state.
// I VALORI DERIVATI (conteggio, durata totale) non si salvano nello store:
// si calcolano dai dati che già abbiamo, così non possono mai andare fuori sync.
export const selectLiked = (state) => state.liked.items

export const selectLikedCount = (state) => state.liked.items.length

// createSelector memorizza il risultato: ricalcola solo se la lista cambia.
export const selectLikedTotalDuration = createSelector([selectLiked], (items) =>
  items.reduce((total, song) => total + song.duration, 0),
)

// Selettore "con parametro": restituisce una funzione-selettore per un id preciso
export const selectIsLiked = (id) => (state) => state.liked.items.some((song) => song.id === id)
