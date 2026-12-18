import React, { useState } from 'react';
import './AuthPage.css';
import { auth, googleProvider, db } from '../firebase/firebase';
import {
  signInWithPopup,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
} from 'firebase/auth';
import { setDoc, doc, serverTimestamp } from 'firebase/firestore';

export default function AuthPage({ onClose }) {
  const [tab, setTab] = useState('signin');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const getAuthMessage = (e) => {
    if (e?.code && e.code.includes('auth/invalid')) {
      return 'invalid-credential';
    }
    if (e?.code) {
      return e.code;
    }
    return e?.message || 'Authentication failed';
  };

  const handleGoogle = async () => {
    setLoading(true);
    setError('');
    try {
      const result = await signInWithPopup(auth, googleProvider);
      const user = result.user;
      await setDoc(doc(db, 'users', user.uid), {
        uid: user.uid,
        name: user.displayName,
        email: user.email,
        photo: user.photoURL,
        lastLogin: serverTimestamp(),
      }, { merge: true });
      onClose && onClose();
    } catch (e) {
      console.error(e);
      setError(getAuthMessage(e));
    } finally {
      setLoading(false);
    }
  };

  const handleSignUp = async () => {
    if (!email || !password || !name) return setError('Please fill all fields');
    setLoading(true);
    setError('');
    try {
      const res = await createUserWithEmailAndPassword(auth, email, password);
      const user = res.user;
      await setDoc(doc(db, 'users', user.uid), {
        uid: user.uid,
        name,
        email,
        photo: user.photoURL || null,
        createdAt: serverTimestamp(),
      });
      onClose && onClose();
    } catch (e) {
      console.error(e);
      setError(getAuthMessage(e));
    } finally {
      setLoading(false);
    }
  };

  const handleSignIn = async () => {
    if (!email || !password) return setError('Please enter email and password');
    setLoading(true);
    setError('');
    try {
      await signInWithEmailAndPassword(auth, email, password);
      onClose && onClose();
    } catch (e) {
      console.error(e);
      setError(getAuthMessage(e));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-body">
        <div className="auth-quote">Creating a Safer Digital World for Everyone.</div>
        <h1 className="hero">Digital Shield</h1>
        <div className="auth-box">
          <div className="tabs">
            <button className={tab === 'signin' ? 'active' : ''} onClick={() => setTab('signin')}>Sign In</button>
            <button className={tab === 'signup' ? 'active' : ''} onClick={() => setTab('signup')}>Sign Up</button>
          </div>

          {error && <div className="auth-error">{error}</div>}

          {tab === 'signup' ? (
            <div className="form">
              <input placeholder="Full name" value={name} onChange={e => setName(e.target.value)} />
              <input placeholder="Email" value={email} onChange={e => setEmail(e.target.value)} />
              <input placeholder="Password" type="password" value={password} onChange={e => setPassword(e.target.value)} />
              <button onClick={handleSignUp} disabled={loading}>{loading ? 'Creating...' : 'Create account'}</button>
            </div>
          ) : (
            <div className="form">
              <input placeholder="Email" value={email} onChange={e => setEmail(e.target.value)} />
              <input placeholder="Password" type="password" value={password} onChange={e => setPassword(e.target.value)} />
              <button onClick={handleSignIn} disabled={loading}>{loading ? 'Signing in...' : 'Sign in'}</button>
            </div>
          )}

          <div className="divider">or</div>
          <button className="google" onClick={handleGoogle} disabled={loading} aria-label="Continue with Google">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 533.5 544.3" width="18" height="18" aria-hidden="true">
              <path fill="#4285f4" d="M533.5 278.4c0-17.4-1.6-34.2-4.7-50.4H272v95.5h147.1c-6.3 34.1-25 62.9-53.2 82v68.1h85.9c50.2-46.3 80.7-114.6 80.7-195.2z"/>
              <path fill="#34a853" d="M272 544.3c72.6 0 133.6-24.1 178.1-65.6l-85.9-68.1c-23.9 16-54.6 25.6-92.2 25.6-70.9 0-131-47.9-152.4-112.3H32.1v70.6C76.5 492.1 168.6 544.3 272 544.3z"/>
              <path fill="#fbbc04" d="M119.6 323.9c-10.7-31.9-10.7-66.3 0-98.2V155.1H32.1c-38.6 77.4-38.6 169.9 0 247.3l87.5-78.5z"/>
              <path fill="#ea4335" d="M272 109.7c39.4 0 74.7 13.6 102.6 40.2l76.9-76.9C405.6 24 344.6 0 272 0 168.6 0 76.5 52.2 32.1 132.4l87.5 70.6C141 157.6 201.1 109.7 272 109.7z"/>
            </svg>
            <span>Continue with Google</span>
          </button>
        </div>
      </div>
    </div>
  );
}
