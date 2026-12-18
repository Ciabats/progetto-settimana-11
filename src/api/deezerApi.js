import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react'
import { API_BASE, toSong, uniqueById } from './deezer'


export const deezerApi = createApi({
  reducerPath: 'deezerApi',
  baseQuery: fetchBaseQuery({ baseUrl: API_BASE }),
  endpoints: (builder) => ({
    // Brani di un artista, cercato per NOME
    getArtistSongs: builder.query({
      query: (name) => `search?q=${encodeURIComponent(name)}`,
      // transformResponse: trasformiamo i dati grezzi in Song prima di metterli in cache
      transformResponse: (response, _meta, name) =>
        uniqueById(
          response.data
            .map((track) => toSong(track))
            // la ricerca "artist:" teniamo solo quello richiesto
            .filter((song) => song.artist.name.toLowerCase() === name.toLowerCase()),
        ),
    }),
    // Dettagli di un album con le sue tracce 
    getAlbum: builder.query({
      query: (id) => `album/${id}`,
      transformResponse: (response) => {
        const albumRef = {
          id: response.id,
          title: response.title,
          cover_medium: response.cover_medium,
          cover_big: response.cover_big,
        }
      
        const songs = response.tracks.data.map((t) => toSong(t, albumRef))
        return {
          id: response.id,
          title: response.title,
          cover: response.cover_big ?? response.cover_medium ?? '',
          releaseDate: response.release_date ?? '',
          duration: response.duration ?? songs.reduce((sum, s) => sum + s.duration, 0),
          artist: { id: response.artist.id, name: response.artist.name },
          songs,
        }
      },
    }),
  }),
})

export const { useGetArtistSongsQuery, useGetAlbumQuery } = deezerApi
