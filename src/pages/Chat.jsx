import React, { useState } from 'react';
import Sidebar from '../components/Sidebar.jsx';
import ChatWindow from '../components/ChatWindow.jsx';
import MessageInput from '../components/MessageInput.jsx';
import SettingsModal from '../components/SettingsModal.jsx'; // New Component
import ProfileModal from '../components/ProfileModal.jsx'; // New Component
import { useChatList } from '../hooks/useChatList.js'; // New Hook
import { useChat } from '../hooks/useChat';
import '../styles/chat.css';

const Chat = ({ user }) => {
  if (!user) return null;

  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const { chats, deleteChat } = useChatList();

  // Default to a new session if no history, or keep current one.
  // We'll initialize with a timestamp-based ID for a "Start Fresh" experience always, 
  // or you could load the most recent chat: chats.length > 0 ? chats[0].id : ...
  const [currentChatId, setCurrentChatId] = useState(() => "session_" + Date.now());

  const { messages, sendMessage, loading } = useChat(currentChatId);

  const startNewChat = () => {
    setCurrentChatId("session_" + Date.now());
  };

  const handleSelectChat = (id) => {
    setCurrentChatId(id);
  };

  const handleDeleteChat = async (id, e) => {
    e.stopPropagation(); // Prevent clicking the item itself
    await deleteChat(id);
    // If we deleted the active chat, switch to new chat or the next available one
    if (id === currentChatId) {
      startNewChat();
    }
  };

  return (
    <div className="dashboard">
      {/* Sidebar now controls the modal state */}
      <Sidebar
        user={user}
        startNewChat={startNewChat}
        openSettings={() => setIsSettingsOpen(true)}
        openProfile={() => setIsProfileOpen(true)}
        chats={chats}
        currentChatId={currentChatId}
        onSelectChat={handleSelectChat}
        onDeleteChat={handleDeleteChat}
      />

      <main className="chat-container">
        <ChatWindow messages={messages} loading={loading} />

        <div className="input-area" style={{
          padding: '20px',
          backgroundColor: 'var(--bg-dark)',
          borderTop: '1px solid var(--border-color)'
        }}>
          <MessageInput onSend={sendMessage} disabled={loading} />
          <div className="system-status" style={{ textAlign: 'center', fontSize: '12px', marginTop: '10px', opacity: 0.6 }}>
            MARVAS can make mistakes. Verify important info.
          </div>
        </div>
      </main>

      {/* Pro Version Settings Modal */}
      <SettingsModal
        isOpen={isSettingsOpen}
        onClose={() => setIsSettingsOpen(false)}
      />

      {/* User Profile Modal */}
      <ProfileModal
        isOpen={isProfileOpen}
        onClose={() => setIsProfileOpen(false)}
        user={user}
      />
    </div>
  );
};

export default Chat;