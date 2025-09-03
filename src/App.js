import React, { useState } from 'react';
import './App.css';

function App() {
  const [name, setName] = useState('');
  const [title, setTitle] = useState('');
  const [bio, setBio] = useState('');
  const [imageUrl, setImageUrl] = useState('');

  return (
    <div className="app-container">
      <div className="form-card">
        <h1 className="form-title">Crie seu cartão de visita</h1>
        <div className="input-group">
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Seu nome"
            className="input-field"
          />
        </div>
        <div className="input-group">
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Seu cargo/função"
            className="input-field"
          />
        </div>
        <div className="input-group">
          <textarea
            value={bio}
            onChange={(e) => setBio(e.target.value)}
            placeholder="Nos conte sobre você..."
            className="input-field textarea"
          />
        </div>
        <button
          className="clear-button"
          onClick={() => {
            setName('');
            setTitle('');
            setBio('');
            setImageUrl('');
          }}
        >
          Limpar cartão de visita
        </button>
      </div>

      <div className="profile-container">
        <div className="profile-card">
          <div className="profile-header">
          </div>
          <div className="profile-content">
            <h2 className="profile-name">{name || 'Seu nome'}</h2>
            <p className="profile-title">{title || 'Seu cargo/função'}</p>
            <p className="profile-bio">{bio || 'Compatilhe sua biografia aqui...'}</p>
          </div>
          <div className="profile-footer">
            <div className="social-links">
              <span className="social-icon">𝕏</span>
              <span className="social-icon">📧</span>
              <span className="social-icon">🔗</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;