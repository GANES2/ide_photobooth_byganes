/**
 * Utility functions for drawing newspaper and collage layouts on HTML5 Canvas
 */

// Helper to apply filter via offscreen canvas for maximum compatibility
const applyFilterToImage = (img, filterStr) => {
  const offCanvas = document.createElement('canvas');
  const offCtx = offCanvas.getContext('2d');
  offCanvas.width = img.width;
  offCanvas.height = img.height;
  try {
    offCtx.filter = (filterStr && filterStr !== 'none') ? filterStr : 'none';
  } catch (e) {
    offCtx.filter = 'none';
  }
  offCtx.drawImage(img, 0, 0);
  return offCanvas;
};

export const drawPhotoWithHalftone = (ctx, src, x, y, w, h, filterCanvas) => {
  return new Promise((resolve) => {
    const img = new Image();
    img.src = src;
    img.onload = () => {
      ctx.save();
      const filteredCanvas = applyFilterToImage(img, filterCanvas);
      const imgAspect = img.width / img.height;
      const targetAspect = w / h;
      let sx, sy, sw, sh;
      if (imgAspect > targetAspect) {
        sw = img.height * targetAspect; sh = img.height;
        sx = (img.width - sw) / 2; sy = 0;
      } else {
        sw = img.width; sh = img.width / targetAspect;
        sx = 0; sy = (img.height - sh) / 2;
      }
      ctx.drawImage(filteredCanvas, sx, sy, sw, sh, x, y, w, h);
      
      if (filterCanvas.includes('grayscale') || filterCanvas.includes('sepia')) {
        ctx.globalCompositeOperation = 'multiply';
        ctx.fillStyle = 'rgba(0,0,0,0.22)'; // Slightly darker halftone for ancient feel
        for (let i = x + 2; i < x + w; i += 4) {
          for (let j = y + 2; j < y + h; j += 4) {
            ctx.beginPath(); ctx.arc(i, j, 1.1, 0, Math.PI * 2); ctx.fill();
          }
        }
      }
      ctx.restore();
      ctx.strokeStyle = 'rgba(0,0,0,0.5)';
      ctx.lineWidth = 1;
      ctx.strokeRect(x, y, w, h);
      resolve();
    };
  });
};

export const wrapText = (ctx, text, x, y, maxWidth, lineHeight, font, color = '#000') => {
  ctx.fillStyle = color;
  ctx.font = font;
  const words = text.split(' ');
  let line = '';
  let currentY = y;
  for(let n = 0; n < words.length; n++) {
    let testLine = line + words[n] + ' ';
    let metrics = ctx.measureText(testLine);
    let testWidth = metrics.width;
    if (testWidth > maxWidth && n > 0) {
      ctx.fillText(line, x, currentY);
      line = words[n] + ' ';
      currentY += lineHeight;
    }
    else {
      line = testLine;
    }
  }
  ctx.fillText(line, x, currentY);
  return currentY;
};

export const generate1975Card = async (capturedShots, currentFilter) => {
  const canvas = document.createElement('canvas');
  const ctx = canvas.getContext('2d');
  const width = 1200;
  const height = 1800;
  canvas.width = width;
  canvas.height = height;
  ctx.fillStyle = '#f4f1ea'; ctx.fillRect(0, 0, width, height);
  ctx.strokeStyle = '#1a1a1a'; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(40, 40); ctx.lineTo(width - 40, 40); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(40, 150); ctx.lineTo(width - 40, 150); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(40, 200); ctx.lineTo(width - 40, 200); ctx.stroke();
  ctx.fillStyle = '#1a1a1a'; ctx.textAlign = 'center'; ctx.font = '24px "Libre Baskerville"';
  ctx.fillText('SPECIAL', 150, 90); ctx.fillText('EDITION', 150, 125);
  ctx.fillText('DAILY', width - 150, 90); ctx.fillText('REPORT', width - 150, 125);
  ctx.font = 'italic 900 100px "Playfair Display"'; ctx.fillText('The 1975', width / 2, 120);
  ctx.font = 'bold 16px "Plus Jakarta Sans"';
  ctx.textAlign = 'left'; ctx.fillText('DIRTY HIT RECORDS', 60, 180);
  ctx.textAlign = 'center'; ctx.fillText('BEING FUNNY IN A FOREIGN LANGUAGE', width / 2, 180);
  ctx.textAlign = 'right'; ctx.fillText('14 OKT 2022', width - 60, 180);
  ctx.font = '900 150px "Playfair Display"'; ctx.textAlign = 'center'; ctx.fillText('ABOUT YOU', width / 2, 360);
  await drawPhotoWithHalftone(ctx, capturedShots[0], 60, 420, width - 120, 500, currentFilter.canvas);
  ctx.fillStyle = '#1a1a1a'; ctx.textAlign = 'left'; ctx.font = 'bold 45px "Plus Jakarta Sans"';
  ctx.fillText('"DO YOU THINK I HAVE FORGOTTEN ABOUT YOU?"', 60, 1000);
  ctx.font = '24px "Libre Baskerville"';
  const lyricsBg = "Do you think I have forgotten. About you? (Don't let go). About you. About you. Do you think I have forgotten, about you? There was something 'bout you that now I can't remember. It's the same damn thing that made my heart surrender.";
  wrapText(ctx, lyricsBg, width/2 + 50, 1100, 500, 35, '24px "Libre Baskerville"');
  ctx.save(); ctx.translate(950, 800); ctx.rotate(Math.random() * Math.PI); ctx.beginPath(); ctx.arc(0, 0, 180, 0, Math.PI*2); ctx.fillStyle = '#0a0a0a'; ctx.fill();
  const grad = ctx.createConicGradient(0, 0, 0); grad.addColorStop(0, '#111'); grad.addColorStop(0.25, '#333'); grad.addColorStop(0.5, '#111'); grad.addColorStop(0.75, '#333'); grad.addColorStop(1, '#111');
  ctx.beginPath(); ctx.arc(0, 0, 175, 0, Math.PI*2); ctx.fillStyle = grad; ctx.fill(); ctx.beginPath(); ctx.arc(0, 0, 8, 0, Math.PI*2); ctx.fillStyle = '#f4f1ea'; ctx.fill(); ctx.restore();
  ctx.save(); ctx.translate(220, 1450); ctx.rotate(-6 * Math.PI / 180); ctx.fillStyle = '#fff'; ctx.fillRect(-170, -250, 340, 500); ctx.strokeStyle = '#ccc'; ctx.lineWidth = 1; ctx.strokeRect(-160, -240, 320, 480);
  ctx.save(); const albumImg = new Image(); albumImg.src = capturedShots[1]; await new Promise(r => { albumImg.onload = () => { const filtered = applyFilterToImage(albumImg, 'grayscale(100%) brightness(80%)'); ctx.drawImage(filtered, -150, -180, 300, 300); r(); }}); ctx.restore();
  ctx.fillStyle = '#1a1a1a'; ctx.font = '900 35px "Plus Jakarta Sans"'; ctx.fillText('THE 1975', -150, 160); ctx.restore();
  ctx.save(); ctx.translate(880, 1400); ctx.rotate(8 * Math.PI / 180); ctx.fillStyle = '#121212'; ctx.beginPath(); ctx.roundRect(-180, -200, 360, 400, 16); ctx.fill();
  const spImg = new Image(); spImg.src = capturedShots[2]; await new Promise(r => { spImg.onload = () => { ctx.drawImage(spImg, -150, -170, 50, 50); r(); }});
  ctx.fillStyle = '#fff'; ctx.font = 'bold 22px "Plus Jakarta Sans"'; ctx.fillText("There was something 'bout", -150, -60); ctx.fillText("you that now I can't", -150, -25); ctx.restore();
  ctx.save(); ctx.translate(width / 2 - 30, 1100); ctx.rotate(-3 * Math.PI / 180); ctx.fillStyle = '#fff'; ctx.fillRect(-220, -580, 440, 1160);
  const yOffsets = [-480, -140, 200];
  for(let i=0; i<3; i++) {
    const img = new Image(); img.src = capturedShots[i];
    await new Promise(r => { img.onload = () => { ctx.save(); const filtered = applyFilterToImage(img, currentFilter.canvas); ctx.drawImage(filtered, -190, yOffsets[i], 380, 300); ctx.restore(); r(); }});
  }
  ctx.save(); ctx.translate(0, -580); ctx.fillStyle = '#999'; ctx.beginPath(); ctx.roundRect(-90, -20, 180, 60, 10); ctx.fill(); ctx.restore(); ctx.restore();
  return canvas.toDataURL('image/png');
};

export const generatePurwokertoCard = async (capturedShots, currentFilter) => {
  const canvas = document.createElement('canvas');
  const ctx = canvas.getContext('2d');
  const width = 1200;
  const height = 1600;
  canvas.width = width;
  canvas.height = height;
  ctx.fillStyle = '#f8f6f0'; ctx.fillRect(0, 0, width, height);
  ctx.strokeStyle = '#000'; ctx.lineWidth = 1; ctx.strokeRect(40, 30, 250, 60); ctx.strokeRect(width - 290, 30, 250, 60);
  ctx.fillStyle = '#000'; ctx.textAlign = 'center'; ctx.font = 'italic 24px "Libre Baskerville"';
  ctx.fillText('Breaking News', 165, 70); ctx.fillText('Special Issue', width - 165, 70);
  ctx.font = '700 50px "UnifrakturMaguntia"'; ctx.fillText('SnapManner', width / 2, 75);
  ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(40, 110); ctx.lineTo(width - 40, 110); ctx.stroke();
  ctx.font = 'italic 180px "Playfair Display"'; ctx.fillText('PURWOKERTO', width / 2, 280);
  ctx.fillStyle = '#000'; ctx.fillRect(40, 310, width - 80, 50);
  ctx.fillStyle = '#fff'; ctx.font = '700 24px "Plus Jakarta Sans"'; ctx.textAlign = 'left'; ctx.fillText('Vol.02, NO. 5', 80, 345);
  await drawPhotoWithHalftone(ctx, capturedShots[0], 40, 380, width - 80, 550, currentFilter.canvas);
  ctx.fillStyle = '#000'; ctx.textAlign = 'left'; wrapText(ctx, 'Purwokerto: A City of Satria, Nature, and Enduring Charm', 180, 1000, 550, 45, 'bold 36px "Plus Jakarta Sans"');
  await drawPhotoWithHalftone(ctx, capturedShots[1], 40, 1100, 420, 320, currentFilter.canvas);
  const mapImg = new Image(); mapImg.src = '/purwokerto_map.png'; await new Promise(r => { mapImg.onload = () => { ctx.drawImage(mapImg, 500, 1160, 310, 310); r(); }; mapImg.onerror = r; });
  await drawPhotoWithHalftone(ctx, capturedShots[2], 860, 1200, 280, 180, currentFilter.canvas);
  ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(40, 1570); ctx.lineTo(width - 40, 1570); ctx.stroke();
  ctx.font = '700 20px "Plus Jakarta Sans"'; ctx.textAlign = 'left'; ctx.fillText('NEWSBOOTH', 40, 1590); ctx.textAlign = 'center'; ctx.fillText('@PICTUREMEMORIES.ID', width / 2, 1590); ctx.textAlign = 'right'; ctx.fillText('2026', width - 40, 1590);
  return canvas.toDataURL('image/png');
};

export const generateNewspaperCard = async (capturedShots, currentFilter) => {
  const canvas = document.createElement('canvas');
  const ctx = canvas.getContext('2d');
  const width = 1200;
  const height = 1600;
  canvas.width = width;
  canvas.height = height;

  // Deeper ancient parchment color
  ctx.fillStyle = '#e5d9b6';
  ctx.fillRect(0, 0, width, height);

  // Ornate Border
  ctx.strokeStyle = '#2c1810';
  ctx.lineWidth = 15;
  ctx.strokeRect(20, 20, width - 40, height - 40);
  ctx.lineWidth = 2;
  ctx.strokeRect(45, 45, width - 90, height - 90);

  // Masthead Section
  ctx.fillStyle = '#2c1810';
  ctx.textAlign = 'center';
  ctx.font = '700 160px "UnifrakturMaguntia"'; // Ancient Gothic Font
  ctx.fillText('The Daily Gazette', 600, 180);
  
  ctx.font = 'bold 20px "Libre Baskerville"';
  ctx.textAlign = 'left'; ctx.fillText('ESTABLISHED MDCCCLXXXVIII', 70, 75);
  ctx.textAlign = 'right'; ctx.fillText('PRICE ONE SHILLING', 1130, 75);
  
  // Ornate dividers
  const drawOrnateLine = (y) => {
    ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(60, y); ctx.lineTo(width - 60, y); ctx.stroke();
    ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(60, y + 8); ctx.lineTo(width - 60, y + 8); ctx.stroke();
  };
  drawOrnateLine(220);

  ctx.font = 'bold 22px "Libre Baskerville"';
  ctx.textAlign = 'center';
  ctx.fillText('LONDON, ' + new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' }).toUpperCase(), 600, 260);

  drawOrnateLine(280);

  // Ancient Style Headline
  ctx.font = '700 90px "Playfair Display"';
  wrapText(ctx, 'EXTRAORDINARY REVELATION IN THE HEART OF THE CITY!', 600, 380, 1000, 100, '700 90px "Playfair Display"', '#2c1810');

  // Main Photo - with heavy halftone
  await drawPhotoWithHalftone(ctx, capturedShots[0], 80, 520, 1040, 680, currentFilter.canvas || 'grayscale(100%) contrast(120%)');

  // Caption with ornate brackets
  ctx.font = 'italic 22px "Libre Baskerville"';
  ctx.fillText('— An Illustration of the Remarkable Incident Observed Yesterday —', 600, 1240);

  // Columnar Content (Ancient style)
  const colY = 1300;
  ctx.lineWidth = 1;
  ctx.beginPath(); ctx.moveTo(400, 1280); ctx.lineTo(400, 1550); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(800, 1280); ctx.lineTo(800, 1550); ctx.stroke();

  wrapText(ctx, 'THE QUEEN\'S MESSAGE', 80, colY, 300, 30, 'bold 24px "Libre Baskerville"', '#2c1810');
  wrapText(ctx, 'It is with great pleasure that we announce the commencement of the grand festivities. Citizens are advised to gather in the square at noon for the official proclamation.', 80, colY + 50, 300, 24, '18px "Libre Baskerville"', '#444');

  wrapText(ctx, 'SCIENTIFIC MARVELS', 430, colY, 340, 30, 'bold 24px "Libre Baskerville"', '#2c1810');
  wrapText(ctx, 'A new apparatus has been developed that captures the very soul onto paper. This "Photographic Box" is said to be the future of all visual documentation as we know it today.', 430, colY + 50, 340, 24, '18px "Libre Baskerville"', '#444');

  wrapText(ctx, 'LOCAL GAZETTE', 830, colY, 300, 30, 'bold 24px "Libre Baskerville"', '#2c1810');
  wrapText(ctx, 'Our journalists have traversed the cobblestone streets to bring you the most accurate accounts of the local happenings. Stay vigilant and well-informed, dear readers.', 830, colY + 50, 300, 24, '18px "Libre Baskerville"', '#444');

  return canvas.toDataURL('image/png');
};

export const generateRetroStrip = async (capturedShots, currentFilter) => {
  const canvas = document.createElement('canvas');
  const ctx = canvas.getContext('2d');
  const photoWidth = 600; const photoHeight = 450; const padding = 60; const headerHeight = 300; const footerHeight = 150; const spacing = 40;
  canvas.width = photoWidth + (padding * 2) + 100; canvas.height = headerHeight + (photoHeight * 4) + (spacing * 3) + footerHeight + (padding * 2);
  ctx.fillStyle = '#f5f5dc'; ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.fillStyle = '#b22222'; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(350, 0); ctx.lineTo(0, 350); ctx.fill(); ctx.beginPath(); ctx.moveTo(canvas.width, canvas.height); ctx.lineTo(canvas.width-350, canvas.height); ctx.lineTo(canvas.width, canvas.height-350); ctx.fill();
  ctx.save(); ctx.translate(canvas.width / 2, padding + 70); ctx.rotate(-2 * Math.PI / 180); ctx.fillStyle = '#000'; ctx.fillRect(-200, -45, 400, 75); ctx.fillStyle = '#fff'; ctx.textAlign = 'center'; ctx.font = '900 60px Anton'; ctx.fillText('photobooth', 0, 15); ctx.restore();
  ctx.fillStyle = '#1a1a1a'; ctx.textAlign = 'center'; ctx.font = '900 50px Anton'; ctx.fillText('_byKanesuuu', canvas.width / 2 + 100, padding + 130); ctx.font = '400 32px "Special Elite"'; ctx.fillText('CLASSIC SERIES // VOL. 2026', canvas.width / 2, padding + 180);
  for(let i=0; i < capturedShots.length; i++) {
    const img = new Image(); img.src = capturedShots[i];
    await new Promise(r => { img.onload = () => {
      const yPos = headerHeight + (i * (photoHeight + spacing)); const xPos = (canvas.width - photoWidth) / 2;
      ctx.fillStyle = '#1a1a1a'; for(let h = 0; h < photoHeight; h += 40) { ctx.fillRect(xPos - 45, yPos + h + 10, 20, 20); ctx.fillRect(xPos + photoWidth + 25, yPos + h + 10, 20, 20); }
      ctx.save(); const filtered = applyFilterToImage(img, currentFilter.canvas); ctx.drawImage(filtered, xPos, yPos, photoWidth, photoHeight); ctx.restore();
      ctx.strokeStyle = '#1a1a1a'; ctx.lineWidth = 12; ctx.strokeRect(xPos, yPos, photoWidth, photoHeight); r();
    };});
  }
  ctx.fillStyle = '#1a1a1a'; ctx.font = '700 24px Anton'; ctx.fillText('KANESUUU STUDIO • ARCHIVE 2026', canvas.width / 2, canvas.height - 100);
  ctx.font = '400 18px "Special Elite"'; ctx.fillText('PROPERTY OF PHOTOBOOTH_BYKANESUUU', canvas.width / 2, canvas.height - 70);
  return canvas.toDataURL('image/png');
};
