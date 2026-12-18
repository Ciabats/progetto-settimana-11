
// Persistenza su localStorage.

export const STORAGE_KEYS = { liked: "liked", recent: "recent" };

function isSong(value) {
  if (typeof value !== "object" || value === null) return false;
  const v = value;
  return (
    typeof v.id === "number" &&
    typeof v.title === "string" &&
    typeof v.preview === "string"
  );
}

// Legge un array di brani
function readSongs(key) {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return undefined;
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return undefined;
    return parsed.filter(isSong);
  } catch {
    return undefined;
  }
}

// Legge il localStorage 

export function loadState() {
  const preloaded = {};
  const liked = readSongs(STORAGE_KEYS.liked);
  const recent = readSongs(STORAGE_KEYS.recent);
  if (liked) preloaded.liked = { items: liked };
  if (recent) preloaded.recent = { items: recent };
  return preloaded;
}

// Scrive nel localStorage cosa tenere

export function saveState(state) {
  try {
    localStorage.setItem(STORAGE_KEYS.liked, JSON.stringify(state.liked.items));
    localStorage.setItem(
      STORAGE_KEYS.recent,
      JSON.stringify(state.recent.items),
    );
  } catch (error) {

    console.error("Impossibile salvare nel localStorage", error);
  }
}
