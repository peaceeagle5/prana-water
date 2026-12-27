(() => {
  const DATA = window.APP_DATA;
  const STORAGE_KEY = 'pranawater_state_v1';

  const defaultPlan = () => [
    { grain: 'millet', fruit: 'pear', evening: 'mung-ginger-soup' },
    { grain: 'barley', fruit: 'berries', evening: 'beluga-daikon-bowl' },
    { grain: 'millet', fruit: 'apple', evening: 'cauli-buckwheat-skillet' },
    { grain: 'barley', fruit: 'pear', evening: 'bokchoy-whitebean-broth' },
    { grain: 'millet', fruit: 'berries', evening: 'red-lentil-broccoli' },
    { grain: 'barley', fruit: 'apple', evening: 'restaurant-night' },
    { grain: 'millet', fruit: 'quince', evening: 'barley-kohlrabi-soup' }
  ];

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        return {
          theme: parsed.theme || 'auto',
          plan: Array.isArray(parsed.plan) && parsed.plan.length === 7 ? parsed.plan : defaultPlan(),
          checkedGrocery: parsed.checkedGrocery || {},
          customGrocery: Array.isArray(parsed.customGrocery) ? parsed.customGrocery : [],
          customRecipes: Array.isArray(parsed.customRecipes) ? parsed.customRecipes : [],
          reminders: parsed.reminders || { morning: '08:00', midday: '13:00', evening: '18:00' },
          joyIndex: typeof parsed.joyIndex === 'number' ? parsed.joyIndex : 0
        };
      }
    } catch (_) {}
    return {
      theme: 'auto',
      plan: defaultPlan(),
      checkedGrocery: {},
      customGrocery: [],
      customRecipes: [],
      reminders: { morning: '08:00', midday: '13:00', evening: '18:00' },
      joyIndex: new Date().getDate() % DATA.joyPrompts.length
    };
  }

  let state = loadState();
  let activeTier = 'all';
  let activeCat = 'All';
  let activeCuisine = 'indian';
  let searchQuery = '';
  let activeQrStream = null;
  let qrScanRaf = null;

  function getAllRecipes() {
    const rest = DATA.recipes.find((r) => r.id === 'restaurant-night');
    const builtIn = DATA.recipes.filter((r) => r.id !== 'restaurant-night');
    return [...state.customRecipes, ...builtIn, ...(rest ? [rest] : [])];
  }

  function saveState() {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); }
    catch (_) { showToast('Storage almost full — try smaller recipe photos'); }
  }

  function showToast(msg) {
    const el = document.getElementById('toast');
    el.textContent = msg;
    el.hidden = false;
    clearTimeout(showToast._t);
    showToast._t = setTimeout(() => { el.hidden = true; }, 2600);
  }

  function escapeHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function getTodayIdx() {
    const d = new Date().getDay();
    return d === 0 ? 6 : d - 1;
  }

  function stopQrCamera() {
    if (qrScanRaf) { cancelAnimationFrame(qrScanRaf); qrScanRaf = null; }
    if (activeQrStream) {
      activeQrStream.getTracks().forEach((t) => t.stop());
      activeQrStream = null;
    }
  }

  // THEME
  function applyTheme() {
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    const isDark = state.theme === 'dark' || (state.theme === 'auto' && prefersDark);
    document.documentElement.setAttribute('data-theme', isDark ? 'dark' : 'light');
    document.getElementById('theme-icon').textContent = isDark ? '☀' : '☾';
  }

  document.getElementById('btn-theme').addEventListener('click', () => {
    const current = document.documentElement.getAttribute('data-theme');
    state.theme = current === 'dark' ? 'light' : 'dark';
    saveState();
    applyTheme();
  });

  window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', () => {
    if (state.theme === 'auto') applyTheme();
  });

  // NAVIGATION
  function switchTab(tabName) {
    document.querySelectorAll('.tab-panel').forEach((p) => {
      p.hidden = p.id !== `panel-${tabName}`;
    });
    document.querySelectorAll('.nav-item').forEach((btn) => {
      const active = btn.dataset.tab === tabName;
      btn.classList.toggle('active', active);
      btn.setAttribute('aria-selected', String(active));
    });
    window.scrollTo({ top: 0, behavior: 'instant' });
  }

  document.querySelectorAll('.nav-item').forEach((btn) => {
    btn.addEventListener('click', () => switchTab(btn.dataset.tab));
  });

  // TODAY PANEL
  function renderToday() {
    const idx = getTodayIdx();
    const dayName = DATA.days[idx];
    const entry = state.plan[idx];
    const allRecipes = getAllRecipes();
    const grain = DATA.porridge.grains.find((g) => g.id === entry.grain) || DATA.porridge.grains[0];
    const fruit = DATA.porridge.fruits.find((f) => f.id === entry.fruit) || DATA.porridge.fruits[0];
    const recipe = allRecipes.find((r) => r.id === entry.evening) || allRecipes[0];

    document.getElementById('today-day-label').textContent = dayName;
    document.getElementById('today-morning-title').innerHTML =
      `${grain.en} Porridge + ${fruit.en} <span class="sanskrit">(${grain.sa} <span class="devanagari">${grain.deva}</span>)</span>`;
    document.getElementById('today-morning-desc').textContent =
      `Cooked in water with ${fruit.de}, 1 tbsp dark raisins (Drākṣā), and your 6-spice mix (cinnamon, cardamom, ginger, turmeric, cumin, pinch of black pepper).`;

    const saSpan = recipe.sa ? ` <span class="sanskrit">(${escapeHtml(recipe.sa)} <span class="devanagari">${escapeHtml(recipe.deva || '')}</span>)</span>` : '';
    document.getElementById('today-evening-title').innerHTML = `${escapeHtml(recipe.name)}${saSpan}`;
    document.getElementById('today-evening-desc').textContent = `${recipe.de ? recipe.de + ' · ' : ''}${recipe.time} — ${recipe.summary}`;

    const btnEv = document.getElementById('btn-open-evening-recipe');
    btnEv.onclick = () => {
      if (recipe.id === 'restaurant-night') switchTab('dining');
      else openRecipeModal(recipe);
    };

    const prompt = DATA.joyPrompts[state.joyIndex % DATA.joyPrompts.length];
    document.getElementById('joy-quote').textContent = prompt.quote;
    document.getElementById('joy-sub').textContent = prompt.sub;

    document.getElementById('rem-morning').value = state.reminders.morning;
    document.getElementById('rem-midday').value = state.reminders.midday;
    document.getElementById('rem-evening').value = state.reminders.evening;

    const hr = new Date().getHours();
    const status = hr < 11
      ? 'Morning · Porridge & Prayer'
      : hr < 16
        ? 'Midday · Warm Tea & Joy Pause'
        : 'Evening · Light Meal & Stillness';
    document.getElementById('rhythm-status').textContent = status;
  }

  document.getElementById('btn-next-joy').addEventListener('click', () => {
    state.joyIndex = (state.joyIndex + 1) % DATA.joyPrompts.length;
    saveState();
    renderToday();
  });

  document.getElementById('btn-jump-dining').addEventListener('click', () => switchTab('dining'));

  // DIALOG
  function openDialog(titleHtml, bodyHtml) {
    stopQrCamera();
    document.getElementById('dialog-title').innerHTML = titleHtml;
    document.getElementById('dialog-body').innerHTML = bodyHtml;
    document.getElementById('app-dialog').showModal();
  }

  document.getElementById('btn-close-dialog').addEventListener('click', () => {
    stopQrCamera();
    document.getElementById('app-dialog').close();
  });

  document.getElementById('app-dialog').addEventListener('close', stopQrCamera);
  document.getElementById('app-dialog').addEventListener('click', (e) => {
    if (e.target.id === 'app-dialog') {
      stopQrCamera();
      e.target.close();
    }
  });

  document.getElementById('btn-open-porridge').addEventListener('click', () => {
    const spiceRows = DATA.porridge.spices.map((s) => `
      <tr>
        <td><strong>${s.name}</strong><br><span class="food-de">${s.de} · <span class="sanskrit">${s.sa} <span class="devanagari">${s.deva}</span></span></span></td>
        <td>${s.perServing}</td>
        <td>${s.parts} ${s.parts === 1 ? 'part' : 'parts'}</td>
      </tr>
    `).join('');

    openDialog(
      'Morning Porridge &amp; Spice Jar <span class="sanskrit">Yavāgū <span class="devanagari">यवागू</span></span>',
      `
      <p><strong>Base (1 serving):</strong> Dry-toast <strong>½ cup millet (Kaṅgu) or barley (Yava)</strong> for 1–2 min. Add <strong>1½–2 cups water</strong>, ½ diced pear or tart apple (or berries), <strong>1 tbsp dark raisins (Drākṣā)</strong>, and your spice mix. Simmer until soft and brothy-light. Optional finish: ½ tsp organic ghee (Ghṛta) + 1 tsp black sesame (Kṛṣṇa Tila).</p>
      <h3 style="margin:12px 0 6px;font-size:0.95rem;">6-Spice Mix &amp; Batch Jar Ratio</h3>
      <table class="spice-table">
        <thead><tr><th>Spice</th><th>1 Bowl</th><th>Jar Ratio</th></tr></thead>
        <tbody>${spiceRows}</tbody>
      </table>
      <p class="muted-note">Mix a jar using the parts column (e.g. 4 tbsp cinnamon : 2 tbsp cardamom : 2 tbsp dry ginger : 2 tbsp turmeric : 1 tbsp cumin : ½ tbsp black pepper) and stir <strong>1–1¼ tsp</strong> into your pot each morning.</p>
      `
    );
  });

  function openRecipeModal(recipe) {
    const ings = (recipe.ingredients || []).map((i) => `<li>${escapeHtml(i.item)}</li>`).join('');
    const photoHtml = recipe.photo ? `<img src="${recipe.photo}" alt="${escapeHtml(recipe.name)}" class="recipe-thumb" />` : '';
    const linkHtml = recipe.sourceUrl ? `<p style="margin:8px 0;"><a href="${escapeHtml(recipe.sourceUrl)}" target="_blank" rel="noopener" style="color:var(--radha);font-weight:700;">Open Source Link ↗</a></p>` : '';
    const delBtn = recipe.custom ? `<div class="btn-row"><button type="button" class="btn btn-ghost btn-sm" id="btn-delete-custom-recipe">Delete Custom Recipe</button></div>` : '';

    openDialog(
      escapeHtml(recipe.name),
      `
      <p class="muted-note">${escapeHtml(recipe.de || '')}${recipe.sa ? ` · <span class="sanskrit">${escapeHtml(recipe.sa)} <span class="devanagari">${escapeHtml(recipe.deva || '')}</span></span>` : ''} · ${escapeHtml(recipe.time || '20 min')}</p>
      <div class="tag-row" style="margin-bottom:10px;">${(recipe.elements || ['Custom']).map((t) => `<span class="pill pill-water">${escapeHtml(t)}</span>`).join('')}</div>
      ${photoHtml}
      ${linkHtml}
      ${ings ? `<h3 style="margin:10px 0 6px;font-size:0.92rem;">Ingredients</h3><ul class="clean-list">${ings}</ul>` : ''}
      <h3 style="margin:12px 0 6px;font-size:0.92rem;">Preparation (Fresh Prāṇa)</h3>
      <p style="margin:0;white-space:pre-line;">${escapeHtml(recipe.steps || 'Prepare fresh with calm mind.')}</p>
      ${delBtn}
      `
    );

    if (recipe.custom) {
      document.getElementById('btn-delete-custom-recipe').onclick = () => {
        state.customRecipes = state.customRecipes.filter((r) => r.id !== recipe.id);
        state.plan.forEach((d) => { if (d.evening === recipe.id) d.evening = 'mung-ginger-soup'; });
        saveState();
        document.getElementById('app-dialog').close();
        renderAll();
        showToast('Custom recipe removed');
      };
    }
  }

  // GUESS GROCERY AISLE FOR MANUAL INGREDIENTS
  function guessAisle(text) {
    const t = text.toLowerCase();
    if (/dal|lentil|linse|bean|bohne|millet|hirse|barley|gerste|quinoa|buckwheat|buchweizen|rice|reis|chickpea|kicher|oat|hafer/.test(t)) return 'Grains & Legumes';
    if (/ginger|ingwer|turmeric|kurkuma|cumin|kreuzkümmel|cardamom|kardamom|cinnamon|zimt|pepper|pfeffer|fennel seed|salt|salz|ghee|oil|öl|sesame|sesam|seed|kern|tea|tee|herb|spice/.test(t)) return 'Spices & Tea';
    return 'Produce';
  }

  function compressImageFile(file) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onerror = reject;
      reader.onload = () => {
        const img = new Image();
        img.onerror = reject;
        img.onload = () => {
          const maxW = 800;
          const scale = img.width > maxW ? maxW / img.width : 1;
          const canvas = document.createElement('canvas');
          canvas.width = Math.round(img.width * scale);
          canvas.height = Math.round(img.height * scale);
          const ctx = canvas.getContext('2d');
          ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
          resolve(canvas.toDataURL('image/jpeg', 0.72));
        };
        img.src = reader.result;
      };
      reader.readAsDataURL(file);
    });
  }

  // ADD RECIPE MODAL (BY HAND / PREFILLED FROM PHOTO OR QR)
  function openAddRecipeModal(prefill = {}) {
    let attachedPhoto = prefill.photo || '';
    const ingLines = Array.isArray(prefill.ingredients)
      ? prefill.ingredients.map((i) => (typeof i === 'string' ? i : i.item)).join('\n')
      : (prefill.ingredientsText || '');

    openDialog(
      'Add Sattvic Recipe <span class="sanskrit">Nava Pāka <span class="devanagari">नव पाक</span></span>',
      `
      <form id="add-recipe-form">
        <label class="form-field">Recipe Name *
          <input type="text" id="rec-name" required placeholder="e.g. Spiced Fennel & Mung Soup" value="${escapeHtml(prefill.name || '')}" />
        </label>
        <div class="day-fields" style="margin-top:0;margin-bottom:10px;">
          <label>German Name
            <input type="text" id="rec-de" placeholder="e.g. Fenchel-Mung-Suppe" value="${escapeHtml(prefill.de || '')}" />
          </label>
          <label>Prep Time
            <input type="text" id="rec-time" placeholder="20 min" value="${escapeHtml(prefill.time || '20 min')}" />
          </label>
        </div>
        <label class="form-field">Sanskrit Name (optional)
          <input type="text" id="rec-sa" placeholder="e.g. Miśreyā-Yūṣa" value="${escapeHtml(prefill.sa || '')}" />
        </label>
        <label class="form-field">Ingredients (one per line — feeds Grocery List)
          <textarea id="rec-ings" rows="4" placeholder="Yellow split mung beans&#10;Fennel bulb&#10;Fresh ginger&#10;Cumin &amp; turmeric">${escapeHtml(ingLines)}</textarea>
        </label>
        <label class="form-field">Preparation Steps / Notes
          <textarea id="rec-steps" rows="3" placeholder="Simmer gently until tender…">${escapeHtml(prefill.steps || '')}</textarea>
        </label>
        <label class="form-field">Source URL (optional, from QR)
          <input type="url" id="rec-url" placeholder="https://…" value="${escapeHtml(prefill.sourceUrl || '')}" />
        </label>
        <div style="margin-bottom:12px;">
          <div id="rec-photo-preview">${attachedPhoto ? `<img src="${attachedPhoto}" class="recipe-thumb" alt="Recipe preview" />` : ''}</div>
          <label class="btn btn-secondary btn-sm" style="cursor:pointer;">
            📷 ${attachedPhoto ? 'Replace Photo' : 'Attach / Take Photo'}
            <input type="file" id="rec-modal-photo" accept="image/*" capture="environment" hidden />
          </label>
        </div>
        <button type="submit" class="btn btn-primary btn-full">Save Recipe to App</button>
      </form>
      `
    );

    document.getElementById('rec-modal-photo').addEventListener('change', async (e) => {
      const file = e.target.files && e.target.files[0];
      if (!file) return;
      try {
        attachedPhoto = await compressImageFile(file);
        document.getElementById('rec-photo-preview').innerHTML = `<img src="${attachedPhoto}" class="recipe-thumb" alt="Recipe preview" />`;
      } catch (_) {
        showToast('Could not read photo');
      }
    });

    document.getElementById('add-recipe-form').addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('rec-name').value.trim();
      if (!name) return;
      const de = document.getElementById('rec-de').value.trim();
      const time = document.getElementById('rec-time').value.trim() || '20 min';
      const sa = document.getElementById('rec-sa').value.trim();
      const steps = document.getElementById('rec-steps').value.trim();
      const sourceUrl = document.getElementById('rec-url').value.trim();
      const rawIngs = document.getElementById('rec-ings').value
        .split('\n')
        .map((s) => s.trim())
        .filter(Boolean);

      const newRec = {
        id: 'custom-' + Date.now(),
        custom: true,
        name,
        de,
        sa,
        deva: '',
        time,
        elements: ['My Recipe', 'Sattvic'],
        summary: steps ? steps.slice(0, 90) + (steps.length > 90 ? '…' : '') : 'Personal Sattvic Kapha recipe.',
        ingredients: rawIngs.map((item) => ({ item, aisle: guessAisle(item) })),
        steps: steps || 'Prepare fresh with calm presence.',
        photo: attachedPhoto,
        sourceUrl
      };

      state.customRecipes.unshift(newRec);
      saveState();
      document.getElementById('app-dialog').close();
      renderAll();
      showToast(`Saved "${name}"`);
    });
  }

  function handleDecodedQrText(raw) {
    const text = String(raw || '').trim();
    if (!text) return;
    stopQrCamera();
    try {
      const obj = JSON.parse(text);
      if (obj && obj.name) {
        openAddRecipeModal(obj);
        showToast('QR recipe decoded — review & save!');
        return;
      }
    } catch (_) {}

    if (/^https?:\/\//i.test(text)) {
      openAddRecipeModal({
        name: 'Scanned Web Recipe',
        sourceUrl: text,
        steps: `Imported from QR link: ${text}`
      });
      showToast('QR link captured — add title & save!');
    } else {
      const lines = text.split('\n').map((l) => l.trim()).filter(Boolean);
      openAddRecipeModal({
        name: lines[0] || 'Scanned QR Recipe',
        steps: lines.slice(1).join('\n') || text
      });
      showToast('QR text captured — review & save!');
    }
  }

  function openQrScannerModal() {
    const hasDetector = 'BarcodeDetector' in window;
    openDialog(
      'Scan Recipe QR Code <span class="sanskrit">Camera</span>',
      `
      <div id="qr-live-area">
        <video id="qr-video" class="qr-video" playsinline muted></video>
        <p class="muted-note" id="qr-status">${hasDetector ? 'Point your camera at a recipe QR code…' : 'Live QR detection works natively on Android Chrome. On this browser, you can paste a QR link/text below.'}</p>
      </div>
      <div class="btn-row" style="margin-bottom:12px;">
        ${hasDetector ? `<label class="btn btn-secondary btn-sm" style="cursor:pointer;">Scan QR from Photo<input type="file" id="qr-file-input" accept="image/*" hidden /></label>` : ''}
      </div>
      <label class="form-field">Or paste QR text / recipe link directly:
        <textarea id="qr-manual-paste" rows="3" placeholder="Paste a recipe URL or JSON text…"></textarea>
      </label>
      <button type="button" class="btn btn-primary btn-full" id="btn-qr-use-text">Import into Recipe Form</button>
      `
    );

    document.getElementById('btn-qr-use-text').onclick = () => {
      const val = document.getElementById('qr-manual-paste').value.trim();
      if (!val) { showToast('Paste a link or recipe text first'); return; }
      handleDecodedQrText(val);
    };

    if (hasDetector) {
      const detector = new window.BarcodeDetector({ formats: ['qr_code'] });

      const qrFile = document.getElementById('qr-file-input');
      if (qrFile) {
        qrFile.addEventListener('change', async (e) => {
          const file = e.target.files && e.target.files[0];
          if (!file) return;
          try {
            const bmp = await createImageBitmap(file);
            const codes = await detector.detect(bmp);
            if (codes.length && codes[0].rawValue) {
              handleDecodedQrText(codes[0].rawValue);
            } else {
              showToast('No QR code found in that photo');
            }
          } catch (_) {
            showToast('Could not scan QR from photo');
          }
        });
      }

      if (navigator.mediaDevices && navigator.mediaDevices.getUserMedia) {
        navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' } })
          .then((stream) => {
            activeQrStream = stream;
            const video = document.getElementById('qr-video');
            if (!video) { stopQrCamera(); return; }
            video.srcObject = stream;
            video.play();

            const tick = async () => {
              if (!activeQrStream) return;
              if (video.readyState === video.HAVE_ENOUGH_DATA) {
                try {
                  const codes = await detector.detect(video);
                  if (codes.length && codes[0].rawValue) {
                    handleDecodedQrText(codes[0].rawValue);
                    return;
                  }
                } catch (_) {}
              }
              qrScanRaf = requestAnimationFrame(tick);
            };
            qrScanRaf = requestAnimationFrame(tick);
          })
          .catch(() => {
            const st = document.getElementById('qr-status');
            if (st) st.textContent = 'Camera access unavailable — use "Scan QR from Photo" or paste the link below.';
          });
      }
    } else {
      const vid = document.getElementById('qr-video');
      if (vid) vid.hidden = true;
    }
  }

  document.getElementById('btn-add-recipe-manual').addEventListener('click', () => openAddRecipeModal());
  document.getElementById('btn-scan-recipe-qr').addEventListener('click', () => openQrScannerModal());
  document.getElementById('btn-add-recipe-photo').addEventListener('click', () => {
    document.getElementById('recipe-photo-input').click();
  });
  document.getElementById('recipe-photo-input').addEventListener('change', async (e) => {
    const file = e.target.files && e.target.files[0];
    e.target.value = '';
    if (!file) return;
    try {
      const photo = await compressImageFile(file);
      openAddRecipeModal({ photo });
    } catch (_) {
      showToast('Could not load photo');
    }
  });

  // .ICS CALENDAR REMINDER GENERATOR
  ['rem-morning', 'rem-midday', 'rem-evening'].forEach((id) => {
    document.getElementById(id).addEventListener('change', (e) => {
      const key = id.replace('rem-', '');
      state.reminders[key] = e.target.value;
      saveState();
    });
  });

  function pad2(n) { return String(n).padStart(2, '0'); }

  function formatLocalCalDate(hhmm, addMinutes = 0) {
    const [h, m] = (hhmm || '08:00').split(':').map(Number);
    const d = new Date();
    d.setHours(h, m + addMinutes, 0, 0);
    return `${d.getFullYear()}${pad2(d.getMonth() + 1)}${pad2(d.getDate())}T${pad2(d.getHours())}${pad2(d.getMinutes())}00`;
  }

  function formatUtcStamp() {
    const d = new Date();
    return `${d.getUTCFullYear()}${pad2(d.getUTCMonth() + 1)}${pad2(d.getUTCDate())}T${pad2(d.getUTCHours())}${pad2(d.getUTCMinutes())}${pad2(d.getUTCSeconds())}Z`;
  }

  function getReminderEvents() {
    return [
      {
        key: 'morning',
        uid: 'pranawater-morning@pranawater.app',
        time: state.reminders.morning,
        summary: 'Morning Prayer & Spiced Porridge (Prarthana · Yavagu)',
        desc: 'Take 2 slow breaths of gratitude, enjoy warm millet/barley fruit porridge with your 6-spice mix, leave 1/4 empty (Mitahara), and savor the morning!'
      },
      {
        key: 'midday',
        uid: 'pranawater-midday@pranawater.app',
        time: state.reminders.midday,
        summary: 'Midday Herbal Tea & Joy Pause (Ananda · Usnodaka)',
        desc: 'Step away from screens! Sip warm CCF, tulsi, or ginger-mint tea, stretch, laugh, and enjoy life. Optional light fruit or seeds only if genuinely hungry.'
      },
      {
        key: 'evening',
        uid: 'pranawater-evening@pranawater.app',
        time: state.reminders.evening,
        summary: 'Evening Prayer & Light Sattvic Meal (Dwibhojana)',
        desc: 'Pause for gratitude before eating your light warm evening meal (or enjoy Restaurant Mode with friends). Finish 3+ hours before sleep.'
      }
    ];
  }

  function openGoogleCalendarReminder(key) {
    const ev = getReminderEvents().find((x) => x.key === key);
    if (!ev) return;
    const start = formatLocalCalDate(ev.time, 0);
    const end = formatLocalCalDate(ev.time, 20);
    const params = new URLSearchParams({
      action: 'TEMPLATE',
      text: ev.summary,
      details: ev.desc,
      dates: `${start}/${end}`,
      recur: 'RRULE:FREQ=DAILY'
    });
    window.open(`https://calendar.google.com/calendar/render?${params.toString()}`, '_blank', 'noopener');
  }

  document.getElementById('btn-gcal-morning').addEventListener('click', () => openGoogleCalendarReminder('morning'));
  document.getElementById('btn-gcal-midday').addEventListener('click', () => openGoogleCalendarReminder('midday'));
  document.getElementById('btn-gcal-evening').addEventListener('click', () => openGoogleCalendarReminder('evening'));

  document.getElementById('btn-download-ics').addEventListener('click', () => {
    const events = getReminderEvents();
    const stamp = formatUtcStamp();

    const lines = [
      'BEGIN:VCALENDAR',
      'VERSION:2.0',
      'PRODID:-//Prana & Water//Sattvic Kapha Companion//EN',
      'CALSCALE:GREGORIAN',
      'METHOD:PUBLISH'
    ];

    events.forEach((ev) => {
      const start = formatLocalCalDate(ev.time, 0);
      const end = formatLocalCalDate(ev.time, 20);
      lines.push(
        'BEGIN:VEVENT',
        `UID:${ev.uid}`,
        `DTSTAMP:${stamp}`,
        `DTSTART:${start}`,
        `DTEND:${end}`,
        'RRULE:FREQ=DAILY',
        `SUMMARY:${ev.summary}`,
        `DESCRIPTION:${ev.desc}`,
        'BEGIN:VALARM',
        'TRIGGER:-PT0M',
        'ACTION:DISPLAY',
        `DESCRIPTION:${ev.summary}`,
        'END:VALARM',
        'END:VEVENT'
      );
    });

    lines.push('END:VCALENDAR');
    const blob = new Blob([lines.join('\r\n') + '\r\n'], { type: 'text/calendar;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'prana-water-daily-reminders.ics';
    a.click();
    URL.revokeObjectURL(url);
    showToast('Calendar file (.ics) downloaded!');
  });

  // FOOD COMPASS
  function renderCatFilters() {
    const wrap = document.getElementById('cat-filters');
    wrap.innerHTML = DATA.categories.map((cat) =>
      `<button type="button" class="chip ${cat === activeCat ? 'active' : ''}" data-cat="${cat}">${cat}</button>`
    ).join('');
    wrap.querySelectorAll('.chip').forEach((btn) => {
      btn.addEventListener('click', () => {
        activeCat = btn.dataset.cat;
        renderCatFilters();
        renderFoods();
      });
    });
  }

  document.querySelectorAll('#tier-filters .chip').forEach((btn) => {
    btn.addEventListener('click', () => {
      activeTier = btn.dataset.tier;
      document.querySelectorAll('#tier-filters .chip').forEach((b) => b.classList.toggle('active', b === btn));
      renderFoods();
    });
  });

  document.getElementById('food-search').addEventListener('input', (e) => {
    searchQuery = e.target.value.trim().toLowerCase();
    renderFoods();
  });

  function renderFoods() {
    const list = document.getElementById('food-list');
    const filtered = DATA.foods.filter((f) => {
      if (activeTier !== 'all' && f.tier !== activeTier) return false;
      if (activeCat !== 'All' && f.cat !== activeCat) return false;
      if (searchQuery) {
        const hay = `${f.en} ${f.de} ${f.sa || ''} ${f.deva || ''} ${f.note} ${f.tags.join(' ')}`.toLowerCase();
        if (!hay.includes(searchQuery)) return false;
      }
      return true;
    });

    if (!filtered.length) {
      list.innerHTML = `<div class="card"><p class="muted-note" style="margin:0;">No foods match "${escapeHtml(searchQuery)}". Try another English, German, or Sanskrit term.</p></div>`;
      return;
    }

    const tierLabels = { ideal: '● Ideal', moderate: '◐ Lightly', avoid: '✕ Avoid' };
    list.innerHTML = filtered.map((f) => `
      <article class="food-item tier-${f.tier}">
        <div class="food-top">
          <div>
            <span class="food-name">${f.en}</span>
            <span class="food-de"> · ${f.de}</span>
            ${f.sa ? `<div class="sanskrit" style="font-size:0.83rem;">${f.sa} <span class="devanagari">${f.deva || ''}</span></div>` : ''}
          </div>
          <span class="pill pill-${f.tier}">${tierLabels[f.tier]}</span>
        </div>
        <p class="food-note">${f.note}</p>
        <div class="tag-row">
          ${f.tags.map((t) => `<span class="pill pill-metal">${t}</span>`).join('')}
        </div>
      </article>
    `).join('');
  }

  // RESTAURANT MODE
  function renderDining() {
    const tabWrap = document.getElementById('cuisine-tabs');
    tabWrap.innerHTML = DATA.cuisines.map((c) =>
      `<button type="button" class="chip ${c.id === activeCuisine ? 'active' : ''}" data-cuisine="${c.id}">${c.name}</button>`
    ).join('');
    tabWrap.querySelectorAll('.chip').forEach((btn) => {
      btn.addEventListener('click', () => {
        activeCuisine = btn.dataset.cuisine;
        renderDining();
      });
    });

    const c = DATA.cuisines.find((x) => x.id === activeCuisine) || DATA.cuisines[0];
    document.getElementById('dining-content').innerHTML = `
      <article class="card">
        <div class="card-header-row">
          <h3 class="section-title">${c.name} <span class="food-de">· ${c.de}</span></h3>
          <span class="sanskrit">${c.sa} <span class="devanagari">${c.deva}</span></span>
        </div>

        <div class="tier-box tier-box-ideal">
          <h4>● Tier 1 — Ideal Sattvic &amp; Kapha</h4>
          <ul>${c.ideal.map((i) => `<li>${i}</li>`).join('')}</ul>
        </div>

        <div class="tier-box tier-box-comp">
          <h4>◐ Tier 2 — Smart Real-World Compromise</h4>
          <ul>${c.compromise.map((i) => `<li>${i}</li>`).join('')}</ul>
        </div>

        <div class="tier-box tier-box-avoid">
          <h4>✕ Skip When Possible</h4>
          <ul>${c.avoid.map((i) => `<li>${i}</li>`).join('')}</ul>
        </div>

        <h4 style="margin:12px 0 8px;font-size:0.88rem;">Quick Waiter Phrases (Deutsch / English)</h4>
        ${c.phrases.map((p) => `
          <div class="phrase-card">
            <div class="phrase-de">„${p.de}“</div>
            <div class="phrase-en">${p.en}</div>
          </div>
        `).join('')}
      </article>
    `;
  }

  // PLANNER, GROCERY & RECIPES
  document.querySelectorAll('.subtab').forEach((btn) => {
    btn.addEventListener('click', () => {
      const target = btn.dataset.subtab;
      document.querySelectorAll('.subtab').forEach((b) => b.classList.toggle('active', b === btn));
      document.getElementById('planner-week-view').hidden = target !== 'week';
      document.getElementById('planner-grocery-view').hidden = target !== 'grocery';
      document.getElementById('planner-recipes-view').hidden = target !== 'recipes';
    });
  });

  function renderWeek() {
    const todayIdx = getTodayIdx();
    const allRecipes = getAllRecipes();
    const grid = document.getElementById('week-grid');
    grid.innerHTML = DATA.days.map((day, idx) => {
      const entry = state.plan[idx];
      return `
        <div class="day-card ${idx === todayIdx ? 'is-today' : ''}">
          <div class="card-header-row" style="margin-bottom:0;">
            <strong>${day}</strong>
            ${idx === todayIdx ? '<span class="pill pill-radha">Today</span>' : '<span class="muted-note" style="margin:0;">2-Meal Rhythm</span>'}
          </div>
          <div class="day-fields">
            <label>Morning Grain
              <select data-day="${idx}" data-field="grain">
                ${DATA.porridge.grains.map((g) => `<option value="${g.id}" ${g.id === entry.grain ? 'selected' : ''}>${g.en} (${g.sa})</option>`).join('')}
              </select>
            </label>
            <label>Cooked-in Fruit
              <select data-day="${idx}" data-field="fruit">
                ${DATA.porridge.fruits.map((f) => `<option value="${f.id}" ${f.id === entry.fruit ? 'selected' : ''}>${f.en}</option>`).join('')}
              </select>
            </label>
            <label class="full-span">Early Evening Meal
              <select data-day="${idx}" data-field="evening">
                ${allRecipes.map((r) => `<option value="${r.id}" ${r.id === entry.evening ? 'selected' : ''}>${r.custom ? '★ ' : ''}${escapeHtml(r.name)} (${escapeHtml(r.time)})</option>`).join('')}
              </select>
            </label>
          </div>
        </div>
      `;
    }).join('');

    grid.querySelectorAll('select').forEach((sel) => {
      sel.addEventListener('change', (e) => {
        const d = Number(e.target.dataset.day);
        const f = e.target.dataset.field;
        state.plan[d][f] = e.target.value;
        saveState();
        renderToday();
        renderGrocery();
      });
    });
  }

  document.getElementById('btn-autofill-week').addEventListener('click', () => {
    state.plan = defaultPlan();
    saveState();
    renderWeek();
    renderToday();
    renderGrocery();
    showToast('Balanced Sattvic Kapha week loaded');
  });

  function computeGroceryItems() {
    const map = new Map();
    const allRecipes = getAllRecipes();
    state.plan.forEach((day) => {
      const rec = allRecipes.find((r) => r.id === day.evening);
      if (rec && rec.ingredients) {
        rec.ingredients.forEach((ing) => {
          if (!map.has(ing.item)) map.set(ing.item, { item: ing.item, aisle: ing.aisle });
        });
      }
    });
    state.customGrocery.forEach((c) => {
      if (!map.has(c.item)) map.set(c.item, c);
    });
    return Array.from(map.values());
  }

  function renderGrocery() {
    const items = computeGroceryItems();
    const uncheckedCount = items.filter((i) => !state.checkedGrocery[i.item]).length;
    document.getElementById('grocery-badge').textContent = String(uncheckedCount);

    const grouped = {};
    items.forEach((it) => {
      const aisle = it.aisle || 'Other';
      if (!grouped[aisle]) grouped[aisle] = [];
      grouped[aisle].push(it);
    });

    const order = ['Produce', 'Grains & Legumes', 'Spices & Tea', 'Other'];
    const keys = [...order.filter((k) => grouped[k]), ...Object.keys(grouped).filter((k) => !order.includes(k))];

    const wrap = document.getElementById('grocery-groups');
    if (!keys.length) {
      wrap.innerHTML = '<div class="card"><p class="muted-note" style="margin:0;">Your grocery list is empty. Plan meals or tap "+ Porridge Essentials".</p></div>';
      return;
    }

    wrap.innerHTML = keys.map((aisle) => `
      <div class="grocery-group">
        <h3>${aisle}</h3>
        ${grouped[aisle].map((it) => {
          const checked = Boolean(state.checkedGrocery[it.item]);
          return `
            <label class="grocery-row ${checked ? 'checked' : ''}">
              <input type="checkbox" data-item="${encodeURIComponent(it.item)}" ${checked ? 'checked' : ''} />
              <span>${escapeHtml(it.item)}</span>
            </label>
          `;
        }).join('')}
      </div>
    `).join('');

    wrap.querySelectorAll('input[type="checkbox"]').forEach((cb) => {
      cb.addEventListener('change', (e) => {
        const key = decodeURIComponent(e.target.dataset.item);
        state.checkedGrocery[key] = e.target.checked;
        saveState();
        renderGrocery();
      });
    });
  }

  document.getElementById('btn-add-porridge-staples').addEventListener('click', () => {
    DATA.porridge.staples.forEach((st) => {
      if (!state.customGrocery.some((x) => x.item === st.item)) {
        state.customGrocery.push({ item: st.item, aisle: st.aisle });
      }
      state.checkedGrocery[st.item] = false;
    });
    saveState();
    renderGrocery();
    showToast('Morning Porridge essentials added');
  });

  document.getElementById('btn-clear-checked').addEventListener('click', () => {
    state.customGrocery = state.customGrocery.filter((c) => !state.checkedGrocery[c.item]);
    Object.keys(state.checkedGrocery).forEach((k) => {
      if (state.checkedGrocery[k]) delete state.checkedGrocery[k];
    });
    saveState();
    renderGrocery();
    showToast('Checked items cleared');
  });

  document.getElementById('custom-grocery-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const input = document.getElementById('custom-grocery-input');
    const val = input.value.trim();
    if (!val) return;
    state.customGrocery.push({ item: val, aisle: guessAisle(val) });
    state.checkedGrocery[val] = false;
    input.value = '';
    saveState();
    renderGrocery();
  });

  function renderRecipes() {
    const wrap = document.getElementById('recipe-bank');
    const list = getAllRecipes().filter((r) => r.id !== 'restaurant-night');
    wrap.innerHTML = list.map((r) => `
      <article class="card">
        <div class="card-header-row">
          <h3 class="section-title">${r.custom ? '★ ' : ''}${escapeHtml(r.name)}</h3>
          <span class="pill ${r.custom ? 'pill-radha' : 'pill-gold'}">${escapeHtml(r.time)}</span>
        </div>
        <p class="muted-note" style="margin-bottom:6px;">${escapeHtml(r.de || '')}${r.sa ? ` · <span class="sanskrit">${escapeHtml(r.sa)} <span class="devanagari">${escapeHtml(r.deva || '')}</span></span>` : ''}</p>
        ${r.photo ? `<img src="${r.photo}" alt="${escapeHtml(r.name)}" class="recipe-thumb" />` : ''}
        <p style="margin:0 0 10px;font-size:0.86rem;">${escapeHtml(r.summary)}</p>
        <button type="button" class="btn btn-secondary btn-sm" data-recipe="${r.id}">Open Recipe</button>
      </article>
    `).join('');

    wrap.querySelectorAll('[data-recipe]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const rec = getAllRecipes().find((r) => r.id === btn.dataset.recipe);
        if (rec) openRecipeModal(rec);
      });
    });
  }

  // BACKUP / RESTORE MODAL
  document.getElementById('btn-backup-data').addEventListener('click', () => {
    const json = JSON.stringify(state, null, 2);
    openDialog(
      'Backup &amp; Restore Planner',
      `
      <p class="muted-note">Your planner &amp; custom recipes are stored privately on your phone. Download a backup anytime.</p>
      <div class="btn-row" style="margin-bottom:12px;">
        <button type="button" class="btn btn-primary btn-sm" id="btn-export-json">Download JSON Backup</button>
      </div>
      <label class="form-field">Or paste backup JSON to restore:
        <textarea id="restore-json" rows="5" style="font-family:monospace;font-size:0.75rem;"></textarea>
      </label>
      <div class="btn-row"><button type="button" class="btn btn-secondary btn-sm" id="btn-import-json">Restore from Text</button></div>
      `
    );
    document.getElementById('btn-export-json').onclick = () => {
      const blob = new Blob([json], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'pranawater-backup.json';
      a.click();
      URL.revokeObjectURL(url);
      showToast('Backup downloaded');
    };
    document.getElementById('btn-import-json').onclick = () => {
      try {
        const parsed = JSON.parse(document.getElementById('restore-json').value);
        if (parsed && Array.isArray(parsed.plan) && parsed.plan.length === 7) {
          state = { ...state, ...parsed };
          saveState();
          renderAll();
          document.getElementById('app-dialog').close();
          showToast('Backup restored!');
        } else {
          showToast('Invalid backup format');
        }
      } catch (_) {
        showToast('Could not parse JSON');
      }
    };
  });

  // YOGIC RULES
  function renderYogic() {
    document.getElementById('yogic-rules-list').innerHTML = DATA.yogicRules.map((r) => `<li>${r}</li>`).join('');
    document.getElementById('joy-rules-list').innerHTML = DATA.joyRules.map((r) => `<li>${r}</li>`).join('');
  }

  // SERVICE WORKER
  if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('./sw.js').catch(() => {});
    });
  }

  function renderAll() {
    applyTheme();
    renderToday();
    renderCatFilters();
    renderFoods();
    renderDining();
    renderWeek();
    renderGrocery();
    renderRecipes();
    renderYogic();
  }

  renderAll();
})();
