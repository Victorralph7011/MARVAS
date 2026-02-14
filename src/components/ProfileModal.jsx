import React from 'react';
import { X, User, Mail, Calendar, Shield, Clock } from 'lucide-react';
import '../styles/chat.css'; // Reuse existing modal styles

const ProfileModal = ({ isOpen, onClose, user }) => {
    if (!isOpen || !user) return null;

    // Format dates
    const joinDate = user.metadata?.creationTime
        ? new Date(user.metadata.creationTime).toLocaleDateString()
        : 'Unknown';

    const lastLogin = user.metadata?.lastSignInTime
        ? new Date(user.metadata.lastSignInTime).toLocaleString()
        : 'Just now';

    return (
        <div className="modal">
            <div className="modal-content" style={{ maxWidth: '400px' }}>

                {/* Header */}
                <div className="modal-header">
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                        <Shield size={24} className="text-accent" style={{ color: '#ff4b4b' }} />
                        <h2>OPERATIVE PROFILE</h2>
                    </div>
                    <button onClick={onClose} className="close-btn">
                        <X size={20} />
                    </button>
                </div>

                <div className="modal-body" style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>

                    {/* Large Avatar */}
                    <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '10px' }}>
                        <div style={{
                            width: '100px',
                            height: '100px',
                            borderRadius: '50%',
                            overflow: 'hidden',
                            border: '2px solid #ff4b4b',
                            boxShadow: '0 0 20px rgba(255, 75, 75, 0.2)',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            background: '#1f1f22'
                        }}>
                            {user.photoURL ? (
                                <img src={user.photoURL} alt="Profile" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                            ) : (
                                <span style={{ fontSize: '3rem', fontWeight: 'bold', color: 'white' }}>
                                    {user.email?.charAt(0).toUpperCase()}
                                </span>
                            )}
                        </div>
                    </div>

                    {/* User Details */}
                    <div className="profile-field">
                        <label><User size={14} style={{ display: 'inline', marginRight: '8px' }} />IDENTITY</label>
                        <div className="read-only-box">{user.displayName || "Unknown Operative"}</div>
                    </div>

                    <div className="profile-field">
                        <label><Mail size={14} style={{ display: 'inline', marginRight: '8px' }} />COMMUNICATION LINK</label>
                        <div className="read-only-box">{user.email}</div>
                    </div>

                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
                        <div className="profile-field">
                            <label><Calendar size={14} style={{ display: 'inline', marginRight: '8px' }} />INITIALIZED</label>
                            <div className="read-only-box" style={{ fontSize: '0.85rem' }}>{joinDate}</div>
                        </div>
                        <div className="profile-field">
                            <label><Clock size={14} style={{ display: 'inline', marginRight: '8px' }} />LAST SYNC</label>
                            <div className="read-only-box" style={{ fontSize: '0.85rem' }}>{lastLogin}</div>
                        </div>
                    </div>

                    <div style={{ marginTop: '10px', fontSize: '0.7rem', color: '#52525b', textAlign: 'center', fontFamily: 'monospace' }}>
                        ID: {user.uid}
                    </div>

                </div>
            </div>

            {/* Inline styles for this component specifically */}
            <style>{`
        .read-only-box {
            background: rgba(255, 255, 255, 0.03);
            border: 1px solid var(--border-color);
            padding: 10px 12px;
            borderRadius: 6px;
            color: white;
            font-family: inherit;
        }
        .profile-field label {
            color: #ff4b4b; /* Accent color for labels */
            font-size: 0.75rem;
            font-weight: bold;
            letter-spacing: 1px;
            margin-bottom: 6px;
            display: block;
        }
      `}</style>
        </div>
    );
};

export default ProfileModal;
