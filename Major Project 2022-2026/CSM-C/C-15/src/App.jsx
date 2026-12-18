import React, { useState, useEffect } from 'react';
import Chatbot from "./components/Chatbot";
import ReportForm from './components/ReportForm';
import SafetyTips from './components/SafetyTips';
import AuthPage from './components/AuthPage';
import './App.css'; // Import external CSS
import { auth } from './firebase/firebase';
import { signOut } from 'firebase/auth';

function App() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const unsubscribe = auth.onAuthStateChanged((u) => {
      setUser(u);
    });
    return () => unsubscribe();
  }, []);

  if (!user) {
    return <AuthPage />;
  }

  return (
    <div className="container">
      <header className="header">
        <h1>Digital Shield</h1>
        <p className="subtitle">
          Empowering women through awareness, protection, and support
        </p>

        <div className="auth">
          <div className="user-area">
            <span style={{ marginRight: 12 }}>Hello, {user.displayName || user.email}</span>
            <button onClick={async () => { await signOut(auth); }}>Sign out</button>
          </div>
        </div>
      </header>

      <main className="mainContent">
        <section className="section">
          <SafetyTips />
        </section>

        <section className="section">
          <Chatbot />
        </section>

        <section className="section">
          <ReportForm />
        </section>
      </main>

      <footer className="footer">
        <small>© 2025 Digital Shield. All rights reserved.</small>
      </footer>
    </div>
  );
}

export default App;
