(function () {
  function drawCertificate(opts) {
    const W = 1200;
    const H = 850;
    const canvas = document.createElement('canvas');
    canvas.width = W;
    canvas.height = H;
    const ctx = canvas.getContext('2d');

    const finishRender = (logoImg) => {
      // Rich dark navy aviation backdrop
      const bg = ctx.createLinearGradient(0, 0, W, H);
      bg.addColorStop(0, '#071326');
      bg.addColorStop(0.5, '#0e2242');
      bg.addColorStop(1, '#071326');
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, W, H);

      // Subtle radar rings watermark
      ctx.strokeStyle = 'rgba(56, 189, 248, 0.08)';
      ctx.lineWidth = 2;
      [160, 260, 360].forEach((r) => {
        ctx.beginPath();
        ctx.arc(W - 180, 180, r, 0, Math.PI * 2);
        ctx.stroke();
      });

      // Outer gold border & inner turquoise accent border
      ctx.strokeStyle = '#f59e0b';
      ctx.lineWidth = 6;
      ctx.strokeRect(24, 24, W - 48, H - 48);

      ctx.strokeStyle = 'rgba(45, 212, 191, 0.55)';
      ctx.lineWidth = 2;
      ctx.strokeRect(38, 38, W - 76, H - 76);

      // Corner chevrons
      ctx.fillStyle = '#f59e0b';
      [[32, 32], [W - 44, 32], [32, H - 44], [W - 44, H - 44]].forEach(([x, y]) => {
        ctx.fillRect(x, y, 12, 12);
      });

      // Logo
      if (logoImg) {
        ctx.drawImage(logoImg, 72, 68, 118, 118);
      }

      // Header texts
      ctx.textAlign = 'left';
      ctx.fillStyle = '#2dd4bf';
      ctx.font = '800 20px -apple-system, BlinkMacSystemFont, sans-serif';
      ctx.fillText("YILDIRAY HOCA'NIN MATEMATİK STÜDYOSU", 215, 102);

      ctx.fillStyle = '#ffffff';
      ctx.font = '900 40px -apple-system, BlinkMacSystemFont, sans-serif';
      ctx.fillText('PİLOT LİSANSI VE BAŞARI BELGESİ', 215, 150);

      ctx.fillStyle = '#fcd34d';
      ctx.font = '700 19px -apple-system, BlinkMacSystemFont, sans-serif';
      ctx.fillText(`${opts.grade || 5}. Sınıf Matematik Yazılı Hazırlık • Görevimiz: Uçuş Simülatörü`, 215, 182);

      // Divider
      ctx.strokeStyle = 'rgba(148, 163, 184, 0.3)';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(72, 212);
      ctx.lineTo(W - 72, 212);
      ctx.stroke();

      // Pilot Name & Rank Center Banner
      ctx.textAlign = 'center';
      ctx.fillStyle = '#94a3b8';
      ctx.font = '700 18px -apple-system, BlinkMacSystemFont, sans-serif';
      ctx.fillText('BU BELGE AŞAĞIDAKİ PİLOTA TAKDİM EDİLMİŞTİR', W / 2, 252);

      ctx.fillStyle = '#ffffff';
      ctx.font = '900 48px -apple-system, BlinkMacSystemFont, sans-serif';
      ctx.fillText(opts.pilotName || 'Kaptan Pilot', W / 2, 308);

      // Rank pill
      const rankLabel = `${opts.rankIcon || '✈️'}  RÜTBE: ${(opts.rankName || 'Öğrenci Pilot').toUpperCase()}`;
      ctx.font = '800 20px -apple-system, BlinkMacSystemFont, sans-serif';
      const rw = ctx.measureText(rankLabel).width + 48;
      ctx.fillStyle = 'rgba(45, 212, 191, 0.18)';
      ctx.strokeStyle = '#2dd4bf';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.roundRect(W / 2 - rw / 2, 326, rw, 40, 20);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#99f6e4';
      ctx.fillText(rankLabel, W / 2, 353);

      // 4 KPI Boxes
      const kpis = [
        { label: 'KARİYER PUANI', val: String(opts.careerPoints || 0) },
        { label: 'EN YÜKSEK UÇUŞ', val: `${opts.bestScore || 0} P` },
        { label: 'GENEL BAŞARI', val: `%${opts.accuracy || 0}` },
        { label: 'KAZANILAN ROZET', val: `${opts.badgeCount || 0} / ${opts.totalBadges || 8}` }
      ];
      const boxW = 242;
      const startX = 76;
      kpis.forEach((k, idx) => {
        const bx = startX + idx * (boxW + 26);
        ctx.fillStyle = 'rgba(15, 33, 61, 0.9)';
        ctx.strokeStyle = 'rgba(56, 189, 248, 0.35)';
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.roundRect(bx, 392, boxW, 82, 14);
        ctx.fill();
        ctx.stroke();

        ctx.textAlign = 'center';
        ctx.fillStyle = '#94a3b8';
        ctx.font = '700 14px -apple-system, BlinkMacSystemFont, sans-serif';
        ctx.fillText(k.label, bx + boxW / 2, 420);

        ctx.fillStyle = '#38bdf8';
        ctx.font = '900 30px -apple-system, BlinkMacSystemFont, sans-serif';
        ctx.fillText(k.val, bx + boxW / 2, 458);
      });

      // 7 Kazanım Mastery Bars (2 columns)
      ctx.textAlign = 'left';
      ctx.fillStyle = '#fcd34d';
      ctx.font = '800 17px -apple-system, BlinkMacSystemFont, sans-serif';
      ctx.fillText(`${opts.grade || 5}. SINIF KAZANIM BAŞARI RAPORU`, 76, 514);

      const units = opts.unitStats || [];
      const perCol = Math.ceil(units.length / 2);
      const rowStep = Math.min(46, Math.floor(196 / Math.max(1, perCol)));
      units.forEach((u, idx) => {
        const col = idx < perCol ? 0 : 1;
        const row = idx < perCol ? idx : idx - perCol;
        const ux = 76 + col * 535;
        const uy = 530 + row * rowStep;

        ctx.fillStyle = '#e2e8f0';
        ctx.font = `700 ${perCol > 5 ? 12.5 : 14.5}px -apple-system, BlinkMacSystemFont, sans-serif`;
        ctx.fillText(`${u.code}: ${u.shortTitle}`, ux, uy + 12);

        ctx.textAlign = 'right';
        ctx.fillStyle = u.total ? '#34d399' : '#94a3b8';
        ctx.fillText(u.total ? `%${u.pct} (${u.correct}/${u.total})` : 'Çözülmedi', ux + 500, uy + 12);
        ctx.textAlign = 'left';

        ctx.fillStyle = 'rgba(15, 23, 42, 0.9)';
        ctx.beginPath();
        ctx.roundRect(ux, uy + 17, 500, perCol > 5 ? 7 : 9, 4);
        ctx.fill();

        if (u.pct > 0) {
          ctx.fillStyle = '#2dd4bf';
          ctx.beginPath();
          ctx.roundRect(ux, uy + 17, Math.max(10, 500 * (u.pct / 100)), perCol > 5 ? 7 : 9, 4);
          ctx.fill();
        }
      });

      // Footer signature & date
      ctx.strokeStyle = 'rgba(148, 163, 184, 0.3)';
      ctx.beginPath();
      ctx.moveTo(76, 742);
      ctx.lineTo(W - 76, 742);
      ctx.stroke();

      ctx.textAlign = 'left';
      ctx.fillStyle = '#94a3b8';
      ctx.font = '700 16px -apple-system, BlinkMacSystemFont, sans-serif';
      ctx.fillText(`Düzenleme Tarihi: ${new Date().toLocaleDateString('tr-TR')}`, 76, 782);

      ctx.textAlign = 'right';
      ctx.fillStyle = '#ffffff';
      ctx.font = '900 22px -apple-system, BlinkMacSystemFont, sans-serif';
      ctx.fillText('Yıldıray Hoca', W - 76, 774);
      ctx.fillStyle = '#fcd34d';
      ctx.font = '700 15px -apple-system, BlinkMacSystemFont, sans-serif';
      ctx.fillText('Matematik Öğretmeni & Uçuş Simülatörü Tasarımcısı', W - 76, 798);

      // Export PNG
      const dataUrl = canvas.toDataURL('image/png');
      const a = document.createElement('a');
      const safeName = (opts.pilotName || 'pilot').toLowerCase().replace(/[^a-z0-9]+/g, '-');
      a.download = `yildiray-hoca-${opts.grade || 5}sinif-sertifika-${safeName}.png`;
      a.href = dataUrl;
      document.body.appendChild(a);
      a.click();
      a.remove();
    };

    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => finishRender(img);
    img.onerror = () => finishRender(null);
    img.src = './logo.png';
  }

  window.PilotCertificate = { download: drawCertificate };
})();
