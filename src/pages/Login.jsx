import React, { useState } from 'react';
import { loginWithGoogle, loginWithEmail, registerWithEmail } from '../firebase/auth';
import '../styles/login.css';
import { ShieldCheck, Mail, Lock, User } from 'lucide-react'; 

const Login = () => {
  const [isSignUp, setIsSignUp] = useState(false); // Toggle state
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    
    try {
      if (isSignUp) {
        await registerWithEmail(email, password, name);
      } else {
        await loginWithEmail(email, password);
      }
    } catch (err) {
      setError(err.message.replace("Firebase: ", ""));
    }
  };

  return (
    <div className="login-container">
      <h1 className="brand-title">MARVAS</h1>
      
      <div className="system-status">
        <span>System Online. Capable of 2.5 Logic.</span>
      </div>

      <div className="auth-card" style={{
        background: 'var(--bg-card)',
        padding: '2rem',
        borderRadius: '16px',
        border: '1px solid var(--border-color)',
        width: '100%',
        maxWidth: '400px',
        marginTop: '2rem'
      }}>
        
        {/* Error Message Display */}
        {error && <div style={{color: '#ff4b4b', marginBottom: '1rem', fontSize: '0.9rem'}}>{error}</div>}

        <form onSubmit={handleSubmit} style={{display: 'flex', flexDirection: 'column', gap: '1rem'}}>
          
          {/* Name Field (Only for Sign Up) */}
          {isSignUp && (
            <div className="input-group">
              <User size={18} color="#71717a"/>
              <input 
                type="text" 
                placeholder="Operative Name" 
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </div>
          )}

          <div className="input-group">
            <Mail size={18} color="#71717a"/>
            <input 
              type="email" 
              placeholder="Email Address" 
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div className="input-group">
            <Lock size={18} color="#71717a"/>
            <input 
              type="password" 
              placeholder="Password" 
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          <button type="submit" className="login-btn full-width">
            {isSignUp ? 'Initialize New Protocol' : 'Access System'}
          </button>
        </form>

        <div className="divider">OR</div>

        <button onClick={loginWithGoogle} className="login-btn google-btn">
          <ShieldCheck size={20} color="#ff4b4b" />
          <span>Continue with Gmail</span>
        </button>

        <p style={{marginTop: '1.5rem', fontSize: '0.9rem', color: '#a1a1aa'}}>
          {isSignUp ? "Already have access? " : "New to MARVAS? "}
          <span 
            onClick={() => setIsSignUp(!isSignUp)} 
            style={{color: '#ff4b4b', cursor: 'pointer', fontWeight: 'bold'}}
          >
            {isSignUp ? "Login here" : "Register Protocol"}
          </span>
        </p>
      </div>
    </div>
  );
};

export default Login;