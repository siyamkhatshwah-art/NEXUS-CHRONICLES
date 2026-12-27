import { lazy, Suspense, useEffect } from "react";
import { BrowserRouter, Route, Routes, useNavigate } from "react-router-dom";
import { Layout } from "./components/Layout";
import { RouteMeta } from "./components/RouteMeta";
import { ArchiveDetailPage } from "./pages/ArchiveDetailPage";
import { ArchivePage } from "./pages/ArchivePage";
import { ChapterZeroPage } from "./pages/ChapterZeroPage";
import { CharacterDetailPage } from "./pages/CharacterDetailPage";
import { CharactersPage } from "./pages/CharactersPage";
import { HomePage } from "./pages/HomePage";
import { EpisodePage } from "./pages/EpisodePage";
import { StoryPage } from "./pages/StoryPage";
import { SystemsPage } from "./pages/SystemsPage";
import { TimelinePage } from "./pages/TimelinePage";
import { TrailersPage } from "./pages/TrailersPage";
import { WorldsPage } from "./pages/WorldsPage";
import { OverturePage } from "./pages/OverturePage";
import { WitnessPassPage } from "./pages/WitnessPassPage";
import { PressPage } from "./pages/PressPage";
import { NotFoundPage } from "./pages/NotFoundPage";
import { routerBasename } from "./lib/asset";

const ExperiencePage = lazy(() => import("./pages/ExperiencePage"));

function HashOvertureRedirect() {
  const navigate = useNavigate();
  useEffect(() => {
    if (window.location.hash === "#/overture") navigate("/overture", { replace: true });
    if (window.location.hash === "#/experience") navigate("/experience", { replace: true });
  }, [navigate]);
  return null;
}

export function App() {
  return (
    <BrowserRouter basename={routerBasename()}>
      <HashOvertureRedirect />
      <RouteMeta />
      <Routes>
        <Route path="/overture" element={<OverturePage />} />
        <Route
          path="/experience"
          element={
            <Suspense fallback={<div className="exp-loading" />}>
              <ExperiencePage />
            </Suspense>
          }
        />
        <Route path="/login" element={<WitnessPassPage />} />
        <Route path="/witness-pass" element={<WitnessPassPage />} />
        <Route element={<Layout />}>
          <Route path="/" element={<HomePage />} />
          <Route path="/characters" element={<CharactersPage />} />
          <Route path="/characters/:id" element={<CharacterDetailPage />} />
          <Route path="/worlds" element={<WorldsPage />} />
          <Route path="/timeline" element={<TimelinePage />} />
          <Route path="/systems" element={<SystemsPage />} />
          <Route path="/archive" element={<ArchivePage />} />
          <Route path="/archive/:id" element={<ArchiveDetailPage />} />
          <Route path="/story" element={<StoryPage />} />
          <Route path="/story/s3-ep01" element={<EpisodePage />} />
          <Route path="/trailers" element={<TrailersPage />} />
          <Route path="/press" element={<PressPage />} />
          <Route path="/chapter-0" element={<ChapterZeroPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
