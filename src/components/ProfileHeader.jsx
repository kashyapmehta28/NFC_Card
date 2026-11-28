import React from 'react';

export default function ProfileHeader({
  config,
  onSaveContact,
  onDownloadVisitingCard,
  onOpenShare,
  onCopyLink,
}) {
  return (
    <header className="profile-header-card">
      <div className="top-brand-bar">
        <a href={config.companyWebsite} target="_blank" rel="noopener noreferrer">
          <img
            src={config.logoUrl}
            alt="Secure With Mehta - General Insurance Consultancy"
            className="client-brand-logo-img"
          />
        </a>
      </div>

      <div className="profile-frame-wrap">
        <div className="avatar-container">
          <img
            src={config.photoUrl}
            alt={config.fullName}
            className="profile-image"
            loading="eager"
          />
          <div className="verified-seal" title="Verified Insurance Consultant">
            <i className="ri-shield-check-fill" />
          </div>
        </div>
      </div>

      <h1 className="advisor-name">{config.fullName}</h1>

      <div className="role-badge-row">
        <span className="role-tag-founder">{config.title}</span>
        <span className="role-tag-consultant">
          <i className="ri-shield-star-line" /> {config.professionalBadge}
        </span>
      </div>

      <p className="legacy-subtext">
        {config.company} ({config.formerName}) • 40+ Years Experience
      </p>

      <p className="client-quote-banner">“{config.quote}”</p>

      <div className="header-quick-contacts">
        <a href={`tel:${config.phoneInternational}`} className="quick-icon-btn" title={`Call ${config.fullName}`}>
          <div className="icon-circle"><i className="ri-phone-fill" /></div>
          <span className="quick-icon-label">Call</span>
        </a>

        <a
          href={`https://wa.me/${config.whatsappClean}?text=${encodeURIComponent('Hello Kashyap ji, I would like to consult with you regarding insurance guidance.')}`}
          target="_blank"
          rel="noopener noreferrer"
          className="quick-icon-btn whatsapp"
          title="Chat on WhatsApp"
        >
          <div className="icon-circle"><i className="ri-whatsapp-fill" /></div>
          <span className="quick-icon-label">WhatsApp</span>
        </a>

        <a href={`mailto:${config.email}`} className="quick-icon-btn" title="Send Email">
          <div className="icon-circle"><i className="ri-mail-fill" /></div>
          <span className="quick-icon-label">Email</span>
        </a>

        <a
          href={config.companyWebsite}
          target="_blank"
          rel="noopener noreferrer"
          className="quick-icon-btn website"
          title="Secure With Mehta Website"
        >
          <div className="icon-circle"><i className="ri-global-line" /></div>
          <span className="quick-icon-label">Website</span>
        </a>

        <a
          href={config.instagramUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="quick-icon-btn instagram"
          title="Instagram Profile"
        >
          <div className="icon-circle"><i className="ri-instagram-line" /></div>
          <span className="quick-icon-label">Instagram</span>
        </a>

        <a
          href={config.facebookUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="quick-icon-btn facebook"
          title="Facebook Profile"
        >
          <div className="icon-circle"><i className="ri-facebook-fill" /></div>
          <span className="quick-icon-label">Facebook</span>
        </a>
      </div>

      <div className="hero-card-buttons-wrap">
        <button
          type="button"
          className="btn-primary-vcard-hero"
          onClick={onSaveContact}
          title="Save Contact to Phonebook"
        >
          <i className="ri-user-add-fill" />
          <span>Save Contact</span>
        </button>

        <button
          type="button"
          className="btn-download-visiting-card"
          onClick={onDownloadVisitingCard}
          title="Download High-Res Visiting Card"
        >
          <i className="ri-download-2-fill" />
          <span>Visiting Card</span>
        </button>
      </div>

      <div className="hero-utility-row">
        <button type="button" className="btn-utility-pill" onClick={onOpenShare}>
          <i className="ri-share-forward-fill" />
          <span>Share Profile</span>
        </button>

        <button type="button" className="btn-utility-pill" onClick={onCopyLink}>
          <i className="ri-file-copy-line" />
          <span>Copy Link</span>
        </button>
      </div>
    </header>
  );
}
