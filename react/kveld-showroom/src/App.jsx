import KveldPage from './components/KveldPage.jsx';
import KveldRuntime from './components/KveldRuntime.jsx';
import { useAnchorClicks } from './hooks/useAnchorClicks.js';

export default function App() {
  useAnchorClicks();
  return (
    <>
      <KveldPage />
      <KveldRuntime />
    </>
  );
}
