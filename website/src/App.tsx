import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Layout } from "./components/Layout";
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

export function App() {
  return (
    <BrowserRouter>
      <Routes>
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
          <Route path="/chapter-0" element={<ChapterZeroPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
