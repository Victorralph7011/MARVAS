import React, { useState } from 'react';
import { X } from 'lucide-react';

const SettingsModal = ({ isOpen, onClose }) => {
  // Pull existing settings from localStorage
  const [apiKey, setApiKey] = useState(localStorage.getItem('marvas_api_key') || '');
  const [instructions, setInstructions] = useState(localStorage.getItem('marvas_system_prompt') || '');

  if (!isOpen) return null;

  const handleSave = () => {
    localStorage.setItem('marvas_api_key', apiKey);
    localStorage.setItem('marvas_system_prompt', instructions);
    onClose();
  };

  const clearData = () => {
    if (window.confirm("Are you sure? This will clear all local data.")) {
      localStorage.clear();
      window.location.reload();
    }
  };

  return (
    <div className="modal">
      <div className="modal-content">
        <div className="modal-header">
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <h2>Settings</h2>
            <span className="pro-badge">PRO</span>
          </div>
          <button className="close-btn" onClick={onClose}>
            <X size={20} />
          </button>
        </div>

        <div className="modal-body">
          <label>API Key (Google AI Studio)</label>
          <input
            type="password"
            value={apiKey}
            onChange={(e) => setApiKey(e.target.value)}
            placeholder="Paste Key Here"
          />
          <p className="hint">Your key is saved locally in your browser.</p>

          <label>System Instructions</label>
          <textarea
            rows="4"
            value={instructions}
            onChange={(e) => setInstructions(e.target.value)}
            placeholder="e.g. You are a helpful coding assistant..."
          />
        </div>

        <button className="save-btn" onClick={handleSave}>Save & Close</button>
        <button className="danger-btn" onClick={clearData}>Clear All Chats</button>
      </div>
    </div>
  );
};

export default SettingsModal;