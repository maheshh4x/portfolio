import React, { useState, useEffect, useRef } from 'react';

const Chatbot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([{ sender: 'bot', text: 'Hi Mahesh! I am your portfolio AI assistant. How can I help you today?' }]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  const handleSend = (e) => {
    e.preventDefault();
    if (!input.trim()) return;
    
    setMessages(prev => [...prev, { sender: 'user', text: input }]);
    setInput('');
    setIsTyping(true);

    // Mock LLM Response
    setTimeout(() => {
      const responses = [
        "That's an interesting question! Mahesh is highly skilled in Python and JavaScript.",
        "Based on Mahesh's resume, he has built a Mental Health Chatbot using LLMs!",
        "Mahesh's CGPA is 8.0/10 from VVIT University.",
        "As an AI, I can confidently say Mahesh's portfolio is looking amazing today."
      ];
      const reply = responses[Math.floor(Math.random() * responses.length)];
      setMessages(prev => [...prev, { sender: 'bot', text: reply }]);
      setIsTyping(false);
    }, 1500);
  };

  return (
    <>
      {/* Chat Icon / Bubble */}
      {!isOpen && (
        <button 
          onClick={() => setIsOpen(true)}
          style={{
            position: 'fixed', bottom: '2rem', right: '2rem',
            width: '60px', height: '60px', borderRadius: '50%',
            background: 'linear-gradient(135deg, var(--primary), var(--secondary))',
            border: 'none', cursor: 'pointer', zIndex: 1000,
            boxShadow: '0 0 20px rgba(0, 229, 255, 0.4)',
            color: '#fff', fontSize: '24px',
            animation: 'float 4s infinite, pulse-glow 3s infinite'
          }}
        >
          🤖
        </button>
      )}

      {/* Chat Window */}
      {isOpen && (
        <div className="glass-panel" style={{
          position: 'fixed', bottom: '2rem', right: '2rem',
          width: '350px', height: '500px', zIndex: 1000,
          display: 'flex', flexDirection: 'column',
          boxShadow: '0 10px 40px rgba(0,0,0,0.5)',
          overflow: 'hidden', border: '1px solid var(--primary)'
        }}>
          {/* Header */}
          <div style={{ background: 'rgba(0,0,0,0.4)', padding: '1rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid var(--surface-border)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <span style={{ fontSize: '20px' }}>🤖</span>
              <strong style={{ color: 'var(--text-main)' }}>AI Assistant</strong>
            </div>
            <button onClick={() => setIsOpen(false)} style={{ background: 'transparent', border: 'none', color: 'var(--text-muted)', cursor: 'pointer', fontSize: '18px' }}>✕</button>
          </div>

          {/* Messages */}
          <div style={{ flex: 1, padding: '1rem', overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {messages.map((msg, i) => (
              <div key={i} style={{ alignSelf: msg.sender === 'user' ? 'flex-end' : 'flex-start', maxWidth: '80%' }}>
                <div style={{
                  background: msg.sender === 'user' ? 'linear-gradient(135deg, var(--primary), var(--secondary))' : 'rgba(255,255,255,0.05)',
                  padding: '0.8rem 1rem', borderRadius: '12px',
                  border: msg.sender === 'bot' ? '1px solid var(--surface-border)' : 'none',
                  color: '#fff', fontSize: '0.9rem', lineHeight: '1.4'
                }}>
                  {msg.text}
                </div>
              </div>
            ))}
            {isTyping && (
              <div style={{ alignSelf: 'flex-start', background: 'rgba(255,255,255,0.05)', padding: '0.8rem 1rem', borderRadius: '12px', border: '1px solid var(--surface-border)', color: 'var(--text-muted)', fontSize: '0.9rem' }}>
                <span className="animate-pulse">Typing...</span>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Input Area */}
          <form onSubmit={handleSend} style={{ display: 'flex', borderTop: '1px solid var(--surface-border)' }}>
            <input 
              type="text" 
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask me anything..." 
              style={{ flex: 1, background: 'rgba(0,0,0,0.3)', border: 'none', padding: '1rem', color: '#fff', outline: 'none' }} 
            />
            <button type="submit" style={{ background: 'var(--surface-border)', border: 'none', padding: '0 1.5rem', color: '#fff', cursor: 'pointer', transition: 'background 0.3s' }} onMouseOver={(e) => e.target.style.background = 'var(--primary)'} onMouseOut={(e) => e.target.style.background = 'var(--surface-border)'}>
              Send
            </button>
          </form>
        </div>
      )}
    </>
  );
};

export default Chatbot;
