(() => {
  'use strict';

  const DATA = window.PCOMANDATA;
  const QUIZ = Array.isArray(window.PCOMANQUIZ) ? window.PCOMANQUIZ : [];
  const EXTRA_QA = Array.isArray(window.PCOMANEXTRAQA) ? window.PCOMANEXTRAQA : [];
  const CHEATS = Array.isArray(window.PCOMANCHEATS) ? window.PCOMANCHEATS : [];
  const app = document.getElementById('app');
  const sleepEl = document.getElementById('sleep-audio');
  const STORAGE_KEY = 'pcoman-sustentacion-v1';
  const TOTAL_MOCK_SECONDS = 20 * 60;

  const SLEEP_TRACKS = {
    full: {
      src: 'audio/guion-completo.mp3',
      title: 'Guion completo',
      scope: '14 secciones · 17 min',
      desc: 'Todo el guion en orden, con títulos de diapositiva y pausas entre secciones.',
      duration: 1028
    },
    a: {
      src: 'audio/bloque-a.mp3',
      title: 'Bloque 1 · Expositor A',
      scope: 'Diapositivas 1–7 · 8 min',
      desc: 'Carátula, empresa, problema, objetivos, marco teórico, fundamentos, DAP y Pareto.',
      duration: 501
    },
    b: {
      src: 'audio/bloque-b.mp3',
      title: 'Bloque 2 · Expositor B',
      scope: 'Diapositivas 8–15 · 9 min',
      desc: 'Plan de mejora, sistema y demo en vivo, consideraciones, costos, conclusiones y cierre.',
      duration: 526
    }
  };

  if (!DATA || !Array.isArray(DATA.slides) || !DATA.slides.length || !app) {
    if (app) {
      app.innerHTML = '<div class="card card-pad"><h2>No se encontraron los datos del guion.</h2><p class="muted">Revisa que <code>data.js</code> esté en la misma carpeta que <code>index.html</code>.</p></div>';
    }
    return;
  }

  const slides = DATA.slides;
  const SCRIPT_OVERRIDES_KEY = 'pcoman-sustentacion-textos-v1';
  const originalScriptTexts = new Map();
  const scriptTextKey = (slide, kind, index) => `${slide.num}:${kind}:${index}`;
  slides.forEach((slide) => {
    (slide.blocks || []).forEach((block, index) => originalScriptTexts.set(scriptTextKey(slide, 'block', index), block.text));
    (slide.demo || []).forEach((item, index) => originalScriptTexts.set(scriptTextKey(slide, 'demo', index), item));
  });
  let scriptOverrides = loadScriptOverrides();
  applyScriptOverrides();
  const SCRIPT_TOTAL_SECONDS = slides.reduce((sum, slide) => sum + parseDurationSeconds(slide.duration), 0);
  const ALL_QA = [
    ...(DATA.qa || []).map((item) => ({ ...item, tag: 'Guion' })),
    ...EXTRA_QA.map((item) => ({ ...item, tag: 'PDF' }))
  ];

  const ROUTE_PLAN = [
    {
      id: 'activation',
      time: '10 min',
      title: 'Activación y mapa general',
      desc: 'Entiende qué debes dominar y revisa las cifras que más se preguntan.',
      links: [
        { label: 'Abrir inicio', view: 'home' },
        { label: 'Ver chuleta', view: 'cheatsheet' }
      ],
      tasks: [
        { id: 'r1-1', text: 'Leer la ruta completa y ubicar la fecha objetivo.' },
        { id: 'r1-2', text: 'Revisar la chuleta de cifras clave sin memorizar todavía.' }
      ]
    },
    {
      id: 'block-a',
      time: '25 min',
      title: 'Bloque 1 · Diagnóstico (diapositivas 1–7)',
      desc: 'Empresa, problema, objetivos, marco teórico, DAP y Pareto.',
      links: [{ label: 'Abrir diapositivas', view: 'slides', slide: 0 }],
      tasks: [
        { id: 'r2-1', text: 'Escuchar las diapositivas 1–4 y seguir el texto con la vista.' },
        { id: 'r2-2', text: 'Repetir en voz alta las cifras: 210 → 137 min, 95 → 30 min, 54.8 % → 78.1 %.' },
        { id: 'r2-3', text: 'Explicar el Pareto: 4 causas concentran el 85 %.' }
      ]
    },
    {
      id: 'block-b',
      time: '25 min',
      title: 'Bloque 2 · Solución y demo (diapositivas 8–15)',
      desc: 'Plan de mejora, sistema en vivo, consideraciones, costos y cierre.',
      links: [{ label: 'Abrir diapositivas', view: 'slides', slide: 7 }],
      tasks: [
        { id: 'r3-1', text: 'Escuchar las cuatro fases y asociar cada una con su entregable.' },
        { id: 'r3-2', text: 'Ensayar la ruta de demo: Dashboard → Equipos/QR → Hoja de vida → Imprimir QR.' },
        { id: 'r3-3', text: 'Repasar B/C, PRI y las cuatro recomendaciones de cierre.' }
      ]
    },
    {
      id: 'echo',
      time: '20 min',
      title: 'Práctica con eco',
      desc: 'Escucha un fragmento, repítelo en voz alta y vuelve a escucharlo.',
      links: [{ label: 'Abrir práctica', view: 'practice' }],
      tasks: [
        { id: 'r4-1', text: 'Activar el modo eco y practicar los fragmentos con más números.' },
        { id: 'r4-2', text: 'Hacer una pasada sin mirar el texto para medir cuánto retienes.' }
      ]
    },
    {
      id: 'quiz-qa',
      time: '20 min',
      title: 'Quiz y preguntas del jurado',
      desc: 'Comprueba cifras, conceptos y respuestas cortas para la ronda de preguntas.',
      links: [
        { label: 'Hacer quiz', view: 'quiz' },
        { label: 'Abrir Q&A', view: 'qa' }
      ],
      tasks: [
        { id: 'r5-1', text: 'Completar el quiz y revisar cada explicación.' },
        { id: 'r5-2', text: 'Responder en voz alta al menos 8 preguntas del jurado.' },
        { id: 'r5-3', text: 'Marcar como dominadas las preguntas que puedas responder sin leer.' }
      ]
    },
    {
      id: 'mock-cheat',
      time: '20 min',
      title: 'Simulacro y chuleta final',
      desc: 'Cronometra la exposición completa de 20 minutos y cierra con la chuleta.',
      links: [
        { label: 'Iniciar simulacro', view: 'mock' },
        { label: 'Abrir chuleta', view: 'cheatsheet' }
      ],
      tasks: [
        { id: 'r6-1', text: 'Completar un simulacro de 20 minutos con avance de diapositivas.' },
        { id: 'r6-2', text: 'Anotar las dos cifras o transiciones que más te costaron.' },
        { id: 'r6-3', text: 'Repasar la chuleta final y las preguntas trampa.' }
      ]
    }
  ];

  const VIEW_META = {
    home: { title: 'Inicio' },
    route: { title: 'Ruta de 2 horas' },
    slides: { title: 'Diapositivas' },
    audio: { title: 'Audio continuo' },
    practice: { title: 'Práctica y eco' },
    quiz: { title: 'Quiz' },
    qa: { title: 'Jurado Q&A' },
    mock: { title: 'Simulacro' },
    cheatsheet: { title: 'Chuleta' },
    settings: { title: 'Ajustes' }
  };

  const DEFAULT_STATE = {
    route: { tasks: {} },
    slides: { seen: {}, lastFragment: {} },
    quiz: { best: 0, attempts: 0, lastScore: null, lastTotal: null, lastCorrect: null, session: null },
    qa: { mastered: {}, index: 0 },
    mock: { completed: false, lastElapsed: null, lastCompleted: null },
    audio: { track: 'full', loop: true, rate: 1 },
    settings: {
      voiceURI: '',
      rate: 1,
      pitch: 1,
      echo: false,
      echoPause: 3,
      practiceShowText: true
    },
    lastView: 'home',
    lastSlide: 0
  };

  let state = loadState();
  let voices = [];
  let toastTimer = null;

  const ui = {
    view: VIEW_META[state.lastView] ? state.lastView : 'home',
    slideIndex: clamp(Number(state.lastSlide) || 0, 0, slides.length - 1),
    fragmentIndex: 0,
    practiceSlideIndex: null,
    practiceFragmentIndex: 0,
    qaIndex: clamp(Number(state.qa.index) || 0, 0, Math.max(0, ALL_QA.length - 1)),
    qaRevealed: false,
    quizResult: null,
    editingFragment: null
  };

  const tts = {
    active: false,
    speaking: false,
    echoPass: 0,
    index: 0,
    queue: [],
    context: null,
    timer: null,
    startTimer: null,
    utterance: null,
    lastScrollKey: null
  };

  let mock = {
    running: false,
    elapsed: 0,
    slideIndex: 0,
    startedAt: null,
    intervalId: null,
    finished: false
  };

  const sleepState = {
    timerId: null,
    tickId: null,
    endsAt: null,
    selectedMinutes: 0,
    seekTimeout: null,
    lastMediaSync: 0,
    mediaPlaybackState: null
  };

  function parseDurationSeconds(text) {
    const value = String(text || '').toLowerCase();
    let seconds = 0;
    const minutes = value.match(/(\d+)\s*min/);
    const secs = value.match(/(\d+)\s*seg/);
    if (minutes) seconds += Number(minutes[1]) * 60;
    if (secs) seconds += Number(secs[1]);
    return seconds || 60;
  }

  function clamp(value, min, max) {
    return Math.min(Math.max(value, min), max);
  }

  function escapeHtml(value) {
    return String(value ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function renderInline(text) {
    let html = escapeHtml(text || '');
    html = html.replace(/\*\*([\s\S]+?)\*\*/g, '<strong>$1</strong>');
    html = html.replace(/(^|[^*])\*([^*\n]+)\*/g, '$1<em>$2</em>');
    html = html.replace(/`([^`]+)`/g, '<code>$1</code>');
    html = html.replace(/\$\\approx\s*/g, '≈ ');
    html = html.replace(/\$/g, '');
    return html;
  }

  function cleanForSpeech(text) {
    return String(text || '')
      .replace(/\*\*/g, '')
      .replace(/\*/g, '')
      .replace(/`/g, '')
      .replace(/\$\\approx\s*/g, 'aproximadamente ')
      .replace(/\$/g, '')
      .replace(/[“”]/g, '')
      .replace(/[—–]/g, ', ')
      .replace(/\s+/g, ' ')
      .trim();
  }

  function slideLabel(slide, index) {
    if (slide.num2) return `Diapositivas ${slide.num}–${slide.num2}`;
    return `Diapositiva ${slide.num}`;
  }

  function slideFragments(slide) {
    const fragments = [];
    (slide.blocks || []).forEach((block) => {
      fragments.push({ text: block.text, type: block.type || 'p' });
    });
    (slide.demo || []).forEach((item) => {
      fragments.push({ text: `Paso de demo: ${item}`, type: 'demo', demo: true });
    });
    return fragments;
  }

  function loadScriptOverrides() {
    try {
      const raw = JSON.parse(localStorage.getItem(SCRIPT_OVERRIDES_KEY) || '{}');
      if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return {};
      const clean = {};
      Object.keys(raw).forEach((key) => {
        if (typeof raw[key] === 'string' && raw[key].trim()) clean[key] = raw[key];
      });
      return clean;
    } catch (error) {
      return {};
    }
  }

  function saveScriptOverrides() {
    try {
      localStorage.setItem(SCRIPT_OVERRIDES_KEY, JSON.stringify(scriptOverrides));
    } catch (error) {
      // Sin almacenamiento disponible: las ediciones solo duran esta sesión.
    }
  }

  function applyScriptOverrides() {
    slides.forEach((slide) => {
      (slide.blocks || []).forEach((block, index) => {
        const key = scriptTextKey(slide, 'block', index);
        const base = originalScriptTexts.has(key) ? originalScriptTexts.get(key) : block.text;
        block.text = Object.prototype.hasOwnProperty.call(scriptOverrides, key) ? scriptOverrides[key] : base;
      });
      (slide.demo || []).forEach((item, index) => {
        const key = scriptTextKey(slide, 'demo', index);
        const base = originalScriptTexts.has(key) ? originalScriptTexts.get(key) : item;
        slide.demo[index] = Object.prototype.hasOwnProperty.call(scriptOverrides, key) ? scriptOverrides[key] : base;
      });
    });
  }

  function fragmentTarget(slide, fragmentIndex) {
    const index = Number(fragmentIndex);
    if (!Number.isInteger(index) || index < 0) return null;
    const blocks = slide.blocks || [];
    if (index < blocks.length) return { kind: 'block', index, key: scriptTextKey(slide, 'block', index) };
    const demoIndex = index - blocks.length;
    if (demoIndex >= 0 && demoIndex < (slide.demo || []).length) return { kind: 'demo', index: demoIndex, key: scriptTextKey(slide, 'demo', demoIndex) };
    return null;
  }

  function fragmentRawText(slide, fragmentIndex) {
    const target = fragmentTarget(slide, fragmentIndex);
    if (!target) return '';
    return target.kind === 'block'
      ? (slide.blocks[target.index] && slide.blocks[target.index].text) || ''
      : (slide.demo[target.index] || '');
  }

  function isFragmentEdited(slide, fragmentIndex) {
    const target = fragmentTarget(slide, fragmentIndex);
    return Boolean(target && Object.prototype.hasOwnProperty.call(scriptOverrides, target.key));
  }

  function renderScriptEditor(slide, fragmentIndex) {
    const target = fragmentTarget(slide, fragmentIndex);
    if (!target) return '';
    const edited = isFragmentEdited(slide, fragmentIndex);
    const text = fragmentRawText(slide, fragmentIndex);
    return `
      <div class="script-editor-card" data-editor-index="${fragmentIndex}">
        <div class="script-editor-head">
          <span class="block-index">${String(fragmentIndex + 1).padStart(2, '0')}</span>
          <div>
            <strong>Editar fragmento ${fragmentIndex + 1}</strong>
            <span>${edited ? 'Versión editada en este navegador' : 'Texto original del guion'}</span>
          </div>
        </div>
        <textarea class="script-editor" data-script-editor rows="6" spellcheck="true">${escapeHtml(text)}</textarea>
        <p class="script-editor-note">Se guarda en este navegador. La voz de Diapositivas y Práctica leerá este texto; los MP3 de Audio continuo no cambian automáticamente.</p>
        <div class="script-editor-actions">
          <button class="btn btn-primary btn-sm" type="button" data-action="save-fragment">Guardar texto</button>
          <button class="btn btn-secondary btn-sm" type="button" data-action="cancel-edit-fragment">Cancelar</button>
          ${edited ? '<button class="btn btn-ghost btn-sm" type="button" data-action="restore-fragment">Restaurar original</button>' : ''}
        </div>
      </div>`;
  }

  function formatClock(totalSeconds) {
    const value = Math.max(0, Math.round(totalSeconds));
    const mins = Math.floor(value / 60);
    const secs = value % 60;
    return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  }

  function formatDelta(seconds) {
    const abs = Math.abs(Math.round(seconds));
    if (abs < 60) return `${abs} s`;
    return `${Math.floor(abs / 60)} min ${abs % 60} s`;
  }

  function formatDateStamp(timestamp) {
    if (!timestamp) return 'Sin registro';
    return new Date(timestamp).toLocaleDateString('es-PE', { day: '2-digit', month: 'short', year: 'numeric' });
  }

  function formatDaysToExam() {
    const target = new Date(2026, 11, 28, 0, 0, 0);
    const now = new Date();
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const diff = Math.round((target - today) / 86400000);
    if (diff > 1) return `Faltan ${diff} días`;
    if (diff === 1) return 'Falta 1 día';
    if (diff === 0) return 'Es hoy';
    return 'Fecha objetivo';
  }

  function loadState() {
    let saved = null;
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) saved = JSON.parse(raw);
    } catch (error) {
      saved = null;
    }
    return mergeDeep(clone(DEFAULT_STATE), saved || {});
  }

  function clone(value) {
    return JSON.parse(JSON.stringify(value));
  }

  function mergeDeep(base, extra) {
    const out = Array.isArray(base) ? base.slice() : { ...base };
    if (!extra || typeof extra !== 'object') return out;
    Object.keys(extra).forEach((key) => {
      const current = out[key];
      const incoming = extra[key];
      if (incoming && typeof incoming === 'object' && !Array.isArray(incoming) && current && typeof current === 'object' && !Array.isArray(current)) {
        out[key] = mergeDeep(current, incoming);
      } else if (incoming !== undefined) {
        out[key] = incoming;
      }
    });
    return out;
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (error) {
      // El almacenamiento local puede estar bloqueado en algunos navegadores.
    }
  }

  function getStats() {
    const seenCount = slides.filter((slide) => state.slides.seen[slide.num]).length;
    const routeTotal = ROUTE_PLAN.reduce((sum, block) => sum + block.tasks.length, 0);
    const routeDone = ROUTE_PLAN.reduce((sum, block) => sum + block.tasks.filter((task) => state.route.tasks[task.id]).length, 0);
    const quizBest = clamp(Number(state.quiz.best) || 0, 0, 100);
    const qaMastered = ALL_QA.filter((item) => state.qa.mastered[item.n]).length;
    const mockDone = Boolean(state.mock.completed);
    const raw = (seenCount / slides.length) * 20
      + (routeTotal ? routeDone / routeTotal : 0) * 20
      + (quizBest / 100) * 20
      + (ALL_QA.length ? qaMastered / ALL_QA.length : 0) * 20
      + (mockDone ? 20 : 0);
    return {
      seenCount,
      routeTotal,
      routeDone,
      quizBest,
      qaMastered,
      mockDone,
      overall: clamp(Math.round(raw), 0, 100)
    };
  }

  function showToast(message) {
    const el = document.getElementById('toast');
    if (!el) return;
    el.textContent = message;
    el.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('is-visible'), 2600);
  }

  function synthAvailable() {
    return typeof window !== 'undefined'
      && 'speechSynthesis' in window
      && typeof window.SpeechSynthesisUtterance !== 'undefined';
  }

  function loadVoices() {
    if (!synthAvailable()) return;
    const list = window.speechSynthesis.getVoices() || [];
    voices = Array.from(list).sort((a, b) => {
      const aSpanish = /^es/i.test(a.lang) ? 0 : 1;
      const bSpanish = /^es/i.test(b.lang) ? 0 : 1;
      if (aSpanish !== bSpanish) return aSpanish - bSpanish;
      return a.name.localeCompare(b.name);
    });
    populateVoiceSelect();
  }

  function getChosenVoice() {
    if (!voices.length) return null;
    if (state.settings.voiceURI) {
      const chosen = voices.find((voice) => voice.voiceURI === state.settings.voiceURI);
      if (chosen) return chosen;
    }
    return voices.find((voice) => /^es/i.test(voice.lang)) || null;
  }

  function populateVoiceSelect() {
    const select = document.getElementById('voice-select');
    if (!select) return;
    const current = state.settings.voiceURI || '';
    const options = ['<option value="">Voz automática en español</option>'];
    voices.forEach((voice) => {
      options.push(`<option value="${escapeHtml(voice.voiceURI)}">${escapeHtml(voice.name)} (${escapeHtml(voice.lang)})</option>`);
    });
    select.innerHTML = options.join('');
    select.value = voices.some((voice) => voice.voiceURI === current) ? current : '';
    const count = document.getElementById('voice-count');
    if (count) {
      count.textContent = voices.length
        ? `${voices.length} voces detectadas. Las de español aparecen primero.`
        : 'El navegador aún no expone voces. Se usará la voz predeterminada del sistema.';
    }
  }

  function clearSpeechEngine() {
    clearTimeout(tts.timer);
    clearTimeout(tts.startTimer);
    tts.timer = null;
    tts.startTimer = null;
    tts.utterance = null;
    if (synthAvailable()) {
      try {
        window.speechSynthesis.cancel();
      } catch (error) {
        // Nada que cancelar.
      }
    }
    tts.speaking = false;
  }

  function stopAudio() {
    clearSpeechEngine();
    tts.active = false;
    tts.queue = [];
    tts.context = null;
    tts.index = 0;
    tts.echoPass = 0;
    tts.lastScrollKey = null;
    updateAudioWidgets();
  }

  function startAudio(context, fragments, startIndex = 0) {
    if (!synthAvailable()) {
      showToast('Este navegador no ofrece voz integrada. Prueba con Chrome, Edge o Firefox.');
      return;
    }
    if (!fragments || !fragments.length) return;
    if (sleepEl && !sleepEl.paused) sleepEl.pause();
    clearSpeechEngine();
    tts.queue = fragments;
    tts.context = context;
    tts.index = clamp(startIndex, 0, fragments.length - 1);
    tts.echoPass = 0;
    tts.active = true;
    tts.lastScrollKey = null;
    syncAudioIndex();
    updateAudioWidgets();
    tts.startTimer = setTimeout(() => {
      tts.startTimer = null;
      speakCurrent();
    }, 40);
  }

  function syncAudioIndex() {
    if (!tts.context) return;
    if (tts.context.type === 'slides') {
      const slide = slides[tts.context.slideIndex];
      if (!slide) return;
      ui.fragmentIndex = tts.index;
      state.slides.lastFragment[slide.num] = tts.index;
      saveState();
    } else if (tts.context.type === 'practice') {
      ui.practiceSlideIndex = tts.context.slideIndex;
      ui.practiceFragmentIndex = tts.index;
    }
  }

  function speakCurrent() {
    if (!tts.active || !synthAvailable()) return;
    const fragment = tts.queue[tts.index];
    if (!fragment) {
      finishAudio();
      return;
    }
    const text = cleanForSpeech(fragment.text);
    if (!text) {
      if (tts.index < tts.queue.length - 1) {
        tts.index += 1;
        tts.echoPass = 0;
        syncAudioIndex();
        updateAudioWidgets();
        speakCurrent();
      } else {
        finishAudio();
      }
      return;
    }

    const synth = window.speechSynthesis;
    const utterance = new window.SpeechSynthesisUtterance(text);
    const voice = getChosenVoice();
    if (voice) {
      utterance.voice = voice;
      utterance.lang = voice.lang;
    } else {
      utterance.lang = 'es-PE';
    }
    utterance.rate = clamp(Number(state.settings.rate) || 1, 0.6, 1.6);
    utterance.pitch = clamp(Number(state.settings.pitch) || 1, 0.6, 1.4);
    utterance.volume = 1;

    tts.utterance = utterance;
    try {
      synth.cancel();
    } catch (error) {
      // Si el motor no estaba activo, no hay nada que cancelar.
    }
    if (synth.paused) {
      try { synth.resume(); } catch (error) { /* sin efecto */ }
    }

    utterance.onstart = () => {
      if (tts.utterance !== utterance) return;
      tts.speaking = true;
      updateAudioWidgets();
    };

    utterance.onend = () => {
      if (tts.utterance !== utterance) return;
      tts.speaking = false;
      if (!tts.active) return;
      handleFragmentEnd();
    };

    utterance.onerror = (event) => {
      if (tts.utterance !== utterance) return;
      if (event.error === 'interrupted' || event.error === 'canceled') return;
      tts.speaking = false;
      tts.active = false;
      tts.utterance = null;
      updateAudioWidgets();
      showToast('La voz del navegador se detuvo. Revisa la voz elegida en Ajustes.');
    };

    try {
      synth.speak(utterance);
    } catch (error) {
      tts.active = false;
      tts.speaking = false;
      updateAudioWidgets();
      showToast('No se pudo iniciar la voz del navegador.');
      return;
    }
    updateAudioWidgets();
  }

  function handleFragmentEnd() {
    if (state.settings.echo && tts.echoPass === 0) {
      tts.echoPass = 1;
      updateAudioWidgets();
      const delay = clamp(Number(state.settings.echoPause) || 3, 1, 12) * 1000;
      tts.timer = setTimeout(() => {
        tts.timer = null;
        if (!tts.active) return;
        speakCurrent();
      }, delay);
      return;
    }

    tts.echoPass = 0;
    if (tts.index < tts.queue.length - 1) {
      tts.index += 1;
      syncAudioIndex();
      updateAudioWidgets();
      speakCurrent();
    } else {
      finishAudio();
    }
  }

  function finishAudio() {
    clearSpeechEngine();
    tts.active = false;
    tts.queue = [];
    tts.context = null;
    tts.index = 0;
    tts.echoPass = 0;
    tts.lastScrollKey = null;
    updateAudioWidgets();
  }

  function audioNext() {
    if (!tts.active) return;
    if (tts.index >= tts.queue.length - 1) {
      finishAudio();
      return;
    }
    clearSpeechEngine();
    tts.index += 1;
    tts.echoPass = 0;
    syncAudioIndex();
    updateAudioWidgets();
    tts.startTimer = setTimeout(() => {
      tts.startTimer = null;
      speakCurrent();
    }, 30);
  }

  function audioPrev() {
    if (!tts.active) return;
    clearSpeechEngine();
    tts.index = Math.max(0, tts.index - 1);
    tts.echoPass = 0;
    syncAudioIndex();
    updateAudioWidgets();
    tts.startTimer = setTimeout(() => {
      tts.startTimer = null;
      speakCurrent();
    }, 30);
  }

  function updateTTSStatus() {
    const pill = document.getElementById('tts-status');
    if (!pill) return;
    const continuousPlaying = Boolean(sleepEl && !sleepEl.paused && !sleepEl.ended);
    let label = 'Audio en pausa';
    let speaking = false;
    if (tts.active) {
      label = tts.echoPass === 1 && !tts.speaking ? 'Modo eco activo' : 'Reproduciendo audio';
      speaking = true;
    } else if (continuousPlaying) {
      label = 'Audio continuo';
      speaking = true;
    }
    if (pill.textContent !== label) pill.textContent = label;
    if (pill.classList.contains('is-speaking') !== speaking) pill.classList.toggle('is-speaking', speaking);
  }

  function updateAudioWidgets() {
    updateTTSStatus();
    if (ui.view === 'slides') updateSlidesAudioUI();
    if (ui.view === 'practice') updatePracticeWidgets();
  }

  function updateSlidesAudioUI() {
    if (ui.view !== 'slides') return;
    const slide = slides[ui.slideIndex];
    if (!slide) return;
    const fragments = slideFragments(slide);
    const forSlide = tts.active && tts.context && tts.context.type === 'slides' && tts.context.slideIndex === ui.slideIndex;
    const currentIndex = forSlide ? tts.index : clamp(ui.fragmentIndex, 0, Math.max(0, fragments.length - 1));
    const waitingEcho = forSlide && tts.echoPass === 1 && !tts.speaking;

    const playButton = app.querySelector('[data-audio-play]');
    if (playButton) {
      playButton.innerHTML = forSlide ? '■ Detener' : '▶ Reproducir';
      playButton.setAttribute('aria-label', forSlide ? 'Detener audio' : 'Reproducir audio');
    }

    const fill = app.querySelector('[data-audio-progress-fill]');
    if (fill) {
      fill.style.width = `${fragments.length ? ((currentIndex + 1) / fragments.length) * 100 : 0}%`;
    }

    const status = app.querySelector('[data-audio-status]');
    if (status) {
      if (!fragments.length) {
        status.textContent = 'Sin guion para esta sección.';
      } else if (forSlide) {
        status.textContent = waitingEcho
          ? `Modo eco · repitiendo el fragmento ${currentIndex + 1} en ${state.settings.echoPause} s`
          : `Leyendo fragmento ${currentIndex + 1} de ${fragments.length}`;
      } else {
        status.textContent = `Fragmento ${currentIndex + 1} de ${fragments.length} · pulsa reproducir o elige otro`;
      }
    }

    app.querySelectorAll('[data-fragment-index]').forEach((node) => {
      node.classList.toggle('is-active', Number(node.dataset.fragmentIndex) === currentIndex);
    });

    if (forSlide) {
      const key = `${ui.slideIndex}:${currentIndex}`;
      if (tts.lastScrollKey !== key) {
        tts.lastScrollKey = key;
        const activeNode = app.querySelector(`[data-fragment-index="${currentIndex}"]`);
        if (activeNode) activeNode.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
      }
    } else {
      tts.lastScrollKey = null;
    }
  }

  function updatePracticeWidgets() {
    if (ui.view !== 'practice') return;
    const slideIndex = clamp(Number(ui.practiceSlideIndex) || 0, 0, slides.length - 1);
    const slide = slides[slideIndex];
    const fragments = slideFragments(slide);
    const forSlide = tts.active && tts.context && tts.context.type === 'practice' && tts.context.slideIndex === slideIndex;
    const currentIndex = forSlide ? tts.index : clamp(ui.practiceFragmentIndex, 0, Math.max(0, fragments.length - 1));
    if (forSlide) ui.practiceFragmentIndex = currentIndex;
    const fragment = fragments[currentIndex] || { text: '' };
    const waitingEcho = forSlide && tts.echoPass === 1 && !tts.speaking;

    const textEl = app.querySelector('[data-practice-text]');
    if (textEl) {
      textEl.innerHTML = state.settings.practiceShowText
        ? renderInline(fragment.text)
        : '<em>Modo exposición: texto oculto. Escucha y repite en voz alta.</em>';
    }

    const counter = app.querySelector('[data-practice-counter]');
    if (counter) {
      if (forSlide) {
        counter.textContent = waitingEcho
          ? `Eco · repite en ${state.settings.echoPause} s`
          : `Leyendo fragmento ${currentIndex + 1} de ${fragments.length}`;
      } else {
        counter.textContent = `Fragmento ${currentIndex + 1} de ${fragments.length}`;
      }
    }

    const playButton = app.querySelector('[data-practice-play]');
    if (playButton) {
      playButton.innerHTML = forSlide ? '■ Detener' : '▶ Escuchar fragmento';
    }

    app.querySelectorAll('[data-practice-dot]').forEach((dot) => {
      const index = Number(dot.dataset.index);
      dot.classList.toggle('is-current', index === currentIndex);
      dot.classList.toggle('is-done', index < currentIndex);
    });
  }

  function updateChrome() {
    const stats = getStats();
    const progressText = document.getElementById('sidebar-progress-text');
    const progressBar = document.getElementById('sidebar-progress-bar');
    const topbarTitle = document.getElementById('topbar-title');
    if (progressText) progressText.textContent = `${stats.overall} %`;
    if (progressBar) progressBar.style.width = `${stats.overall}%`;
    if (topbarTitle) topbarTitle.textContent = VIEW_META[ui.view] ? VIEW_META[ui.view].title : 'Inicio';
    document.querySelectorAll('.nav-item[data-view]').forEach((button) => {
      button.classList.toggle('is-active', button.dataset.view === ui.view);
    });
    updateTTSStatus();
  }

  function renderCurrentView(options = {}) {
    const scrollY = window.scrollY;
    const renderer = VIEW_RENDERERS[ui.view] || renderHome;
    app.innerHTML = renderer();
    updateChrome();
    populateVoiceSelect();
    updateAudioWidgets();
    if (ui.view === 'mock') updateMockTimerUI();
    if (ui.view === 'audio') syncSleepAudioUI();
    if (options.preserveScroll) {
      window.requestAnimationFrame(() => window.scrollTo(0, scrollY));
    }
  }

  function navigate(view, options = {}) {
    if (!VIEW_META[view]) view = 'home';
    if (ui.view === 'mock' && view !== 'mock') pauseMockTimer();
    stopAudio();
    ui.editingFragment = null;
    if (ui.view === 'quiz' && view !== 'quiz') ui.quizResult = null;

    if (view === 'slides') {
      const requested = options.slide !== undefined && options.slide !== null && options.slide !== ''
        ? Number(options.slide)
        : (ui.view === 'slides' ? ui.slideIndex : Number(state.lastSlide) || 0);
      ui.slideIndex = clamp(Number.isFinite(requested) ? requested : 0, 0, slides.length - 1);
      state.lastSlide = ui.slideIndex;
      const slide = slides[ui.slideIndex];
      state.slides.seen[slide.num] = true;
      const fragments = slideFragments(slide);
      const lastFragment = Number(state.slides.lastFragment[slide.num]);
      ui.fragmentIndex = clamp(Number.isFinite(lastFragment) ? lastFragment : 0, 0, Math.max(0, fragments.length - 1));
      saveState();
    }

    if (view === 'practice') {
      const requested = options.slide !== undefined && options.slide !== null && options.slide !== ''
        ? Number(options.slide)
        : ui.practiceSlideIndex;
      if (Number.isFinite(Number(requested)) && requested !== null && requested !== undefined) {
        const nextIndex = clamp(Number(requested), 0, slides.length - 1);
        if (nextIndex !== ui.practiceSlideIndex || options.slide !== undefined) ui.practiceFragmentIndex = 0;
        ui.practiceSlideIndex = nextIndex;
      }
      if (ui.practiceSlideIndex === null || !Number.isFinite(Number(ui.practiceSlideIndex))) {
        ui.practiceSlideIndex = clamp(Number(state.lastSlide) || 0, 0, slides.length - 1);
        ui.practiceFragmentIndex = 0;
      }
      ui.practiceSlideIndex = clamp(Number(ui.practiceSlideIndex), 0, slides.length - 1);
      const fragments = slideFragments(slides[ui.practiceSlideIndex]);
      ui.practiceFragmentIndex = clamp(Number(ui.practiceFragmentIndex) || 0, 0, Math.max(0, fragments.length - 1));
    }

    if (view === 'qa') {
      ui.qaIndex = clamp(Number(ui.qaIndex) || 0, 0, Math.max(0, ALL_QA.length - 1));
      ui.qaRevealed = false;
      state.qa.index = ui.qaIndex;
      saveState();
    }

    ui.view = view;
    state.lastView = view;
    saveState();
    renderCurrentView();
    window.scrollTo(0, 0);
  }

  function selectSlide(index) {
    const nextIndex = clamp(index, 0, slides.length - 1);
    stopAudio();
    ui.editingFragment = null;
    ui.slideIndex = nextIndex;
    state.lastSlide = nextIndex;
    const slide = slides[nextIndex];
    state.slides.seen[slide.num] = true;
    const fragments = slideFragments(slide);
    const lastFragment = Number(state.slides.lastFragment[slide.num]);
    ui.fragmentIndex = clamp(Number.isFinite(lastFragment) ? lastFragment : 0, 0, Math.max(0, fragments.length - 1));
    saveState();
    renderCurrentView();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function selectFragment(index) {
    const slide = slides[ui.slideIndex];
    const fragments = slideFragments(slide);
    const nextIndex = clamp(index, 0, Math.max(0, fragments.length - 1));
    ui.fragmentIndex = nextIndex;
    state.slides.lastFragment[slide.num] = nextIndex;
    saveState();
    updateSlidesAudioUI();
    const activeNode = app.querySelector(`[data-fragment-index="${nextIndex}"]`);
    if (activeNode) activeNode.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
  }

  function openPractice(slideIndex) {
    ui.practiceSlideIndex = clamp(Number(slideIndex) || 0, 0, slides.length - 1);
    ui.practiceFragmentIndex = 0;
    navigate('practice');
  }

  function togglePracticeAudio() {
    if (!synthAvailable()) {
      showToast('Este navegador no ofrece voz integrada. Prueba con Chrome, Edge o Firefox.');
      return;
    }
    const slideIndex = clamp(Number(ui.practiceSlideIndex) || 0, 0, slides.length - 1);
    if (tts.active && tts.context && tts.context.type === 'practice' && tts.context.slideIndex === slideIndex) {
      stopAudio();
      return;
    }
    const fragments = slideFragments(slides[slideIndex]);
    startAudio({ type: 'practice', slideIndex }, fragments, ui.practiceFragmentIndex);
  }

  function movePractice(delta) {
    const slideIndex = clamp(Number(ui.practiceSlideIndex) || 0, 0, slides.length - 1);
    const fragments = slideFragments(slides[slideIndex]);
    const forSlide = tts.active && tts.context && tts.context.type === 'practice' && tts.context.slideIndex === slideIndex;
    if (forSlide) {
      if (delta > 0) audioNext();
      else audioPrev();
      return;
    }
    const next = clamp(ui.practiceFragmentIndex + delta, 0, Math.max(0, fragments.length - 1));
    ui.practiceFragmentIndex = next;
    updatePracticeWidgets();
  }

  function startPracticeAt(index) {
    const slideIndex = clamp(Number(ui.practiceSlideIndex) || 0, 0, slides.length - 1);
    const fragments = slideFragments(slides[slideIndex]);
    ui.practiceFragmentIndex = clamp(index, 0, Math.max(0, fragments.length - 1));
    startAudio({ type: 'practice', slideIndex }, fragments, ui.practiceFragmentIndex);
  }

  function routeBlockProgress(block) {
    const done = block.tasks.filter((task) => state.route.tasks[task.id]).length;
    return { done, total: block.tasks.length, complete: done === block.tasks.length };
  }

  function renderHome() {
    const stats = getStats();
    const daysLabel = formatDaysToExam();
    const quizCount = QUIZ.length;
    const qaCount = ALL_QA.length;
    const quickCards = [
      { num: '01', tone: '', title: 'Ruta de 2 horas', desc: 'Seis bloques cronometrados para llegar listo.', view: 'route' },
      { num: '02', tone: 'amber', title: 'Diapositivas', desc: 'Lee, escucha y repite el guion completo.', view: 'slides', slide: 0 },
      { num: '03', tone: 'blue', title: 'Audio continuo', desc: 'MP3 en bucle para escuchar con audífonos.', view: 'audio' },
      { num: '04', tone: '', title: 'Práctica y eco', desc: 'Modo exposición y repetición guiada.', view: 'practice' },
      { num: '05', tone: 'plain', title: 'Quiz', desc: `${quizCount} preguntas con explicación inmediata.`, view: 'quiz' },
      { num: '06', tone: 'amber', title: 'Jurado Q&A', desc: `${qaCount} respuestas listas para la ronda de preguntas.`, view: 'qa' },
      { num: '07', tone: 'plain', title: 'Simulacro', desc: 'Cronometra tu exposición de 20 minutos.', view: 'mock' }
    ];
    const miniRoute = ROUTE_PLAN.map((block) => {
      const progress = routeBlockProgress(block);
      return `
        <li>
          <time>${escapeHtml(block.time)}</time>
          <div>
            <strong>${escapeHtml(block.title)}</strong>
            <span>${escapeHtml(block.desc)}</span>
          </div>
          <span class="badge ${progress.complete ? 'green' : ''}">${progress.complete ? 'Listo' : `${progress.done}/${progress.total}`}</span>
        </li>`;
    }).join('');

    return `
      <div class="stack">
        <section class="hero">
          <div class="hero-copy">
            <div class="hero-kicker">Sustentación · 28 dic 2026 · ${escapeHtml(daysLabel)}</div>
            <h2>Estudia el guion. Escucha. Repite. <em>Llega seguro.</em></h2>
            <p>Tu entrenador local para la sustentación de PCOMAN 2.0: guion, diapositivas, audio con voz, práctica con eco, quiz, preguntas del jurado y simulacro cronometrado.</p>
            <div class="hero-badges">
              <span class="hero-badge">${slides.length} secciones</span>
              <span class="hero-badge">15 láminas del PPT</span>
              <span class="hero-badge">${DATA.meta.totalMinutes} min en escena</span>
              <span class="hero-badge">Guion + PPT + PDF</span>
            </div>
            <div class="hero-actions">
              <button class="btn btn-amber" type="button" data-action="go" data-view="route">Empezar ruta de 2 h →</button>
              <button class="btn btn-secondary" type="button" data-action="go" data-view="slides" data-slide="0">Abrir diapositivas</button>
              <button class="btn btn-secondary" type="button" data-action="go" data-view="cheatsheet">Ver chuleta</button>
            </div>
          </div>
          <div class="hero-side">
            <div class="readiness-card">
              <div class="readiness-top">
                <div class="ring" style="--pct: ${stats.overall}">
                  <div class="ring-inner">
                    <strong>${stats.overall}%</strong>
                    <span>listo</span>
                  </div>
                </div>
                <div class="readiness-label">
                  <strong>Preparación general</strong>
                  <span>Combina diapositivas vistas, ruta, quiz, Q&amp;A y simulacro.</span>
                </div>
              </div>
              <ul class="readiness-list">
                <li><span>Diapositivas vistas</span><strong>${stats.seenCount}/${slides.length}</strong></li>
                <li><span>Ruta completada</span><strong>${stats.routeDone}/${stats.routeTotal}</strong></li>
                <li><span>Mejor quiz</span><strong>${stats.quizBest}%</strong></li>
                <li><span>Q&amp;A dominadas</span><strong>${stats.qaMastered}/${qaCount}</strong></li>
                <li><span>Simulacro</span><strong>${stats.mockDone ? 'Completado' : 'Pendiente'}</strong></li>
              </ul>
            </div>
          </div>
        </section>

        <section>
          <div class="stats-grid">
            <article class="stat-card">
              <span class="stat-label">Ciclo de atención</span>
              <strong class="stat-value">−34.8 %</strong>
              <span class="stat-note">210 → 137 min por solicitud</span>
            </article>
            <article class="stat-card">
              <span class="stat-label">Eficiencia</span>
              <strong class="stat-value">78.1 %</strong>
              <span class="stat-note">desde 54.8 % · +23.3 pp</span>
            </article>
            <article class="stat-card">
              <span class="stat-label">Ahorro mensual</span>
              <strong class="stat-value">S/ 2,137</strong>
              <span class="stat-note">S/ 25,644 al año</span>
            </article>
            <article class="stat-card">
              <span class="stat-label">Recuperación</span>
              <strong class="stat-value">29 días</strong>
              <span class="stat-note">PRI 0.96 meses · B/C 12.55</span>
            </article>
          </div>
        </section>

        <section>
          <div class="section-head">
            <div>
              <h2>Elige cómo practicar</h2>
              <p>Todo está conectado: estudia, repite en voz alta y comprueba lo que recuerdas.</p>
            </div>
          </div>
          <div class="quick-grid">
            ${quickCards.map((card) => `
              <button class="quick-card" type="button" data-action="go" data-view="${card.view}"${card.slide !== undefined ? ` data-slide="${card.slide}"` : ''}>
                <span class="quick-num ${card.tone}">${card.num}</span>
                <span class="quick-body">
                  <strong>${escapeHtml(card.title)}</strong>
                  <span>${escapeHtml(card.desc)}</span>
                </span>
                <span class="quick-arrow" aria-hidden="true">→</span>
              </button>`).join('')}
          </div>
        </section>

        <section class="home-lower">
          <div class="card card-pad">
            <div class="section-head">
              <div>
                <h2>Tu ruta de hoy</h2>
                <p>Dos horas que cubren diagnóstico, solución, práctica y simulacro.</p>
              </div>
              <button class="section-link" type="button" data-action="go" data-view="route">Ver plan completo →</button>
            </div>
            <ol class="mini-route">${miniRoute}</ol>
          </div>
          <aside class="card card-pad method-card">
            <h3>Método de 2 horas</h3>
            <p>El objetivo no es leer dos veces: es escuchar, repetir y recuperar de memoria.</p>
            <ol class="method-steps">
              <li>Escucha cada bloque con el texto delante.</li>
              <li>Repite en voz alta sin mirar en la práctica con eco.</li>
              <li>Falla sin culpa en el quiz y vuelve a la fuente.</li>
              <li>Termina con un simulacro cronometrado.</li>
            </ol>
            <button class="btn btn-secondary btn-sm" type="button" data-action="go" data-view="route">Abrir ruta paso a paso</button>
          </aside>
        </section>
      </div>`;
  }

  function renderRoute() {
    const stats = getStats();
    const percent = stats.routeTotal ? Math.round((stats.routeDone / stats.routeTotal) * 100) : 0;
    const cards = ROUTE_PLAN.map((block, index) => {
      const progress = routeBlockProgress(block);
      const tasks = block.tasks.map((task) => {
        const checked = Boolean(state.route.tasks[task.id]);
        return `
          <li>
            <label class="task-item ${checked ? 'is-done' : ''}">
              <input type="checkbox" data-route-task="${task.id}" ${checked ? 'checked' : ''}>
              <span>${escapeHtml(task.text)}</span>
            </label>
          </li>`;
      }).join('');
      const links = block.links.map((link) => `
        <button class="btn btn-secondary btn-sm" type="button" data-action="go" data-view="${link.view}"${link.slide !== undefined ? ` data-slide="${link.slide}"` : ''}>${escapeHtml(link.label)} →</button>`).join('');
      return `
        <article class="plan-card ${progress.complete ? 'is-complete' : ''}">
          <div class="plan-side">
            <span class="plan-block-num">${String(index + 1).padStart(2, '0')}</span>
            <span class="plan-time">${escapeHtml(block.time)}</span>
          </div>
          <div class="plan-main">
            <div class="plan-head">
              <h3>${escapeHtml(block.title)}</h3>
              <span class="badge ${progress.complete ? 'green' : ''}">${progress.complete ? 'Completo' : `${progress.done}/${progress.total} tareas`}</span>
            </div>
            <p class="plan-desc">${escapeHtml(block.desc)}</p>
            <ul class="task-list">${tasks}</ul>
            <div class="plan-actions">${links}</div>
          </div>
        </article>`;
    }).join('');

    return `
      <div class="stack">
        <section class="route-header">
          <div>
            <div class="hero-kicker">Método de 2 horas</div>
            <h2>Tu plan para llegar listo</h2>
            <p>Seis bloques, 120 minutos. Marca cada tarea cuando la completes; el progreso se guarda en este navegador. Puedes hacerlo en una sola sentada o repartirlo en el día.</p>
          </div>
          <div class="route-meter">
            <strong>${percent}%</strong>
            <span>${stats.routeDone} de ${stats.routeTotal} tareas</span>
          </div>
        </section>
        <section class="plan-list">${cards}</section>
      </div>`;
  }

  function renderSlides() {
    const slide = slides[ui.slideIndex];
    const fragments = slideFragments(slide);
    const speaker = slide.speaker === 'A' ? 'Expositor A' : 'Expositor B';
    const seen = Boolean(state.slides.seen[slide.num]);

    const sidebarItems = slides.map((item, index) => {
      const itemSeen = Boolean(state.slides.seen[item.num]);
      const itemLabel = item.num2 ? `${item.num}–${item.num2}` : String(item.num);
      return `
        <button class="slide-list-item ${index === ui.slideIndex ? 'is-active' : ''} ${itemSeen ? 'is-seen' : ''}" type="button" data-action="slide-select" data-index="${index}">
          <span class="slide-num">${escapeHtml(item.num)}</span>
          <span class="slide-list-copy">
            <strong>${escapeHtml(item.title)}</strong>
            <span class="slide-list-meta"><span>${escapeHtml(itemLabel)} · ${escapeHtml(item.duration)}</span></span>
          </span>
        </button>`;
    }).join('');

    const blocksMarkup = (slide.blocks || []).map((block, index) => {
      if (ui.editingFragment === index) return renderScriptEditor(slide, index);
      const edited = isFragmentEdited(slide, index);
      return `
      <div class="script-row">
        <button class="script-block ${block.type === 'bullet' ? 'bullet' : ''} ${index === ui.fragmentIndex ? 'is-active' : ''}" type="button" data-action="fragment-play" data-fragment-index="${index}">
          <span class="block-index">${String(index + 1).padStart(2, '0')}</span>
          <span class="block-text">${renderInline(block.text)}</span>
        </button>
        <button class="script-edit-btn ${edited ? 'is-edited' : ''}" type="button" data-action="edit-fragment" data-fragment-index="${index}" title="${edited ? 'Editar fragmento (editado)' : 'Editar fragmento'}" aria-label="Editar fragmento ${index + 1}">✎</button>
      </div>`;
    }).join('');

    const demoMarkup = (slide.demo || []).length ? `
      <div class="demo-box">
        <h3>Ruta rápida para la demo en vivo</h3>
        <ol class="demo-list">
          ${slide.demo.map((item, demoIndex) => {
            const fragmentIndex = (slide.blocks || []).length + demoIndex;
            if (ui.editingFragment === fragmentIndex) return `<li class="demo-edit-row">${renderScriptEditor(slide, fragmentIndex)}</li>`;
            const edited = isFragmentEdited(slide, fragmentIndex);
            return `
              <li class="demo-row">
                <button class="demo-item ${fragmentIndex === ui.fragmentIndex ? 'is-active' : ''}" type="button" data-action="fragment-play" data-fragment-index="${fragmentIndex}">
                  <span>${renderInline(item)}</span>
                </button>
                <button class="script-edit-btn ${edited ? 'is-edited' : ''}" type="button" data-action="edit-fragment" data-fragment-index="${fragmentIndex}" title="${edited ? 'Editar paso de demo (editado)' : 'Editar paso de demo'}" aria-label="Editar fragmento ${fragmentIndex + 1}">✎</button>
              </li>`;
          }).join('')}
        </ol>
      </div>` : '';

    const keywordsMarkup = (slide.keywords || []).length ? `
      <div class="keyword-box">
        <h3>Palabras y cifras clave</h3>
        <div class="keyword-chips">
          ${slide.keywords.map((keyword) => `<span class="keyword-chip">${renderInline(keyword)}</span>`).join('')}
        </div>
      </div>` : '';

    return `
      <div class="slide-layout">
        <aside class="slide-sidebar" aria-label="Lista de diapositivas">
          <div class="slide-list">${sidebarItems}</div>
          <div class="slide-sidebar-note">La barra lateral marca en ámbar las secciones que ya abriste. El audio sigue el orden del guion; usa eco en Práctica para repetir en voz alta.</div>
        </aside>

        <section class="slide-main">
          <header class="card slide-head">
            <div class="slide-head-top">
              <span class="badge green">${escapeHtml(slideLabel(slide))}</span>
              <span class="badge">${escapeHtml(speaker)}</span>
              <span class="badge amber">${escapeHtml(slide.duration)}</span>
              <span class="badge ${seen ? 'green' : ''}">${seen ? 'Vista' : 'Nueva'}</span>
            </div>
            <h2 class="slide-title">${escapeHtml(slide.title)}</h2>
            <div class="slide-badges">
              <span class="badge">${fragments.length} fragmentos de audio</span>
              <span class="badge">${slide.demo && slide.demo.length ? 'Incluye demo en vivo' : 'Sin demo'}</span>
              <span class="badge">Progreso guardado</span>
            </div>
          </header>

          <section class="card script-panel">
            <div class="script-toolbar">
              <div class="audio-main">
                <button class="btn btn-primary audio-play" type="button" data-action="audio-toggle" data-audio-play>▶ Reproducir</button>
                <button class="btn btn-secondary btn-sm" type="button" data-action="fragment-prev" aria-label="Fragmento anterior">← Anterior</button>
                <button class="btn btn-secondary btn-sm" type="button" data-action="fragment-next" aria-label="Fragmento siguiente">Siguiente →</button>
              </div>
              <div class="audio-progress-wrap">
                <div class="audio-progress"><div class="audio-progress-fill" data-audio-progress-fill></div></div>
                <div class="audio-status" data-audio-status>Fragmento ${ui.fragmentIndex + 1} de ${Math.max(1, fragments.length)}</div>
              </div>
              <div class="audio-meta">
                <span>Eco: <strong>${state.settings.echo ? `Sí · ${state.settings.echoPause} s` : 'No'}</strong></span>
                <span>Velocidad: <strong>${Number(state.settings.rate).toFixed(2)}x</strong></span>
                <button class="btn btn-ghost btn-sm" type="button" data-action="open-settings">Ajustes de voz</button>
                ${fragments.length ? `<button class="btn btn-ghost btn-sm" type="button" data-action="edit-fragment" data-fragment-index="${ui.fragmentIndex}">✎ Editar texto</button>` : ''}
              </div>
            </div>

            ${fragments.length ? `
              <div class="script-blocks">
                ${blocksMarkup}
                ${demoMarkup}
              </div>` : '<div class="script-empty">Esta sección no tiene texto de guion.</div>'}

            ${keywordsMarkup}
          </section>

          <footer class="slide-footer">
            <div class="pager">
              <button class="btn btn-secondary btn-sm" type="button" data-action="slide-prev" ${ui.slideIndex === 0 ? 'disabled' : ''}>← Diapositiva anterior</button>
              <button class="btn btn-secondary btn-sm" type="button" data-action="slide-next" ${ui.slideIndex === slides.length - 1 ? 'disabled' : ''}>Diapositiva siguiente →</button>
            </div>
            <button class="btn btn-secondary btn-sm" type="button" data-action="practice-slide" data-slide="${ui.slideIndex}">Practicar esta sección con eco →</button>
          </footer>
        </section>
      </div>`;
  }

  function renderPractice() {
    const slideIndex = clamp(Number(ui.practiceSlideIndex) || 0, 0, slides.length - 1);
    const slide = slides[slideIndex];
    const fragments = slideFragments(slide);
    const currentIndex = clamp(ui.practiceFragmentIndex, 0, Math.max(0, fragments.length - 1));
    const currentFragment = fragments[currentIndex] || { text: '' };
    const speaker = slide.speaker === 'A' ? 'Expositor A' : 'Expositor B';
    const slideOptions = slides.map((item, index) => {
      const label = `${item.num2 ? `${item.num}–${item.num2}` : item.num}. ${item.title} (${item.duration})`;
      return `<option value="${index}" ${index === slideIndex ? 'selected' : ''}>${escapeHtml(label)}</option>`;
    }).join('');
    const dots = fragments.map((fragment, index) => `
      <button class="fragment-dot ${index === currentIndex ? 'is-current' : ''} ${index < currentIndex ? 'is-done' : ''}" type="button" data-action="practice-dot" data-index="${index}" data-practice-dot title="Fragmento ${index + 1}" aria-label="Ir al fragmento ${index + 1}"></button>`).join('');
    const textMarkup = state.settings.practiceShowText
      ? renderInline(currentFragment.text)
      : '<em>Modo exposición: texto oculto. Escucha y repite en voz alta.</em>';

    return `
      <div class="stack">
        <div class="section-head practice-header">
          <div>
            <h2>Práctica con eco</h2>
            <p>Escucha un fragmento, repítelo en voz alta y vuelve a escucharlo. El objetivo es recuperar el guion sin leer.</p>
          </div>
          <button class="btn btn-secondary btn-sm" type="button" data-action="go" data-view="slides" data-slide="${slideIndex}">Ver guion completo</button>
        </div>

        <div class="practice-layout">
          <section class="practice-stage">
            <div class="practice-eyebrow">
              <span class="badge">${escapeHtml(slideLabel(slide))}</span>
              <span class="badge">${escapeHtml(speaker)}</span>
              <span class="badge">${escapeHtml(slide.duration)}</span>
              <span class="badge">${fragments.length} fragmentos</span>
            </div>
            <h3 class="practice-title">${escapeHtml(slide.title)}</h3>
            <div class="practice-text" data-practice-text>${textMarkup}</div>
            <div class="practice-controls">
              <button class="btn btn-amber" type="button" data-action="practice-play" data-practice-play>▶ Escuchar fragmento</button>
              <button class="btn btn-secondary btn-sm" type="button" data-action="practice-prev">← Anterior</button>
              <button class="btn btn-secondary btn-sm" type="button" data-action="practice-next">Siguiente →</button>
              <button class="btn btn-secondary btn-sm" type="button" data-action="practice-replay">↺ Repetir</button>
            </div>
            <div class="fragment-dots">${dots}</div>
          </section>

          <aside class="practice-side">
            <div class="side-card">
              <h3>Sección en práctica</h3>
              <select class="practice-slide-select" data-practice-slide-select aria-label="Elegir diapositiva">
                ${slideOptions}
              </select>
              <div class="practice-progress-row">
                <span data-practice-counter>Fragmento ${currentIndex + 1} de ${Math.max(1, fragments.length)}</span>
                <strong>${slideIndex + 1}/${slides.length}</strong>
              </div>
            </div>

            <div class="side-card">
              <h3>Opciones de repetición</h3>
              <div class="toggle-row">
                <div>
                  <strong>Modo eco</strong>
                  <span>Repite cada fragmento después de una pausa.</span>
                </div>
                <label class="switch" aria-label="Activar modo eco">
                  <input type="checkbox" data-setting="echo" ${state.settings.echo ? 'checked' : ''}>
                  <span class="switch-track"></span>
                </label>
              </div>
              <div class="setting-field" style="margin-top:12px;">
                <label for="practice-echo-pause">Pausa antes de repetir</label>
                <div class="range-row">
                  <input id="practice-echo-pause" type="range" min="1" max="10" step="1" value="${Number(state.settings.echoPause) || 3}" data-setting="echoPause">
                  <span class="range-value" data-setting-value="echoPause">${Number(state.settings.echoPause) || 3} s</span>
                </div>
              </div>
              <div class="toggle-row">
                <div>
                  <strong>Mostrar guion</strong>
                  <span>Apágalo para practicar en modo exposición.</span>
                </div>
                <label class="switch" aria-label="Mostrar u ocultar el guion">
                  <input type="checkbox" data-setting="practiceShowText" ${state.settings.practiceShowText ? 'checked' : ''}>
                  <span class="switch-track"></span>
                </label>
              </div>
            </div>

            <div class="side-note">Si no aparece el texto mientras escuchas, activa <strong>Mostrar guion</strong>. El eco funciona mejor con audífonos: escucha, repite y deja que la voz vuelva a leer el fragmento.</div>
          </aside>
        </div>
      </div>`;
  }

  function renderQuiz() {
    const session = state.quiz.session;

    if (ui.quizResult) {
      const result = ui.quizResult;
      const modeLabel = result.mode === 'quick' ? 'Quiz rápido' : 'Quiz completo';
      const headline = result.score >= 85 ? 'Dominio sólido' : result.score >= 65 ? 'Buen trabajo, sigue puliendo' : 'Toca reforzar';
      const wrongMarkup = result.wrong.length ? `
        <div class="review-list">
          ${result.wrong.map((answer) => {
            const question = QUIZ[answer.qIndex];
            if (!question) return '';
            return `
              <div class="review-item">
                <strong>${escapeHtml(question.q)}</strong>
                <span>Correcta: ${renderInline(question.options[question.answer])}. ${renderInline(question.explain)}</span>
              </div>`;
          }).join('')}
        </div>` : '';
      return `
        <div class="quiz-shell">
          <section class="card result-card">
            <span class="badge green">${escapeHtml(modeLabel)} terminado</span>
            <div class="result-score" style="--pct: ${result.score}">
              <strong>${result.score}%</strong>
              <span>puntaje</span>
            </div>
            <h2>${escapeHtml(headline)}</h2>
            <p>Respondiste ${result.correct} de ${result.total} preguntas. Revisa los errores y vuelve a intentarlo: las preguntas se mezclan en cada intento.</p>
            <div class="result-grid">
              <div class="result-stat"><span>Correctas</span><strong>${result.correct}</strong></div>
              <div class="result-stat"><span>Incorrectas</span><strong>${result.total - result.correct}</strong></div>
              <div class="result-stat"><span>Mejor marca</span><strong>${state.quiz.best}%</strong></div>
            </div>
            ${wrongMarkup}
            <div class="result-actions">
              <button class="btn btn-primary" type="button" data-action="quiz-start" data-mode="full">Repetir quiz completo</button>
              <button class="btn btn-secondary" type="button" data-action="quiz-start" data-mode="quick">Quiz rápido de 10</button>
              <button class="btn btn-ghost" type="button" data-action="go" data-view="home">Volver al inicio</button>
            </div>
          </section>
        </div>`;
    }

    if (session && Array.isArray(session.order) && session.order.length) {
      const total = session.order.length;
      const qIndex = session.order[session.idx];
      const question = QUIZ[qIndex];
      if (!question) {
        state.quiz.session = null;
        saveState();
        return renderQuiz();
      }
      const selected = session.selected;
      const answered = selected !== null && selected !== undefined;
      const correctCount = session.answers.filter((answer) => answer.correct).length;
      const wrongCount = session.answers.length - correctCount;
      const progress = ((session.idx + (answered ? 1 : 0)) / total) * 100;
      const isCorrect = selected === question.answer;
      const letters = ['A', 'B', 'C', 'D', 'E', 'F'];
      const options = question.options.map((option, index) => {
        let className = '';
        let mark = '';
        if (answered) {
          if (index === question.answer) {
            className = 'is-correct';
            mark = '✓';
          } else if (index === selected) {
            className = 'is-wrong';
            mark = '×';
          }
        } else if (index === selected) {
          className = 'is-selected';
        }
        return `
          <button class="option-btn ${className}" type="button" data-action="quiz-option" data-index="${index}" ${answered ? 'disabled' : ''}>
            <span class="option-key">${letters[index] || index + 1}</span>
            <span>${renderInline(option)}</span>
            <span class="option-mark">${mark}</span>
          </button>`;
      }).join('');
      const feedback = answered ? `
        <div class="quiz-feedback ${isCorrect ? 'good' : 'bad'}">
          <strong>${isCorrect ? 'Correcto' : 'Incorrecto'}</strong>
          ${isCorrect ? '' : `La respuesta correcta es <strong>${letters[question.answer] || question.answer + 1}) ${escapeHtml(question.options[question.answer])}</strong>. `}
          ${renderInline(question.explain)}
        </div>` : '';
      const nextLabel = session.idx >= total - 1 ? 'Ver resultado →' : 'Siguiente pregunta →';
      return `
        <div class="quiz-shell">
          <div class="quiz-topline">
            <span class="quiz-topline-copy">Pregunta <strong>${session.idx + 1}</strong> de <strong>${total}</strong> · ${escapeHtml(session.mode === 'quick' ? 'Quiz rápido' : 'Quiz completo')}</span>
            <span class="quiz-topline-copy">Aciertos <strong>${correctCount}</strong> · Fallos <strong>${wrongCount}</strong></span>
          </div>
          <div class="quiz-progress"><div class="quiz-progress-fill" style="width: ${progress}%"></div></div>
          <section class="card quiz-card">
            <span class="quiz-tag">${escapeHtml(session.mode === 'quick' ? 'Repaso rápido' : 'Pregunta de sustentación')}</span>
            <h2 class="quiz-question">${escapeHtml(question.q)}</h2>
            <div class="option-list">${options}</div>
            ${feedback}
            <div class="quiz-actions">
              <button class="btn btn-ghost btn-sm" type="button" data-action="quiz-quit">Salir del quiz</button>
              <button class="btn btn-primary" type="button" data-action="quiz-next" ${answered ? '' : 'disabled'}>${nextLabel}</button>
            </div>
          </section>
        </div>`;
    }

    const lastScore = state.quiz.lastScore;
    const lastLine = lastScore !== null && lastScore !== undefined
      ? `Último intento: ${lastScore}% (${state.quiz.lastCorrect}/${state.quiz.lastTotal}).`
      : 'Aún no has completado un quiz.';
    return `
      <div class="quiz-shell">
        <section class="quiz-intro">
          <div class="hero-kicker">Comprueba lo que recuerdas</div>
          <h2>Quiz de sustentación PCOMAN 2.0</h2>
          <p>Preguntas de cifras, tecnología, DAP, Pareto, costos y alcance. Cada respuesta te muestra la explicación para que corrijas el concepto en el momento.</p>
          <div class="quiz-intro-stats">
            <div class="quiz-intro-stat"><span>Preguntas</span><strong>${QUIZ.length} en el banco</strong></div>
            <div class="quiz-intro-stat"><span>Mejor marca</span><strong>${state.quiz.best ? `${state.quiz.best}%` : 'Sin intentos'}</strong></div>
            <div class="quiz-intro-stat"><span>Intentos</span><strong>${Number(state.quiz.attempts) || 0}</strong></div>
          </div>
          <p class="small" style="margin-bottom: 18px; color: #a9c7bc;">${escapeHtml(lastLine)} Las preguntas y opciones se mezclan en cada intento.</p>
          <div class="quiz-intro-actions">
            <button class="btn btn-amber" type="button" data-action="quiz-start" data-mode="full">Iniciar quiz completo (${QUIZ.length}) →</button>
            <button class="btn btn-secondary" type="button" data-action="quiz-start" data-mode="quick">Quiz rápido (10)</button>
          </div>
        </section>
      </div>`;
  }

  function renderQA() {
    if (!ALL_QA.length) {
      return '<div class="card card-pad"><h2>Sin preguntas cargadas</h2><p class="muted">No se encontró el banco de preguntas del jurado.</p></div>';
    }
    const index = clamp(Number(ui.qaIndex) || 0, 0, ALL_QA.length - 1);
    const item = ALL_QA[index];
    const mastered = Boolean(state.qa.mastered[item.n]);
    const dots = ALL_QA.map((qa, dotIndex) => `
      <button class="qa-dot ${dotIndex === index ? 'is-active' : ''} ${state.qa.mastered[qa.n] ? 'is-mastered' : ''}" type="button" data-action="qa-jump" data-index="${dotIndex}" aria-label="Pregunta ${dotIndex + 1}">${dotIndex + 1}</button>`).join('');

    return `
      <div class="qa-shell">
        <div class="qa-topline">
          <p>Respuesta en voz alta primero; después revela y compara. Marca como dominada cuando puedas explicarla sin leer.</p>
          <span class="badge amber">${getStats().qaMastered}/${ALL_QA.length} dominadas</span>
        </div>
        <section class="card qa-card">
          <div class="qa-card-head">
            <strong>Pregunta ${index + 1} de ${ALL_QA.length}</strong>
            <span class="badge ${item.tag === 'PDF' ? 'blue' : 'green'}">${escapeHtml(item.tag === 'PDF' ? 'Fuente PDF' : 'Guion')}</span>
          </div>
          <div class="qa-body">
            <h2 class="qa-question">${escapeHtml(item.q)}</h2>
            <div class="qa-actions">
              <button class="btn btn-primary" type="button" data-action="qa-reveal">${ui.qaRevealed ? 'Ocultar respuesta' : 'Mostrar respuesta'}</button>
              <button class="btn btn-secondary btn-sm" type="button" data-action="qa-speak" data-part="q">▶ Escuchar pregunta</button>
              <button class="btn btn-secondary btn-sm" type="button" data-action="qa-speak" data-part="a">▶ Escuchar respuesta</button>
              <span class="spacer"></span>
              <button class="btn ${mastered ? 'btn-primary' : 'btn-secondary'} btn-sm" type="button" data-action="qa-master">${mastered ? '✓ Dominada' : 'Marcar como dominada'}</button>
            </div>
            <div class="qa-answer ${ui.qaRevealed ? '' : 'is-hidden'}" style="margin-top: 18px;">
              ${renderInline(item.a)}
            </div>
            ${!ui.qaRevealed ? '<p class="qa-tip" style="margin: 14px 0 0;">Intenta responder en voz alta antes de revelar. Si te trabas, escucha la respuesta y vuelve a intentarlo.</p>' : ''}
          </div>
          <div class="qa-footer">
            <div class="qa-dots">${dots}</div>
            <div class="pager" style="display:flex; gap:8px;">
              <button class="btn btn-secondary btn-sm" type="button" data-action="qa-prev">← Anterior</button>
              <button class="btn btn-primary btn-sm" type="button" data-action="qa-next">Siguiente →</button>
            </div>
          </div>
        </section>
      </div>`;
  }

  function renderCheatsheet() {
    const cards = CHEATS.map((section) => {
      const flow = Array.isArray(section.flow) && section.flow.length
        ? `<ol class="cheat-flow">${section.flow.map((step) => `<li>${escapeHtml(step)}</li>`).join('')}</ol>`
        : '';
      const items = Array.isArray(section.items) && section.items.length
        ? `<ul class="cheat-list">${section.items.map(([label, value, note]) => `
            <li class="cheat-item">
              <span class="cheat-label">${escapeHtml(label)}</span>
              <span class="cheat-value">${escapeHtml(value)}</span>
              ${note ? `<span class="cheat-note">${escapeHtml(note)}</span>` : ''}
            </li>`).join('')}</ul>`
        : '';
      const spacing = flow && items ? ' style="margin-top: 14px;"' : '';
      const callout = section.callout
        ? `<div class="cheat-callout">${escapeHtml(section.callout)}</div>`
        : '';
      return `
        <article class="card cheat-card">
          <h3>${escapeHtml(section.title)}</h3>
          ${flow}
          <div${spacing}>${items}</div>
          ${callout}
        </article>`;
    }).join('');

    return `
      <div class="stack">
        <div class="cheat-head">
          <div>
            <h2>Chuleta de bolsillo</h2>
            <p>Las cifras, tecnologías y respuestas que más se preguntan. Imprímela o llévala en el celular.</p>
          </div>
          <button class="btn btn-secondary btn-sm no-print" type="button" data-action="cheat-print">Imprimir / guardar PDF</button>
        </div>
        <div class="cheat-grid">${cards}</div>
      </div>`;
  }

  function renderSettings() {
    const settings = state.settings;
    const editedCount = Object.keys(scriptOverrides).length;
    const voiceOptions = ['<option value="">Voz automática en español</option>'];
    voices.forEach((voice) => {
      voiceOptions.push(`<option value="${escapeHtml(voice.voiceURI)}" ${voice.voiceURI === settings.voiceURI ? 'selected' : ''}>${escapeHtml(voice.name)} (${escapeHtml(voice.lang)})</option>`);
    });
    const selectedVoiceMissing = Boolean(settings.voiceURI) && voices.length > 0 && !voices.some((voice) => voice.voiceURI === settings.voiceURI);

    return `
      <div class="settings-layout">
        <div class="settings-stack">
          <section class="card card-pad">
            <div class="section-head">
              <div>
                <h2>Voz y lectura</h2>
                <p>Estos ajustes se usan en todas las secciones con audio.</p>
              </div>
            </div>
            <div class="setting-field">
              <label for="voice-select">Voz del navegador</label>
              <select class="select" id="voice-select" data-setting="voiceURI">
                ${voiceOptions.join('')}
              </select>
              <small id="voice-count">${voices.length ? `${voices.length} voces detectadas. Las de español aparecen primero.` : 'El navegador aún no expone voces. Se usará la voz predeterminada del sistema.'}</small>
              ${selectedVoiceMissing ? '<small>La voz guardada ya no está disponible; se usará la voz automática en español.</small>' : ''}
            </div>
            <div class="setting-field">
              <label for="setting-rate">Velocidad de lectura</label>
              <div class="range-row">
                <input id="setting-rate" type="range" min="0.7" max="1.4" step="0.05" value="${Number(settings.rate) || 1}" data-setting="rate">
                <span class="range-value" data-setting-value="rate">${Number(settings.rate || 1).toFixed(2)}x</span>
              </div>
              <small>Más lento para seguir el texto; más rápido para repasar. Recomendado: 0.95x a 1.05x.</small>
            </div>
            <div class="setting-field">
              <label for="setting-pitch">Tono de la voz</label>
              <div class="range-row">
                <input id="setting-pitch" type="range" min="0.8" max="1.2" step="0.05" value="${Number(settings.pitch) || 1}" data-setting="pitch">
                <span class="range-value" data-setting-value="pitch">${Number(settings.pitch || 1).toFixed(2)}</span>
              </div>
              <small>El tono base es 1.00. Ajusta solo si la voz elegida suena incómoda.</small>
            </div>
          </section>

          <section class="card card-pad">
            <div class="section-head">
              <div>
                <h2>Modo eco y práctica</h2>
                <p>Repite cada fragmento después de una pausa.</p>
              </div>
            </div>
            <div class="setting-field">
              <div class="toggle-row" style="padding-top:0;">
                <div>
                  <strong>Activar modo eco</strong>
                  <span>Cuando termina un fragmento, espera y lo vuelve a leer una vez antes de avanzar.</span>
                </div>
                <label class="switch" aria-label="Activar modo eco">
                  <input type="checkbox" data-setting="echo" ${settings.echo ? 'checked' : ''}>
                  <span class="switch-track"></span>
                </label>
              </div>
            </div>
            <div class="setting-field">
              <label for="setting-echo-pause">Pausa entre escucha y repetición</label>
              <div class="range-row">
                <input id="setting-echo-pause" type="range" min="1" max="12" step="1" value="${Number(settings.echoPause) || 3}" data-setting="echoPause">
                <span class="range-value" data-setting-value="echoPause">${Number(settings.echoPause) || 3} s</span>
              </div>
              <small>Con 3 a 5 segundos alcanza para repetir una frase corta. Súbelo para párrafos largos.</small>
            </div>
            <div class="setting-field">
              <div class="toggle-row" style="padding-bottom:0;">
                <div>
                  <strong>Mostrar guion en Práctica</strong>
                  <span>Desactívalo para practicar con el texto oculto.</span>
                </div>
                <label class="switch" aria-label="Mostrar guion en práctica">
                  <input type="checkbox" data-setting="practiceShowText" ${settings.practiceShowText ? 'checked' : ''}>
                  <span class="switch-track"></span>
                </label>
              </div>
            </div>
          </section>
        </div>

        <div class="settings-stack">
          <section class="card card-pad">
            <h3 style="margin:0 0 10px; font-family: var(--font-display); font-size:1.15rem;">Cómo funciona el audio</h3>
            <p class="settings-note">La voz usa el motor de voz integrado en tu navegador (Web Speech API). Si no hay voces en español instaladas, el sistema intentará con la voz predeterminada; instala una voz española desde la configuración de tu sistema para una mejor pronunciación.</p>
          </section>
          <section class="card card-pad">
            <h3 style="margin:0 0 10px; font-family: var(--font-display); font-size:1.15rem;">Textos del guion editados</h3>
            <p class="settings-note">En Diapositivas puedes corregir cualquier fragmento con el botón ✎. Las ediciones se guardan solo en este navegador; la voz de Diapositivas y Práctica las lee, pero los MP3 de Audio continuo deben regenerarse aparte.</p>
            <p class="settings-note" style="margin-top:10px;">${editedCount ? `<strong>${editedCount}</strong> fragmento${editedCount === 1 ? '' : 's'} editado${editedCount === 1 ? '' : 's'} en este navegador.` : 'No hay fragmentos editados en este navegador.'}</p>
            ${editedCount ? '<button class="btn btn-secondary btn-sm" type="button" data-action="reset-script-edits">Restaurar todos los textos originales</button>' : ''}
          </section>
          <section class="card card-pad danger-zone">
            <div class="section-head">
              <div>
                <h2>Borrar progreso</h2>
                <p>Elimina ruta, diapositivas vistas, quiz, Q&amp;A, simulacro y ajustes guardados.</p>
              </div>
            </div>
            <button class="btn btn-danger" type="button" data-action="reset-progress">Borrar todo el progreso</button>
          </section>
        </div>
      </div>`;
  }

  function mockTargetForIndex(index) {
    const cumulative = slides.slice(0, index + 1).reduce((sum, slide) => sum + parseDurationSeconds(slide.duration), 0);
    return Math.round((cumulative / SCRIPT_TOTAL_SECONDS) * TOTAL_MOCK_SECONDS);
  }

  function updateMockTimerUI() {
    if (ui.view !== 'mock') return;
    const timerEl = app.querySelector('[data-mock-timer]');
    if (!timerEl) return;
    const elapsed = mock.running ? Math.floor((Date.now() - mock.startedAt) / 1000) : mock.elapsed;
    timerEl.textContent = formatClock(elapsed);
    const statusEl = app.querySelector('[data-mock-status]');
    if (statusEl) {
      statusEl.classList.remove('is-over');
      if (mock.finished) {
        statusEl.textContent = 'Simulacro finalizado';
      } else if (mock.running) {
        const target = mockTargetForIndex(mock.slideIndex);
        const delta = elapsed - target;
        if (delta > 15) {
          statusEl.textContent = `Vas ${formatDelta(delta)} por detrás de la meta acumulada`;
          statusEl.classList.add('is-over');
        } else if (delta < -15) {
          statusEl.textContent = `Vas ${formatDelta(delta)} adelantado · meta acumulada ${formatClock(target)}`;
        } else {
          statusEl.textContent = `En ritmo · meta acumulada ${formatClock(target)}`;
        }
      } else if (elapsed > 0) {
        statusEl.textContent = `En pausa · ${formatClock(elapsed)} transcurridos`;
      } else {
        statusEl.textContent = 'Listo para empezar · meta total 20:00';
      }
    }
    const fill = app.querySelector('[data-mock-progress-fill]');
    if (fill) fill.style.width = `${clamp((elapsed / TOTAL_MOCK_SECONDS) * 100, 0, 100)}%`;
  }

  function tickMock() {
    if (!mock.running) return;
    mock.elapsed = Math.floor((Date.now() - mock.startedAt) / 1000);
    if (mock.elapsed >= TOTAL_MOCK_SECONDS) {
      finishMock();
      return;
    }
    updateMockTimerUI();
  }

  function startMock() {
    if (mock.finished) {
      mock.finished = false;
      mock.elapsed = 0;
      mock.slideIndex = 0;
    }
    if (mock.running) return;
    if (mock.elapsed >= TOTAL_MOCK_SECONDS) mock.elapsed = 0;
    mock.running = true;
    mock.startedAt = Date.now() - mock.elapsed * 1000;
    if (mock.intervalId) clearInterval(mock.intervalId);
    mock.intervalId = setInterval(tickMock, 250);
    updateMockTimerUI();
  }

  function pauseMockTimer() {
    if (mock.intervalId) {
      clearInterval(mock.intervalId);
      mock.intervalId = null;
    }
    if (mock.running) {
      mock.elapsed = Math.floor((Date.now() - mock.startedAt) / 1000);
      mock.running = false;
    }
  }

  function finishMock() {
    pauseMockTimer();
    mock.finished = true;
    mock.running = false;
    state.mock.completed = true;
    state.mock.lastElapsed = mock.elapsed;
    state.mock.lastCompleted = Date.now();
    saveState();
    renderCurrentView();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function resetMock() {
    pauseMockTimer();
    mock.running = false;
    mock.elapsed = 0;
    mock.slideIndex = 0;
    mock.startedAt = null;
    mock.finished = false;
    renderCurrentView();
  }

  function toggleMockTimer() {
    if (mock.running) {
      pauseMockTimer();
      renderCurrentView({ preserveScroll: true });
    } else {
      startMock();
      renderCurrentView({ preserveScroll: true });
    }
  }

  function moveMock(delta) {
    if (mock.finished) return;
    if (delta > 0 && mock.slideIndex >= slides.length - 1) {
      finishMock();
      return;
    }
    mock.slideIndex = clamp(mock.slideIndex + delta, 0, slides.length - 1);
    renderCurrentView({ preserveScroll: true });
    updateMockTimerUI();
  }

  function jumpMock(index) {
    if (mock.finished) mock.finished = false;
    mock.slideIndex = clamp(index, 0, slides.length - 1);
    renderCurrentView({ preserveScroll: true });
    updateMockTimerUI();
  }

  function renderMock() {
    const currentIndex = clamp(mock.slideIndex, 0, slides.length - 1);
    const slide = slides[currentIndex];
    const elapsed = mock.finished ? mock.elapsed : (mock.running ? Math.floor((Date.now() - mock.startedAt) / 1000) : mock.elapsed);
    const target = mockTargetForIndex(currentIndex);
    const previousTarget = currentIndex > 0 ? mockTargetForIndex(currentIndex - 1) : 0;
    const segmentTarget = target - previousTarget;
    const slideBlocks = slide.blocks || [];
    const cueBlocks = slideBlocks.map((block) => `<p class="${block.type === 'bullet' ? 'is-bullet' : ''}">${renderInline(block.text)}</p>`).join('');
    const keywords = (slide.keywords || []).slice(0, 7).map((keyword) => `<span class="keyword-chip">${renderInline(keyword)}</span>`).join('');
    const overview = slides.map((item, index) => `
      <li>
        <button class="mock-overview-item ${index === currentIndex ? 'is-active' : ''}" type="button" data-action="mock-jump" data-index="${index}">
          <span>${item.num2 ? `${item.num}–${item.num2}` : item.num}</span>
          <span>${escapeHtml(item.title)}</span>
          <time>${escapeHtml(item.duration)}</time>
        </button>
      </li>`).join('');

    const timerCard = `
      <section class="mock-timer-card">
        <div class="mock-timer-head">
          <span>Simulacro de exposición</span>
          <span class="badge amber">Meta total 20:00</span>
        </div>
        ${mock.finished ? `
          <div class="timer-display">${formatClock(elapsed)}</div>
          <div class="timer-status">Simulacro finalizado</div>
          <div class="result-grid" style="max-width:none; margin: 22px 0 0;">
            <div class="result-stat" style="background: rgba(255,255,255,.08); border-color: rgba(255,255,255,.13);"><span style="color:#b9d3c9;">Tiempo total</span><strong>${formatClock(elapsed)}</strong></div>
            <div class="result-stat" style="background: rgba(255,255,255,.08); border-color: rgba(255,255,255,.13);"><span style="color:#b9d3c9;">Diferencia vs. meta</span><strong>${elapsed <= TOTAL_MOCK_SECONDS ? `${formatDelta(TOTAL_MOCK_SECONDS - elapsed)} de margen` : `${formatDelta(elapsed - TOTAL_MOCK_SECONDS)} extra`}</strong></div>
            <div class="result-stat" style="background: rgba(255,255,255,.08); border-color: rgba(255,255,255,.13);"><span style="color:#b9d3c9;">Preguntas</span><strong>${slide.num2 ? `${slide.num}–${slide.num2}` : slide.num} de ${slides.length} secciones</strong></div>
          </div>
          <div class="timer-actions">
            <button class="btn btn-amber" type="button" data-action="mock-start">Repetir simulacro</button>
            <button class="btn btn-secondary" type="button" data-action="go" data-view="cheatsheet">Ver chuleta</button>
            <button class="btn btn-secondary" type="button" data-action="go" data-view="home">Volver al inicio</button>
          </div>
        ` : `
          <div class="timer-display" data-mock-timer>${formatClock(elapsed)}</div>
          <div class="timer-status" data-mock-status></div>
          <div class="mock-progress"><div class="mock-progress-fill" data-mock-progress-fill style="width: ${clamp((elapsed / TOTAL_MOCK_SECONDS) * 100, 0, 100)}%"></div></div>
          <div class="timer-actions">
            <button class="btn btn-amber" type="button" data-action="mock-toggle">${mock.running ? 'Pausar' : (elapsed > 0 ? 'Continuar' : 'Iniciar simulacro')}</button>
            <button class="btn btn-secondary" type="button" data-action="mock-reset">Reiniciar</button>
            <button class="btn btn-secondary" type="button" data-action="mock-finish" ${elapsed > 0 ? '' : 'disabled'}>Finalizar ahora</button>
          </div>
        `}
      </section>`;

    const cueCard = mock.finished ? `
      <section class="card mock-cue-card">
        <div class="eyebrow">Cierre del simulacro</div>
        <h2>Simulacro completado</h2>
        <p class="mock-cue-text">${elapsed <= TOTAL_MOCK_SECONDS ? `Terminaste con ${formatDelta(TOTAL_MOCK_SECONDS - elapsed)} de margen sobre los 20 minutos.` : `Te pasaste por ${formatDelta(elapsed - TOTAL_MOCK_SECONDS)}. Recorta una transición o una cifra en el próximo intento.`}</p>
        <div class="mock-keywords">
          <span class="badge green">Tiempo total ${formatClock(elapsed)}</span>
          <span class="badge amber">Meta 20:00</span>
          <span class="badge">${slides.length} secciones</span>
        </div>
        <p class="mock-cue-text">El simulacro ya quedó registrado en tu preparación general. Puedes repetirlo cuantas veces quieras o volver a la chuleta para fijar las cifras que más te costaron.</p>
        <div class="mock-nav">
          <button class="btn btn-secondary" type="button" data-action="go" data-view="cheatsheet">Repasar chuleta</button>
          <button class="btn btn-primary" type="button" data-action="go" data-view="qa">Practicar Q&amp;A del jurado →</button>
        </div>
      </section>` : `
      <section class="card mock-cue-card">
        <div class="mock-cue-head" style="display:flex; flex-wrap:wrap; align-items:center; justify-content:space-between; gap:10px; margin-bottom:10px;">
          <div class="eyebrow" style="margin:0;">Sección ${currentIndex + 1} de ${slides.length} · ${escapeHtml(slideLabel(slide))}</div>
          <div style="display:flex; flex-wrap:wrap; gap:7px;">
            <span class="badge amber">Meta del tramo ${formatClock(segmentTarget)}</span>
            <span class="badge">${escapeHtml(slide.speaker === 'A' ? 'Expositor A' : 'Expositor B')}</span>
          </div>
        </div>
        <h2>${escapeHtml(slide.title)}</h2>
        <div class="mock-cue-text">${cueBlocks}</div>
        ${keywords ? `<div class="mock-keywords">${keywords}</div>` : ''}
        ${slide.demo && slide.demo.length ? `<div class="demo-box" style="margin: 0 0 6px;"><h3>Demo en vivo</h3><ol class="demo-list">${slide.demo.map((item) => `<li class="demo-item" style="cursor:default;"><span>${renderInline(item)}</span></li>`).join('')}</ol></div>` : ''}
        <div class="mock-nav">
          <button class="btn btn-secondary" type="button" data-action="mock-prev" ${currentIndex === 0 ? 'disabled' : ''}>← Anterior</button>
          <button class="btn btn-primary" type="button" data-action="mock-next">${currentIndex >= slides.length - 1 ? 'Finalizar simulacro →' : 'Siguiente diapositiva →'}</button>
        </div>
      </section>`;

    return `
      <div class="stack">
        <div class="section-head">
          <div>
            <h2>Simulacro cronometrado</h2>
            <p>Habla en voz alta y avanza tú mismo. Las duraciones del guion se escalan a 20:00 para incluir transiciones.</p>
          </div>
          <span class="badge ${state.mock.completed ? 'green' : ''}">${state.mock.completed ? `Simulacro completado · ${formatDateStamp(state.mock.lastCompleted)}` : 'Aún sin completar'}</span>
        </div>
        <div class="mock-layout">
          <div class="mock-main">
            ${timerCard}
            ${cueCard}
          </div>
          <aside class="mock-side">
            <div class="side-card">
              <h3>Mapa de la exposición</h3>
              <ul class="mock-overview">${overview}</ul>
            </div>
            <div class="mock-tip"><strong>Sin pausas secretas.</strong> El cronómetro sigue corriendo cuando avanzas de diapositiva. Si te trabas, respira, vuelve a la idea y continúa: en la sustentación real el tiempo tampoco se detiene.</div>
            <div class="side-card">
              <h3>Reparto de bloques</h3>
              <div class="practice-progress-row"><span>Bloque 1 · Expositor A</span><strong>9 min</strong></div>
              <div class="practice-progress-row"><span>Bloque 2 · Expositor B</span><strong>11 min</strong></div>
              <div class="practice-progress-row"><span>Diapositivas</span><strong>${slides.length} secciones</strong></div>
            </div>
          </aside>
        </div>
      </div>`;
  }

  function shuffle(items) {
    const out = items.slice();
    for (let index = out.length - 1; index > 0; index -= 1) {
      const swap = Math.floor(Math.random() * (index + 1));
      [out[index], out[swap]] = [out[swap], out[index]];
    }
    return out;
  }

  function startQuiz(mode) {
    if (!QUIZ.length) {
      showToast('No hay preguntas cargadas para el quiz.');
      return;
    }
    const shuffled = shuffle(QUIZ.map((item, index) => index));
    const order = mode === 'quick' ? shuffled.slice(0, Math.min(10, shuffled.length)) : shuffled;
    state.quiz.session = {
      mode: mode === 'quick' ? 'quick' : 'full',
      order,
      idx: 0,
      selected: null,
      answers: [],
      startedAt: Date.now()
    };
    ui.quizResult = null;
    saveState();
    if (ui.view !== 'quiz') navigate('quiz');
    else {
      renderCurrentView();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }

  function answerQuiz(optionIndex) {
    const session = state.quiz.session;
    if (!session) return;
    if (session.selected !== null && session.selected !== undefined) return;
    const qIndex = session.order[session.idx];
    const question = QUIZ[qIndex];
    if (!question) return;
    const validIndex = Number.isInteger(optionIndex) && optionIndex >= 0 && optionIndex < question.options.length ? optionIndex : null;
    if (validIndex === null) return;
    session.selected = validIndex;
    session.answers.push({ qIndex, selected: validIndex, correct: validIndex === question.answer });
    saveState();
    renderCurrentView({ preserveScroll: true });
  }

  function nextQuiz() {
    const session = state.quiz.session;
    if (!session || session.selected === null || session.selected === undefined) return;
    if (session.idx >= session.order.length - 1) {
      finishQuiz();
      return;
    }
    session.idx += 1;
    session.selected = null;
    saveState();
    renderCurrentView();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function finishQuiz() {
    const session = state.quiz.session;
    if (!session) return;
    const total = session.order.length;
    const correct = session.answers.filter((answer) => answer.correct).length;
    const score = total ? Math.round((correct / total) * 100) : 0;
    const wrong = session.answers.filter((answer) => !answer.correct).map((answer) => ({ ...answer }));
    state.quiz.attempts = (Number(state.quiz.attempts) || 0) + 1;
    state.quiz.best = Math.max(Number(state.quiz.best) || 0, score);
    state.quiz.lastScore = score;
    state.quiz.lastCorrect = correct;
    state.quiz.lastTotal = total;
    state.quiz.session = null;
    ui.quizResult = { mode: session.mode, total, correct, score, wrong };
    saveState();
    renderCurrentView();
    window.scrollTo(0, 0);
  }

  function quitQuiz() {
    if (!state.quiz.session) return;
    if (!window.confirm('¿Salir del quiz? Se perderá este intento.')) return;
    state.quiz.session = null;
    ui.quizResult = null;
    saveState();
    renderCurrentView();
    window.scrollTo(0, 0);
  }

  function moveQA(index) {
    if (!ALL_QA.length) return;
    stopAudio();
    ui.qaIndex = clamp(index, 0, ALL_QA.length - 1);
    ui.qaRevealed = false;
    state.qa.index = ui.qaIndex;
    saveState();
    renderCurrentView();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function toggleQAReveal() {
    if (!ALL_QA.length) return;
    ui.qaRevealed = !ui.qaRevealed;
    renderCurrentView({ preserveScroll: true });
  }

  function speakQA(part) {
    if (!ALL_QA.length) return;
    const item = ALL_QA[ui.qaIndex];
    if (!item) return;
    const isQuestion = part === 'q';
    if (tts.active && tts.context && tts.context.type === 'qa' && tts.context.n === item.n && tts.context.part === part) {
      stopAudio();
      return;
    }
    const text = isQuestion ? item.q : item.a;
    startAudio({ type: 'qa', n: item.n, part }, [{ text, type: isQuestion ? 'p' : 'a' }], 0);
  }

  function toggleQAMastered() {
    if (!ALL_QA.length) return;
    const item = ALL_QA[ui.qaIndex];
    if (!item) return;
    const next = !state.qa.mastered[item.n];
    if (next) state.qa.mastered[item.n] = true;
    else delete state.qa.mastered[item.n];
    saveState();
    showToast(next ? 'Pregunta marcada como dominada.' : 'Pregunta desmarcada.');
    renderCurrentView({ preserveScroll: true });
  }

  function renderAudio() {
    const info = getSleepInfo();
    const playing = Boolean(sleepEl && !sleepEl.paused && !sleepEl.ended);
    const duration = sleepEl && Number.isFinite(sleepEl.duration) && sleepEl.duration > 0 ? sleepEl.duration : info.duration;
    const current = sleepEl && Number.isFinite(sleepEl.currentTime) ? sleepEl.currentTime : 0;
    const rate = clamp(Number(state.audio.rate) || 1, 0.75, 1.25);
    const loopOn = state.audio.loop !== false;
    const timerText = sleepState.endsAt
      ? `Se pausa en ${formatAudioTime(Math.max(0, Math.ceil((sleepState.endsAt - Date.now()) / 1000)))}`
      : 'Temporizador apagado';
    const trackButtons = Object.entries(SLEEP_TRACKS).map(([key, item], index) => `
      <button class="audio-track-btn ${key === state.audio.track ? 'is-active' : ''}" type="button" data-action="audio-track" data-audio-track data-track="${key}" aria-pressed="${key === state.audio.track ? 'true' : 'false'}">
        <span class="audio-track-num">${String(index + 1).padStart(2, '0')}</span>
        <span class="audio-track-copy">
          <strong>${escapeHtml(item.title)}</strong>
          <span>${escapeHtml(item.scope)}</span>
        </span>
        <span class="audio-track-time">${formatAudioTime(item.duration)}</span>
      </button>`).join('');
    const rateOptions = [0.75, 0.85, 1, 1.15, 1.25].map((value) => `
      <option value="${value}" ${Math.abs(value - rate) < 0.01 ? 'selected' : ''}>${value.toFixed(2)}x</option>`).join('');
    const sleepOptions = [[0, 'Sin temporizador'], [15, '15 minutos'], [30, '30 minutos'], [45, '45 minutos'], [60, '60 minutos']].map(([value, label]) => `
      <option value="${value}" ${Number(value) === Number(sleepState.selectedMinutes) ? 'selected' : ''}>${label}</option>`).join('');

    return `
      <div class="stack audio-view">
        <div class="section-head">
          <div>
            <h2>Audio continuo para dormir</h2>
            <p>El guion completo en MP3, con bucle y temporizador. Reproduce, bloquea el teléfono y sigue escuchando con audífonos.</p>
          </div>
          <span class="badge green">MP3 · pantalla bloqueada</span>
        </div>

        <div class="audio-layout">
          <section class="audio-hero">
            <div class="audio-hero-head">
              <span class="audio-kicker">Modo audio</span>
              <span class="badge amber">${escapeHtml(info.scope)}</span>
            </div>
            <h3 class="audio-title">${escapeHtml(info.title)}</h3>
            <p class="audio-desc">${escapeHtml(info.desc)}</p>

            <div class="audio-progress-row">
              <span class="audio-time" data-audio-current>${formatAudioTime(current)}</span>
              <input class="audio-seek" type="range" min="0" max="${Math.max(1, Math.floor(duration))}" step="1" value="${Math.floor(current)}" data-audio-seek aria-label="Posición del audio">
              <span class="audio-time" data-audio-duration>${formatAudioTime(duration)}</span>
            </div>

            <div class="audio-transport">
              <button class="btn btn-secondary audio-skip" type="button" data-action="audio-back-15" aria-label="Retroceder 15 segundos">−15 s</button>
              <button class="btn btn-amber audio-play-main" type="button" data-action="audio-play">${playing ? 'Pausar audio' : (current > 0.5 ? 'Continuar audio' : 'Reproducir audio')}</button>
              <button class="btn btn-secondary audio-skip" type="button" data-action="audio-forward-15" aria-label="Avanzar 15 segundos">+15 s</button>
            </div>

            <div class="audio-settings-grid">
              <div class="audio-control-field">
                <label for="audio-rate-select">Velocidad</label>
                <select id="audio-rate-select" data-audio-rate>${rateOptions}</select>
              </div>
              <div class="audio-control-field">
                <label for="audio-sleep-select">Temporizador</label>
                <select id="audio-sleep-select" data-audio-sleep>${sleepOptions}</select>
              </div>
              <div class="audio-loop-field">
                <div>
                  <strong>Repetir en bucle</strong>
                  <span>Vuelve a empezar cuando termina.</span>
                </div>
                <label class="switch" aria-label="Repetir audio en bucle">
                  <input type="checkbox" data-audio-loop ${loopOn ? 'checked' : ''}>
                  <span class="switch-track"></span>
                </label>
              </div>
            </div>

            <div class="audio-timer-line">
              <span data-sleep-remaining>${escapeHtml(timerText)}</span>
              <span>Bucle ${loopOn ? 'activo' : 'desactivado'}</span>
            </div>

            <div class="audio-foot">
              <a class="btn btn-secondary btn-sm" href="${info.src}" download>Descargar este MP3</a>
              <span>El guion completo dura ${formatAudioTime(info.duration)} y se repite sin cortes.</span>
            </div>
          </section>

          <aside class="audio-side">
            <div class="side-card">
              <h3>Elegir audio</h3>
              <div class="audio-track-list">${trackButtons}</div>
            </div>
            <div class="mock-tip">
              <strong>Para escuchar mientras te duermes.</strong> Activa el bucle, pulsa reproducir y bloquea la pantalla. En iPhone o Android puedes pausar y adelantar desde los controles del sistema. Si el teléfono corta el audio por ahorro extremo de batería, permite la reproducción en segundo plano para este sitio.
            </div>
            <div class="side-card">
              <h3>Si te quedas dormido</h3>
              <p class="audio-side-note">Vuelve a esta pantalla y el botón dirá “Continuar audio”. La posición se mantiene mientras la página siga abierta. El temporizador pausa el audio automáticamente.</p>
            </div>
          </aside>
        </div>
      </div>`;
  }

  function formatAudioTime(seconds) {
    const total = Math.max(0, Math.floor(Number(seconds) || 0));
    const hours = Math.floor(total / 3600);
    const mins = Math.floor((total % 3600) / 60);
    const secs = total % 60;
    if (hours > 0) return `${hours}:${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
    return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  }

  function getSleepInfo() {
    const key = SLEEP_TRACKS[state.audio.track] ? state.audio.track : 'full';
    return { key, ...SLEEP_TRACKS[key] };
  }

  function applySleepAudioSettings() {
    if (!sleepEl) return;
    sleepEl.loop = state.audio.loop !== false;
    sleepEl.playbackRate = clamp(Number(state.audio.rate) || 1, 0.75, 1.25);
  }

  function updateMediaSessionMetadata() {
    const info = getSleepInfo();
    if (typeof navigator === 'undefined' || !('mediaSession' in navigator)) return;
    try {
      if (typeof MediaMetadata !== 'undefined') {
        navigator.mediaSession.metadata = new MediaMetadata({
          title: info.title,
          artist: 'PCOMAN 2.0 · Estudio de sustentación',
          album: 'Guion de sustentación'
        });
      }
      const setHandler = (action, handler) => {
        try { navigator.mediaSession.setActionHandler(action, handler); } catch (error) { /* Acción no soportada. */ }
      };
      setHandler('play', () => playSleepAudio());
      setHandler('pause', () => { if (sleepEl) sleepEl.pause(); });
      setHandler('seekbackward', (details) => skipSleepAudio(-((details && details.seekOffset) || 15)));
      setHandler('seekforward', (details) => skipSleepAudio((details && details.seekOffset) || 15));
      setHandler('seekto', (details) => {
        if (!sleepEl || !details || !Number.isFinite(details.seekTime)) return;
        if (details.fastSeek && typeof sleepEl.fastSeek === 'function') sleepEl.fastSeek(details.seekTime);
        else sleepEl.currentTime = details.seekTime;
      });
      setHandler('nexttrack', () => cycleSleepTrack(1));
      setHandler('previoustrack', () => cycleSleepTrack(-1));
    } catch (error) {
      // Media Session es opcional; el audio sigue funcionando sin controles de bloqueo.
    }
  }

  function updateMediaSessionState(force = false) {
    if (typeof navigator === 'undefined' || !('mediaSession' in navigator)) return;
    const playing = Boolean(sleepEl && !sleepEl.paused && !sleepEl.ended);
    const now = (typeof performance !== 'undefined' && performance.now) ? performance.now() : Date.now();
    // Mientras suena, el sistema solo necesita una posición por segundo; los
    // eventos de pausa, seek y cambio de pista fuerzan una actualización inmediata.
    if (playing && !force && now - sleepState.lastMediaSync < 1000) return;
    sleepState.lastMediaSync = now;
    try {
      const nextState = playing ? 'playing' : 'paused';
      if (sleepState.mediaPlaybackState !== nextState) {
        navigator.mediaSession.playbackState = nextState;
        sleepState.mediaPlaybackState = nextState;
      }
      if (sleepEl && Number.isFinite(sleepEl.duration) && sleepEl.duration > 0 && typeof navigator.mediaSession.setPositionState === 'function') {
        navigator.mediaSession.setPositionState({
          duration: sleepEl.duration,
          playbackRate: sleepEl.playbackRate || 1,
          position: clamp(sleepEl.currentTime || 0, 0, sleepEl.duration)
        });
      }
    } catch (error) {
      // Posición fuera de rango o API no disponible.
    }
  }

  function loadSleepTrack(key) {
    if (!sleepEl || !SLEEP_TRACKS[key]) return;
    state.audio.track = key;
    saveState();
    const nextSrc = SLEEP_TRACKS[key].src;
    if (sleepEl.getAttribute('src') !== nextSrc) {
      sleepEl.src = nextSrc;
      sleepEl.load();
    }
    applySleepAudioSettings();
    updateMediaSessionMetadata();
    updateMediaSessionState(true);
    syncSleepAudioUI();
  }

  function switchSleepTrack(key) {
    if (!sleepEl || !SLEEP_TRACKS[key]) return;
    const wasPlaying = !sleepEl.paused && !sleepEl.ended;
    loadSleepTrack(key);
    if (wasPlaying) playSleepAudio();
    if (ui.view === 'audio') renderCurrentView({ preserveScroll: true });
  }

  function cycleSleepTrack(delta) {
    const keys = Object.keys(SLEEP_TRACKS);
    const current = keys.indexOf(state.audio.track);
    const next = keys[(current + delta + keys.length) % keys.length];
    switchSleepTrack(next);
  }

  function playSleepAudio() {
    if (!sleepEl) return;
    if (tts.active) stopAudio();
    if (!sleepEl.getAttribute('src')) loadSleepTrack(getSleepInfo().key);
    const promise = sleepEl.play();
    if (promise && typeof promise.catch === 'function') {
      promise.catch(() => showToast('No se pudo iniciar el audio. Toca reproducir otra vez.'));
    }
    updateTTSStatus();
  }

  function toggleSleepPlayback() {
    if (!sleepEl) return;
    if (sleepEl.paused || sleepEl.ended) playSleepAudio();
    else sleepEl.pause();
    syncSleepAudioUI();
  }

  function skipSleepAudio(delta) {
    if (!sleepEl) return;
    const info = getSleepInfo();
    const duration = Number.isFinite(sleepEl.duration) && sleepEl.duration > 0 ? sleepEl.duration : info.duration;
    sleepEl.currentTime = clamp((sleepEl.currentTime || 0) + delta, 0, Math.max(0, duration - 0.1));
    updateMediaSessionState(true);
    syncSleepAudioUI();
  }

  function clearSleepTimer() {
    if (sleepState.timerId) clearTimeout(sleepState.timerId);
    if (sleepState.tickId) clearInterval(sleepState.tickId);
    sleepState.timerId = null;
    sleepState.tickId = null;
    sleepState.endsAt = null;
  }

  function updateSleepTimerUI() {
    const remaining = sleepState.endsAt ? Math.max(0, Math.ceil((sleepState.endsAt - Date.now()) / 1000)) : 0;
    const label = sleepState.endsAt ? `Se pausa en ${formatAudioTime(remaining)}` : 'Temporizador apagado';
    document.querySelectorAll('[data-sleep-remaining]').forEach((el) => {
      if (el.textContent !== label) el.textContent = label;
    });
  }

  function expireSleepTimer() {
    clearSleepTimer();
    sleepState.selectedMinutes = 0;
    if (sleepEl) sleepEl.pause();
    if (ui.view === 'audio') renderCurrentView({ preserveScroll: true });
    showToast('Audio pausado por el temporizador.');
  }

  function setSleepTimer(minutes) {
    clearSleepTimer();
    const mins = clamp(Math.round(Number(minutes) || 0), 0, 120);
    sleepState.selectedMinutes = mins;
    if (mins > 0) {
      sleepState.endsAt = Date.now() + mins * 60000;
      sleepState.timerId = setTimeout(expireSleepTimer, mins * 60000);
      sleepState.tickId = setInterval(updateSleepTimerUI, 1000);
    }
    updateSleepTimerUI();
  }

  function syncSleepAudioUI() {
    if (ui.view !== 'audio') return;
    const info = getSleepInfo();
    const playing = Boolean(sleepEl && !sleepEl.paused && !sleepEl.ended);
    const duration = sleepEl && Number.isFinite(sleepEl.duration) && sleepEl.duration > 0 ? sleepEl.duration : info.duration;
    const current = sleepEl && Number.isFinite(sleepEl.currentTime) ? sleepEl.currentTime : 0;
    const playLabel = playing ? 'Pausar audio' : (current > 0.5 ? 'Continuar audio' : 'Reproducir audio');
    const playButton = app.querySelector('[data-action="audio-play"]');
    if (playButton && playButton.textContent !== playLabel) playButton.textContent = playLabel;
    const currentLabel = formatAudioTime(current);
    const currentEl = app.querySelector('[data-audio-current]');
    if (currentEl && currentEl.textContent !== currentLabel) currentEl.textContent = currentLabel;
    const durationLabel = formatAudioTime(duration);
    const durationEl = app.querySelector('[data-audio-duration]');
    if (durationEl && durationEl.textContent !== durationLabel) durationEl.textContent = durationLabel;
    const seek = app.querySelector('[data-audio-seek]');
    if (seek) {
      const maxValue = String(Math.max(1, Math.floor(duration)));
      const seekValue = String(Math.floor(current));
      if (seek.max !== maxValue) seek.max = maxValue;
      if (seek.value !== seekValue) seek.value = seekValue;
    }
    const loop = app.querySelector('[data-audio-loop]');
    const loopOn = state.audio.loop !== false;
    if (loop && loop.checked !== loopOn) loop.checked = loopOn;
    const rate = app.querySelector('[data-audio-rate]');
    const rateValue = String(clamp(Number(state.audio.rate) || 1, 0.75, 1.25));
    if (rate && rate.value !== rateValue) rate.value = rateValue;
    app.querySelectorAll('[data-audio-track]').forEach((button) => {
      const active = button.dataset.track === state.audio.track;
      if (button.classList.contains('is-active') !== active) button.classList.toggle('is-active', active);
      const pressed = active ? 'true' : 'false';
      if (button.getAttribute('aria-pressed') !== pressed) button.setAttribute('aria-pressed', pressed);
    });
    updateSleepTimerUI();
    updateTTSStatus();
  }

  function setupSleepAudio() {
    if (!sleepEl) return;
    const track = SLEEP_TRACKS[state.audio.track] ? state.audio.track : 'full';
    state.audio.loop = state.audio.loop !== false;
    state.audio.rate = clamp(Number(state.audio.rate) || 1, 0.75, 1.25);
    loadSleepTrack(track);
    sleepEl.addEventListener('play', () => { syncSleepAudioUI(); updateMediaSessionState(true); updateTTSStatus(); });
    sleepEl.addEventListener('pause', () => { syncSleepAudioUI(); updateMediaSessionState(true); updateTTSStatus(); });
    sleepEl.addEventListener('ended', () => { syncSleepAudioUI(); updateMediaSessionState(true); updateTTSStatus(); });
    sleepEl.addEventListener('loadedmetadata', () => { syncSleepAudioUI(); updateMediaSessionState(true); });
    sleepEl.addEventListener('durationchange', () => syncSleepAudioUI());
    sleepEl.addEventListener('timeupdate', () => { syncSleepAudioUI(); updateMediaSessionState(); });
    sleepEl.addEventListener('ratechange', () => { syncSleepAudioUI(); updateMediaSessionState(true); });
    sleepEl.addEventListener('error', () => showToast('No se pudo cargar el audio. Revisa que la carpeta audio esté disponible.'));
    updateMediaSessionMetadata();
  }

  const VIEW_RENDERERS = {
    home: renderHome,
    route: renderRoute,
    slides: renderSlides,
    audio: renderAudio,
    practice: renderPractice,
    quiz: renderQuiz,
    qa: renderQA,
    mock: renderMock,
    cheatsheet: renderCheatsheet,
    settings: renderSettings
  };

  function formatSettingValue(key, value) {
    if (key === 'rate') return `${Number(value).toFixed(2)}x`;
    if (key === 'pitch') return `${Number(value).toFixed(2)}`;
    if (key === 'echoPause') return `${Math.round(Number(value))} s`;
    return String(value);
  }

  function parseSettingValue(key, input) {
    if (input.type === 'checkbox') return Boolean(input.checked);
    if (key === 'voiceURI') return input.value;
    const raw = Number(input.value);
    if (key === 'rate') return clamp(Number.isFinite(raw) ? raw : 1, 0.7, 1.4);
    if (key === 'pitch') return clamp(Number.isFinite(raw) ? raw : 1, 0.8, 1.2);
    if (key === 'echoPause') return clamp(Math.round(Number.isFinite(raw) ? raw : 3), 1, 12);
    return input.value;
  }

  function handleSettingInput(target) {
    const key = target.dataset.setting;
    if (key !== 'rate' && key !== 'pitch' && key !== 'echoPause') return;
    const value = parseSettingValue(key, target);
    state.settings[key] = value;
    saveState();
    const display = document.querySelector(`[data-setting-value="${key}"]`);
    if (display) display.textContent = formatSettingValue(key, value);
  }

  function handleSettingChange(target) {
    const key = target.dataset.setting;
    if (!key || !Object.prototype.hasOwnProperty.call(state.settings, key)) return;
    const value = parseSettingValue(key, target);
    state.settings[key] = value;
    saveState();
    if (key === 'voiceURI' && tts.active) stopAudio();
    renderCurrentView({ preserveScroll: true });
  }

  function resetProgress() {
    if (!window.confirm('¿Borrar todo el progreso? Se eliminarán ruta, diapositivas vistas, quiz, Q&A, simulacro y ajustes.')) return;
    pauseMockTimer();
    stopAudio();
    clearSleepTimer();
    sleepState.selectedMinutes = 0;
    if (sleepEl) sleepEl.pause();
    state = clone(DEFAULT_STATE);
    ui.view = 'home';
    ui.slideIndex = 0;
    ui.fragmentIndex = 0;
    ui.practiceSlideIndex = null;
    ui.practiceFragmentIndex = 0;
    ui.qaIndex = 0;
    ui.qaRevealed = false;
    ui.quizResult = null;
    mock = { running: false, elapsed: 0, slideIndex: 0, startedAt: null, intervalId: null, finished: false };
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch (error) {
      // Sin almacenamiento disponible: el estado en memoria ya quedó limpio.
    }
    saveState();
    if (sleepEl) loadSleepTrack('full');
    navigate('home');
    showToast('Progreso reiniciado.');
  }

  function handleAction(action, target) {
    switch (action) {
      case 'go':
        navigate(target.dataset.view || 'home', target.dataset.slide !== undefined ? { slide: target.dataset.slide } : {});
        break;

      case 'slide-select':
        selectSlide(Number(target.dataset.index) || 0);
        break;
      case 'slide-prev':
        selectSlide(ui.slideIndex - 1);
        break;
      case 'slide-next':
        selectSlide(ui.slideIndex + 1);
        break;

      case 'fragment-play': {
        const slide = slides[ui.slideIndex];
        const fragments = slideFragments(slide);
        const index = clamp(Number(target.dataset.fragmentIndex) || 0, 0, Math.max(0, fragments.length - 1));
        if (tts.active && tts.context && tts.context.type === 'slides' && tts.context.slideIndex === ui.slideIndex && tts.index === index) {
          stopAudio();
        } else {
          startAudio({ type: 'slides', slideIndex: ui.slideIndex }, fragments, index);
        }
        break;
      }
      case 'audio-toggle': {
        const slide = slides[ui.slideIndex];
        const fragments = slideFragments(slide);
        if (tts.active && tts.context && tts.context.type === 'slides' && tts.context.slideIndex === ui.slideIndex) {
          stopAudio();
        } else {
          startAudio({ type: 'slides', slideIndex: ui.slideIndex }, fragments, ui.fragmentIndex);
        }
        break;
      }
      case 'fragment-prev': {
        const forSlide = tts.active && tts.context && tts.context.type === 'slides' && tts.context.slideIndex === ui.slideIndex;
        if (forSlide) audioPrev();
        else selectFragment(ui.fragmentIndex - 1);
        break;
      }
      case 'fragment-next': {
        const forSlide = tts.active && tts.context && tts.context.type === 'slides' && tts.context.slideIndex === ui.slideIndex;
        if (forSlide) audioNext();
        else selectFragment(ui.fragmentIndex + 1);
        break;
      }
      case 'edit-fragment': {
        const slide = slides[ui.slideIndex];
        const fragments = slideFragments(slide);
        if (!fragments.length) break;
        stopAudio();
        ui.editingFragment = clamp(Number(target.dataset.fragmentIndex) || 0, 0, fragments.length - 1);
        ui.fragmentIndex = ui.editingFragment;
        state.slides.lastFragment[slide.num] = ui.fragmentIndex;
        saveState();
        renderCurrentView({ preserveScroll: true });
        const editor = app.querySelector('[data-script-editor]');
        if (editor) {
          editor.focus();
          editor.setSelectionRange(editor.value.length, editor.value.length);
        }
        break;
      }
      case 'cancel-edit-fragment':
        ui.editingFragment = null;
        renderCurrentView({ preserveScroll: true });
        break;
      case 'save-fragment': {
        const slide = slides[ui.slideIndex];
        const targetInfo = fragmentTarget(slide, ui.editingFragment);
        const editor = app.querySelector('[data-script-editor]');
        if (!targetInfo || !editor) break;
        const text = editor.value.replace(/\r\n/g, '\n').trim();
        if (!text) {
          showToast('El texto no puede quedar vacío.');
          break;
        }
        const original = originalScriptTexts.get(targetInfo.key);
        if (text === original) delete scriptOverrides[targetInfo.key];
        else scriptOverrides[targetInfo.key] = text;
        applyScriptOverrides();
        saveScriptOverrides();
        ui.editingFragment = null;
        renderCurrentView({ preserveScroll: true });
        showToast('Texto guardado en este navegador.');
        break;
      }
      case 'restore-fragment': {
        const slide = slides[ui.slideIndex];
        const targetInfo = fragmentTarget(slide, ui.editingFragment);
        if (!targetInfo) break;
        delete scriptOverrides[targetInfo.key];
        applyScriptOverrides();
        saveScriptOverrides();
        ui.editingFragment = null;
        renderCurrentView({ preserveScroll: true });
        showToast('Texto original restaurado.');
        break;
      }
      case 'reset-script-edits': {
        if (!window.confirm('¿Restaurar todos los textos originales del guion? Se perderán tus ediciones guardadas en este navegador.')) break;
        scriptOverrides = {};
        saveScriptOverrides();
        applyScriptOverrides();
        ui.editingFragment = null;
        renderCurrentView({ preserveScroll: true });
        showToast('Textos originales restaurados.');
        break;
      }
      case 'open-settings':
        navigate('settings');
        break;

      case 'audio-play':
        toggleSleepPlayback();
        break;
      case 'audio-track':
        switchSleepTrack(target.dataset.track || 'full');
        break;
      case 'audio-back-15':
        skipSleepAudio(-15);
        break;
      case 'audio-forward-15':
        skipSleepAudio(15);
        break;

      case 'practice-slide':
        openPractice(Number(target.dataset.slide) || 0);
        break;

      case 'practice-play':
        togglePracticeAudio();
        break;
      case 'practice-prev':
        movePractice(-1);
        break;
      case 'practice-next':
        movePractice(1);
        break;
      case 'practice-replay':
        startPracticeAt(ui.practiceFragmentIndex);
        break;
      case 'practice-dot':
        startPracticeAt(Number(target.dataset.index) || 0);
        break;

      case 'quiz-start':
        startQuiz(target.dataset.mode || 'full');
        break;
      case 'quiz-option':
        answerQuiz(Number(target.dataset.index));
        break;
      case 'quiz-next':
        nextQuiz();
        break;
      case 'quiz-quit':
        quitQuiz();
        break;

      case 'qa-prev':
        moveQA(ui.qaIndex - 1);
        break;
      case 'qa-next':
        moveQA(ui.qaIndex + 1);
        break;
      case 'qa-jump':
        moveQA(Number(target.dataset.index) || 0);
        break;
      case 'qa-reveal':
        toggleQAReveal();
        break;
      case 'qa-speak':
        speakQA(target.dataset.part === 'a' ? 'a' : 'q');
        break;
      case 'qa-master':
        toggleQAMastered();
        break;

      case 'cheat-print':
        window.print();
        break;

      case 'mock-toggle':
        toggleMockTimer();
        break;
      case 'mock-reset':
        resetMock();
        break;
      case 'mock-finish':
        if (mock.elapsed <= 0 && !mock.running) {
          showToast('El cronómetro aún está en 00:00.');
          break;
        }
        finishMock();
        break;
      case 'mock-prev':
        moveMock(-1);
        break;
      case 'mock-next':
        moveMock(1);
        break;
      case 'mock-jump':
        jumpMock(Number(target.dataset.index) || 0);
        break;
      case 'mock-start':
        startMock();
        renderCurrentView();
        window.scrollTo({ top: 0, behavior: 'smooth' });
        break;

      case 'reset-progress':
        resetProgress();
        break;

      default:
        break;
    }
  }

  document.addEventListener('click', (event) => {
    const navButton = event.target.closest('.nav-item[data-view]');
    if (navButton) {
      navigate(navButton.dataset.view);
      return;
    }
    const actionTarget = event.target.closest('[data-action]');
    if (!actionTarget) return;
    handleAction(actionTarget.dataset.action, actionTarget);
  });

  document.addEventListener('change', (event) => {
    const target = event.target;
    if (!target || typeof target.matches !== 'function') return;
    if (target.matches('input[data-route-task]')) {
      const taskId = target.dataset.routeTask;
      if (!taskId) return;
      if (target.checked) state.route.tasks[taskId] = true;
      else delete state.route.tasks[taskId];
      saveState();
      renderCurrentView({ preserveScroll: true });
      return;
    }
    if (target.matches('[data-practice-slide-select]')) {
      openPractice(Number(target.value) || 0);
      return;
    }
    if (target.matches('[data-audio-loop]')) {
      state.audio.loop = Boolean(target.checked);
      saveState();
      applySleepAudioSettings();
      syncSleepAudioUI();
      return;
    }
    if (target.matches('[data-audio-rate]')) {
      state.audio.rate = clamp(Number(target.value) || 1, 0.75, 1.25);
      saveState();
      applySleepAudioSettings();
      syncSleepAudioUI();
      return;
    }
    if (target.matches('[data-audio-sleep]')) {
      setSleepTimer(Number(target.value));
      return;
    }
    if (target.matches('[data-setting]')) {
      handleSettingChange(target);
    }
  });

  document.addEventListener('input', (event) => {
    const target = event.target;
    if (!target || typeof target.matches !== 'function') return;
    if (target.matches('input[type="range"][data-setting]')) {
      handleSettingInput(target);
      return;
    }
    if (target.matches('[data-audio-seek]') && sleepEl) {
      const value = Number(target.value);
      if (Number.isFinite(value)) {
        const info = getSleepInfo();
        const duration = Number.isFinite(sleepEl.duration) && sleepEl.duration > 0 ? sleepEl.duration : info.duration;
        sleepEl.currentTime = clamp(value, 0, Math.max(0, duration - 0.1));
        const currentEl = app.querySelector('[data-audio-current]');
        if (currentEl) currentEl.textContent = formatAudioTime(sleepEl.currentTime);
      }
    }
  });

  function handleVoicesChanged() {
    loadVoices();
    if (ui.view === 'settings') renderCurrentView({ preserveScroll: true });
  }

  function init() {
    if (!VIEW_META[ui.view]) ui.view = 'home';
    setupSleepAudio();
    if (synthAvailable()) {
      try {
        window.speechSynthesis.onvoiceschanged = handleVoicesChanged;
      } catch (error) {
        // Algunos motores de voz no permiten asignar el manejador.
      }
      loadVoices();
      window.setTimeout(loadVoices, 300);
    }
    window.addEventListener('beforeunload', () => {
      pauseMockTimer();
      stopAudio();
    });
    navigate(ui.view);
  }

  init();
})();
