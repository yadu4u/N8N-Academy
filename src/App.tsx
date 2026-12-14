import { HashRouter, Route, Routes } from 'react-router-dom';
import { Layout } from './components/Layout';
import { useProgress } from './hooks/useProgress';
import { HomePage } from './pages/HomePage';
import { LearnPage } from './pages/LearnPage';
import { SandboxPage } from './pages/SandboxPage';
import { ProjectsPage } from './pages/ProjectsPage';
import { ProjectDetailPage } from './pages/ProjectDetailPage';
import { GlossaryPage } from './pages/GlossaryPage';

export function App() {
  const {
    progress,
    toggleModuleComplete,
    markQuizPassed,
    toggleProjectStep,
    toggleProjectComplete,
  } = useProgress();

  return (
    <HashRouter>
      <Routes>
        <Route
          path="/"
          element={
            <Layout progress={progress}>
              <HomePage />
            </Layout>
          }
        />
        <Route
          path="/learn"
          element={
            <Layout progress={progress} pageTitle="Foundations">
              <LearnPage
                progress={progress}
                onToggleComplete={toggleModuleComplete}
                onQuizPass={markQuizPassed}
              />
            </Layout>
          }
        />
        <Route
          path="/sandbox"
          element={
            <Layout progress={progress} pageTitle="Visual Sandbox">
              <SandboxPage />
            </Layout>
          }
        />
        <Route
          path="/projects"
          element={
            <Layout progress={progress} pageTitle="Practical Projects">
              <ProjectsPage progress={progress} />
            </Layout>
          }
        />
        <Route
          path="/projects/:slug"
          element={
            <Layout progress={progress} pageTitle="Project Guide">
              <ProjectDetailPage
                progress={progress}
                onToggleStep={toggleProjectStep}
                onToggleComplete={toggleProjectComplete}
              />
            </Layout>
          }
        />
        <Route
          path="/glossary"
          element={
            <Layout progress={progress} pageTitle="Plain-English Glossary">
              <GlossaryPage />
            </Layout>
          }
        />
      </Routes>
    </HashRouter>
  );
}

export default App;
