# Spotify in Redux

Progetto della **settimana 11 (W11-D5)** di EPICODE

> ℹ️ L'API di Deezer fornisce solo **anteprime audio di 30 secondi**: i brani riprodotti sono quindi delle preview.

---

## 🛠️ Tecnologie utilizzate

- **React 19** + **Vite** + **JavaScript** (niente TypeScript)
- **Redux Toolkit**: `createSlice`, `createAsyncThunk`, `createSelector`, `extraReducers`
- **RTK Query** per la pagina Artista e la pagina Album
- **React Router** (`Layout` + `<Outlet />`, `useParams`, `useSearchParams`, `useNavigate`)
- **React Bootstrap** + Bootstrap 5.3 (responsive e tema chiaro/scuro)
- **react-icons** per le icone
- **Vitest** + **Testing Library** per i test
- API: proxy di **Deezer** (`https://striveschool-api.herokuapp.com/api/deezer/`)

---

## 🚀 Come avviare il progetto

```bash
npm install        # installa le dipendenze
npm run dev        # avvia il server di sviluppo (http://localhost:5173)
npm test           # esegue i test una volta
npm run build      # build di produzione
```

---

## ✨ Funzionalità

- [x] Sidebar con link a Home e Preferiti
- [x] Home con tre sezioni di brani (Rock Classics, Pop Culture, Hip Hop Essentials)
- [x] Il form di ricerca 
- [x] aggiunge e toglie brano dai preferiti
- [x] salva il **brano intero**; la pagina Preferiti lo mostra
- [x] Persistenza in `localStorage`: `loadState` → `preloadedState`, `saveState` in `store.subscribe` (voci `liked` e `recent`; `theme` per il tema)
- [x] Badge con il numero dei preferiti nella sidebar
- [x] Ordinamento dei risultati: rilevanza, titolo, artista, durata
- [x] Messaggio «nessun brano trovato» in ricerca e nella pagina artista
- [x] Pagina 404
- [x] layout responsive
- [x] Player con copertina, titolo, artista, coda, Precedente/Successivo e passaggio automatico al brano dopo
- [x] Play/pausa, barra di avanzamento cliccabile (e con le frecce da tastiera), volume, ripeti
- [x] «Ascoltati di recente» con `extraReducers`: la stessa action `playQueue` aggiorna `player` e `recent`
- [x] Pagina Artista `/artista/:nome` con **RTK Query**


### Extra
- [x] Riproduzione casuale (shuffle)
- [x] Pagina Album con dettagli e tracklist
- [x] Tema chiaro/scuro, salvato nel `localStorage` e applicato già all'apertura


---

## 📁 Struttura del progetto

```
src/
├── main.jsx                  Provider (Redux) + BrowserRouter + ThemeProvider
├── App.jsx                   Le rotte
├── api/
│   ├── deezer.js             URL, toSong() (dato grezzo → Song) e la forma dei dati
│   └── deezerApi.js          RTK Query: getArtistSongs, getAlbum
├── store/
│   ├── index.js              configureStore, makeStore, setupPersistence
│   └── storage.js            loadState / saveState (localStorage con try/catch)
├── features/
│   ├── home/homeSlice.js     Le tre sezioni (createAsyncThunk)
│   ├── search/searchSlice.js searchSongs (annullabile), ordinamento, selettore con toSorted
│   ├── liked/likedSlice.js   Preferiti + selettori (conteggio, durata totale)
│   ├── recent/recentSlice.js Ascoltati di recente (extraReducers su playQueue)
│   └── player/playerSlice.js Coda, indice, play/pausa, ripeti, casuale, volume + thunk playNext/playPrevious
├── context/ThemeContext.jsx  Tema chiaro/scuro
├── components/               Layout, Sidebar, MobileBar, SearchForm, Player, SongCard, SongGrid, TrackList…
├── pages/                    Home, SearchResults, Liked, Artist, Album, NotFound
├── styles/app.css            Palette Spotify (variabili CSS), layout e responsive
└── test/                     Test Vitest (3 test)
```

### Come funziona il flusso principale

1. **Ricerca**: il form cambia solo l'URL (`/search?q=…`). `SearchResults` legge `q` e, in un `useEffect`, lancia `searchSongs(q)`. La funzione di *cleanup* chiama `promise.abort()`: la ricerca precedente viene annullata davvero (`AbortSignal` passato a `fetch`).
2. **Riproduzione**: il clic su una card lancia `playQueue({ queue, index })`. Quell'unica action viene ascoltata da `playerSlice` (imposta coda e indice) e da `recentSlice` (con `extraReducers`, aggiunge il brano in «Ascoltati di recente»). Precedente/Successivo sono *thunk* che calcolano il nuovo indice e rilanciano `playQueue`.
3. **Audio**: lo stato Redux dice *cosa* suonare; l'elemento `<audio>` (raggiunto con `useRef`) lo fa suonare. Tempo trascorso e durata sono stato locale del componente (cambiano ogni pochi decimi di secondo, non servono a Redux).
4. **Persistenza**: lo store parte da `loadState()` (`preloadedState`); `store.subscribe` richiama `saveState` solo quando `liked` o `recent` cambiano.

---

## 🧪 Test

`npm test` esegue **3 test** (Vitest, `vi.spyOn(fetch)` per non chiamare la vera API):

| File | Cosa verifica |
| --- | --- |
| `liked.test.js` | il cuore aggiunge il brano intero ai preferiti e un secondo click lo toglie |
| `search.test.js` | `searchSongs` chiama l'API con il testo codificato e salva i brani convertiti |
| `persistence.test.js` | `store.subscribe` scrive i preferiti nel `localStorage` |

--- | --- |
| `liked.test.js` | toggle del preferito (brano intero), selettori conteggio/durata, svuota |
| `player.test.js` | `playQueue` aggiorna player **e** recent, niente doppioni e massimo, Successivo/Precedente, fine coda, ripeti, casuale |
| `search.test.js` | chiamata con testo codificato, errore dell'API, ricerca annullata e risposta vecchia scartata, ordinamento senza modificare l'array |
| `persistence.test.js` | `store.subscribe` → localStorage, `loadState` → `preloadedState`, dati corrotti |
| `app.test.jsx` | pagina di ricerca, nessun risultato, cuore + badge, Preferiti (totale e Svuota), «Riproduci tutti», 404, pagina Artista, tema |

---

## 📌 Note

- Il nome dell'artista nelle card è un link a `/artista/:nome` (il **nome**, non un id); il nome dell'album porta a `/album/:id`.
- Niente login, registrazione né link finti: contano solo le parti descritte nella consegna.
- Il logo è un'icona originale (non il marchio Spotify): grafica e colori richiamano Spotify e il nome dell'app è **Spotify**.
