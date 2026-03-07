import Recs from "./components/Recs";
import RepoSearch from "./components/RepoSearch";
import ErrorBoundary from "./components/ErrorBoundary";
function App() {
  return (
    <div>
      <RepoSearch />
      <ErrorBoundary>
        <Recs />
      </ErrorBoundary>
    </div>
  );
}

export default App;
