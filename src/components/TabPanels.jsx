import React, { useState } from 'react';
import {
  ABOUT_HIGHLIGHTS,
  COVERAGE_AREAS,
  IMPACT_STATS,
  SERVICE_CATEGORIES,
  TRUST_RECOGNITIONS,
} from '../data/cardData';

export default function TabPanels({
  activeTab,
  config,
  qrCanvasRef,
  onSaveContact,
  onDownloadQr,
  showToast,
}) {
  const [forwardPhone, setForwardPhone] = useState('');
  const [openServiceId, setOpenServiceId] = useState(SERVICE_CATEGORIES[0].id);

  const handleForwardSubmit = (e) => {
    e.preventDefault();
    const digits = forwardPhone.replace(/\D/g, '');
    if (digits.length < 10) {
      showToast('Please enter a valid 10-digit mobile number.');
      return;
    }
    const target = digits.length === 10 ? `91${digits}` : digits;
    const msg = `Connect with *${config.fullName}* (${config.company} - Insurance Consultant, 40+ Years Experience):\n${config.cardWebsite}`;
    window.open(`https://wa.me/${target}?text=${encodeURIComponent(msg)}`, '_blank', 'noopener,noreferrer');
    setForwardPhone('');
    showToast('Opening WhatsApp to forward card...');
  };

  return (
    <>

      {/* Always keep QR canvas mounted (hidden when inactive) so Visiting Card export always has it */}
      <section
        className="tab-panel"
        id="tab-qr"
        style={activeTab === 'tab-qr' ? undefined : { display: 'none' }}
      >
        <h2 className="tab-section-title">Scan &amp; Save Contact</h2>
        <p className="tab-section-desc">
          Point your smartphone camera to save contact or open this digital card.
        </p>

        <div className="qr-card-container">
          <div className="qr-code-holder">
            <canvas ref={qrCanvasRef} aria-label="Digital Card QR Code" />
          </div>

          <p className="qr-scan-guide">Scan With Smartphone Camera</p>
          <p className="qr-url-text">{config.cardWebsite}</p>

          <div className="qr-actions-row">
            <button type="button" className="btn-qr-action" onClick={onDownloadQr}>
              <i className="ri-download-line" />
              <span>Download QR</span>
            </button>
            <button type="button" className="btn-qr-action" onClick={onSaveContact}>
              <i className="ri-user-add-line" />
              <span>Save Contact</span>
            </button>
          </div>
        </div>

        <div className="forward-card-box">
          <div className="forward-box-header">
            <i className="ri-whatsapp-line" />
            <span>Forward Card via WhatsApp</span>
          </div>
          <p className="forward-box-desc">
            Enter a 10-digit mobile number to share this digital card directly on WhatsApp.
          </p>

          <form onSubmit={handleForwardSubmit} className="forward-input-wrap">
            <input
              type="tel"
              placeholder="98925 79563"
              maxLength={10}
              className="forward-phone-input"
              value={forwardPhone}
              onChange={(e) => setForwardPhone(e.target.value)}
              required
            />
            <button type="submit" className="btn-forward-submit">
              <i className="ri-send-plane-fill" />
              <span>Send</span>
            </button>
          </form>
        </div>
      </section>

      {activeTab === 'tab-about' && (
        <section className="tab-panel" id="tab-about">
          <h2 className="tab-section-title">About Us</h2>
          <p className="tab-section-desc">Founder &amp; Leadership Profile</p>

          <div className="about-card-box">
            <span className="about-header-tag">40+ Years Legacy</span>
            <h3 className="about-title">{config.fullName}</h3>
            <p className="about-subtitle">
              Principal Insurance Consultant &amp; Founder • {config.company}
            </p>

            <p className="about-paragraph">
              <strong>{config.company}</strong> ({config.formerName}), led by{' '}
              <strong>{config.fullName}</strong>, is an experienced insurance consultancy
              in Mumbai with over <strong>40 years of industry experience</strong>. We help
              individuals, families, and businesses make informed protection decisions through
              personalized guidance and dedicated claim support.
            </p>

            <ul className="about-bullet-list">
              {ABOUT_HIGHLIGHTS.map((point) => (
                <li key={point}>
                  <i className="ri-checkbox-circle-fill" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {activeTab === 'tab-services' && (
        <section className="tab-panel" id="tab-services">
          <h2 className="tab-section-title">Insurance Solutions</h2>
          <p className="tab-section-desc">
            38+ specialized insurance lines (Life, Health, Motor, Commercial &amp; more). Tap any category to explore.
          </p>

          <div className="services-container">
            {SERVICE_CATEGORIES.map((cat) => {
              const isOpen = openServiceId === cat.id;
              return (
                <div
                  key={cat.id}
                  className={`service-accordion-item ${isOpen ? 'open' : ''}`}
                >
                  <div
                    className="service-accordion-header"
                    onClick={() => setOpenServiceId(isOpen ? null : cat.id)}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        setOpenServiceId(isOpen ? null : cat.id);
                      }
                    }}
                  >
                    <div className="service-header-left">
                      <div className="service-icon-box">
                        <i className={cat.icon} />
                      </div>
                      <div>
                        <div className="service-title-text">{cat.title}</div>
                        <div className="service-subtitle-text">{cat.subtitle}</div>
                      </div>
                    </div>
                    <i className="ri-arrow-down-s-line service-arrow-icon" />
                  </div>

                  {isOpen && (
                    <div className="service-accordion-body">
                      <div className="service-tag-items">
                        {cat.items.map((item) => (
                          <span key={item} className="service-sub-tag">{item}</span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>
      )}

      {activeTab === 'tab-coverage' && (
        <section className="tab-panel" id="tab-coverage">
          <h2 className="tab-section-title">Areas Served</h2>
          <p className="tab-section-desc">
            Serving clients across Mumbai, Maharashtra, Pan-India &amp; NRIs globally.
          </p>

          <div className="industries-clean-grid">
            {COVERAGE_AREAS.map((loc) => (
              <div key={loc.name} className="industry-pill-item">
                <i className={loc.icon} />
                <span>{loc.name}</span>
              </div>
            ))}
          </div>
        </section>
      )}

      {activeTab === 'tab-impact' && (
        <section className="tab-panel" id="tab-impact">
          <div className="impact-outcomes-box">
            <span className="outcomes-header-tag">PROVEN TRACK RECORD</span>
            <h2 className="outcomes-title">Guidance You Can Trust</h2>
            <p className="outcomes-subtitle">
              Four decades of protecting families, vehicles, and enterprises:
            </p>

            <div className="outcomes-metric-grid">
              {IMPACT_STATS.map((stat) => (
                <div key={stat.label} className="outcome-metric-card">
                  <div className="metric-big-number">{stat.value}</div>
                  <div className="metric-statement">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {activeTab === 'tab-trust' && (
        <section className="tab-panel" id="tab-trust">
          <h2 className="tab-section-title">Awards &amp; Trust</h2>
          <p className="tab-section-desc">
            Industry recognitions and commitment to transparent advisory.
          </p>

          <div className="trust-list">
            {TRUST_RECOGNITIONS.map((item) => (
              <div key={item.title} className="trust-card">
                <div className="trust-icon">
                  <i className={item.icon} />
                </div>
                <div>
                  <h4>{item.title}</h4>
                  <p>{item.detail}</p>
                </div>
              </div>
            ))}
          </div>

          <p className="disclaimer-note">
            <strong>Advisory Notice:</strong> Secure With Mehta provides advisory and facilitation
            for all Insurance products in accordance with applicable IRDAI guidelines. Claim
            settlements are determined by the respective insurer per policy terms.
          </p>
        </section>
      )}
    </>
  );
}
