(function () {
  'use strict';

  /* Categorias temáticas com emojis claros e educacionais */
  const CATEGORIES = [
    { id: 'alimentacao', name: 'ALIMENTAÇÃO', desc: 'Comidas, frutas, bebidas e lanches', emoji: '🍎', tone: 'food', prototype: true },
    { id: 'brinquedos', name: 'BRINQUEDOS E LAZER', desc: 'Jogos, bola, parque e atividades', emoji: '🧸', tone: 'play', prototype: true },
    { id: 'higiene', name: 'HIGIENE E CUIDADOS', desc: 'Banheiro, mãos, dentes e banho', emoji: '🧼', tone: 'hygiene', prototype: false },
    { id: 'escola', name: 'ROTINA E ESCOLA', desc: 'Pátio, sala, biblioteca e materiais', emoji: '🏫', tone: 'school', prototype: false },
    { id: 'pessoas', name: 'PESSOAS DO CONVÍVIO', desc: 'Família, colegas e equipe escolar', emoji: '👨‍👩‍👧', tone: 'people', prototype: false },
    { id: 'corpo', name: 'PARTES DO CORPO', desc: 'Identificação corporal e dores', emoji: '🧍', tone: 'body', prototype: false },
    { id: 'acoes', name: 'AÇÕES E MOVIMENTOS', desc: 'Comer, beber, brincar e passear', emoji: '🏃', tone: 'actions', prototype: false },
    { id: 'vida_diaria', name: 'VIDA DIÁRIA', desc: 'Vestir-se, organizar e descansar', emoji: '👕', tone: 'daily', prototype: false },
    { id: 'dinheiro', name: 'DINHEIRO E COMPRAS', desc: 'Dinheiro, cantina e compras', emoji: '💰', tone: 'money', prototype: false },
    { id: 'transporte', name: 'MEIOS DE TRANSPORTE', desc: 'Carro, ônibus, bicicleta e van', emoji: '🚌', tone: 'transport', prototype: false },
    { id: 'interesses', name: 'PERSONAGENS E INTERESSES', desc: 'Desenhos, músicas e temas favoritos', emoji: '⭐', tone: 'interests', prototype: false }
  ];

  const WEEKDAYS = [
    { id: 'seg', label: 'SEGUNDA' },
    { id: 'ter', label: 'TERÇA' },
    { id: 'qua', label: 'QUARTA' },
    { id: 'qui', label: 'QUINTA' },
    { id: 'sex', label: 'SEXTA' },
    { id: 'sab', label: 'SÁBADO' },
    { id: 'dom', label: 'DOMINGO' }
  ];

  function buildDefaultRoutine() {
    const schoolDay = [
      { id: 'r1', time: '07:45', title: 'CHEGADA NA ESCOLA', speech: 'Hora de chegar na escola e guardar a mochila.', emoji: '🏫', done: false },
      { id: 'r2', time: '08:15', title: 'ATIVIDADE EM SALA', speech: 'Agora é hora da atividade na sala de aula.', emoji: '✏️', done: false },
      { id: 'r3', time: '09:30', title: 'LAVAR AS MÃOS E LANCHE', speech: 'Vamos lavar as mãos e fazer o lanche.', emoji: '🍎', done: false },
      { id: 'r4', time: '10:00', title: 'RECREIO NO PÁTIO', speech: 'Hora de brincar no pátio.', emoji: '🌳', done: false },
      { id: 'r5', time: '11:30', title: 'GUARDAR MATERIAL E CASA', speech: 'Hora de guardar o material e ir para casa.', emoji: '🏠', done: false }
    ];
    const weekendDay = [
      { id: 'w1', time: '08:30', title: 'CAFÉ DA MANHÃ', speech: 'Hora do café da manhã.', emoji: '🍞', done: false },
      { id: 'w2', time: '10:00', title: 'BRINCAR OU DESENHO', speech: 'Hora de brincar ou assistir desenho favorito.', emoji: '🧸', done: false },
      { id: 'w3', time: '12:00', title: 'ALMOÇO EM FAMÍLIA', speech: 'Hora do almoço.', emoji: '🍽️', done: false },
      { id: 'w4', time: '15:00', title: 'PASSEIO OU PARQUE', speech: 'Hora do passeio ou parque.', emoji: '🌳', done: false },
      { id: 'w5', time: '19:00', title: 'BANHO E DESCANSAR', speech: 'Hora do banho e descansar.', emoji: '🚿', done: false }
    ];
    const out = {};
    WEEKDAYS.forEach(d => {
      const base = (d.id === 'sab' || d.id === 'dom') ? weekendDay : schoolDay;
      out[d.id] = base.map(item => Object.assign({}, item, { id: d.id + '_' + item.id }));
    });
    return out;
  }

  function buildDefaultCards() {
    return [
      /* Prancha inicial de comunicação imediata */
      { id: 'c_sim', cat: 'home', label: 'SIM', speech: 'Sim.', word: 'SIM', emoji: '👍', tone: 'core' },
      { id: 'c_nao', cat: 'home', label: 'NÃO', speech: 'Não.', word: 'NÃO', emoji: '👎', tone: 'alert' },
      { id: 'c_ajuda', cat: 'home', label: 'PRECISO DE AJUDA', speech: 'Preciso de ajuda.', word: 'PRECISO DE AJUDA', emoji: '🙋', tone: 'core' },
      { id: 'c_banheiro', cat: 'home', label: 'QUERO IR AO BANHEIRO', speech: 'Quero ir ao banheiro.', word: 'BANHEIRO', emoji: '🚽', tone: 'hygiene' },
      { id: 'c_dor', cat: 'home', label: 'ESTOU COM DOR', speech: 'Estou com dor.', word: 'ESTOU COM DOR', emoji: '🤕', tone: 'alert' },
      { id: 'c_olha', cat: 'home', label: 'OLHA O QUE EU FIZ!', speech: 'Olha o que eu fiz!', word: 'OLHA O QUE EU FIZ', emoji: '🌟', tone: 'play' },
      { id: 'c_eu_quero', cat: 'home', label: 'EU QUERO', speech: 'Eu quero', word: 'EU QUERO', emoji: '🤲', tone: 'core' },
      { id: 'c_nao_quero', cat: 'home', label: 'NÃO QUERO', speech: 'Não quero.', word: 'NÃO QUERO', emoji: '🙅', tone: 'alert' },
      { id: 'c_fome', cat: 'home', label: 'ESTOU COM FOME', speech: 'Estou com fome.', word: 'ESTOU COM FOME', emoji: '🍽️', tone: 'food' },
      { id: 'c_sede', cat: 'home', label: 'ESTOU COM SEDE', speech: 'Estou com sede.', word: 'ESTOU COM SEDE', emoji: '💧', tone: 'food' },
      { id: 'c_descansar', cat: 'home', label: 'QUERO DESCANSAR', speech: 'Quero descansar.', word: 'QUERO DESCANSAR', emoji: '🛋️', tone: 'daily' },
      { id: 'c_brincar', cat: 'home', label: 'QUERO BRINCAR', speech: 'Quero brincar.', word: 'QUERO BRINCAR', emoji: '⚽', tone: 'play' },
      { id: 'c_feliz', cat: 'home', label: 'ESTOU FELIZ', speech: 'Estou feliz!', word: 'ESTOU FELIZ', emoji: '😊', tone: 'interests' },
      { id: 'c_gostei', cat: 'home', label: 'GOSTEI', speech: 'Eu gostei!', word: 'GOSTEI', emoji: '💙', tone: 'core' },
      { id: 'c_vamos_brincar', cat: 'home', label: 'VAMOS BRINCAR?', speech: 'Vamos brincar?', word: 'VAMOS BRINCAR?', emoji: '🤝', tone: 'play' },

      /* Alimentação */
      { id: 'f_agua', cat: 'alimentacao', label: 'ÁGUA', speech: 'Quero água.', word: 'ÁGUA', emoji: '💧', tone: 'food' },
      { id: 'f_suco', cat: 'alimentacao', label: 'SUCO', speech: 'Quero suco.', word: 'SUCO', emoji: '🧃', tone: 'food' },
      { id: 'f_maca', cat: 'alimentacao', label: 'MAÇÃ', speech: 'Quero maçã.', word: 'MAÇÃ', emoji: '🍎', tone: 'food' },
      { id: 'f_banana', cat: 'alimentacao', label: 'BANANA', speech: 'Quero banana.', word: 'BANANA', emoji: '🍌', tone: 'food' },
      { id: 'f_pao', cat: 'alimentacao', label: 'PÃO', speech: 'Quero pão.', word: 'PÃO', emoji: '🍞', tone: 'food' },
      { id: 'f_comida', cat: 'alimentacao', label: 'COMIDA', speech: 'Quero comida.', word: 'COMIDA', emoji: '🍽️', tone: 'food' },
      { id: 'f_biscoito', cat: 'alimentacao', label: 'BISCOITO', speech: 'Quero biscoito.', word: 'BISCOITO', emoji: '🍪', tone: 'food' },
      { id: 'f_fome', cat: 'alimentacao', label: 'ESTOU COM FOME', speech: 'Estou com fome.', word: 'FOME', emoji: '😋', tone: 'food' },
      { id: 'f_sede', cat: 'alimentacao', label: 'ESTOU COM SEDE', speech: 'Estou com sede.', word: 'SEDE', emoji: '🥤', tone: 'food' },

      /* Brinquedos e Lazer */
      { id: 'b_bola', cat: 'brinquedos', label: 'BOLA', speech: 'Quero brincar com a bola.', word: 'BOLA', emoji: '⚽', tone: 'play' },
      { id: 'b_quebra', cat: 'brinquedos', label: 'QUEBRA-CABEÇA', speech: 'Quero montar quebra-cabeça.', word: 'QUEBRA-CABEÇA', emoji: '🧩', tone: 'play' },
      { id: 'b_blocos', cat: 'brinquedos', label: 'BLOCOS', speech: 'Quero brincar com blocos.', word: 'BLOCOS', emoji: '🧱', tone: 'play' },
      { id: 'b_desenhar', cat: 'brinquedos', label: 'DESENHAR', speech: 'Quero desenhar.', word: 'DESENHAR', emoji: '🎨', tone: 'play' },
      { id: 'b_musica', cat: 'brinquedos', label: 'MÚSICA', speech: 'Quero ouvir música.', word: 'MÚSICA', emoji: '🎵', tone: 'play' },
      { id: 'b_parque', cat: 'brinquedos', label: 'PARQUE', speech: 'Quero ir ao parque.', word: 'PARQUE', emoji: '🛝', tone: 'play' },

      /* Higiene e Cuidados */
      { id: 'h_banheiro', cat: 'higiene', label: 'BANHEIRO', speech: 'Quero ir ao banheiro.', word: 'BANHEIRO', emoji: '🚽', tone: 'hygiene' },
      { id: 'h_maos', cat: 'higiene', label: 'LAVAR AS MÃOS', speech: 'Quero lavar as mãos.', word: 'LAVAR AS MÃOS', emoji: '🧼', tone: 'hygiene' },
      { id: 'h_dentes', cat: 'higiene', label: 'ESCOVAR OS DENTES', speech: 'Quero escovar os dentes.', word: 'ESCOVAR OS DENTES', emoji: '🪥', tone: 'hygiene' },
      { id: 'h_banho', cat: 'higiene', label: 'TOMAR BANHO', speech: 'Quero tomar banho.', word: 'TOMAR BANHO', emoji: '🚿', tone: 'hygiene' },

      /* Rotina e Escola */
      { id: 'e_patio', cat: 'escola', label: 'PÁTIO', speech: 'Quero ir ao pátio.', word: 'PÁTIO', emoji: '🌳', tone: 'school' },
      { id: 'e_sala', cat: 'escola', label: 'SALA DE AULA', speech: 'Quero ir para a sala de aula.', word: 'SALA DE AULA', emoji: '🏫', tone: 'school' },
      { id: 'e_biblio', cat: 'escola', label: 'BIBLIOTECA', speech: 'Quero ir à biblioteca.', word: 'BIBLIOTECA', emoji: '📚', tone: 'school' },
      { id: 'e_tarefa', cat: 'escola', label: 'TAREFA', speech: 'Terminei a tarefa.', word: 'TAREFA', emoji: '📝', tone: 'school' },
      { id: 'e_mochila', cat: 'escola', label: 'MOCHILA', speech: 'Quero minha mochila.', word: 'MOCHILA', emoji: '🎒', tone: 'school' },
      { id: 'e_caderno', cat: 'escola', label: 'CADERNO', speech: 'Quero meu caderno.', word: 'CADERNO', emoji: '📓', tone: 'school' },

      /* Pessoas do Convívio */
      { id: 'p_eu', cat: 'pessoas', label: 'EU', speech: 'Eu', word: 'EU', emoji: '🙋', tone: 'people' },
      { id: 'p_mamae', cat: 'pessoas', label: 'MAMÃE', speech: 'Mamãe.', word: 'MAMÃE', emoji: '👩', tone: 'people' },
      { id: 'p_papai', cat: 'pessoas', label: 'PAPAI', speech: 'Papai.', word: 'PAPAI', emoji: '👨', tone: 'people' },
      { id: 'p_prof', cat: 'pessoas', label: 'PROFESSORA', speech: 'Professora, por favor.', word: 'PROFESSORA', emoji: '👩‍🏫', tone: 'people' },
      { id: 'p_colega', cat: 'pessoas', label: 'COLEGA', speech: 'Meu colega.', word: 'COLEGA', emoji: '🧒', tone: 'people' },
      { id: 'p_pedagoga', cat: 'pessoas', label: 'PEDAGOGA', speech: 'Pedagoga.', word: 'PEDAGOGA', emoji: '🧑‍💼', tone: 'people' },

      /* Partes do Corpo */
      { id: 'co_cabeca', cat: 'corpo', label: 'CABEÇA', speech: 'Minha cabeça está doendo.', word: 'CABEÇA', emoji: '🤕', tone: 'body' },
      { id: 'co_barriga', cat: 'corpo', label: 'BARRIGA', speech: 'Minha barriga está doendo.', word: 'BARRIGA', emoji: '🤢', tone: 'body' },
      { id: 'co_garganta', cat: 'corpo', label: 'GARGANTA', speech: 'Minha garganta está doendo.', word: 'GARGANTA', emoji: '🗣️', tone: 'body' },
      { id: 'co_ouvido', cat: 'corpo', label: 'OUVIDO', speech: 'O barulho está me incomodando.', word: 'OUVIDO', emoji: '👂', tone: 'body' },
      { id: 'co_mao', cat: 'corpo', label: 'MÃO', speech: 'Minha mão.', word: 'MÃO', emoji: '✋', tone: 'body' },
      { id: 'co_pe', cat: 'corpo', label: 'PÉ', speech: 'Meu pé.', word: 'PÉ', emoji: '🦶', tone: 'body' },

      /* Ações e Movimentos */
      { id: 'a_comer', cat: 'acoes', label: 'COMER', speech: 'Quero comer.', word: 'COMER', emoji: '🍴', tone: 'actions' },
      { id: 'a_beber', cat: 'acoes', label: 'BEBER', speech: 'Quero beber.', word: 'BEBER', emoji: '🥤', tone: 'actions' },
      { id: 'a_escrever', cat: 'acoes', label: 'ESCREVER', speech: 'Quero escrever.', word: 'ESCREVER', emoji: '✏️', tone: 'actions' },
      { id: 'a_sentar', cat: 'acoes', label: 'SENTAR', speech: 'Quero sentar.', word: 'SENTAR', emoji: '🪑', tone: 'actions' },
      { id: 'a_subir', cat: 'acoes', label: 'SUBIR', speech: 'Quero subir.', word: 'SUBIR', emoji: '⬆️', tone: 'actions' },
      { id: 'a_descer', cat: 'acoes', label: 'DESCER', speech: 'Quero descer.', word: 'DESCER', emoji: '⬇️', tone: 'actions' },

      /* Atividades da Vida Diária */
      { id: 'v_vestir', cat: 'vida_diaria', label: 'VESTIR-SE', speech: 'Quero me vestir.', word: 'VESTIR-SE', emoji: '👕', tone: 'daily' },
      { id: 'v_organizar', cat: 'vida_diaria', label: 'GUARDAR MATERIAL', speech: 'Vou guardar o material.', word: 'GUARDAR MATERIAL', emoji: '🎒', tone: 'daily' },
      { id: 'v_descansar', cat: 'vida_diaria', label: 'DESCANSAR', speech: 'Preciso descansar um pouco.', word: 'DESCANSAR', emoji: '🛋️', tone: 'daily' },
      { id: 'v_casa', cat: 'vida_diaria', label: 'IR PARA CASA', speech: 'Quero ir para casa.', word: 'IR PARA CASA', emoji: '🏠', tone: 'daily' },

      /* Dinheiro e Compras */
      { id: 'd_dinheiro', cat: 'dinheiro', label: 'DINHEIRO', speech: 'Preciso de dinheiro.', word: 'DINHEIRO', emoji: '💵', tone: 'money' },
      { id: 'd_comprar', cat: 'dinheiro', label: 'COMPRAR', speech: 'Quero comprar.', word: 'COMPRAR', emoji: '🛒', tone: 'money' },
      { id: 'd_cantina', cat: 'dinheiro', label: 'CANTINA', speech: 'Quero ir à cantina.', word: 'CANTINA', emoji: '🥪', tone: 'money' },
      { id: 'd_mercado', cat: 'dinheiro', label: 'MERCADO', speech: 'Vamos ao mercado.', word: 'MERCADO', emoji: '🏪', tone: 'money' },

      /* Meios de Transporte */
      { id: 't_carro', cat: 'transporte', label: 'CARRO', speech: 'Vamos de carro.', word: 'CARRO', emoji: '🚗', tone: 'transport' },
      { id: 't_onibus', cat: 'transporte', label: 'ÔNIBUS', speech: 'Vamos de ônibus.', word: 'ÔNIBUS', emoji: '🚌', tone: 'transport' },
      { id: 't_bicicleta', cat: 'transporte', label: 'BICICLETA', speech: 'Quero andar de bicicleta.', word: 'BICICLETA', emoji: '🚲', tone: 'transport' },
      { id: 't_van', cat: 'transporte', label: 'VAN ESCOLAR', speech: 'A van escolar chegou.', word: 'VAN ESCOLAR', emoji: '🚐', tone: 'transport' },

      /* Personagens e Interesses */
      { id: 'i_monica', cat: 'interesses', label: 'TURMA DA MÔNICA', speech: 'Quero ver a Turma da Mônica.', word: 'TURMA DA MÔNICA', emoji: '📚', tone: 'interests' },
      { id: 'i_ben10', cat: 'interesses', label: 'BEN 10', speech: 'Quero ver Ben 10.', word: 'BEN 10', emoji: '⌚', tone: 'interests' },
      { id: 'i_desenho', cat: 'interesses', label: 'DESENHO FAVORITO', speech: 'Quero assistir meu desenho favorito.', word: 'DESENHO FAVORITO', emoji: '📺', tone: 'interests' },
      { id: 'i_musica', cat: 'interesses', label: 'MÚSICA FAVORITA', speech: 'Quero ouvir minha música favorita.', word: 'MÚSICA FAVORITA', emoji: '🎧', tone: 'interests' }
    ];
  }

  /* Estado e armazenamento local seguro */
  const STORAGE_KEY = 'comunica_caa_state_v4';

  function createProfileObj(id, name, overrides) {
    return Object.assign({
      id,
      name,
      gridCols: 3,
      homeLimit: 6,
      scopeMode: 'all',
      speechMode: 'direct',
      theme: 'sky',
      reduceMotion: false,
      softSound: true,
      voiceRate: 0.92,
      voiceURI: '',
      cards: buildDefaultCards(),
      routine: buildDefaultRoutine()
    }, overrides || {});
  }

  function createDefaultState() {
    return {
      activeProfileId: 'igor',
      childLock: false,
      profiles: {
        igor: createProfileObj('igor', 'IGOR', { homeLimit: 6, speechMode: 'direct' }),
        livia: createProfileObj('livia', 'LÍVIA', { homeLimit: 9, speechMode: 'phrase' })
      }
    };
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return createDefaultState();
      const parsed = JSON.parse(raw);
      if (!parsed || !parsed.profiles || !parsed.activeProfileId || !parsed.profiles[parsed.activeProfileId]) {
        return createDefaultState();
      }
      Object.values(parsed.profiles).forEach(p => {
        if (!p.routine) p.routine = buildDefaultRoutine();
        if (!p.theme || (p.theme !== 'sky' && p.theme !== 'lavender' && p.theme !== 'contrast')) p.theme = 'sky';
      });
      return parsed;
    } catch (e) {
      return createDefaultState();
    }
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {
      showToast('Espaço local limitado. Utilize fotos ou áudios mais curtos.');
    }
  }

  let state = loadState();
  let activeMainTab = 'comunicar';
  let currentView = 'home';
  let phraseTokens = [];
  let lastDirectSpoken = '';
  let activeSettingsTab = 'profile';
  let pendingPhotoDataUrl = '';
  let pendingAudioDataUrl = '';
  let availableVoices = [];

  const jsDayMap = ['dom', 'seg', 'ter', 'qua', 'qui', 'sex', 'sab'];
  let activeRoutineDay = jsDayMap[new Date().getDay()] || 'seg';

  let mediaRecorder = null;
  let recordedChunks = [];
  let isRecordingAudio = false;

  const TIMER_ACTIVITIES = ['ESPERAR', 'HORA DO LANCHE', 'TEMPO DE BRINCAR', 'ATIVIDADE', 'DESCANSAR', 'IR PARA CASA'];
  let timerTotalSec = 300;
  let timerRemainingSec = 300;
  let timerInterval = null;
  let timerRunning = false;
  let timerActivity = 'ESPERAR';

  function getProfile() {
    return state.profiles[state.activeProfileId];
  }

  /* Motor de áudio e síntese de voz offline */
  let audioCtx = null;
  let activeAudioEl = null;

  function playSoftChime(doubleTone) {
    const prof = getProfile();
    if (!prof.softSound) return;
    try {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (!Ctx) return;
      if (!audioCtx) audioCtx = new Ctx();
      if (audioCtx.state === 'suspended') audioCtx.resume();
      const now = audioCtx.currentTime;
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(520, now);
      osc.frequency.exponentialRampToValueAtTime(doubleTone ? 680 : 610, now + 0.12);
      gain.gain.setValueAtTime(0.04, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + (doubleTone ? 0.35 : 0.13));
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start(now);
      osc.stop(now + (doubleTone ? 0.36 : 0.14));
    } catch (e) {
      /* Sem suporte a Web Audio */
    }
  }

  function refreshVoices() {
    if (!('speechSynthesis' in window)) return;
    const list = window.speechSynthesis.getVoices() || [];
    availableVoices = list.filter(v => (v.lang || '').toLowerCase().startsWith('pt'));
    if (!availableVoices.length) availableVoices = list;
  }

  if ('speechSynthesis' in window) {
    refreshVoices();
    window.speechSynthesis.onvoiceschanged = refreshVoices;
  }

  function playRecordedAudio(dataUrl, fallbackText) {
    if (!dataUrl) { speakText(fallbackText); return; }
    try {
      if (activeAudioEl) { activeAudioEl.pause(); activeAudioEl = null; }
      if ('speechSynthesis' in window) window.speechSynthesis.cancel();
      const audio = new Audio(dataUrl);
      activeAudioEl = audio;
      audio.play().catch(() => speakText(fallbackText));
    } catch (e) { speakText(fallbackText); }
  }

  function speakText(text) {
    const clean = (text || '').trim();
    if (!clean) return;
    playSoftChime(false);
    if (!('speechSynthesis' in window)) {
      showToast('Mensagem: "' + clean + '"');
      return;
    }
    try {
      if (activeAudioEl) { activeAudioEl.pause(); activeAudioEl = null; }
      window.speechSynthesis.cancel();
      const utter = new SpeechSynthesisUtterance(clean);
      const prof = getProfile();
      utter.lang = 'pt-BR';
      utter.rate = Number(prof.voiceRate) || 0.92;
      utter.pitch = 1.0;
      if (prof.voiceURI && availableVoices.length) {
        const found = availableVoices.find(v => v.voiceURI === prof.voiceURI);
        if (found) utter.voice = found;
      } else if (availableVoices.length) {
        const ptBr = availableVoices.find(v => (v.lang || '').toLowerCase() === 'pt-br') || availableVoices[0];
        if (ptBr) utter.voice = ptBr;
      }
      window.speechSynthesis.speak(utter);
    } catch (e) { showToast('Mensagem: ' + clean); }
  }

  /* Referências de interface */
  const elProfileName = document.getElementById('activeProfileName');
  const elBtnDirect = document.getElementById('btnModeDirect');
  const elBtnPhrase = document.getElementById('btnModePhrase');
  const elSpeechStrip = document.getElementById('speechStrip');
  const elBtnSpeak = document.getElementById('btnSpeakPhrase');
  const elBtnUndo = document.getElementById('btnUndoWord');
  const elBtnClear = document.getElementById('btnClearPhrase');
  const elCategoryNav = document.getElementById('categoryNav');
  const elBoardContainer = document.getElementById('boardContainer');
  const elBoardTitle = document.getElementById('boardTitle');
  const elBoardHint = document.getElementById('boardHint');
  const elBtnBackHome = document.getElementById('btnBackHome');
  const elOfflineStatus = document.getElementById('offlineStatusText');
  const elSectionComunicar = document.getElementById('sectionComunicar');
  const elSectionAgenda = document.getElementById('sectionAgenda');
  const elSectionTimer = document.getElementById('sectionTimer');
  const elBtnChildLock = document.getElementById('btnChildLock');
  const elLockLabel = document.getElementById('lockLabel');
  const elBtnOpenSettings = document.getElementById('btnOpenSettings');

  function applyThemeAndGrid() {
    const prof = getProfile();
    document.documentElement.setAttribute('data-theme', prof.theme === 'sky' ? '' : prof.theme);
    document.documentElement.setAttribute('data-reduce-motion', prof.reduceMotion ? 'true' : 'false');
    document.documentElement.style.setProperty('--grid-cols', String(prof.gridCols || 3));
  }

  function getVisibleCategories() {
    const prof = getProfile();
    return prof.scopeMode === 'prototype' ? CATEGORIES.filter(c => c.prototype) : CATEGORIES;
  }

  function renderTopControls() {
    const prof = getProfile();
    elProfileName.textContent = prof.name;
    elBtnDirect.classList.toggle('active', prof.speechMode === 'direct');
    elBtnPhrase.classList.toggle('active', prof.speechMode === 'phrase');
    elOfflineStatus.textContent = navigator.onLine ? 'Comunicação Aumentativa e Alternativa' : 'Modo Offline Ativo';

    document.getElementById('tabComunicar').classList.toggle('active', activeMainTab === 'comunicar');
    document.getElementById('tabAgenda').classList.toggle('active', activeMainTab === 'agenda');
    document.getElementById('tabTimer').classList.toggle('active', activeMainTab === 'timer');

    elSectionComunicar.style.display = activeMainTab === 'comunicar' ? 'flex' : 'none';
    elSectionAgenda.style.display = activeMainTab === 'agenda' ? 'flex' : 'none';
    elSectionTimer.style.display = activeMainTab === 'timer' ? 'block' : 'none';

    elBtnChildLock.classList.toggle('locked', Boolean(state.childLock));
    elLockLabel.textContent = state.childLock ? 'Travado' : 'Foco';
    elBtnOpenSettings.style.opacity = state.childLock ? '0.45' : '1';
  }

  function renderSpeechBar() {
    const prof = getProfile();
    elSpeechStrip.innerHTML = '';

    if (prof.speechMode === 'direct') {
      if (lastDirectSpoken) {
        const banner = document.createElement('div');
        banner.className = 'direct-spoken-banner';
        banner.innerHTML = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/></svg><span></span>';
        banner.querySelector('span').textContent = '“' + lastDirectSpoken + '”';
        elSpeechStrip.appendChild(banner);
      } else {
        const ph = document.createElement('div');
        ph.className = 'speech-placeholder';
        ph.textContent = 'Selecione um cartão para reproduzir a mensagem falada.';
        elSpeechStrip.appendChild(ph);
      }
      elBtnSpeak.disabled = !lastDirectSpoken;
      elBtnUndo.disabled = true;
      elBtnClear.disabled = !lastDirectSpoken;
    } else {
      if (!phraseTokens.length) {
        const ph = document.createElement('div');
        ph.className = 'speech-placeholder';
        ph.textContent = 'Combine os cartões desejados e pressione FALAR.';
        elSpeechStrip.appendChild(ph);
      } else {
        phraseTokens.forEach(tok => {
          const chip = document.createElement('span');
          chip.className = 'phrase-token';
          if (tok.photo) {
            const img = document.createElement('img');
            img.src = tok.photo;
            img.alt = tok.label;
            chip.appendChild(img);
          } else {
            const em = document.createElement('span');
            em.className = 'phrase-token-emoji';
            em.textContent = tok.emoji || '💬';
            chip.appendChild(em);
          }
          const txt = document.createElement('span');
          txt.textContent = tok.word || tok.label;
          chip.appendChild(txt);
          elSpeechStrip.appendChild(chip);
        });
      }
      elBtnSpeak.disabled = phraseTokens.length === 0;
      elBtnUndo.disabled = phraseTokens.length === 0;
      elBtnClear.disabled = phraseTokens.length === 0;
    }
  }

  function renderCategoryNav() {
    const cats = getVisibleCategories();
    elCategoryNav.innerHTML = '';

    const homeChip = document.createElement('button');
    homeChip.type = 'button';
    homeChip.className = 'nav-chip' + (currentView === 'home' ? ' active' : '');
    homeChip.innerHTML = '<span class="chip-emoji">🏠</span><span>INÍCIO</span>';
    homeChip.addEventListener('click', () => { currentView = 'home'; renderAll(); });
    elCategoryNav.appendChild(homeChip);

    const allChip = document.createElement('button');
    allChip.type = 'button';
    allChip.className = 'nav-chip' + (currentView === 'categories' ? ' active' : '');
    allChip.innerHTML = '<span class="chip-emoji">📂</span><span>CATEGORIAS</span>';
    allChip.addEventListener('click', () => { currentView = 'categories'; renderAll(); });
    elCategoryNav.appendChild(allChip);

    cats.forEach(cat => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'nav-chip' + (currentView === cat.id ? ' active' : '');
      const em = document.createElement('span');
      em.className = 'chip-emoji';
      em.textContent = cat.emoji;
      const lbl = document.createElement('span');
      lbl.textContent = cat.name;
      btn.appendChild(em);
      btn.appendChild(lbl);
      btn.addEventListener('click', () => { currentView = cat.id; renderAll(); });
      elCategoryNav.appendChild(btn);
    });
  }

  function handleCardTap(card, cardEl) {
    const prof = getProfile();
    cardEl.classList.add('speaking');
    setTimeout(() => cardEl.classList.remove('speaking'), 280);

    if (prof.speechMode === 'direct') {
      lastDirectSpoken = card.speech || card.label;
      if (card.audioData) playRecordedAudio(card.audioData, lastDirectSpoken);
      else speakText(lastDirectSpoken);
      renderSpeechBar();
    } else {
      phraseTokens.push(card);
      if (card.audioData) playRecordedAudio(card.audioData, card.word || card.label);
      else speakText(card.word || card.label);
      renderSpeechBar();
    }
  }

  function createCardElement(card) {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'aac-card tone-' + (card.tone || 'core');
    btn.setAttribute('aria-label', card.label);

    if (card.audioData) {
      const badge = document.createElement('span');
      badge.className = 'voice-badge';
      badge.textContent = 'VOZ';
      btn.appendChild(badge);
    }

    const visual = document.createElement('div');
    visual.className = 'card-visual' + (card.photo ? ' has-photo' : '');
    if (card.photo) {
      const img = document.createElement('img');
      img.src = card.photo;
      img.alt = card.label;
      visual.appendChild(img);
    } else {
      const em = document.createElement('span');
      em.className = 'card-emoji';
      em.setAttribute('aria-hidden', 'true');
      em.textContent = card.emoji || '💬';
      visual.appendChild(em);
    }

    const label = document.createElement('span');
    label.className = 'card-label';
    label.textContent = card.label;

    btn.appendChild(visual);
    btn.appendChild(label);
    btn.addEventListener('click', () => handleCardTap(card, btn));
    return btn;
  }

  function renderBoard() {
    const prof = getProfile();
    elBoardContainer.innerHTML = '';

    if (currentView === 'home') {
      elBtnBackHome.style.display = 'none';
      elBoardTitle.textContent = 'COMUNICAÇÃO IMEDIATA';
      elBoardHint.textContent = prof.speechMode === 'direct'
        ? 'Atalhos essenciais de acesso direto'
        : 'Selecione os cartões para compor a frase';

      const homeCards = prof.cards.filter(c => c.cat === 'home' && !c.hidden);
      const limit = Number(prof.homeLimit) || 6;
      const grid = document.createElement('div');
      grid.className = 'aac-grid';
      homeCards.slice(0, limit).forEach(c => grid.appendChild(createCardElement(c)));
      elBoardContainer.appendChild(grid);

      const moreBtn = document.createElement('button');
      moreBtn.type = 'button';
      moreBtn.className = 'more-messages-btn';
      moreBtn.innerHTML = '<span>MAIS MENSAGENS</span><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6"><polyline points="9 18 15 12 9 6"/></svg>';
      moreBtn.addEventListener('click', () => { currentView = 'categories'; renderAll(); });
      elBoardContainer.appendChild(moreBtn);
      return;
    }

    if (currentView === 'categories') {
      elBtnBackHome.style.display = 'inline-flex';
      elBoardTitle.textContent = 'CATEGORIAS TEMÁTICAS';
      elBoardHint.textContent = prof.scopeMode === 'prototype'
        ? 'Modo Protótipo Inicial (2 categorias prioritárias)'
        : 'Todas as 11 categorias pedagógicas disponíveis';

      const dir = document.createElement('div');
      dir.className = 'categories-grid';
      getVisibleCategories().forEach(cat => {
        const count = prof.cards.filter(c => c.cat === cat.id && !c.hidden).length;
        const folder = document.createElement('button');
        folder.type = 'button';
        folder.className = 'cat-folder-card';
        folder.innerHTML = '<div class="cat-folder-icon"></div><div class="cat-folder-info"><h3></h3><p></p></div>';
        folder.querySelector('.cat-folder-icon').textContent = cat.emoji;
        folder.querySelector('h3').textContent = cat.name;
        folder.querySelector('p').textContent = cat.desc + ' (' + count + ' cartões)';
        folder.addEventListener('click', () => { currentView = cat.id; renderAll(); });
        dir.appendChild(folder);
      });
      elBoardContainer.appendChild(dir);
      return;
    }

    const catObj = CATEGORIES.find(c => c.id === currentView);
    elBtnBackHome.style.display = 'inline-flex';
    elBoardTitle.textContent = catObj ? (catObj.emoji + ' ' + catObj.name) : 'CATEGORIA';
    elBoardHint.textContent = catObj ? catObj.desc : '';

    const grid = document.createElement('div');
    grid.className = 'aac-grid';
    prof.cards.filter(c => c.cat === currentView && !c.hidden).forEach(c => grid.appendChild(createCardElement(c)));
    elBoardContainer.appendChild(grid);
  }

  /* Agenda Visual Diária e Semanal */
  function renderAgenda() {
    const prof = getProfile();
    if (!prof.routine) prof.routine = buildDefaultRoutine();
    const items = prof.routine[activeRoutineDay] || [];
    const total = items.length;
    const doneCount = items.filter(i => i.done).length;
    const pct = total ? Math.round((doneCount / total) * 100) : 0;
    const pending = items.filter(i => !i.done);

    elSectionAgenda.innerHTML = '';

    const dayBar = document.createElement('div');
    dayBar.className = 'day-pills';
    WEEKDAYS.forEach(d => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'day-pill' + (activeRoutineDay === d.id ? ' active' : '');
      btn.textContent = d.label;
      btn.addEventListener('click', () => { activeRoutineDay = d.id; renderAgenda(); });
      dayBar.appendChild(btn);
    });
    elSectionAgenda.appendChild(dayBar);

    const summary = document.createElement('div');
    summary.className = 'routine-summary';
    summary.innerHTML =
      '<div class="progress-wrap">' +
        '<div style="display:flex;justify-content:space-between;font-size:0.86rem;font-weight:800;">' +
          '<span>ROTINA DE ' + prof.name + ' • ' + (WEEKDAYS.find(w => w.id === activeRoutineDay) || WEEKDAYS[0]).label + '</span>' +
          '<span>' + doneCount + ' DE ' + total + ' CONCLUÍDAS</span>' +
        '</div>' +
        '<div class="progress-bar-bg"><div class="progress-bar-fill" style="width:' + pct + '%;"></div></div>' +
      '</div>' +
      '<button type="button" class="btn-outline-sm" id="btnResetDayRoutine">Reiniciar Dia</button>';
    summary.querySelector('#btnResetDayRoutine').addEventListener('click', () => {
      items.forEach(i => { i.done = false; });
      saveState();
      renderAgenda();
      showToast('Rotina do dia reiniciada.');
    });
    elSectionAgenda.appendChild(summary);

    if (pending.length > 0) {
      const ftWrap = document.createElement('div');
      ftWrap.className = 'first-then-banner';

      const nowItem = pending[0];
      const nowCard = document.createElement('div');
      nowCard.className = 'ft-card';
      nowCard.innerHTML = '<div class="routine-icon-box"></div><div><div class="ft-tag">AGORA (' + nowItem.time + ')</div><div class="ft-title"></div></div>';
      nowCard.querySelector('.routine-icon-box').textContent = nowItem.emoji || '📌';
      nowCard.querySelector('.ft-title').textContent = nowItem.title;
      nowCard.addEventListener('click', () => speakText('Agora: ' + nowItem.title + '. ' + (nowItem.speech || '')));
      ftWrap.appendChild(nowCard);

      if (pending[1]) {
        const nextItem = pending[1];
        const nextCard = document.createElement('div');
        nextCard.className = 'ft-card next';
        nextCard.innerHTML = '<div class="routine-icon-box"></div><div><div class="ft-tag">DEPOIS (' + nextItem.time + ')</div><div class="ft-title"></div></div>';
        nextCard.querySelector('.routine-icon-box').textContent = nextItem.emoji || '➡️';
        nextCard.querySelector('.ft-title').textContent = nextItem.title;
        nextCard.addEventListener('click', () => speakText('Depois: ' + nextItem.title + '.'));
        ftWrap.appendChild(nextCard);
      }
      elSectionAgenda.appendChild(ftWrap);
    }

    const list = document.createElement('div');
    list.className = 'routine-list';
    items.forEach(item => {
      const row = document.createElement('div');
      row.className = 'routine-item' + (item.done ? ' done' : '');

      const timeEl = document.createElement('div');
      timeEl.className = 'routine-time';
      timeEl.textContent = item.time;

      const iconEl = document.createElement('div');
      iconEl.className = 'routine-icon-box';
      iconEl.textContent = item.emoji || '📌';
      iconEl.addEventListener('click', () => speakText(item.speech || item.title));

      const infoEl = document.createElement('div');
      infoEl.className = 'routine-info';
      infoEl.innerHTML = '<h4></h4><p></p>';
      infoEl.querySelector('h4').textContent = item.title;
      infoEl.querySelector('p').textContent = item.speech || 'Selecione para ouvir';
      infoEl.addEventListener('click', () => speakText(item.speech || item.title));

      const btnDone = document.createElement('button');
      btnDone.type = 'button';
      btnDone.className = 'btn-check-done';
      btnDone.textContent = item.done ? 'FEITO ✓' : 'CONCLUIR';
      btnDone.addEventListener('click', () => {
        item.done = !item.done;
        saveState();
        renderAgenda();
        if (item.done) {
          playSoftChime(true);
          speakText('Atividade concluída: ' + item.title + '.');
        }
      });

      row.appendChild(timeEl);
      row.appendChild(iconEl);
      row.appendChild(infoEl);
      row.appendChild(btnDone);
      list.appendChild(row);
    });
    elSectionAgenda.appendChild(list);
  }

  /* Temporizador Pedagógico */
  const RING_CIRCUMFERENCE = 2 * Math.PI * 102;
  const elTimerDigits = document.getElementById('timerDigits');
  const elTimerLabel = document.getElementById('timerLabelDisplay');
  const elTimerRing = document.getElementById('timerRingProgress');
  const elBtnTimerToggle = document.getElementById('btnTimerToggle');
  const elTimerActivityChips = document.getElementById('timerActivityChips');

  function formatMMSS(sec) {
    const s = Math.max(0, sec);
    const m = Math.floor(s / 60);
    const r = s % 60;
    return String(m).padStart(2, '0') + ':' + String(r).padStart(2, '0');
  }

  function renderTimerUI() {
    elTimerDigits.textContent = formatMMSS(timerRemainingSec);
    elTimerLabel.textContent = timerActivity;
    const ratio = timerTotalSec > 0 ? (timerRemainingSec / timerTotalSec) : 0;
    elTimerRing.style.strokeDashoffset = String(RING_CIRCUMFERENCE * (1 - ratio));
    elBtnTimerToggle.textContent = timerRunning ? 'PAUSAR TEMPO' : (timerRemainingSec < timerTotalSec && timerRemainingSec > 0 ? 'CONTINUAR' : 'INICIAR TEMPO');

    elTimerActivityChips.innerHTML = '';
    TIMER_ACTIVITIES.forEach(act => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'preset-btn' + (timerActivity === act ? ' active' : '');
      b.textContent = act;
      b.addEventListener('click', () => {
        timerActivity = act;
        renderTimerUI();
        speakText('Tempo para: ' + act);
      });
      elTimerActivityChips.appendChild(b);
    });
  }

  function stopTimerInterval() {
    if (timerInterval) { clearInterval(timerInterval); timerInterval = null; }
    timerRunning = false;
  }

  document.getElementById('timerPresets').addEventListener('click', (e) => {
    const btn = e.target.closest('.preset-btn');
    if (!btn) return;
    const mins = Number(btn.getAttribute('data-min')) || 5;
    stopTimerInterval();
    timerTotalSec = mins * 60;
    timerRemainingSec = timerTotalSec;
    document.querySelectorAll('#timerPresets .preset-btn').forEach(x => x.classList.toggle('active', x === btn));
    renderTimerUI();
  });

  elBtnTimerToggle.addEventListener('click', () => {
    if (timerRunning) { stopTimerInterval(); renderTimerUI(); return; }
    if (timerRemainingSec <= 0) timerRemainingSec = timerTotalSec;
    timerRunning = true;
    renderTimerUI();
    speakText('Iniciando o tempo de ' + Math.ceil(timerRemainingSec / 60) + ' minutos.');
    timerInterval = setInterval(() => {
      timerRemainingSec -= 1;
      if (timerRemainingSec <= 0) {
        timerRemainingSec = 0;
        stopTimerInterval();
        renderTimerUI();
        playSoftChime(true);
        speakText('O tempo de ' + timerActivity + ' acabou!');
        showToast('Tempo concluído: ' + timerActivity);
        return;
      }
      renderTimerUI();
    }, 1000);
  });

  document.getElementById('btnTimerReset').addEventListener('click', () => {
    stopTimerInterval();
    timerRemainingSec = timerTotalSec;
    renderTimerUI();
  });

  document.getElementById('btnTimerSpeak').addEventListener('click', () => {
    const m = Math.floor(timerRemainingSec / 60);
    const s = timerRemainingSec % 60;
    const msg = m > 0
      ? 'Faltam ' + m + ' minutos e ' + s + ' segundos para ' + timerActivity + '.'
      : 'Faltam ' + s + ' segundos para ' + timerActivity + '.';
    speakText(msg);
  });

  function renderAll() {
    applyThemeAndGrid();
    renderTopControls();
    renderSpeechBar();
    renderCategoryNav();
    renderBoard();
    renderAgenda();
    renderTimerUI();
  }

  /* Gestão Pedagógica e Personalização */
  const elModal = document.getElementById('settingsModal');
  const elModalBody = document.getElementById('settingsModalBody');

  function openSettings() {
    if (state.childLock) {
      showToast('Modo Foco ativo. Desbloqueie o botão Travado para acessar a Gestão Pedagógica.');
      return;
    }
    refreshVoices();
    elModal.classList.add('open');
    renderSettingsTab();
  }

  function closeSettings() {
    if (isRecordingAudio && mediaRecorder) {
      try { mediaRecorder.stop(); } catch (e) { /* ignore */ }
    }
    elModal.classList.remove('open');
    pendingPhotoDataUrl = '';
    pendingAudioDataUrl = '';
  }

  function startOrStopVoiceRecording(btnEl, statusEl) {
    if (isRecordingAudio && mediaRecorder) { mediaRecorder.stop(); return; }
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia || typeof MediaRecorder === 'undefined') {
      showToast('Gravação indisponível neste navegador. A voz em português será utilizada.');
      return;
    }
    navigator.mediaDevices.getUserMedia({ audio: true }).then(stream => {
      recordedChunks = [];
      mediaRecorder = new MediaRecorder(stream);
      isRecordingAudio = true;
      btnEl.classList.add('recording');
      btnEl.textContent = 'Parar Gravação';
      statusEl.textContent = 'Gravando áudio... pronuncie a frase desejada.';

      mediaRecorder.ondataavailable = (ev) => {
        if (ev.data && ev.data.size > 0) recordedChunks.push(ev.data);
      };
      mediaRecorder.onstop = () => {
        isRecordingAudio = false;
        stream.getTracks().forEach(t => t.stop());
        btnEl.classList.remove('recording');
        btnEl.textContent = 'Gravar Voz';
        const blob = new Blob(recordedChunks, { type: mediaRecorder.mimeType || 'audio/webm' });
        const reader = new FileReader();
        reader.onload = () => {
          pendingAudioDataUrl = String(reader.result);
          statusEl.textContent = 'Áudio gravado pronto para salvar no cartão.';
        };
        reader.readAsDataURL(blob);
      };
      mediaRecorder.start();
    }).catch(() => showToast('Permissão de microfone negada ou indisponível.'));
  }

  function renderSettingsTab() {
    document.querySelectorAll('.modal-tab').forEach(t => {
      t.classList.toggle('active', t.getAttribute('data-tab') === activeSettingsTab);
    });

    const prof = getProfile();
    elModalBody.innerHTML = '';

    if (activeSettingsTab === 'profile') {
      const sec1 = document.createElement('div');
      sec1.className = 'settings-section';
      sec1.innerHTML = '<h3>1. Perfil do Estudante</h3>';

      const row = document.createElement('div');
      row.className = 'field-grid';

      const selWrap = document.createElement('div');
      selWrap.className = 'field-row';
      selWrap.innerHTML = '<label class="field-label" for="selProfile">Estudante ativo</label>';
      const sel = document.createElement('select');
      sel.id = 'selProfile';
      sel.className = 'select-ctrl';
      Object.values(state.profiles).forEach(p => {
        const opt = document.createElement('option');
        opt.value = p.id;
        opt.textContent = p.name;
        opt.selected = p.id === state.activeProfileId;
        sel.appendChild(opt);
      });
      sel.addEventListener('change', () => {
        state.activeProfileId = sel.value;
        phraseTokens = [];
        lastDirectSpoken = '';
        currentView = 'home';
        saveState();
        renderAll();
        renderSettingsTab();
        showToast('Perfil alterado para ' + getProfile().name);
      });
      selWrap.appendChild(sel);

      const addWrap = document.createElement('div');
      addWrap.className = 'field-row';
      addWrap.innerHTML = '<label class="field-label" for="inpNewProfile">Cadastrar novo estudante</label>';
      const addInline = document.createElement('div');
      addInline.style.display = 'flex';
      addInline.style.gap = '6px';
      const inpNew = document.createElement('input');
      inpNew.id = 'inpNewProfile';
      inpNew.className = 'input-ctrl';
      inpNew.placeholder = 'Ex.: LUCAS';
      const btnAddProf = document.createElement('button');
      btnAddProf.type = 'button';
      btnAddProf.className = 'btn-primary-sm';
      btnAddProf.textContent = 'Criar';
      btnAddProf.addEventListener('click', () => {
        const name = inpNew.value.trim().toUpperCase();
        if (!name) return showToast('Informe o nome do estudante.');
        const id = 'prof_' + Date.now();
        state.profiles[id] = createProfileObj(id, name);
        state.activeProfileId = id;
        saveState();
        renderAll();
        renderSettingsTab();
        showToast('Perfil ' + name + ' cadastrado.');
      });
      addInline.appendChild(inpNew);
      addInline.appendChild(btnAddProf);
      addWrap.appendChild(addInline);

      row.appendChild(selWrap);
      row.appendChild(addWrap);
      sec1.appendChild(row);
      elModalBody.appendChild(sec1);

      const sec2 = document.createElement('div');
      sec2.className = 'settings-section';
      sec2.innerHTML = '<h3>2. Paleta Clara e Organização da Grade</h3>' +
        '<div class="field-grid">' +
          '<div class="field-row"><label class="field-label" for="selTheme">Paleta de cores</label>' +
            '<select id="selTheme" class="select-ctrl"><option value="sky">Brisa Azul e Menta (Padrão)</option><option value="lavender">Lavanda e Céu Suave</option><option value="contrast">Alto Contraste Azul Safira</option></select></div>' +
          '<div class="field-row"><label class="field-label" for="selGridCols">Colunas na prancha</label>' +
            '<select id="selGridCols" class="select-ctrl"><option value="2">2 colunas (Botões ampliados)</option><option value="3">3 colunas (Padrão tablet)</option><option value="4">4 colunas (Vocabulário expandido)</option></select></div>' +
          '<div class="field-row"><label class="field-label" for="selHomeLimit">Atalhos na tela inicial</label>' +
            '<select id="selHomeLimit" class="select-ctrl"><option value="6">6 cartões essenciais</option><option value="9">9 cartões essenciais</option><option value="12">12 cartões essenciais</option><option value="15">15 cartões (Completo)</option></select></div>' +
          '<div class="field-row"><label class="field-label" for="selScope">Escopo de categorias</label>' +
            '<select id="selScope" class="select-ctrl"><option value="all">Todas as 11 categorias</option><option value="prototype">Protótipo Inicial (Alimentação e Brinquedos)</option></select></div>' +
        '</div>' +
        '<div class="toggle-row"><div><span>Reduzir transições visuais</span><small>Remove animações para maior conforto sensorial</small></div><input type="checkbox" id="chkReduceMotion" style="width:20px;height:20px;accent-color:var(--accent);"></div>';

      elModalBody.appendChild(sec2);
      const selTheme = sec2.querySelector('#selTheme');
      const selCols = sec2.querySelector('#selGridCols');
      const selLimit = sec2.querySelector('#selHomeLimit');
      const selScope = sec2.querySelector('#selScope');
      const chkMotion = sec2.querySelector('#chkReduceMotion');

      selTheme.value = prof.theme || 'sky';
      selCols.value = String(prof.gridCols || 3);
      selLimit.value = String(prof.homeLimit || 6);
      selScope.value = prof.scopeMode || 'all';
      chkMotion.checked = Boolean(prof.reduceMotion);

      selTheme.addEventListener('change', () => { prof.theme = selTheme.value; saveState(); renderAll(); });
      selCols.addEventListener('change', () => { prof.gridCols = Number(selCols.value); saveState(); renderAll(); });
      selLimit.addEventListener('change', () => { prof.homeLimit = Number(selLimit.value); saveState(); renderAll(); });
      selScope.addEventListener('change', () => { prof.scopeMode = selScope.value; currentView = 'home'; saveState(); renderAll(); });
      chkMotion.addEventListener('change', () => { prof.reduceMotion = chkMotion.checked; saveState(); renderAll(); });
      return;
    }

    if (activeSettingsTab === 'cards') {
      const secAdd = document.createElement('div');
      secAdd.className = 'settings-section';
      secAdd.innerHTML =
        '<h3>Novo Cartão com Foto Real, Emoji e Gravação de Voz</h3>' +
        '<div class="field-grid">' +
          '<div class="field-row"><label class="field-label" for="inpCardLabel">Palavra exibida (CAIXA ALTA)</label><input id="inpCardLabel" class="input-ctrl" placeholder="Ex.: PÁTIO"></div>' +
          '<div class="field-row"><label class="field-label" for="inpCardSpeech">Frase falada completa</label><input id="inpCardSpeech" class="input-ctrl" placeholder="Ex.: Quero ir ao pátio."></div>' +
          '<div class="field-row"><label class="field-label" for="selCardCat">Categoria</label><select id="selCardCat" class="select-ctrl"></select></div>' +
          '<div class="field-row"><label class="field-label" for="inpCardEmoji">Emoji do cartão (opcional)</label><input id="inpCardEmoji" class="input-ctrl" value="⭐" maxlength="4"></div>' +
        '</div>' +
        '<div style="display:flex;align-items:center;gap:14px;flex-wrap:wrap;">' +
          '<div class="photo-preview-box" id="photoPreviewBox">Sem foto</div>' +
          '<div class="field-row" style="flex:1;min-width:190px;">' +
            '<label class="field-label" for="inpCardPhoto">Fotografia real (escola, família ou objeto)</label>' +
            '<input id="inpCardPhoto" type="file" accept="image/*" class="input-ctrl">' +
          '</div>' +
        '</div>' +
        '<div class="btn-row">' +
          '<button type="button" id="btnRecVoice" class="rec-pill">Gravar Voz</button>' +
          '<button type="button" id="btnPlayRec" class="btn-outline-sm">Ouvir Gravação</button>' +
          '<span id="recStatus" style="font-size:0.8rem;color:var(--text-secondary);font-weight:600;">Opcional: grave a voz da família ou da professora</span>' +
        '</div>' +
        '<div class="btn-row"><button type="button" id="btnAddCardSubmit" class="btn-primary-sm">Salvar Cartão</button></div>';

      const selCat = secAdd.querySelector('#selCardCat');
      const optHome = document.createElement('option');
      optHome.value = 'home';
      optHome.textContent = 'TELA INICIAL (COMUNICAÇÃO IMEDIATA)';
      selCat.appendChild(optHome);
      CATEGORIES.forEach(c => {
        const o = document.createElement('option');
        o.value = c.id;
        o.textContent = c.emoji + ' ' + c.name;
        selCat.appendChild(o);
      });

      const inpPhoto = secAdd.querySelector('#inpCardPhoto');
      const previewBox = secAdd.querySelector('#photoPreviewBox');
      inpPhoto.addEventListener('change', () => {
        const file = inpPhoto.files && inpPhoto.files[0];
        if (!file) return;
        compressImageFile(file, (dataUrl) => {
          pendingPhotoDataUrl = dataUrl;
          previewBox.innerHTML = '<img src="' + dataUrl + '" alt="Prévia">';
        });
      });

      const btnRec = secAdd.querySelector('#btnRecVoice');
      const recStatus = secAdd.querySelector('#recStatus');
      btnRec.addEventListener('click', () => startOrStopVoiceRecording(btnRec, recStatus));
      secAdd.querySelector('#btnPlayRec').addEventListener('click', () => {
        if (!pendingAudioDataUrl) return showToast('Nenhuma gravação realizada.');
        playRecordedAudio(pendingAudioDataUrl, '');
      });

      secAdd.querySelector('#btnAddCardSubmit').addEventListener('click', () => {
        const label = secAdd.querySelector('#inpCardLabel').value.trim().toUpperCase();
        const speech = secAdd.querySelector('#inpCardSpeech').value.trim() || label;
        const emoji = secAdd.querySelector('#inpCardEmoji').value.trim() || '⭐';
        const catId = selCat.value;
        const catMeta = CATEGORIES.find(c => c.id === catId);
        if (!label) return showToast('Informe a palavra do cartão.');

        prof.cards.unshift({
          id: 'custom_' + Date.now(),
          cat: catId,
          label: label,
          speech: speech,
          word: label,
          emoji: emoji,
          tone: catMeta ? catMeta.tone : 'core',
          photo: pendingPhotoDataUrl || '',
          audioData: pendingAudioDataUrl || ''
        });
        pendingPhotoDataUrl = '';
        pendingAudioDataUrl = '';
        saveState();
        renderAll();
        renderSettingsTab();
        showToast('Cartão "' + label + '" salvo para ' + prof.name + '.');
      });

      elModalBody.appendChild(secAdd);

      const secList = document.createElement('div');
      secList.className = 'settings-section';
      secList.innerHTML = '<h3>Cartões cadastrados em ' + prof.name + ' (' + prof.cards.length + ')</h3>';
      const listWrap = document.createElement('div');
      listWrap.className = 'card-manage-list';
      prof.cards.forEach(card => {
        const item = document.createElement('div');
        item.className = 'manage-item';
        const left = document.createElement('div');
        left.innerHTML = '<strong></strong><small></small>';
        left.querySelector('strong').textContent = (card.emoji ? card.emoji + ' ' : '') + card.label + (card.audioData ? ' • VOZ' : '');
        left.querySelector('small').textContent = card.speech;

        const right = document.createElement('div');
        right.style.display = 'flex';
        right.style.gap = '4px';

        const btnToggle = document.createElement('button');
        btnToggle.type = 'button';
        btnToggle.className = 'btn-outline-sm';
        btnToggle.style.padding = '5px 8px';
        btnToggle.style.fontSize = '0.74rem';
        btnToggle.textContent = card.hidden ? 'Mostrar' : 'Ocultar';
        btnToggle.addEventListener('click', () => {
          card.hidden = !card.hidden;
          saveState();
          renderAll();
          renderSettingsTab();
        });
        right.appendChild(btnToggle);

        if (card.id.startsWith('custom_')) {
          const btnDel = document.createElement('button');
          btnDel.type = 'button';
          btnDel.className = 'btn-danger-sm';
          btnDel.style.padding = '5px 8px';
          btnDel.style.fontSize = '0.74rem';
          btnDel.textContent = 'Excluir';
          btnDel.addEventListener('click', () => {
            prof.cards = prof.cards.filter(x => x.id !== card.id);
            saveState();
            renderAll();
            renderSettingsTab();
          });
          right.appendChild(btnDel);
        }

        item.appendChild(left);
        item.appendChild(right);
        listWrap.appendChild(item);
      });
      secList.appendChild(listWrap);
      elModalBody.appendChild(secList);
      return;
    }

    if (activeSettingsTab === 'routine') {
      const secR = document.createElement('div');
      secR.className = 'settings-section';
      secR.innerHTML =
        '<h3>Adicionar Atividade na Agenda (' + (WEEKDAYS.find(w => w.id === activeRoutineDay) || WEEKDAYS[0]).label + ')</h3>' +
        '<div class="field-grid">' +
          '<div class="field-row"><label class="field-label" for="selRDay">Dia da semana</label><select id="selRDay" class="select-ctrl"></select></div>' +
          '<div class="field-row"><label class="field-label" for="inpRTime">Horário</label><input id="inpRTime" type="time" class="input-ctrl" value="14:00"></div>' +
          '<div class="field-row"><label class="field-label" for="inpRTitle">Atividade (CAIXA ALTA)</label><input id="inpRTitle" class="input-ctrl" placeholder="Ex.: TERAPIA / PARQUE"></div>' +
          '<div class="field-row"><label class="field-label" for="inpREmoji">Emoji</label><input id="inpREmoji" class="input-ctrl" value="📌" maxlength="4"></div>' +
        '</div>' +
        '<div class="btn-row"><button type="button" id="btnAddRoutineItem" class="btn-primary-sm">Adicionar à Agenda</button></div>';

      const selDay = secR.querySelector('#selRDay');
      WEEKDAYS.forEach(d => {
        const o = document.createElement('option');
        o.value = d.id;
        o.textContent = d.label;
        o.selected = d.id === activeRoutineDay;
        selDay.appendChild(o);
      });
      selDay.addEventListener('change', () => {
        activeRoutineDay = selDay.value;
        renderAgenda();
        renderSettingsTab();
      });

      secR.querySelector('#btnAddRoutineItem').addEventListener('click', () => {
        const title = secR.querySelector('#inpRTitle').value.trim().toUpperCase();
        const time = secR.querySelector('#inpRTime').value || '14:00';
        const emoji = secR.querySelector('#inpREmoji').value.trim() || '📌';
        if (!title) return showToast('Informe o nome da atividade.');
        if (!prof.routine[activeRoutineDay]) prof.routine[activeRoutineDay] = [];
        prof.routine[activeRoutineDay].push({
          id: 'rt_' + Date.now(),
          time,
          title,
          speech: 'Hora de ' + title.toLowerCase() + '.',
          emoji,
          done: false
        });
        prof.routine[activeRoutineDay].sort((a, b) => a.time.localeCompare(b.time));
        saveState();
        renderAgenda();
        renderSettingsTab();
        showToast('Atividade adicionada na agenda.');
      });

      elModalBody.appendChild(secR);

      const secRList = document.createElement('div');
      secRList.className = 'settings-section';
      const items = prof.routine[activeRoutineDay] || [];
      secRList.innerHTML = '<h3>Atividades cadastradas (' + items.length + ')</h3>';
      const rWrap = document.createElement('div');
      rWrap.className = 'card-manage-list';
      items.forEach(it => {
        const box = document.createElement('div');
        box.className = 'manage-item';
        box.innerHTML = '<div><strong></strong><small></small></div>';
        box.querySelector('strong').textContent = (it.emoji || '📌') + ' ' + it.time + ' • ' + it.title;
        box.querySelector('small').textContent = it.done ? 'Concluída' : 'Pendente';
        const del = document.createElement('button');
        del.type = 'button';
        del.className = 'btn-danger-sm';
        del.style.padding = '4px 8px';
        del.textContent = 'Remover';
        del.addEventListener('click', () => {
          prof.routine[activeRoutineDay] = items.filter(x => x.id !== it.id);
          saveState();
          renderAgenda();
          renderSettingsTab();
        });
        box.appendChild(del);
        rWrap.appendChild(box);
      });
      secRList.appendChild(rWrap);
      elModalBody.appendChild(secRList);
      return;
    }

    if (activeSettingsTab === 'voice') {
      const secVoice = document.createElement('div');
      secVoice.className = 'settings-section';
      secVoice.innerHTML =
        '<h3>Síntese de Voz em Português</h3>' +
        '<div class="field-grid">' +
          '<div class="field-row"><label class="field-label" for="selVoice">Voz instalada no dispositivo</label><select id="selVoice" class="select-ctrl"></select></div>' +
          '<div class="field-row"><label class="field-label" for="rngRate">Velocidade da fala: <span id="lblRate"></span></label><input id="rngRate" type="range" min="0.7" max="1.2" step="0.05"></div>' +
        '</div>' +
        '<div class="toggle-row"><div><span>Sinal sonoro suave ao selecionar</span><small>Retorno auditivo breve para confirmação do toque</small></div><input type="checkbox" id="chkSoftSound" style="width:20px;height:20px;accent-color:var(--accent);"></div>' +
        '<div class="btn-row"><button type="button" id="btnTestVoice" class="btn-primary-sm">Testar Voz</button></div>';

      const selVoice = secVoice.querySelector('#selVoice');
      const optAuto = document.createElement('option');
      optAuto.value = '';
      optAuto.textContent = 'Automática (Português do Brasil)';
      selVoice.appendChild(optAuto);

      availableVoices.forEach(v => {
        const o = document.createElement('option');
        o.value = v.voiceURI;
        o.textContent = v.name + ' (' + v.lang + ')' + (v.localService ? ' • Offline' : '');
        if (prof.voiceURI === v.voiceURI) o.selected = true;
        selVoice.appendChild(o);
      });

      const rngRate = secVoice.querySelector('#rngRate');
      const lblRate = secVoice.querySelector('#lblRate');
      const chkSound = secVoice.querySelector('#chkSoftSound');

      rngRate.value = String(prof.voiceRate || 0.92);
      lblRate.textContent = Number(rngRate.value).toFixed(2) + 'x';
      chkSound.checked = Boolean(prof.softSound);

      selVoice.addEventListener('change', () => { prof.voiceURI = selVoice.value; saveState(); });
      rngRate.addEventListener('input', () => {
        prof.voiceRate = Number(rngRate.value);
        lblRate.textContent = prof.voiceRate.toFixed(2) + 'x';
        saveState();
      });
      chkSound.addEventListener('change', () => { prof.softSound = chkSound.checked; saveState(); });
      secVoice.querySelector('#btnTestVoice').addEventListener('click', () => speakText('Olá! Eu quero água, por favor.'));
      elModalBody.appendChild(secVoice);

      const secCheck = document.createElement('div');
      secCheck.className = 'settings-section';
      const localPt = availableVoices.filter(v => v.localService && (v.lang || '').toLowerCase().startsWith('pt')).length;
      secCheck.innerHTML =
        '<h3>Diagnóstico de Voz Offline</h3>' +
        '<div class="info-step">Vozes em português detectadas: <strong>' + availableVoices.length + '</strong> (locais/offline: <strong>' + localPt + '</strong>).<br>No Android, acesse <em>Configurações → Acessibilidade → Conversão de texto em voz</em> e baixe o pacote <strong>Português (Brasil)</strong> para funcionamento sem internet.</div>';
      elModalBody.appendChild(secCheck);
      return;
    }

    if (activeSettingsTab === 'deploy') {
      const secBackup = document.createElement('div');
      secBackup.className = 'settings-section';
      secBackup.innerHTML =
        '<h3>Backup e Transferência de Perfis</h3>' +
        '<p style="margin:0;font-size:0.84rem;color:var(--text-secondary);">Exporte perfis, agenda visual, fotos reais e vozes gravadas em JSON para restaurar em outros dispositivos.</p>' +
        '<div class="btn-row">' +
          '<button type="button" id="btnExportJson" class="btn-primary-sm">Exportar Backup (.json)</button>' +
          '<label class="btn-outline-sm" style="display:inline-flex;align-items:center;cursor:pointer;">Importar Backup (.json)<input type="file" id="inpImportJson" accept=".json" style="display:none;"></label>' +
          '<button type="button" id="btnResetDefaults" class="btn-danger-sm">Restaurar Padrão</button>' +
        '</div>';

      secBackup.querySelector('#btnExportJson').addEventListener('click', () => {
        const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'comunica_caa_backup.json';
        a.click();
        setTimeout(() => URL.revokeObjectURL(url), 1000);
        showToast('Backup exportado.');
      });

      secBackup.querySelector('#inpImportJson').addEventListener('change', (ev) => {
        const file = ev.target.files && ev.target.files[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = () => {
          try {
            const imported = JSON.parse(String(reader.result));
            if (!imported || !imported.profiles || !imported.activeProfileId) return showToast('Arquivo inválido.');
            state = imported;
            saveState();
            renderAll();
            renderSettingsTab();
            showToast('Backup restaurado.');
          } catch (e) { showToast('Erro ao ler arquivo JSON.'); }
        };
        reader.readAsText(file);
      });

      secBackup.querySelector('#btnResetDefaults').addEventListener('click', () => {
        state = createDefaultState();
        phraseTokens = [];
        lastDirectSpoken = '';
        currentView = 'home';
        saveState();
        renderAll();
        renderSettingsTab();
        showToast('Configuração padrão restaurada.');
      });

      elModalBody.appendChild(secBackup);

      const secDeploy = document.createElement('div');
      secDeploy.className = 'settings-section';
      secDeploy.innerHTML =
        '<h3>Publicação no GitHub Pages e Empacotamento APK</h3>' +
        '<div class="info-step"><strong>1. GitHub Pages:</strong> Envie os arquivos <code>index.html</code>, <code>styles.css</code> e <code>app.js</code> para a raiz da branch <code>main</code> e ative <em>Settings → Pages → Branch: main</em>.</div>' +
        '<div class="info-step"><strong>2. APK Android Offline:</strong> Copie a pasta com <code>index.html</code>, <code>styles.css</code> e <code>app.js</code> para o diretório <code>www/</code> no <strong>Capacitor</strong> (<code>npx cap add android</code>) ou para <code>assets/www/</code> em um projeto <strong>WebView</strong> no Android Studio.</div>';
      elModalBody.appendChild(secDeploy);
    }
  }

  function compressImageFile(file, callback) {
    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        const maxDim = 260;
        let w = img.width, h = img.height;
        if (w > h && w > maxDim) { h = Math.round(h * maxDim / w); w = maxDim; }
        else if (h >= w && h > maxDim) { w = Math.round(w * maxDim / h); h = maxDim; }
        const canvas = document.createElement('canvas');
        canvas.width = w; canvas.height = h;
        canvas.getContext('2d').drawImage(img, 0, 0, w, h);
        callback(canvas.toDataURL('image/jpeg', 0.78));
      };
      img.src = String(reader.result);
    };
    reader.readAsDataURL(file);
  }

  let toastTimer = null;
  const elToast = document.getElementById('toastEl');
  function showToast(msg) {
    elToast.textContent = msg;
    elToast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => elToast.classList.remove('show'), 2600);
  }

  /* Eventos principais */
  document.getElementById('tabComunicar').addEventListener('click', () => { activeMainTab = 'comunicar'; renderTopControls(); });
  document.getElementById('tabAgenda').addEventListener('click', () => { activeMainTab = 'agenda'; renderTopControls(); renderAgenda(); });
  document.getElementById('tabTimer').addEventListener('click', () => { activeMainTab = 'timer'; renderTopControls(); renderTimerUI(); });

  document.getElementById('btnSwitchProfile').addEventListener('click', () => {
    if (state.childLock) return showToast('Modo Foco ativo. Desbloqueie o botão Travado para trocar de perfil.');
    const ids = Object.keys(state.profiles);
    state.activeProfileId = ids[(ids.indexOf(state.activeProfileId) + 1) % ids.length];
    phraseTokens = [];
    lastDirectSpoken = '';
    currentView = 'home';
    saveState();
    renderAll();
    showToast('Perfil ativo: ' + getProfile().name);
  });

  elBtnChildLock.addEventListener('click', () => {
    state.childLock = !state.childLock;
    saveState();
    renderTopControls();
    showToast(state.childLock ? 'Modo Foco ativado.' : 'Modo Foco desativado.');
  });

  elBtnDirect.addEventListener('click', () => { getProfile().speechMode = 'direct'; saveState(); renderAll(); });
  elBtnPhrase.addEventListener('click', () => { getProfile().speechMode = 'phrase'; saveState(); renderAll(); });

  elBtnSpeak.addEventListener('click', () => {
    const prof = getProfile();
    if (prof.speechMode === 'direct') {
      if (lastDirectSpoken) speakText(lastDirectSpoken);
    } else if (phraseTokens.length) {
      speakText(phraseTokens.map(t => t.word || t.label).join(' '));
    }
  });

  elBtnUndo.addEventListener('click', () => {
    if (!phraseTokens.length) return;
    phraseTokens.pop();
    renderSpeechBar();
  });

  elBtnClear.addEventListener('click', () => {
    phraseTokens = [];
    lastDirectSpoken = '';
    if ('speechSynthesis' in window) window.speechSynthesis.cancel();
    if (activeAudioEl) { activeAudioEl.pause(); activeAudioEl = null; }
    renderSpeechBar();
  });

  elBtnBackHome.addEventListener('click', () => { currentView = 'home'; renderAll(); });
  elBtnOpenSettings.addEventListener('click', openSettings);
  document.getElementById('btnCloseSettings').addEventListener('click', closeSettings);
  elModal.addEventListener('click', (e) => { if (e.target === elModal) closeSettings(); });

  document.querySelectorAll('.modal-tab').forEach(tab => {
    tab.addEventListener('click', () => {
      activeSettingsTab = tab.getAttribute('data-tab');
      renderSettingsTab();
    });
  });

  window.addEventListener('online', renderTopControls);
  window.addEventListener('offline', renderTopControls);

  renderAll();

  if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost')) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('./sw.js').catch(() => {});
    });
  }
})();
