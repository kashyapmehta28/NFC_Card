import React from 'react';

export default function BottomBar({ config, onSaveContact, onOpenQr }) {
  return (
    <div className="bottom-action-bar">
      <a href={`tel:${config.phoneInternational}`} className="bottom-action-btn" title="Call Kashyap Mehta">
        <i className="ri-phone-fill" />
        <span>Call</span>
      </a>

      <a
        href={`https://wa.me/${config.whatsappClean}?text=${encodeURIComponent('Hello Kashyap ji, I would like to consult with you regarding insurance guidance.')}`}
        target="_blank"
        rel="noopener noreferrer"
        className="bottom-action-btn whatsapp"
        title="WhatsApp Kashyap Mehta"
      >
        <i className="ri-whatsapp-fill" />
        <span>WhatsApp</span>
      </a>

      <button
        type="button"
        className="bottom-action-btn primary-save"
        onClick={onSaveContact}
        title="Save Contact to Phonebook"
      >
        <i className="ri-user-add-fill" />
        <span>Save Contact</span>
      </button>

      <button
        type="button"
        className="bottom-action-btn"
        onClick={onOpenQr}
        title="QR Code & Share"
      >
        <i className="ri-qr-code-line" />
        <span>QR Code</span>
      </button>
    </div>
  );
}
