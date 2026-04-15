interface LoggedInUser {
  username?: string;
  email?: string;
  fullname?: string;
}

interface SuccessPageProps {
  user: LoggedInUser | null;
  onLogout: () => void;
  loggingOut?: boolean;
  logoutError?: string | null;
}

function SuccessPage({ user, onLogout, loggingOut, logoutError }: SuccessPageProps) {
  const displayName = user?.fullname || user?.username || user?.email || 'there';

  return (
    <div
      style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: '#f5f5f5',
        padding: '16px',
        fontFamily: 'system-ui, sans-serif',
      }}
    >
      <div
        style={{
          width: '100%',
          maxWidth: '360px',
          background: '#fff',
          border: '1px solid #e5e5e5',
          borderRadius: '8px',
          padding: '24px',
          textAlign: 'center',
        }}
      >
        <h1 style={{ fontSize: '20px', margin: '0 0 8px' }}>Welcome, {displayName}</h1>
        <p style={{ color: '#666', margin: '0 0 20px' }}>You are signed in.</p>

        {user?.email && (
          <p style={{ color: '#333', margin: '0 0 20px', fontSize: '14px' }}>
            {user.email}
          </p>
        )}

        {logoutError && (
          <p style={{ color: '#c00', margin: '0 0 12px', fontSize: '14px' }}>
            {logoutError}
          </p>
        )}

        <button
          type="button"
          onClick={onLogout}
          disabled={loggingOut}
          style={{
            width: '100%',
            padding: '10px 16px',
            background: loggingOut ? '#999' : '#111',
            color: '#fff',
            border: 'none',
            borderRadius: '6px',
            cursor: loggingOut ? 'not-allowed' : 'pointer',
            fontSize: '14px',
          }}
        >
          {loggingOut ? 'Signing out…' : 'Sign out'}
        </button>
      </div>
    </div>
  );
}

export default SuccessPage;
