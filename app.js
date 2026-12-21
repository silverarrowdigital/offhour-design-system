/* ==========================================================================
   OFFHOUR BRAND DESIGN SYSTEM — INTERACTIONS
   ========================================================================== */

(() => {
  const html = document.documentElement;
  const toastEl = document.getElementById('toast');
  let toastTimer = null;

  function showToast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove('show'), 2400);
  }

  /* ------------------------------------------------------------------
     1. Day / Night Shift Theme Toggle
     ------------------------------------------------------------------ */
  const themeToggle = document.getElementById('themeToggle');
  const themeLabel = document.getElementById('themeLabel');
  themeToggle.addEventListener('click', () => {
    const next = html.getAttribute('data-theme') === 'night' ? 'daylight' : 'night';
    html.setAttribute('data-theme', next);
    themeLabel.textContent = next === 'night' ? '08:00 NIGHT' : '07:00 DAYLIGHT';
    showToast(next === 'night' ? 'Night Shift mode · Daylight switched off.' : '07:00 Handover · Daylight mode.');
  });

  /* ------------------------------------------------------------------
     2. Copy Tokens & Toast Triggers
     ------------------------------------------------------------------ */
  document.querySelectorAll('[data-copy]').forEach(el => {
    el.addEventListener('click', async () => {
      const val = el.getAttribute('data-copy');
      try {
        await navigator.clipboard.writeText(val);
      } catch {
        const ta = document.createElement('textarea');
        ta.value = val;
        document.body.appendChild(ta);
        ta.select();
        document.execCommand('copy');
        ta.remove();
      }
      showToast(`Copied ${val}`);
    });
  });

  document.querySelectorAll('[data-toast]').forEach(btn => {
    btn.addEventListener('click', () => showToast(btn.getAttribute('data-toast')));
  });

  const demoSwitch = document.getElementById('demoSwitch');
  if (demoSwitch) {
    demoSwitch.addEventListener('click', () => {
      demoSwitch.classList.toggle('on');
      showToast(demoSwitch.classList.contains('on') ? 'Daylight shield active.' : 'Daylight shield paused.');
    });
  }

  /* ------------------------------------------------------------------
     3. Active Section Nav Highlighting (Single Active Item)
     ------------------------------------------------------------------ */
  const navLinks = Array.from(document.querySelectorAll('.nav-links a'));
  const sections = navLinks.map(a => document.querySelector(a.getAttribute('href'))).filter(Boolean);
  function updateActiveNav() {
    const mid = window.scrollY + window.innerHeight * 0.35;
    let current = sections[0];
    for (const s of sections) {
      if (s.offsetTop <= mid) current = s;
    }
    navLinks.forEach(l => l.classList.toggle('active', current && l.getAttribute('href') === `#${current.id}`));
  }
  window.addEventListener('scroll', updateActiveNav, { passive: true });
  updateActiveNav();

  /* ------------------------------------------------------------------
     4. Interactive Logo Lockup Lab
     ------------------------------------------------------------------ */
  const lockupBox = document.getElementById('lockupBox');
  const lockupCanvas = document.getElementById('lockupCanvas');
  const labSymbol = document.getElementById('labSymbol');
  const labWord = document.getElementById('labWord');
  const gridToggleBtn = document.getElementById('gridToggleBtn');

  document.querySelectorAll('#lockupModeGroup .seg-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('#lockupModeGroup .seg-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const mode = btn.dataset.lockup;
      lockupBox.classList.remove('stacked', 'horizontal');
      if (mode === 'stacked') {
        lockupBox.classList.add('stacked');
        labSymbol.style.display = 'block';
        labWord.style.display = 'block';
      } else if (mode === 'horizontal') {
        lockupBox.classList.add('horizontal');
        labSymbol.style.display = 'block';
        labWord.style.display = 'block';
      } else if (mode === 'symbol') {
        labSymbol.style.display = 'block';
        labWord.style.display = 'none';
      } else {
        labSymbol.style.display = 'none';
        labWord.style.display = 'block';
      }
    });
  });

  document.querySelectorAll('.swatch-dot-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.swatch-dot-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      lockupCanvas.style.backgroundColor = btn.dataset.bg;
      lockupBox.style.color = btn.dataset.fg;
    });
  });

  gridToggleBtn.addEventListener('click', () => {
    gridToggleBtn.classList.toggle('active');
    lockupBox.classList.toggle('show-grid');
  });

  /* ------------------------------------------------------------------
     5. Typography Live Playground
     ------------------------------------------------------------------ */
  const typeSize = document.getElementById('typeSize');
  const typeWeight = document.getElementById('typeWeight');
  const typeTrack = document.getElementById('typeTrack');
  const typeSizeVal = document.getElementById('typeSizeVal');
  const typeWeightVal = document.getElementById('typeWeightVal');
  const typeTrackVal = document.getElementById('typeTrackVal');
  const typeOutput = document.getElementById('typeOutput');
  const tabularToggle = document.getElementById('tabularToggle');

  function updateType() {
    const s = typeSize.value;
    const w = typeWeight.value;
    const t = (typeTrack.value / 100).toFixed(2);
    typeOutput.style.fontSize = `${s}px`;
    typeOutput.style.fontWeight = w;
    typeOutput.style.letterSpacing = `${t}em`;
    typeSizeVal.textContent = `${s}px`;
    typeWeightVal.textContent = w;
    typeTrackVal.textContent = `${t}em`;
  }
  [typeSize, typeWeight, typeTrack].forEach(el => el.addEventListener('input', updateType));
  tabularToggle.addEventListener('click', () => {
    tabularToggle.classList.toggle('active');
    typeOutput.style.fontVariantNumeric = tabularToggle.classList.contains('active') ? 'tabular-nums' : 'normal';
  });

  /* ------------------------------------------------------------------
     6. Photography Gallery Filter Tabs
     ------------------------------------------------------------------ */
  const galItems = Array.from(document.querySelectorAll('#galleryGrid .gal-item'));
  document.querySelectorAll('#photoFilters .seg-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('#photoFilters .seg-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const f = btn.dataset.filter;
      galItems.forEach(item => {
        item.classList.toggle('hidden', f !== 'all' && item.dataset.cat !== f);
      });
    });
  });

  /* ------------------------------------------------------------------
     7. Full-Screen Lightbox (Keyboard Accessible)
     ------------------------------------------------------------------ */
  const lightbox = document.getElementById('lightbox');
  const lbImg = document.getElementById('lbImg');
  const lbTitle = document.getElementById('lbTitle');
  const lbMeta = document.getElementById('lbMeta');
  const lbTriggers = Array.from(document.querySelectorAll('.js-lightbox'));
  let lbIndex = 0;

  function visibleTriggers() {
    return lbTriggers.filter(el => !el.classList.contains('hidden'));
  }

  function openLightbox(el) {
    const list = visibleTriggers();
    lbIndex = Math.max(0, list.indexOf(el));
    renderLightbox(list[lbIndex]);
    lightbox.classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  function renderLightbox(el) {
    if (!el) return;
    lbImg.src = el.dataset.src;
    lbImg.alt = el.dataset.title || '';
    lbTitle.textContent = el.dataset.title || '';
    lbMeta.textContent = el.dataset.meta || '';
  }

  function closeLightbox() {
    lightbox.classList.remove('open');
    document.body.style.overflow = '';
  }

  function stepLightbox(dir) {
    const list = visibleTriggers();
    if (!list.length) return;
    lbIndex = (lbIndex + dir + list.length) % list.length;
    renderLightbox(list[lbIndex]);
  }

  lbTriggers.forEach(el => el.addEventListener('click', () => openLightbox(el)));
  document.getElementById('lbClose').addEventListener('click', closeLightbox);
  document.getElementById('lbPrev').addEventListener('click', () => stepLightbox(-1));
  document.getElementById('lbNext').addEventListener('click', () => stepLightbox(1));
  lightbox.addEventListener('click', e => { if (e.target === lightbox) closeLightbox(); });
  window.addEventListener('keydown', e => {
    if (!lightbox.classList.contains('open')) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowRight') stepLightbox(1);
    if (e.key === 'ArrowLeft') stepLightbox(-1);
  });

  /* ------------------------------------------------------------------
     8. Interactive Layering Compositor Sandbox
     ------------------------------------------------------------------ */
  const sbBaseImg = document.getElementById('sbBaseImg');
  const sbStage = document.getElementById('sbStage');
  document.querySelectorAll('#sbBaseBtns .seg-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('#sbBaseBtns .seg-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const src = btn.dataset.base;
      if (src === 'solid') {
        sbBaseImg.style.display = 'none';
        sbStage.style.background = '#070B14';
      } else {
        sbBaseImg.style.display = 'block';
        sbBaseImg.src = src;
      }
    });
  });

  function bindLayer(chkId, rngId, valId, targetId) {
    const chk = document.getElementById(chkId);
    const rng = document.getElementById(rngId);
    const val = document.getElementById(valId);
    const target = document.getElementById(targetId);
    const sync = () => {
      val.textContent = `${rng.value}%`;
      target.style.opacity = chk.checked ? (rng.value / 100).toString() : '0';
    };
    chk.addEventListener('change', sync);
    rng.addEventListener('input', sync);
    sync();
  }
  bindLayer('chkCaustics', 'rngCaustics', 'valCaustics', 'sbCaustics');
  bindLayer('chkGobo', 'rngGobo', 'valGobo', 'sbGobo');
  bindLayer('chkGrid', 'rngGrid', 'valGrid', 'sbGrid');
  bindLayer('chkWatermark', 'rngWatermark', 'valWatermark', 'sbWatermark');

  /* ------------------------------------------------------------------
     9. Interactive Offhour App Shift Planner
     ------------------------------------------------------------------ */
  const SHIFTS = {
    nurse: {
      heading: 'Goodnight at 08:00.',
      sub: 'ER Nurse · 19:00–07:00 handover · 7.5h daylight window',
      steps: [
        { time: '02:00', title: 'Caffeine Cutoff', desc: 'Switch to cold water. Your 08:00 self will thank you.', tag: 'Alertness', active: false },
        { time: '07:00', title: 'Handover Complete', desc: 'Sunglasses on before stepping past the ER doors.', tag: 'Light Shield', active: false },
        { time: '07:30', title: 'Magnesium Strip', desc: 'One sublingual strip as you lock the front door.', tag: 'OH-02', active: false },
        { time: '08:00', title: 'Lights Off · Blackout', desc: 'Sleep Gummies + Mask on. Drapes sealed.', tag: 'OH-01 / 03', active: true },
        { time: '15:30', title: 'Gentle Daylight Wake', desc: 'Curtains open. Coffee back online until 02:00.', tag: 'Shift Reset', active: false },
      ]
    },
    pilot: {
      heading: 'Goodnight at 07:00.',
      sub: 'Cargo Pilot · 22:00–06:00 arrival · 7.5h daylight window',
      steps: [
        { time: '01:00', title: 'Caffeine Cutoff', desc: 'Last espresso on approach prep. Zero after TOD.', tag: 'Alertness', active: false },
        { time: '06:00', title: 'Post-Flight Debrief', desc: 'Keep shades low on the ramp transfer bus.', tag: 'Light Shield', active: false },
        { time: '06:30', title: 'Magnesium Strip', desc: 'One strip in the hotel hallway—drop the shoulders.', tag: 'OH-02', active: false },
        { time: '07:00', title: 'Lights Off · Blackout', desc: 'Sleep Gummies + Mask on. Room temp cool.', tag: 'OH-01 / 03', active: true },
        { time: '14:30', title: 'Bright Light Anchor', desc: '20 min outdoors before briefing your next sector.', tag: 'Shift Reset', active: false },
      ]
    },
    dev: {
      heading: 'Goodnight at 08:30.',
      sub: 'Night Ops Dev · 23:00–07:30 stand-down · 7.5h daylight window',
      steps: [
        { time: '02:30', title: 'Caffeine Cutoff', desc: 'Close the cold brew tab. Mute non-P0 Slack alerts.', tag: 'Alertness', active: false },
        { time: '07:30', title: 'Close Laptop & Blinds', desc: 'Hand over the incident queue. Dark mode to off.', tag: 'Light Shield', active: false },
        { time: '08:00', title: 'Magnesium Strip', desc: 'Slide case open, one strip, phone face-down.', tag: 'OH-02', active: false },
        { time: '08:30', title: 'Lights Off · Blackout', desc: 'Sleep Gummies + Mask on. Zero stand-ups until 16:00.', tag: 'OH-01 / 03', active: true },
        { time: '16:00', title: 'Daylight Reset', desc: 'Open blinds, step outside, start your morning.', tag: 'Shift Reset', active: false },
      ]
    }
  };

  const shiftHeading = document.getElementById('shiftHeading');
  const shiftSub = document.getElementById('shiftSub');
  const shiftTimeline = document.getElementById('shiftTimeline');

  function renderShift(key) {
    const data = SHIFTS[key] || SHIFTS.nurse;
    shiftHeading.textContent = data.heading;
    shiftSub.textContent = data.sub;
    shiftTimeline.innerHTML = data.steps.map(s => `
      <div class="tl-row ${s.active ? 'highlight' : ''}">
        <span class="tl-time tabular">${s.time}</span>
        <span class="tl-dot"></span>
        <div class="tl-info">
          <strong>${s.title}</strong>
          <span>${s.desc}</span>
        </div>
        <span class="tl-tag tabular">${s.tag}</span>
      </div>
    `).join('');
  }

  document.querySelectorAll('#shiftPresets .preset-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('#shiftPresets .preset-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      renderShift(btn.dataset.shift);
    });
  });

  renderShift('nurse');
})();
