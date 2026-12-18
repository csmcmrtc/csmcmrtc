import React, { useState, useEffect } from 'react';
import './Chatbot.css';

const GROQ_API_KEY = import.meta.env.VITE_GROQ_API_KEY;

const WELCOME_MESSAGE = {
  bot: "Hello! I'm SUM80, your digital safety assistant. I'm here to help you with online safety, cybersecurity, and digital well-being. How can I assist you today?"
};

export default function Chatbot() {
  const [userMessage, setUserMessage] = useState('');
  const [chat, setChat] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [isChatOpen, setIsChatOpen] = useState(false);

  useEffect(() => {
    if (isChatOpen && chat.length === 0) {
      setChat([WELCOME_MESSAGE]);
    }
  }, [isChatOpen]);

  const sendMessage = async () => {
    const message = userMessage.trim();
    if (!message) return;

    if (!GROQ_API_KEY) {
      const msg = 'API key is not configured. Please add VITE_GROQ_API_KEY to your .env file.';
      console.error(msg);
      setError(msg);
      return;
    }

    setIsLoading(true);
    setError('');

    try {
      setChat(prev => [...prev, { user: message, bot: '...' }]);
      setUserMessage('');

      const response = await fetch("https://api.groq.com/openai/v1/chat/completions", {
        method: "POST",
        headers: {
          "Authorization": `Bearer ${GROQ_API_KEY}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          model: "llama-3.3-70b-versatile",
          messages: [
            { role: "system", content: "You are a helpful assistant specializing in online safety, online harassment, and digital well-being. Provide practical advice and guidance for staying safe online." },
            { role: "user", content: message }
          ],
        }),
      });

      if (!response.ok) {
        const text = await response.text().catch(() => response.statusText || '');
        throw new Error(`API responded with status ${response.status}: ${text}`);
      }

      const data = await response.json();
      const botMessage = data?.choices?.[0]?.message?.content;

      if (!botMessage) {
        throw new Error('No message returned from API.');
      }

      setChat(prev => prev.slice(0, -1).concat({ user: message, bot: botMessage }));
    } catch (error) {
      setError(`Failed to get response from chatbot: ${error.message || error}`);
      setChat(prev => prev.slice(0, -1));
      console.error("Error fetching chatbot response:", error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className={`chatbot-wrapper ${isChatOpen ? 'open' : ''}`}>
      {!isChatOpen ? (
        <button 
          className="chatbot-button"
          onClick={() => setIsChatOpen(true)}
        >
          <span className="chatbot-button-text">Chat Support</span>
        </button>
      ) : (
        <div className="chatbot-container">
          <div className="chatbot-header">
            <h2>Chatbot Support</h2>
            <button 
              className="close-button"
              onClick={() => setIsChatOpen(false)}
            >
              ×
            </button>
          </div>
          <div className="chat-window">
            {chat.map((c, idx) => (
              <div key={idx} className="chat-message">
                {c.user && <p className="user-message"><b>You:</b> {c.user}</p>}
                {c.bot && <p className="bot-message"><b>SUM80:</b> {c.bot}</p>}
              </div>
            ))}
            {error && <div className="error-message">{error}</div>}
          </div>
          <div className="chat-input">
            <input
              type="text"
              value={userMessage}
              placeholder="Type your message..."
              onChange={(e) => setUserMessage(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && !isLoading && sendMessage()}
              disabled={isLoading}
            />
            <button onClick={sendMessage} disabled={isLoading}>
              {isLoading ? 'Sending...' : 'Send'}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
