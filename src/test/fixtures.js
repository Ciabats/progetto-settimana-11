export function makeSong(id, overrides = {}) {
  return {
    id,
    title: `Brano ${id}`,
    duration: 200,
    preview: `https://example.com/preview-${id}.mp3`,
    artist: { id: 1, name: "Queen", picture: "https://example.com/queen.jpg" },
    album: {
      id: 10,
      title: "Jazz",
      cover: `https://example.com/cover-${id}.jpg`,
    },
    ...overrides,
  };
}


export function makeRawTrack(id, title, duration = 200, artistName = "Queen") {
  return {
    id,
    title,
    duration,
    preview: `https://example.com/preview-${id}.mp3`,
    artist: {
      id: 1,
      name: artistName,
      picture_medium: "https://example.com/a.jpg",
    },
    album: {
      id: 10 + id,
      title: `Album ${id}`,
      cover_medium: "m.jpg",
      cover_big: `https://example.com/big-${id}.jpg`,
    },
  };
}

// Sostituisce fetch con una versione finta che risponde con i dati passati
export function mockFetchJson(body, status = 200) {
  return vi
    .spyOn(globalThis, "fetch")
    .mockImplementation(
      async () => new Response(JSON.stringify(body), { status }),
    );
}
