import React from 'react';
import { useAuth } from './hooks/useAuth';
import Login from './pages/Login';
import Chat from './pages/Chat';

function App() {
  const { user, loading } = useAuth();

  // This handles the blinking text you see on refresh
  if (loading) {
    return (
      <div style={{
        height: '100vh',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        background: '#09090b',
        color: '#ff4b4b'
      }}>
        <h2 style={{ letterSpacing: '2px', fontWeight: 'bold' }}>INITIALIZING NEURAL LINK...</h2>
      </div>
    );
  }

  // If Firebase finds a logged-in user, show Chat. Otherwise, show Login.
  try {
    return user ? <Chat user={user} /> : <Login />;
  } catch (err) {
    return <div style={{ color: 'white', padding: 50 }}>CRITICAL RENDER FAILURE: {err.message}</div>;
  }
}

export default App;