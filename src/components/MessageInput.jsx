import React, { useState } from 'react';
import { Send } from 'lucide-react';
import '../styles/chat.css'; // Reusing styles we set earlier

const MessageInput = ({ onSend, disabled }) => {
  const [text, setText] = useState('');
  const textareaRef = React.useRef(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (text.trim() && !disabled) {
      onSend(text);
      setText('');
      // Reset height
      if (textareaRef.current) {
        textareaRef.current.style.height = 'auto';
      }
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit(e);
    }
  };

  const handleChange = (e) => {
    setText(e.target.value);
    // Auto-resize
    e.target.style.height = 'auto';
    e.target.style.height = `${e.target.scrollHeight}px`;
  };

  return (
    <form className="input-container" onSubmit={handleSubmit}>
      <textarea
        ref={textareaRef}
        className="chat-input"
        placeholder="Message MARVAS..."
        value={text}
        onChange={handleChange}
        onKeyDown={handleKeyDown}
        disabled={disabled}
        rows={1}
      />
      <button
        type="submit"
        className={`send-btn ${text.trim() ? 'active' : ''}`}
        disabled={!text.trim() || disabled}
      >
        <Send size={18} />
      </button>
    </form>
  );
};

export default MessageInput;