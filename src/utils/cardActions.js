function loadImage(src) {
  return new Promise((resolve) => {
    if (!src) return resolve(null);
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => resolve(img);
    img.onerror = () => resolve(null);
    img.src = src;
  });
}

function triggerCanvasDownload(canvas, fileName, onDone) {
  try {
    if (canvas.toBlob) {
      canvas.toBlob((blob) => {
        if (blob) {
          const url = URL.createObjectURL(blob);
          const link = document.createElement('a');
          link.download = fileName;
          link.href = url;
          document.body.appendChild(link);
          link.click();
          document.body.removeChild(link);
          setTimeout(() => URL.revokeObjectURL(url), 4000);
          onDone?.(true);
        } else {
          fallbackDownload(canvas, fileName, onDone);
        }
      }, 'image/png');
    } else {
      fallbackDownload(canvas, fileName, onDone);
    }
  } catch {
    fallbackDownload(canvas, fileName, onDone);
  }
}

function fallbackDownload(canvas, fileName, onDone) {
  try {
    const link = document.createElement('a');
    link.download = fileName;
    link.href = canvas.toDataURL('image/png', 1.0);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    onDone?.(true);
  } catch {
    onDone?.(false);
  }
}

export function downloadVCard(config, showToast) {
  const lines = [
    'BEGIN:VCARD',
    'VERSION:3.0',
    `N:${config.lastName};${config.firstName};;;`,
    `FN:${config.fullName}`,
    `ORG:${config.company} (${config.formerName})`,
    `TITLE:${config.vcardTitle}`,
    `TEL;TYPE=CELL,VOICE,PREF:${config.phoneInternational}`,
    `TEL;TYPE=WORK,VOICE:${config.secondaryPhoneInternational}`,
    `EMAIL;TYPE=INTERNET,WORK,PREF:${config.email}`,
    `URL;TYPE=WORK:${config.companyWebsite}`,
    `URL;TYPE=PREF:${config.cardWebsite}`,
    `X-SOCIALPROFILE;TYPE=instagram:${config.instagramUrl}`,
    `X-SOCIALPROFILE;TYPE=facebook:${config.facebookUrl}`,
    'ADR;TYPE=WORK,POSTAL,PARCEL:;;Mumbai;Maharashtra;;India',
    `NOTE:${config.quote} | ${config.workingHours}`,
    `REV:${new Date().toISOString().replace(/[-:.]/g, '')}`,
    'END:VCARD',
  ];

  const blob = new Blob([lines.join('\r\n')], { type: 'text/vcard;charset=utf-8;' });
  const blobUrl = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = blobUrl;
  link.setAttribute('download', config.vcfFileName);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  setTimeout(() => URL.revokeObjectURL(blobUrl), 1500);
  showToast('Contact file downloaded! Tap to save in your phonebook.');
}

export function downloadBrandedQrPng(config, qrCanvas, showToast) {
  if (!qrCanvas) {
    showToast('QR Code is still rendering...');
    return;
  }

  const size = 600;
  const height = 760;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  // Deep Navy Background (#0D305C)
  ctx.fillStyle = '#0D305C';
  ctx.fillRect(0, 0, size, height);

  // Marigold Gold Outer Border (#FBB209)
  ctx.strokeStyle = '#FBB209';
  ctx.lineWidth = 6;
  ctx.strokeRect(16, 16, size - 32, height - 32);

  ctx.strokeStyle = 'rgba(255, 255, 255, 0.22)';
  ctx.lineWidth = 1.5;
  ctx.strokeRect(24, 24, size - 48, height - 48);

  // Header Branding
  ctx.fillStyle = '#FBB209';
  ctx.font = 'bold 16px "Plus Jakarta Sans", sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('SECURE WITH MEHTA', size / 2, 66);

  ctx.fillStyle = '#FFFFFF';
  ctx.font = 'bold 30px "Plus Jakarta Sans", sans-serif';
  ctx.fillText(config.fullName, size / 2, 106);

  ctx.fillStyle = '#E2E8F0';
  ctx.font = '500 14px "Plus Jakarta Sans", sans-serif';
  ctx.fillText('General Insurance Consultant • 40+ Years Experience', size / 2, 134);

  // White QR Card
  const boxSize = 400;
  const boxX = (size - boxSize) / 2;
  const boxY = 166;
  ctx.fillStyle = '#FFFFFF';
  ctx.beginPath();
  ctx.roundRect(boxX, boxY, boxSize, boxSize, 18);
  ctx.fill();

  const pad = 24;
  ctx.drawImage(qrCanvas, boxX + pad, boxY + pad, boxSize - pad * 2, boxSize - pad * 2);

  ctx.fillStyle = '#FBB209';
  ctx.font = 'bold 18px "Plus Jakarta Sans", sans-serif';
  ctx.fillText('SCAN TO CONNECT & SAVE CONTACT', size / 2, boxY + boxSize + 48);

  ctx.fillStyle = '#FFFFFF';
  ctx.font = '13px "Plus Jakarta Sans", sans-serif';
  ctx.fillText('securewithmehta.com', size / 2, boxY + boxSize + 76);

  triggerCanvasDownload(canvas, config.qrFileName, (ok) => {
    showToast(ok ? 'Branded QR Code downloaded!' : 'Could not download QR Code.');
  });
}

export async function generateVisitingCardPng(config, qrCanvas, showToast) {
  showToast('Generating executive visiting card...');

  const width = 1200;
  const height = 700;
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  // Background Gradient: Logo Deep Navy (#0D305C to #071E3D)
  const bg = ctx.createLinearGradient(0, 0, width, height);
  bg.addColorStop(0, '#0D305C');
  bg.addColorStop(0.6, '#0A264A');
  bg.addColorStop(1, '#061830');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, width, height);

  // Subtle Diagonal Gold Lines
  ctx.strokeStyle = 'rgba(251, 178, 9, 0.06)';
  ctx.lineWidth = 1;
  for (let x = -width; x < width * 2; x += 50) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x + height, height);
    ctx.stroke();
  }

  // Outer Gold Border (#FBB209)
  ctx.strokeStyle = '#FBB209';
  ctx.lineWidth = 4;
  ctx.strokeRect(30, 30, width - 60, height - 60);

  ctx.strokeStyle = 'rgba(255, 255, 255, 0.22)';
  ctx.lineWidth = 1.5;
  ctx.strokeRect(40, 40, width - 80, height - 80);

  // Corner Gold Triangles
  const cSize = 24;
  ctx.fillStyle = '#FBB209';
  [
    [30, 30, 1, 1],
    [width - 30, 30, -1, 1],
    [30, height - 30, 1, -1],
    [width - 30, height - 30, -1, -1],
  ].forEach(([x, y, dx, dy]) => {
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + dx * cSize, y);
    ctx.lineTo(x, y + dy * cSize);
    ctx.fill();
  });

  // Profile Photo
  const photoSize = 210;
  const photoX = 75;
  const photoY = 115;
  const cx = photoX + photoSize / 2;
  const cy = photoY + photoSize / 2;

  const photoEl = await loadImage(config.photoUrl);
  if (photoEl && photoEl.naturalWidth > 0) {
    ctx.save();
    ctx.beginPath();
    ctx.arc(cx, cy, photoSize / 2, 0, Math.PI * 2);
    ctx.closePath();
    ctx.clip();

    const aspect = photoEl.naturalWidth / photoEl.naturalHeight;
    let dw = photoSize;
    let dh = photoSize;
    let dx = photoX;
    let dy = photoY;
    if (aspect < 1) {
      dh = photoSize / aspect;
      dy = photoY - (dh - photoSize) * 0.1;
    } else {
      dw = photoSize * aspect;
      dx = photoX - (dw - photoSize) / 2;
    }
    ctx.drawImage(photoEl, dx, dy, dw, dh);
    ctx.restore();
  }

  ctx.strokeStyle = '#FBB209';
  ctx.lineWidth = 4.5;
  ctx.beginPath();
  ctx.arc(cx, cy, photoSize / 2 + 5, 0, Math.PI * 2);
  ctx.stroke();

  // Name & Pill below photo
  ctx.fillStyle = '#FFFFFF';
  ctx.font = 'bold 24px "Plus Jakarta Sans", sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(config.fullName, cx, photoY + photoSize + 40);

  const badgeW = 204;
  const badgeH = 32;
  const badgeX = cx - badgeW / 2;
  const badgeY = photoY + photoSize + 56;
  ctx.fillStyle = '#FBB209';
  ctx.beginPath();
  ctx.roundRect(badgeX, badgeY, badgeW, badgeH, 16);
  ctx.fill();

  ctx.fillStyle = '#0D305C';
  ctx.font = 'bold 12.5px "Plus Jakarta Sans", sans-serif';
  ctx.fillText('Insurance Consultant', cx, badgeY + 21);

  // Center Details Column
  const textX = 350;
  ctx.textAlign = 'left';
  ctx.fillStyle = '#FBB209';
  ctx.font = 'bold 15px "Plus Jakarta Sans", sans-serif';
  ctx.fillText('SECURE WITH MEHTA • FORMERLY MEHTA ASSOCIATES', textX, 108);

  ctx.fillStyle = '#CBD5E1';
  ctx.font = 'italic 13px "Plus Jakarta Sans", sans-serif';
  ctx.fillText(`“${config.quote}”`, textX, 132);

  ctx.fillStyle = '#FFFFFF';
  ctx.font = 'bold 40px "Plus Jakarta Sans", sans-serif';
  ctx.fillText(config.fullName, textX, 182);

  ctx.fillStyle = '#FCD34D';
  ctx.font = '600 15.5px "Plus Jakarta Sans", sans-serif';
  ctx.fillText('Founder • General Insurance Consultancy (40+ Yrs Exp)', textX, 214);

  // Gold Accent Line
  const lineGrad = ctx.createLinearGradient(textX, 232, textX + 490, 232);
  lineGrad.addColorStop(0, '#FBB209');
  lineGrad.addColorStop(0.7, '#F59E0B');
  lineGrad.addColorStop(1, 'transparent');
  ctx.strokeStyle = lineGrad;
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.moveTo(textX, 232);
  ctx.lineTo(textX + 490, 232);
  ctx.stroke();

  const rows = [
    `${config.phoneDisplay}  |  ${config.secondaryPhoneDisplay}`,
    config.email,
    config.companyWebsite,
    config.addressDisplay,
  ];

  rows.forEach((val, idx) => {
    const y = 272 + idx * 36;
    ctx.fillStyle = '#FBB209';
    ctx.beginPath();
    ctx.arc(textX + 8, y - 5, 4, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#FFFFFF';
    ctx.font = '500 15px "Plus Jakarta Sans", sans-serif';
    ctx.fillText(val, textX + 26, y);
  });

  // White Logo Showcase Box
  const logoBoxX = textX;
  const logoBoxY = 432;
  const logoBoxW = 490;
  const logoBoxH = 152;
  ctx.fillStyle = '#FFFFFF';
  ctx.beginPath();
  ctx.roundRect(logoBoxX, logoBoxY, logoBoxW, logoBoxH, 16);
  ctx.fill();

  ctx.strokeStyle = '#FBB209';
  ctx.lineWidth = 2.5;
  ctx.stroke();

  const logoEl = await loadImage(config.logoUrl);
  if (logoEl && logoEl.naturalWidth > 0) {
    const padX = 20;
    const padY = 12;
    const maxW = logoBoxW - padX * 2;
    const maxH = logoBoxH - padY * 2;
    const aspect = logoEl.naturalWidth / logoEl.naturalHeight;
    let dw = maxW;
    let dh = dw / aspect;
    if (dh > maxH) {
      dh = maxH;
      dw = dh * aspect;
    }
    const dx = logoBoxX + (logoBoxW - dw) / 2;
    const dy = logoBoxY + (logoBoxH - dh) / 2;
    ctx.drawImage(logoEl, dx, dy, dw, dh);
  }

  // Right QR Box
  const qrSize = 190;
  const qrX = width - qrSize - 75;
  const qrY = 145;
  ctx.fillStyle = '#FFFFFF';
  ctx.beginPath();
  ctx.roundRect(qrX, qrY, qrSize, qrSize, 14);
  ctx.fill();

  if (qrCanvas) {
    const qPad = 14;
    ctx.drawImage(qrCanvas, qrX + qPad, qrY + qPad, qrSize - qPad * 2, qrSize - qPad * 2);
  }

  ctx.fillStyle = '#FBB209';
  ctx.font = 'bold 12px "Plus Jakarta Sans", sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('SCAN TO CONNECT', qrX + qrSize / 2, qrY + qrSize + 26);

  ctx.fillStyle = '#CBD5E1';
  ctx.font = '11px "Plus Jakarta Sans", sans-serif';
  ctx.fillText('securewithmehta.com', qrX + qrSize / 2, qrY + qrSize + 44);

  triggerCanvasDownload(canvas, config.cardFileName, (ok) => {
    showToast(ok ? 'Visiting Card downloaded successfully!' : 'Download blocked. Please try again.');
  });
}
