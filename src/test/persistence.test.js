import { toggleLike } from "../features/liked/likedSlice";
import { makeStore, setupPersistence } from "../store";
import { makeSong } from "./fixtures";

// TEST 3 · PERSISTENZA: i preferiti vengono scritti nel localStorage
describe("persistenza nel localStorage", () => {
  it('store.subscribe riscrive "liked" nel localStorage ad ogni cambiamento', () => {
    const store = makeStore();
    setupPersistence(store); // da qui in poi ogni modifica dello store viene salvata

    store.dispatch(toggleLike(makeSong(1)));

    expect(JSON.parse(localStorage.getItem("liked"))).toEqual([makeSong(1)]);
  });
});
