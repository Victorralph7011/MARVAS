import React, { useEffect, useRef } from 'react';
import { Bot, User } from 'lucide-react';
import '../styles/chat.css';

const ChatWindow = ({ messages, loading }) => {
  const bottomRef = useRef(null);

  // 1. Auto-scroll: Jump to the bottom whenever a new message arrives
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, loading]);

  // 2. Empty State: Show the big "MARVAS" logo if there are no messages yet
  if (!messages || messages.length === 0) {
    return (
      <div className="chat-window" style={{
        display: 'flex', 
        flexDirection: 'column',
        justifyContent: 'center', 
        alignItems: 'center',
        height: '100%' 
      }}>
        <h1 style={{
          fontSize: '4rem', 
          background: 'linear-gradient(to right, #ff9a9e, #ff4b4b)', 
          WebkitBackgroundClip: 'text', 
          WebkitTextFillColor: 'transparent',
          margin: 0
        }}>MARVAS</h1>
        <p className="system-status">System Online. Capable of 2.5 Logic.</p>
      </div>
    );
  }

  // 3. Active Chat State: Render the list of message bubbles
  return (
    <div className="chat-window">
      {messages.map((msg) => (
        <div key={msg.id} className={`message-row ${msg.sender}`}>
          {/* Avatar Icon */}
          <div className={`avatar ${msg.sender}`}>
            {msg.sender === 'marvas' ? <Bot size={20}/> : <User size={20}/>}
          </div>
          
          {/* Message Text */}
          <div className="message-content">
            {msg.text}
          </div>
        </div>
      ))}
      
      {/* Typing Indicator (Only shows when AI is thinking) */}
      {loading && (
        <div className="typing-indicator">
          MARVAS is processing...
        </div>
      )}
      
      {/* Invisible element to anchor the scroll to the bottom */}
      <div ref={bottomRef} />
    </div>
  );
};

export default ChatWindow;