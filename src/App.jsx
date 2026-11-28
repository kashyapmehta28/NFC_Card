import React, { useEffect, useRef, useState } from 'react';
import QRCode from 'qrcode';
import { CARD_CONFIG, TABS } from './data/cardData';
import {
  downloadBrandedQrPng,
  downloadVCard,
  generateVisitingCardPng,
} from './utils/cardActions';
import ProfileHeader from './components/ProfileHeader';
import TabPanels from './components/TabPanels';
import BottomBar from './components/BottomBar';
import ShareModal from './components/ShareModal';

export default function App() {
  const [activeTab, setActiveTab] = useState('tab-consult');
  const [isShareOpen, setIsShareOpen] = useState(false);
  const [toastMsg, setToastMsg] = useState('');
  const qrCanvasRef = useRef(null);
  const toastTimerRef = useRef(null);

  const showToast = (msg) => {
    setToastMsg(msg);
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    toastTimerRef.current = setTimeout(() => setToastMsg(''), 3000);
  };

  useEffect(() => {
    if (!qrCanvasRef.current) return;
    QRCode.toCanvas(
      qrCanvasRef.current,
      CARD_CONFIG.cardWebsite,
      {
        width: 200,
        margin: 1,
        color: {
          dark: '#0D305C',
          light: '#FFFFFF',
        },
        errorCorrectionLevel: 'H',
      },
      (err) => {
        if (err) console.error('QR generation failed:', err);
      }
    );
  }, []);

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(CARD_CONFIG.cardWebsite);
      showToast('Card link copied to clipboard!');
    } catch {
      showToast('Copy link: ' + CARD_CONFIG.cardWebsite);
    }
  };

  const handleOpenQrTab = () => {
    setActiveTab('tab-qr');
    document.getElementById('cardTabs')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      <div className="ambient-mesh-glow" aria-hidden="true" />

      <div className="card-viewport">
        <ProfileHeader
          config={CARD_CONFIG}
          onSaveContact={() => downloadVCard(CARD_CONFIG, showToast)}
          onDownloadVisitingCard={() =>
            generateVisitingCardPng(CARD_CONFIG, qrCanvasRef.current, showToast)
          }
          onOpenShare={() => setIsShareOpen(true)}
          onCopyLink={handleCopyLink}
        />

        <nav className="card-tabs" id="cardTabs" aria-label="Card Section Navigation">
          {TABS.map((tab) => (
            <button
              key={tab.id}
              type="button"
              className={`tab-btn ${activeTab === tab.id ? 'active' : ''}`}
              onClick={() => setActiveTab(tab.id)}
            >
              <i className={tab.icon} />
              <span>{tab.label}</span>
            </button>
          ))}
        </nav>

        <TabPanels
          activeTab={activeTab}
          config={CARD_CONFIG}
          qrCanvasRef={qrCanvasRef}
          onSaveContact={() => downloadVCard(CARD_CONFIG, showToast)}
          onDownloadQr={() =>
            downloadBrandedQrPng(CARD_CONFIG, qrCanvasRef.current, showToast)
          }
          showToast={showToast}
        />

        <footer className="card-footer-mini">
          <p className="footer-copy">
            &copy; {new Date().getFullYear()} {CARD_CONFIG.fullName}. All Rights Reserved.
          </p>
          <p className="footer-brand">
            {CARD_CONFIG.title} • {CARD_CONFIG.company} ({CARD_CONFIG.formerName})
          </p>
        </footer>
      </div>

      <BottomBar
        config={CARD_CONFIG}
        onSaveContact={() => downloadVCard(CARD_CONFIG, showToast)}
        onOpenQr={handleOpenQrTab}
      />

      <ShareModal
        isOpen={isShareOpen}
        onClose={() => setIsShareOpen(false)}
        config={CARD_CONFIG}
        onCopyLink={handleCopyLink}
      />

      {toastMsg && (
        <div className="toast-box" role="alert">
          <span>{toastMsg}</span>
        </div>
      )}
    </>
  );
}
