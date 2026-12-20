import { useState } from 'react';
import { Outlet, useNavigate } from 'react-router-dom';
import TitleBar from './TitleBar.jsx';
import ActivityBar from './ActivityBar.jsx';
import StatusBar from './StatusBar.jsx';
import ConfirmDialog from '../ui/ConfirmDialog.jsx';
import { LiveMetricsProvider } from '../../context/LiveMetricsContext.jsx';
import { WorkspaceProvider } from '../../context/WorkspaceContext.jsx';
import { useWorkspace } from '../../context/workspaceContext.js';
import './layout.css';

/** Frame for every signed-in page. Pages read `requestLogout` through useOutletContext(). */
export default function AppShell() {
  return (
    <WorkspaceProvider>
      <AppShellContent />
    </WorkspaceProvider>
  );
}

function AppShellContent() {
  const navigate = useNavigate();
  const { loading, error, refresh } = useWorkspace();
  const [confirming, setConfirming] = useState(false);

  const requestLogout = () => setConfirming(true);
  const confirmLogout = () => {
    navigate('/signed-out', { replace: true });
  };

  if (loading) {
    return <main className="workspace-state" role="status">Loading workspace…</main>;
  }

  if (error) {
    return (
      <main className="workspace-state" role="alert">
        <p>Unable to load the workspace: {error}</p>
        <button type="button" onClick={refresh}>Try again</button>
      </main>
    );
  }

  return (
    <LiveMetricsProvider>
      <div className="shell">
        <TitleBar onLogout={requestLogout} />
        <div className="shell__body">
          <ActivityBar onLogout={requestLogout} />
          <main className="shell__main">
            <Outlet context={{ requestLogout }} />
          </main>
        </div>
        <StatusBar />
        {confirming && (
          <ConfirmDialog
            title="Log out of CollabCode?"
            message="You will end your current session."
            confirmLabel="Log out"
            onConfirm={confirmLogout}
            onCancel={() => setConfirming(false)}
          />
        )}
      </div>
    </LiveMetricsProvider>
  );
}
