import React, { useState } from 'react';
import { auth, googleProvider, db } from '../firebase/firebase';
import { signInWithPopup } from 'firebase/auth';
import { doc, setDoc } from 'firebase/firestore';

function Login() {
  const [loading, setLoading] = useState(false);

  const handleGoogleLogin = async () => {
    setLoading(true);
    try {
      const result = await signInWithPopup(auth, googleProvider);
      const user = result.user;

      // Save or update user record in Firestore
      await setDoc(
        doc(db, 'users', user.uid),
        {
          uid: user.uid,
          name: user.displayName,
          email: user.email,
          photo: user.photoURL,
          lastLogin: new Date(),
        },
        { merge: true }
      );

      alert(`Welcome ${user.displayName}`);
    } catch (error) {
      console.error('Google sign-in error:', error);
      alert('Login failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <h2>Digital Shield Login</h2>
      <button onClick={handleGoogleLogin} disabled={loading}>
        {loading ? 'Signing in...' : 'Continue with Google'}
      </button>
    </div>
  );
}

export default Login;
