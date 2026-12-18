
// Proxy di Deezer nessuna chiave API necessaria)
export const API_BASE = 'https://striveschool-api.herokuapp.com/api/deezer'


export function toSong(raw, albumFallback) {
  const album = raw.album ?? albumFallback
  return {
    id: raw.id,
    title: raw.title,
    duration: raw.duration,
    preview: raw.preview,
    artist: {
      id: raw.artist.id,
      name: raw.artist.name,
      picture: raw.artist.picture_medium ?? '',
    },
    album: {
      id: album?.id ?? 0,
      title: album?.title ?? 'Album sconosciuto',
      cover: album?.cover_big ?? album?.cover_medium ?? '',
    },
  }
}

/** Costruisce l'URL di una ricerca (encodeURIComponent protegge spazi e caratteri speciali) */

export const searchUrl = (query) => `${API_BASE}/search?q=${encodeURIComponent(query)}`

/** Toglie i brani con lo stesso id (la `key` di React deve essere unica dentro una lista) */

export function uniqueById(songs) {
  const seen = new Set()
  return songs.filter((song) => {
    if (seen.has(song.id)) return false
    seen.add(song.id)
    return true
  })
}
