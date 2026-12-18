import { Route, Routes } from "react-router-dom";
import Layout from "./components/Layout";
import Album from "./pages/Album";
import Artist from "./pages/Artist";
import Home from "./pages/Home";
import Liked from "./pages/Liked";
import NotFound from "./pages/NotFound";
import SearchResults from "./pages/SearchResults";

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="search" element={<SearchResults />} />
        <Route path="preferiti" element={<Liked />} />
        <Route path="artista/:nome" element={<Artist />} />
        <Route path="album/:id" element={<Album />} />
        {/*qualsiasi indirizzo non previsto*/}
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}
