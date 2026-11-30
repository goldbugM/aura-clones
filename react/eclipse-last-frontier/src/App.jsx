import EclipsePage from './components/EclipsePage.jsx';
import EclipseRuntime from './components/EclipseRuntime.jsx';
import { useAnchorClicks } from './hooks/useAnchorClicks.js';

export default function App() {
  useAnchorClicks();
  return (
    <>
      <EclipsePage />
      <EclipseRuntime />
    </>
  );
}
