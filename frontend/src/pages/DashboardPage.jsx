import { useEffect, useState } from 'react';
import { getApiErrorMessage } from '../api/authApi';
import { getNotes } from '../api/notesApi';
import { useAuth } from '../context/auth-context';

function getContentPreview(content) {
  if (typeof content !== 'string' || content.trim().length === 0) {
    return 'No content preview available.';
  }

  const parsedContent = new DOMParser().parseFromString(content, 'text/html');
  const preview = (parsedContent.body.textContent || '').replace(/\s+/g, ' ').trim();

  if (!preview) {
    return 'No content preview available.';
  }

  return preview.length > 180 ? `${preview.slice(0, 180)}…` : preview;
}

export function DashboardPage({ onNavigate }) {
  const { user, logout } = useAuth();
  const [logoutError, setLogoutError] = useState('');
  const [isLoggingOut, setIsLoggingOut] = useState(false);
  const [notes, setNotes] = useState([]);
  const [isLoadingNotes, setIsLoadingNotes] = useState(true);
  const [notesError, setNotesError] = useState('');

  useEffect(() => {
    let isCurrent = true;

    getNotes()
      .then((data) => {
        if (isCurrent) {
          setNotes(Array.isArray(data?.notes) ? data.notes : []);
        }
      })
      .catch((error) => {
        if (isCurrent) {
          setNotesError(
            getApiErrorMessage(error, 'Unable to load your notes right now.')
          );
        }
      })
      .finally(() => {
        if (isCurrent) {
          setIsLoadingNotes(false);
        }
      });

    return () => {
      isCurrent = false;
    };
  }, []);

  async function handleLogout() {
    if (isLoggingOut) {
      return;
    }

    setIsLoggingOut(true);
    setLogoutError('');

    try {
      await logout();
      onNavigate('/', {
        notice: 'You have been signed out.',
        replace: true,
      });
    } catch (error) {
      setLogoutError(
        getApiErrorMessage(error, 'Unable to sign out right now. Please retry.')
      );
    } finally {
      setIsLoggingOut(false);
    }
  }

  function handleNavClick(event, path) {
    if (
      event.defaultPrevented ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey
    ) {
      return;
    }
    event.preventDefault();
    onNavigate(path);
  }

  return (
    <div className="home-shell">
      <header className="topbar">
        <div className="brand-mark">
          <span className="brand-dot" aria-hidden="true" />
          <span className="brand-name">Folio Notes</span>
        </div>

        <nav className="topbar-actions" aria-label="Account navigation">
          <a
            href="/"
            className="btn btn-ghost"
            onClick={(event) => handleNavClick(event, '/')}
          >
            Home
          </a>
          <div className="user-pill">
            <span className="user-pill-name">{user.fullName}</span>
            <span className="user-pill-email">{user.email}</span>
          </div>
          <button
            type="button"
            className="btn btn-secondary"
            onClick={handleLogout}
            disabled={isLoggingOut}
          >
            {isLoggingOut ? 'Signing out...' : 'Sign out'}
          </button>
        </nav>
      </header>

      <main className="home-main">
        {logoutError && (
          <div className="alert alert-error" role="alert">
            {logoutError}
          </div>
        )}

        <section className="workspace-card">
          <p className="auth-eyebrow">Dashboard</p>
          <h1 className="workspace-title">Welcome, {user.fullName}</h1>
          <p className="workspace-copy">
            Your session is active for <strong>{user.email}</strong>. Your
            personal Notes workspace is connected and ready for the next stage.
          </p>
        </section>

        <h2 className="workspace-title">Your notes</h2>
        {isLoadingNotes && <p role="status">Loading notes…</p>}
        {notesError && (
          <div className="alert alert-error" role="alert">
            {notesError}
          </div>
        )}
        {!isLoadingNotes && !notesError && notes.length === 0 && (
          <p>You don’t have any notes yet.</p>
        )}
        {notes.map((note) => (
          <article className="workspace-card" key={note.id}>
            <h3 className="workspace-title">{note.title}</h3>
            <p className="workspace-copy">
              {getContentPreview(note.content)}
            </p>
          </article>
        ))}
      </main>
    </div>
  );
}
