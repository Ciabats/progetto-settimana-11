import { makeStore } from "../store";
import { selectIsLiked, toggleLike } from "../features/liked/likedSlice";
import { makeSong } from "./fixtures";

// TEST 1 · REDUCER:
describe("likedSlice (preferiti)", () => {
  it("toggleLike aggiunge il brano INTERO e un secondo toggle lo toglie", () => {
    const store = makeStore(); // uno store nuovo e vuoto per ogni test
    const song = makeSong(1);

    store.dispatch(toggleLike(song));
    expect(store.getState().liked.items).toEqual([song]); // salvato il brano intero, non solo l'id
    expect(selectIsLiked(1)(store.getState())).toBe(true);

    store.dispatch(toggleLike(song));
    expect(store.getState().liked.items).toEqual([]);
    expect(selectIsLiked(1)(store.getState())).toBe(false);
  });
});
