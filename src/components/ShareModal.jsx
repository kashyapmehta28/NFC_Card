import React from 'react';

export default function ShareModal({ isOpen, onClose, config, onCopyLink }) {
  if (!isOpen) return null;

  const shareText = `Connect with ${config.fullName} (${config.company} - General Insurance Consultant): ${config.cardWebsite}`;

  return (
    <div className="share-modal-overlay" onClick={onClose} role="dialog" aria-modal="true">
      <div className="share-modal-card" onClick={(e) => e.stopPropagation()}>
        <button
          type="button"
          className="close-modal-btn"
          onClick={onClose}
          aria-label="Close Share Modal"
        >
          &times;
        </button>

        <h3 className="share-modal-title">Share Digital Card</h3>
        <p className="share-modal-sub">
          Share {config.fullName}&apos;s digital business card across channels.
        </p>

        <div className="share-channel-grid">
          <a
            href={`https://wa.me/?text=${encodeURIComponent(shareText)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="share-channel-btn whatsapp"
          >
            <i className="ri-whatsapp-fill" />
            <span>WhatsApp</span>
          </a>

          <a
            href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(config.cardWebsite)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="share-channel-btn facebook"
          >
            <i className="ri-facebook-fill" />
            <span>Facebook</span>
          </a>

          <a
            href={`mailto:?subject=${encodeURIComponent(`${config.fullName} | ${config.company}`)}&body=${encodeURIComponent(shareText)}`}
            className="share-channel-btn"
          >
            <i className="ri-mail-fill" />
            <span>Email</span>
          </a>
        </div>

        <div className="copy-url-row">
          <input
            type="text"
            readOnly
            className="copy-url-input"
            value={config.cardWebsite}
          />
          <button type="button" className="btn-copy-link" onClick={onCopyLink}>
            Copy
          </button>
        </div>
      </div>
    </div>
  );
}
