import React from 'react';
import { Plus, MessageSquare, Settings, LogOut, Trash2 } from 'lucide-react';
import { auth } from '../firebase/config';

const Sidebar = ({ user, startNewChat, openSettings, openProfile, chats = [], currentChatId, onSelectChat, onDeleteChat }) => {
  return (
    <aside className="sidebar">
      <button onClick={startNewChat} className="new-chat-btn">
        <Plus size={18} />
        <span>New Chat</span>
      </button>

      <div className="history-list">
        <span className="system-status" style={{ fontSize: '0.75rem', marginBottom: '10px', display: 'block' }}>RECENT</span>
        {chats.map((chat) => (
          <div
            key={chat.id}
            className={`history-item ${currentChatId === chat.id ? 'active' : ''}`}
            onClick={() => onSelectChat(chat.id)}
            style={{ position: 'relative' }} // For positioning delete button
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', overflow: 'hidden', flex: 1 }}>
              <MessageSquare size={16} />
              <span style={{
                whiteSpace: 'nowrap',
                overflow: 'hidden',
                textOverflow: 'ellipsis'
              }}>
                {chat.title || "New Chat"}
              </span>
            </div>

            <button
              className="delete-chat-btn"
              onClick={(e) => onDeleteChat(chat.id, e)}
              title="Delete Chat"
            >
              <Trash2 size={14} />
            </button>
          </div>
        ))}
        {chats.length === 0 && (
          <div style={{ padding: '10px', color: 'var(--text-secondary)', fontSize: '0.9rem', fontStyle: 'italic' }}>
            No active logs.
          </div>
        )}
      </div>

      <div className="sidebar-footer">
        <div
          className="user-profile"
          onClick={openProfile}
          style={{ cursor: 'pointer', transition: 'background 0.2s', borderRadius: '6px' }}
          title="View Profile"
        >
          <div className="user-avatar">
            {user?.photoURL ? (
              <img src={user.photoURL} alt="User" style={{ width: '100%', height: '100%', borderRadius: '50%' }} />
            ) : (
              user?.email?.charAt(0).toUpperCase()
            )}
          </div>
          <span style={{ flex: 1, overflow: 'hidden', textOverflow: 'ellipsis' }}>
            {user?.displayName || "Operative"}
          </span>
        </div>

        {/* Settings Trigger */}
        <div className="history-item" onClick={openSettings} style={{ cursor: 'pointer', justifyContent: 'flex-start' }}>
          <Settings size={16} />
          <span>Settings</span>
        </div>

        <div className="history-item" onClick={() => auth.signOut()} style={{ cursor: 'pointer', justifyContent: 'flex-start' }}>
          <LogOut size={16} />
          <span>Logout</span>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;