import { searchSongs } from "../features/search/searchSlice";
import { makeStore } from "../store";
import { makeRawTrack, mockFetchJson } from "./fixtures";

// TEST 2 · THUNK ASINCRONO: la ricerca chiama l'API e salva i brani convertiti
describe("ricerca", () => {
  it("searchSongs chiama l'API con il testo codificato e salva i brani convertiti", async () => {
    // finto fetch: nessuna chiamata di rete vera (vi.spyOn, visto in W10-D4)
    const fetchSpy = mockFetchJson({
      data: [
        makeRawTrack(1, "Bohemian Rhapsody"),
        makeRawTrack(2, "Under Pressure"),
      ],
    });
    const store = makeStore();

    await store.dispatch(searchSongs("pink floyd"));

    // 1) l'URL contiene il testo cercato, con lo spazio codificato (%20)
    expect(String(fetchSpy.mock.calls[0][0])).toContain(
      "/search?q=pink%20floyd",
    );
    // 2) lo stato passa a "succeeded" e contiene i brani già convertiti in Song
    const { status, results, query } = store.getState().search;
    expect(status).toBe("succeeded");
    expect(query).toBe("pink floyd");
    expect(results.map((s) => s.title)).toEqual([
      "Bohemian Rhapsody",
      "Under Pressure",
    ]);
  });
});
