import { Button } from "react-bootstrap";
import { BsPlayFill, BsTrash } from "react-icons/bs";
import SongGrid from "../components/SongGrid";
import { EmptyMessage } from "../components/StateMessage";
import {
  clearLiked,
  selectLiked,
  selectLikedCount,
  selectLikedTotalDuration,
} from "../features/liked/likedSlice";
import { playQueue } from "../features/player/playerSlice";
import { useDispatch, useSelector } from "react-redux";
import { formatTotalDuration } from "../utils/format";

export default function Liked() {
  const dispatch = useDispatch();
  const liked = useSelector(selectLiked);
  const count = useSelector(selectLikedCount);
  const totalDuration = useSelector(selectLikedTotalDuration);
  const handleClear = () => {
  
    if (window.confirm("Vuoi davvero togliere tutti i brani dai preferiti?"))
      dispatch(clearLiked());
  };
  return (
    <div className="page">
      <div className="page-header">
        <div>
          <h1>Preferiti</h1>
          <p className="page-subtitle">
            {count} {count === 1 ? "brano" : "brani"}
            {count > 0 && ` · ${formatTotalDuration(totalDuration)}`}
          </p>
        </div>
        <div className="page-actions">
          <Button
            className="btn-spotify"
            disabled={count === 0}
            onClick={() => dispatch(playQueue({ queue: liked, index: 0 }))}
          >
            <BsPlayFill /> Riproduci tutti
          </Button>
          <Button
            variant="outline-secondary"
            disabled={count === 0}
            onClick={handleClear}
          >
            <BsTrash /> Svuota
          </Button>
        </div>
      </div>

      {count === 0 ? (
        <EmptyMessage>
          Non hai ancora brani preferiti. Premi il cuore su un brano per
          aggiungerlo qui.
        </EmptyMessage>
      ) : (
        <SongGrid songs={liked} />
      )}
    </div>
  );
}
