import { useEffect } from "react";
import SongGrid from "../components/SongGrid";
import { ErrorMessage, Loading } from "../components/StateMessage";
import {
  fetchHomeSection,
  HOME_SECTIONS,
  selectHomeSections,
} from "../features/home/homeSlice";
import { selectRecent } from "../features/recent/recentSlice";
import { useDispatch, useSelector } from "react-redux";

export default function Home() {
  const dispatch = useDispatch();
  const sections = useSelector(selectHomeSections);
  const recent = useSelector(selectRecent);
  // All'apertura della Home partono le tre ricerche.
  useEffect(() => {
    HOME_SECTIONS.forEach((section) => dispatch(fetchHomeSection(section)));
  }, [dispatch]);
  return (
    <div className="page">
      {/*Ascoltati di recente*/}
      {recent.length > 0 && (
        <section className="page-section">
          <h2>Ascoltati di recente</h2>
          <SongGrid songs={recent} />
        </section>
      )}

      {HOME_SECTIONS.map((section) => {
        const state = sections[section.id];
        return (
          <section className="page-section" key={section.id}>
            <h2>{section.title}</h2>
            {state.status === "failed" ? (
              <ErrorMessage
                message={`Impossibile caricare i brani: ${state.error}`}
                onRetry={() => dispatch(fetchHomeSection(section))}
              />
            ) : state.status === "succeeded" ? (
              <SongGrid songs={state.songs} />
            ) : (
              <Loading />
            )}
          </section>
        );
      })}
    </div>
  );
}
