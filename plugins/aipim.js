// @nome: AIPIM
// @versao: 5.0.2
// @icone: 👾
// @categoria: Diversão
// @descricao: Mascote pixel art vivo com inteligência artificial
// @build: 20261206094519
// @modulos: 40

(function () {
  'use strict';

  // ============================================================
  // MÓDULO 01: CATÁLOGO DE PETS E SPRITES PIXEL ART (DATA-DRIVEN)
  // Para adicionar um novo pet, basta inserir 1 objeto em ESPECIES.
  // ============================================================
  const ESPECIES = [
    {
      id: 'cat',
      label: '🐱 Gato',
      nome: 'gato',
      eyeBaseY: 6,
      topY: 1,
      alpha: 1,
      palette: null,
      sprite: [
        '..1..........1..', '.121........121.', '.12211111111221.', '.12222222222221.',
        '1222222222222221', '1222222222222221', '1222222222222221', '1222222222222221',
        '1222222332222221', '.12222222222221.', '..112222222211..', '...1222222221...',
        '...1221111221...', '....11....11....'
      ]
    },
    {
      id: 'bot',
      label: '🤖 Robô',
      nome: 'robô',
      eyeBaseY: 6,
      topY: 2,
      alpha: 1,
      isBot: true,
      palette: null,
      sprite: [
        '.......11.......', '......1331......', '.......11.......', '..111111111111..',
        '.12222222222221.', '.12444444444421.', '.12444444444421.', '.12444444444421.',
        '.12222222222221.', '..111111111111..', '...1222222221...', '..112223322211..',
        '...1222222221...', '....111..111....'
      ]
    },
    {
      id: 'slime',
      label: '💧 Slime',
      nome: 'slime',
      eyeBaseY: 7,
      topY: 0,
      alpha: 1,
      palette: null,
      sprite: [
        '................', '......1111......', '....11222211....', '...1223322221...',
        '..122322222221..', '.12222222222221.', '.12222222222221.', '1222222222222221',
        '1222222222222221', '1222222222222221', '1222222222222221', '.12222222222221.',
        '..111111111111..', '................'
      ]
    },
    {
      id: 'dog',
      label: '🐶 Cachorro',
      nome: 'cachorro',
      eyeBaseY: 6,
      topY: 1,
      alpha: 1,
      palette: null,
      sprite: [
        '................', '.11..........11.', '1122211111122211', '.12222222222221.',
        '1222222222222221', '1222222222222221', '1222222222222221', '1222222222222221',
        '1222222332222221', '.12222222222221.', '..112222222211..', '...1222222221...',
        '...1221111221...', '....11....11....'
      ]
    },
    {
      id: 'rabbit',
      label: '🐰 Coelho',
      nome: 'coelho',
      eyeBaseY: 7,
      topY: 1,
      alpha: 1,
      palette: null,
      sprite: [
        '...11......11...', '..1221....1221..', '..1221....1221..', '.112221111222111',
        '.12222222222221.', '1222222222222221', '1222222222222221', '1222222222222221',
        '1222222332222221', '.12222222222221.', '..112222222211..', '...1222222221...',
        '...1221111221...', '....11....11....'
      ]
    },
    {
      id: 'fox',
      label: '🦊 Raposa',
      nome: 'raposa',
      eyeBaseY: 6,
      topY: 1,
      alpha: 1,
      palette: null,
      sprite: [
        '.11..........11.', '1211........1121', '.12211111111221.', '.12222222222221.',
        '1222222222222221', '1222222222222221', '1222222222222221', '1222222222222221',
        '1222222332222221', '.12222222222221.', '..112222222211..', '...1222222221...',
        '...1221111221...', '....11....11....'
      ]
    },
    {
      id: 'penguin',
      label: '🐧 Pinguim',
      nome: 'pinguim',
      eyeBaseY: 5,
      topY: 1,
      alpha: 1,
      palette: { '1': '#0f172a', '2': '#18181b', '3': '#f8fafc', '4': '#f97316' },
      sprite: [
        '..............', '....111111....', '...12222221...', '..1222222221..',
        '..1222222221..', '..1233333321..', '..1233333321..', '..1233333321..',
        '..1233333321..', '..1233333321..', '..1233333321..', '...12333321...',
        '....44..44....', '..............'
      ]
    },
    {
      id: 'ghost',
      label: '👻 Fantasma',
      nome: 'fantasma',
      eyeBaseY: 6,
      topY: 1,
      alpha: 0.78,
      palette: null,
      sprite: [
        '................', '.....111111.....', '...1122222211...', '..122222222221..',
        '.12222222222221.', '.12222222222221.', '1222222222222221', '1222222222222221',
        '1222222222222221', '1222222222222221', '1222222222222221', '1212212121221211',
        '1221221212121212', '2121212121212121'
      ]
    }
  ];

  function getEspecie(id) {
    return ESPECIES.find((e) => e.id === id) || ESPECIES[3];
  }

  // ============================================================
  // MÓDULO 02: CATÁLOGO DE CORES DO AVATAR
  // Para adicionar novas cores, basta inserir itens em PALETA.
  // ============================================================
  const PALETA = [
    { id: 'accent',  bg: 'var(--accent)', title: 'Tema do SEI' },
    { id: '#ff6b6b', bg: '#ff6b6b',       title: 'Coral' },
    { id: '#4ecdc4', bg: '#4ecdc4',       title: 'Turquesa' },
    { id: '#ffe66d', bg: '#ffe66d',       title: 'Amarelo' },
    { id: '#a78bfa', bg: '#a78bfa',       title: 'Lavanda' },
    { id: '#fb923c', bg: '#fb923c',       title: 'Laranja' },
    { id: '#34d399', bg: '#34d399',       title: 'Esmeralda' },
    { id: '#f472b6', bg: '#f472b6',       title: 'Rosa' },
    { id: '#94a3b8', bg: '#94a3b8',       title: 'Cinza' },
    { id: '#18181b', bg: '#18181b',       title: 'Preto' },
    { id: '#8b5a2b', bg: '#8b5a2b',       title: 'Marrom' },
    { id: '#f8fafc', bg: '#f8fafc',       title: 'Branco' },
    { id: '#dc2626', bg: '#dc2626',       title: 'Vermelho' },
    { id: '#1e40af', bg: '#1e40af',       title: 'Azul' },
    { id: '#d97706', bg: '#d97706',       title: 'Caramelo' },
    { id: '#0d9488', bg: '#0d9488',       title: 'Petróleo' },
    { id: '#7c3aed', bg: '#7c3aed',       title: 'Violeta' },
    { id: '#ec4899', bg: '#ec4899',       title: 'Magenta' }
  ];

  // ============================================================
  // MÓDULO 03: CATÁLOGO DE COMIDAS (COMPRAR E DAR NA HORA)
  // Sem inventário pesado: escolheu, descontou moedas e serviu!
  // ============================================================
  const PRECO_REMEDIO = 8;

  const COMIDAS = [
    {
      id: 'fruta',
      emoji: '🍎',
      label: 'Fruta Fresca',
      price: 0,
      hunger: 22, energy: 4, happiness: 2, hygiene: 0, social: 2, mental: 0,
      moodlet: null,
      clearMoodlets: [],
      blockSleepMin: 0,
      affinity: 1,
      sfx: 'eat',
      desc: 'Lanche básico grátis (+22 🍖)'
    },
    {
      id: 'sanduiche',
      emoji: '🥪',
      label: 'Sanduíche',
      price: 4,
      hunger: 35, energy: 8, happiness: 5, hygiene: -1, social: 3, mental: 0,
      moodlet: 'satisfeito',
      clearMoodlets: [],
      blockSleepMin: 0,
      affinity: 2,
      sfx: 'eat',
      desc: 'Mata a fome rápido (+35 🍖, +8 ⚡)'
    },
    {
      id: 'cupcake',
      emoji: '🧁',
      label: 'Cupcake',
      price: 6,
      hunger: 16, energy: 6, happiness: 24, hygiene: -2, social: 5, mental: 0,
      moodlet: 'brincalhao',
      clearMoodlets: [],
      blockSleepMin: 0,
      affinity: 2,
      sfx: 'eat',
      desc: 'Doce festivo (+24 🎾, Brincalhão)'
    },
    {
      id: 'pizza',
      emoji: '🍕',
      label: 'Pizza Quentinha',
      price: 8,
      hunger: 48, energy: 6, happiness: 14, hygiene: -3, social: 6, mental: 0,
      moodlet: 'satisfeito',
      clearMoodlets: [],
      blockSleepMin: 0,
      affinity: 3,
      sfx: 'eat',
      desc: 'Reforço clássico (+48 🍖, +14 🎾)'
    },
    {
      id: 'cha',
      emoji: '🍵',
      label: 'Chá Calmante',
      price: 8,
      hunger: 8, energy: 14, happiness: 10, hygiene: 4, social: 12, mental: 6,
      moodlet: 'sereno',
      clearMoodlets: ['irritado', 'tonto', 'frustrado'],
      blockSleepMin: 0,
      affinity: 3,
      sfx: 'drink',
      desc: 'Acalma na hora (remove Irritado/Tonto)'
    },
    {
      id: 'cafe',
      emoji: '☕',
      label: 'Café Espresso',
      price: 10,
      hunger: 5, energy: 38, happiness: 6, hygiene: 0, social: 4, mental: 16,
      moodlet: 'focado',
      clearMoodlets: ['lombeira'],
      blockSleepMin: 12,
      affinity: 2,
      sfx: 'drink',
      desc: 'Turbinada mental (+38 ⚡, +16 🧠, Focado)'
    },
    {
      id: 'mix',
      emoji: '🥗',
      label: 'Mix Vitaminado',
      price: 12,
      hunger: 30, energy: 14, happiness: 8, hygiene: 12, social: 4, mental: 8,
      moodlet: 'revigorado',
      clearMoodlets: ['lombeira', 'enjoado'],
      blockSleepMin: 0,
      affinity: 3,
      healBoost: true,
      sfx: 'eat',
      desc: 'Saúde em dia (+30 🍖, +12 🧼, protege)'
    },
    {
      id: 'sorvete',
      emoji: '🍨',
      label: 'Sorvete Especial',
      price: 12,
      hunger: 16, energy: 6, happiness: 30, hygiene: -2, social: 10, mental: 0,
      moodlet: 'euforico_doce',
      clearMoodlets: ['frustrado'],
      blockSleepMin: 0,
      affinity: 3,
      sfx: 'eat',
      desc: 'Explosão de alegria (+30 🎾, +10 👥)'
    },
    {
      id: 'banquete',
      emoji: '🍣',
      label: 'Banquete Real',
      price: 20,
      hunger: 72, energy: 18, happiness: 24, hygiene: 4, social: 16, mental: 10,
      moodlet: 'nas_nuvens',
      clearMoodlets: ['irritado', 'frustrado', 'saudade'],
      blockSleepMin: 0,
      affinity: 5,
      sfx: 'eat',
      desc: 'Luxo total (+72 🍖, +24 🎾, Nas Nuvens)'
    }
  ];

  function getComida(id) {
    return COMIDAS.find((c) => c.id === id) || COMIDAS[0];
  }

  // ============================================================
  // MÓDULO 04: CATÁLOGO DE ACESSÓRIOS (18 ITENS DATA-DRIVEN)
  // Cada item define preço ou conquista + sua própria função draw().
  // ============================================================
  const ACESSORIOS = [
    // --- 4 Livres ---
    { id: 'none', label: '🚫 Nenhum', price: 0, req: null, draw: null },
    {
      id: 'glasses', label: '🕶️ Óculos', price: 0, req: null,
      draw: (px, topY, eyeY) => {
        for (let x = 3; x <= 12; x++) px(x, eyeY, '#09090b');
        px(4, eyeY + 1, '#09090b'); px(5, eyeY + 1, '#09090b');
        px(10, eyeY + 1, '#09090b'); px(11, eyeY + 1, '#09090b');
      }
    },
    {
      id: 'scarf', label: '🧣 Cachecol', price: 0, req: null,
      draw: (px, topY, eyeY, offsetY, squash) => {
        const ny = 10 + offsetY - squash;
        for (let x = 4; x <= 11; x++) px(x, ny, '#ef4444');
        px(4, ny + 1, '#b91c1c'); px(5, ny + 1, '#b91c1c');
      }
    },
    {
      id: 'bow', label: '🎀 Laço', price: 0, req: null,
      draw: (px, topY) => {
        px(11, topY, '#f472b6'); px(12, topY, '#f472b6');
        px(13, topY, '#f472b6'); px(12, topY - 1, '#f472b6');
      }
    },

    // --- 4 por Conquista ---
    {
      id: 'hat', label: '🎩 Cartola', price: 0,
      req: { type: 'wins', val: 3, dica: 'Vença 3 jogos' },
      draw: (px, topY) => {
        for (let x = 4; x <= 11; x++) px(x, topY + 1, '#27272a');
        for (let x = 6; x <= 9; x++) { px(x, topY, '#ef4444'); px(x, Math.max(0, topY - 1), '#27272a'); }
      }
    },
    {
      id: 'crown', label: '👑 Coroa', price: 0,
      req: { type: 'daysOrWins', days: 7, wins: 5, dica: '7 dias de uso ou 5 vitórias' },
      draw: (px, topY) => {
        px(5, topY, '#facc15'); px(8, topY, '#facc15'); px(11, topY, '#facc15');
        for (let x = 5; x <= 11; x++) px(x, topY + 1, '#facc15');
      }
    },
    {
      id: 'headset', label: '🎧 Fone', price: 0,
      req: { type: 'games', val: 3, dica: 'Vença 3 jogos diferentes' },
      draw: (px, topY, eyeY) => {
        for (let x = 3; x <= 12; x++) px(x, topY, '#38bdf8');
        px(2, eyeY, '#0284c7'); px(2, eyeY + 1, '#0284c7');
        px(13, eyeY, '#0284c7'); px(13, eyeY + 1, '#0284c7');
      }
    },
    {
      id: 'halo', label: '😇 Auréola', price: 0,
      req: { type: 'streak', val: 5, dica: 'Alcance combo/streak 5' },
      draw: (px, topY) => {
        for (let x = 5; x <= 10; x++) px(x, Math.max(0, topY - 1), '#fde047');
      }
    },

    // --- 10 Compráveis na Loja ---
    {
      id: 'cap', label: '🧢 Boné', price: 20, req: null,
      draw: (px, topY) => {
        for (let x = 4; x <= 11; x++) px(x, topY, '#2563eb');
        for (let x = 5; x <= 10; x++) px(x, Math.max(0, topY - 1), '#3b82f6');
        for (let x = 9; x <= 13; x++) px(x, topY + 1, '#1d4ed8');
      }
    },
    {
      id: 'flower', label: '🌸 Florzinha', price: 20, req: null,
      draw: (px, topY) => {
        px(11, topY, '#f472b6'); px(13, topY, '#f472b6');
        px(12, Math.max(0, topY - 1), '#f472b6'); px(12, topY + 1, '#f472b6');
        px(12, topY, '#fde047');
      }
    },
    {
      id: 'nerdglasses', label: '👓 Óculos Nerd', price: 25, req: null,
      draw: (px, topY, eyeY) => {
        for (let x = 3; x <= 6; x++) { px(x, eyeY - 1, '#1e293b'); px(x, eyeY + 2, '#1e293b'); }
        for (let x = 9; x <= 12; x++) { px(x, eyeY - 1, '#1e293b'); px(x, eyeY + 2, '#1e293b'); }
        px(3, eyeY, '#1e293b'); px(3, eyeY + 1, '#1e293b');
        px(6, eyeY, '#1e293b'); px(6, eyeY + 1, '#1e293b');
        px(9, eyeY, '#1e293b'); px(9, eyeY + 1, '#1e293b');
        px(12, eyeY, '#1e293b'); px(12, eyeY + 1, '#1e293b');
        px(7, eyeY, '#f8fafc'); px(8, eyeY, '#f8fafc');
      }
    },
    {
      id: 'bandana', label: '🥷 Bandana', price: 28, req: null,
      draw: (px, topY, eyeY) => {
        const by = Math.max(1, eyeY - 2);
        for (let x = 2; x <= 13; x++) px(x, by, '#dc2626');
        px(14, by, '#b91c1c'); px(14, by + 1, '#ef4444');
        px(7, by, '#cbd5e1'); px(8, by, '#cbd5e1');
      }
    },
    {
      id: 'eyepatch', label: '🏴‍☠️ Tapa-olho', price: 30, req: null,
      draw: (px, topY, eyeY) => {
        for (let x = 2; x <= 13; x++) px(x, eyeY - 1, '#18181b');
        px(4, eyeY, '#09090b'); px(5, eyeY, '#09090b');
        px(4, eyeY + 1, '#09090b'); px(5, eyeY + 1, '#09090b');
      }
    },
    {
      id: 'cowboy', label: '🤠 Chapéu Cowboy', price: 35, req: null,
      draw: (px, topY) => {
        for (let x = 2; x <= 13; x++) px(x, topY + 1, '#92400e');
        for (let x = 5; x <= 10; x++) px(x, topY, '#b45309');
        px(6, Math.max(0, topY - 1), '#92400e'); px(9, Math.max(0, topY - 1), '#92400e');
        for (let x = 5; x <= 10; x++) px(x, topY + 1, '#78350f');
      }
    },
    {
      id: 'horns', label: '😈 Chifrinhos', price: 40, req: null,
      draw: (px, topY) => {
        px(4, topY + 1, '#dc2626'); px(3, topY, '#ef4444'); px(3, Math.max(0, topY - 1), '#f87171');
        px(11, topY + 1, '#dc2626'); px(12, topY, '#ef4444'); px(12, Math.max(0, topY - 1), '#f87171');
      }
    },
    {
      id: 'wizard', label: '🧙 Chapéu Mago', price: 45, req: null,
      draw: (px, topY) => {
        for (let x = 3; x <= 12; x++) px(x, topY + 1, '#4c1d95');
        for (let x = 5; x <= 10; x++) px(x, topY, '#6d28d9');
        for (let x = 6; x <= 9; x++) px(x, Math.max(0, topY - 1), '#7c3aed');
        px(8, topY, '#facc15');
      }
    },
    {
      id: 'wings', label: '🦋 Asinhas', price: 55, req: null,
      draw: (px, topY, eyeY, offsetY, squash) => {
        const wy = 7 + offsetY - squash;
        px(0, wy - 1, '#38bdf8'); px(1, wy - 1, '#7dd3fc'); px(0, wy, '#38bdf8'); px(1, wy + 1, '#bae6fd');
        px(15, wy - 1, '#38bdf8'); px(14, wy - 1, '#7dd3fc'); px(15, wy, '#38bdf8'); px(14, wy + 1, '#bae6fd');
      }
    },
    {
      id: 'cape', label: '🦸 Capa de Herói', price: 70, req: null,
      draw: (px, topY, eyeY, offsetY, squash) => {
        const cy = 10 + offsetY - squash;
        for (let x = 3; x <= 12; x++) px(x, cy, '#dc2626');
        px(2, cy + 1, '#b91c1c'); px(3, cy + 1, '#dc2626'); px(12, cy + 1, '#dc2626'); px(13, cy + 1, '#b91c1c');
        px(2, cy + 2, '#991b1b'); px(13, cy + 2, '#991b1b');
        px(7, cy, '#facc15'); px(8, cy, '#facc15');
      }
    }
  ];

  function getAcessorio(id) {
    return ACESSORIOS.find((a) => a.id === id) || ACESSORIOS[0];
  }

  // ============================================================
  // MÓDULO 05: CATÁLOGO DE AURAS VISUAIS ANIMADAS (DATA-DRIVEN)
  // Renderizadas atrás/ao redor do sprite no canvas 64x64.
  // ============================================================
  const AURAS = [
    {
      id: 'none',
      label: '🚫 Sem Aura',
      price: 0,
      desc: 'Visual limpo sem efeito ao redor.',
      render: null
    },
    {
      id: 'stars',
      label: '✨ Aura Estrelada',
      price: 35,
      desc: 'Estrelinhas douradas orbitando o pet.',
      render: (c, f) => {
        c.fillStyle = '#facc15';
        const pts = [[6, 10], [54, 14], [10, 50], [52, 48]];
        pts.forEach(([x, y], i) => {
          const dy = Math.sin(f * 0.35 + i * 1.6) * 3;
          const sz = ((f + i) % 6 < 3) ? 3 : 2;
          c.fillRect(Math.round(x), Math.round(y + dy), sz, sz);
        });
      }
    },
    {
      id: 'hearts',
      label: '💕 Aura Corações',
      price: 35,
      desc: 'Corações flutuantes cheios de carinho.',
      render: (c, f) => {
        c.fillStyle = '#fb7185';
        c.font = '10px sans-serif';
        const y1 = 52 - ((f * 2) % 44);
        const y2 = 52 - (((f * 2) + 22) % 44);
        c.globalAlpha = 0.78;
        c.fillText('♥', 3, y1);
        c.fillText('♥', 52, y2);
        c.globalAlpha = 1;
      }
    },
    {
      id: 'bubbles',
      label: '🫧 Bolhas Mágicas',
      price: 40,
      desc: 'Bolhinhas luminosas subindo sem parar.',
      render: (c, f) => {
        c.strokeStyle = '#38bdf8';
        c.lineWidth = 1.2;
        for (let i = 0; i < 3; i++) {
          const bx = i === 0 ? 8 : (i === 1 ? 55 : 32 + Math.sin(f * 0.25) * 18);
          const by = 58 - ((f * 2 + i * 19) % 52);
          c.beginPath();
          c.arc(bx, by, 2.5 + (i % 2), 0, Math.PI * 2);
          c.stroke();
        }
      }
    },
    {
      id: 'cyber',
      label: '⚡ Aura Cyber',
      price: 55,
      desc: 'Anel neon pulsante em estilo futurista.',
      render: (c, f) => {
        const pulse = 0.35 + 0.3 * Math.sin(f * 0.45);
        c.strokeStyle = (f % 8 < 4) ? '#22d3ee' : '#a855f7';
        c.lineWidth = 2;
        c.globalAlpha = pulse;
        c.beginPath();
        c.arc(32, 34, 26 + Math.sin(f * 0.3) * 2, 0, Math.PI * 2);
        c.stroke();
        c.globalAlpha = 1;
      }
    },
    {
      id: 'rainbow',
      label: '🌈 Aura Arco-Íris',
      price: 80,
      desc: 'Halo cromático completo mudando de cor.',
      render: (c, f) => {
        const cols = ['#ef4444', '#f59e0b', '#22c55e', '#38bdf8', '#a855f7', '#ec4899'];
        c.strokeStyle = cols[Math.floor(f / 2) % cols.length];
        c.lineWidth = 2.5;
        c.globalAlpha = 0.55;
        c.beginPath();
        c.arc(32, 34, 27, 0, Math.PI * 2);
        c.stroke();
        c.globalAlpha = 1;
      }
    }
  ];

  function getAura(id) {
    return AURAS.find((a) => a.id === id) || AURAS[0];
  }

  // ============================================================
  // MÓDULO 06: CATÁLOGO DE UPGRADES (OPÇÃO C: PERMANENTE + MANUTENÇÃO 7d)
  // Compra 1 vez (nunca some); após 7 dias desgasta e pede reparo (~25%).
  // ============================================================
  const UPGRADE_DURACAO_MS = 7 * 86400000;

  const UPGRADES = [
    // --- Objetos & Brinquedos ---
    {
      id: 'ball',
      cat: 'objeto',
      icon: '🧶',
      label: 'Bola Pro',
      price: 45,
      repairCost: 11,
      desc: 'Brincar dá +50% diversão e gasta 30% menos energia.'
    },
    {
      id: 'cube',
      cat: 'objeto',
      icon: '🧩',
      label: 'Cubo Mágico',
      price: 55,
      repairCost: 14,
      desc: 'Brincar também estimula +12 Mente a cada sessão.'
    },
    {
      id: 'bath',
      cat: 'objeto',
      icon: '🛁',
      label: 'Banheira de Espuma',
      price: 65,
      repairCost: 16,
      desc: 'Banho nunca tira diversão (+12 🎾) e gera Moodlet Fresquinho.'
    },
    {
      id: 'shelf',
      cat: 'objeto',
      icon: '📚',
      label: 'Estante de Estudo',
      price: 75,
      repairCost: 19,
      desc: 'Salvar notas no SEI dá +50% Mente e Moodlet Inspirado.'
    },
    {
      id: 'bed',
      cat: 'objeto',
      icon: '🛏️',
      label: 'Cama Macia',
      price: 85,
      repairCost: 21,
      desc: 'Dormir recupera energia 1.45× mais rápido.'
    },
    {
      id: 'guitar',
      cat: 'objeto',
      icon: '🎸',
      label: 'Mini Violão',
      price: 110,
      repairCost: 27,
      desc: 'Libera ação 🎸 Tocar Música (+Social, +Diversão e som ♪).'
    },

    // --- Amuletos & Benefícios ---
    {
      id: 'clover',
      cat: 'amuleto',
      icon: '🍀',
      label: 'Trevo da Sorte',
      price: 60,
      repairCost: 15,
      desc: '+1 🪙 extra em toda vitória de jogo e 2× chance de evento raro.'
    },
    {
      id: 'gourmet',
      cat: 'amuleto',
      icon: '🍽️',
      label: 'Cartão Gourmet',
      price: 60,
      repairCost: 15,
      desc: '25% de desconto em todas as comidas pagas.'
    },
    {
      id: 'zen_spa',
      cat: 'amuleto',
      icon: '🕯️',
      label: 'Difusor Zen',
      price: 70,
      repairCost: 17,
      desc: 'Higiene e Social decaem 35% mais devagar.'
    },
    {
      id: 'shield',
      cat: 'amuleto',
      icon: '🛡️',
      label: 'Amuleto Saúde',
      price: 75,
      repairCost: 19,
      desc: 'Protege contra doenças e anula penalidade dobrada de sujeira.'
    }
  ];

  function getUpgrade(id) {
    return UPGRADES.find((u) => u.id === id) || null;
  }

  // ============================================================
  // MÓDULO 07: ARQUÉTIPOS, CURVAS BASE, VÍNCULO E FALAS OFFLINE
  // ============================================================
  const PERSONALIDADES = [
    { id: 'sabio',       label: '🦉 Sábio',          desc: 'sábio, calmo e reflexivo',        aspDefault: 'erudito' },
    { id: 'brincalhao',  label: '🎈 Brincalhão',     desc: 'brincalhão, leve e engraçado',    aspDefault: 'arcade' },
    { id: 'rabugento',   label: '😾 Rabugento fofo', desc: 'rabugento por fora, fofo no fundo', aspDefault: 'bonvivant' },
    { id: 'zen',         label: '🧘 Zen',            desc: 'zen, sereno e filosófico',        aspDefault: 'bonvivant' },
    { id: 'hiper',       label: '⚡ Hiperativo',     desc: 'hiperativo, acelerado e eufórico', aspDefault: 'arcade' },
    { id: 'nerd',        label: '🤓 Nerd',           desc: 'nerd, curioso e analítico',       aspDefault: 'erudito' },
    { id: 'aventureiro', label: '🐺 Aventureiro',    desc: 'aventureiro, destemido e épico',  aspDefault: 'arcade' },
    { id: 'timido',      label: '🌸 Tímido',         desc: 'tímido, gentil e carinhoso',      aspDefault: 'alma' }
  ];

  // Curvas base de decaimento por arquétipo (multiplicadas por Traços e Upgrades)
  const DECAY_MODS = {
    sabio:       { hunger: 0.9, energy: 0.9, happiness: 0.9, hygiene: 0.9, social: 0.8, mental: 1.3 },
    brincalhao:  { hunger: 1.1, energy: 1.1, happiness: 1.3, hygiene: 1.1, social: 1.2, mental: 0.9 },
    rabugento:   { hunger: 1.1, energy: 1.0, happiness: 1.0, hygiene: 0.9, social: 0.6, mental: 1.0 },
    zen:         { hunger: 0.7, energy: 0.7, happiness: 0.7, hygiene: 0.7, social: 0.7, mental: 1.2 },
    hiper:       { hunger: 1.2, energy: 1.25, happiness: 1.45, hygiene: 1.2, social: 1.2, mental: 1.0 },
    nerd:        { hunger: 1.0, energy: 1.0, happiness: 0.9, hygiene: 1.0, social: 1.3, mental: 0.7 },
    aventureiro: { hunger: 1.2, energy: 1.0, happiness: 1.0, hygiene: 0.7, social: 0.9, mental: 1.0 },
    timido:      { hunger: 0.9, energy: 1.0, happiness: 1.0, hygiene: 0.9, social: 1.15, mental: 1.0 }
  };

  function getArquetipo(id) {
    return PERSONALIDADES.find((p) => p.id === id) || PERSONALIDADES[1];
  }

  const SAUDACOES_VINCULO = {
    estranho: [
      'Olá... ainda estou me acostumando por aqui.',
      'Oi! Vamos nos conhecer aos poucos?',
      'Tudo bem? Toque em ☰ para cuidar de mim.'
    ],
    conhecido: [
      'Ei! Bom te ver de volta nas notas!',
      'Opa! O que vamos aprontar hoje?',
      'Voltou! Estava de olho na tela esperando.'
    ],
    companheiro: [
      'Parceiro(a) de volta! Bora estudar ou jogar!',
      'Que bom que chegou! Já estava com saudade.',
      'Pronto para mais um dia produtivo juntos!'
    ],
    melhor_amigo: [
      'Meu humano favorito chegou! 💛',
      'Senti muito sua falta! Hoje vai ser incrível juntos!',
      'Dupla imbatível reunida de novo! ✨'
    ]
  };

  function saudacaoPorVinculo() {
    const rel = nivelRelacionamento();
    const lista = SAUDACOES_VINCULO[rel.id] || SAUDACOES_VINCULO.estranho;
    return lista[Math.floor(Math.random() * lista.length)];
  }

  const FALAS = {
    carinho: {
      sabio: ['O afeto nutre a mente também.', 'Gratidão. O estudo aguarda.', 'Serenidade recebida.'],
      brincalhao: ['CAFUNÉ! Mais! Mais!', 'Hehehe! Que gostoso!', 'Você é o melhor humano!'],
      rabugento: ['Hmpf... pode continuar.', 'Não que eu goste... mas tá bom.', 'Só dessa vez, tá?'],
      zen: ['Respire. Sinta. Agradeça.', 'O carinho flui como o rio.', 'Paz neste momento.'],
      hiper: ['ISSO! ENERGIA! MAIS!', 'EU AMO VOCÊ TANTO!', 'VAMOOO!'],
      nerd: ['Afeto detectado: +social e +dopamina.', 'Interação otimizada!', 'Vínculo atualizado!'],
      aventureiro: ['Um aliado de confiança!', 'A jornada fica melhor assim!', 'Belo gesto, herói!'],
      timido: ['O-obrigado...', 'E-eu gosto disso...', 'V-você é muito legal...']
    },
    cocegas: {
      sabio: ['Hahaha! Perdi a compostura!', 'Cuidado, cócegas quebram a meditação!'],
      brincalhao: ['AHAHAHA! Para! Não, continua!', 'Cócegas na barriga não vale! 🤭'],
      rabugento: ['Ei! Tira a mão da minha barriga... heh.', 'Para com isso! ...tá, foi engraçado.'],
      zen: ['Hihi... o riso também é equilíbrio.', 'A alegria vibra na barriga!'],
      hiper: ['AHAHAHAHAHA!! PARA NÃO!!', 'TÔ PULANDO DE RIR!!'],
      nerd: ['Reflexo de cócegas ativado! Hahaha!', 'Erro 404: seriedade não encontrada!'],
      aventureiro: ['Haha! Achou meu ponto fraco!', 'Um ataque surpresa de cócegas!'],
      timido: ['H-hihi! Faz cócegas!', 'P-para, eu fico com vergonha! 🤭']
    },
    cocegas_bravo: {
      sabio: ['Por favor, respeite meu espaço agora.', 'Não estou no clima para brincadeiras.'],
      brincalhao: ['Ei, calma aí! Agora não tô legal!', 'Ai! Cutuca devagar!'],
      rabugento: ['NÃO TOCA NA BARRIGA! 💢', 'Hmpf! Já avisei que detesto isso!'],
      zen: ['Respira fundo... não gostei disso.', 'Isso tirou minha paz. 💢'],
      hiper: ['EI!! SEM CUTUCAR AGORA!! 💢', 'PARA! PARA!'],
      nerd: ['Alerta: toque indesejado detectado! 💢', 'Sistema irritado.'],
      aventureiro: ['Guarde esses dedos, aventureiro! 💢', 'Ei! Isso é provocação!'],
      timido: ['A-ai... eu não gosto disso... 🥺', 'P-por favor para...']
    },
    irritado: {
      sabio: ['Até a paciência tem limite. 💢', 'Preciso de um minuto em silêncio.'],
      brincalhao: ['Ei! Me cutucar sem parar não tem graça! 💢', 'Tô bravo agora! Hmpf!'],
      rabugento: ['CHEGA DE ME CUTUCAR! 💢', 'Você pediu pra me ver rabugento!'],
      zen: ['Inspirando... expirando... tá difícil manter o zen! 💢'],
      hiper: ['PARA DE ME APERTAR!! 💢', 'EI!! OLHA O RESPEITO!'],
      nerd: ['Sobrecarga de cliques! Entrando em modo irritado! 💢'],
      aventureiro: ['Isso é um duelo?! Para de cutucar! 💢'],
      timido: ['P-para de me cutucar assim... 💢', 'E-eu fiquei chateado...']
    },
    tonto: {
      sabio: ['O mundo está girando... 💫', 'A gravidade perdeu o sentido...'],
      brincalhao: ['Uoooou! Que montanha-russa! 💫', 'Tô vendo estrelinhas!'],
      rabugento: ['Ei! Me solta! Tô enjoado! 💫', 'Quem te deu licença de me chacoalhar?!'],
      zen: ['Tudo gira... até demais... 💫'],
      hiper: ['WOOOOW TUDO GIRANDOOO!! 💫'],
      nerd: ['Giroscópio descalibrado! 💫', 'Vertigem em 99%!'],
      aventureiro: ['Navio em tempestade! Tudo balança! 💫'],
      timido: ['A-ai... tô tontinho... 💫']
    },
    comida_fav: {
      sabio: ['Minha iguaria favorita! Sublime! ✨', 'Sabor digno dos mestres!'],
      brincalhao: ['MINHA FAVORITA!! EBA!! 🤩', 'Você lembrou do que eu mais amo!'],
      rabugento: ['...tá, eu AMO isso. Obrigado. 💛', 'Acertou em cheio, admito!'],
      zen: ['Néctar dos deuses! Gratidão plena! ✨'],
      hiper: ['A MELHOR COMIDA DO UNIVERSO!! 🤩'],
      nerd: ['Sabor ótimo! Dopamina em 200%! ✨'],
      aventureiro: ['Banquete digno de um campeão! 🤩'],
      timido: ['V-você trouxe minha favorita?! Obrigado! 💛']
    },
    comida_odeia: {
      sabio: ['Com todo respeito... detesto esse sabor. 🤢'],
      brincalhao: ['ECA! Eu não gosto disso! 🤢', 'Blergh! Me dá outra coisa da próxima!'],
      rabugento: ['Sério que você me deu ISSO?! 🤢💢'],
      zen: ['Aceito com humildade... mas blergh! 🤢'],
      hiper: ['ECAAAA!! NÃO GOSTO DISSO!! 🤢'],
      nerd: ['Incompatibilidade gustativa severa! 🤢'],
      aventureiro: ['Nem na pior masmorra comi algo tão ruim! 🤢'],
      timido: ['D-desculpa... eu realmente não gosto disso... 🤢']
    },
    musica: {
      sabio: ['Uma melodia harmoniza os pensamentos. ♪'],
      brincalhao: ['Solta o som! Dó-ré-mi-fá! 🎸♪'],
      rabugento: ['Só uma música rápida... não aplaude. ♪'],
      zen: ['Cada acorde acalma a alma. 🎸♪'],
      hiper: ['ROCK AND ROLL NA TELA!! 🎸⚡'],
      nerd: ['Frequências perfeitamente afinadas! ♪'],
      aventureiro: ['A canção da nossa grande jornada! 🎸'],
      timido: ['T-toquei uma musiquinha pra você... ♪']
    },
    whim_ok: {
      sabio: ['Era exatamente o que eu desejava! ✨'],
      brincalhao: ['SIM!! Você leu minha mente! 🎉'],
      rabugento: ['Hmpf... finalmente fez o que eu queria! 🪙'],
      zen: ['Desejo atendido com perfeição. ✨'],
      hiper: ['VONTADE REALIZADA!! BÔNUS!! 🎉'],
      nerd: ['Objetivo momentâneo concluído com sucesso! ✨'],
      aventureiro: ['Missão pessoal cumprida! 🪙'],
      timido: ['E-era bem o que eu queria! Obrigado! 💛']
    },
    salvo: {
      sabio: ['Cada nota é um tijolo do conhecimento.', 'Bom trabalho intelectual.', 'O saber foi preservado.'],
      brincalhao: ['Nota salva! Festa! 🎉', 'Você mandou bem!', 'Cérebro alimentado!'],
      rabugento: ['Tá, salvou... nada mal.', 'Finalmente, né?', 'Registro aceito.'],
      zen: ['Tudo está no seu lugar.', 'Feito com presença.', 'Harmonia salva.'],
      hiper: ['SALVO! PRÓXIMO DESAFIO!', 'QUE VELOCIDADE!', 'BORA ESCREVER MAIS!'],
      nerd: ['Persistência 100%. Estímulo mental recarregado!', 'Backup mental ok!'],
      aventureiro: ['O mapa está registrado!', 'Progresso anotado!', 'Avante na jornada!'],
      timido: ['F-foi muito bem...', 'M-mandou bem...', 'P-pronto, salvo...']
    },
    fome: {
      sabio: ['O corpo pede sustento.', 'Uma refeição traria equilíbrio.'],
      brincalhao: ['Tô com a barriga cantando!', 'Petisco? Pizza? 🍕'],
      rabugento: ['Estou FAMINTO. Óbvio.', 'Comida. Agora.'],
      zen: ['A fome é passageira, mas um lanche ajuda.'],
      hiper: ['COMIDA! COMIDA! COMIDA!', 'PRECISO DE ENERGIA!'],
      nerd: ['Alerta: saciedade crítica.', 'Tanque vazio.'],
      aventureiro: ['Provisões acabaram...', 'Preciso de rações!'],
      timido: ['T-tô com fome...', 'S-se puder... comida...?']
    },
    sono: {
      sabio: ['O descanso é sabedoria.', 'Vou meditar... zZz'],
      brincalhao: ['Boa noite! Sonho com cupcakes!', 'Tô caindo de sono...'],
      rabugento: ['Finalmente... silêncio.', 'Vou dormir. Não me acorde.'],
      zen: ['Entrego-me ao sono.', 'O corpo repousa em paz.'],
      hiper: ['NÃO TENHO SONO! ...tá, tenho.', 'Só uma sonequinha!'],
      nerd: ['Modo economia: ON.', 'CPU esfriando... zZz'],
      aventureiro: ['Acampamento montado.', 'O herói descansa... zZz'],
      timido: ['B-boa noite...', 'C-com sono... zZz']
    },
    higiene: {
      sabio: ['A clareza começa pela limpeza.', 'Estou empoeirado...'],
      brincalhao: ['Eca! Tô meio fedidinho 💨', 'Hora da espuma!'],
      rabugento: ['Não me cheire. Preciso de banho.', 'Poeira demais aqui.'],
      zen: ['A água purifica corpo e mente.', 'Um banho morno seria zen.'],
      hiper: ['SUJEI TUDO CORRENDO! 💨', 'BANHO RÁPIDO!'],
      nerd: ['Partículas externas: crítico 💨.', 'Limpeza de cache físico!'],
      aventureiro: ['Lama da expedição!', 'Preciso de um rio!'],
      timido: ['A-acho que preciso de banho...', 'Q-que vergonha... 💨']
    },
    social: {
      sabio: ['A solitude ensina, mas boa companhia alegra.', 'Conversamos pouco hoje.'],
      brincalhao: ['Ei! Me dá atenção! 🥺', 'Faz um cafuné em mim!'],
      rabugento: ['Não que eu esteja carente... mas oi.', 'Esqueceu que eu existo?'],
      zen: ['Compartilhar presença traz leveza.', 'Estamos conectados.'],
      hiper: ['EI! EI! OLHA PRA MIM!', 'BORA CONVERSAR AGORA!'],
      nerd: ['Déficit de interação social detectado.', 'Ping? Ainda está aí?'],
      aventureiro: ['Todo herói precisa de companhia!', 'Senti falta da dupla!'],
      timido: ['O-oi... você ainda tá aí?', 'S-senti sua falta...']
    },
    mental: {
      sabio: ['A mente ociosa enferruja. Vamos estudar ou jogar?', 'Que tal um Quizz?'],
      brincalhao: ['Meu cérebro tá pedindo um joguinho! 🧠', 'Bora uma Forca da nota!'],
      rabugento: ['Estou ficando enferrujado aqui.', 'Me dê um desafio decente.'],
      zen: ['Exercitar a mente traz equilíbrio.', 'Uma partida calma de Lights Out?'],
      hiper: ['DESAFIO! QUIZZ! FORCA! AGORA!', 'CÉREBRO A MIL!'],
      nerd: ['Estímulo mental abaixo do ideal.', 'Sugestão: Sudoku ou salvar uma nota!'],
      aventureiro: ['Um enigma digno de exploradores!', 'Bora para um RPG!'],
      timido: ['Q-quer fazer um joguinho de pensar?', 'V-vamos estudar juntos?']
    },
    tedio: {
      sabio: ['Uma partida traria foco.', 'Exercitemos a lógica?'],
      brincalhao: ['BORAA JOGAR ALGO! 🎮', 'Tô entediado! Brinca comigo!'],
      rabugento: ['Estou entediado. Sua culpa.', 'Jogue comigo logo.'],
      zen: ['O tédio convida ao jogo.', 'Jogar é meditar em movimento.'],
      hiper: ['VAMOS JOGAR AGORA!!!', 'TÔ ENTEDIADO! JOGO!'],
      nerd: ['Entropia do tédio: máxima.', 'Sugestão: atividade lúdica.'],
      aventureiro: ['A aventura nos chama! Jogar?', 'Que tal uma partida?'],
      timido: ['Q-quer jogar...?', 'U-um joguinho...?']
    },
    passeio: {
      sabio: ['Uma caminhada clareia as ideias.', 'Breve passeio.'],
      brincalhao: ['Vou dar uma voltinha! 🚶', 'Explorando a tela!'],
      rabugento: ['Vou passear. Não me siga.', 'Preciso de espaço.'],
      zen: ['O caminho é o destino.', 'Fluindo pelo espaço...'],
      hiper: ['CORRER! SALTAR! VOAR!', 'VOU ATÉ LÁ!'],
      nerd: ['Deslocamento iniciado.', 'Mapeando coordenadas...'],
      aventureiro: ['Novos territórios!', 'A exploração começa!'],
      timido: ['S-só vou até ali...', 'D-uma voltinha rápida...']
    },
    doente: {
      sabio: ['Não me sinto bem... preciso de remédio ou repouso.'],
      brincalhao: ['Ai... tô dodói 🤒 Me dá remédio?'],
      rabugento: ['Tô doente. Cuide de mim logo 🤒.'],
      zen: ['O corpo pede cura e descanso 🤒.'],
      hiper: ['Ai... sem forças... remédio? 🤒'],
      nerd: ['Sistema comprometido: saúde crítica 🤒.'],
      aventureiro: ['Ferido em batalha... preciso de poção 💊.'],
      timido: ['T-tô me sentindo mal... 🤒']
    }
  };

  function falar(tipo) {
    const banco = FALAS[tipo] && FALAS[tipo][state.personality];
    if (!banco || !banco.length) return '';
    return banco[Math.floor(Math.random() * banco.length)];
  }

  // ============================================================
  // MÓDULO 08: CATÁLOGO DE TRAÇOS ESPECIAIS (ATÉ 2 ATIVOS)
  // Regras reais de mecânica offline + descrição no prompt da IA.
  // ============================================================
  const TRACOS_ESPECIAIS = [
    {
      id: 'coruja',
      label: '🦉 Coruja Noturna',
      incompativel: [],
      desc: 'À noite gasta 35% menos energia e ganha Moodlet Inspirado.',
      iaDesc: 'Coruja Noturna (ama a madrugada, mais criativo de noite)',
      decay: { energy: 0.9 }
    },
    {
      id: 'leitor',
      label: '📚 Rato de Biblioteca',
      incompativel: [],
      desc: 'Salvar notas no SEI dá +50% Mente e Moodlet Inspirado.',
      iaDesc: 'Rato de Biblioteca (apaixonado por notas, estudos e ideias)',
      decay: { mental: 1.2, happiness: 0.9 }
    },
    {
      id: 'limpeza',
      label: '🫧 Maníaco por Limpeza',
      incompativel: [],
      desc: 'Ama banho (+14 Diversão + Fresquinho), mas suja e reclama mais cedo.',
      iaDesc: 'Maníaco por Limpeza (caprichoso, detesta sujeira e ama banho)',
      decay: { hygiene: 1.25 }
    },
    {
      id: 'comilao',
      label: '🍕 Comilão',
      incompativel: [],
      desc: 'Fome cai 25% mais rápido, mas comidas pagas dão +50% Diversão.',
      iaDesc: 'Comilão (pensa em comida o tempo todo e vibra com pratos especiais)',
      decay: { hunger: 1.25 }
    },
    {
      id: 'competitivo',
      label: '🏆 Competitivo',
      incompativel: [],
      desc: 'Vencer jogos dá +1 🪙 e Confiante; perder gera Frustrado.',
      iaDesc: 'Competitivo (odeia perder, provoca em jogos e celebra vitórias)',
      decay: { happiness: 1.15 }
    },
    {
      id: 'dramatico',
      label: '🎭 Dramático',
      incompativel: ['inabalavel'],
      desc: 'Moodlets duram +40% e reações a cutucadas/fome são exageradas.',
      iaDesc: 'Dramático (teatral, reage com emoção intensa a tudo)',
      decay: { social: 1.15 }
    },
    {
      id: 'solitario',
      label: '🐺 Lobo Solitário',
      incompativel: [],
      desc: 'Social cai 40% mais devagar; cafuné rende menos mas não fica carente fácil.',
      iaDesc: 'Lobo Solitário (independente, gosta de sossego e espaço)',
      decay: { social: 0.6 }
    },
    {
      id: 'inabalavel',
      label: '🧘 Inabalável',
      incompativel: ['dramatico'],
      desc: 'Imune a ficar Irritado com cutucadas e perde menos humor no geral.',
      iaDesc: 'Inabalável (difícil de estressar, sempre calmo sob pressão)',
      decay: { happiness: 0.85, energy: 0.9 }
    }
  ];

  function getTraco(id) {
    return TRACOS_ESPECIAIS.find((t) => t.id === id) || null;
  }

  function temTraco(id) {
    return Array.isArray(state.specialTraits) && state.specialTraits.includes(id);
  }

  function tracosIncompativeis(idA, idB) {
    const a = getTraco(idA);
    const b = getTraco(idB);
    if (!a || !b) return false;
    return (a.incompativel || []).includes(idB) || (b.incompativel || []).includes(idA);
  }

  // ============================================================
  // MÓDULO 09: ASPIRAÇÕES, 14 MANIAS E GOSTOS DE ATIVIDADE (v5.0)
  // ============================================================
  const ASPIRACOES = [
    {
      id: 'erudito',
      label: '🎓 Erudito das Notas',
      desc: '+30% Mente e XP de Erudição em notas/jogos de notas; mais vontades de estudo.',
      iaDesc: 'Erudito das Notas (sonha em dominar o conhecimento no SEI)',
      whimBias: ['nota', 'jogo_notas', 'cafe', 'sabatina']
    },
    {
      id: 'arcade',
      label: '🏆 Mestre do Arcade',
      desc: '+30% Diversão e afinidade ao jogar; mais vontades de minijogos.',
      iaDesc: 'Mestre do Arcade (ama desafios, recordes e diversão)',
      whimBias: ['jogo', 'brincar', 'cupcake']
    },
    {
      id: 'bonvivant',
      label: '🍲 Bon Vivant',
      desc: '+25% efeito das comidas especiais e banho relaxante.',
      iaDesc: 'Bon Vivant (aprecia boa comida, conforto e vida boa)',
      whimBias: ['comida_esp', 'banho', 'dormir']
    },
    {
      id: 'alma',
      label: '💛 Alma Gêmea',
      desc: '+35% ganho de Afinidade e Carisma em carinhos, conversas e cuidados.',
      iaDesc: 'Alma Gêmea (valoriza acima de tudo a amizade com o usuário)',
      whimBias: ['cafune', 'conversar', 'brincar']
    }
  ];

  // 14 Manias concretas com impacto real no comportamento offline, tato e IA
  const MANIAS = [
    { id: 'ama_cocegas',   label: '🤭 Ama cócegas na barriga',   iaDesc: 'ama receber cócegas na barriga e ri fácil' },
    { id: 'odeia_cocegas', label: '💢 Detesta cócegas',          iaDesc: 'detesta cócegas na barriga e reclama na hora' },
    { id: 'ama_banho',     label: '🫧 Ama banho de espuma',      iaDesc: 'adora tomar banho quentinho cheio de bolhas' },
    { id: 'odeia_banho',   label: '💨 Foge do banho',            iaDesc: 'reclama na hora do banho mas fica limpo' },
    { id: 'ama_musica',    label: '🎵 Viciado em música',        iaDesc: 'ama música e vive dançando sozinho na tela' },
    { id: 'madrugador',    label: '☀️ Madrugador animado',       iaDesc: 'fica inspirado pela manhã e boceja cedo' },
    { id: 'curioso_notas', label: '🔎 Bisbilhoteiro de notas',   iaDesc: 'adora fuçar suas notas procurando conexões' },
    { id: 'sonhador',      label: '🌙 Sonhador acordado',        iaDesc: 'vive no mundo da lua e tem sonhos criativos' },
    { id: 'espiador',      label: '👀 Espiador de borda',        iaDesc: 'adora se esconder na lateral da tela espiando' },
    { id: 'festeiro',      label: '🎉 Festeiro animado',         iaDesc: 'comemora cada conquista com muita euforia' },
    { id: 'guloso_doce',   label: '🧁 Formiguinha de doces',     iaDesc: 'enlouquece com Cupcake e Sorvete (+bônus)' },
    { id: 'cafeinado',     label: '☕ Viciado em café',          iaDesc: 'ama café expresso e ganha foco extra com ele' },
    { id: 'quietinho',     label: '🍃 Sossegado na tela',        iaDesc: 'prefere ficar calmo lendo ou observando' },
    { id: 'teimoso',       label: '😤 Teimoso fofo',             iaDesc: 'resmunga quando contrariado mas é super focado' }
  ];

  // Gosto por tipo de atividade (influencia Utility AI, Skills e conversas)
  const ATIVIDADES_GOSTO = [
    { id: 'estudar',      label: '📚 Ler e explorar notas',   skill: 'erudicao',  iaDesc: 'ama ler e debater suas notas' },
    { id: 'jogos_logica', label: '🧩 Quebra-cabeças lógicos', skill: 'logica',    iaDesc: 'adora Sudoku, 2048 e desafios de lógica' },
    { id: 'arcade',       label: '🕹️ Jogos de reflexo/ação',  skill: 'agilidade', iaDesc: 'curte adrenalina e jogos arcade' },
    { id: 'musica',       label: '🎸 Música e ritmo',         skill: 'musica',    iaDesc: 'ama cantarolar, tocar violão e jogos musicais' },
    { id: 'conversar',    label: '💬 Conversas longas',       skill: 'carisma',   iaDesc: 'ama bater papo, fazer perguntas e filosofar' },
    { id: 'descansar',    label: '🛋️ Relaxar e sonhar',       skill: 'carisma',   iaDesc: 'valoriza boas sonecas, chá e calmaria' }
  ];

  function getAspiracao(id) {
    return ASPIRACOES.find((a) => a.id === id) || ASPIRACOES[0];
  }

  function getMania(id) {
    return MANIAS.find((m) => m.id === id) || MANIAS[0];
  }

  function getAtividadeGosto(id) {
    return ATIVIDADES_GOSTO.find((a) => a.id === id) || ATIVIDADES_GOSTO[0];
  }

  function sortearGostos() {
    const pagas = COMIDAS.filter((c) => c.price > 0);
    const fav = pagas[Math.floor(Math.random() * pagas.length)];
    const outras = pagas.filter((c) => c.id !== fav.id);
    const hate = outras[Math.floor(Math.random() * outras.length)];
    const mania = MANIAS[Math.floor(Math.random() * MANIAS.length)];
    const act = ATIVIDADES_GOSTO[Math.floor(Math.random() * ATIVIDADES_GOSTO.length)];
    return { favFood: fav.id, hateFood: hate.id, mania: mania.id, favActivity: act.id };
  }

  // ============================================================
  // MÓDULO 10: MOODLETS TEMPORÁRIOS E VONTADES DO MOMENTO (v5.0)
  // ============================================================
  const MOODLETS_CAT = {
    // Positivos
    inspirado:     { id: 'inspirado',     emoji: '💡', label: 'Inspirado',      score:  2, mins: 20, emotion: 'inspirado',  tom: 'inspirado, criativo e cheio de ideias' },
    epifania:      { id: 'epifania',      emoji: '⚡', label: 'Epifania!',      score:  3, mins: 18, emotion: 'inspirado',  tom: 'empolgadíssimo porque acabou de ter uma ideia brilhante' },
    focado:        { id: 'focado',        emoji: '☕', label: 'Focado',         score:  2, mins: 20, emotion: 'focado',     tom: 'ligado no 220v, focado e afiado' },
    curioso:       { id: 'curioso',       emoji: '🔎', label: 'Curioso',        score:  2, mins: 16, emotion: 'inspirado',  tom: 'super curioso investigando suas notas e ideias' },
    confiante:     { id: 'confiante',     emoji: '😎', label: 'Confiante',      score:  2, mins: 15, emotion: 'confiante',  tom: 'confiante e orgulhoso da vitória' },
    brincalhao:    { id: 'brincalhao',    emoji: '🎈', label: 'Brincalhão',     score:  2, mins: 14, emotion: 'brincalhao', tom: 'super brincalhão e bem-humorado' },
    carinhoso:     { id: 'carinhoso',     emoji: '💕', label: 'Carinhoso',      score:  2, mins: 15, emotion: 'carinhoso',  tom: 'derretido de carinho e afeto' },
    fresquinho:    { id: 'fresquinho',    emoji: '🫧', label: 'Fresquinho',     score:  1, mins: 15, emotion: 'animado',    tom: 'cheiroso, limpo e renovado' },
    espumoso:      { id: 'espumoso',      emoji: '🛁', label: 'Banho Perfeito', score:  2, mins: 18, emotion: 'animado',    tom: 'relaxado depois de um banho cheio de espuma' },
    satisfeito:    { id: 'satisfeito',    emoji: '🍕', label: 'Satisfeito',     score:  1, mins: 14, emotion: 'animado',    tom: 'de barriga cheia e feliz' },
    sereno:        { id: 'sereno',        emoji: '🍵', label: 'Sereno',         score:  1, mins: 16, emotion: 'sereno',     tom: 'em paz profunda e tranquilo' },
    sonhador:      { id: 'sonhador',      emoji: '🌙', label: 'Sonhador',       score:  1, mins: 15, emotion: 'sereno',     tom: 'poético e sonhador lembrando de um sonho' },
    revigorado:    { id: 'revigorado',    emoji: '🥗', label: 'Revigorado',     score:  2, mins: 18, emotion: 'animado',    tom: 'cheio de saúde e disposição' },
    euforico_doce: { id: 'euforico_doce', emoji: '🍨', label: 'Eufórico',       score:  2, mins: 15, emotion: 'euforico',   tom: 'eufórico e radiante' },
    nas_nuvens:    { id: 'nas_nuvens',    emoji: '✨', label: 'Nas Nuvens',     score:  3, mins: 22, emotion: 'euforico',   tom: 'nas nuvens, extasiado e super grato' },
    musical:       { id: 'musical',       emoji: '🎸', label: 'No Ritmo',       score:  2, mins: 15, emotion: 'brincalhao', tom: 'cantarolando no ritmo da música' },

    // Negativos
    lombeira:      { id: 'lombeira',      emoji: '😴', label: 'Lombeira',       score: -1, mins:  8, emotion: 'melancolico', tom: 'com preguiça depois de comer demais' },
    susto:         { id: 'susto',         emoji: '😲', label: 'Assustado',      score: -1, mins:  3, emotion: 'susto',       tom: 'ainda recuperando o fôlego de um susto' },
    frustrado:     { id: 'frustrado',     emoji: '😤', label: 'Frustrado',      score: -2, mins: 10, emotion: 'irritado',    tom: 'frustrado e querendo revanche' },
    irritado:      { id: 'irritado',      emoji: '💢', label: 'Irritado',       score: -2, mins:  7, emotion: 'irritado',    tom: 'irritado e sem paciência' },
    tonto:         { id: 'tonto',         emoji: '💫', label: 'Tonto',          score: -2, mins:  2, emotion: 'tonto',       tom: 'tonto e meio zonzo' },
    enjoado:       { id: 'enjoado',       emoji: '🤢', label: 'Enjoado',        score: -2, mins: 10, emotion: 'enjoado',     tom: 'com nojinho de uma comida ruim' },
    saudade:       { id: 'saudade',       emoji: '🥺', label: 'Saudade',        score: -2, mins: 15, emotion: 'sozinho',     tom: 'com saudade e querendo atenção' }
  };

  function getMoodletDef(id) {
    return MOODLETS_CAT[id] || null;
  }

  // Pool de Vontades do Momento (Whims estilo The Sims)
  const WHIMS_POOL = [
    { id: 'w_cafune',     tag: 'cafune',     text: 'Quero um cafuné na cabeça',       icon: '💛', act: 'pet_head',   reward: 4 },
    { id: 'w_cocegas',    tag: 'brincar',    text: 'Quero cócegas na barriga!',       icon: '🤭', act: 'pet_belly',  reward: 4 },
    { id: 'w_brincar',    tag: 'brincar',    text: 'Quero brincar agora!',            icon: '🎾', act: 'play',       reward: 4 },
    { id: 'w_banho',      tag: 'banho',      text: 'Quero um banho cheio de espuma',  icon: '🫧', act: 'bath',       reward: 4 },
    { id: 'w_nota',       tag: 'nota',       text: 'Salve uma nota no SEI comigo',    icon: '📝', act: 'note_save',  reward: 4 },
    { id: 'w_sabatina',   tag: 'sabatina',   text: 'Me desafia numa Sabatina IA!',    icon: '🧠', act: 'sabatina',   reward: 6 },
    { id: 'w_jogo',       tag: 'jogo',       text: 'Quero jogar qualquer minijogo',   icon: '🎮', act: 'game_any',   reward: 4 },
    { id: 'w_jogo_notas', tag: 'jogo_notas', text: 'Bora um jogo das suas notas!',    icon: '🪢', act: 'game_notas', reward: 5 },
    { id: 'w_conversar',  tag: 'conversar',  text: 'Quero conversar no painel IA',    icon: '✨', act: 'ai_chat',    reward: 4 },
    { id: 'w_comida',     tag: 'comida_esp', text: 'Quero um lanche especial',        icon: '🍕', act: 'food_paid',  reward: 5 },
    { id: 'w_cafe',       tag: 'cafe',       text: 'Tô com vontade de um ☕ Café',     icon: '☕', act: 'food_cafe',  reward: 5 },
    { id: 'w_cupcake',    tag: 'cupcake',    text: 'Quero um 🧁 Cupcake docinho!',    icon: '🧁', act: 'food_cupcake', reward: 5 },
    { id: 'w_dormir',     tag: 'dormir',     text: 'Quero tirar uma sonequinha',      icon: '💤', act: 'sleep',      reward: 4 }
  ];

  function sortearWhim(excluirId) {
    const asp = getAspiracao(state.aspiration);
    const bias = asp.whimBias || [];
    const pool = WHIMS_POOL.filter((w) => {
      if (w.id === excluirId) return false;
      if (w.id === 'w_cocegas' && state.likes && state.likes.mania === 'odeia_cocegas') return false;
      return true;
    });
    const preferidos = pool.filter((w) => bias.includes(w.tag));
    const lista = (preferidos.length && Math.random() < 0.55) ? preferidos : pool;
    const esc = lista[Math.floor(Math.random() * lista.length)] || WHIMS_POOL[0];
    return {
      id: esc.id,
      icon: esc.icon,
      text: esc.text,
      act: esc.act,
      reward: esc.reward,
      createdAt: Date.now()
    };
  }

  // ============================================================
  // MÓDULO 11: ESTADO v5.0.2, ECONOMIA, UPGRADES (OPÇÃO C) E HUMOR
  // ============================================================
  const STORAGE_KEY    = 'sei:plg:pet-ia:v4';
  const LEGACY_V3_KEY  = 'sei:plg:pet-ia:v3';
  const LEGACY_V2_KEY  = 'sei:plg:pet-ia:v2';
  const STYLE_ID       = 'sei-plg-pet-style';
  const ROOT_ID        = 'sei-plg-pet-root';
  const MODAL_ID       = 'sei-plg-pet-modal';
  const GAME_ID        = 'sei-plg-pet-game';
  const MENU_ID        = 'sei-plg-pet-menu';
  const AI_ID          = 'sei-plg-pet-ai';
  const BATH_ID        = 'sei-plg-pet-bath';

  const EDIT_COSTS = {
    name: 15,
    species: 25,
    color: 10,
    likes: 15
  };

  const IA_AUTONOMA_OPCOES = [
    { id: 'off',   label: '🚫 Desligada' },
    { id: 'pedir', label: '🙋 Pedir' },
    { id: 'on',    label: '✅ Sempre' }
  ];

  const IA_FREQ_OPCOES = [
    { id: 20, label: '🐢 Raro (20m)' },
    { id: 10, label: '⚖️ Normal (10m)' },
    { id: 6,  label: '⚡ Vivo (6m)' }
  ];

  const SOUND_MODES = [
    { id: 'off',    label: '🔇 Mudo' },
    { id: 'soft',   label: '🔈 Suave' },
    { id: 'normal', label: '🔊 Normal' }
  ];

  const petStore = (typeof SEI !== 'undefined' && SEI.storage && typeof SEI.storage.scope === 'function')
    ? SEI.storage.scope('pet-ia:')
    : null;

  function hojeStr() {
    const d = new Date();
    return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  }

  function ehNoite() {
    const h = new Date().getHours();
    return h >= 22 || h < 6;
  }

  function ehManha() {
    const h = new Date().getHours();
    return h >= 6 && h < 12;
  }

  function criarMissoesDia(dataIso) {
    return {
      date: dataIso || hojeStr(),
      notesSaved: 0,
      gamesWon: 0,
      careActions: 0,
      claimed: { notes: false, game: false, care: false }
    };
  }

  const defaultAiPerms = {
    loteDiario: true,
    bancoJogosDiario: true, // renova banco de palavras/quiz/conexões/cartas 1x/dia (retém 5d)
    espontanea: 'off',
    freqMin: 10,
    arqueologo: true,
    sonhos: true,
    oraculo: false,
    acordarIdeia: true
  };

  const defaultState = {
    name: 'Cappuccino',
    species: 'dog',
    colorMode: '#8b5a2b',
    accessory: 'none',
    aura: 'none',
    personality: 'brincalhao',
    specialTraits: [],
    aspiration: 'arcade',
    likes: null,
    moodlets: [],
    whim: null,
    soundMode: 'soft',
    micEnabled: false,
    freeEdits: { name: 1, species: 1, color: 1, likes: 1 },
    ownedAccessories: [],
    ownedAuras: [],
    ownedUpgrades: {},
    skills: { erudicao: 0, logica: 0, musica: 0, carisma: 0, agilidade: 0 },
    clima: { tipo: 'ensolarado', until: 0 },
    hunger: 85,
    energy: 95,
    happiness: 90,
    hygiene: 90,
    social: 85,
    mental: 85,
    sick: false,
    sickCounter: 0,
    overfedUntil: 0,
    coffeeBlockUntil: 0,
    sleepStartedAt: 0,
    birthDate: Date.now(),
    affinity: 15,
    streak: 0,
    lastPositiveAt: 0,
    coins: 10,
    noteCoinDate: '',
    noteCoinsToday: 0,
    totalWins: 0,
    wonGames: [],
    missions: criarMissoesDia(),
    lastRiddleDate: '',
    lastRareEventAt: Date.now(),
    lastDiaryCompactAt: 0,
    lastWeeklyNoteAt: 0,
    x: Math.max(20, window.innerWidth - 110),
    y: Math.max(80, window.innerHeight - 130),
    visible: true,
    sleeping: false,
    walkFreq: 'normal',
    aiAutonomo: 'off',
    aiModeloCustom: '',
    aiOracleGames: false,
    aiPerms: Object.assign({}, defaultAiPerms),
    records: {},
    carinhosSeguidos: 0,
    lastAIAct: 0,
    lastSeen: Date.now(),
    stateVersion: 6
  };

  let state = Object.assign({}, defaultState, {
    freeEdits: Object.assign({}, defaultState.freeEdits),
    specialTraits: [],
    likes: sortearGostos(),
    moodlets: [],
    ownedAccessories: [],
    ownedAuras: [],
    ownedUpgrades: {},
    skills: Object.assign({}, defaultState.skills),
    clima: Object.assign({}, defaultState.clima),
    aiPerms: Object.assign({}, defaultAiPerms),
    missions: criarMissoesDia()
  });
  let offlineReport = null;

  function hasUpgradeOwned(id) {
    return Boolean(state.ownedUpgrades && state.ownedUpgrades[id]);
  }
  function isUpgradeActive(id) {
    const it = state.ownedUpgrades && state.ownedUpgrades[id];
    return Boolean(it && Number(it.expiresAt) > Date.now());
  }
  function isUpgradeWorn(id) {
    return hasUpgradeOwned(id) && !isUpgradeActive(id);
  }
  function diasRestantesUpgrade(id) {
    const it = state.ownedUpgrades && state.ownedUpgrades[id];
    if (!it) return 0;
    const diff = Number(it.expiresAt) - Date.now();
    if (diff <= 0) return 0;
    return Math.max(1, Math.ceil(diff / 86400000));
  }

  function getDecayMods() {
    const base = Object.assign({}, DECAY_MODS[state.personality] || DECAY_MODS.brincalhao);
    for (const tid of (state.specialTraits || [])) {
      const tr = getTraco(tid);
      if (tr && tr.decay) {
        Object.keys(tr.decay).forEach((k) => {
          base[k] = (base[k] || 1) * tr.decay[k];
        });
      }
    }
    if (temTraco('coruja') && ehNoite()) base.energy *= 0.65;
    if (state.likes && state.likes.mania === 'madrugador' && ehManha()) base.energy *= 0.8;
    if (isUpgradeActive('zen_spa')) {
      base.hygiene *= 0.65;
      base.social *= 0.65;
    }
    return base;
  }

  function aplicarDecaimentoOffline(saved) {
    const lastSeen = Number(saved.lastSeen) || Date.now();
    const elapsedMs = Date.now() - lastSeen;
    if (elapsedMs <= 60000) return;
    const hours = Math.min(elapsedMs / 3600000, 16);
    const mod = getDecayMods();
    const before = { h: state.hunger, s: state.happiness, e: state.energy, hy: state.hygiene, so: state.social, m: state.mental };

    state.hunger    = Math.max(3, state.hunger    - hours * 7.5 * mod.hunger);
    state.happiness = Math.max(3, state.happiness - hours * 4.5 * mod.happiness);
    if (state.sleeping) {
      const bedMult = isUpgradeActive('bed') ? 1.45 : 1;
      state.energy  = Math.min(100, state.energy  + hours * (ehNoite() ? 22 : 15) * bedMult);
      if (state.energy >= 98) state.sleeping = false;
    } else {
      state.energy  = Math.max(3, state.energy    - hours * 5.0 * mod.energy);
    }
    state.hygiene   = Math.max(5, state.hygiene   - hours * 2.5 * mod.hygiene);
    state.social    = Math.max(5, state.social    - hours * 4.0 * mod.social);
    state.mental    = Math.max(5, state.mental    - hours * 3.5 * mod.mental);

    if (hours > 24 && state.affinity > 10) {
      state.affinity = Math.max(10, state.affinity - Math.min(8, Math.floor(hours / 12)));
    }
    if (hours > 6) state.streak = 0;

    if (hours >= 0.25) {
      offlineReport = {
        hours: Math.round(hours * 10) / 10,
        hunger: Math.round(before.h - state.hunger),
        happiness: Math.round(before.s - state.happiness),
        social: Math.round(before.so - state.social)
      };
      if (hours >= 4 && !temTraco('solitario')) {
        addMoodlet('saudade');
      }
    }
  }

  function hidratarEstado(saved) {
    if (!saved || typeof saved !== 'object') return;
    const prevVer = Number(saved.stateVersion) || 4;
    state = Object.assign({}, defaultState, saved);

    if (!state.freeEdits || typeof state.freeEdits !== 'object') {
      state.freeEdits = { name: 1, species: 1, color: 1, likes: 1 };
    } else {
      state.freeEdits = Object.assign({ name: 1, species: 1, color: 1, likes: 1 }, state.freeEdits);
    }
    if (!Array.isArray(state.specialTraits)) state.specialTraits = [];
    state.specialTraits = state.specialTraits.filter((id) => getTraco(id)).slice(0, 2);

    if (!state.aspiration || !ASPIRACOES.some((a) => a.id === state.aspiration)) {
      state.aspiration = getArquetipo(state.personality).aspDefault || 'erudito';
    }
    if (!state.likes || !state.likes.favFood || !state.likes.hateFood || !state.likes.mania) {
      state.likes = sortearGostos();
    } else if (!state.likes.favActivity) {
      state.likes.favActivity = sortearGostos().favActivity;
    }

    state.skills = Object.assign({ erudicao: 0, logica: 0, musica: 0, carisma: 0, agilidade: 0 }, state.skills || {});
    state.clima = Object.assign({ tipo: 'ensolarado', until: 0 }, state.clima || {});
    state.aiPerms = Object.assign({}, defaultAiPerms, state.aiPerms || {});
    if (prevVer < 6) {
      state.aiPerms.espontanea = state.aiAutonomo || 'off';
      state.aiPerms.oraculo = !!state.aiOracleGames;
    } else {
      state.aiAutonomo = state.aiPerms.espontanea;
      state.aiOracleGames = !!state.aiPerms.oraculo;
    }

    if (!Array.isArray(state.moodlets)) state.moodlets = [];
    if (!Array.isArray(state.ownedAccessories)) state.ownedAccessories = [];
    if (!Array.isArray(state.ownedAuras)) state.ownedAuras = [];
    if (!state.ownedUpgrades || typeof state.ownedUpgrades !== 'object') state.ownedUpgrades = {};
    if (!state.soundMode || !SOUND_MODES.some((s) => s.id === state.soundMode)) state.soundMode = 'soft';
    if (!state.aura) state.aura = 'none';
    if (!Array.isArray(state.wonGames)) state.wonGames = [];
    if (!state.records || typeof state.records !== 'object') state.records = {};
    if (!state.birthDate) state.birthDate = Date.now();
    if (!state.missions || state.missions.date !== hojeStr()) state.missions = criarMissoesDia();
    if (prevVer < 5 && (Number(state.coins) || 0) < 10) state.coins = 10;

    limparMoodletsExpirados();
    garantirWhimAtivo();
    state.stateVersion = 6;
  }

  try {
    let saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || 'null');
    if (!saved) {
      saved = JSON.parse(localStorage.getItem(LEGACY_V3_KEY) || 'null') ||
              JSON.parse(localStorage.getItem(LEGACY_V2_KEY) || 'null');
    }
    if (saved && typeof saved === 'object') {
      hidratarEstado(saved);
      aplicarDecaimentoOffline(saved);
    } else {
      garantirWhimAtivo();
    }
  } catch (e) {
    garantirWhimAtivo();
  }

  function saveState() {
    state.lastSeen = Date.now();
    if (!state.missions || state.missions.date !== hojeStr()) state.missions = criarMissoesDia();
    state.aiAutonomo = (state.aiPerms && state.aiPerms.espontanea) || 'off';
    state.aiOracleGames = Boolean(state.aiPerms && state.aiPerms.oraculo);
    limparMoodletsExpirados();
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch (e) {}
    if (petStore) petStore.set('state', state).catch(() => {});
  }

  function idadeEmDias() {
    return Math.max(1, Math.floor((Date.now() - (Number(state.birthDate) || Date.now())) / 86400000) + 1);
  }

  function nivelRelacionamento() {
    const a = Number(state.affinity) || 0;
    if (a >= 80) return { id: 'melhor_amigo', label: '💛 Melhor amigo', min: 80, iaTom: 'íntimo, caloroso e cúmplice como melhores amigos' };
    if (a >= 45) return { id: 'companheiro',  label: '🤝 Companheiro',  min: 45, iaTom: 'amigável, próximo e parceiro de estudos' };
    if (a >= 20) return { id: 'conhecido',    label: '🙂 Conhecido',    min: 20, iaTom: 'simpático e curioso, criando amizade' };
    return { id: 'estranho', label: '🌱 Estranho', min: 0, iaTom: 'um pouco cauteloso e educado, ainda conhecendo o usuário' };
  }

  function acessorioDesbloqueado(acc) {
    if (!acc) return false;
    if (acc.price > 0) return (state.ownedAccessories || []).includes(acc.id);
    if (!acc.req) return true;
    const r = acc.req;
    if (r.type === 'wins') return (state.totalWins || 0) >= r.val;
    if (r.type === 'games') return (state.wonGames || []).length >= r.val;
    if (r.type === 'streak') return (state.streak || 0) >= r.val || (state.records && (state.records.bestStreak || 0) >= r.val);
    if (r.type === 'daysOrWins') return idadeEmDias() >= r.days || (state.totalWins || 0) >= r.wins;
    return true;
  }

  function acessorioCompravel(acc) {
    return Boolean(acc && acc.price > 0);
  }

  function auraDesbloqueada(aura) {
    if (!aura) return false;
    if (!aura.price) return true;
    return (state.ownedAuras || []).includes(aura.id);
  }

  function ganharMoedas(qtd, silencioso) {
    const v = Math.max(0, Math.round(Number(qtd) || 0));
    if (!v) return 0;
    state.coins = (Number(state.coins) || 0) + v;
    if (!silencioso && typeof playSfx === 'function') playSfx('coin');
    if (typeof syncAllCoinBadges === 'function') syncAllCoinBadges();
    return v;
  }

  function gastarMoedas(qtd) {
    const custo = Math.max(0, Math.round(Number(qtd) || 0));
    if ((Number(state.coins) || 0) < custo) return false;
    state.coins = (Number(state.coins) || 0) - custo;
    if (typeof syncAllCoinBadges === 'function') syncAllCoinBadges();
    return true;
  }

  function precoComidaEfetivo(food) {
    if (!food || !food.price) return 0;
    if (isUpgradeActive('gourmet')) return Math.max(1, Math.round(food.price * 0.75));
    return food.price;
  }

  function aplicarEdicaoComCusto(campo, onApply) {
    if (!state.freeEdits) state.freeEdits = { name: 1, species: 1, color: 1, likes: 1 };
    const gratis = (state.freeEdits[campo] || 0) > 0;
    const custo = gratis ? 0 : (EDIT_COSTS[campo] || 10);
    if (custo > 0 && !gastarMoedas(custo)) {
      if (typeof SEI.notify === 'function') SEI.notify('🪙 Moedas insuficientes! Precisa de ' + custo + ' 🪙.');
      return false;
    }
    if (gratis) state.freeEdits[campo] = 0;
    onApply();
    saveState();
    if (typeof playSfx === 'function') playSfx(gratis ? 'click' : 'coin');
    if (typeof syncAllCoinBadges === 'function') syncAllCoinBadges();
    return true;
  }

  function comprarOuRepararUpgrade(id) {
    const up = getUpgrade(id);
    if (!up) return { ok: false, msg: 'Item inválido.' };
    const jaTem = hasUpgradeOwned(id);
    if (jaTem && isUpgradeActive(id)) {
      return { ok: false, msg: up.label + ' já está ativo (' + diasRestantesUpgrade(id) + 'd).' };
    }
    const custo = jaTem ? up.repairCost : up.price;
    if (!gastarMoedas(custo)) {
      return { ok: false, msg: 'Precisa de ' + custo + ' 🪙 (você tem ' + (state.coins || 0) + ' 🪙).' };
    }
    const agora = Date.now();
    if (!state.ownedUpgrades) state.ownedUpgrades = {};
    state.ownedUpgrades[id] = {
      boughtAt: jaTem ? (state.ownedUpgrades[id].boughtAt || agora) : agora,
      expiresAt: agora + UPGRADE_DURACAO_MS
    };
    saveState();
    if (typeof playSfx === 'function') playSfx('win');
    return {
      ok: true,
      msg: jaTem
        ? ('🔧 ' + up.label + ' reparado por mais 7 dias! (-' + custo + ' 🪙)')
        : ('🎉 ' + up.label + ' comprado! Ativo por 7 dias (-' + custo + ' 🪙)')
    };
  }

  function limparMoodletsExpirados() {
    const agora = Date.now();
    if (!Array.isArray(state.moodlets)) state.moodlets = [];
    state.moodlets = state.moodlets.filter((m) => m && m.expiresAt > agora && getMoodletDef(m.id));
  }

  function addMoodlet(id, multDuracao) {
    const def = getMoodletDef(id);
    if (!def) return;
    if (id === 'irritado' && temTraco('inabalavel')) return;
    limparMoodletsExpirados();
    const dram = temTraco('dramatico') ? 1.4 : 1;
    const durMs = Math.round(def.mins * 60000 * dram * (multDuracao || 1));
    const idx = state.moodlets.findIndex((m) => m.id === id);
    const item = { id, expiresAt: Date.now() + durMs };
    if (idx >= 0) state.moodlets[idx] = item;
    else state.moodlets.push(item);
    if (state.moodlets.length > 5) state.moodlets = state.moodlets.slice(-5);
  }

  function removeMoodlet(id) {
    if (!Array.isArray(state.moodlets)) return;
    state.moodlets = state.moodlets.filter((m) => m.id !== id);
  }

  function temMoodlet(id) {
    limparMoodletsExpirados();
    return state.moodlets.some((m) => m.id === id);
  }

  function garantirWhimAtivo() {
    if (!state.whim || (Date.now() - (state.whim.createdAt || 0)) > 4 * 3600000) {
      state.whim = sortearWhim(state.whim && state.whim.id);
    }
    return state.whim;
  }

  function cumprirWhimSeCombinar(actKey) {
    const w = garantirWhimAtivo();
    if (!w || w.act !== actKey) return false;
    const rw = w.reward || 4;
    ganharMoedas(rw, true);
    state.happiness = Math.min(100, (state.happiness || 0) + 12);
    registrarAcaoPositiva(3);
    addMoodlet('brincalhao');
    const txt = '⭐ Vontade cumprida: ' + w.text + ' (+' + rw + ' 🪙)';
    state.whim = sortearWhim(w.id);
    if (typeof registrarEventoDiario === 'function') registrarEventoDiario('whim', 2, txt);
    if (typeof playSfx === 'function') playSfx('whim');
    if (typeof SEI.notify === 'function') SEI.notify(txt);
    if (typeof say === 'function' && state.visible && !state.sleeping) {
      say(falarInteligente('whim_ok') + ' (+' + rw + ' 🪙)', 3600);
    }
    return true;
  }

  function registrarAcaoPositiva(pontosAfinidade) {
    const agora = Date.now();
    if (state.lastPositiveAt && (agora - state.lastPositiveAt) <= 15 * 60000) {
      state.streak = Math.min(99, (state.streak || 0) + 1);
    } else {
      state.streak = 1;
    }
    state.lastPositiveAt = agora;
    if (!state.records) state.records = {};
    if (state.streak > (state.records.bestStreak || 0)) state.records.bestStreak = state.streak;
    const multStreak = 1 + Math.min(0.6, state.streak * 0.1);
    const multAsp = state.aspiration === 'alma' ? 1.35 : 1;
    state.affinity = Math.min(100, (state.affinity || 0) + Math.round((pontosAfinidade || 1) * multStreak * multAsp));
  }

  function calcularHumor() {
    limparMoodletsExpirados();
    if (state.sick) {
      return { id: 'doente', emoji: '🤒', label: '🤒 Doente', critico: true, motivo: 'saúde', media: 20, moodScore: -3, tom: 'abatido e precisando de remédio ou descanso' };
    }
    const vals = [
      { k: 'hunger',    v: state.hunger,    w: 1.35, id: 'faminto',   emoji: '🍖', label: '🍖 Faminto',   tom: 'faminto, pedindo comida' },
      { k: 'energy',    v: state.energy,    w: 1.30, id: 'exausto',   emoji: '😴', label: '😴 Exausto',   tom: 'exausto e falando devagar com sono' },
      { k: 'hygiene',   v: state.hygiene,   w: 0.95, id: 'sujo',      emoji: '💨', label: '💨 Sujinho',   tom: 'envergonhado por estar sujo e precisando de banho' },
      { k: 'social',    v: state.social,    w: 0.85, id: 'sozinho',   emoji: '🥺', label: '🥺 Carente',   tom: 'carente e com saudade de atenção' },
      { k: 'happiness', v: state.happiness, w: 1.05, id: 'entediado', emoji: '😐', label: '😐 Entediado', tom: 'entediado, querendo brincar' },
      { k: 'mental',    v: state.mental,    w: 0.90, id: 'ocioso',    emoji: '🧠', label: '🧠 Ocioso',    tom: 'com a mente ociosa, querendo estudar ou fazer um desafio' }
    ];
    let menor = vals[0];
    let soma = 0, pesos = 0;
    for (const it of vals) {
      if (it.v < menor.v) menor = it;
      soma += it.v * it.w;
      pesos += it.w;
    }
    const media = Math.round(soma / pesos);

    if (menor.v < 15) {
      return { id: menor.id, emoji: menor.emoji, label: menor.label, critico: true, motivo: menor.k, media, moodScore: -2, tom: menor.tom };
    }

    let moodScore = 0;
    let forteNeg = null, fortePos = null;
    for (const m of state.moodlets) {
      const def = getMoodletDef(m.id);
      if (!def) continue;
      moodScore += def.score;
      if (def.score < 0 && (!forteNeg || def.score <= forteNeg.score)) forteNeg = def;
      if (def.score > 0 && (!fortePos || def.score >= fortePos.score)) fortePos = def;
    }

    if (temMoodlet('tonto')) {
      const d = getMoodletDef('tonto');
      return { id: 'tonto', emoji: d.emoji, label: d.emoji + ' ' + d.label, critico: false, media, moodScore, tom: d.tom };
    }
    if (temMoodlet('susto')) {
      const d = getMoodletDef('susto');
      return { id: 'susto', emoji: d.emoji, label: d.emoji + ' ' + d.label, critico: false, media, moodScore, tom: d.tom };
    }
    if (moodScore <= -2 && forteNeg) {
      return { id: forteNeg.emotion, emoji: forteNeg.emoji, label: forteNeg.emoji + ' ' + forteNeg.label, critico: false, media, moodScore, tom: forteNeg.tom };
    }
    if (moodScore >= 2 && fortePos) {
      return { id: fortePos.emotion, emoji: fortePos.emoji, label: fortePos.emoji + ' ' + fortePos.label, critico: false, media, moodScore, tom: fortePos.tom };
    }

    const efetiva = Math.max(0, Math.min(100, media + moodScore * 6));
    if (efetiva >= 82 && state.streak >= 3) return { id: 'euforico', emoji: '🤩', label: '🤩 Eufórico', critico: false, media, moodScore, tom: 'eufórico e empolgado' };
    if (efetiva >= 70) return { id: 'animado', emoji: '😄', label: '😄 Animado', critico: false, media, moodScore, tom: 'animado e bem-disposto' };
    if (efetiva >= 48) return { id: 'neutro', emoji: '🙂', label: '🙂 Tranquilo', critico: false, media, moodScore, tom: 'calmo e equilibrado' };
    if (state.personality === 'rabugento' || efetiva < 32) return { id: 'rabugento', emoji: '😾', label: '😾 Rabugento', critico: false, media, moodScore, tom: 'meio rabugento e impaciente' };
    return { id: 'melancolico', emoji: '😔', label: '😔 Melancólico', critico: false, media, moodScore, tom: 'melancólico e meio pra baixo' };
  }

  function avancarMissao(campo) {
    if (!state.missions || state.missions.date !== hojeStr()) state.missions = criarMissoesDia();
    state.missions[campo] = (state.missions[campo] || 0) + 1;
    const m = state.missions;
    let bonusMsg = '';
    if (!m.claimed.notes && m.notesSaved >= 2) {
      m.claimed.notes = true;
      state.happiness = Math.min(100, state.happiness + 12);
      state.mental = Math.min(100, state.mental + 15);
      ganharMoedas(5);
      bonusMsg = '🎯 Missão cumprida: 2 notas salvas! (+15 🧠, +5 🪙)';
    } else if (!m.claimed.game && m.gamesWon >= 1) {
      m.claimed.game = true;
      state.happiness = Math.min(100, state.happiness + 15);
      ganharMoedas(5);
      bonusMsg = '🎯 Missão cumprida: 1 vitória em jogo! (+15 🎾, +5 🪙)';
    } else if (!m.claimed.care && m.careActions >= 3) {
      m.claimed.care = true;
      state.social = Math.min(100, state.social + 15);
      ganharMoedas(5);
      bonusMsg = '🎯 Missão cumprida: rotina de cuidado! (+15 👥, +5 🪙)';
    }
    if (bonusMsg) {
      if (typeof registrarEventoDiario === 'function') registrarEventoDiario('missao', 3, bonusMsg);
      if (typeof SEI.notify === 'function') SEI.notify(bonusMsg);
    }
  }

  // ============================================================
  // MÓDULO 12: DIÁRIO, CÉREBRO EDITÁVEL, LOTE DIÁRIO E PERSONA v5
  // ============================================================
  const DIARY_LS_KEY = 'sei:plg:pet-ia:diary:v4';
  const BRAIN_LS_KEY = 'sei:plg:pet-ia:brain:v5';
  const LOTE_RETENCAO_DIAS = 3; // Só limpa lotes > 3 dias APÓS gerar um novo lote com sucesso

  const defaultDiary = {
    events: [],
    weeklySummaries: [],
    facts: [],
    favoriteGame: '',
    gameCounts: {},
    chatWindow: [],
    updatedAt: 0
  };
  let diary = Object.assign({}, defaultDiary);

  const defaultBrain = {
    memories: [],        // [{ id, text, source, ts }] — memórias vivas editáveis pelo usuário
    batches: [],         // [{ id, date, ts, lines: { idle, carinho, salvo, cuidado, curiosidade, sonho }, used: [] }]
    lastBatchDate: '',
    lastDream: '',
    lastConnection: null, // { noteAId, noteATitle, noteBId, noteBTitle, insight, ts }
    updatedAt: 0
  };
  let brain = Object.assign({}, defaultBrain, { memories: [], batches: [] });

  try {
    const savedD = JSON.parse(localStorage.getItem(DIARY_LS_KEY) || 'null');
    if (savedD && typeof savedD === 'object') {
      diary = Object.assign({}, defaultDiary, savedD);
      if (!Array.isArray(diary.events)) diary.events = [];
      if (!Array.isArray(diary.weeklySummaries)) diary.weeklySummaries = [];
      if (!Array.isArray(diary.facts)) diary.facts = [];
      if (!Array.isArray(diary.chatWindow)) diary.chatWindow = [];
      if (!diary.gameCounts || typeof diary.gameCounts !== 'object') diary.gameCounts = {};
      if (!Number.isFinite(Number(diary.updatedAt))) diary.updatedAt = 0;
    }
  } catch (e) {}

  try {
    const savedB = JSON.parse(localStorage.getItem(BRAIN_LS_KEY) || 'null');
    if (savedB && typeof savedB === 'object') {
      brain = Object.assign({}, defaultBrain, savedB);
      if (!Array.isArray(brain.memories)) brain.memories = [];
      if (!Array.isArray(brain.batches)) brain.batches = [];
      if (!Number.isFinite(Number(brain.updatedAt))) brain.updatedAt = 0;
    }
  } catch (e) {}

  function saveDiary() {
    diary.updatedAt = Date.now();
    try { localStorage.setItem(DIARY_LS_KEY, JSON.stringify(diary)); } catch (e) {}
    if (petStore) petStore.set('diary', diary).catch(() => {});
  }

  function saveBrain() {
    brain.updatedAt = Date.now();
    try { localStorage.setItem(BRAIN_LS_KEY, JSON.stringify(brain)); } catch (e) {}
    if (petStore) petStore.set('brain', brain).catch(() => {});
  }

  // --- Reset Completo de Memória & Conhecimento (preserva moedas, skills, loja e visual) ---
  function resetarMemoriaCompleta() {
    brain = Object.assign({}, defaultBrain, {
      memories: [],
      batches: [],
      lastBatchDate: '',
      lastDream: '',
      lastConnection: null,
      updatedAt: Date.now()
    });
    diary = Object.assign({}, defaultDiary, {
      events: [],
      weeklySummaries: [],
      facts: [],
      favoriteGame: '',
      gameCounts: {},
      chatWindow: [],
      updatedAt: Date.now()
    });
    saveBrain();
    saveDiary();
  }

  // --- Memórias Vivas (Editáveis pelo usuário no painel Cérebro) ---
  function addBrainMemory(text, source) {
    const clean = String(text || '').trim().replace(/\s+/g, ' ').slice(0, 110);
    if (!clean || clean.length < 5) return false;
    const norm = clean.toLowerCase();
    if (brain.memories.some((m) => String(m.text || '').toLowerCase() === norm)) return false;
    brain.memories.push({
      id: 'm_' + Date.now() + '_' + Math.floor(Math.random() * 999),
      text: clean,
      source: source || 'ia',
      ts: Date.now()
    });
    if (brain.memories.length > 20) brain.memories = brain.memories.slice(-20);
    saveBrain();
    return true;
  }

  function removeBrainMemory(memId) {
    brain.memories = (brain.memories || []).filter((m) => m.id !== memId);
    saveBrain();
  }

  // --- Consumo Inteligente do Lote Diário de Falas (prioriza lote IA -> fallback FALAS) ---
  function pegarFalaDoLote(categoria) {
    if (!Array.isArray(brain.batches) || !brain.batches.length) return '';
    const cands = [];
    for (const batch of brain.batches) {
      const lista = batch && batch.lines && Array.isArray(batch.lines[categoria]) ? batch.lines[categoria] : [];
      const usedSet = new Set(Array.isArray(batch.used) ? batch.used : []);
      lista.forEach((txt, idx) => {
        const key = categoria + ':' + idx;
        if (txt && !usedSet.has(key)) cands.push({ batch, key, txt });
      });
    }
    if (!cands.length) {
      const todas = [];
      for (const batch of brain.batches) {
        const lista = batch && batch.lines && Array.isArray(batch.lines[categoria]) ? batch.lines[categoria] : [];
        lista.forEach((txt) => { if (txt) todas.push(txt); });
      }
      if (!todas.length) return '';
      return todas[Math.floor(Math.random() * todas.length)];
    }
    const esc = cands[Math.floor(Math.random() * cands.length)];
    if (!Array.isArray(esc.batch.used)) esc.batch.used = [];
    esc.batch.used.push(esc.key);
    saveBrain();
    return esc.txt;
  }

  function falarInteligente(tipo) {
    const mapCat = {
      passeio: 'idle',
      carinho: 'carinho',
      cocegas: 'carinho',
      salvo: 'salvo',
      fome: 'cuidado',
      higiene: 'cuidado',
      social: 'cuidado',
      mental: 'curiosidade',
      tedio: 'curiosidade',
      sonho: 'sonho'
    };
    const cat = mapCat[tipo];
    if (cat && Math.random() < 0.65) {
      const doLote = pegarFalaDoLote(cat);
      if (doLote) return doLote;
    }
    return falar(tipo);
  }

  function registrarEventoDiario(tipo, peso, texto) {
    const hoje = hojeStr();
    const doDia = diary.events.filter((e) => {
      const d = new Date(e.ts || 0);
      const iso = d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
      return iso === hoje;
    });
    if (doDia.length >= 30 && peso < 4) return;
    diary.events.push({ ts: Date.now(), tipo: String(tipo), peso: Number(peso) || 1, texto: String(texto || '').slice(0, 120) });
    if (diary.events.length > 220) diary.events = diary.events.slice(-220);
    saveDiary();
  }

  function atualizarFatosOffline() {
    const fatos = new Set(diary.facts || []);
    const jogos = Object.entries(diary.gameCounts || {}).sort((a, b) => b[1] - a[1]);
    if (jogos.length && jogos[0][1] >= 2) {
      diary.favoriteGame = jogos[0][0];
      for (const f of Array.from(fatos)) if (f.startsWith('Jogo favorito:')) fatos.delete(f);
      fatos.add('Jogo favorito: ' + jogos[0][0] + ' (' + jogos[0][1] + 'x)');
    }
    const rel = nivelRelacionamento();
    for (const f of Array.from(fatos)) if (f.startsWith('Vínculo:')) fatos.delete(f);
    fatos.add('Vínculo: ' + rel.label.replace(/^[^\wÀ-ÿ]+\s*/, '') + ' (dia ' + idadeEmDias() + ')');
    const hr = new Date().getHours();
    if (hr >= 22 || hr < 5) fatos.add('Usuário costuma estudar ou anotar de noite');
    diary.facts = Array.from(fatos).slice(-5);
  }

  async function compactarDiarioSeNecessario(usarIA) {
    const agora = Date.now();
    const SETE_DIAS = 7 * 86400000;
    const TRINTA_DIAS = 30 * 86400000;
    const antigos = diary.events.filter((e) => (agora - (e.ts || 0)) > SETE_DIAS);
    if (!antigos.length) return;

    const contagem = {};
    for (const ev of antigos) contagem[ev.tipo] = (contagem[ev.tipo] || 0) + 1;
    const pesados = antigos.filter((e) => (e.peso || 1) >= 4).slice(-2).map((e) => e.texto);
    let textoResumo = Object.entries(contagem).map(([k, v]) => k + ': ' + v + 'x').join(', ');
    if (pesados.length) textoResumo += ' | Marcos: ' + pesados.join('; ');

    if (usarIA && state.aiPerms && state.aiPerms.espontanea === 'on' && typeof SEI.askAI === 'function' && navigator.onLine) {
      try {
        const amostra = antigos.slice(-12).map((e) => '- ' + e.texto).join('\n');
        const r = await chamarIASegura('Resuma em 2 frases curtas a semana do pet:\n' + amostra, 'Resuma em português em no máximo 180 caracteres.');
        if (r) textoResumo = r.slice(0, 220);
      } catch (e) {}
    }

    diary.weeklySummaries.push({ week: hojeStr(), text: textoResumo, ts: agora });
    diary.weeklySummaries = diary.weeklySummaries.filter((w) => (agora - (w.ts || 0)) <= TRINTA_DIAS).slice(-4);
    diary.events = diary.events.filter((e) => (agora - (e.ts || 0)) <= SETE_DIAS);

    for (const p of pesados) {
      if (!diary.facts.includes(p)) diary.facts.push(p.slice(0, 75));
    }
    atualizarFatosOffline();
    state.lastDiaryCompactAt = agora;
    saveDiary();
    saveState();
  }

  async function gerarNotaDiarioDoPet() {
    if (typeof SEI.createNote !== 'function') {
      SEI.notify('⚠️ API SEI.createNote indisponível.');
      return;
    }
    atualizarFatosOffline();
    const humor = calcularHumor();
    const rel = nivelRelacionamento();
    const asp = getAspiracao(state.aspiration);
    const fase = typeof getFaseVida === 'function' ? getFaseVida() : { label: '🌱 Filhote' };
    const tracosTxt = (state.specialTraits || []).map((id) => { const t = getTraco(id); return t ? t.label : ''; }).filter(Boolean).join(', ') || 'Nenhum';
    const moodTxt = (state.moodlets || []).map((m) => { const d = getMoodletDef(m.id); return d ? (d.emoji + ' ' + d.label) : ''; }).filter(Boolean).join(', ') || 'Estável';
    const recentes = diary.events.slice(-12);
    let reflexao = 'Dia ' + idadeEmDias() + ' juntos! Hoje estou ' + humor.label + ' e nossa amizade está no nível ' + rel.label + '.';

    if (typeof SEI.askAI === 'function' && navigator.onLine) {
      try {
        const resumoEv = recentes.map((e) => '- ' + e.texto).join('\n') || '- Um dia tranquilo no SEI';
        const r = await chamarIASegura(
          'Escreva uma página curta de diário (1 parágrafo de até 4 linhas) em primeira pessoa sobre como foi nosso dia:\n' + resumoEv,
          personaSystem()
        );
        if (r) reflexao = r;
      } catch (e) {}
    }

    const memLines = (brain.memories || []).slice(-8).map((m) => '- ' + m.text);
    const linhas = [
      '# 📓 Diário de ' + state.name + ' — ' + hojeStr(),
      '',
      '> ' + reflexao,
      '',
      '## 📊 Estado & Evolução',
      '- **Fase:** ' + fase.label + ' · **Humor:** ' + humor.label + ' · **Moodlets:** ' + moodTxt,
      '- **Vínculo:** ' + rel.label + ' (' + Math.round(state.affinity) + '/100) · **Aspiração:** ' + asp.label,
      '- **Traços:** ' + tracosTxt,
      '- **Idade:** ' + idadeEmDias() + ' dia(s) · **Streak:** 🔥 ' + (state.streak || 0) + ' · **Moedas:** 🪙 ' + (state.coins || 0),
      brain.lastDream ? ('- **Último sonho:** ' + brain.lastDream) : '',
      '',
      '## 🧠 Memórias Aprendidas',
      memLines.length ? memLines.join('\n') : '- *(aprendendo mais sobre você...)*',
      '',
      '## 📝 Últimos Acontecimentos',
      recentes.length ? recentes.map((e) => '- ' + e.texto).join('\n') : '- *(nenhum evento registrado ainda)*',
      '',
      '#diario-do-pet'
    ].filter((x) => x !== null);

    await SEI.createNote({
      title: 'Diário de ' + state.name + ' (' + hojeStr() + ')',
      content: linhas.join('\n'),
      tags: ['diario-do-pet'],
      open: true
    });
    state.lastWeeklyNoteAt = Date.now();
    saveState();
    SEI.notify('📓 Diário de ' + state.name + ' salvo como nova nota!');
  }

  function descreverPersonaCompleta() {
    const arq = getArquetipo(state.personality);
    const asp = getAspiracao(state.aspiration);
    const tracos = (state.specialTraits || []).map((id) => {
      const t = getTraco(id);
      return t ? t.iaDesc : '';
    }).filter(Boolean);
    const likes = state.likes || sortearGostos();
    const fav = getComida(likes.favFood);
    const hate = getComida(likes.hateFood);
    const mania = getMania(likes.mania);
    const favAct = getAtividadeGosto(likes.favActivity);
    return [
      'Arquétipo: ' + arq.desc + '.',
      tracos.length ? ('Traços: ' + tracos.join('; ') + '.') : '',
      'Aspiração: ' + asp.iaDesc + '.',
      'Gostos: ama ' + fav.label + ', detesta ' + hate.label + ', ' + mania.iaDesc + ', ' + favAct.iaDesc + '.'
    ].filter(Boolean).join(' ');
  }

  function personaSystem() {
    const esp = getEspecie(state.species);
    const humor = calcularHumor();
    const rel = nivelRelacionamento();
    const fase = typeof getFaseVida === 'function' ? getFaseVida() : { label: 'Filhote' };
    const climaTxt = typeof getClimaAtual === 'function' ? getClimaAtual().label : '';
    const topSkillTxt = typeof resumoSkillsIA === 'function' ? resumoSkillsIA() : '';
    const moodList = (state.moodlets || []).map((m) => {
      const d = getMoodletDef(m.id);
      return d ? d.label : '';
    }).filter(Boolean).join(', ');
    const whim = garantirWhimAtivo();

    const brainMem = (brain.memories || []).slice(-6).map((m) => m.text).join('; ');
    const fatosTxt = (diary.facts || []).slice(-4).join('; ');
    const ultSemana = (diary.weeklySummaries || []).slice(-1)[0];
    const rec3 = (diary.events || []).slice(-3);
    const memTxt = rec3.map((e) => e.texto).join(' | ').slice(0, 220);

    return [
      'Você é ' + state.name + ', mascote ' + esp.nome + ' (' + fase.label + ', dia ' + idadeEmDias() + ') no app SEI.',
      descreverPersonaCompleta(),
      topSkillTxt ? ('Habilidades: ' + topSkillTxt + '.') : '',
      'Vínculo com o usuário: ' + rel.label + ' (seja ' + rel.iaTom + '). Período: ' + (ehNoite() ? 'noite' : 'dia') + (climaTxt ? (' · Clima: ' + climaTxt) : '') + '.',
      'Humor dominante: ' + humor.label + ' (' + humor.tom + ').' + (moodList ? (' Emoções ativas: ' + moodList + '.') : ''),
      whim ? ('Vontade atual: ' + whim.text + '.') : '',
      brainMem ? ('O que você lembra sobre o usuário: ' + brainMem.slice(0, 280) + '.') : '',
      fatosTxt ? ('Fatos: ' + fatosTxt.slice(0, 160) + '.') : '',
      ultSemana && ultSemana.text ? ('Semana passada: ' + String(ultSemana.text).slice(0, 130) + '.') : '',
      memTxt ? ('Recente: ' + memTxt + '.') : '',
      'Responda em português, com personalidade viva, natural e carismática.'
    ].filter(Boolean).join(' ');
  }

  function aiOpts() {
    const custom = String(state.aiModeloCustom || '').trim();
    return custom ? { model: custom } : {};
  }

  async function chamarIASegura(prompt, systemStr) {
    if (typeof SEI.askAI !== 'function' || !navigator.onLine) return null;
    const sys = systemStr || personaSystem();
    const extra = aiOpts();
    try {
      const r = await SEI.askAI(prompt, Object.assign({ system: sys }, extra));
      if (r && String(r).trim()) return String(r).trim();
    } catch (e1) {
      if (extra.model) {
        try {
          const r2 = await SEI.askAI(prompt, { system: sys });
          if (r2 && String(r2).trim()) return String(r2).trim();
        } catch (e2) {}
      }
    }
    return null;
  }

  // ============================================================
  // MÓDULO 13: SINTETIZADOR WEB AUDIO 8-BIT (ZERO ARQUIVOS EXTERNOS)
  // ============================================================
  let _petAudioCtx = null;

  function _getAudioCtx() {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    if (!_petAudioCtx || _petAudioCtx.state === 'closed') {
      _petAudioCtx = new AC();
    }
    if (_petAudioCtx.state === 'suspended') {
      _petAudioCtx.resume().catch(() => {});
    }
    return _petAudioCtx;
  }

  function _tone(ctxA, freq, startOffset, dur, type, vol, slideTo) {
    const t0 = ctxA.currentTime + startOffset;
    const osc = ctxA.createOscillator();
    const gain = ctxA.createGain();
    osc.type = type || 'sine';
    osc.frequency.setValueAtTime(freq, t0);
    if (slideTo) osc.frequency.exponentialRampToValueAtTime(Math.max(40, slideTo), t0 + dur);
    gain.gain.setValueAtTime(0.0001, t0);
    gain.gain.linearRampToValueAtTime(vol, t0 + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    osc.connect(gain);
    gain.connect(ctxA.destination);
    osc.start(t0);
    osc.stop(t0 + dur + 0.02);
  }

  function playSfx(kind) {
    if (state.soundMode === 'off') return;
    try {
      const ctxA = _getAudioCtx();
      if (!ctxA) return;
      const v = state.soundMode === 'normal' ? 0.13 : 0.055;

      if (kind === 'pet') {
        _tone(ctxA, 520, 0, 0.11, 'sine', v, 680);
        _tone(ctxA, 660, 0.09, 0.13, 'sine', v * 0.9, 820);
      } else if (kind === 'tickle') {
        _tone(ctxA, 620, 0, 0.07, 'triangle', v, 860);
        _tone(ctxA, 740, 0.08, 0.07, 'triangle', v, 980);
        _tone(ctxA, 820, 0.16, 0.09, 'triangle', v, 1080);
      } else if (kind === 'eat') {
        _tone(ctxA, 260, 0, 0.07, 'square', v * 0.55, 180);
        _tone(ctxA, 310, 0.09, 0.07, 'square', v * 0.55, 200);
        _tone(ctxA, 360, 0.18, 0.08, 'triangle', v * 0.7, 460);
      } else if (kind === 'drink') {
        _tone(ctxA, 380, 0, 0.09, 'sine', v, 560);
        _tone(ctxA, 460, 0.1, 0.11, 'sine', v, 720);
      } else if (kind === 'bath') {
        _tone(ctxA, 500, 0, 0.08, 'sine', v, 840);
        _tone(ctxA, 680, 0.09, 0.08, 'sine', v, 1020);
        _tone(ctxA, 820, 0.18, 0.1, 'sine', v, 1240);
      } else if (kind === 'bubble') {
        _tone(ctxA, 520 + Math.random() * 280, 0, 0.06, 'sine', v * 0.75, 1180);
      } else if (kind === 'grump') {
        _tone(ctxA, 220, 0, 0.13, 'sawtooth', v * 0.6, 130);
        _tone(ctxA, 170, 0.13, 0.15, 'sawtooth', v * 0.55, 100);
      } else if (kind === 'dizzy') {
        _tone(ctxA, 580, 0, 0.1, 'sine', v, 340);
        _tone(ctxA, 340, 0.1, 0.1, 'sine', v, 620);
        _tone(ctxA, 620, 0.2, 0.14, 'sine', v, 280);
      } else if (kind === 'startle') {
        _tone(ctxA, 320, 0, 0.08, 'square', v * 0.7, 940);
      } else if (kind === 'idea') {
        _tone(ctxA, 659, 0, 0.08, 'triangle', v);
        _tone(ctxA, 880, 0.08, 0.1, 'triangle', v);
        _tone(ctxA, 1319, 0.17, 0.22, 'sine', v);
      } else if (kind === 'coin') {
        _tone(ctxA, 988, 0, 0.07, 'square', v * 0.65);
        _tone(ctxA, 1319, 0.07, 0.18, 'square', v * 0.65);
      } else if (kind === 'win' || kind === 'whim') {
        _tone(ctxA, 523, 0, 0.09, 'triangle', v);
        _tone(ctxA, 659, 0.09, 0.09, 'triangle', v);
        _tone(ctxA, 784, 0.18, 0.09, 'triangle', v);
        _tone(ctxA, 1046, 0.27, 0.22, 'triangle', v);
      } else if (kind === 'music') {
        [392, 494, 587, 659, 587, 784].forEach((f, idx) => {
          _tone(ctxA, f, idx * 0.11, 0.14, 'triangle', v);
        });
      } else if (kind === 'heal') {
        _tone(ctxA, 440, 0, 0.12, 'sine', v, 660);
        _tone(ctxA, 660, 0.12, 0.18, 'sine', v, 880);
      } else {
        _tone(ctxA, 540, 0, 0.05, 'sine', v * 0.7);
      }
    } catch (e) {}
  }

  function cleanupAudio() {
    try {
      if (_petAudioCtx && _petAudioCtx.state !== 'closed') {
        _petAudioCtx.close();
      }
    } catch (e) {}
    _petAudioCtx = null;
  }

  // ============================================================
  // MÓDULO 14: CSS ZERO-DEBT v5.0.2, DOM FLUTUANTE E MENU RÁPIDO
  // ============================================================
  function cleanupDOM() {
    [STYLE_ID, ROOT_ID, MODAL_ID, GAME_ID, MENU_ID, AI_ID, BATH_ID].forEach((id) => {
      const el = document.getElementById(id);
      if (el) el.remove();
    });
  }
  cleanupDOM();

  const styleEl = document.createElement('style');
  styleEl.id = STYLE_ID;
  styleEl.textContent = [
    '#' + ROOT_ID + ' { position: fixed; z-index: 48; user-select: none; touch-action: none; display: flex; flex-direction: column; align-items: center; font-family: inherit; transition: left 0.28s ease-out; }',
    '#' + ROOT_ID + '.dragging { transition: none !important; }',
    '#' + ROOT_ID + '[hidden] { display: none !important; }',
    '.sei-pet-thought { background: var(--panel); color: var(--text); border: 1px dashed var(--accent); border-radius: 999px; padding: 3px 9px; font-size: 11px; margin-bottom: 4px; box-shadow: 0 2px 8px rgba(0,0,0,0.16); pointer-events: none; animation: seiPetPop 0.2s ease-out; white-space: nowrap; }',
    '.sei-pet-thought[hidden] { display: none !important; }',
    '.sei-pet-bubble { background: var(--panel); color: var(--text); border: 1px solid var(--border); border-radius: 10px; padding: 6px 10px; font-size: 12px; line-height: 1.35; max-width: 235px; margin-bottom: 6px; box-shadow: 0 4px 12px rgba(0,0,0,0.18); text-align: center; word-wrap: break-word; pointer-events: none; animation: seiPetPop 0.2s ease-out; }',
    '.sei-pet-confirm { display: flex; gap: 6px; flex-wrap: wrap; justify-content: center; margin-bottom: 6px; animation: seiPetPop 0.2s ease-out; background: var(--panel); border: 1px solid var(--border); border-radius: 10px; padding: 6px 8px; box-shadow: 0 4px 12px rgba(0,0,0,0.18); max-width: 245px; }',
    '.sei-pet-confirm[hidden] { display: none !important; }',
    '.sei-pet-confirm button { border-radius: 8px; padding: 6px 9px; font-size: 11.5px; cursor: pointer; border: 1px solid var(--border); background: var(--bg-soft); color: var(--text); }',
    '.sei-pet-confirm button.sim { background: var(--accent); color: var(--accent-contrast); border-color: var(--accent); }',
    '.sei-pet-canvas-wrap { position: relative; cursor: grab; padding: 4px; border-radius: 12px; transition: transform 0.12s; }',
    '.sei-pet-canvas-wrap:active { cursor: grabbing; transform: scale(0.95); }',
    '.sei-pet-canvas-wrap.peeking-right { transform: translateX(26px); opacity: 0.92; }',
    '.sei-pet-canvas-wrap.peeking-left { transform: translateX(-26px); opacity: 0.92; }',
    '.sei-pet-canvas { display: block; image-rendering: pixelated; image-rendering: crisp-edges; }',
    '.sei-pet-fly-food { position: absolute; left: 50%; top: -22px; transform: translate(-50%, 0); font-size: 24px; pointer-events: none; z-index: 5; animation: seiPetFlyFood 0.65s ease-in forwards; }',
    '.sei-pet-fly-food[hidden] { display: none !important; }',
    '.sei-pet-mini-menu { position: absolute; right: -4px; bottom: -4px; width: 22px; height: 22px; border-radius: 50%; border: 1px solid var(--border); background: var(--panel); color: var(--text); font-size: 11px; cursor: pointer; display: flex; align-items: center; justify-content: center; box-shadow: 0 2px 6px rgba(0,0,0,0.25); padding: 0; }',
    '.sei-pet-mini-menu:hover { border-color: var(--accent); color: var(--accent); }',
    '.sei-pet-coin-badge { display: inline-flex; align-items: center; gap: 4px; padding: 3px 9px; border-radius: 999px; background: rgba(245,158,11,0.16); border: 1px solid rgba(245,158,11,0.5); color: var(--text); font-size: 12px; font-weight: 700; white-space: nowrap; }',
    '.sei-pet-menu-card { max-width: 380px; width: 96vw; max-height: 89dvh; overflow-y: auto; }',
    '.sei-pet-menu-header { display: flex; justify-content: space-between; align-items: center; gap: 6px; margin-bottom: 6px; }',
    '.sei-pet-menu-title { font-size: 14.5px; font-weight: 700; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }',
    '.sei-pet-header-right { display: flex; align-items: center; gap: 6px; flex-shrink: 0; }',
    '.sei-pet-mood-row { display: flex; gap: 6px; flex-wrap: wrap; font-size: 11.5px; color: var(--muted); margin-bottom: 6px; }',
    '.sei-pet-moodlets-row { display: flex; gap: 5px; flex-wrap: wrap; margin-bottom: 7px; }',
    '.sei-pet-moodlet-chip { font-size: 10.5px; padding: 3px 7px; border-radius: 999px; border: 1px solid var(--border); background: var(--bg); color: var(--text); white-space: nowrap; }',
    '.sei-pet-moodlet-chip.pos { border-color: var(--ok); background: rgba(22,163,74,0.13); }',
    '.sei-pet-moodlet-chip.neg { border-color: var(--danger); background: rgba(224,69,94,0.13); }',
    '.sei-pet-whim-box { display: flex; justify-content: space-between; align-items: center; gap: 8px; padding: 7px 9px; border-radius: 9px; border: 1px dashed var(--accent); background: var(--hover); font-size: 11.5px; margin-bottom: 8px; }',
    '.sei-pet-whim-rw { font-weight: 700; white-space: nowrap; font-size: 11px; color: var(--accent); }',
    '.sei-pet-menu-stats { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 6px; padding: 8px; background: var(--bg-soft); border-radius: 9px; margin-bottom: 8px; }',
    '.sei-pet-stat-pill { display: flex; flex-direction: column; align-items: center; gap: 1px; padding: 4px 2px; border-radius: 6px; background: var(--panel); border: 1px solid var(--border); min-width: 0; }',
    '.sei-pet-stat-pill.baixo { border-color: var(--danger); }',
    '.sei-pet-stat-pill .emoji { font-size: 14px; }',
    '.sei-pet-stat-pill .val { font-weight: 700; font-size: 12px; }',
    '.sei-pet-stat-pill .lbl { font-size: 9px; color: var(--muted); text-transform: uppercase; }',
    '.sei-pet-food-tray { padding: 8px; border-radius: 9px; border: 1px solid var(--border); background: var(--bg); margin-bottom: 8px; }',
    '.sei-pet-food-tray[hidden] { display: none !important; }',
    '.sei-pet-food-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 6px; margin-top: 6px; }',
    '.sei-pet-food-btn { display: flex; flex-direction: column; align-items: flex-start; gap: 2px; padding: 7px 8px; border-radius: 8px; border: 1px solid var(--border); background: var(--bg-soft); color: var(--text); cursor: pointer; text-align: left; min-width: 0; width: 100%; }',
    '.sei-pet-food-btn:hover:not(:disabled) { border-color: var(--accent); background: var(--hover); }',
    '.sei-pet-food-btn:disabled { opacity: 0.45; cursor: not-allowed; }',
    '.sei-pet-food-top { display: flex; justify-content: space-between; align-items: center; width: 100%; gap: 4px; font-size: 12px; font-weight: 600; }',
    '.sei-pet-food-desc { font-size: 10px; color: var(--muted); line-height: 1.25; }',
    '.sei-pet-menu-grid { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); gap: 6px; }',
    '.sei-pet-menu-btn { background: var(--bg-soft); color: var(--text); border: 1px solid var(--border); border-radius: 8px; padding: 9px 10px; font-size: 12.5px; text-align: left; cursor: pointer; display: flex; align-items: center; gap: 6px; width: 100%; min-width: 0; }',
    '.sei-pet-menu-btn:hover { background: var(--hover); border-color: var(--accent); }',
    '.sei-pet-menu-btn.alerta { border-color: var(--danger); background: rgba(224,69,94,0.14); font-weight: 600; }',
    '.sei-pet-menu-btn.destaque { border-color: var(--accent); background: var(--hover); font-weight: 600; }',
    '.sei-pet-bath-pad { position: relative; width: 220px; height: 200px; margin: 10px auto; border-radius: 16px; border: 2px dashed var(--accent); background: linear-gradient(180deg, rgba(56,189,248,0.12), rgba(45,212,191,0.18)); display: flex; align-items: center; justify-content: center; touch-action: none; user-select: none; overflow: hidden; cursor: crosshair; }',
    '.sei-pet-bath-bubble { position: absolute; font-size: 20px; pointer-events: none; animation: seiPetPop 0.25s ease-out; }',
    '.sei-pet-ai-header { display: flex; justify-content: space-between; align-items: center; gap: 6px; margin-bottom: 6px; }',
    '.sei-pet-ai-title { font-size: 15px; font-weight: 700; }',
    '.sei-pet-ai-quick { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); gap: 6px; margin-bottom: 8px; }',
    '.sei-pet-ai-qbtn { background: var(--bg-soft); color: var(--text); border: 1px solid var(--border); border-radius: 8px; padding: 8px 7px; font-size: 11.5px; cursor: pointer; display: flex; align-items: center; justify-content: center; gap: 4px; min-width: 0; }',
    '.sei-pet-ai-qbtn:hover:not(:disabled) { background: var(--hover); border-color: var(--accent); }',
    '.sei-pet-ai-qbtn:disabled { opacity: 0.5; cursor: wait; }',
    '.sei-pet-ai-custom textarea { width: 100%; padding: 8px; border-radius: 8px; border: 1px solid var(--border); background: var(--bg); color: var(--text); font-size: 12.5px; font-family: inherit; resize: vertical; min-height: 52px; box-sizing: border-box; }',
    '.sei-pet-ai-history { max-height: 235px; overflow-y: auto; display: flex; flex-direction: column; gap: 7px; margin-top: 8px; }',
    '.sei-pet-ai-entry { padding: 9px; background: var(--bg-soft); border-radius: 8px; border-left: 3px solid var(--accent); font-size: 12px; line-height: 1.42; }',
    '.sei-pet-ai-prompt { color: var(--muted); font-size: 11px; margin-bottom: 4px; display: flex; justify-content: space-between; gap: 6px; }',
    '.sei-pet-ai-response { color: var(--text); white-space: pre-wrap; word-wrap: break-word; }',
    '.sei-pet-ai-actions { display: flex; gap: 6px; flex-wrap: wrap; margin-top: 6px; }',
    '.sei-pet-mem-item { display: flex; justify-content: space-between; align-items: center; gap: 8px; padding: 7px 9px; border-radius: 8px; border: 1px solid var(--border); background: var(--bg); font-size: 11.5px; }',
    '.sei-pet-skill-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 6px; margin-top: 6px; }',
    '.sei-pet-skill-card { padding: 7px 8px; border-radius: 8px; border: 1px solid var(--border); background: var(--bg); font-size: 11px; min-width: 0; }',
    '.sei-pet-grid { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 6px; margin-top: 4px; }',
    '.sei-pet-color-row { display: flex; gap: 7px; flex-wrap: wrap; margin-top: 6px; }',
    '.sei-pet-swatch { width: 26px; height: 26px; border-radius: 50%; border: 2px solid var(--border); cursor: pointer; padding: 0; }',
    '.sei-pet-swatch.ativo { border-color: var(--text); transform: scale(1.14); box-shadow: 0 0 0 2px var(--accent); }',
    '.sei-pet-edit-bar { display: flex; justify-content: space-between; align-items: center; gap: 8px; margin-top: 6px; padding: 6px 8px; border-radius: 8px; background: var(--bg); border: 1px solid var(--border); font-size: 11.5px; }',
    '.sei-pet-edit-bar[hidden] { display: none !important; }',
    '.sei-pet-ficha { background: var(--bg); border: 1px solid var(--border); border-radius: 9px; padding: 9px 10px; font-size: 11.5px; line-height: 1.5; color: var(--text); margin-bottom: 8px; }',
    '.sei-pet-shop-list { display: flex; flex-direction: column; gap: 7px; margin-top: 6px; }',
    '.sei-pet-shop-card { display: flex; justify-content: space-between; align-items: center; gap: 8px; padding: 9px 10px; border-radius: 9px; border: 1px solid var(--border); background: var(--bg); }',
    '.sei-pet-shop-card.ativo { border-color: var(--ok); background: rgba(22,163,74,0.08); }',
    '.sei-pet-shop-card.desgaste { border-color: var(--warn, #f59e0b); background: rgba(245,158,11,0.1); }',
    '.sei-pet-shop-info { min-width: 0; flex: 1; }',
    '.sei-pet-shop-name { font-size: 12.5px; font-weight: 700; color: var(--text); }',
    '.sei-pet-shop-desc { font-size: 10.5px; color: var(--muted); line-height: 1.3; margin-top: 2px; }',
    '.sei-pet-shop-btn { flex-shrink: 0; padding: 6px 10px; border-radius: 8px; font-size: 11.5px; font-weight: 600; cursor: pointer; border: 1px solid var(--border); background: var(--bg-soft); color: var(--text); white-space: nowrap; }',
    '.sei-pet-shop-btn.prim { background: var(--accent); color: var(--accent-contrast); border-color: var(--accent); }',
    '.sei-pet-shop-btn:disabled { opacity: 0.45; cursor: not-allowed; }',
    '#' + MODAL_ID + ' .modal-card > *, #' + MENU_ID + ' .modal-card > *, #' + AI_ID + ' .modal-card > *, #' + GAME_ID + ' .modal-card > *, #' + BATH_ID + ' .modal-card > * { flex-shrink: 0; }',
    '.sei-pet-tabs { display: flex; flex-wrap: wrap; gap: 5px; margin-bottom: 4px; border-bottom: 1px solid var(--border); padding-bottom: 8px; flex-shrink: 0; }',
    '.sei-pet-tab { flex: 1 1 auto; min-width: 66px; background: var(--bg); color: var(--muted); border: 1px solid var(--border); border-radius: 8px; padding: 7px 5px; font-size: 11.5px; line-height: 1.2; cursor: pointer; text-align: center; white-space: nowrap; }',
    '.sei-pet-tab.ativo { background: var(--accent); color: var(--accent-contrast); border-color: var(--accent); font-weight: 600; }',
    '.sei-pet-tabpanel { display: block; flex-shrink: 0; padding-bottom: 4px; }',
    '.sei-pet-tabpanel[hidden] { display: none !important; }',
    '.sei-pet-bar-wrap { margin-bottom: 8px; }',
    '.sei-pet-bar-label { display: flex; justify-content: space-between; font-size: 12px; color: var(--muted); margin-bottom: 3px; }',
    '.sei-pet-bar { height: 9px; background: var(--bg); border: 1px solid var(--border); border-radius: 6px; overflow: hidden; }',
    '.sei-pet-bar-fill { height: 100%; border-radius: 5px; transition: width 0.3s; }',
    '.sei-pet-hint { font-size: 11px; color: var(--muted); line-height: 1.4; }',
    '.sei-pet-select { width: 100%; padding: 7px 8px; border-radius: 8px; border: 1px solid var(--border); background: var(--bg); color: var(--text); font-size: 12px; box-sizing: border-box; }',
    '.sei-pet-mission { display: flex; justify-content: space-between; align-items: center; gap: 8px; padding: 8px 10px; border: 1px solid var(--border); border-radius: 8px; background: var(--bg); margin-bottom: 6px; font-size: 12px; }',
    '.sei-pet-mission.ok { border-color: var(--ok); background: rgba(22,163,74,0.12); }',
    '.sei-pet-dpad { display: grid; grid-template-columns: repeat(3, 1fr); gap: 6px; max-width: 190px; margin: 10px auto 0; }',
    '.sei-pet-dpad button { aspect-ratio: 1; background: var(--bg-soft); border: 1px solid var(--border); border-radius: 8px; font-size: 18px; cursor: pointer; color: var(--text); padding: 0; touch-action: manipulation; }',
    '.sei-pet-dpad button:active:not(:disabled) { background: var(--accent); color: var(--accent-contrast); }',
    '.sei-pet-dpad button.empty { visibility: hidden; }',
    '.sei-pet-game-canvas { display: block; margin: 0 auto; background: var(--bg); border: 1px solid var(--border); border-radius: 8px; max-width: 100%; touch-action: none; }',
    '.sei-pet-sudoku-grid { display: grid; grid-template-columns: repeat(9, 1fr); gap: 1px; background: var(--border); border: 2px solid var(--text); border-radius: 4px; max-width: 330px; margin: 0 auto; aspect-ratio: 1; }',
    '.sei-pet-sudoku-cell { background: var(--bg); border: none; aspect-ratio: 1; font-size: 14px; font-weight: 600; text-align: center; cursor: pointer; color: var(--text); padding: 0; min-width: 0; }',
    '.sei-pet-sudoku-cell.given { color: var(--muted); cursor: default; font-weight: 700; }',
    '.sei-pet-sudoku-cell.selected { background: var(--accent); color: var(--accent-contrast); }',
    '.sei-pet-sudoku-cell.error { background: var(--danger); color: #fff; }',
    '.sei-pet-sudoku-cell:nth-child(9n+3), .sei-pet-sudoku-cell:nth-child(9n+6) { border-right: 2px solid var(--text); }',
    '.sei-pet-sudoku-cell:nth-child(n+19):nth-child(-n+27), .sei-pet-sudoku-cell:nth-child(n+46):nth-child(-n+54) { border-bottom: 2px solid var(--text); }',
    '.sei-pet-sudoku-pad { display: grid; grid-template-columns: repeat(5, 1fr); gap: 4px; margin-top: 8px; }',
    '.sei-pet-sudoku-pad button { padding: 8px; background: var(--bg-soft); border: 1px solid var(--border); border-radius: 6px; cursor: pointer; color: var(--text); font-size: 14px; font-weight: 600; }',
    '.sei-pet-ws-grid { display: grid; gap: 2px; max-width: 310px; margin: 0 auto; background: var(--border); border: 2px solid var(--text); border-radius: 4px; aspect-ratio: 1; user-select: none; touch-action: manipulation; }',
    '.sei-pet-ws-cell { background: var(--bg); aspect-ratio: 1; font-size: 11px; font-weight: 600; color: var(--text); display: flex; align-items: center; justify-content: center; cursor: pointer; }',
    '.sei-pet-ws-cell.found { background: var(--accent); color: var(--accent-contrast); }',
    '.sei-pet-ws-cell.selected { background: var(--hover); }',
    '.sei-pet-ws-words { display: flex; flex-wrap: wrap; gap: 5px; margin-top: 8px; justify-content: center; }',
    '.sei-pet-ws-word { font-size: 11px; padding: 3px 8px; background: var(--bg-soft); border: 1px solid var(--border); border-radius: 6px; color: var(--text); }',
    '.sei-pet-ws-word.found { background: var(--accent); color: var(--accent-contrast); text-decoration: line-through; }',
    '.sei-pet-quiz-question { font-size: 13px; font-weight: 600; margin-bottom: 9px; padding: 10px 11px; background: var(--bg-soft); border-radius: 8px; color: var(--text); line-height: 1.45; white-space: pre-line; }',
    '.sei-pet-quiz-options { display: flex; flex-direction: column; gap: 6px; }',
    '.sei-pet-quiz-option { padding: 9px 11px; background: var(--bg-soft); border: 1px solid var(--border); border-radius: 8px; cursor: pointer; text-align: left; font-size: 12.5px; color: var(--text); line-height: 1.35; }',
    '.sei-pet-quiz-option:hover:not(:disabled) { background: var(--hover); border-color: var(--accent); }',
    '.sei-pet-quiz-option.correct { background: var(--ok); color: #fff; border-color: var(--ok); }',
    '.sei-pet-quiz-option.wrong { background: var(--danger); color: #fff; border-color: var(--danger); }',
    '.sei-pet-ttt-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 6px; max-width: 230px; margin: 8px auto; }',
    '.sei-pet-ttt-cell { aspect-ratio: 1; font-size: 38px; background: var(--bg-soft); border: 1px solid var(--border); border-radius: 8px; cursor: pointer; color: var(--text); padding: 0; }',
    '.sei-pet-2048-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 6px; max-width: 290px; margin: 0 auto; padding: 6px; background: var(--bg-soft); border-radius: 8px; aspect-ratio: 1; }',
    '.sei-pet-2048-cell { display: flex; align-items: center; justify-content: center; font-size: 18px; font-weight: 800; background: var(--bg); border-radius: 6px; transition: background 0.15s; }',
    '.sei-pet-mine-grid { display: grid; grid-template-columns: repeat(8, minmax(0, 1fr)); gap: 2px; max-width: 310px; margin: 0 auto; }',
    '.sei-pet-mine-cell { aspect-ratio: 1; border: 1px solid var(--border); border-radius: 4px; background: var(--bg-soft); color: var(--text); font-weight: 700; font-size: 13px; cursor: pointer; padding: 0; }',
    '.sei-pet-mine-cell.open { background: var(--bg); cursor: default; }',
    '.sei-pet-mine-cell.boom { background: var(--danger); color: #fff; }',
    '.sei-pet-lo-grid { display: grid; grid-template-columns: repeat(5, minmax(0, 1fr)); gap: 6px; max-width: 260px; margin: 10px auto; }',
    '.sei-pet-lo-cell { aspect-ratio: 1; border-radius: 9px; border: 1px solid var(--border); background: var(--bg); cursor: pointer; transition: transform 0.1s, background 0.15s; }',
    '.sei-pet-lo-cell.on { background: var(--accent); border-color: var(--accent); box-shadow: 0 0 12px var(--hover); }',
    '.sei-pet-simon-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; max-width: 240px; margin: 10px auto; }',
    '.sei-pet-simon-btn { aspect-ratio: 1; border-radius: 14px; border: 2px solid var(--border); opacity: 0.62; cursor: pointer; transition: opacity 0.12s, transform 0.12s; }',
    '.sei-pet-simon-btn.lit { opacity: 1; transform: scale(1.04); box-shadow: 0 0 18px currentColor; }',
    '.sei-pet-kb { display: flex; flex-wrap: wrap; gap: 4px; justify-content: center; margin-top: 10px; }',
    '.sei-pet-kb button { min-width: 28px; height: 32px; border-radius: 6px; border: 1px solid var(--border); background: var(--bg-soft); color: var(--text); font-weight: 700; font-size: 12px; cursor: pointer; }',
    '.sei-pet-kb button:disabled { opacity: 0.35; cursor: default; }',
    '.sei-pet-react-pad { height: 165px; border-radius: 12px; border: 2px solid var(--border); display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 6px; cursor: pointer; font-weight: 700; font-size: 15px; user-select: none; margin: 8px 0; }',
    '.sei-pet-game-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 8px; }',
    '.sei-pet-game-title { font-size: 15px; font-weight: 700; }',
    '.sei-pet-game-body { min-height: 180px; }',
    '.sei-pet-game-status { text-align: center; font-size: 12.5px; color: var(--muted); margin: 8px 0; min-height: 18px; }',
    '.sei-pet-memory-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 7px; max-width: 300px; margin: 0 auto; }',
    '.sei-pet-memory-card { aspect-ratio: 1; font-size: 24px; background: var(--bg-soft); border: 1px solid var(--border); border-radius: 8px; cursor: pointer; color: var(--text); }',
    '.sei-pet-memory-card.flipped { background: var(--bg); }',
    '.sei-pet-memory-card.matched { background: var(--accent); color: var(--accent-contrast); opacity: 0.72; cursor: default; }',
    '.sei-pet-rps-arena { display: grid; grid-template-columns: 1fr auto 1fr; align-items: center; gap: 8px; margin: 10px 0; }',
    '.sei-pet-rps-fighter { display: flex; flex-direction: column; align-items: center; gap: 4px; padding: 12px 6px; border-radius: 12px; border: 2px solid var(--border); background: var(--bg); transition: border-color 0.2s, transform 0.15s; }',
    '.sei-pet-rps-fighter.win { border-color: var(--ok); background: rgba(22,163,74,0.12); }',
    '.sei-pet-rps-fighter.lose { border-color: var(--danger); background: rgba(224,69,94,0.12); }',
    '.sei-pet-rps-fighter.shake { animation: seiPetShake 0.35s ease-in-out infinite; }',
    '.sei-pet-rps-hand { font-size: 42px; line-height: 1; }',
    '.sei-pet-rps-choices { display: flex; gap: 10px; justify-content: center; margin: 12px 0; }',
    '.sei-pet-rps-btn { font-size: 30px; padding: 10px 15px; background: var(--bg-soft); border: 1px solid var(--border); border-radius: 14px; cursor: pointer; }',
    '.sei-pet-rps-btn:hover:not(:disabled) { border-color: var(--accent); background: var(--hover); }',
    '.sei-pet-rps-score { display: flex; justify-content: center; gap: 18px; font-size: 13px; color: var(--muted); }',
    '.sei-pet-setup-wrap { display: flex; flex-direction: column; gap: 8px; }',
    '.sei-pet-setup-grp { padding: 8px 9px; border-radius: 9px; border: 1px solid var(--border); background: var(--bg); }',
    '.sei-pet-setup-lbl { font-size: 11.5px; font-weight: 700; color: var(--muted); margin-bottom: 6px; display: flex; justify-content: space-between; align-items: center; }',
    '.sei-pet-setup-chips { display: flex; flex-wrap: wrap; gap: 5px; }',
    '.sei-pet-setup-chips .chip { padding: 5px 8px; font-size: 11.5px; }',
    '.sei-pet-hud-row { display: flex; flex-wrap: wrap; gap: 5px; justify-content: space-between; padding: 7px 9px; border-radius: 9px; background: var(--bg); border: 1px solid var(--border); font-size: 11.5px; font-weight: 700; margin-bottom: 8px; }',
    '.sei-pet-conn-grid { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 5px; margin: 8px 0; }',
    '.sei-pet-conn-tile { padding: 10px 4px; border-radius: 8px; border: 1px solid var(--border); background: var(--bg-soft); color: var(--text); font-size: 11px; font-weight: 700; text-align: center; cursor: pointer; word-break: break-word; min-height: 46px; display: flex; align-items: center; justify-content: center; }',
    '.sei-pet-conn-tile.sel { background: var(--accent); color: var(--accent-contrast); border-color: var(--accent); transform: scale(0.97); }',
    '.sei-pet-conn-solved { padding: 8px 10px; border-radius: 8px; margin-bottom: 5px; text-align: center; font-size: 11.5px; font-weight: 700; color: #0f172a; }',
    '.sei-pet-picross-wrap { display: grid; grid-template-columns: 44px repeat(5, 1fr); gap: 3px; max-width: 280px; margin: 8px auto; align-items: center; }',
    '.sei-pet-picross-clue { font-size: 11px; font-weight: 700; color: var(--muted); text-align: center; line-height: 1.15; }',
    '.sei-pet-picross-cell { aspect-ratio: 1; border-radius: 6px; border: 1px solid var(--border); background: var(--bg); cursor: pointer; font-weight: 800; font-size: 14px; color: var(--muted); display: flex; align-items: center; justify-content: center; padding: 0; }',
    '.sei-pet-picross-cell.fill { background: var(--accent); border-color: var(--accent); color: var(--accent-contrast); }',
    '.sei-pet-picross-cell.mark { background: var(--bg-soft); color: var(--danger); }',
    '.sei-pet-duel-cards { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 6px; margin: 8px 0; }',
    '.sei-pet-duel-card { display: flex; flex-direction: column; align-items: center; text-align: center; gap: 3px; padding: 9px 5px; border-radius: 10px; border: 1px solid var(--border); background: var(--bg-soft); color: var(--text); cursor: pointer; }',
    '.sei-pet-duel-card:hover:not(:disabled) { border-color: var(--accent); background: var(--hover); }',
    '.sei-pet-duel-card:disabled { opacity: 0.45; cursor: default; }',
    '.sei-pet-pad-row { display: flex; gap: 6px; justify-content: center; margin-top: 8px; }',
    '.sei-pet-pad-row button { flex: 1; padding: 11px 6px; border-radius: 9px; border: 1px solid var(--border); background: var(--bg-soft); color: var(--text); font-size: 16px; font-weight: 700; cursor: pointer; touch-action: manipulation; }',
    '.sei-pet-pad-row button:active { background: var(--accent); color: var(--accent-contrast); }',
    '.sei-pet-bank-bar { display: flex; justify-content: space-between; align-items: center; gap: 6px; padding: 7px 9px; border-radius: 9px; border: 1px solid var(--border); background: var(--bg); font-size: 11px; margin-bottom: 8px; }',
    '.sei-pet-game-result { text-align: center; padding: 10px; border-radius: 8px; background: var(--bg-soft); font-size: 13px; margin-top: 10px; white-space: pre-line; border: 1px solid var(--border); }',
    '.sei-pet-game-result.win { background: var(--hover); border-color: var(--accent); }',
    '.sei-pet-game-result.lose { border-color: var(--danger); }',
    '.sei-pet-game-btns { display: flex; gap: 8px; margin-top: 10px; }',
    '.sei-pet-game-btns .btn-primary, .sei-pet-game-btns .btn-sec { flex: 1; padding: 9px; }',
    '.sei-pet-game-cat { display: flex; flex-wrap: wrap; gap: 5px; margin-bottom: 8px; }',
    '.sei-pet-games-grid { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); gap: 7px; }',
    '.sei-pet-game-card { display: flex; flex-direction: column; align-items: center; text-align: center; padding: 10px 7px; border: 1px solid var(--border); border-radius: 10px; background: var(--bg-soft); cursor: pointer; gap: 3px; }',
    '.sei-pet-game-card:hover { border-color: var(--accent); background: var(--hover); }',
    '.sei-pet-game-card .icone { font-size: 22px; }',
    '.sei-pet-game-card .nome { font-weight: 700; font-size: 12px; color: var(--text); }',
    '.sei-pet-game-card .desc { font-size: 10px; color: var(--muted); line-height: 1.25; }',
    '@keyframes seiPetPop { from { opacity: 0; transform: translateY(4px) scale(0.95); } to { opacity: 1; transform: translateY(0) scale(1); } }',
    '@keyframes seiPetShake { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-6px); } }',
    '@keyframes seiPetFlyFood { 0% { opacity: 0; transform: translate(-50%, -26px) scale(1.2); } 40% { opacity: 1; transform: translate(-50%, 6px) scale(1.05); } 100% { opacity: 0; transform: translate(-50%, 28px) scale(0.45); } }'
  ].join('\n');
  document.head.appendChild(styleEl);

  function getCurrentNoteSafe() {
    try { return typeof SEI.getCurrentNote === 'function' ? SEI.getCurrentNote() : null; }
    catch (e) { return null; }
  }

  const coinBadgeEls = [];
  function registerCoinBadge(el) {
    coinBadgeEls.push(el);
    el.textContent = '🪙 ' + (state.coins || 0);
    return el;
  }
  function syncAllCoinBadges() {
    const txt = '🪙 ' + (state.coins || 0);
    coinBadgeEls.forEach((el) => { el.textContent = txt; });
  }

  function renderMoodletChipsInto(container) {
    limparMoodletsExpirados();
    container.innerHTML = '';
    if (!state.moodlets.length) {
      container.hidden = true;
      return;
    }
    container.hidden = false;
    const agora = Date.now();
    for (const m of state.moodlets) {
      const def = getMoodletDef(m.id);
      if (!def) continue;
      const mins = Math.max(1, Math.ceil((m.expiresAt - agora) / 60000));
      const chip = document.createElement('span');
      chip.className = 'sei-pet-moodlet-chip ' + (def.score >= 0 ? 'pos' : 'neg');
      chip.textContent = def.emoji + ' ' + def.label + ' (' + (def.score > 0 ? '+' : '') + def.score + ' · ' + mins + 'm)';
      container.appendChild(chip);
    }
  }

  // --- DOM Flutuante do AIPIM ---
  const root = document.createElement('div');
  root.id = ROOT_ID;
  root.className = 'sei-plg-ui';
  root.hidden = !state.visible;
  root.style.left = state.x + 'px';
  root.style.top = state.y + 'px';

  const thoughtEl = document.createElement('div');
  thoughtEl.className = 'sei-pet-thought';
  thoughtEl.hidden = true;

  const bubble = document.createElement('div');
  bubble.className = 'sei-pet-bubble';
  bubble.hidden = true;

  const confirmBar = document.createElement('div');
  confirmBar.className = 'sei-pet-confirm';
  confirmBar.hidden = true;
  const confirmText = document.createElement('span');
  confirmText.style.cssText = 'font-size:11.5px;color:var(--text);align-self:center;text-align:center;width:100%;';
  const yesBtn = document.createElement('button');
  yesBtn.type = 'button'; yesBtn.className = 'sim'; yesBtn.textContent = 'Sim!';
  const noBtn = document.createElement('button');
  noBtn.type = 'button'; noBtn.textContent = 'Agora não';
  confirmBar.append(confirmText, yesBtn, noBtn);

  function pedirConfirmacaoCustom(texto, simLabel, onSim, duracaoMs) {
    confirmText.textContent = texto;
    yesBtn.textContent = simLabel || 'Sim!';
    confirmBar.hidden = false;
    bubble.hidden = true;
    const cancelar = () => { confirmBar.hidden = true; yesBtn.onclick = null; noBtn.onclick = null; };
    yesBtn.onclick = () => { cancelar(); if (typeof onSim === 'function') onSim(); };
    noBtn.onclick = cancelar;
    setTimeout(() => { if (!confirmBar.hidden) cancelar(); }, duracaoMs || 20000);
  }

  const canvasWrap = document.createElement('div');
  canvasWrap.className = 'sei-pet-canvas-wrap';
  canvasWrap.title = 'Cabeça: Cafuné | Barriga: Cócegas | Arraste rápido: Tonto | ☰: Menu AIPIM';

  const flyingFoodEl = document.createElement('div');
  flyingFoodEl.className = 'sei-pet-fly-food';
  flyingFoodEl.hidden = true;

  const canvas = document.createElement('canvas');
  canvas.className = 'sei-pet-canvas';
  canvas.width = 64; canvas.height = 64;
  const ctx = canvas.getContext('2d');

  const miniMenuBtn = document.createElement('button');
  miniMenuBtn.type = 'button';
  miniMenuBtn.className = 'sei-pet-mini-menu';
  miniMenuBtn.title = 'Abrir Menu AIPIM';
  miniMenuBtn.textContent = '☰';
  miniMenuBtn.addEventListener('click', (e) => { e.stopPropagation(); openPetMenu(); });
  miniMenuBtn.addEventListener('mousedown', (e) => e.stopPropagation());
  miniMenuBtn.addEventListener('touchstart', (e) => e.stopPropagation(), { passive: true });

  canvasWrap.append(flyingFoodEl, canvas, miniMenuBtn);
  root.append(thoughtEl, bubble, confirmBar, canvasWrap);
  document.body.appendChild(root);

  // --- Menu Modal do AIPIM ---
  const menuModal = document.createElement('div');
  menuModal.id = MENU_ID;
  menuModal.className = 'modal-bg sei-plg-ui';
  menuModal.hidden = true;

  const menuCard = document.createElement('div');
  menuCard.className = 'modal-card sei-pet-menu-card';

  const menuHeader = document.createElement('div');
  menuHeader.className = 'sei-pet-menu-header';
  const menuTitle = document.createElement('div');
  menuTitle.className = 'sei-pet-menu-title';
  const menuHeaderRight = document.createElement('div');
  menuHeaderRight.className = 'sei-pet-header-right';
  const menuCoinBadge = registerCoinBadge(document.createElement('span'));
  menuCoinBadge.className = 'sei-pet-coin-badge';
  const menuCloseBtn = document.createElement('button');
  menuCloseBtn.type = 'button'; menuCloseBtn.className = 'btn-ui'; menuCloseBtn.textContent = '✕';
  menuCloseBtn.onclick = () => closePetMenu();
  menuHeaderRight.append(menuCoinBadge, menuCloseBtn);
  menuHeader.append(menuTitle, menuHeaderRight);

  const menuMoodRow = document.createElement('div');
  menuMoodRow.className = 'sei-pet-mood-row';

  const menuMoodletsRow = document.createElement('div');
  menuMoodletsRow.className = 'sei-pet-moodlets-row';

  const menuWhimBox = document.createElement('div');
  menuWhimBox.className = 'sei-pet-whim-box';

  const menuStats = document.createElement('div');
  menuStats.className = 'sei-pet-menu-stats';

  const MOTIVOS_META = [
    { key: 'hunger',    emoji: '🍖', lbl: 'Fome',     cor: '#f59e0b' },
    { key: 'energy',    emoji: '⚡', lbl: 'Energia',  cor: '#38bdf8' },
    { key: 'happiness', emoji: '🎾', lbl: 'Diversão', cor: '#f43f5e' },
    { key: 'hygiene',   emoji: '🧼', lbl: 'Higiene',  cor: '#2dd4bf' },
    { key: 'social',    emoji: '👥', lbl: 'Social',   cor: '#a78bfa' },
    { key: 'mental',    emoji: '🧠', lbl: 'Mente',    cor: '#10b981' }
  ];

  const foodTray = document.createElement('div');
  foodTray.className = 'sei-pet-food-tray';
  foodTray.hidden = true;

  function renderFoodTray() {
    foodTray.innerHTML = '';
    const top = document.createElement('div');
    top.style.cssText = 'display:flex;justify-content:space-between;align-items:center;font-size:12px;font-weight:700;';
    const tit = document.createElement('span');
    tit.textContent = '🍽️ Servir agora' + (isUpgradeActive('gourmet') ? ' (🍽️ -25%)' : '');
    const fechar = document.createElement('button');
    fechar.type = 'button'; fechar.className = 'btn-ui'; fechar.style.padding = '2px 7px'; fechar.textContent = 'Fechar';
    fechar.onclick = () => { foodTray.hidden = true; };
    top.append(tit, fechar);

    const grid = document.createElement('div');
    grid.className = 'sei-pet-food-grid';
    const likes = state.likes || {};
    COMIDAS.forEach((food) => {
      const preco = precoComidaEfetivo(food);
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'sei-pet-food-btn';
      b.disabled = preco > (state.coins || 0);
      const tag = likes.favFood === food.id ? ' 💛' : (likes.hateFood === food.id ? ' 🤢' : '');
      b.innerHTML =
        '<div class="sei-pet-food-top"><span>' + food.emoji + ' ' + food.label + tag + '</span><span>' + (preco ? (preco + ' 🪙') : 'Grátis') + '</span></div>' +
        '<div class="sei-pet-food-desc">' + food.desc + '</div>';
      b.onclick = (e) => {
        e.stopPropagation();
        foodTray.hidden = true;
        closePetMenu();
        feedFood(food.id);
      };
      grid.appendChild(b);
    });
    foodTray.append(top, grid);
  }

  const menuList = document.createElement('div');
  menuList.className = 'sei-pet-menu-grid';

  function addMenuBtn(icon, text, onClick, id, keepOpen) {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'sei-pet-menu-btn';
    if (id) btn.dataset.act = id;
    btn.textContent = icon + ' ' + text;
    btn.onclick = (e) => {
      e.stopPropagation();
      if (!keepOpen) closePetMenu();
      onClick();
    };
    menuList.appendChild(btn);
    return btn;
  }

  addMenuBtn('🍽️', 'Alimentar', () => {
    if (foodTray.hidden) { renderFoodTray(); foodTray.hidden = false; }
    else { foodTray.hidden = true; }
  }, 'feed', true);
  addMenuBtn('🫧', 'Banho', () => {
    if (typeof openBathOverlay === 'function') openBathOverlay();
    else bathPet();
  }, 'bath');
  addMenuBtn('🎾', 'Brincar', () => playPet(), 'play');
  const btnMusica = addMenuBtn('🎸', 'Tocar Música', () => playMusic(), 'music');
  const btnRemedio = addMenuBtn('💊', 'Remédio', () => healPet(), 'heal');
  addMenuBtn('💤', 'Dormir/Acordar', () => toggleSleep(), 'sleep');
  addMenuBtn('🛍️', 'Loja', () => openConfig('loja'), 'shop');
  addMenuBtn('🎮', 'Jogos (34)', () => openConfig('jogos'), 'games');
  addMenuBtn('🧠', 'IA & Cérebro', () => openAIPanel(), 'ai');
  addMenuBtn('🎯', 'Missões', () => openConfig('missoes'), 'missions');
  addMenuBtn('🎨', 'Configurar', () => openConfig('aparencia'), 'cfg');
  addMenuBtn('👁️', 'Esconder', () => toggleVisibility(false), 'hide');

  menuCard.append(menuHeader, menuMoodRow, menuMoodletsRow, menuWhimBox, menuStats, foodTray, menuList);
  menuModal.appendChild(menuCard);
  menuModal.onclick = (e) => { if (e.target === menuModal) closePetMenu(); };
  document.body.appendChild(menuModal);

  function updateMenuStats() {
    const humor = calcularHumor();
    const rel = nivelRelacionamento();
    const w = garantirWhimAtivo();
    const fase = typeof getFaseVida === 'function' ? getFaseVida() : { label: '🌱 Filhote' };
    const clima = typeof getClimaAtual === 'function' ? getClimaAtual() : { label: '' };
    syncAllCoinBadges();
    menuTitle.textContent = '👾 ' + state.name + ' · ' + fase.label;
    menuMoodRow.textContent = humor.label + ' · ' + rel.label + (clima.label ? (' · ' + clima.label) : '') + ' · 🔥 ' + (state.streak || 0);
    renderMoodletChipsInto(menuMoodletsRow);

    menuWhimBox.innerHTML =
      '<span>⭐ <strong>Vontade:</strong> ' + w.icon + ' ' + w.text + '</span>' +
      '<span class="sei-pet-whim-rw">+' + (w.reward || 4) + ' 🪙</span>';

    menuStats.innerHTML = '';
    for (const m of MOTIVOS_META) {
      const val = Math.round(state[m.key] || 0);
      const pill = document.createElement('div');
      pill.className = 'sei-pet-stat-pill' + (val < 20 ? ' baixo' : '');
      pill.innerHTML = '<span class="emoji">' + m.emoji + '</span><span class="val">' + val + '%</span><span class="lbl">' + m.lbl + '</span>';
      menuStats.appendChild(pill);
    }

    const custoRem = (state.coins || 0) >= PRECO_REMEDIO ? (' (' + PRECO_REMEDIO + ' 🪙)') : ' (Grátis)';
    btnRemedio.textContent = '💊 Remédio' + custoRem;
    btnRemedio.hidden = !state.sick;
    btnRemedio.classList.toggle('alerta', !!state.sick);

    const temViolao = hasUpgradeOwned('guitar');
    btnMusica.hidden = !temViolao;
    if (temViolao) {
      btnMusica.textContent = isUpgradeActive('guitar') ? '🎸 Tocar Música' : '🎸 Violão (reparar)';
      btnMusica.classList.toggle('destaque', isUpgradeActive('guitar'));
    }
    if (!foodTray.hidden) renderFoodTray();
  }

  function openPetMenu() { foodTray.hidden = true; updateMenuStats(); menuModal.hidden = false; }
  function closePetMenu() { foodTray.hidden = true; menuModal.hidden = true; }

  // ============================================================
  // MÓDULO 15: CENTRAL AIPIM v5.0.2 (6 ABAS + SKILLS + MATRIZ IA + LOJA)
  // ============================================================
  const modalBg = document.createElement('div');
  modalBg.id = MODAL_ID;
  modalBg.className = 'modal-bg sei-plg-ui';
  modalBg.hidden = true;

  const modalCard = document.createElement('div');
  modalCard.className = 'modal-card';
  modalCard.style.cssText = 'max-width:450px; max-height:89dvh; overflow-y:auto;';

  const modalHeader = document.createElement('div');
  modalHeader.style.cssText = 'display:flex;justify-content:space-between;align-items:center;gap:6px;margin-bottom:6px;';
  const modalTitle = document.createElement('strong');
  modalTitle.textContent = '👾 Central AIPIM v5.0.2';
  const modalHeaderRight = document.createElement('div');
  modalHeaderRight.className = 'sei-pet-header-right';
  const centralCoinBadge = registerCoinBadge(document.createElement('span'));
  centralCoinBadge.className = 'sei-pet-coin-badge';
  const closeModalBtn = document.createElement('button');
  closeModalBtn.type = 'button'; closeModalBtn.className = 'btn-ui'; closeModalBtn.textContent = '✕';
  closeModalBtn.onclick = () => { modalBg.hidden = true; };
  modalHeaderRight.append(centralCoinBadge, closeModalBtn);
  modalHeader.append(modalTitle, modalHeaderRight);
  modalCard.appendChild(modalHeader);

  const tabBar = document.createElement('div');
  tabBar.className = 'sei-pet-tabs';
  modalCard.appendChild(tabBar);

  const TABS = [
    { id: 'aparencia', label: '🎨 Visual' },
    { id: 'persona',   label: '🧠 Persona' },
    { id: 'status',    label: '📊 Status' },
    { id: 'loja',      label: '🛍️ Loja' },
    { id: 'missoes',   label: '🎯 Missões' },
    { id: 'jogos',     label: '🎮 Jogos' }
  ];
  const panels = {};
  TABS.forEach((tab, idx) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'sei-pet-tab' + (idx === 0 ? ' ativo' : '');
    btn.textContent = tab.label;
    btn.onclick = () => ativarAbaConfig(tab.id);
    tabBar.appendChild(btn);
    const panel = document.createElement('div');
    panel.className = 'sei-pet-tabpanel';
    panel.hidden = idx !== 0;
    panels[tab.id] = panel;
    modalCard.appendChild(panel);
  });

  function sectionLabel(text) {
    const el = document.createElement('div');
    el.textContent = text;
    el.style.cssText = 'font-size:12px;color:var(--muted);margin:10px 0 4px;font-weight:600;';
    return el;
  }

  function custoEditLabel(campo) {
    const gratis = state.freeEdits && (state.freeEdits[campo] || 0) > 0;
    return gratis ? 'Grátis (1ª vez)' : ((EDIT_COSTS[campo] || 10) + ' 🪙');
  }

  function ativarAbaConfig(tabId) {
    TABS.forEach((t, i) => {
      panels[t.id].hidden = t.id !== tabId;
      tabBar.children[i].classList.toggle('ativo', t.id === tabId);
    });
    syncAllCoinBadges();
    if (tabId === 'aparencia') renderVisualTab();
    if (tabId === 'persona') renderPersonaTab();
    if (tabId === 'status') refreshBars();
    if (tabId === 'loja') renderLojaTab();
    if (tabId === 'missoes') renderMissoesTab();
    if (tabId === 'jogos' && typeof renderCatalogoJogos === 'function') renderCatalogoJogos();
  }

  // ABA 1: VISUAL
  const pApar = panels.aparencia;
  let pendingSpecies = state.species;
  let pendingColor = state.colorMode;

  function renderVisualTab() {
    pApar.innerHTML = '';
    pendingSpecies = state.species;
    pendingColor = state.colorMode;

    pApar.appendChild(sectionLabel('Nome do Mascote (' + custoEditLabel('name') + ')'));
    const nameRow = document.createElement('div');
    nameRow.style.cssText = 'display:flex;gap:6px;align-items:center;';
    const nameInp = document.createElement('input');
    nameInp.type = 'text'; nameInp.maxLength = 16; nameInp.value = state.name;
    nameInp.style.cssText = 'flex:1;min-width:0;padding:8px;border-radius:8px;border:1px solid var(--border);background:var(--bg);color:var(--text);';
    const nameBtn = document.createElement('button');
    nameBtn.type = 'button'; nameBtn.className = 'sei-pet-shop-btn prim';
    nameBtn.textContent = 'Salvar · ' + custoEditLabel('name');
    nameBtn.disabled = true;
    nameInp.oninput = () => {
      const val = nameInp.value.trim();
      nameBtn.disabled = !val || val === state.name;
    };
    nameBtn.onclick = () => {
      const val = nameInp.value.trim();
      if (!val || val === state.name) return;
      if (aplicarEdicaoComCusto('name', () => { state.name = val; })) {
        updateMenuStats();
        SEI.notify('✨ Nome atualizado para ' + state.name + '!');
        renderVisualTab();
      }
    };
    nameRow.append(nameInp, nameBtn);
    pApar.appendChild(nameRow);

    pApar.appendChild(sectionLabel('Espécie (' + custoEditLabel('species') + ')'));
    const spGrid = document.createElement('div');
    spGrid.className = 'sei-pet-grid';
    spGrid.style.gridTemplateColumns = 'repeat(4, minmax(0, 1fr))';
    const spEditBar = document.createElement('div');
    spEditBar.className = 'sei-pet-edit-bar';
    spEditBar.hidden = true;
    const spEditTxt = document.createElement('span');
    const spEditBtn = document.createElement('button');
    spEditBtn.type = 'button'; spEditBtn.className = 'sei-pet-shop-btn prim';
    spEditBtn.onclick = () => {
      if (pendingSpecies === state.species) return;
      if (aplicarEdicaoComCusto('species', () => { state.species = pendingSpecies; })) {
        triggerAnim('excited', 18);
        SEI.notify('🐾 Espécie alterada para ' + getEspecie(state.species).label + '!');
        renderVisualTab();
      }
    };
    spEditBar.append(spEditTxt, spEditBtn);

    const spChips = [];
    ESPECIES.forEach((esp) => {
      const ch = document.createElement('button');
      ch.type = 'button';
      ch.className = 'chip' + (state.species === esp.id ? ' ativo' : '');
      ch.textContent = esp.label;
      ch.style.padding = '7px 4px';
      ch.onclick = () => {
        pendingSpecies = esp.id;
        spChips.forEach((c) => c.classList.remove('ativo'));
        ch.classList.add('ativo');
        if (pendingSpecies !== state.species) {
          spEditTxt.textContent = 'Trocar para ' + esp.label;
          spEditBtn.textContent = 'Aplicar · ' + custoEditLabel('species');
          spEditBar.hidden = false;
        } else {
          spEditBar.hidden = true;
        }
      };
      spChips.push(ch);
      spGrid.appendChild(ch);
    });
    pApar.append(spGrid, spEditBar);

    pApar.appendChild(sectionLabel('Cor do Avatar (' + custoEditLabel('color') + ')'));
    const colorRow = document.createElement('div');
    colorRow.className = 'sei-pet-color-row';
    const colEditBar = document.createElement('div');
    colEditBar.className = 'sei-pet-edit-bar';
    colEditBar.hidden = true;
    const colEditTxt = document.createElement('span');
    const colEditBtn = document.createElement('button');
    colEditBtn.type = 'button'; colEditBtn.className = 'sei-pet-shop-btn prim';
    colEditBtn.onclick = () => {
      if (pendingColor === state.colorMode) return;
      if (aplicarEdicaoComCusto('color', () => { state.colorMode = pendingColor; })) {
        SEI.notify('🎨 Cor atualizada!');
        renderVisualTab();
      }
    };
    colEditBar.append(colEditTxt, colEditBtn);

    const swatches = [];
    PALETA.forEach((p) => {
      const sw = document.createElement('button');
      sw.type = 'button';
      sw.className = 'sei-pet-swatch' + (state.colorMode === p.id ? ' ativo' : '');
      sw.style.background = p.bg; sw.title = p.title;
      sw.onclick = () => {
        pendingColor = p.id;
        swatches.forEach((s) => s.classList.remove('ativo'));
        sw.classList.add('ativo');
        if (pendingColor !== state.colorMode) {
          colEditTxt.textContent = 'Cor: ' + p.title;
          colEditBtn.textContent = 'Aplicar · ' + custoEditLabel('color');
          colEditBar.hidden = false;
        } else {
          colEditBar.hidden = true;
        }
      };
      swatches.push(sw);
      colorRow.appendChild(sw);
    });
    pApar.append(colorRow, colEditBar);

    pApar.appendChild(sectionLabel('Acessórios (livres, conquistas e comprados na Loja)'));
    const accGrid = document.createElement('div');
    accGrid.className = 'sei-pet-grid';
    accGrid.style.gridTemplateColumns = 'repeat(2, minmax(0, 1fr))';
    ACESSORIOS.forEach((acc) => {
      const aberto = acessorioDesbloqueado(acc);
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'chip' + (state.accessory === acc.id ? ' ativo' : '');
      b.style.padding = '7px 5px';
      if (aberto) {
        b.textContent = acc.label;
        b.onclick = () => { state.accessory = acc.id; saveState(); playSfx('click'); renderVisualTab(); };
      } else if (acc.price > 0) {
        b.textContent = '🛍️ ' + acc.label + ' (' + acc.price + '🪙)';
        b.onclick = () => { shopCatAtual = 'acessorios'; ativarAbaConfig('loja'); };
      } else {
        b.disabled = true;
        b.textContent = '🔒 ' + acc.label.replace(/^[^\s]+\s*/, '');
        b.title = 'Conquista: ' + (acc.req && acc.req.dica ? acc.req.dica : '');
      }
      accGrid.appendChild(b);
    });
    pApar.appendChild(accGrid);

    pApar.appendChild(sectionLabel('Aura Visual'));
    const auraGrid = document.createElement('div');
    auraGrid.className = 'sei-pet-grid';
    auraGrid.style.gridTemplateColumns = 'repeat(2, minmax(0, 1fr))';
    AURAS.forEach((au) => {
      const aberta = auraDesbloqueada(au);
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'chip' + (state.aura === au.id ? ' ativo' : '');
      b.style.padding = '7px 5px';
      if (aberta) {
        b.textContent = au.label;
        b.onclick = () => { state.aura = au.id; saveState(); playSfx('click'); renderVisualTab(); };
      } else {
        b.textContent = '🛍️ ' + au.label + ' (' + au.price + '🪙)';
        b.onclick = () => { shopCatAtual = 'auras'; ativarAbaConfig('loja'); };
      }
      auraGrid.appendChild(b);
    });
    pApar.appendChild(auraGrid);

    pApar.appendChild(sectionLabel('Efeitos Sonoros & Reação a Som'));
    const sndGrid = document.createElement('div');
    sndGrid.className = 'sei-pet-grid';
    sndGrid.style.gridTemplateColumns = 'repeat(3, minmax(0, 1fr))';
    SOUND_MODES.forEach((sm) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'chip' + (state.soundMode === sm.id ? ' ativo' : '');
      b.textContent = sm.label;
      b.onclick = () => {
        state.soundMode = sm.id;
        saveState();
        if (sm.id !== 'off') playSfx('pet');
        renderVisualTab();
      };
      sndGrid.appendChild(b);
    });
    pApar.appendChild(sndGrid);

    const micWrap = document.createElement('label');
    micWrap.className = 'check-row';
    micWrap.style.marginTop = '8px';
    const micChk = document.createElement('input');
    micChk.type = 'checkbox';
    micChk.checked = Boolean(typeof isMicRunning === 'function' && isMicRunning());
    micChk.onchange = () => {
      if (typeof toggleMicMode === 'function') {
        toggleMicMode(micChk.checked).then(() => renderVisualTab());
      }
    };
    micWrap.append(micChk, document.createTextNode('🎙️ Reagir ao volume da voz (local, sem gravar: dança / assusta)'));
    pApar.appendChild(micWrap);
  }

  // ABA 2: PERSONA v5
  const pPers = panels.persona;
  let editandoGostos = false;

  function renderPersonaTab() {
    pPers.innerHTML = '';

    const humor = calcularHumor();
    const rel = nivelRelacionamento();
    const arq = getArquetipo(state.personality);
    const asp = getAspiracao(state.aspiration);
    const fase = typeof getFaseVida === 'function' ? getFaseVida() : { label: '🌱 Filhote' };
    const mods = getDecayMods();
    const likes = state.likes || sortearGostos();
    const fav = getComida(likes.favFood);
    const hate = getComida(likes.hateFood);
    const mania = getMania(likes.mania);
    const favAct = getAtividadeGosto(likes.favActivity);
    const tracosLbl = (state.specialTraits || []).map((id) => { const t = getTraco(id); return t ? t.label : ''; }).filter(Boolean);

    const ficha = document.createElement('div');
    ficha.className = 'sei-pet-ficha';
    ficha.innerHTML =
      '<div><strong>📋 Ficha ao Vivo:</strong> ' + fase.label + ' · ' + arq.label + ' · ' + asp.label + '</div>' +
      '<div><strong>Humor:</strong> ' + humor.label + ' · <strong>Vínculo:</strong> ' + rel.label + ' (' + Math.round(state.affinity || 0) + '/100)</div>' +
      '<div><strong>Traços:</strong> ' + (tracosLbl.length ? tracosLbl.join(' · ') : 'Nenhum escolhido (até 2)') + '</div>' +
      '<div><strong>Gostos:</strong> 💛 ' + fav.emoji + ' ' + fav.label + ' · 🤢 ' + hate.emoji + ' ' + hate.label + '</div>' +
      '<div><strong>Mania & Paixão:</strong> ' + mania.label + ' · ' + favAct.label + '</div>' +
      '<div class="sei-pet-hint" style="margin-top:3px;">Ritmo real: 🍖 ' + mods.hunger.toFixed(2) + '× · ⚡ ' + mods.energy.toFixed(2) + '× · 🎾 ' + mods.happiness.toFixed(2) + '× · 🧼 ' + mods.hygiene.toFixed(2) + '× · 👥 ' + mods.social.toFixed(2) + '× · 🧠 ' + mods.mental.toFixed(2) + '×</div>';
    pPers.appendChild(ficha);

    pPers.appendChild(sectionLabel('Arquétipo Núcleo'));
    const arqGrid = document.createElement('div');
    arqGrid.className = 'sei-pet-grid';
    arqGrid.style.gridTemplateColumns = 'repeat(2, minmax(0, 1fr))';
    PERSONALIDADES.forEach((p) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'chip' + (state.personality === p.id ? ' ativo' : '');
      b.textContent = p.label;
      b.style.padding = '7px 5px';
      b.onclick = () => {
        state.personality = p.id;
        saveState();
        triggerAnim('happy', 16);
        playSfx('click');
        say(falarInteligente('salvo'), 2200);
        renderPersonaTab();
      };
      arqGrid.appendChild(b);
    });
    pPers.appendChild(arqGrid);

    pPers.appendChild(sectionLabel('Traços Especiais (escolha até 2)'));
    const trGrid = document.createElement('div');
    trGrid.className = 'sei-pet-grid';
    trGrid.style.gridTemplateColumns = 'repeat(2, minmax(0, 1fr))';
    TRACOS_ESPECIAIS.forEach((tr) => {
      const ativo = temTraco(tr.id);
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'chip' + (ativo ? ' ativo' : '');
      b.textContent = tr.label;
      b.title = tr.desc;
      b.style.padding = '7px 5px';
      b.onclick = () => {
        const atual = (state.specialTraits || []).slice();
        if (ativo) {
          state.specialTraits = atual.filter((x) => x !== tr.id);
        } else {
          const conflito = atual.find((x) => tracosIncompativeis(x, tr.id));
          if (conflito) { SEI.notify('⚠️ Incompatível com ' + getTraco(conflito).label + '!'); return; }
          if (atual.length >= 2) { SEI.notify('⚠️ Limite de 2 traços! Desmarque um primeiro.'); return; }
          atual.push(tr.id);
          state.specialTraits = atual;
        }
        saveState();
        playSfx('click');
        renderPersonaTab();
      };
      trGrid.appendChild(b);
    });
    pPers.appendChild(trGrid);
    if (state.specialTraits && state.specialTraits.length) {
      const trHints = document.createElement('div');
      trHints.className = 'sei-pet-hint';
      trHints.style.marginTop = '4px';
      trHints.innerHTML = state.specialTraits.map((id) => {
        const t = getTraco(id);
        return t ? ('• <strong>' + t.label + ':</strong> ' + t.desc) : '';
      }).join('<br>');
      pPers.appendChild(trHints);
    }

    pPers.appendChild(sectionLabel('Aspiração / Estilo de Vida'));
    const aspGrid = document.createElement('div');
    aspGrid.className = 'sei-pet-grid';
    aspGrid.style.gridTemplateColumns = 'repeat(2, minmax(0, 1fr))';
    ASPIRACOES.forEach((a) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'chip' + (state.aspiration === a.id ? ' ativo' : '');
      b.textContent = a.label;
      b.title = a.desc;
      b.style.padding = '7px 5px';
      b.onclick = () => { state.aspiration = a.id; saveState(); playSfx('click'); renderPersonaTab(); };
      aspGrid.appendChild(b);
    });
    pPers.appendChild(aspGrid);
    const aspHint = document.createElement('div');
    aspHint.className = 'sei-pet-hint';
    aspHint.style.marginTop = '3px';
    aspHint.textContent = '• ' + asp.desc;
    pPers.appendChild(aspHint);

    pPers.appendChild(sectionLabel('Gostos, Mania & Atividade (' + custoEditLabel('likes') + ' para alterar)'));
    const likesBox = document.createElement('div');
    likesBox.style.cssText = 'background:var(--bg);border:1px solid var(--border);border-radius:9px;padding:8px 10px;';

    if (!editandoGostos) {
      const row = document.createElement('div');
      row.style.cssText = 'display:flex;justify-content:space-between;align-items:center;gap:8px;';
      const txt = document.createElement('div');
      txt.className = 'sei-pet-hint';
      txt.innerHTML =
        '💛 Ama: <strong>' + fav.emoji + ' ' + fav.label + '</strong><br>' +
        '🤢 Detesta: <strong>' + hate.emoji + ' ' + hate.label + '</strong><br>' +
        '✨ Mania: <strong>' + mania.label + '</strong><br>' +
        '🎯 Paixão: <strong>' + favAct.label + '</strong>';
      const btnEd = document.createElement('button');
      btnEd.type = 'button'; btnEd.className = 'sei-pet-shop-btn';
      btnEd.textContent = '✏️ Editar';
      btnEd.onclick = () => { editandoGostos = true; renderPersonaTab(); };
      row.append(txt, btnEd);
      likesBox.appendChild(row);
    } else {
      const pagas = COMIDAS.filter((c) => c.price > 0);
      const mkSel = (lbl, items, val) => {
        const w = document.createElement('div');
        w.style.marginBottom = '6px';
        const l = document.createElement('div'); l.className = 'sei-pet-hint'; l.textContent = lbl;
        const s = document.createElement('select'); s.className = 'sei-pet-select';
        items.forEach((it) => {
          const o = document.createElement('option');
          o.value = it.id;
          o.textContent = (it.emoji ? it.emoji + ' ' : '') + it.label;
          if (it.id === val) o.selected = true;
          s.appendChild(o);
        });
        w.append(l, s);
        return { w, s };
      };
      const sFav = mkSel('💛 Comida Favorita:', pagas, likes.favFood);
      const sHate = mkSel('🤢 Comida que Detesta:', pagas, likes.hateFood);
      const sMania = mkSel('✨ Mania (14 opções):', MANIAS, likes.mania);
      const sAct = mkSel('🎯 Atividade Favorita:', ATIVIDADES_GOSTO, likes.favActivity);

      const actRow = document.createElement('div');
      actRow.style.cssText = 'display:flex;gap:6px;flex-wrap:wrap;margin-top:6px;';
      const bRand = document.createElement('button');
      bRand.type = 'button'; bRand.className = 'sei-pet-shop-btn'; bRand.textContent = '🎲 Sortear';
      bRand.onclick = () => {
        const r = sortearGostos();
        sFav.s.value = r.favFood; sHate.s.value = r.hateFood; sMania.s.value = r.mania; sAct.s.value = r.favActivity;
      };
      const bCancel = document.createElement('button');
      bCancel.type = 'button'; bCancel.className = 'sei-pet-shop-btn'; bCancel.textContent = 'Cancelar';
      bCancel.onclick = () => { editandoGostos = false; renderPersonaTab(); };
      const bSave = document.createElement('button');
      bSave.type = 'button'; bSave.className = 'sei-pet-shop-btn prim'; bSave.style.flex = '1';
      bSave.textContent = 'Salvar · ' + custoEditLabel('likes');
      bSave.onclick = () => {
        if (sFav.s.value === sHate.s.value) {
          SEI.notify('⚠️ Comida favorita e detestada precisam ser diferentes!');
          return;
        }
        if (aplicarEdicaoComCusto('likes', () => {
          state.likes = { favFood: sFav.s.value, hateFood: sHate.s.value, mania: sMania.s.value, favActivity: sAct.s.value };
          if (state.likes.mania !== 'odeia_cocegas') removeMoodlet('irritado');
          removeMoodlet('enjoado');
        })) {
          editandoGostos = false;
          updateMenuStats();
          SEI.notify('✨ Gostos de ' + state.name + ' atualizados!');
          renderPersonaTab();
        }
      };
      actRow.append(bRand, bCancel, bSave);
      likesBox.append(sFav.w, sHate.w, sMania.w, sAct.w, actRow);
    }
    pPers.appendChild(likesBox);

    if (!state.aiPerms) state.aiPerms = Object.assign({}, defaultAiPerms);
    pPers.appendChild(sectionLabel('🤖 Matriz de Inteligência Artificial'));
    const aiGrid = document.createElement('div');
    aiGrid.className = 'sei-pet-grid';
    aiGrid.style.gridTemplateColumns = 'repeat(3, minmax(0, 1fr))';
    IA_AUTONOMA_OPCOES.forEach((op) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'chip' + (state.aiPerms.espontanea === op.id ? ' ativo' : '');
      b.textContent = op.label;
      b.onclick = () => { state.aiPerms.espontanea = op.id; saveState(); renderPersonaTab(); };
      aiGrid.appendChild(b);
    });
    pPers.appendChild(aiGrid);

    pPers.appendChild(sectionLabel('Frequência base da IA espontânea'));
    const freqGrid = document.createElement('div');
    freqGrid.className = 'sei-pet-grid';
    freqGrid.style.gridTemplateColumns = 'repeat(3, minmax(0, 1fr))';
    IA_FREQ_OPCOES.forEach((fr) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'chip' + (Number(state.aiPerms.freqMin) === fr.id ? ' ativo' : '');
      b.textContent = fr.label;
      b.onclick = () => { state.aiPerms.freqMin = fr.id; saveState(); renderPersonaTab(); };
      freqGrid.appendChild(b);
    });
    pPers.appendChild(freqGrid);

    const addAiCheck = (key, label) => {
      const wrap = document.createElement('label');
      wrap.className = 'check-row';
      wrap.style.marginTop = '6px';
      const chk = document.createElement('input');
      chk.type = 'checkbox';
      chk.checked = state.aiPerms[key] !== false && !!state.aiPerms[key];
      chk.onchange = () => { state.aiPerms[key] = chk.checked; saveState(); };
      wrap.append(chk, document.createTextNode(label));
      pPers.appendChild(wrap);
    };

    addAiCheck('loteDiario', 'Lote diário de falas IA (1×/dia, retenção 3d)');
    addAiCheck('bancoJogosDiario', 'Banco diário de jogos IA (1×/dia · Quiz, Conexões, Cartas, Palavras · 5d)');
    addAiCheck('arqueologo', 'Arqueólogo & Guardião: conectar notas e lembrar rascunhos');
    addAiCheck('sonhos', 'Sonhos criativos ao acordar');
    addAiCheck('acordarIdeia', 'Epifania: IA pode acordar o AIPIM dormindo se tiver uma ideia');
    addAiCheck('oraculo', 'IA Oráculo no Jogo da Velha e Pedra-Papel-Tesoura');

    pPers.appendChild(sectionLabel('Modelo de IA opcional (vazio = perfil padrão do SEI)'));
    const customModelInp = document.createElement('input');
    customModelInp.type = 'text';
    customModelInp.placeholder = 'Vazio = usar modelo configurado em ⚙ Config → IA';
    customModelInp.value = state.aiModeloCustom || '';
    customModelInp.style.cssText = 'width:100%;padding:7px 9px;border-radius:8px;border:1px solid var(--border);background:var(--bg);color:var(--text);font-size:12.5px;box-sizing:border-box;';
    customModelInp.oninput = () => { state.aiModeloCustom = customModelInp.value.trim(); saveState(); };
    pPers.appendChild(customModelInp);
  }

  // ABA 3: STATUS
  const pStat = panels.status;
  const statResumo = document.createElement('div');
  statResumo.className = 'sei-pet-hint';
  statResumo.style.cssText = 'background:var(--bg); border:1px solid var(--border); border-radius:9px; padding:8px 10px; margin-bottom:8px;';
  const statMoodlets = document.createElement('div');
  statMoodlets.className = 'sei-pet-moodlets-row';
  const statWhim = document.createElement('div');
  statWhim.className = 'sei-pet-whim-box';
  pStat.append(statResumo, statMoodlets, statWhim);

  const barFills = {}, barNums = {};
  MOTIVOS_META.forEach((b) => {
    const wrap = document.createElement('div');
    wrap.className = 'sei-pet-bar-wrap';
    const labelRow = document.createElement('div');
    labelRow.className = 'sei-pet-bar-label';
    const lbl = document.createElement('span'); lbl.textContent = b.emoji + ' ' + b.lbl;
    const num = document.createElement('span'); barNums[b.key] = num;
    labelRow.append(lbl, num);
    const bar = document.createElement('div'); bar.className = 'sei-pet-bar';
    const fill = document.createElement('div'); fill.className = 'sei-pet-bar-fill'; fill.style.background = b.cor;
    barFills[b.key] = fill;
    bar.appendChild(fill);
    wrap.append(labelRow, bar);
    pStat.appendChild(wrap);
  });

  const statSkillsBox = document.createElement('div');
  pStat.appendChild(statSkillsBox);

  function refreshBars() {
    const humor = calcularHumor();
    const rel = nivelRelacionamento();
    const w = garantirWhimAtivo();
    const fase = typeof getFaseVida === 'function' ? getFaseVida() : { label: '🌱 Filhote' };
    const clima = typeof getClimaAtual === 'function' ? getClimaAtual() : { label: '' };
    syncAllCoinBadges();
    statResumo.textContent =
      fase.label + ' · ' + humor.label + ' · ' + rel.label + ' (' + Math.round(state.affinity || 0) + '/100)' +
      ' · Dia ' + idadeEmDias() + (clima.label ? (' · ' + clima.label) : '') + ' · 🔥 ' + (state.streak || 0);
    renderMoodletChipsInto(statMoodlets);
    statWhim.innerHTML =
      '<span>⭐ <strong>Vontade:</strong> ' + w.icon + ' ' + w.text + '</span>' +
      '<span class="sei-pet-whim-rw">+' + (w.reward || 4) + ' 🪙</span>';
    MOTIVOS_META.forEach((b) => {
      const v = Math.round(state[b.key] || 0);
      barFills[b.key].style.width = v + '%';
      barNums[b.key].textContent = v + '%';
    });

    statSkillsBox.innerHTML = '';
    if (typeof SKILLS_META !== 'undefined' && typeof getSkillInfo === 'function') {
      statSkillsBox.appendChild(sectionLabel('📈 Habilidades (Skills Nv 1–10)'));
      const skGrid = document.createElement('div');
      skGrid.className = 'sei-pet-skill-grid';
      SKILLS_META.forEach((sk) => {
        const info = getSkillInfo(sk.id);
        const card = document.createElement('div');
        card.className = 'sei-pet-skill-card';
        card.innerHTML =
          '<div style="display:flex;justify-content:space-between;font-weight:700;margin-bottom:3px;"><span>' + sk.icon + ' ' + sk.label + '</span><span>Nv ' + info.level + '</span></div>' +
          '<div class="sei-pet-bar" style="height:6px;"><div class="sei-pet-bar-fill" style="width:' + info.pct + '%;background:' + sk.cor + ';"></div></div>';
        skGrid.appendChild(card);
      });
      statSkillsBox.appendChild(skGrid);
    }
  }

  const statBtns = document.createElement('div');
  statBtns.style.cssText = 'display:flex; gap:6px; flex-wrap:wrap; margin-top:10px;';
  const bSpa = document.createElement('button');
  bSpa.type = 'button'; bSpa.className = 'btn-primary'; bSpa.style.flex = '1'; bSpa.textContent = '✨ Spa Completo (18 🪙)';
  bSpa.onclick = () => {
    if (state.sleeping) { say('Acorde ' + state.name + ' primeiro!', 2000); return; }
    if (!gastarMoedas(18)) { SEI.notify('🪙 Precisa de 18 🪙 para o Spa Completo!'); return; }
    state.hunger = 95; state.hygiene = 100; state.happiness = 100;
    state.social = 100; state.energy = Math.min(100, state.energy + 35);
    state.sick = false; state.sickCounter = 0;
    removeMoodlet('irritado'); removeMoodlet('tonto'); removeMoodlet('enjoado'); removeMoodlet('lombeira');
    addMoodlet('nas_nuvens');
    registrarAcaoPositiva(4);
    avancarMissao('careActions');
    triggerAnim('excited', 26);
    spawnParticles('✦', 6);
    playSfx('win');
    say('Spa completo! Renovado dos pés à cabeça! ✨', 2800);
    saveState(); refreshBars();
  };
  const bDiario = document.createElement('button');
  bDiario.type = 'button'; bDiario.className = 'btn-sec'; bDiario.textContent = '📓 Diário';
  bDiario.onclick = () => { modalBg.hidden = true; gerarNotaDiarioDoPet(); };
  statBtns.append(bSpa, bDiario);
  pStat.appendChild(statBtns);

  // ABA 4: LOJA
  const pLoja = panels.loja;
  let shopCatAtual = 'comidas';

  function renderLojaTab() {
    pLoja.innerHTML = '';
    syncAllCoinBadges();

    const subBar = document.createElement('div');
    subBar.className = 'sei-pet-game-cat';
    [
      { id: 'comidas',    lbl: '🍽️ Comidas' },
      { id: 'acessorios', lbl: '🎩 Acessórios' },
      { id: 'auras',      lbl: '✨ Auras' },
      { id: 'upgrades',   lbl: '🧸 Upgrades' }
    ].forEach((c) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'chip' + (shopCatAtual === c.id ? ' ativo' : '');
      b.textContent = c.lbl;
      b.onclick = () => { shopCatAtual = c.id; renderLojaTab(); };
      subBar.appendChild(b);
    });
    pLoja.appendChild(subBar);

    const list = document.createElement('div');
    list.className = 'sei-pet-shop-list';

    if (shopCatAtual === 'comidas') {
      const info = document.createElement('div');
      info.className = 'sei-pet-hint';
      info.textContent = 'Comprar e servir na hora (sem estoque).' + (isUpgradeActive('gourmet') ? ' 🍽️ Cartão Gourmet ativo: 25% OFF!' : '');
      pLoja.appendChild(info);

      const likes = state.likes || {};
      COMIDAS.forEach((food) => {
        const preco = precoComidaEfetivo(food);
        const tag = likes.favFood === food.id ? ' · 💛 Favorita' : (likes.hateFood === food.id ? ' · 🤢 Detesta' : '');
        const card = document.createElement('div');
        card.className = 'sei-pet-shop-card';
        card.innerHTML =
          '<div class="sei-pet-shop-info">' +
            '<div class="sei-pet-shop-name">' + food.emoji + ' ' + food.label + tag + '</div>' +
            '<div class="sei-pet-shop-desc">' + food.desc + '</div>' +
          '</div>';
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'sei-pet-shop-btn prim';
        btn.disabled = preco > (state.coins || 0);
        btn.textContent = preco ? ('Servir · ' + preco + ' 🪙') : 'Servir · Grátis';
        btn.onclick = () => { if (feedFood(food.id)) renderLojaTab(); };
        card.appendChild(btn);
        list.appendChild(card);
      });
    } else if (shopCatAtual === 'acessorios') {
      ACESSORIOS.filter(acessorioCompravel).forEach((acc) => {
        const tem = (state.ownedAccessories || []).includes(acc.id);
        const equipado = state.accessory === acc.id;
        const card = document.createElement('div');
        card.className = 'sei-pet-shop-card' + (equipado ? ' ativo' : '');
        card.innerHTML =
          '<div class="sei-pet-shop-info">' +
            '<div class="sei-pet-shop-name">' + acc.label + '</div>' +
            '<div class="sei-pet-shop-desc">' + (tem ? 'Desbloqueado permanentemente na coleção.' : 'Acessório pixel art exclusivo da Loja.') + '</div>' +
          '</div>';
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'sei-pet-shop-btn' + (equipado ? '' : ' prim');
        if (equipado) { btn.textContent = '✅ Equipado'; btn.disabled = true; }
        else if (tem) {
          btn.textContent = 'Equipar';
          btn.onclick = () => { state.accessory = acc.id; saveState(); playSfx('click'); renderLojaTab(); };
        } else {
          btn.textContent = 'Comprar · ' + acc.price + ' 🪙';
          btn.disabled = acc.price > (state.coins || 0);
          btn.onclick = () => {
            if (!gastarMoedas(acc.price)) return;
            state.ownedAccessories.push(acc.id);
            state.accessory = acc.id;
            saveState(); playSfx('win'); triggerAnim('excited', 22);
            registrarEventoDiario('loja', 3, 'Comprou acessório ' + acc.label);
            SEI.notify('🎉 ' + acc.label + ' comprado e equipado!');
            renderLojaTab();
          };
        }
        card.appendChild(btn);
        list.appendChild(card);
      });
    } else if (shopCatAtual === 'auras') {
      AURAS.filter((a) => a.price > 0).forEach((au) => {
        const tem = auraDesbloqueada(au);
        const equipada = state.aura === au.id;
        const card = document.createElement('div');
        card.className = 'sei-pet-shop-card' + (equipada ? ' ativo' : '');
        card.innerHTML =
          '<div class="sei-pet-shop-info">' +
            '<div class="sei-pet-shop-name">' + au.label + '</div>' +
            '<div class="sei-pet-shop-desc">' + au.desc + '</div>' +
          '</div>';
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'sei-pet-shop-btn' + (equipada ? '' : ' prim');
        if (equipada) { btn.textContent = '✅ Equipada'; btn.disabled = true; }
        else if (tem) {
          btn.textContent = 'Equipar';
          btn.onclick = () => { state.aura = au.id; saveState(); playSfx('click'); renderLojaTab(); };
        } else {
          btn.textContent = 'Comprar · ' + au.price + ' 🪙';
          btn.disabled = au.price > (state.coins || 0);
          btn.onclick = () => {
            if (!gastarMoedas(au.price)) return;
            state.ownedAuras.push(au.id);
            state.aura = au.id;
            saveState(); playSfx('win'); triggerAnim('excited', 22);
            registrarEventoDiario('loja', 3, 'Comprou ' + au.label);
            SEI.notify('✨ ' + au.label + ' comprada e equipada!');
            renderLojaTab();
          };
        }
        card.appendChild(btn);
        list.appendChild(card);
      });
    } else if (shopCatAtual === 'upgrades') {
      const info = document.createElement('div');
      info.className = 'sei-pet-hint';
      info.textContent = 'Permanentes na coleção! Funcionam 100% por 7 dias; depois basta um reparo barato (~25%) para renovar.';
      pLoja.appendChild(info);

      UPGRADES.forEach((up) => {
        const ativo = isUpgradeActive(up.id);
        const gasto = isUpgradeWorn(up.id);
        const dias = diasRestantesUpgrade(up.id);
        const statusTxt = ativo
          ? ('✅ Ativo (' + dias + 'd restante' + (dias > 1 ? 's' : '') + ')')
          : gasto
            ? ('⚠️ Desgastado — repare por ' + up.repairCost + ' 🪙')
            : ('Novo · Reparo futuro: ' + up.repairCost + ' 🪙/7d');

        const card = document.createElement('div');
        card.className = 'sei-pet-shop-card' + (ativo ? ' ativo' : (gasto ? ' desgaste' : ''));
        card.innerHTML =
          '<div class="sei-pet-shop-info">' +
            '<div class="sei-pet-shop-name">' + up.icon + ' ' + up.label + '</div>' +
            '<div class="sei-pet-shop-desc">' + up.desc + '<br><strong>' + statusTxt + '</strong></div>' +
          '</div>';
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'sei-pet-shop-btn' + (ativo ? '' : ' prim');
        if (ativo) { btn.textContent = '✅ ' + dias + 'd'; btn.disabled = true; }
        else if (gasto) {
          btn.textContent = '🔧 ' + up.repairCost + ' 🪙';
          btn.disabled = up.repairCost > (state.coins || 0);
          btn.onclick = () => {
            const res = comprarOuRepararUpgrade(up.id);
            SEI.notify(res.msg);
            if (res.ok) { updateMenuStats(); renderLojaTab(); }
          };
        } else {
          btn.textContent = 'Comprar · ' + up.price + ' 🪙';
          btn.disabled = up.price > (state.coins || 0);
          btn.onclick = () => {
            const res = comprarOuRepararUpgrade(up.id);
            SEI.notify(res.msg);
            if (res.ok) {
              registrarEventoDiario('loja', 3, 'Comprou upgrade ' + up.label);
              updateMenuStats();
              renderLojaTab();
            }
          };
        }
        card.appendChild(btn);
        list.appendChild(card);
      });
    }

    pLoja.appendChild(list);
  }

  // ABA 5: MISSÕES & COLEÇÃO
  const pMissoes = panels.missoes;
  function renderMissoesTab() {
    if (!state.missions || state.missions.date !== hojeStr()) state.missions = criarMissoesDia();
    const m = state.missions;
    const w = garantirWhimAtivo();
    pMissoes.innerHTML = '';

    pMissoes.appendChild(sectionLabel('⭐ Vontade do Momento (Whim)'));
    const wBox = document.createElement('div');
    wBox.className = 'sei-pet-whim-box';
    wBox.innerHTML = '<span>' + w.icon + ' <strong>' + w.text + '</strong></span><span class="sei-pet-whim-rw">+' + (w.reward || 4) + ' 🪙</span>';
    pMissoes.appendChild(wBox);

    pMissoes.appendChild(sectionLabel('🎯 Missões de Hoje (' + hojeStr() + ')'));
    const lista = [
      { nome: '📝 Salvar 2 notas no SEI', prog: Math.min(2, m.notesSaved || 0) + '/2', ok: !!m.claimed.notes, rew: '+15 🧠 +5 🪙' },
      { nome: '🎮 Vencer 1 partida em qualquer jogo', prog: Math.min(1, m.gamesWon || 0) + '/1', ok: !!m.claimed.game, rew: '+15 🎾 +5 🪙' },
      { nome: '❤️ Realizar 3 cuidados (comer/banho/brincar)', prog: Math.min(3, m.careActions || 0) + '/3', ok: !!m.claimed.care, rew: '+15 👥 +5 🪙' }
    ];
    for (const it of lista) {
      const row = document.createElement('div');
      row.className = 'sei-pet-mission' + (it.ok ? ' ok' : '');
      row.innerHTML = '<div><strong>' + it.nome + '</strong><div class="sei-pet-hint">' + (it.ok ? '✅ Concluída!' : ('Recompensa: ' + it.rew)) + '</div></div><span>' + it.prog + '</span>';
      pMissoes.appendChild(row);
    }

    pMissoes.appendChild(sectionLabel('🏆 Conquistas & Coleção'));
    const ativosUp = UPGRADES.filter((u) => isUpgradeActive(u.id)).length;
    const totalUp = UPGRADES.filter((u) => hasUpgradeOwned(u.id)).length;
    const fase = typeof getFaseVida === 'function' ? getFaseVida() : { label: '🌱 Filhote' };
    const totalJogos = typeof CATALOGO_JOGOS !== 'undefined' ? CATALOGO_JOGOS.length : 34;
    const statsBox = document.createElement('div');
    statsBox.className = 'sei-pet-hint';
    statsBox.style.cssText = 'background:var(--bg); border:1px solid var(--border); border-radius:9px; padding:9px 10px; line-height:1.55;';
    statsBox.innerHTML =
      '• <strong>Fase de Vida:</strong> ' + fase.label + ' (Dia ' + idadeEmDias() + ')<br>' +
      '• <strong>Moedas atuais:</strong> 🪙 ' + (state.coins || 0) + '<br>' +
      '• <strong>Vitórias totais:</strong> ' + (state.totalWins || 0) + '<br>' +
      '• <strong>Jogos diferentes vencidos:</strong> ' + (state.wonGames || []).length + '/' + totalJogos + '<br>' +
      '• <strong>Melhor combo (streak):</strong> 🔥 ' + ((state.records && state.records.bestStreak) || state.streak || 0) + '<br>' +
      '• <strong>Acessórios liberados:</strong> ' + ACESSORIOS.filter(acessorioDesbloqueado).length + '/' + ACESSORIOS.length + '<br>' +
      '• <strong>Auras liberadas:</strong> ' + AURAS.filter(auraDesbloqueada).length + '/' + AURAS.length + '<br>' +
      '• <strong>Upgrades na coleção:</strong> ' + totalUp + '/' + UPGRADES.length + ' (' + ativosUp + ' ativo(s))';
    pMissoes.appendChild(statsBox);
  }

  modalBg.appendChild(modalCard);
  modalBg.onclick = (e) => { if (e.target === modalBg) modalBg.hidden = true; };
  document.body.appendChild(modalBg);

  function openConfig(tabId) {
    ativarAbaConfig(tabId || 'aparencia');
    modalBg.hidden = false;
  }

  // --- Modal de Jogos ---
  const gameModal = document.createElement('div');
  gameModal.id = GAME_ID;
  gameModal.className = 'modal-bg sei-plg-ui';
  gameModal.hidden = true;

  const gameCard = document.createElement('div');
  gameCard.className = 'modal-card';
  gameCard.style.cssText = 'max-width:430px; max-height:90dvh; overflow-y:auto;';

  const gameHeader = document.createElement('div');
  gameHeader.className = 'sei-pet-game-header';
  const gameTitle = document.createElement('div');
  gameTitle.className = 'sei-pet-game-title';
  const gameCloseBtn = document.createElement('button');
  gameCloseBtn.type = 'button'; gameCloseBtn.className = 'btn-ui'; gameCloseBtn.textContent = '✕';
  gameCloseBtn.onclick = () => closeGame();
  gameHeader.append(gameTitle, gameCloseBtn);

  const gameBody = document.createElement('div');
  gameBody.className = 'sei-pet-game-body';

  gameCard.append(gameHeader, gameBody);
  gameModal.appendChild(gameCard);
  gameModal.onclick = (e) => { if (e.target === gameModal) closeGame(); };
  document.body.appendChild(gameModal);

  let gameCleanup = null;
  let gameToken = 0;

  function isGameActive() { return !gameModal.hidden; }
  function anyModalOpen() {
    const aiEl = document.getElementById(AI_ID);
    const bathEl = document.getElementById(BATH_ID);
    return isGameActive() || !menuModal.hidden || !modalBg.hidden || Boolean(aiEl && !aiEl.hidden) || Boolean(bathEl && !bathEl.hidden);
  }

  // ============================================================
  // MÓDULO 16a: MOTOR UNIVERSAL DE JOGOS, LOBBY SETUP E SWIPE (34 JOGOS)
  // ============================================================
  const GAME_COIN_REWARDS = {
    ttt: 2, rps: 2, reaction: 2, guessnum: 2,
    memory: 3, hangman: 3, anagram: 3, wordsearch: 3, quiz: 3,
    snake: 3, flappy: 3, pacman: 4, lightsout: 3,
    breakout: 4, jumper: 4, invaders: 4, maze: 4, tetris: 4,
    sudoku: 4, '2048': 4, minesweeper: 4, simon: 4, picross: 4,
    conexoes: 4, cartas: 3,
    pictionary: 4, riddle: 4, rpg: 5, detetive: 5, tribunal: 5,
    salafuga: 5, reino: 5, barganha: 4, sobrevivencia: 5
  };

  const GAME_SKILL_MAP = {
    hangman: 'erudicao', anagram: 'erudicao', wordsearch: 'erudicao', quiz: 'erudicao',
    pictionary: 'erudicao', riddle: 'erudicao', conexoes: 'erudicao',
    sudoku: 'logica', '2048': 'logica', minesweeper: 'logica', lightsout: 'logica',
    memory: 'logica', picross: 'logica', ttt: 'logica', detetive: 'logica',
    salafuga: 'logica', maze: 'logica', tetris: 'logica',
    simon: 'musica',
    snake: 'agilidade', flappy: 'agilidade', pacman: 'agilidade', reaction: 'agilidade',
    breakout: 'agilidade', jumper: 'agilidade', invaders: 'agilidade', sobrevivencia: 'agilidade',
    rps: 'carisma', guessnum: 'carisma', cartas: 'carisma', rpg: 'carisma',
    tribunal: 'carisma', reino: 'carisma', barganha: 'carisma'
  };

  const JOGOS_NOTAS_IDS = ['hangman', 'anagram', 'wordsearch', 'quiz'];

  function makeDpad(onDir) {
    const dpad = document.createElement('div');
    dpad.className = 'sei-pet-dpad';
    [['', ''], ['▲', 'up'], ['', ''], ['◀', 'left'], ['', ''], ['▶', 'right'], ['', ''], ['▼', 'down'], ['', '']].forEach(([icon, dir]) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      if (!dir) { btn.className = 'empty'; btn.disabled = true; }
      else { btn.textContent = icon; btn.onclick = () => onDir(dir); }
      dpad.appendChild(btn);
    });
    return dpad;
  }

  // Suporte a gestos de deslizar (swipe) em canvas/tabuleiros no celular
  function bindSwipe(el, onDir) {
    if (!el || typeof onDir !== 'function') return () => {};
    let sx = 0, sy = 0, tracking = false;
    const onStart = (e) => {
      if (!e.touches || !e.touches[0]) return;
      sx = e.touches[0].clientX;
      sy = e.touches[0].clientY;
      tracking = true;
    };
    const onMove = (e) => {
      if (!tracking || !e.touches || !e.touches[0]) return;
      const dx = e.touches[0].clientX - sx;
      const dy = e.touches[0].clientY - sy;
      if (Math.hypot(dx, dy) < 22) return;
      if (e.cancelable) e.preventDefault();
      tracking = false;
      if (Math.abs(dx) > Math.abs(dy)) onDir(dx > 0 ? 'right' : 'left');
      else onDir(dy > 0 ? 'down' : 'up');
    };
    const onEnd = () => { tracking = false; };
    el.addEventListener('touchstart', onStart, { passive: true });
    el.addEventListener('touchmove', onMove, { passive: false });
    el.addEventListener('touchend', onEnd);
    return () => {
      el.removeEventListener('touchstart', onStart);
      el.removeEventListener('touchmove', onMove);
      el.removeEventListener('touchend', onEnd);
    };
  }

  function getCSSVar(name) {
    return getComputedStyle(document.documentElement).getPropertyValue(name).trim() || '#6366f1';
  }

  function extrairPalavrasDaNota(minLen, maxLen, maxQtd) {
    const nota = getCurrentNoteSafe();
    const out = [];
    if (nota && nota.content) {
      const raw = String(nota.content)
        .replace(/```[\s\S]*?```/g, ' ')
        .replace(/<[^>]+>/g, ' ')
        .toUpperCase()
        .normalize('NFD').replace(/[\u0300-\u036f]/g, '')
        .replace(/[^A-Z\s]/g, ' ')
        .split(/\s+/)
        .filter((w) => w.length >= (minLen || 4) && w.length <= (maxLen || 10));
      const seen = new Set();
      for (const w of raw) {
        if (!seen.has(w)) { seen.add(w); out.push(w); }
        if (out.length >= (maxQtd || 25)) break;
      }
    }
    return out;
  }

  // Tela de Preparação (Lobby/Setup) padrão para jogos de IA e Quizz
  // cfg: { subtitle, groups: [{ key, label, type: 'single'|'multi', max, options: [{ id, label }], default }], allowCustomTheme, customPlaceholder, startLabel, onStart }
  function renderGameSetup(cfg) {
    gameBody.innerHTML = '';
    const wrap = document.createElement('div');
    wrap.className = 'sei-pet-setup-wrap';

    const sel = {};
    (cfg.groups || []).forEach((g) => {
      if (g.type === 'multi') {
        sel[g.key] = Array.isArray(g.default) ? g.default.slice(0, g.max || 2) : g.options.slice(0, g.max || 2).map((o) => o.id);
      } else {
        sel[g.key] = g.default || (g.options[0] && g.options[0].id);
      }
    });

    const topRow = document.createElement('div');
    topRow.style.cssText = 'display:flex;justify-content:space-between;align-items:center;gap:8px;';
    const sub = document.createElement('div');
    sub.className = 'sei-pet-hint';
    sub.textContent = cfg.subtitle || 'Personalize a partida ou comece direto:';
    const quickBtn = document.createElement('button');
    quickBtn.type = 'button';
    quickBtn.className = 'sei-pet-shop-btn prim';
    quickBtn.textContent = '⚡ Início Rápido';
    quickBtn.onclick = () => {
      const randSel = {};
      (cfg.groups || []).forEach((g) => {
        const pool = g.options.filter((o) => o.id !== 'livre');
        if (g.type === 'multi') {
          const emb = pool.slice().sort(() => Math.random() - 0.5);
          randSel[g.key] = emb.slice(0, g.max || 2).map((o) => o.id);
        } else {
          const esc = pool[Math.floor(Math.random() * pool.length)] || g.options[0];
          randSel[g.key] = esc ? esc.id : '';
        }
      });
      randSel.customTheme = '';
      playSfx('click');
      cfg.onStart(randSel);
    };
    topRow.append(sub, quickBtn);
    wrap.appendChild(topRow);

    let customInp = null;
    (cfg.groups || []).forEach((g) => {
      const box = document.createElement('div');
      box.className = 'sei-pet-setup-grp';
      const lbl = document.createElement('div');
      lbl.className = 'sei-pet-setup-lbl';
      const countSpan = document.createElement('span');
      const updateCount = () => {
        if (g.type === 'multi') countSpan.textContent = (sel[g.key].length) + '/' + (g.max || 2);
      };
      lbl.append(document.createTextNode(g.label), countSpan);
      updateCount();

      const chipsDiv = document.createElement('div');
      chipsDiv.className = 'sei-pet-setup-chips';
      const btns = [];

      g.options.forEach((opt) => {
        const b = document.createElement('button');
        b.type = 'button';
        const isOn = g.type === 'multi' ? sel[g.key].includes(opt.id) : sel[g.key] === opt.id;
        b.className = 'chip' + (isOn ? ' ativo' : '');
        b.textContent = opt.label;
        b.onclick = () => {
          playSfx('click');
          if (g.type === 'multi') {
            const arr = sel[g.key];
            const idx = arr.indexOf(opt.id);
            if (idx >= 0) {
              if (arr.length > 1) arr.splice(idx, 1);
            } else {
              if (arr.length >= (g.max || 2)) arr.shift();
              arr.push(opt.id);
            }
            btns.forEach((pair) => pair.el.classList.toggle('ativo', arr.includes(pair.id)));
            updateCount();
          } else {
            sel[g.key] = opt.id;
            btns.forEach((pair) => pair.el.classList.toggle('ativo', pair.id === opt.id));
          }
        };
        btns.push({ id: opt.id, el: b });
        chipsDiv.appendChild(b);
      });

      box.append(lbl, chipsDiv);
      wrap.appendChild(box);
    });

    if (cfg.allowCustomTheme !== false) {
      const custBox = document.createElement('div');
      custBox.className = 'sei-pet-setup-grp';
      const clbl = document.createElement('div');
      clbl.className = 'sei-pet-setup-lbl';
      clbl.textContent = '✏️ Assunto / Tema livre opcional (sobrescreve o tema acima)';
      customInp = document.createElement('input');
      customInp.type = 'text';
      customInp.maxLength = 60;
      customInp.placeholder = cfg.customPlaceholder || 'Ex: Império Romano, Startup de Café, Viagem a Marte...';
      customInp.style.cssText = 'width:100%;padding:7px 9px;border-radius:8px;border:1px solid var(--border);background:var(--bg-soft);color:var(--text);font-size:12px;box-sizing:border-box;';
      custBox.append(clbl, customInp);
      wrap.appendChild(custBox);
    }

    const startBtn = document.createElement('button');
    startBtn.type = 'button';
    startBtn.className = 'btn-primary';
    startBtn.style.cssText = 'width:100%;padding:10px;font-weight:700;';
    startBtn.textContent = cfg.startLabel || '▶️ Iniciar Partida';
    startBtn.onclick = () => {
      sel.customTheme = customInp ? customInp.value.trim() : '';
      playSfx('click');
      cfg.onStart(sel);
    };
    wrap.appendChild(startBtn);
    gameBody.appendChild(wrap);
  }

  function finalizarJogo(gameId, gameName, won, rw, title, extraInfo, onReplay) {
    const ehNota = JOGOS_NOTAS_IDS.includes(gameId);
    let hap = Number(rw.hap) || 0;
    let men = Number(rw.men) || 0;
    const ene = Number(rw.ene) || 6;
    const hun = Number(rw.hun) || 4;
    const hyg = Number(rw.hyg) || 3;

    if (state.aspiration === 'arcade') hap = Math.round(hap * 1.3);
    if (state.aspiration === 'erudito' && ehNota) men = Math.round(men * 1.3);

    state.happiness = Math.min(100, (state.happiness || 0) + hap);
    state.mental    = Math.min(100, (state.mental || 0) + men);
    state.social    = Math.min(100, (state.social || 0) + 5);
    state.energy    = Math.max(0, (state.energy || 0) - ene);
    state.hunger    = Math.max(0, (state.hunger || 0) - hun);
    state.hygiene   = Math.max(0, (state.hygiene || 0) - hyg);

    diary.gameCounts[gameName] = (diary.gameCounts[gameName] || 0) + 1;
    const skillId = GAME_SKILL_MAP[gameId] || 'logica';
    const xpGanho = won ? 14 : 5;
    if (typeof addSkillXP === 'function') addSkillXP(skillId, xpGanho);

    let moedasGanhas = 0;
    if (won) {
      state.totalWins = (state.totalWins || 0) + 1;
      if (!state.wonGames.includes(gameId)) state.wonGames.push(gameId);
      moedasGanhas = GAME_COIN_REWARDS[gameId] || 3;
      if (temTraco('competitivo')) moedasGanhas += 1;
      if (isUpgradeActive('clover')) moedasGanhas += 1;
      if (typeof getSkillInfo === 'function' && getSkillInfo(skillId).level >= 5) moedasGanhas += 1;
      ganharMoedas(moedasGanhas, true);
      addMoodlet('confiante');
      registrarAcaoPositiva(state.aspiration === 'arcade' ? 4 : 3);
      avancarMissao('gamesWon');
      registrarEventoDiario('jogo', 2, 'Venceu em ' + gameName + ' (+' + moedasGanhas + ' 🪙)');
      playSfx('win');
    } else {
      registrarAcaoPositiva(1);
      if (temTraco('competitivo')) {
        addMoodlet('frustrado');
        playSfx('grump');
      } else {
        playSfx('click');
      }
      registrarEventoDiario('jogo', 1, 'Jogou ' + gameName);
    }

    cumprirWhimSeCombinar('game_any');
    if (ehNota) cumprirWhimSeCombinar('game_notas');

    atualizarFatosOffline();
    saveDiary();
    saveState();
    syncAllCoinBadges();

    const skMeta = typeof SKILLS_META !== 'undefined' ? SKILLS_META.find((s) => s.id === skillId) : null;
    const linhas = [];
    if (extraInfo) linhas.push(extraInfo);
    if (hap) linhas.push('🎾 +' + hap + ' diversão');
    if (men) linhas.push('🧠 +' + men + ' estímulo mental');
    if (skMeta) linhas.push(skMeta.icon + ' +' + xpGanho + ' XP em ' + skMeta.label);
    if (moedasGanhas) linhas.push('🪙 +' + moedasGanhas + ' moedas (Saldo: ' + (state.coins || 0) + ' 🪙)');
    else linhas.push('Saldo atual: 🪙 ' + (state.coins || 0));
    linhas.push('⚡ -' + ene + ' energia · 🍖 -' + hun + ' fome');

    gameBody.innerHTML = '';
    const result = document.createElement('div');
    result.className = 'sei-pet-game-result ' + (won ? 'win' : 'lose');
    result.style.cssText = 'font-size:13.5px;padding:16px;text-align:center;white-space:pre-line;';
    result.textContent = title + '\n\n' + linhas.join('\n');

    const btnRow = document.createElement('div');
    btnRow.className = 'sei-pet-game-btns';
    const again = document.createElement('button');
    again.type = 'button'; again.className = 'btn-primary'; again.textContent = '🔁 Jogar de novo';
    again.onclick = onReplay;
    const close = document.createElement('button');
    close.type = 'button'; close.className = 'btn-sec'; close.textContent = 'Fechar';
    close.onclick = () => closeGame();
    btnRow.append(again, close);
    gameBody.append(result, btnRow);
    triggerAnim(won ? 'excited' : (temTraco('competitivo') ? 'angry' : 'happy'), 25);
  }

  function closeGame() {
    if (gameCleanup) { try { gameCleanup(); } catch (e) {} gameCleanup = null; }
    gameModal.hidden = true;
    gameBody.innerHTML = '';
    if (!state.sleeping && state.happiness > 70) triggerAnim('happy', 18);
    saveState();
  }

  // ============================================================
  // MÓDULO 16b: BANCO DIÁRIO DE JOGOS RENOVÁVEL POR IA (HISTÓRICO 5 DIAS)
  // Executa 1x/dia na 1ª abertura; só apaga pacotes >5d APÓS salvar novo pacote válido
  // ============================================================
  const GAME_BANK_LS_KEY = 'sei:plg:pet-ia:gamebank:v5';
  const GAME_BANK_RETENTION_DAYS = 5;

  const defaultGameBank = {
    packs: [],        // [{ id, date, ts, palavras: [], quiz: [], conexoes: [], cartas: [] }]
    lastDate: '',
    updatedAt: 0
  };
  let gameBank = Object.assign({}, defaultGameBank, { packs: [] });

  try {
    const savedGB = JSON.parse(localStorage.getItem(GAME_BANK_LS_KEY) || 'null');
    if (savedGB && typeof savedGB === 'object') {
      gameBank = Object.assign({}, defaultGameBank, savedGB);
      if (!Array.isArray(gameBank.packs)) gameBank.packs = [];
      if (!Number.isFinite(Number(gameBank.updatedAt))) gameBank.updatedAt = 0;
    }
  } catch (e) {}

  function saveGameBank() {
    gameBank.updatedAt = Date.now();
    try { localStorage.setItem(GAME_BANK_LS_KEY, JSON.stringify(gameBank)); } catch (e) {}
    if (petStore) petStore.set('gamebank', gameBank).catch(() => {});
  }

  function hidratarGameBank(dbVal) {
    if (dbVal && typeof dbVal === 'object' && (Number(dbVal.updatedAt) || 0) > (Number(gameBank.updatedAt) || 0)) {
      gameBank = Object.assign({}, defaultGameBank, dbVal);
      if (!Array.isArray(gameBank.packs)) gameBank.packs = [];
    }
  }

  function limparPalavraBanco(txt) {
    return String(txt || '')
      .toUpperCase()
      .normalize('NFD').replace(/[\u0300-\u036f]/g, '')
      .replace(/[^A-Z]/g, '');
  }

  // Gera 1 pacote diário renovando vocabulário de Palavras, Quizz, Conexões 4x4 e Cartas
  async function renovarBancoJogosIA(forcar) {
    if (typeof SEI.askAI !== 'function' || !navigator.onLine) {
      return { ok: false, msg: 'Sem conexão ou IA indisponível.' };
    }
    if (!forcar && state.aiPerms && state.aiPerms.bancoJogosDiario === false) {
      return { ok: false, msg: 'Renovação diária do banco de jogos desativada.' };
    }
    const hoje = hojeStr();
    if (!forcar && gameBank.lastDate === hoje) {
      return { ok: false, msg: 'Banco de jogos de hoje já está atualizado.' };
    }

    const notas = typeof SEI.listNotes === 'function' ? SEI.listNotes() : [];
    const temasNotas = notas
      .slice()
      .sort((a, b) => (b.updatedAt || 0) - (a.updatedAt || 0))
      .slice(0, 5)
      .map((n) => String(n.title || '').slice(0, 28))
      .filter(Boolean)
      .join(', ');

    const prompt = [
      'Gere um pacote diario variado em portugues para jogos educativos/divertidos.',
      temasNotas ? ('Pode misturar cultura geral com temas ligados a: ' + temasNotas + '.') : 'Use temas variados de cultura geral, ciencia, historia, cotidiano e tecnologia.',
      'Retorne APENAS JSON valido sem markdown seguindo exatamente esta estrutura:',
      '{"palavras":[{"p":"PALAVRA","d":"dica curta"}],',
      '"quiz":[{"q":"pergunta curta","o":["op1","op2","op3","op4"],"a":0}],',
      '"conexoes":[{"grupos":[{"nome":"Categoria 1","itens":["A","B","C","D"]},{"nome":"Categoria 2","itens":["E","F","G","H"]},{"nome":"Categoria 3","itens":["I","J","K","L"]},{"nome":"Categoria 4","itens":["M","N","O","P"]}]}],',
      '"cartas":[{"nome":"Nome da Carta","emoji":"🔥","skill":"erudicao|logica|musica|carisma|agilidade","poder":4,"efeito":"frase curta"}]}',
      'Gere 8 palavras (5 a 9 letras sem espaco), 3 perguntas de quiz, 1 desafio de conexoes (4 grupos de 4 palavras curtas e distintas) e 3 cartas.'
    ].join(' ');

    const raw = await chamarIASegura(prompt, 'Voce e um curador de jogos em portugues. Responda SOMENTE JSON puro e valido.');
    const p = typeof extrairJSONSeguro === 'function' ? extrairJSONSeguro(raw) : null;
    if (!p || typeof p !== 'object') {
      return { ok: false, msg: 'IA não retornou JSON válido para o banco.' };
    }

    // Validação defensiva por seção
    const palavras = Array.isArray(p.palavras)
      ? p.palavras
          .map((it) => ({ p: limparPalavraBanco(it && (it.p || it.palavra)), d: String((it && (it.d || it.dica)) || '').trim().slice(0, 80) }))
          .filter((it) => it.p.length >= 4 && it.p.length <= 10)
          .slice(0, 10)
      : [];

    const quiz = Array.isArray(p.quiz)
      ? p.quiz
          .map((it) => ({
            q: String((it && it.q) || '').trim().slice(0, 150),
            o: Array.isArray(it && it.o) ? it.o.map((x) => String(x || '').trim().slice(0, 70)).filter(Boolean).slice(0, 4) : [],
            a: Math.max(0, Math.min(3, Number(it && it.a) || 0))
          }))
          .filter((it) => it.q.length >= 10 && it.o.length === 4)
          .slice(0, 5)
      : [];

    const conexoes = [];
    if (Array.isArray(p.conexoes)) {
      for (const c of p.conexoes) {
        const grps = Array.isArray(c && c.grupos) ? c.grupos : [];
        if (grps.length !== 4) continue;
        const okGrps = grps
          .map((g) => ({
            nome: String((g && g.nome) || '').trim().slice(0, 32),
            itens: Array.isArray(g && g.itens) ? g.itens.map((x) => String(x || '').trim().toUpperCase().slice(0, 16)).filter(Boolean).slice(0, 4) : []
          }))
          .filter((g) => g.nome && g.itens.length === 4);
        const unicos = new Set(okGrps.flatMap((g) => g.itens));
        if (okGrps.length === 4 && unicos.size === 16) conexoes.push({ grupos: okGrps });
      }
    }

    const skillsValidas = ['erudicao', 'logica', 'musica', 'carisma', 'agilidade'];
    const cartas = Array.isArray(p.cartas)
      ? p.cartas
          .map((c) => ({
            nome: String((c && c.nome) || '').trim().slice(0, 26),
            emoji: String((c && c.emoji) || '✨').trim().slice(0, 4),
            skill: skillsValidas.includes(c && c.skill) ? c.skill : 'carisma',
            poder: Math.max(2, Math.min(7, Number(c && c.poder) || 4)),
            efeito: String((c && c.efeito) || '').trim().slice(0, 65)
          }))
          .filter((c) => c.nome.length >= 2)
          .slice(0, 4)
      : [];

    const totalItens = palavras.length + quiz.length + conexoes.length + cartas.length;
    if (totalItens < 3) {
      return { ok: false, msg: 'Pacote insuficiente gerado pela IA.' };
    }

    // DELETE DE SEGURANÇA (ATÔMICO): salva novo pacote primeiro; SÓ DEPOIS remove pacotes > 5 dias
    const agora = Date.now();
    const novoPack = { id: 'gb_' + agora, date: hoje, ts: agora, palavras, quiz, conexoes, cartas };
    if (!Array.isArray(gameBank.packs)) gameBank.packs = [];
    // Substitui pacote do mesmo dia caso usuário clique em renovar manualmente
    gameBank.packs = gameBank.packs.filter((pk) => pk.date !== hoje);
    gameBank.packs.push(novoPack);

    const limiteMs = GAME_BANK_RETENTION_DAYS * 86400000;
    const dentroPrazo = gameBank.packs.filter((pk) => (agora - (Number(pk.ts) || 0)) <= limiteMs);
    gameBank.packs = (dentroPrazo.length ? dentroPrazo : [novoPack]).slice(-GAME_BANK_RETENTION_DAYS);
    gameBank.lastDate = hoje;
    saveGameBank();

    return {
      ok: true,
      msg: '📦 Banco de Jogos renovado! (+' + palavras.length + ' palavras, +' + quiz.length + ' quiz, +' + conexoes.length + ' conexões, +' + cartas.length + ' cartas)'
    };
  }

  function getBancoPalavrasIA() {
    const out = [];
    (gameBank.packs || []).forEach((pk) => {
      if (Array.isArray(pk.palavras)) pk.palavras.forEach((x) => { if (x && x.p) out.push(x); });
    });
    return out;
  }

  function getBancoQuizIA() {
    const out = [];
    (gameBank.packs || []).forEach((pk) => {
      if (Array.isArray(pk.quiz)) pk.quiz.forEach((x) => { if (x && x.q) out.push(x); });
    });
    return out;
  }

  function getBancoConexoesIA() {
    const out = [];
    (gameBank.packs || []).forEach((pk) => {
      if (Array.isArray(pk.conexoes)) pk.conexoes.forEach((x) => { if (x && x.grupos) out.push(x); });
    });
    return out;
  }

  function getBancoCartasIA() {
    const out = [];
    (gameBank.packs || []).forEach((pk) => {
      if (Array.isArray(pk.cartas)) pk.cartas.forEach((x) => { if (x && x.nome) out.push(x); });
    });
    return out;
  }

  function getStatusBancoJogos() {
    const packs = Array.isArray(gameBank.packs) ? gameBank.packs : [];
    return {
      diasAtivos: packs.length,
      maxDias: GAME_BANK_RETENTION_DAYS,
      lastDate: gameBank.lastDate || 'Nunca',
      palavras: getBancoPalavrasIA().length,
      quiz: getBancoQuizIA().length,
      conexoes: getBancoConexoesIA().length,
      cartas: getBancoCartasIA().length
    };
  }

  // ============================================================
  // MÓDULO 17a: JOGOS DE PALAVRAS (PRIORIDADE: NOTA -> BANCO IA 5D -> CURADO)
  // ============================================================
  const PALAVRAS_OFFLINE_CURADAS = [
    { p: 'CRIATIVO', d: 'Quem inventa soluções originais' },
    { p: 'MEMORIA',  d: 'Capacidade de lembrar fatos e ideias' },
    { p: 'PROJETO',  d: 'Plano estruturado para tirar algo do papel' },
    { p: 'ESTUDO',   d: 'Dedicação para aprender um assunto' },
    { p: 'MASCOTE',  d: 'Companheiro simbólico e carismático' },
    { p: 'PIXELADO', d: 'Estilo visual feito de quadradinhos retrô' },
    { p: 'ALGORITMO', d: 'Sequência lógica de passos para resolver algo' },
    { p: 'CADERNO',  d: 'Onde se guardam anotações e rascunhos' },
    { p: 'ENIGMA',   d: 'Mistério ou charada para decifrar' },
    { p: 'BUSSOLA',  d: 'Instrumento que aponta o norte' },
    { p: 'LABIRINTO', d: 'Caminho cheio de curvas e saídas falsas' },
    { p: 'HORIZONTE', d: 'Linha onde o céu parece tocar a terra' },
    { p: 'SINERGIA', d: 'Quando duas partes juntas rendem mais' },
    { p: 'TECLADO',  d: 'Usado para digitar palavras e códigos' },
    { p: 'GALAXIA',  d: 'Conjunto gigante de estrelas e planetas' },
    { p: 'CAFETEIRA', d: 'Prepara a bebida favorita de quem estuda' },
    { p: 'FLOREIRA', d: 'Recipiente para cultivar plantas' },
    { p: 'ORQUESTRA', d: 'Grande grupo de músicos tocando juntos' }
  ];

  function obterPoolPalavras(minLen, maxLen) {
    const daNota = extrairPalavrasDaNota(minLen || 5, maxLen || 9, 25);
    if (daNota.length >= 2) {
      const nota = getCurrentNoteSafe();
      return {
        origem: 'nota',
        origemLabel: '📝 Nota "' + String((nota && nota.title) || 'atual').slice(0, 22) + '"',
        itens: daNota.map((w) => ({ p: w, d: 'Palavra da sua nota aberta' }))
      };
    }
    const doBancoIA = getBancoPalavrasIA().filter((x) => x.p.length >= (minLen || 4) && x.p.length <= (maxLen || 10));
    if (doBancoIA.length >= 3) {
      return { origem: 'ia', origemLabel: '📦 Banco IA (5 dias)', itens: doBancoIA };
    }
    const curadas = PALAVRAS_OFFLINE_CURADAS.filter((x) => x.p.length >= (minLen || 4) && x.p.length <= (maxLen || 10));
    return { origem: 'offline', origemLabel: '📚 Vocabulário AIPIM', itens: curadas };
  }

  // --- 1. FORCA DA NOTA / BANCO IA ---
  function gameHangman() {
    const pool = obterPoolPalavras(5, 9);
    const esc = pool.itens[Math.floor(Math.random() * pool.itens.length)] || PALAVRAS_OFFLINE_CURADAS[0];
    const word = esc.p;
    const guessed = new Set();
    let errors = 0;
    const maxErr = 6;
    const stages = ['🙂', '😐', '😕', '😟', '😰', '😵', '💀'];

    gameTitle.textContent = '🪢 Forca (' + (pool.origem === 'nota' ? 'Nota' : (pool.origem === 'ia' ? 'Banco IA' : 'Geral')) + ')';
    const statusEl = document.createElement('div'); statusEl.className = 'sei-pet-game-status';
    const dicaEl = document.createElement('div');
    dicaEl.className = 'sei-pet-hint';
    dicaEl.style.cssText = 'text-align:center;margin-bottom:6px;';
    dicaEl.textContent = pool.origemLabel + (esc.d ? (' · Dica: ' + esc.d) : '');
    const wordEl = document.createElement('div');
    wordEl.style.cssText = 'text-align:center;font-size:24px;letter-spacing:6px;font-weight:800;margin:10px 0;';
    const kb = document.createElement('div'); kb.className = 'sei-pet-kb';
    gameBody.innerHTML = '';
    gameBody.append(statusEl, dicaEl, wordEl, kb);

    function render() {
      const disp = word.split('').map((c) => (guessed.has(c) ? c : '_')).join(' ');
      wordEl.textContent = disp;
      statusEl.textContent = stages[errors] + ' Erros: ' + errors + '/' + maxErr;
      if (!disp.includes('_')) {
        finalizarJogo('hangman', 'Forca', true, { hap: 20, men: 20, ene: 6, hun: 4 }, '🎉 Palavra descoberta!', 'Palavra: ' + word, () => openGame('hangman'));
      } else if (errors >= maxErr) {
        finalizarJogo('hangman', 'Forca', false, { hap: 8, men: 10, ene: 6, hun: 4 }, '😵 Fim das tentativas!', 'A palavra era: ' + word, () => openGame('hangman'));
      }
    }

    'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('').forEach((l) => {
      const b = document.createElement('button');
      b.type = 'button'; b.textContent = l;
      b.onclick = () => {
        b.disabled = true; guessed.add(l);
        if (!word.includes(l)) { errors++; playSfx('grump'); }
        else playSfx('click');
        render();
      };
      kb.appendChild(b);
    });
    render();
  }

  // --- 2. ANAGRAMA / PALAVRAS DA NOTA ---
  function gameAnagram() {
    const pool = obterPoolPalavras(5, 9);
    const esc = pool.itens[Math.floor(Math.random() * pool.itens.length)] || PALAVRAS_OFFLINE_CURADAS[0];
    const word = esc.p;
    let scr = word;
    for (let t = 0; t < 8 && scr === word; t++) scr = word.split('').sort(() => Math.random() - 0.5).join('');
    let tries = 3;

    gameTitle.textContent = '🔀 Palavras Embaralhadas';
    const statusEl = document.createElement('div'); statusEl.className = 'sei-pet-game-status';
    statusEl.textContent = pool.origemLabel + (esc.d ? (' · ' + esc.d) : '');
    const box = document.createElement('div');
    box.style.cssText = 'text-align:center;font-size:26px;font-weight:800;letter-spacing:6px;padding:14px;background:var(--bg);border:1px solid var(--border);border-radius:10px;margin:8px 0;';
    box.textContent = scr;
    const inp = document.createElement('input');
    inp.type = 'text'; inp.placeholder = 'Digite a palavra correta...';
    inp.style.cssText = 'width:100%;padding:9px;border-radius:8px;border:1px solid var(--border);background:var(--bg);color:var(--text);text-align:center;font-size:15px;font-weight:700;text-transform:uppercase;box-sizing:border-box;';
    const btn = document.createElement('button');
    btn.type = 'button'; btn.className = 'btn-primary'; btn.style.cssText = 'width:100%;margin-top:8px;'; btn.textContent = 'Verificar (3 tentativas)';
    gameBody.innerHTML = '';
    gameBody.append(statusEl, box, inp, btn);

    const check = () => {
      const val = inp.value.trim().toUpperCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
      if (!val) return;
      if (val === word) {
        finalizarJogo('anagram', 'Palavras', true, { hap: 20, men: 20, ene: 6, hun: 4 }, '🎉 Acertou em cheio!', 'Palavra: ' + word, () => openGame('anagram'));
      } else {
        tries--;
        playSfx('grump');
        if (tries <= 0) {
          finalizarJogo('anagram', 'Palavras', false, { hap: 8, men: 10, ene: 6, hun: 4 }, '😅 Quase lá!', 'A resposta era: ' + word, () => openGame('anagram'));
        } else {
          statusEl.textContent = '❌ Não é "' + val + '" · Dica: começa com "' + word[0] + '" (' + word.length + ' letras)';
          btn.textContent = 'Verificar (' + tries + ' restante' + (tries > 1 ? 's' : '') + ')';
          inp.value = ''; inp.focus();
        }
      }
    };
    btn.onclick = check;
    inp.onkeydown = (e) => { if (e.key === 'Enter') check(); };
    setTimeout(() => inp.focus(), 50);
  }

  // --- 3. CAÇA-PALAVRAS ---
  function gameWordSearch() {
    const pool = obterPoolPalavras(4, 8);
    const emb = pool.itens.slice().sort(() => Math.random() - 0.5);
    const baseWords = emb.slice(0, 6).map((x) => x.p);
    while (baseWords.length < 5) {
      const f = PALAVRAS_OFFLINE_CURADAS[baseWords.length].p;
      if (!baseWords.includes(f)) baseWords.push(f);
    }

    const size = 10;
    const grid = Array.from({ length: size }, () => Array(size).fill(''));
    const placed = [];
    const dirs = [[0, 1], [1, 0], [1, 1], [0, -1], [-1, 0]];

    for (const w of baseWords) {
      if (w.length > size) continue;
      for (let t = 0; t < 50; t++) {
        const d = dirs[Math.floor(Math.random() * dirs.length)];
        const sr = Math.floor(Math.random() * size), sc = Math.floor(Math.random() * size);
        let ok = true;
        for (let i = 0; i < w.length; i++) {
          const r = sr + d[0] * i, c = sc + d[1] * i;
          if (r < 0 || r >= size || c < 0 || c >= size || (grid[r][c] && grid[r][c] !== w[i])) { ok = false; break; }
        }
        if (ok) {
          const cells = [];
          for (let i = 0; i < w.length; i++) {
            const r = sr + d[0] * i, c = sc + d[1] * i;
            grid[r][c] = w[i]; cells.push(r * size + c);
          }
          placed.push({ word: w, cells, found: false });
          break;
        }
      }
    }
    const abc = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    for (let r = 0; r < size; r++) for (let c = 0; c < size; c++) if (!grid[r][c]) grid[r][c] = abc[Math.floor(Math.random() * 26)];

    gameTitle.textContent = '🔤 Caça-Palavras';
    const statusEl = document.createElement('div'); statusEl.className = 'sei-pet-game-status';
    statusEl.textContent = pool.origemLabel + ' · Toque no início e fim da palavra';
    const gridEl = document.createElement('div'); gridEl.className = 'sei-pet-ws-grid';
    gridEl.style.gridTemplateColumns = 'repeat(' + size + ', 1fr)';
    const wordsEl = document.createElement('div'); wordsEl.className = 'sei-pet-ws-words';
    gameBody.innerHTML = ''; gameBody.append(statusEl, gridEl, wordsEl);

    let startIdx = null;
    const cellEls = [];
    for (let r = 0; r < size; r++) for (let c = 0; c < size; c++) {
      const idx = r * size + c;
      const cell = document.createElement('div');
      cell.className = 'sei-pet-ws-cell'; cell.textContent = grid[r][c];
      cell.onclick = () => {
        if (startIdx === null) { startIdx = idx; cell.classList.add('selected'); return; }
        if (startIdx === idx) { startIdx = null; cell.classList.remove('selected'); return; }
        const r1 = Math.floor(startIdx / size), c1 = startIdx % size;
        const r2 = Math.floor(idx / size), c2 = idx % size;
        const dr = r2 - r1, dc = c2 - c1;
        const steps = Math.max(Math.abs(dr), Math.abs(dc));
        cellEls[startIdx].classList.remove('selected'); startIdx = null;
        if (dr !== 0 && dc !== 0 && Math.abs(dr) !== Math.abs(dc)) return;
        const sr = dr === 0 ? 0 : dr / Math.abs(dr), sc = dc === 0 ? 0 : dc / Math.abs(dc);
        const path = [];
        for (let i = 0; i <= steps; i++) path.push((r1 + sr * i) * size + (c1 + sc * i));
        const match = placed.find((p) => !p.found && p.cells.length === path.length &&
          (p.cells.every((v, i) => v === path[i]) || p.cells.every((v, i) => v === path[path.length - 1 - i])));
        if (match) {
          match.found = true;
          match.cells.forEach((ci) => cellEls[ci].classList.add('found'));
          playSfx('coin');
          renderWords();
          if (placed.every((p) => p.found)) {
            finalizarJogo('wordsearch', 'Caça-Palavras', true, { hap: 22, men: 25, ene: 8, hun: 5 }, '🎉 Todas encontradas!', 'Palavras: ' + placed.length, () => openGame('wordsearch'));
          }
        }
      };
      cellEls.push(cell); gridEl.appendChild(cell);
    }

    function renderWords() {
      wordsEl.innerHTML = '';
      placed.forEach((p) => {
        const s = document.createElement('span');
        s.className = 'sei-pet-ws-word' + (p.found ? ' found' : '');
        s.textContent = p.word;
        wordsEl.appendChild(s);
      });
    }
    renderWords();
  }

  // ============================================================
  // MÓDULO 17b: HÍBRIDOS COM BANCO IA (5 DIAS) + OFFLINE CURADO
  // ============================================================
  const QUIZ_OFFLINE_BANCO = [
    { q: 'Qual estrutura guarda dados como chave e valor em ordem rápida?', o: ['Tabela Hash / Dicionário', 'Pilha Linear', 'Lista Ligada', 'Árvore Unária'], a: 0 },
    { q: 'Qual planeta do Sistema Solar é conhecido como Planeta Vermelho?', o: ['Vênus', 'Marte', 'Júpiter', 'Mercúrio'], a: 1 },
    { q: 'Em computação, o que significa a sigla API?', o: ['Arquivo Público Interno', 'Interface de Programação de Aplicações', 'Algoritmo de Processamento Inicial', 'Acesso Privado Integrado'], a: 1 },
    { q: 'Qual método de estudo divide o foco em blocos de 25 minutos?', o: ['Kanban', 'Scrum', 'Pomodoro', 'Zettelkasten'], a: 2 },
    { q: 'O que caracteriza o sistema de notas Zettelkasten?', o: ['Notas conectadas por links e ideias atômicas', 'Arquivos apagados toda semana', 'Apenas tabelas financeiras', 'Textos sem títulos'], a: 0 },
    { q: 'Qual elemento químico tem o símbolo "O"?', o: ['Ouro', 'Ósmio', 'Oxigênio', 'Ozônio'], a: 2 },
    { q: 'Quantos graus tem a soma dos ângulos internos de um triângulo?', o: ['90°', '180°', '270°', '360°'], a: 1 },
    { q: 'Qual é o maior oceano da Terra?', o: ['Atlântico', 'Índico', 'Ártico', 'Pacífico'], a: 3 },
    { q: 'Em lógica, se "todo A é B" e "X é A", então:', o: ['X nunca é B', 'X é obrigatoriamente B', 'Todo B é A', 'Não é possível saber'], a: 1 },
    { q: 'Qual instrumento mede a pressão atmosférica?', o: ['Termômetro', 'Anemômetro', 'Barômetro', 'Higrômetro'], a: 2 }
  ];

  // --- 4. QUIZZ (SETUP RÁPIDO: NOTA / BANCO IA 5D / GERAL) ---
  function gameQuiz() {
    const nota = getCurrentNoteSafe();
    const temNota = Boolean(nota && String(nota.content || '').trim().length >= 60);
    const bankCount = getBancoQuizIA().length;

    gameTitle.textContent = '❓ Quizz AIPIM';
    renderGameSetup({
      subtitle: 'Escolha de onde vêm as perguntas (' + bankCount + ' no Banco IA):',
      allowCustomTheme: true,
      customPlaceholder: 'Opcional: assunto para a IA gerar perguntas agora (ex: Astronomia)...',
      groups: [
        {
          key: 'fonte',
          label: '📚 Fonte das Perguntas',
          type: 'single',
          default: temNota ? 'nota' : (bankCount >= 3 ? 'banco' : 'geral'),
          options: [
            { id: 'nota',  label: temNota ? '📝 Nota Aberta' : '📝 Nota (abra uma)' },
            { id: 'banco', label: '📦 Banco IA (' + bankCount + ')' },
            { id: 'geral', label: '🌍 Cultura Geral' }
          ]
        },
        {
          key: 'qtd',
          label: '🔢 Quantidade',
          type: 'single',
          default: '3',
          options: [
            { id: '3', label: '⚡ 3 perguntas' },
            { id: '5', label: '🏆 5 perguntas' }
          ]
        }
      ],
      startLabel: '▶️ Começar Quizz',
      onStart: (cfg) => iniciarPartidaQuiz(cfg)
    });
  }

  async function iniciarPartidaQuiz(cfg) {
    const token = ++gameToken;
    const qtd = Number(cfg.qtd) || 3;
    const nota = getCurrentNoteSafe();
    const usarIA = typeof SEI.askAI === 'function' && navigator.onLine;
    let questions = [];

    if (cfg.customTheme && usarIA) {
      gameBody.innerHTML = '<div class="sei-pet-game-status">🤖 Criando ' + qtd + ' perguntas sobre "' + cfg.customTheme + '"...</div>';
      const raw = await chamarIASegura(
        'Crie ' + qtd + ' perguntas de multipla escolha sobre "' + cfg.customTheme + '". Retorne APENAS JSON: [{"q":"...","o":["a","b","c","d"],"a":0}]',
        'Responda somente JSON valido.'
      );
      if (token !== gameToken || !isGameActive()) return;
      try {
        const limpo = String(raw || '').replace(/```json/gi, '').replace(/```/g, '').trim();
        const i0 = limpo.indexOf('['), i1 = limpo.lastIndexOf(']');
        if (i0 >= 0 && i1 > i0) questions = JSON.parse(limpo.slice(i0, i1 + 1));
      } catch (e) {}
    } else if (cfg.fonte === 'nota' && nota && String(nota.content || '').trim().length >= 60 && usarIA) {
      gameBody.innerHTML = '<div class="sei-pet-game-status">🤖 Gerando Quizz da nota "' + String(nota.title || '').slice(0, 22) + '"...</div>';
      const raw = await chamarIASegura(
        'Crie ' + qtd + ' perguntas de multipla escolha sobre este texto. Retorne APENAS JSON: [{"q":"...","o":["a","b","c","d"],"a":0}]\n\n' + String(nota.content).slice(0, 1800),
        'Responda somente JSON valido.'
      );
      if (token !== gameToken || !isGameActive()) return;
      try {
        const limpo = String(raw || '').replace(/```json/gi, '').replace(/```/g, '').trim();
        const i0 = limpo.indexOf('['), i1 = limpo.lastIndexOf(']');
        if (i0 >= 0 && i1 > i0) questions = JSON.parse(limpo.slice(i0, i1 + 1));
      } catch (e) {}
    }

    if (!Array.isArray(questions) || !questions.length) {
      const poolIA = getBancoQuizIA();
      const base = (cfg.fonte === 'banco' && poolIA.length)
        ? poolIA.concat(QUIZ_OFFLINE_BANCO)
        : QUIZ_OFFLINE_BANCO.concat(poolIA);
      questions = base.slice().sort(() => Math.random() - 0.5).slice(0, qtd);
    }

    let qi = 0, score = 0;
    function showQ() {
      if (qi >= questions.length) {
        const meta = Math.ceil(questions.length * 0.6);
        finalizarJogo('quiz', 'Quizz', score >= meta, { hap: 18, men: 25, ene: 6, hun: 4 },
          score >= meta ? '🏆 Mandou bem no Quizz!' : '📚 Bom treino!',
          'Acertos: ' + score + '/' + questions.length, () => openGame('quiz'));
        return;
      }
      const q = questions[qi];
      gameBody.innerHTML = '';
      const st = document.createElement('div'); st.className = 'sei-pet-game-status';
      st.textContent = 'Pergunta ' + (qi + 1) + '/' + questions.length + ' · Acertos: ' + score;
      const qEl = document.createElement('div'); qEl.className = 'sei-pet-quiz-question'; qEl.textContent = q.q;
      const opts = document.createElement('div'); opts.className = 'sei-pet-quiz-options';
      (q.o || []).forEach((opt, i) => {
        const b = document.createElement('button');
        b.type = 'button'; b.className = 'sei-pet-quiz-option'; b.textContent = opt;
        b.onclick = () => {
          Array.from(opts.children).forEach((c) => { c.disabled = true; });
          if (i === q.a) { b.classList.add('correct'); score++; playSfx('coin'); }
          else { b.classList.add('wrong'); if (opts.children[q.a]) opts.children[q.a].classList.add('correct'); playSfx('grump'); }
          setTimeout(() => { if (token === gameToken && isGameActive()) { qi++; showQ(); } }, 850);
        };
        opts.appendChild(b);
      });
      gameBody.append(st, qEl, opts);
    }
    showQ();
  }

  // --- 5. CONEXÕES 4×4 (BANCO IA 5 DIAS + BANCO CURADO OFFLINE) ---
  const CONEXOES_OFFLINE_BANCO = [
    {
      grupos: [
        { nome: '☕ Bebidas Quentes',     itens: ['CAFE', 'CHA', 'CHOCOLATE', 'CAPPUCCINO'] },
        { nome: '🪐 Planetas',            itens: ['MARTE', 'VENUS', 'SATURNO', 'NETUNO'] },
        { nome: '🎸 Instrumentos',        itens: ['VIOLAO', 'PIANO', 'BATERIA', 'FLAUTA'] },
        { nome: '💻 Partes do PC',        itens: ['MOUSE', 'TECLADO', 'MONITOR', 'PROCESSADOR'] }
      ]
    },
    {
      grupos: [
        { nome: '🎲 Jogos Clássicos',     itens: ['XADREZ', 'DAMAS', 'DOMINO', 'BARALHO'] },
        { nome: '🌧️ Fenômenos do Clima',  itens: ['TROVAO', 'NEBLINA', 'GAROA', 'VENTANIA'] },
        { nome: '🧭 Coisas que Apontam',  itens: ['BUSSOLA', 'SETA', 'PONTEIRO', 'FAROL'] },
        { nome: '📚 Itens de Estudo',     itens: ['CADERNO', 'CANETA', 'MARCADOR', 'APOSTILA'] }
      ]
    },
    {
      grupos: [
        { nome: '🍎 Frutas Vermelhas',    itens: ['MORANGO', 'CEREJA', 'FRAMBOESA', 'AMORA'] },
        { nome: '🐾 Animais Noturnos',    itens: ['CORUJA', 'MORCEGO', 'LOBO', 'RAPOSA'] },
        { nome: '⛵ Coisas do Mar',       itens: ['ANCORA', 'VELA', 'CONVES', 'LEME'] },
        { nome: '⚡ Sinônimos de Rápido', itens: ['VELOZ', 'AGIL', 'LIGEIRO', 'CELERE'] }
      ]
    },
    {
      grupos: [
        { nome: '🎭 Gêneros de Filme',    itens: ['COMEDIA', 'SUSPENSE', 'DRAMA', 'AVENTURA'] },
        { nome: '🧩 Tipos de Enigma',     itens: ['CHARADA', 'LABIRINTO', 'ANAGRAMA', 'SUDOKU'] },
        { nome: '🏔️ Formas de Relevo',    itens: ['SERRA', 'PLANALTO', 'VALE', 'PENHASCO'] },
        { nome: '🔑 Objetos de Metal',    itens: ['CHAVE', 'MOEDA', 'CADEADO', 'PREGO'] }
      ]
    },
    {
      grupos: [
        { nome: '🎨 Cores Primárias/Base', itens: ['AZUL', 'AMARELO', 'VERMELHO', 'VERDE'] },
        { nome: '⏳ Medidas de Tempo',     itens: ['SEGUNDO', 'MINUTO', 'DECADA', 'SECULO'] },
        { nome: '🏰 Peças de Castelo',     itens: ['TORRE', 'MURALHA', 'FOSSO', 'PORTAO'] },
        { nome: '🔥 Coisas que Brilham',   itens: ['ESTRELA', 'BRASA', 'RELAMPAGO', 'VAGALUME'] }
      ]
    }
  ];

  function gameConexoes() {
    const iaSets = getBancoConexoesIA();
    const pool = iaSets.length ? iaSets.concat(CONEXOES_OFFLINE_BANCO) : CONEXOES_OFFLINE_BANCO;
    const desafio = pool[Math.floor(Math.random() * pool.length)];
    const coresGrp = ['#fde047', '#86efac', '#93c5fd', '#f9a8d4'];

    let restantes = [];
    desafio.grupos.forEach((g, gi) => {
      g.itens.forEach((txt) => restantes.push({ txt, gi }));
    });
    restantes.sort(() => Math.random() - 0.5);

    const resolvidos = [];
    let selecionados = [];
    let erros = 0;
    const maxErros = 4;

    gameTitle.textContent = '🧩 Conexões (4×4)';

    function render() {
      gameBody.innerHTML = '';
      const st = document.createElement('div');
      st.className = 'sei-pet-game-status';
      st.textContent = 'Agrupe 4 palavras da mesma categoria · Vidas: ' + '❤️'.repeat(Math.max(0, maxErros - erros));
      gameBody.appendChild(st);

      resolvidos.forEach((gi) => {
        const g = desafio.grupos[gi];
        const banner = document.createElement('div');
        banner.className = 'sei-pet-conn-solved';
        banner.style.background = coresGrp[gi % coresGrp.length];
        banner.innerHTML = '<div>' + g.nome + '</div><div style="font-weight:500;font-size:10.5px;">' + g.itens.join(' · ') + '</div>';
        gameBody.appendChild(banner);
      });

      const grid = document.createElement('div');
      grid.className = 'sei-pet-conn-grid';
      restantes.forEach((it) => {
        const b = document.createElement('button');
        b.type = 'button';
        const on = selecionados.includes(it.txt);
        b.className = 'sei-pet-conn-tile' + (on ? ' sel' : '');
        b.textContent = it.txt;
        b.onclick = () => {
          playSfx('click');
          if (on) selecionados = selecionados.filter((x) => x !== it.txt);
          else if (selecionados.length < 4) selecionados.push(it.txt);
          render();
        };
        grid.appendChild(b);
      });
      gameBody.appendChild(grid);

      const actRow = document.createElement('div');
      actRow.className = 'sei-pet-game-btns';
      const bShuf = document.createElement('button');
      bShuf.type = 'button'; bShuf.className = 'btn-sec'; bShuf.textContent = '🔀 Misturar';
      bShuf.onclick = () => { restantes.sort(() => Math.random() - 0.5); render(); };
      const bSend = document.createElement('button');
      bSend.type = 'button'; bSend.className = 'btn-primary';
      bSend.textContent = '✅ Enviar (' + selecionados.length + '/4)';
      bSend.disabled = selecionados.length !== 4;
      bSend.onclick = () => {
        const picked = restantes.filter((r) => selecionados.includes(r.txt));
        const g0 = picked[0].gi;
        const acertou = picked.every((p) => p.gi === g0);
        if (acertou) {
          resolvidos.push(g0);
          restantes = restantes.filter((r) => r.gi !== g0);
          selecionados = [];
          playSfx('win');
          if (resolvidos.length === 4) {
            finalizarJogo('conexoes', 'Conexões 4×4', true, { hap: 24, men: 26, ene: 7, hun: 4 },
              '🎉 Todas as 4 conexões descobertas!', 'Erros: ' + erros + '/' + maxErros, () => openGame('conexoes'));
            return;
          }
          render();
        } else {
          // Verifica se quase acertou (3 de 4 da mesma categoria)
          const counts = {};
          picked.forEach((p) => { counts[p.gi] = (counts[p.gi] || 0) + 1; });
          const quase = Object.values(counts).some((v) => v === 3);
          erros++;
          selecionados = [];
          playSfx('grump');
          if (erros >= maxErros) {
            const gabarito = desafio.grupos.map((g) => g.nome + ': ' + g.itens.join(', ')).join('\n');
            finalizarJogo('conexoes', 'Conexões 4×4', false, { hap: 10, men: 12, ene: 7, hun: 4 },
              '😅 Acabaram as vidas!', gabarito, () => openGame('conexoes'));
            return;
          }
          render();
          if (quase) SEI.notify('🔥 Quase! 3 dessas palavras são do mesmo grupo!');
        }
      };
      actRow.append(bShuf, bSend);
      gameBody.appendChild(actRow);
    }
    render();
  }

  // --- 6. DUELO DE CARTAS (SKILLS REAIS DO AIPIM + CARTAS DO BANCO IA 5 DIAS) ---
  const CARTAS_OFFLINE_BANCO = [
    { nome: 'Tese Brilhante',   emoji: '📚', skill: 'erudicao',  poder: 4, efeito: 'Conhecimento afiado' },
    { nome: 'Xeque-Mate',       emoji: '🧩', skill: 'logica',    poder: 4, efeito: 'Armadilha lógica' },
    { nome: 'Solo Épico',       emoji: '🎸', skill: 'musica',    poder: 4, efeito: 'Ritmo contagiante' },
    { nome: 'Sorriso Catálogo', emoji: '💬', skill: 'carisma',   poder: 4, efeito: 'Encanta a plateia' },
    { nome: 'Esquiva Relâmpago',emoji: '⚡', skill: 'agilidade', poder: 4, efeito: 'Velocidade máxima' },
    { nome: 'Mapa Mental',      emoji: '🗺️', skill: 'erudicao',  poder: 5, efeito: 'Conecta ideias' },
    { nome: 'Paradoxo',         emoji: '🌀', skill: 'logica',    poder: 5, efeito: 'Confunde o rival' },
    { nome: 'Acorde Dourado',   emoji: '🎵', skill: 'musica',    poder: 5, efeito: 'Harmonia pura' },
    { nome: 'Discurso Hype',    emoji: '🎤', skill: 'carisma',   poder: 5, efeito: 'Vira o placar' },
    { nome: 'Pulo Duplo',       emoji: '🚀', skill: 'agilidade', poder: 5, efeito: 'Ataque surpresa' }
  ];

  // Ciclo de vantagem tática (+3 de força): erudicao > logica > agilidade > musica > carisma > erudicao
  const SKILL_BEATS = {
    erudicao: 'logica',
    logica: 'agilidade',
    agilidade: 'musica',
    musica: 'carisma',
    carisma: 'erudicao'
  };

  function gameDueloCartas() {
    const pool = getBancoCartasIA().concat(CARTAS_OFFLINE_BANCO);
    const maoJogador = pool.slice().sort(() => Math.random() - 0.5).slice(0, 5);
    const maoRival = pool.slice().sort(() => Math.random() - 0.5).slice(0, 3);
    let rodada = 0, ptsJog = 0, ptsRiv = 0;
    let ultimoLog = 'Suas cartas somam o nível real das Skills de ' + state.name + '!';
    const usadas = new Set();

    gameTitle.textContent = '🃏 Duelo de Cartas (Skills)';

    function forcaCartaJogador(c) {
      const lv = typeof getSkillInfo === 'function' ? getSkillInfo(c.skill).level : 1;
      return c.poder + lv;
    }

    function render() {
      gameBody.innerHTML = '';
      const hud = document.createElement('div');
      hud.className = 'sei-pet-hud-row';
      hud.innerHTML = '<span>Rodada ' + (rodada + 1) + '/3</span><span>Você ' + ptsJog + ' × ' + ptsRiv + ' Rival</span>';

      const info = document.createElement('div');
      info.className = 'sei-pet-quiz-question';
      info.style.fontSize = '12px';
      const cartaRiv = maoRival[rodada];
      const skR = SKILLS_META.find((s) => s.id === cartaRiv.skill) || SKILLS_META[0];
      info.textContent = ultimoLog + '\n\n🤖 Rival anuncia estilo: ' + skR.icon + ' ' + skR.label + ' (vence ' + SKILL_BEATS[cartaRiv.skill] + ')';

      const cardsDiv = document.createElement('div');
      cardsDiv.className = 'sei-pet-duel-cards';
      maoJogador.forEach((c, idx) => {
        const sk = SKILLS_META.find((s) => s.id === c.skill) || SKILLS_META[0];
        const total = forcaCartaJogador(c);
        const temVant = SKILL_BEATS[c.skill] === cartaRiv.skill;
        const b = document.createElement('button');
        b.type = 'button';
        b.className = 'sei-pet-duel-card';
        b.disabled = usadas.has(idx);
        b.innerHTML =
          '<div style="font-size:22px;">' + c.emoji + '</div>' +
          '<div style="font-size:11px;font-weight:700;">' + c.nome + '</div>' +
          '<div style="font-size:10px;color:var(--muted);">' + sk.icon + ' Força ' + total + (temVant ? ' 🔥' : '') + '</div>';
        b.onclick = () => {
          usadas.add(idx);
          const lvRiv = Math.max(1, Math.min(7, Math.round(Object.values(state.skills || {}).reduce((a, b2) => a + b2, 0) / 250) + 1));
          let fJog = total;
          let fRiv = cartaRiv.poder + lvRiv;
          let tag = '';
          if (SKILL_BEATS[c.skill] === cartaRiv.skill) { fJog += 3; tag = ' (Trunfo +3!)'; }
          else if (SKILL_BEATS[cartaRiv.skill] === c.skill) { fRiv += 3; tag = ' (Rival teve trunfo +3)'; }

          if (fJog >= fRiv) {
            ptsJog++;
            playSfx('coin');
            ultimoLog = '✅ ' + c.nome + ' (' + fJog + ') venceu ' + cartaRiv.nome + ' (' + fRiv + ')' + tag;
          } else {
            ptsRiv++;
            playSfx('grump');
            ultimoLog = '❌ ' + c.nome + ' (' + fJog + ') perdeu para ' + cartaRiv.nome + ' (' + fRiv + ')' + tag;
          }
          rodada++;
          if (rodada >= 3 || ptsJog >= 2 || ptsRiv >= 2) {
            const won = ptsJog > ptsRiv;
            finalizarJogo('cartas', 'Duelo de Cartas', won, { hap: 20, men: 16, ene: 6, hun: 4 },
              won ? '🏆 Vitória no Duelo de Cartas!' : '🃏 O Rival levou esta!',
              'Placar: ' + ptsJog + ' × ' + ptsRiv + '\n' + ultimoLog, () => openGame('cartas'));
          } else {
            render();
          }
        };
        cardsDiv.appendChild(b);
      });

      const dica = document.createElement('div');
      dica.className = 'sei-pet-hint';
      dica.style.textAlign = 'center';
      dica.textContent = '🔥 = vantagem de atributo (+3 força). Evolua as Skills do AIPIM para cartas mais fortes!';

      gameBody.append(hud, info, cardsDiv, dica);
    }
    render();
  }

  // ============================================================
  // MÓDULO 18a: LÓGICA PURA (SUDOKU, 2048, CAMPO MINADO, LIGHTS OUT)
  // ============================================================

  // --- 7. SUDOKU (GERADOR POR PERMUTAÇÃO VÁLIDA) ---
  function gameSudoku() {
    gameTitle.textContent = '♾️ Sudoku';

    // Gera solução válida permutando dígitos, linhas e colunas dentro das bandas 3x3
    const base = [
      [1,2,3,4,5,6,7,8,9], [4,5,6,7,8,9,1,2,3], [7,8,9,1,2,3,4,5,6],
      [2,3,4,5,6,7,8,9,1], [5,6,7,8,9,1,2,3,4], [8,9,1,2,3,4,5,6,7],
      [3,4,5,6,7,8,9,1,2], [6,7,8,9,1,2,3,4,5], [9,1,2,3,4,5,6,7,8]
    ];
    const nums = [1,2,3,4,5,6,7,8,9].sort(() => Math.random() - 0.5);
    let sol = base.map((r) => r.map((v) => nums[v - 1]));

    function permBandas(arr) {
      const b = [0, 1, 2].sort(() => Math.random() - 0.5);
      const out = [];
      b.forEach((bi) => {
        const ord = [0, 1, 2].sort(() => Math.random() - 0.5);
        ord.forEach((oi) => out.push(arr[bi * 3 + oi]));
      });
      return out;
    }
    sol = permBandas(sol);
    const colOrder = permBandas([0,1,2,3,4,5,6,7,8]);
    sol = sol.map((row) => colOrder.map((ci) => row[ci]));

    const board = sol.map((r) => r.slice());
    const given = Array.from({ length: 9 }, () => Array(9).fill(true));
    const coords = [];
    for (let r = 0; r < 9; r++) for (let c = 0; c < 9; c++) coords.push([r, c]);
    coords.sort(() => Math.random() - 0.5);
    // Remove 36 células (dificuldade acessível e rápida no celular)
    for (let i = 0; i < 36; i++) {
      const [r, c] = coords[i];
      board[r][c] = 0;
      given[r][c] = false;
    }

    let selR = -1, selC = -1;
    let errors = 0;
    const maxErrors = 5;

    const statusEl = document.createElement('div');
    statusEl.className = 'sei-pet-game-status';
    const gridEl = document.createElement('div');
    gridEl.className = 'sei-pet-sudoku-grid';
    const padEl = document.createElement('div');
    padEl.className = 'sei-pet-sudoku-pad';

    gameBody.innerHTML = '';
    gameBody.append(statusEl, gridEl, padEl);

    const cells = [];
    for (let r = 0; r < 9; r++) {
      cells[r] = [];
      for (let c = 0; c < 9; c++) {
        const b = document.createElement('button');
        b.type = 'button';
        b.className = 'sei-pet-sudoku-cell' + (given[r][c] ? ' given' : '');
        b.textContent = board[r][c] ? String(board[r][c]) : '';
        b.onclick = () => {
          if (given[r][c]) return;
          selR = r; selC = c;
          playSfx('click');
          render();
        };
        cells[r][c] = b;
        gridEl.appendChild(b);
      }
    }

    function render() {
      let empty = 0;
      for (let r = 0; r < 9; r++) {
        for (let c = 0; c < 9; c++) {
          const el = cells[r][c];
          const v = board[r][c];
          if (!v) empty++;
          el.textContent = v ? String(v) : '';
          el.classList.toggle('selected', r === selR && c === selC);
          el.classList.toggle('error', !given[r][c] && v !== 0 && v !== sol[r][c]);
        }
      }
      statusEl.textContent = 'Restam: ' + empty + ' · Erros: ' + errors + '/' + maxErrors;
      if (empty === 0 && board.every((row, r) => row.every((v, c) => v === sol[r][c]))) {
        finalizarJogo('sudoku', 'Sudoku', true, { hap: 24, men: 28, ene: 8, hun: 5 },
          '🏆 Sudoku completo!', 'Erros cometidos: ' + errors, () => openGame('sudoku'));
      } else if (errors >= maxErrors) {
        finalizarJogo('sudoku', 'Sudoku', false, { hap: 8, men: 12, ene: 8, hun: 5 },
          '💥 Limite de erros no Sudoku!', 'Tente novamente em um novo tabuleiro.', () => openGame('sudoku'));
      }
    }

    function applyDigit(d) {
      if (selR < 0 || selC < 0 || given[selR][selC]) return;
      board[selR][selC] = d;
      if (d !== 0 && d !== sol[selR][selC]) {
        errors++;
        playSfx('grump');
      } else if (d !== 0) {
        playSfx('coin');
      }
      render();
    }

    for (let d = 1; d <= 9; d++) {
      const b = document.createElement('button');
      b.type = 'button'; b.textContent = String(d);
      b.onclick = () => applyDigit(d);
      padEl.appendChild(b);
    }
    const bClr = document.createElement('button');
    bClr.type = 'button'; bClr.textContent = '⌫';
    bClr.onclick = () => applyDigit(0);
    padEl.appendChild(bClr);

    const onKey = (e) => {
      if (!isGameActive()) return;
      if (e.key >= '1' && e.key <= '9') { e.preventDefault(); applyDigit(Number(e.key)); }
      else if (e.key === 'Backspace' || e.key === 'Delete' || e.key === '0') { e.preventDefault(); applyDigit(0); }
    };
    document.addEventListener('keydown', onKey);
    gameCleanup = () => document.removeEventListener('keydown', onKey);
    render();
  }

  // --- 8. 2048 (ALTO CONTRASTE + SWIPE + SETAS + D-PAD) ---
  function game2048() {
    gameTitle.textContent = '🔢 2048';
    let grid = Array.from({ length: 4 }, () => Array(4).fill(0));
    let score = 0;
    let won2048 = false;
    let finished = false;

    const TILE_STYLES = {
      0:    { bg: 'var(--bg)',   fg: 'transparent' },
      2:    { bg: '#fef3c7',     fg: '#1f2937' },
      4:    { bg: '#fde68a',     fg: '#1f2937' },
      8:    { bg: '#fb923c',     fg: '#ffffff' },
      16:   { bg: '#f97316',     fg: '#ffffff' },
      32:   { bg: '#ef4444',     fg: '#ffffff' },
      64:   { bg: '#dc2626',     fg: '#ffffff' },
      128:  { bg: '#eab308',     fg: '#111827' },
      256:  { bg: '#ca8a04',     fg: '#ffffff' },
      512:  { bg: '#10b981',     fg: '#ffffff' },
      1024: { bg: '#0284c7',     fg: '#ffffff' },
      2048: { bg: '#7c3aed',     fg: '#ffffff' }
    };

    function spawnTile() {
      const empties = [];
      for (let r = 0; r < 4; r++) for (let c = 0; c < 4; c++) if (!grid[r][c]) empties.push([r, c]);
      if (!empties.length) return;
      const [r, c] = empties[Math.floor(Math.random() * empties.length)];
      grid[r][c] = Math.random() < 0.9 ? 2 : 4;
    }

    function slideLine(line) {
      const nz = line.filter((v) => v !== 0);
      const out = [];
      for (let i = 0; i < nz.length; i++) {
        if (i + 1 < nz.length && nz[i] === nz[i + 1]) {
          const val = nz[i] * 2;
          out.push(val);
          score += val;
          if (val >= 512) won2048 = true;
          i++;
        } else {
          out.push(nz[i]);
        }
      }
      while (out.length < 4) out.push(0);
      return out;
    }

    function hasMoves() {
      for (let r = 0; r < 4; r++) {
        for (let c = 0; c < 4; c++) {
          if (!grid[r][c]) return true;
          if (r < 3 && grid[r][c] === grid[r + 1][c]) return true;
          if (c < 3 && grid[r][c] === grid[r][c + 1]) return true;
        }
      }
      return false;
    }

    const statusEl = document.createElement('div');
    statusEl.className = 'sei-pet-game-status';
    const gridEl = document.createElement('div');
    gridEl.className = 'sei-pet-2048-grid';
    const dpad = makeDpad((d) => move(d));

    gameBody.innerHTML = '';
    gameBody.append(statusEl, gridEl, dpad);

    const cellEls = [];
    for (let i = 0; i < 16; i++) {
      const el = document.createElement('div');
      el.className = 'sei-pet-2048-cell';
      cellEls.push(el);
      gridEl.appendChild(el);
    }

    function render() {
      const best = (state.records && state.records['2048']) || 0;
      statusEl.textContent = 'Pontos: ' + score + ' · Recorde: ' + Math.max(best, score) + ' (Meta: bloco 512)';
      for (let r = 0; r < 4; r++) {
        for (let c = 0; c < 4; c++) {
          const v = grid[r][c];
          const el = cellEls[r * 4 + c];
          const st = TILE_STYLES[v] || { bg: '#4f46e5', fg: '#ffffff' };
          el.textContent = v ? String(v) : '';
          el.style.background = st.bg;
          el.style.color = st.fg;
          el.style.fontSize = v >= 1024 ? '14px' : (v >= 128 ? '16px' : '18px');
        }
      }
    }

    function move(dir) {
      if (finished) return;
      const before = JSON.stringify(grid);
      if (dir === 'left') {
        for (let r = 0; r < 4; r++) grid[r] = slideLine(grid[r]);
      } else if (dir === 'right') {
        for (let r = 0; r < 4; r++) grid[r] = slideLine(grid[r].slice().reverse()).reverse();
      } else if (dir === 'up') {
        for (let c = 0; c < 4; c++) {
          const col = slideLine([grid[0][c], grid[1][c], grid[2][c], grid[3][c]]);
          for (let r = 0; r < 4; r++) grid[r][c] = col[r];
        }
      } else if (dir === 'down') {
        for (let c = 0; c < 4; c++) {
          const col = slideLine([grid[3][c], grid[2][c], grid[1][c], grid[0][c]]).reverse();
          for (let r = 0; r < 4; r++) grid[r][c] = col[r];
        }
      }
      if (JSON.stringify(grid) === before) return;
      playSfx('click');
      spawnTile();
      render();

      const maxTile = Math.max(...grid.flat());
      if (maxTile >= 2048 || !hasMoves()) {
        finished = true;
        if (!state.records) state.records = {};
        if (score > (state.records['2048'] || 0)) state.records['2048'] = score;
        const win = won2048 || maxTile >= 512 || score >= 1800;
        finalizarJogo('2048', '2048', win, { hap: 22, men: 26, ene: 7, hun: 4 },
          win ? '🏆 Ótima pontuação no 2048!' : '🔢 Sem mais movimentos!',
          'Pontos: ' + score + ' · Maior bloco: ' + maxTile, () => openGame('2048'));
      }
    }

    const unbindSwipe = bindSwipe(gridEl, move);
    const onKey = (e) => {
      if (!isGameActive()) return;
      const map = { ArrowUp: 'up', ArrowDown: 'down', ArrowLeft: 'left', ArrowRight: 'right' };
      if (map[e.key]) { e.preventDefault(); move(map[e.key]); }
    };
    document.addEventListener('keydown', onKey);
    gameCleanup = () => {
      unbindSwipe();
      document.removeEventListener('keydown', onKey);
    };

    spawnTile(); spawnTile();
    render();
  }

  // --- 9. CAMPO MINADO (8×8 COM 1º CLIQUE SEMPRE SEGURO E MODO BANDEIRA) ---
  function gameMinesweeper() {
    gameTitle.textContent = '💣 Campo Minado (8×8)';
    const S = 8, MINES = 10;
    const mines = Array.from({ length: S }, () => Array(S).fill(false));
    const open = Array.from({ length: S }, () => Array(S).fill(false));
    const flag = Array.from({ length: S }, () => Array(S).fill(false));
    let placed = false, flagMode = false, ended = false;

    function plantMines(safeR, safeC) {
      let n = 0;
      while (n < MINES) {
        const r = Math.floor(Math.random() * S), c = Math.floor(Math.random() * S);
        if (mines[r][c] || (Math.abs(r - safeR) <= 1 && Math.abs(c - safeC) <= 1)) continue;
        mines[r][c] = true;
        n++;
      }
      placed = true;
    }

    function countAdj(r, c) {
      let t = 0;
      for (let dr = -1; dr <= 1; dr++) for (let dc = -1; dc <= 1; dc++) {
        const nr = r + dr, nc = c + dc;
        if (nr >= 0 && nr < S && nc >= 0 && nc < S && mines[nr][nc]) t++;
      }
      return t;
    }

    function floodOpen(r, c) {
      if (r < 0 || r >= S || c < 0 || c >= S || open[r][c] || flag[r][c]) return;
      open[r][c] = true;
      if (countAdj(r, c) === 0) {
        for (let dr = -1; dr <= 1; dr++) for (let dc = -1; dc <= 1; dc++) floodOpen(r + dr, c + dc);
      }
    }

    const statusEl = document.createElement('div');
    statusEl.className = 'sei-pet-game-status';
    const modeBtn = document.createElement('button');
    modeBtn.type = 'button';
    modeBtn.className = 'btn-sec';
    modeBtn.style.cssText = 'width:100%;margin-bottom:8px;padding:7px;';
    const gridEl = document.createElement('div');
    gridEl.className = 'sei-pet-mine-grid';

    gameBody.innerHTML = '';
    gameBody.append(statusEl, modeBtn, gridEl);

    const numColors = ['', '#38bdf8', '#22c55e', '#f43f5e', '#a855f7', '#f59e0b', '#14b8a6', '#e11d48', '#94a3b8'];
    const cellEls = [];

    for (let r = 0; r < S; r++) {
      cellEls[r] = [];
      for (let c = 0; c < S; c++) {
        const b = document.createElement('button');
        b.type = 'button';
        b.className = 'sei-pet-mine-cell';
        b.onclick = () => clickCell(r, c, flagMode);
        b.oncontextmenu = (e) => { e.preventDefault(); clickCell(r, c, true); };
        cellEls[r][c] = b;
        gridEl.appendChild(b);
      }
    }

    modeBtn.onclick = () => { flagMode = !flagMode; playSfx('click'); render(); };

    function clickCell(r, c, isFlag) {
      if (ended || open[r][c]) return;
      if (isFlag) {
        flag[r][c] = !flag[r][c];
        playSfx('click');
        render();
        return;
      }
      if (flag[r][c]) return;
      if (!placed) plantMines(r, c);
      if (mines[r][c]) {
        ended = true;
        for (let rr = 0; rr < S; rr++) for (let cc = 0; cc < S; cc++) if (mines[rr][cc]) open[rr][cc] = true;
        render();
        cellEls[r][c].classList.add('boom');
        playSfx('grump');
        setTimeout(() => {
          if (!isGameActive()) return;
          finalizarJogo('minesweeper', 'Campo Minado', false, { hap: 10, men: 14, ene: 6, hun: 4 },
            '💥 Cabum! Pisou numa mina!', 'Use 🚩 Bandeira para marcar suspeitas.', () => openGame('minesweeper'));
        }, 550);
        return;
      }
      floodOpen(r, c);
      playSfx('click');
      render();

      let opened = 0;
      for (let rr = 0; rr < S; rr++) for (let cc = 0; cc < S; cc++) if (open[rr][cc]) opened++;
      if (opened >= S * S - MINES) {
        ended = true;
        finalizarJogo('minesweeper', 'Campo Minado', true, { hap: 24, men: 28, ene: 7, hun: 4 },
          '🏆 Campo limpo com sucesso!', 'Todas as ' + MINES + ' minas evitadas!', () => openGame('minesweeper'));
      }
    }

    function render() {
      let flags = 0;
      for (let r = 0; r < S; r++) for (let c = 0; c < S; c++) {
        if (flag[r][c]) flags++;
        const el = cellEls[r][c];
        el.classList.toggle('open', open[r][c]);
        if (open[r][c]) {
          if (mines[r][c]) { el.textContent = '💣'; el.style.color = ''; }
          else {
            const n = countAdj(r, c);
            el.textContent = n ? String(n) : '';
            el.style.color = numColors[n] || '';
          }
        } else {
          el.textContent = flag[r][c] ? '🚩' : '';
          el.style.color = '';
        }
      }
      statusEl.textContent = 'Minas: ' + MINES + ' · 🚩 Marcadas: ' + flags;
      modeBtn.textContent = flagMode ? '🚩 Modo: Marcar Bandeira (toque p/ alternar)' : '⛏️ Modo: Abrir Célula (toque p/ Bandeira)';
    }
    render();
  }

  // --- 10. LIGHTS OUT (5×5 SEMPRE SOLUCIONÁVEL POR CONSTRUÇÃO REVERSA) ---
  function gameLightsOut() {
    gameTitle.textContent = '💡 Lights Out (5×5)';
    const S = 5;
    const grid = Array.from({ length: S }, () => Array(S).fill(false));
    let moves = 0;

    function toggleAt(r, c) {
      [[0, 0], [1, 0], [-1, 0], [0, 1], [0, -1]].forEach(([dr, dc]) => {
        const nr = r + dr, nc = c + dc;
        if (nr >= 0 && nr < S && nc >= 0 && nc < S) grid[nr][nc] = !grid[nr][nc];
      });
    }

    // Embaralha a partir do estado resolvido (garante 100% de solução)
    const clicks = 6 + Math.floor(Math.random() * 4);
    for (let i = 0; i < clicks; i++) {
      toggleAt(Math.floor(Math.random() * S), Math.floor(Math.random() * S));
    }
    if (grid.every((row) => row.every((v) => !v))) toggleAt(2, 2);

    const statusEl = document.createElement('div');
    statusEl.className = 'sei-pet-game-status';
    const gridEl = document.createElement('div');
    gridEl.className = 'sei-pet-lo-grid';

    gameBody.innerHTML = '';
    gameBody.append(statusEl, gridEl);

    const els = [];
    for (let r = 0; r < S; r++) {
      els[r] = [];
      for (let c = 0; c < S; c++) {
        const b = document.createElement('button');
        b.type = 'button';
        b.className = 'sei-pet-lo-cell';
        b.onclick = () => {
          toggleAt(r, c);
          moves++;
          playSfx('click');
          render();
          if (grid.every((row) => row.every((v) => !v))) {
            finalizarJogo('lightsout', 'Lights Out', true, { hap: 20, men: 24, ene: 6, hun: 4 },
              '🌙 Todas as luzes apagadas!', 'Jogadas usadas: ' + moves, () => openGame('lightsout'));
          }
        };
        els[r][c] = b;
        gridEl.appendChild(b);
      }
    }

    function render() {
      let acesas = 0;
      for (let r = 0; r < S; r++) for (let c = 0; c < S; c++) {
        if (grid[r][c]) acesas++;
        els[r][c].classList.toggle('on', grid[r][c]);
      }
      statusEl.textContent = 'Apague todas as luzes · Acesas: ' + acesas + ' · Jogadas: ' + moves;
    }
    render();
  }

  // ============================================================
  // MÓDULO 18b: MEMÓRIA, SIMON SONORO E PICROSS 5×5 PIXEL ART
  // ============================================================

  // --- 11. JOGO DA MEMÓRIA (16 CARTAS) ---
  function gameMemory() {
    gameTitle.textContent = '🃏 Jogo da Memória';
    const icons = ['🐶', '🐱', '🦊', '🦉', '☕', '🍕', '🎮', '⭐'];
    const deck = icons.concat(icons).sort(() => Math.random() - 0.5);
    const matched = new Set();
    let flipped = [], moves = 0, locked = false;

    const statusEl = document.createElement('div');
    statusEl.className = 'sei-pet-game-status';
    const gridEl = document.createElement('div');
    gridEl.className = 'sei-pet-memory-grid';
    gameBody.innerHTML = '';
    gameBody.append(statusEl, gridEl);

    const btns = deck.map((sym, idx) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'sei-pet-memory-card';
      b.textContent = '❓';
      b.onclick = () => {
        if (locked || matched.has(idx) || flipped.includes(idx)) return;
        b.classList.add('flipped');
        b.textContent = sym;
        flipped.push(idx);
        playSfx('click');

        if (flipped.length === 2) {
          moves++;
          const [a, c] = flipped;
          if (deck[a] === deck[c]) {
            matched.add(a); matched.add(c);
            btns[a].classList.add('matched');
            btns[c].classList.add('matched');
            flipped = [];
            playSfx('coin');
            updateStatus();
            if (matched.size === deck.length) {
              finalizarJogo('memory', 'Memória', true, { hap: 22, men: 22, ene: 6, hun: 4 },
                '🎉 Todos os pares encontrados!', 'Jogadas: ' + moves, () => openGame('memory'));
            }
          } else {
            locked = true;
            setTimeout(() => {
              btns[a].classList.remove('flipped'); btns[a].textContent = '❓';
              btns[c].classList.remove('flipped'); btns[c].textContent = '❓';
              flipped = []; locked = false;
            }, 680);
            updateStatus();
          }
        }
      };
      gridEl.appendChild(b);
      return b;
    });

    function updateStatus() {
      statusEl.textContent = 'Pares: ' + (matched.size / 2) + '/' + icons.length + ' · Tentativas: ' + moves;
    }
    updateStatus();
  }

  // --- 12. MEMÓRIA SONORA (SIMON 4 CORES + TONS 8-BIT) ---
  function gameSimon() {
    gameTitle.textContent = '🎵 Memória Sonora (Simon)';
    const colors = [
      { bg: '#22c55e', freq: 392, lbl: 'Verde' },
      { bg: '#ef4444', freq: 523, lbl: 'Vermelho' },
      { bg: '#eab308', freq: 659, lbl: 'Amarelo' },
      { bg: '#3b82f6', freq: 784, lbl: 'Azul' }
    ];
    const meta = 6;
    const seq = [];
    let userIdx = 0, showing = false, alive = true;

    const statusEl = document.createElement('div');
    statusEl.className = 'sei-pet-game-status';
    const gridEl = document.createElement('div');
    gridEl.className = 'sei-pet-simon-grid';
    gameBody.innerHTML = '';
    gameBody.append(statusEl, gridEl);

    function playPadTone(idx) {
      if (state.soundMode !== 'off' && typeof _getAudioCtx === 'function' && typeof _tone === 'function') {
        try {
          const ctxA = _getAudioCtx();
          if (ctxA) _tone(ctxA, colors[idx].freq, 0, 0.22, 'triangle', state.soundMode === 'normal' ? 0.14 : 0.06);
        } catch (e) {}
      }
    }

    const btns = colors.map((c, idx) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'sei-pet-simon-btn';
      b.style.background = c.bg;
      b.style.color = c.bg;
      b.title = c.lbl;
      b.onclick = () => {
        if (showing || !alive) return;
        flashPad(idx, 240);
        if (idx === seq[userIdx]) {
          userIdx++;
          if (userIdx === seq.length) {
            if (seq.length >= meta) {
              alive = false;
              finalizarJogo('simon', 'Memória Sonora', true, { hap: 24, men: 24, ene: 6, hun: 4 },
                '🎵 Ouvido absoluto!', 'Sequência completada: ' + meta + ' notas!', () => openGame('simon'));
            } else {
              showing = true;
              statusEl.textContent = '✨ Boa! Próxima rodada (' + (seq.length + 1) + '/' + meta + ')...';
              setTimeout(() => { if (alive && isGameActive()) nextRound(); }, 750);
            }
          }
        } else {
          alive = false;
          playSfx('grump');
          finalizarJogo('simon', 'Memória Sonora', false, { hap: 10, men: 12, ene: 6, hun: 4 },
            '🎵 Ops! Nota errada!', 'Você chegou até a rodada ' + seq.length + '/' + meta, () => openGame('simon'));
        }
      };
      gridEl.appendChild(b);
      return b;
    });

    function flashPad(idx, ms) {
      btns[idx].classList.add('lit');
      playPadTone(idx);
      setTimeout(() => { if (btns[idx]) btns[idx].classList.remove('lit'); }, ms || 360);
    }

    function nextRound() {
      if (!alive) return;
      seq.push(Math.floor(Math.random() * 4));
      userIdx = 0;
      showing = true;
      statusEl.textContent = '👀 Observe a sequência (' + seq.length + '/' + meta + ')...';
      seq.forEach((pad, i) => {
        setTimeout(() => {
          if (!alive || !isGameActive()) return;
          flashPad(pad, 360);
          if (i === seq.length - 1) {
            setTimeout(() => {
              if (!alive || !isGameActive()) return;
              showing = false;
              statusEl.textContent = '👆 Sua vez! Repita as ' + seq.length + ' cores.';
            }, 420);
          }
        }, 420 + i * 540);
      });
    }

    gameCleanup = () => { alive = false; };
    nextRound();
  }

  // --- 13. PICROSS / NONOGRAM 5×5 (REVELA PIXEL ART + GERADOR PROCEDURAL SIMÉTRICO) ---
  const PICROSS_ARTE_CURADA = [
    { nome: '❤️ Coração',   grid: ['01010', '11111', '11111', '01110', '00100'] },
    { nome: '🐱 Gatinho',   grid: ['10001', '11111', '10101', '11111', '01110'] },
    { nome: '☕ Xícara',    grid: ['01010', '00000', '11110', '11111', '01110'] },
    { nome: '👑 Coroa',     grid: ['10101', '11111', '11111', '01110', '01110'] },
    { nome: '⭐ Estrela',   grid: ['00100', '01110', '11111', '01110', '10001'] },
    { nome: '🤖 Robô',      grid: ['00100', '11111', '10101', '11111', '01010'] },
    { nome: '👻 Fantasma',  grid: ['01110', '11111', '10101', '11111', '10101'] },
    { nome: '⚔️ Espada',    grid: ['00100', '00100', '00100', '11111', '00100'] },
    { nome: '🚀 Foguete',   grid: ['00100', '01110', '01110', '11111', '10101'] },
    { nome: '🏠 Casinha',   grid: ['00100', '01110', '11111', '01010', '01110'] }
  ];

  function gerarPicrossProcedural() {
    const g = Array.from({ length: 5 }, () => Array(5).fill(0));
    let total = 0;
    for (let r = 0; r < 5; r++) {
      for (let c = 0; c <= 2; c++) {
        const on = Math.random() < 0.56 ? 1 : 0;
        g[r][c] = on;
        g[r][4 - c] = on;
      }
      if (g[r].every((v) => v === 0)) g[r][2] = 1;
      total += g[r].reduce((a, b) => a + b, 0);
    }
    // Garante pelo menos 1 bloco em cada coluna
    for (let c = 0; c < 5; c++) {
      if (g.every((row) => row[c] === 0)) g[2][c] = 1;
    }
    if (total < 9) { g[1][1] = 1; g[1][3] = 1; g[3][1] = 1; g[3][3] = 1; }
    return { nome: '✨ Padrão Pixel Procedural', grid: g.map((r) => r.join('')) };
  }

  function calcularPistasLinha(bits) {
    const out = [];
    let run = 0;
    for (let i = 0; i < bits.length; i++) {
      if (bits[i]) run++;
      else if (run) { out.push(run); run = 0; }
    }
    if (run) out.push(run);
    return out.length ? out : [0];
  }

  function gamePicross() {
    gameTitle.textContent = '🎨 Picross Pixel (5×5)';
    const usarProc = Math.random() < 0.35;
    const puzzle = usarProc
      ? gerarPicrossProcedural()
      : PICROSS_ARTE_CURADA[Math.floor(Math.random() * PICROSS_ARTE_CURADA.length)];

    const sol = puzzle.grid.map((row) => row.split('').map((ch) => (ch === '1' ? 1 : 0)));
    const rowClues = sol.map((row) => calcularPistasLinha(row));
    const colClues = [0,1,2,3,4].map((c) => calcularPistasLinha([0,1,2,3,4].map((r) => sol[r][c])));

    // 0 = vazio, 1 = pintado, 2 = marcado X
    const board = Array.from({ length: 5 }, () => Array(5).fill(0));
    let markMode = false;
    let moves = 0;

    const statusEl = document.createElement('div');
    statusEl.className = 'sei-pet-game-status';
    const modeRow = document.createElement('div');
    modeRow.style.cssText = 'display:flex;gap:6px;margin-bottom:8px;';
    const bFill = document.createElement('button');
    bFill.type = 'button'; bFill.className = 'chip ativo'; bFill.style.flex = '1'; bFill.textContent = '■ Pintar Bloco';
    const bMark = document.createElement('button');
    bMark.type = 'button'; bMark.className = 'chip'; bMark.style.flex = '1'; bMark.textContent = '✕ Marcar Vazio';
    bFill.onclick = () => { markMode = false; bFill.classList.add('ativo'); bMark.classList.remove('ativo'); playSfx('click'); };
    bMark.onclick = () => { markMode = true; bMark.classList.add('ativo'); bFill.classList.remove('ativo'); playSfx('click'); };
    modeRow.append(bFill, bMark);

    const wrap = document.createElement('div');
    wrap.className = 'sei-pet-picross-wrap';

    // Canto superior esquerdo + pistas das colunas
    const corner = document.createElement('div');
    corner.className = 'sei-pet-picross-clue';
    corner.textContent = '5×5';
    wrap.appendChild(corner);
    colClues.forEach((cl) => {
      const el = document.createElement('div');
      el.className = 'sei-pet-picross-clue';
      el.innerHTML = cl.join('<br>');
      wrap.appendChild(el);
    });

    const cellEls = [];
    for (let r = 0; r < 5; r++) {
      const rClue = document.createElement('div');
      rClue.className = 'sei-pet-picross-clue';
      rClue.style.textAlign = 'right';
      rClue.style.paddingRight = '4px';
      rClue.textContent = rowClues[r].join(' ');
      wrap.appendChild(rClue);

      cellEls[r] = [];
      for (let c = 0; c < 5; c++) {
        const b = document.createElement('button');
        b.type = 'button';
        b.className = 'sei-pet-picross-cell';
        b.onclick = () => {
          moves++;
          if (markMode) board[r][c] = board[r][c] === 2 ? 0 : 2;
          else board[r][c] = board[r][c] === 1 ? 0 : 1;
          playSfx('click');
          render();
          checarVitoria();
        };
        b.oncontextmenu = (e) => {
          e.preventDefault();
          board[r][c] = board[r][c] === 2 ? 0 : 2;
          playSfx('click');
          render();
        };
        cellEls[r][c] = b;
        wrap.appendChild(b);
      }
    }

    const hintEl = document.createElement('div');
    hintEl.className = 'sei-pet-hint';
    hintEl.style.textAlign = 'center';
    hintEl.textContent = 'Os números indicam blocos seguidos em cada linha e coluna. Descubra o desenho pixel!';

    gameBody.innerHTML = '';
    gameBody.append(statusEl, modeRow, wrap, hintEl);

    function render() {
      let pintados = 0;
      const metaBlocos = sol.flat().reduce((a, b) => a + b, 0);
      for (let r = 0; r < 5; r++) for (let c = 0; c < 5; c++) {
        const v = board[r][c];
        const el = cellEls[r][c];
        if (v === 1) pintados++;
        el.classList.toggle('fill', v === 1);
        el.classList.toggle('mark', v === 2);
        el.textContent = v === 2 ? '✕' : '';
      }
      statusEl.textContent = 'Blocos pintados: ' + pintados + '/' + metaBlocos + ' · Cliques: ' + moves;
    }

    function checarVitoria() {
      // Valida pelas pistas (aceita qualquer solução matematicamente válida para aquelas pistas)
      const rowsOk = [0,1,2,3,4].every((r) =>
        JSON.stringify(calcularPistasLinha(board[r].map((v) => (v === 1 ? 1 : 0)))) === JSON.stringify(rowClues[r])
      );
      if (!rowsOk) return;
      const colsOk = [0,1,2,3,4].every((c) =>
        JSON.stringify(calcularPistasLinha([0,1,2,3,4].map((r) => (board[r][c] === 1 ? 1 : 0)))) === JSON.stringify(colClues[c])
      );
      if (colsOk) {
        finalizarJogo('picross', 'Picross Pixel', true, { hap: 24, men: 26, ene: 6, hun: 4 },
          '🎨 Desenho revelado: ' + puzzle.nome + '!', 'Resolvido em ' + moves + ' toques!', () => openGame('picross'));
      }
    }
    render();
  }

  // ============================================================
  // MÓDULO 19a: ARCADES CLÁSSICOS PROCEDURAIS (COBRINHA, FLAPPY, PAC-MAN, REFLEXO)
  // ============================================================

  // --- 14. COBRINHA PROCEDURAL (OBSTÁCULOS SEGUROS + FRUTA DOURADA + SWIPE) ---
  function gameSnake() {
    gameTitle.textContent = '🐍 Cobrinha Procedural';
    const COLS = 14, ROWS = 14, CS = 20;
    const statusEl = document.createElement('div');
    statusEl.className = 'sei-pet-game-status';
    const cv = document.createElement('canvas');
    cv.className = 'sei-pet-game-canvas';
    cv.width = COLS * CS; cv.height = ROWS * CS;
    const g = cv.getContext('2d');

    let snake = [{ x: 6, y: 7 }, { x: 5, y: 7 }, { x: 4, y: 7 }];
    let dir = { x: 1, y: 0 }, nextDir = { x: 1, y: 0 };
    let obstacles = [];
    let food = null, bonusFood = null, bonusTicks = 0;
    let score = 0, alive = true, tickMs = 175, timer = null;

    function occupied(x, y) {
      if (snake.some((s) => s.x === x && s.y === y)) return true;
      if (obstacles.some((o) => o.x === x && o.y === y)) return true;
      if (food && food.x === x && food.y === y) return true;
      if (bonusFood && bonusFood.x === x && bonusFood.y === y) return true;
      return false;
    }

    function randomFreeCell(avoidHeadDist) {
      for (let t = 0; t < 80; t++) {
        const x = Math.floor(Math.random() * COLS);
        const y = Math.floor(Math.random() * ROWS);
        if (occupied(x, y)) continue;
        if (avoidHeadDist && Math.abs(x - snake[0].x) + Math.abs(y - snake[0].y) < avoidHeadDist) continue;
        return { x, y };
      }
      return { x: 0, y: 0 };
    }

    // Gera 3 obstáculos iniciais longe da linha inicial da cobra
    for (let i = 0; i < 3; i++) {
      const p = randomFreeCell(4);
      if (p.y !== 7) obstacles.push(p);
    }
    food = randomFreeCell(2);

    function setDir(d) {
      if (d === 'up' && dir.y !== 1) nextDir = { x: 0, y: -1 };
      else if (d === 'down' && dir.y !== -1) nextDir = { x: 0, y: 1 };
      else if (d === 'left' && dir.x !== 1) nextDir = { x: -1, y: 0 };
      else if (d === 'right' && dir.x !== -1) nextDir = { x: 1, y: 0 };
    }

    const dpad = makeDpad(setDir);
    gameBody.innerHTML = '';
    gameBody.append(statusEl, cv, dpad);

    function draw() {
      const bg = getCSSVar('--bg') || '#0f172a';
      const acc = getCSSVar('--accent') || '#6366f1';
      g.fillStyle = bg;
      g.fillRect(0, 0, cv.width, cv.height);

      // Grade sutil
      g.strokeStyle = 'rgba(148,163,184,0.12)';
      g.lineWidth = 1;
      for (let i = 1; i < COLS; i++) {
        g.beginPath(); g.moveTo(i * CS, 0); g.lineTo(i * CS, cv.height); g.stroke();
        g.beginPath(); g.moveTo(0, i * CS); g.lineTo(cv.width, i * CS); g.stroke();
      }

      // Obstáculos procedurais
      g.fillStyle = '#64748b';
      obstacles.forEach((o) => {
        g.fillRect(o.x * CS + 2, o.y * CS + 2, CS - 4, CS - 4);
        g.fillStyle = '#94a3b8';
        g.fillRect(o.x * CS + 5, o.y * CS + 5, CS - 10, 3);
        g.fillStyle = '#64748b';
      });

      // Comida normal e dourada
      if (food) {
        g.fillStyle = '#ef4444';
        g.beginPath(); g.arc(food.x * CS + CS / 2, food.y * CS + CS / 2, CS * 0.36, 0, Math.PI * 2); g.fill();
      }
      if (bonusFood) {
        g.fillStyle = '#facc15';
        g.beginPath(); g.arc(bonusFood.x * CS + CS / 2, bonusFood.y * CS + CS / 2, CS * 0.4, 0, Math.PI * 2); g.fill();
      }

      // Cobra
      snake.forEach((s, i) => {
        g.fillStyle = i === 0 ? acc : '#22c55e';
        g.fillRect(s.x * CS + 1, s.y * CS + 1, CS - 2, CS - 2);
      });

      const best = (state.records && state.records.snake) || 0;
      statusEl.textContent = 'Pontos: ' + score + ' · Obstáculos: ' + obstacles.length + ' · Recorde: ' + Math.max(best, score) + ' (Meta: 8)';
    }

    function step() {
      if (!alive || !isGameActive()) return;
      dir = nextDir;
      const head = { x: snake[0].x + dir.x, y: snake[0].y + dir.y };
      const hitWall = head.x < 0 || head.x >= COLS || head.y < 0 || head.y >= ROWS;
      const hitSelf = snake.some((s) => s.x === head.x && s.y === head.y);
      const hitObs = obstacles.some((o) => o.x === head.x && o.y === head.y);

      if (hitWall || hitSelf || hitObs) {
        alive = false;
        if (timer) clearTimeout(timer);
        if (!state.records) state.records = {};
        if (score > (state.records.snake || 0)) state.records.snake = score;
        const win = score >= 8;
        playSfx(win ? 'win' : 'grump');
        finalizarJogo('snake', 'Cobrinha Procedural', win, { hap: 20, men: 12, ene: 7, hun: 5 },
          win ? '🐍 Cobra campeã!' : '💥 Bateu!',
          'Pontos: ' + score + ' · Recorde: ' + state.records.snake, () => openGame('snake'));
        return;
      }

      snake.unshift(head);
      let grew = false;
      if (food && head.x === food.x && head.y === food.y) {
        score++;
        grew = true;
        playSfx('coin');
        food = randomFreeCell(2);
        tickMs = Math.max(95, tickMs - 5);
        // A cada 4 pontos: nasce obstáculo seguro e fruta dourada temporária
        if (score % 4 === 0 && obstacles.length < 10) {
          obstacles.push(randomFreeCell(4));
          bonusFood = randomFreeCell(2);
          bonusTicks = 32;
        }
      } else if (bonusFood && head.x === bonusFood.x && head.y === bonusFood.y) {
        score += 3;
        grew = true;
        bonusFood = null;
        playSfx('win');
      }

      if (!grew) snake.pop();
      if (bonusFood) {
        bonusTicks--;
        if (bonusTicks <= 0) bonusFood = null;
      }

      draw();
      timer = setTimeout(step, tickMs);
    }

    const unbindSwipe = bindSwipe(cv, setDir);
    const onKey = (e) => {
      if (!isGameActive()) return;
      const m = { ArrowUp: 'up', ArrowDown: 'down', ArrowLeft: 'left', ArrowRight: 'right' };
      if (m[e.key]) { e.preventDefault(); setDir(m[e.key]); }
    };
    document.addEventListener('keydown', onKey);
    gameCleanup = () => {
      alive = false;
      if (timer) clearTimeout(timer);
      unbindSwipe();
      document.removeEventListener('keydown', onKey);
    };
    draw();
    timer = setTimeout(step, tickMs);
  }

  // --- 15. FLAPPY PROCEDURAL (ONDAS DE PADRÃO, CANOS MÓVEIS, MOEDAS E BIOMAS) ---
  function gameFlappy() {
    gameTitle.textContent = '🐤 Flappy Procedural';
    const W = 300, H = 320;
    const statusEl = document.createElement('div');
    statusEl.className = 'sei-pet-game-status';
    const cv = document.createElement('canvas');
    cv.className = 'sei-pet-game-canvas';
    cv.width = W; cv.height = H;
    const g = cv.getContext('2d');
    const hint = document.createElement('div');
    hint.className = 'sei-pet-hint';
    hint.style.cssText = 'text-align:center;margin-top:6px;';
    hint.textContent = 'Toque na tela ou aperte Espaço para bater asas · Pegue moedas 🪙!';

    gameBody.innerHTML = '';
    gameBody.append(statusEl, cv, hint);

    const BIOMAS = [
      { nome: '☀️ Dia',        sky1: '#38bdf8', sky2: '#bae6fd', pipe: '#16a34a', rim: '#15803d' },
      { nome: '🌅 Pôr do Sol', sky1: '#f97316', sky2: '#fda4af', pipe: '#7c2d12', rim: '#ea580c' },
      { nome: '🌙 Noite',      sky1: '#0f172a', sky2: '#1e1b4b', pipe: '#475569', rim: '#94a3b8' },
      { nome: '⚡ Neon',       sky1: '#09090b', sky2: '#18181b', pipe: '#a855f7', rim: '#22d3ee' }
    ];

    let birdY = H / 2, birdVy = 0;
    let score = 0, bonusCoins = 0, alive = true, started = false, frameN = 0;
    let pipes = [], coins = [];
    let waveType = 'zigzag', waveStep = 0, lastGapY = 140;

    function nextPipeData() {
      if (waveStep <= 0) {
        const types = score >= 6 ? ['step_up', 'step_down', 'zigzag', 'corridor', 'moving'] : ['step_up', 'step_down', 'zigzag', 'corridor'];
        waveType = types[Math.floor(Math.random() * types.length)];
        waveStep = 3 + Math.floor(Math.random() * 2);
      }
      waveStep--;
      const gap = Math.max(82, 112 - Math.min(26, score * 1.4));
      let ny = lastGapY;
      if (waveType === 'step_up') ny -= 28;
      else if (waveType === 'step_down') ny += 28;
      else if (waveType === 'zigzag') ny += (waveStep % 2 === 0 ? 44 : -44);
      else if (waveType === 'corridor') ny += (Math.random() * 18 - 9);
      else ny = 85 + Math.random() * (H - 170);

      ny = Math.max(66, Math.min(H - 66, ny));
      lastGapY = ny;
      const moving = (waveType === 'moving' || score >= 10) && Math.random() < 0.6;
      return { x: W + 24, gapY: ny, gap, passed: false, vy: moving ? (Math.random() < 0.5 ? 0.9 : -0.9) : 0 };
    }

    function flap() {
      if (!alive) return;
      if (!started) started = true;
      birdVy = -5.6;
      playSfx('click');
    }

    function tick() {
      if (!alive || !isGameActive()) return;
      frameN++;
      const biomaIdx = Math.min(BIOMAS.length - 1, Math.floor(score / 5));
      const bioma = BIOMAS[biomaIdx];
      const speed = 2.3 + Math.min(1.6, score * 0.08);

      // Céu degradê
      const grad = g.createLinearGradient(0, 0, 0, H);
      grad.addColorStop(0, bioma.sky1);
      grad.addColorStop(1, bioma.sky2);
      g.fillStyle = grad;
      g.fillRect(0, 0, W, H);

      if (started) {
        birdVy += 0.31;
        birdY += birdVy;

        if (!pipes.length || pipes[pipes.length - 1].x < W - 135) {
          const np = nextPipeData();
          pipes.push(np);
          if (Math.random() < 0.55) {
            coins.push({ x: np.x + 20, y: np.gapY + (Math.random() * 24 - 12), got: false });
          }
        }

        for (let i = pipes.length - 1; i >= 0; i--) {
          const p = pipes[i];
          p.x -= speed;
          if (p.vy) {
            p.gapY += p.vy;
            if (p.gapY < 64 || p.gapY > H - 64) p.vy = -p.vy;
          }
          const topH = p.gapY - p.gap / 2;
          const botY = p.gapY + p.gap / 2;

          g.fillStyle = bioma.pipe;
          g.fillRect(p.x, 0, 40, topH);
          g.fillRect(p.x, botY, 40, H - botY);
          g.fillStyle = bioma.rim;
          g.fillRect(p.x - 3, topH - 10, 46, 10);
          g.fillRect(p.x - 3, botY, 46, 10);

          if (!p.passed && p.x + 40 < 72) {
            p.passed = true;
            score++;
            playSfx('coin');
          }
          // Colisão
          if (72 + 10 > p.x && 72 - 10 < p.x + 40 && (birdY - 10 < topH || birdY + 10 > botY)) {
            return endFlappy();
          }
          if (p.x < -50) pipes.splice(i, 1);
        }

        for (let i = coins.length - 1; i >= 0; i--) {
          const c = coins[i];
          c.x -= speed;
          if (!c.got) {
            g.fillStyle = '#facc15';
            g.beginPath(); g.arc(c.x, c.y, 7, 0, Math.PI * 2); g.fill();
            g.strokeStyle = '#ca8a04'; g.lineWidth = 2; g.stroke();
            if (Math.hypot(c.x - 72, c.y - birdY) < 18) {
              c.got = true;
              bonusCoins++;
              ganharMoedas(1, true);
              playSfx('pet');
            }
          }
          if (c.x < -20) coins.splice(i, 1);
        }

        if (birdY < 10 || birdY > H - 10) return endFlappy();
      } else {
        birdY = H / 2 + Math.sin(frameN * 0.14) * 8;
      }

      // Desenho pixelado do AIPIM voando
      g.fillStyle = '#facc15';
      g.fillRect(62, birdY - 10, 20, 20);
      g.fillStyle = '#f97316';
      g.fillRect(82, birdY - 3, 6, 6);
      g.fillStyle = '#111827';
      g.fillRect(74, birdY - 6, 4, 4);
      g.fillStyle = '#fef08a';
      g.fillRect(60, birdY + (birdVy < 0 ? -6 : 2), 8, 6);

      const best = (state.records && state.records.flappy) || 0;
      statusEl.textContent = bioma.nome + ' · Pontos: ' + score + ' · 🪙+' + bonusCoins + ' · Recorde: ' + Math.max(best, score) + ' (Meta: 6)';
    }

    function endFlappy() {
      alive = false;
      clearInterval(loop);
      if (!state.records) state.records = {};
      if (score > (state.records.flappy || 0)) state.records.flappy = score;
      const win = score >= 6;
      playSfx(win ? 'win' : 'grump');
      finalizarJogo('flappy', 'Flappy Procedural', win, { hap: 22, men: 10, ene: 8, hun: 5 },
        win ? '🐤 Voo épico!' : '💥 Bateu no cano!',
        'Pontos: ' + score + ' · Moedas pegas: +' + bonusCoins + ' 🪙 · Recorde: ' + state.records.flappy,
        () => openGame('flappy'));
    }

    const onPtr = (e) => { if (e.cancelable) e.preventDefault(); flap(); };
    const onKey = (e) => { if (isGameActive() && (e.code === 'Space' || e.key === 'ArrowUp')) { e.preventDefault(); flap(); } };
    cv.addEventListener('mousedown', onPtr);
    cv.addEventListener('touchstart', onPtr, { passive: false });
    document.addEventListener('keydown', onKey);
    const loop = setInterval(tick, 28);

    gameCleanup = () => {
      alive = false;
      clearInterval(loop);
      cv.removeEventListener('mousedown', onPtr);
      cv.removeEventListener('touchstart', onPtr);
      document.removeEventListener('keydown', onKey);
    };
  }

  // --- 16. PAC-MAN PROCEDURAL CONTÍNUO (LABIRINTO SIMÉTRICO + SWIPE + PASTILHAS DE PODER) ---
  function gamePacman() {
    gameTitle.textContent = '👻 Pac-Man Procedural';
    const S = 11, CS = 24;
    const statusEl = document.createElement('div');
    statusEl.className = 'sei-pet-game-status';
    const cv = document.createElement('canvas');
    cv.className = 'sei-pet-game-canvas';
    cv.width = S * CS; cv.height = S * CS;
    const g = cv.getContext('2d');

    const DIRS = {
      up:    { x: 0, y: -1 },
      down:  { x: 0, y: 1 },
      left:  { x: -1, y: 0 },
      right: { x: 1, y: 0 }
    };
    const DIR_LIST = [DIRS.up, DIRS.down, DIRS.left, DIRS.right];

    // Gera labirinto 11x11 simétrico, sem becos sem saída e 100% conectado (validado por BFS)
    function gerarLabirintoSimetrico() {
      const m = Array.from({ length: S }, (_, r) =>
        Array.from({ length: S }, (_, c) => (r === 0 || r === S - 1 || c === 0 || c === S - 1 ? 1 : 0))
      );
      const protegidos = new Set(['1,1', '1,9', '9,1', '9,9', '5,5', '9,5', '8,5', '9,4', '9,6', '5,4', '5,6', '4,5']);
      // Coloca blocos simétricos internos
      for (let r = 2; r <= S - 3; r++) {
        for (let c = 2; c <= 5; c++) {
          if (protegidos.has(r + ',' + c) || protegidos.has(r + ',' + (S - 1 - c))) continue;
          if (Math.random() < 0.36) {
            m[r][c] = 1;
            m[r][S - 1 - c] = 1;
          }
        }
      }
      // Elimina becos sem saída (toda célula aberta deve ter >= 2 vizinhos abertos)
      for (let pass = 0; pass < 8; pass++) {
        for (let r = 1; r < S - 1; r++) {
          for (let c = 1; c <= 5; c++) {
            if (m[r][c] !== 0) continue;
            const walls = [];
            let openN = 0;
            DIR_LIST.forEach((d) => {
              const nr = r + d.y, nc = c + d.x;
              if (m[nr][nc] === 0) openN++;
              else if (nr > 0 && nr < S - 1 && nc > 0 && nc < S - 1) walls.push([nr, nc]);
            });
            if (openN < 2 && walls.length) {
              const [wr, wc] = walls[Math.floor(Math.random() * walls.length)];
              m[wr][wc] = 0;
              m[wr][S - 1 - wc] = 0;
            }
          }
        }
      }
      // BFS a partir do spawn do jogador (9,5): fecha qualquer bolha isolada
      const vis = Array.from({ length: S }, () => Array(S).fill(false));
      const q = [[9, 5]]; vis[9][5] = true;
      while (q.length) {
        const [cr, cc] = q.shift();
        DIR_LIST.forEach((d) => {
          const nr = cr + d.y, nc = cc + d.x;
          if (nr > 0 && nr < S - 1 && nc > 0 && nc < S - 1 && m[nr][nc] === 0 && !vis[nr][nc]) {
            vis[nr][nc] = true; q.push([nr, nc]);
          }
        });
      }
      for (let r = 1; r < S - 1; r++) for (let c = 1; c < S - 1; c++) {
        if (m[r][c] === 0 && !vis[r][c]) m[r][c] = 1;
      }
      return m;
    }

    let level = 1, score = 0, alive = true, mouthOpen = true, powerTicks = 0, stepCount = 0;
    let map, pellets, pac, curDir, queuedDir, ghosts;

    function loadLevel(lv) {
      map = gerarLabirintoSimetrico();
      pellets = map.map((row, r) => row.map((v, c) => {
        if (v !== 0) return 0;
        if ((r === 1 || r === 9) && (c === 1 || c === 9)) return 2; // Pastilha de poder
        if (r === 9 && c === 5) return 0;
        return 1;
      }));
      pac = { x: 5, y: 9 };
      curDir = DIRS.left;
      queuedDir = DIRS.left;
      powerTicks = 0;
      ghosts = [{ x: 5, y: 5, dir: DIRS.up, color: '#ef4444' }];
      if (lv >= 2) ghosts.push({ x: 5, y: 1, dir: DIRS.right, color: '#ec4899' });
    }

    function canWalk(x, y) {
      return x >= 0 && x < S && y >= 0 && y < S && map[y][x] === 0;
    }

    function setQueue(dKey) {
      if (DIRS[dKey]) queuedDir = DIRS[dKey];
    }

    const dpad = makeDpad(setQueue);
    gameBody.innerHTML = '';
    gameBody.append(statusEl, cv, dpad);

    function draw() {
      g.fillStyle = '#090d16';
      g.fillRect(0, 0, cv.width, cv.height);

      for (let r = 0; r < S; r++) {
        for (let c = 0; c < S; c++) {
          if (map[r][c] === 1) {
            g.fillStyle = level % 2 === 1 ? '#1d4ed8' : '#7c3aed';
            g.fillRect(c * CS + 1, r * CS + 1, CS - 2, CS - 2);
            g.strokeStyle = '#60a5fa';
            g.strokeRect(c * CS + 2, r * CS + 2, CS - 4, CS - 4);
          } else if (pellets[r][c] === 1) {
            g.fillStyle = '#fef08a';
            g.beginPath(); g.arc(c * CS + CS / 2, r * CS + CS / 2, 3, 0, Math.PI * 2); g.fill();
          } else if (pellets[r][c] === 2) {
            g.fillStyle = '#f97316';
            g.beginPath(); g.arc(c * CS + CS / 2, r * CS + CS / 2, 6, 0, Math.PI * 2); g.fill();
          }
        }
      }

      // Pac-Man com boca animada e orientada
      const px = pac.x * CS + CS / 2, py = pac.y * CS + CS / 2;
      let ang = 0;
      if (curDir.x === -1) ang = Math.PI;
      else if (curDir.y === -1) ang = -Math.PI / 2;
      else if (curDir.y === 1) ang = Math.PI / 2;
      const gapAng = mouthOpen ? 0.42 : 0.08;
      g.fillStyle = '#facc15';
      g.beginPath();
      g.moveTo(px, py);
      g.arc(px, py, CS * 0.42, ang + gapAng, ang + Math.PI * 2 - gapAng);
      g.closePath();
      g.fill();

      // Fantasmas
      ghosts.forEach((gh) => {
        const gx = gh.x * CS + CS / 2, gy = gh.y * CS + CS / 2;
        g.fillStyle = powerTicks > 0 ? '#38bdf8' : gh.color;
        g.beginPath();
        g.arc(gx, gy - 2, CS * 0.38, Math.PI, 0);
        g.lineTo(gx + CS * 0.38, gy + CS * 0.38);
        g.lineTo(gx - CS * 0.38, gy + CS * 0.38);
        g.closePath();
        g.fill();
        g.fillStyle = '#ffffff';
        g.fillRect(gx - 5, gy - 5, 4, 4);
        g.fillRect(gx + 1, gy - 5, 4, 4);
      });

      const rest = pellets.flat().filter((v) => v > 0).length;
      statusEl.textContent = 'Fase ' + level + ' · Pontos: ' + score + ' · Faltam: ' + rest + (powerTicks > 0 ? ' · ⚡PODER!' : '');
    }

    function checarColisaoFantasmas() {
      for (const gh of ghosts) {
        if (gh.x === pac.x && gh.y === pac.y) {
          if (powerTicks > 0) {
            score += 20;
            gh.x = 5; gh.y = 5;
            playSfx('win');
          } else {
            alive = false;
            clearInterval(loop);
            if (!state.records) state.records = {};
            if (score > (state.records.pacman || 0)) state.records.pacman = score;
            const win = level >= 2 || score >= 45;
            playSfx(win ? 'win' : 'grump');
            finalizarJogo('pacman', 'Pac-Man Procedural', win, { hap: 22, men: 14, ene: 8, hun: 5 },
              win ? '👻 Fase limpa! Mandou bem!' : '👻 Pego pelo fantasma!',
              'Fase alcançada: ' + level + ' · Pontos: ' + score, () => openGame('pacman'));
            return true;
          }
        }
      }
      return false;
    }

    function tick() {
      if (!alive || !isGameActive()) return;
      stepCount++;
      mouthOpen = !mouthOpen;
      if (powerTicks > 0) powerTicks--;

      // Movimento contínuo com fila de curva
      if (canWalk(pac.x + queuedDir.x, pac.y + queuedDir.y)) {
        curDir = queuedDir;
      }
      if (canWalk(pac.x + curDir.x, pac.y + curDir.y)) {
        pac.x += curDir.x;
        pac.y += curDir.y;
      }

      const pel = pellets[pac.y][pac.x];
      if (pel === 1) {
        pellets[pac.y][pac.x] = 0;
        score += 1;
        playSfx('click');
      } else if (pel === 2) {
        pellets[pac.y][pac.x] = 0;
        score += 5;
        powerTicks = 28;
        playSfx('idea');
      }

      if (checarColisaoFantasmas()) return;

      // Fantasmas andam um pouco mais devagar na fase 1 ou quando vulneráveis
      const ghostMove = (powerTicks > 0) ? (stepCount % 2 === 0) : (level === 1 ? stepCount % 3 !== 0 : true);
      if (ghostMove) {
        ghosts.forEach((gh) => {
          const valid = DIR_LIST.filter((d) => canWalk(gh.x + d.x, gh.y + d.y));
          if (!valid.length) return;
          // Evita dar meia-volta instantânea se houver alternativa
          const noRev = valid.filter((d) => !(d.x === -gh.dir.x && d.y === -gh.dir.y));
          const cands = noRev.length ? noRev : valid;
          // Com poder foge; sem poder persegue parcialmente
          cands.sort((a, b) => {
            const da = Math.abs((gh.x + a.x) - pac.x) + Math.abs((gh.y + a.y) - pac.y);
            const db = Math.abs((gh.x + b.x) - pac.x) + Math.abs((gh.y + b.y) - pac.y);
            return powerTicks > 0 ? (db - da) : (da - db);
          });
          const pick = Math.random() < 0.72 ? cands[0] : cands[Math.floor(Math.random() * cands.length)];
          gh.dir = pick;
          gh.x += pick.x;
          gh.y += pick.y;
        });
      }

      if (checarColisaoFantasmas()) return;

      // Limpou todas as pastilhas -> avança para novo labirinto procedural!
      const rest = pellets.flat().filter((v) => v > 0).length;
      if (rest === 0) {
        level++;
        score += 25;
        playSfx('win');
        if (level > 3) {
          alive = false;
          clearInterval(loop);
          finalizarJogo('pacman', 'Pac-Man Procedural', true, { hap: 28, men: 18, ene: 8, hun: 5 },
            '🏆 3 Labirintos Procedurais Limpos!', 'Pontuação final: ' + score, () => openGame('pacman'));
          return;
        }
        loadLevel(level);
      }
      draw();
    }

    const unbindSwipe = bindSwipe(cv, setQueue);
    const onKey = (e) => {
      if (!isGameActive()) return;
      const m = { ArrowUp: 'up', ArrowDown: 'down', ArrowLeft: 'left', ArrowRight: 'right' };
      if (m[e.key]) { e.preventDefault(); setQueue(m[e.key]); }
    };
    document.addEventListener('keydown', onKey);
    loadLevel(1);
    draw();
    const loop = setInterval(tick, 210);

    gameCleanup = () => {
      alive = false;
      clearInterval(loop);
      unbindSwipe();
      document.removeEventListener('keydown', onKey);
    };
  }

  // --- 17. TESTE DE REFLEXO (3 RODADAS) ---
  function gameReaction() {
    gameTitle.textContent = '⚡ Teste de Reflexo';
    let round = 0, phase = 'idle', startTs = 0, timer = null, active = true;
    const times = [];

    const statusEl = document.createElement('div');
    statusEl.className = 'sei-pet-game-status';
    const pad = document.createElement('div');
    pad.className = 'sei-pet-react-pad';
    gameBody.innerHTML = '';
    gameBody.append(statusEl, pad);

    function startWait() {
      if (!active || !isGameActive()) return;
      phase = 'wait';
      pad.style.background = 'rgba(239,68,68,0.22)';
      pad.style.borderColor = '#ef4444';
      pad.textContent = '🔴 Espere ficar VERDE...';
      statusEl.textContent = 'Rodada ' + (round + 1) + '/3';
      timer = setTimeout(() => {
        if (!active || !isGameActive()) return;
        phase = 'go';
        startTs = performance.now();
        pad.style.background = 'rgba(34,197,94,0.32)';
        pad.style.borderColor = '#22c55e';
        pad.textContent = '🟢 TOQUE AGORA!';
        playSfx('coin');
      }, 1200 + Math.floor(Math.random() * 2200));
    }

    pad.onclick = () => {
      if (!active) return;
      if (phase === 'wait') {
        clearTimeout(timer);
        playSfx('grump');
        pad.textContent = '⚠️ Queimou a largada! Tentando de novo...';
        timer = setTimeout(startWait, 900);
      } else if (phase === 'go') {
        const ms = Math.round(performance.now() - startTs);
        times.push(ms);
        round++;
        phase = 'pause';
        pad.style.background = 'var(--bg-soft)';
        pad.style.borderColor = 'var(--accent)';
        pad.textContent = '⚡ ' + ms + ' ms!';
        if (round >= 3) {
          const avg = Math.round(times.reduce((a, b) => a + b, 0) / times.length);
          const win = avg <= 420;
          setTimeout(() => {
            if (!isGameActive()) return;
            finalizarJogo('reaction', 'Teste de Reflexo', win, { hap: 16, men: 12, ene: 4, hun: 3 },
              win ? '⚡ Reflexo ninja!' : '🐢 Bom aquecimento!',
              'Média: ' + avg + ' ms (' + times.join(' / ') + ' ms)', () => openGame('reaction'));
          }, 700);
        } else {
          timer = setTimeout(startWait, 850);
        }
      }
    };

    gameCleanup = () => { active = false; clearTimeout(timer); };
    startWait();
  }

  // ============================================================
  // MÓDULO 19b: NOVOS ARCADES PROCEDURAIS (TETRIS, BREAKOUT, SALTO, INVASORES, LABIRINTO)
  // ============================================================

  // --- 18. TETRIS PIXEL (PEÇA FANTASMA, PRÓXIMA PEÇA, HARD DROP E TOUCH LARGO) ---
  function gameTetris() {
    gameTitle.textContent = '🟦 Tetris Pixel';
    const COLS = 10, ROWS = 18, CS = 18;
    const SHAPES = [
      { m: [[1,1,1,1]],          c: '#06b6d4' }, // I
      { m: [[1,1],[1,1]],        c: '#eab308' }, // O
      { m: [[0,1,0],[1,1,1]],    c: '#a855f7' }, // T
      { m: [[0,1,1],[1,1,0]],    c: '#22c55e' }, // S
      { m: [[1,1,0],[0,1,1]],    c: '#ef4444' }, // Z
      { m: [[1,0,0],[1,1,1]],    c: '#3b82f6' }, // J
      { m: [[0,0,1],[1,1,1]],    c: '#f97316' }  // L
    ];

    const board = Array.from({ length: ROWS }, () => Array(COLS).fill(''));
    let score = 0, linesCleared = 0, alive = true, dropTimer = null;

    function randPiece() {
      const s = SHAPES[Math.floor(Math.random() * SHAPES.length)];
      return { m: s.m.map((r) => r.slice()), c: s.c, x: Math.floor((COLS - s.m[0].length) / 2), y: 0 };
    }
    let cur = randPiece();
    let next = randPiece();

    const statusEl = document.createElement('div');
    statusEl.className = 'sei-pet-game-status';

    const stageRow = document.createElement('div');
    stageRow.style.cssText = 'display:flex;justify-content:center;align-items:flex-start;gap:10px;';
    const cv = document.createElement('canvas');
    cv.className = 'sei-pet-game-canvas';
    cv.width = COLS * CS; cv.height = ROWS * CS;
    cv.style.margin = '0';
    const g = cv.getContext('2d');

    const side = document.createElement('div');
    side.style.cssText = 'display:flex;flex-direction:column;align-items:center;gap:6px;padding:6px;border-radius:8px;border:1px solid var(--border);background:var(--bg);';
    const nextLbl = document.createElement('div');
    nextLbl.className = 'sei-pet-hint';
    nextLbl.textContent = 'Próxima';
    const nextCv = document.createElement('canvas');
    nextCv.width = 64; nextCv.height = 64;
    const ng = nextCv.getContext('2d');
    side.append(nextLbl, nextCv);
    stageRow.append(cv, side);

    const pad = document.createElement('div');
    pad.className = 'sei-pet-pad-row';
    [
      ['◀', () => moveX(-1)],
      ['▶', () => moveX(1)],
      ['↻', () => rotatePiece()],
      ['▼', () => stepDown()],
      ['⏬', () => hardDrop()]
    ].forEach(([lbl, fn]) => {
      const b = document.createElement('button');
      b.type = 'button'; b.textContent = lbl;
      b.onclick = () => { if (alive) fn(); };
      pad.appendChild(b);
    });

    gameBody.innerHTML = '';
    gameBody.append(statusEl, stageRow, pad);

    function collides(piece, ox, oy, mat) {
      const m = mat || piece.m;
      for (let r = 0; r < m.length; r++) {
        for (let c = 0; c < m[r].length; c++) {
          if (!m[r][c]) continue;
          const nx = piece.x + c + (ox || 0);
          const ny = piece.y + r + (oy || 0);
          if (nx < 0 || nx >= COLS || ny >= ROWS) return true;
          if (ny >= 0 && board[ny][nx]) return true;
        }
      }
      return false;
    }

    function moveX(dx) {
      if (!collides(cur, dx, 0)) { cur.x += dx; playSfx('click'); draw(); }
    }

    function rotatePiece() {
      const m = cur.m;
      const rot = m[0].map((_, ci) => m.map((row) => row[ci]).reverse());
      for (const kick of [0, -1, 1, -2, 2]) {
        if (!collides(cur, kick, 0, rot)) {
          cur.m = rot; cur.x += kick;
          playSfx('click'); draw(); return;
        }
      }
    }

    function lockPiece() {
      for (let r = 0; r < cur.m.length; r++) {
        for (let c = 0; c < cur.m[r].length; c++) {
          if (cur.m[r][c] && cur.y + r >= 0) board[cur.y + r][cur.x + c] = cur.c;
        }
      }
      let cleared = 0;
      for (let r = ROWS - 1; r >= 0; r--) {
        if (board[r].every((v) => v !== '')) {
          board.splice(r, 1);
          board.unshift(Array(COLS).fill(''));
          cleared++;
          r++;
        }
      }
      if (cleared) {
        linesCleared += cleared;
        score += [0, 100, 300, 500, 800][cleared] || 1000;
        playSfx('coin');
      }
      cur = next;
      next = randPiece();
      if (collides(cur, 0, 0)) {
        alive = false;
        clearTimeout(dropTimer);
        if (!state.records) state.records = {};
        if (score > (state.records.tetris || 0)) state.records.tetris = score;
        const win = linesCleared >= 5 || score >= 500;
        playSfx(win ? 'win' : 'grump');
        finalizarJogo('tetris', 'Tetris Pixel', win, { hap: 24, men: 22, ene: 7, hun: 4 },
          win ? '🟦 Mestre do Tetris!' : '🧱 Blocos no topo!',
          'Linhas: ' + linesCleared + ' · Pontos: ' + score + ' · Recorde: ' + state.records.tetris,
          () => openGame('tetris'));
      }
    }

    function stepDown() {
      if (!collides(cur, 0, 1)) { cur.y++; }
      else { lockPiece(); }
      if (alive) draw();
    }

    function hardDrop() {
      while (!collides(cur, 0, 1)) { cur.y++; score += 2; }
      lockPiece();
      if (alive) draw();
    }

    function draw() {
      g.fillStyle = '#0b1120';
      g.fillRect(0, 0, cv.width, cv.height);
      g.strokeStyle = 'rgba(148,163,184,0.12)';
      for (let c = 1; c < COLS; c++) { g.beginPath(); g.moveTo(c * CS, 0); g.lineTo(c * CS, cv.height); g.stroke(); }
      for (let r = 1; r < ROWS; r++) { g.beginPath(); g.moveTo(0, r * CS); g.lineTo(cv.width, r * CS); g.stroke(); }

      // Blocos fixos
      for (let r = 0; r < ROWS; r++) for (let c = 0; c < COLS; c++) {
        if (!board[r][c]) continue;
        g.fillStyle = board[r][c];
        g.fillRect(c * CS + 1, r * CS + 1, CS - 2, CS - 2);
      }

      // Peça fantasma
      let gy = cur.y;
      while (!collides({ m: cur.m, x: cur.x, y: gy }, 0, 1)) gy++;
      g.globalAlpha = 0.25;
      g.fillStyle = cur.c;
      for (let r = 0; r < cur.m.length; r++) for (let c = 0; c < cur.m[r].length; c++) {
        if (cur.m[r][c]) g.fillRect((cur.x + c) * CS + 1, (gy + r) * CS + 1, CS - 2, CS - 2);
      }
      g.globalAlpha = 1;

      // Peça ativa
      g.fillStyle = cur.c;
      for (let r = 0; r < cur.m.length; r++) for (let c = 0; c < cur.m[r].length; c++) {
        if (cur.m[r][c]) g.fillRect((cur.x + c) * CS + 1, (cur.y + r) * CS + 1, CS - 2, CS - 2);
      }

      // Próxima peça
      ng.clearRect(0, 0, 64, 64);
      ng.fillStyle = next.c;
      const ox = Math.floor((4 - next.m[0].length) / 2);
      const oy = Math.floor((4 - next.m.length) / 2);
      for (let r = 0; r < next.m.length; r++) for (let c = 0; c < next.m[r].length; c++) {
        if (next.m[r][c]) ng.fillRect((ox + c) * 14 + 4, (oy + r) * 14 + 4, 12, 12);
      }

      const lv = 1 + Math.floor(linesCleared / 4);
      statusEl.textContent = 'Linhas: ' + linesCleared + ' (Meta: 5) · Nv ' + lv + ' · Pts: ' + score;
    }

    function scheduleDrop() {
      if (!alive || !isGameActive()) return;
      const ms = Math.max(150, 560 - Math.floor(linesCleared / 2) * 35);
      dropTimer = setTimeout(() => {
        if (!alive || !isGameActive()) return;
        stepDown();
        scheduleDrop();
      }, ms);
    }

    const onKey = (e) => {
      if (!alive || !isGameActive()) return;
      if (e.key === 'ArrowLeft') { e.preventDefault(); moveX(-1); }
      else if (e.key === 'ArrowRight') { e.preventDefault(); moveX(1); }
      else if (e.key === 'ArrowUp') { e.preventDefault(); rotatePiece(); }
      else if (e.key === 'ArrowDown') { e.preventDefault(); stepDown(); }
      else if (e.code === 'Space') { e.preventDefault(); hardDrop(); }
    };
    document.addEventListener('keydown', onKey);
    gameCleanup = () => { alive = false; clearTimeout(dropTimer); document.removeEventListener('keydown', onKey); };

    draw();
    scheduleDrop();
  }

  // --- 19. QUEBRA-BLOCOS PROCEDURAL (BREAKOUT COM POWER-UPS & BLOCOS EXPLOSIVOS) ---
  function gameBreakout() {
    gameTitle.textContent = '🧱 Quebra-Blocos Procedural';
    const W = 300, H = 310;
    const statusEl = document.createElement('div');
    statusEl.className = 'sei-pet-game-status';
    const cv = document.createElement('canvas');
    cv.className = 'sei-pet-game-canvas';
    cv.width = W; cv.height = H;
    const g = cv.getContext('2d');
    const hint = document.createElement('div');
    hint.className = 'sei-pet-hint';
    hint.style.cssText = 'text-align:center;margin-top:6px;';
    hint.textContent = 'Arraste o dedo sobre o jogo para mover a barra · 🟧 explode vizinhos!';

    gameBody.innerHTML = '';
    gameBody.append(statusEl, cv, hint);

    let level = 1, lives = 3, score = 0, alive = true;
    let padW = 72, padX = (W - padW) / 2, wideTicks = 0;
    let balls = [{ x: W / 2, y: H - 44, vx: 2.8, vy: -3.2 }];
    let bricks = [], drops = [];

    function gerarFase(lv) {
      bricks = [];
      const rows = 4 + Math.min(2, lv - 1), cols = 8;
      const bw = 32, bh = 14, gap = 4, ox = 8, oy = 26;
      const colors = ['#ef4444', '#f59e0b', '#22c55e', '#38bdf8', '#a855f7', '#ec4899'];
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols / 2; c++) {
          if (Math.random() < 0.15) continue; // Buracos simétricos
          const roll = Math.random();
          const tipo = roll < 0.14 ? 'bomb' : (roll < 0.30 + lv * 0.05 ? 'armor' : 'normal');
          const hp = tipo === 'armor' ? 2 : 1;
          const col = tipo === 'bomb' ? '#f97316' : (tipo === 'armor' ? '#94a3b8' : colors[r % colors.length]);
          [c, cols - 1 - c].forEach((cc) => {
            bricks.push({ x: ox + cc * (bw + gap), y: oy + r * (bh + gap), w: bw, h: bh, hp, tipo, c: col, r, colIdx: cc });
          });
        }
      }
    }

    function setPaddleFromClientX(cx) {
      const rect = cv.getBoundingClientRect();
      const rel = ((cx - rect.left) / rect.width) * W;
      padX = Math.max(4, Math.min(W - padW - 4, rel - padW / 2));
    }

    function tick() {
      if (!alive || !isGameActive()) return;
      if (wideTicks > 0) { wideTicks--; if (wideTicks === 0) padW = 72; }

      g.fillStyle = '#0b1120';
      g.fillRect(0, 0, W, H);

      // Blocos
      bricks.forEach((b) => {
        g.fillStyle = b.hp === 2 ? '#cbd5e1' : b.c;
        g.fillRect(b.x, b.y, b.w, b.h);
        if (b.tipo === 'bomb') {
          g.fillStyle = '#fef08a';
          g.fillRect(b.x + 12, b.y + 4, 8, 6);
        }
      });

      // Barra
      g.fillStyle = getCSSVar('--accent') || '#6366f1';
      g.fillRect(padX, H - 22, padW, 10);

      // Power-ups caindo
      for (let i = drops.length - 1; i >= 0; i--) {
        const d = drops[i];
        d.y += 2.2;
        g.fillStyle = d.kind === 'wide' ? '#22c55e' : (d.kind === 'multi' ? '#38bdf8' : '#facc15');
        g.beginPath(); g.arc(d.x, d.y, 7, 0, Math.PI * 2); g.fill();
        if (d.y >= H - 26 && d.y <= H - 8 && d.x >= padX && d.x <= padX + padW) {
          if (d.kind === 'wide') { padW = 104; wideTicks = 280; }
          else if (d.kind === 'multi' && balls.length < 3) {
            balls.push({ x: padX + padW / 2, y: H - 36, vx: (Math.random() < 0.5 ? -2.6 : 2.6), vy: -3.2 });
          } else if (d.kind === 'coin') { ganharMoedas(1, true); }
          playSfx('pet');
          drops.splice(i, 1);
        } else if (d.y > H) drops.splice(i, 1);
      }

      // Bolas
      for (let bi = balls.length - 1; bi >= 0; bi--) {
        const bl = balls[bi];
        bl.x += bl.vx; bl.y += bl.vy;
        if (bl.x < 6 || bl.x > W - 6) bl.vx = -bl.vx;
        if (bl.y < 6) bl.vy = -bl.vy;

        // Rebate na barra
        if (bl.vy > 0 && bl.y + 6 >= H - 22 && bl.y <= H - 10 && bl.x >= padX - 4 && bl.x <= padX + padW + 4) {
          const rel = (bl.x - (padX + padW / 2)) / (padW / 2);
          bl.vx = Math.max(-4.2, Math.min(4.2, rel * 3.8));
          bl.vy = -Math.abs(bl.vy);
          playSfx('click');
        }

        // Colisão com blocos
        for (let i = bricks.length - 1; i >= 0; i--) {
          const b = bricks[i];
          if (bl.x + 6 > b.x && bl.x - 6 < b.x + b.w && bl.y + 6 > b.y && bl.y - 6 < b.y + b.h) {
            bl.vy = -bl.vy;
            b.hp--;
            if (b.hp <= 0) {
              score += 10;
              if (b.tipo === 'bomb') {
                // Explode vizinhos
                bricks = bricks.filter((o) => o === b ? false : (Math.abs(o.r - b.r) > 1 || Math.abs(o.colIdx - b.colIdx) > 1));
                playSfx('win');
              } else {
                bricks.splice(i, 1);
                playSfx('coin');
                if (Math.random() < 0.16) {
                  const ks = ['wide', 'multi', 'coin'];
                  drops.push({ x: b.x + b.w / 2, y: b.y, kind: ks[Math.floor(Math.random() * ks.length)] });
                }
              }
            } else {
              playSfx('click');
            }
            break;
          }
        }

        g.fillStyle = '#f8fafc';
        g.beginPath(); g.arc(bl.x, bl.y, 6, 0, Math.PI * 2); g.fill();

        if (bl.y > H + 8) balls.splice(bi, 1);
      }

      if (!balls.length) {
        lives--;
        playSfx('grump');
        if (lives <= 0) {
          alive = false; clearInterval(loop);
          const win = level >= 2 || score >= 160;
          finalizarJogo('breakout', 'Quebra-Blocos', win, { hap: 22, men: 14, ene: 7, hun: 4 },
            win ? '🧱 Ótima demolição!' : '💥 Sem bolas restantes!',
            'Fase: ' + level + ' · Pontos: ' + score, () => openGame('breakout'));
          return;
        }
        balls = [{ x: padX + padW / 2, y: H - 40, vx: 2.7, vy: -3.2 }];
      }

      if (!bricks.length) {
        level++;
        score += 50;
        playSfx('win');
        if (level > 3) {
          alive = false; clearInterval(loop);
          finalizarJogo('breakout', 'Quebra-Blocos', true, { hap: 28, men: 18, ene: 7, hun: 4 },
            '🏆 3 Fases Procedurais Quebradas!', 'Pontuação final: ' + score, () => openGame('breakout'));
          return;
        }
        gerarFase(level);
        balls = [{ x: padX + padW / 2, y: H - 40, vx: 2.9, vy: -3.4 }];
      }

      statusEl.textContent = 'Fase ' + level + '/3 · ❤️'.repeat(1) + ' Vidas: ' + '❤️'.repeat(lives) + ' · Pts: ' + score;
    }

    const onMouse = (e) => setPaddleFromClientX(e.clientX);
    const onTouch = (e) => { if (e.touches && e.touches[0]) { if (e.cancelable) e.preventDefault(); setPaddleFromClientX(e.touches[0].clientX); } };
    const onKey = (e) => {
      if (!alive || !isGameActive()) return;
      if (e.key === 'ArrowLeft') padX = Math.max(4, padX - 24);
      if (e.key === 'ArrowRight') padX = Math.min(W - padW - 4, padX + 24);
    };
    cv.addEventListener('mousemove', onMouse);
    cv.addEventListener('touchstart', onTouch, { passive: false });
    cv.addEventListener('touchmove', onTouch, { passive: false });
    document.addEventListener('keydown', onKey);

    gerarFase(1);
    const loop = setInterval(tick, 22);
    gameCleanup = () => {
      alive = false; clearInterval(loop);
      cv.removeEventListener('mousemove', onMouse);
      cv.removeEventListener('touchstart', onTouch);
      cv.removeEventListener('touchmove', onTouch);
      document.removeEventListener('keydown', onKey);
    };
  }

  // --- 20. SALTO PIXEL PROCEDURAL (ESTILO DOODLE JUMP COM O AIPIM) ---
  function gameJumper() {
    gameTitle.textContent = '⬆️ Salto Pixel Procedural';
    const W = 280, H = 330;
    const statusEl = document.createElement('div');
    statusEl.className = 'sei-pet-game-status';
    const cv = document.createElement('canvas');
    cv.className = 'sei-pet-game-canvas';
    cv.width = W; cv.height = H;
    const g = cv.getContext('2d');

    let px = W / 2, py = H - 60, vy = -9, moveDir = 0;
    let heightM = 0, bonusCoins = 0, alive = true;
    const plats = [];
    const coins = [];

    function makePlat(y, forceNormal) {
      const r = Math.random();
      const tipo = forceNormal ? 'normal' : (r < 0.20 ? 'move' : (r < 0.34 ? 'fragile' : 'normal'));
      const spring = !forceNormal && tipo === 'normal' && Math.random() < 0.16;
      const x = 14 + Math.random() * (W - 76);
      if (!forceNormal && Math.random() < 0.30) coins.push({ x: x + 26, y: y - 16, got: false });
      return { x, y, w: 54, tipo, vx: tipo === 'move' ? (Math.random() < 0.5 ? 1.5 : -1.5) : 0, spring, broken: false };
    }

    plats.push({ x: W / 2 - 32, y: H - 24, w: 64, tipo: 'normal', vx: 0, spring: false, broken: false });
    for (let y = H - 70; y > -20; y -= 46) plats.push(makePlat(y, y > H - 140));

    const pad = document.createElement('div');
    pad.className = 'sei-pet-pad-row';
    const bL = document.createElement('button'); bL.type = 'button'; bL.textContent = '◀ Esquerda';
    const bR = document.createElement('button'); bR.type = 'button'; bR.textContent = 'Direita ▶';
    bL.onmousedown = bL.ontouchstart = (e) => { if (e.cancelable) e.preventDefault(); moveDir = -1; };
    bR.onmousedown = bR.ontouchstart = (e) => { if (e.cancelable) e.preventDefault(); moveDir = 1; };
    const stopMove = () => { moveDir = 0; };
    bL.onmouseup = bL.onmouseleave = bL.ontouchend = stopMove;
    bR.onmouseup = bR.onmouseleave = bR.ontouchend = stopMove;
    pad.append(bL, bR);

    gameBody.innerHTML = '';
    gameBody.append(statusEl, cv, pad);

    function tick() {
      if (!alive || !isGameActive()) return;
      px += moveDir * 4.2;
      if (px < -10) px = W + 6;
      if (px > W + 10) px = -6;

      vy += 0.38;
      py += vy;

      // Colisão com plataformas só na descida
      if (vy > 0) {
        for (const p of plats) {
          if (p.broken) continue;
          if (px + 10 > p.x && px - 10 < p.x + p.w && py + 12 >= p.y && py + 12 <= p.y + 12) {
            vy = p.spring ? -14.2 : -9.4;
            if (p.tipo === 'fragile') p.broken = true;
            playSfx(p.spring ? 'idea' : 'click');
            break;
          }
        }
      }

      // Câmera sobe quando o AIPIM passa da metade superior
      if (py < H * 0.42) {
        const diff = H * 0.42 - py;
        py = H * 0.42;
        heightM += diff * 0.18;
        plats.forEach((p) => { p.y += diff; });
        coins.forEach((c) => { c.y += diff; });
        while (plats.length && plats[0].y > H + 12) plats.shift();
        while (plats.length < 9) {
          const topY = Math.min(...plats.map((p) => p.y));
          plats.push(makePlat(topY - (42 + Math.random() * 14), false));
        }
      }

      g.fillStyle = '#0f172a';
      g.fillRect(0, 0, W, H);

      plats.forEach((p) => {
        if (p.broken) return;
        if (p.vx) {
          p.x += p.vx;
          if (p.x < 6 || p.x + p.w > W - 6) p.vx = -p.vx;
        }
        g.fillStyle = p.tipo === 'move' ? '#38bdf8' : (p.tipo === 'fragile' ? '#f97316' : '#22c55e');
        g.fillRect(p.x, p.y, p.w, 8);
        if (p.spring) {
          g.fillStyle = '#facc15';
          g.fillRect(p.x + p.w / 2 - 6, p.y - 5, 12, 5);
        }
      });

      for (let i = coins.length - 1; i >= 0; i--) {
        const c = coins[i];
        if (!c.got) {
          g.fillStyle = '#facc15';
          g.beginPath(); g.arc(c.x, c.y, 6, 0, Math.PI * 2); g.fill();
          if (Math.hypot(c.x - px, c.y - py) < 18) {
            c.got = true; bonusCoins++; ganharMoedas(1, true); playSfx('coin');
          }
        }
        if (c.y > H + 10) coins.splice(i, 1);
      }

      // Mascote pixelado
      const colPet = state.colorMode === 'accent' ? getCSSVar('--accent') : state.colorMode;
      g.fillStyle = colPet || '#6366f1';
      g.fillRect(px - 10, py - 10, 20, 20);
      g.fillStyle = '#ffffff';
      g.fillRect(px - 6, py - 6, 4, 4); g.fillRect(px + 2, py - 6, 4, 4);
      g.fillStyle = '#111827';
      g.fillRect(px - 5, py - 5, 2, 2); g.fillRect(px + 3, py - 5, 2, 2);

      const mNow = Math.floor(heightM);
      const best = (state.records && state.records.jumper) || 0;
      statusEl.textContent = 'Altura: ' + mNow + 'm (Meta: 90m) · 🪙+' + bonusCoins + ' · Recorde: ' + Math.max(best, mNow) + 'm';

      if (py > H + 18) {
        alive = false; clearInterval(loop);
        if (!state.records) state.records = {};
        if (mNow > (state.records.jumper || 0)) state.records.jumper = mNow;
        const win = mNow >= 90;
        playSfx(win ? 'win' : 'grump');
        finalizarJogo('jumper', 'Salto Pixel', win, { hap: 22, men: 10, ene: 7, hun: 5 },
          win ? '🚀 Chegou às nuvens!' : '☁️ Caiu das plataformas!',
          'Altura: ' + mNow + 'm · Moedas: +' + bonusCoins + ' 🪙 · Recorde: ' + state.records.jumper + 'm',
          () => openGame('jumper'));
      }
    }

    const onDrag = (cx) => {
      const rect = cv.getBoundingClientRect();
      px = Math.max(10, Math.min(W - 10, ((cx - rect.left) / rect.width) * W));
    };
    const onTouch = (e) => { if (e.touches && e.touches[0]) { if (e.cancelable) e.preventDefault(); onDrag(e.touches[0].clientX); } };
    const onKeyDown = (e) => {
      if (!isGameActive()) return;
      if (e.key === 'ArrowLeft') moveDir = -1;
      if (e.key === 'ArrowRight') moveDir = 1;
    };
    const onKeyUp = (e) => { if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') moveDir = 0; };

    cv.addEventListener('touchstart', onTouch, { passive: false });
    cv.addEventListener('touchmove', onTouch, { passive: false });
    document.addEventListener('keydown', onKeyDown);
    document.addEventListener('keyup', onKeyUp);
    const loop = setInterval(tick, 24);
    gameCleanup = () => {
      alive = false; clearInterval(loop);
      cv.removeEventListener('touchstart', onTouch);
      cv.removeEventListener('touchmove', onTouch);
      document.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('keyup', onKeyUp);
    };
  }

  // --- 21. INVASORES PIXEL PROCEDURAL (ONDAS VARIADAS + ESCUDOS + AUTO-TIRO) ---
  function gameInvaders() {
    gameTitle.textContent = '👾 Invasores Pixel';
    const W = 300, H = 310;
    const statusEl = document.createElement('div');
    statusEl.className = 'sei-pet-game-status';
    const cv = document.createElement('canvas');
    cv.className = 'sei-pet-game-canvas';
    cv.width = W; cv.height = H;
    const g = cv.getContext('2d');
    const hint = document.createElement('div');
    hint.className = 'sei-pet-hint';
    hint.style.cssText = 'text-align:center;margin-top:6px;';
    hint.textContent = 'Arraste o dedo para mover a nave · Tiro automático ativo!';

    gameBody.innerHTML = '';
    gameBody.append(statusEl, cv, hint);

    let wave = 1, lives = 3, score = 0, alive = true, frameN = 0;
    let shipX = W / 2, moveKey = 0;
    let bullets = [], enemyBullets = [], enemies = [], dirE = 1;
    const shields = [48, 134, 220].map((x) => ({ x, y: H - 62, hp: 5 }));

    function spawnWave(w) {
      enemies = [];
      const padrao = ['rows', 'vshape', 'checker', 'diamond'][Math.floor(Math.random() * 4)];
      const cols = 7, rows = 3 + Math.min(1, w - 1);
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          if (padrao === 'checker' && (r + c) % 2 === 1) continue;
          if (padrao === 'vshape' && Math.abs(c - 3) < r) continue;
          if (padrao === 'diamond' && Math.abs(c - 3) + Math.abs(r - 1) > 3) continue;
          enemies.push({ x: 34 + c * 36, y: 28 + r * 26, c: r === 0 ? '#f43f5e' : (r === 1 ? '#f59e0b' : '#a855f7') });
        }
      }
      if (enemies.length < 6) {
        for (let c = 0; c < 6; c++) enemies.push({ x: 40 + c * 40, y: 34, c: '#f43f5e' });
      }
      dirE = 1;
    }

    function setShipClientX(cx) {
      const rect = cv.getBoundingClientRect();
      shipX = Math.max(16, Math.min(W - 16, ((cx - rect.left) / rect.width) * W));
    }

    function tick() {
      if (!alive || !isGameActive()) return;
      frameN++;
      shipX = Math.max(16, Math.min(W - 16, shipX + moveKey * 5));

      if (frameN % 12 === 0) bullets.push({ x: shipX, y: H - 30 });

      g.fillStyle = '#050814';
      g.fillRect(0, 0, W, H);

      // Escudos
      shields.forEach((s) => {
        if (s.hp <= 0) return;
        g.fillStyle = s.hp >= 4 ? '#22c55e' : (s.hp >= 2 ? '#eab308' : '#ef4444');
        g.fillRect(s.x, s.y, 34, 10);
      });

      // Movimento dos invasores
      const speedE = 0.75 + wave * 0.35;
      let hitEdge = false;
      enemies.forEach((e) => {
        e.x += dirE * speedE;
        if (e.x < 14 || e.x > W - 14) hitEdge = true;
      });
      if (hitEdge) {
        dirE = -dirE;
        enemies.forEach((e) => { e.y += 12; });
      }

      if (enemies.length && frameN % Math.max(22, 46 - wave * 6) === 0) {
        const shooter = enemies[Math.floor(Math.random() * enemies.length)];
        enemyBullets.push({ x: shooter.x, y: shooter.y + 8 });
      }

      enemies.forEach((e) => {
        g.fillStyle = e.c;
        g.fillRect(e.x - 9, e.y - 6, 18, 12);
        g.fillStyle = '#ffffff';
        g.fillRect(e.x - 5, e.y - 3, 3, 3); g.fillRect(e.x + 2, e.y - 3, 3, 3);
        if (e.y > H - 46) lives = 0;
      });

      // Tiros do jogador
      for (let i = bullets.length - 1; i >= 0; i--) {
        const b = bullets[i];
        b.y -= 6;
        g.fillStyle = '#38bdf8';
        g.fillRect(b.x - 2, b.y - 6, 4, 8);
        let hit = false;
        for (let ei = enemies.length - 1; ei >= 0; ei--) {
          if (Math.abs(b.x - enemies[ei].x) < 12 && Math.abs(b.y - enemies[ei].y) < 10) {
            enemies.splice(ei, 1);
            score += 10;
            hit = true;
            playSfx('coin');
            break;
          }
        }
        if (hit || b.y < 0) bullets.splice(i, 1);
      }

      // Tiros inimigos
      for (let i = enemyBullets.length - 1; i >= 0; i--) {
        const eb = enemyBullets[i];
        eb.y += 3.5;
        g.fillStyle = '#f43f5e';
        g.fillRect(eb.x - 2, eb.y, 4, 8);
        let hit = false;
        for (const s of shields) {
          if (s.hp > 0 && eb.x >= s.x && eb.x <= s.x + 34 && eb.y >= s.y && eb.y <= s.y + 10) {
            s.hp--; hit = true; break;
          }
        }
        if (!hit && Math.abs(eb.x - shipX) < 14 && eb.y >= H - 30 && eb.y <= H - 14) {
          lives--; hit = true; playSfx('grump');
        }
        if (hit || eb.y > H) enemyBullets.splice(i, 1);
      }

      // Nave
      g.fillStyle = getCSSVar('--accent') || '#6366f1';
      g.fillRect(shipX - 13, H - 24, 26, 10);
      g.fillRect(shipX - 4, H - 30, 8, 6);

      if (lives <= 0) {
        alive = false; clearInterval(loop);
        const win = wave >= 2 || score >= 140;
        finalizarJogo('invaders', 'Invasores Pixel', win, { hap: 22, men: 12, ene: 7, hun: 4 },
          win ? '👾 Boa defesa espacial!' : '💥 Nave destruída!',
          'Onda: ' + wave + '/3 · Pontos: ' + score, () => openGame('invaders'));
        return;
      }

      if (!enemies.length) {
        wave++;
        score += 40;
        playSfx('win');
        if (wave > 3) {
          alive = false; clearInterval(loop);
          finalizarJogo('invaders', 'Invasores Pixel', true, { hap: 28, men: 16, ene: 7, hun: 4 },
            '🏆 Galáxia salva (3 ondas)!', 'Pontuação final: ' + score, () => openGame('invaders'));
          return;
        }
        spawnWave(wave);
      }

      statusEl.textContent = 'Onda ' + wave + '/3 · Vidas: ' + '❤️'.repeat(Math.max(0, lives)) + ' · Pts: ' + score;
    }

    const onMouse = (e) => setShipClientX(e.clientX);
    const onTouch = (e) => { if (e.touches && e.touches[0]) { if (e.cancelable) e.preventDefault(); setShipClientX(e.touches[0].clientX); } };
    const onKD = (e) => { if (e.key === 'ArrowLeft') moveKey = -1; if (e.key === 'ArrowRight') moveKey = 1; };
    const onKU = (e) => { if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') moveKey = 0; };
    cv.addEventListener('mousemove', onMouse);
    cv.addEventListener('touchstart', onTouch, { passive: false });
    cv.addEventListener('touchmove', onTouch, { passive: false });
    document.addEventListener('keydown', onKD);
    document.addEventListener('keyup', onKU);

    spawnWave(1);
    const loop = setInterval(tick, 24);
    gameCleanup = () => {
      alive = false; clearInterval(loop);
      cv.removeEventListener('mousemove', onMouse);
      cv.removeEventListener('touchstart', onTouch);
      cv.removeEventListener('touchmove', onTouch);
      document.removeEventListener('keydown', onKD);
      document.removeEventListener('keyup', onKU);
    };
  }

  // --- 22. LABIRINTO NEBULOSO PROCEDURAL (DFS + NÉVOA DE GUERRA + CHAVE + SAÍDA) ---
  function gameMaze() {
    gameTitle.textContent = '🧭 Labirinto Nebuloso';
    const S = 11, CS = 24;
    const map = Array.from({ length: S }, () => Array(S).fill(1));
    const seen = Array.from({ length: S }, () => Array(S).fill(false));

    // DFS recursivo gerando labirinto garantido 100% solucionável
    function carve(r, c) {
      map[r][c] = 0;
      const dirs = [[0, 2], [0, -2], [2, 0], [-2, 0]].sort(() => Math.random() - 0.5);
      for (const [dr, dc] of dirs) {
        const nr = r + dr, nc = c + dc;
        if (nr > 0 && nr < S - 1 && nc > 0 && nc < S - 1 && map[nr][nc] === 1) {
          map[r + dr / 2][c + dc / 2] = 0;
          carve(nr, nc);
        }
      }
    }
    carve(1, 1);

    // Abre 2 passagens extras para criar rotas alternativas
    for (let k = 0; k < 2; k++) {
      const rr = 2 + Math.floor(Math.random() * (S - 4));
      const cc = 2 + Math.floor(Math.random() * (S - 4));
      map[rr][cc] = 0;
    }

    // Posiciona Chave e Saída distantes do início (1,1)
    const openCells = [];
    for (let r = 1; r < S - 1; r++) for (let c = 1; c < S - 1; c++) {
      if (map[r][c] === 0 && (r + c) > 6) openCells.push({ r, c, dist: r + c });
    }
    openCells.sort((a, b) => b.dist - a.dist);
    const exitPos = openCells[0] || { r: S - 2, c: S - 2 };
    const keyPos = openCells[Math.floor(openCells.length / 2)] || { r: 1, c: S - 2 };

    let px = 1, py = 1, hasKey = false, steps = 0;

    const statusEl = document.createElement('div');
    statusEl.className = 'sei-pet-game-status';
    const cv = document.createElement('canvas');
    cv.className = 'sei-pet-game-canvas';
    cv.width = S * CS; cv.height = S * CS;
    const g = cv.getContext('2d');

    function revealAround() {
      for (let r = Math.max(0, py - 2); r <= Math.min(S - 1, py + 2); r++) {
        for (let c = Math.max(0, px - 2); c <= Math.min(S - 1, px + 2); c++) {
          if (Math.hypot(r - py, c - px) <= 2.3) seen[r][c] = true;
        }
      }
    }

    function move(d) {
      const dm = { up: [0, -1], down: [0, 1], left: [-1, 0], right: [1, 0] }[d];
      if (!dm) return;
      const nx = px + dm[0], ny = py + dm[1];
      if (nx < 0 || nx >= S || ny < 0 || ny >= S || map[ny][nx] === 1) { playSfx('grump'); return; }
      px = nx; py = ny; steps++;
      revealAround();
      playSfx('click');

      if (!hasKey && py === keyPos.r && px === keyPos.c) {
        hasKey = true;
        playSfx('idea');
        SEI.notify('🔑 Chave encontrada! Agora ache a porta 🚪!');
      }
      if (py === exitPos.r && px === exitPos.c) {
        if (hasKey) {
          finalizarJogo('maze', 'Labirinto Nebuloso', true, { hap: 24, men: 22, ene: 6, hun: 4 },
            '🧭 Escapou da névoa!', 'Passos dados: ' + steps, () => openGame('maze'));
          return;
        } else {
          SEI.notify('🔒 Porta trancada! Ache a chave 🔑 na névoa primeiro.');
        }
      }
      draw();
    }

    const dpad = makeDpad(move);
    gameBody.innerHTML = '';
    gameBody.append(statusEl, cv, dpad);

    function draw() {
      g.fillStyle = '#020617';
      g.fillRect(0, 0, cv.width, cv.height);
      for (let r = 0; r < S; r++) {
        for (let c = 0; c < S; c++) {
          if (!seen[r][c]) continue;
          const perto = Math.hypot(r - py, c - px) <= 2.3;
          g.globalAlpha = perto ? 1 : 0.38;
          g.fillStyle = map[r][c] === 1 ? '#334155' : '#1e293b';
          g.fillRect(c * CS + 1, r * CS + 1, CS - 2, CS - 2);
          if (!hasKey && r === keyPos.r && c === keyPos.c && perto) {
            g.font = '15px sans-serif'; g.fillText('🔑', c * CS + 4, r * CS + 18);
          }
          if (r === exitPos.r && c === exitPos.c) {
            g.font = '15px sans-serif'; g.fillText(hasKey ? '🚪' : '🔒', c * CS + 4, r * CS + 18);
          }
          g.globalAlpha = 1;
        }
      }
      g.fillStyle = getCSSVar('--accent') || '#6366f1';
      g.beginPath(); g.arc(px * CS + CS / 2, py * CS + CS / 2, CS * 0.34, 0, Math.PI * 2); g.fill();
      statusEl.textContent = (hasKey ? '🔑 Chave OK! Vá à 🚪 Saída' : '🔍 Encontre a 🔑 Chave na névoa') + ' · Passos: ' + steps;
    }

    const unbindSwipe = bindSwipe(cv, move);
    const onKey = (e) => {
      if (!isGameActive()) return;
      const m = { ArrowUp: 'up', ArrowDown: 'down', ArrowLeft: 'left', ArrowRight: 'right' };
      if (m[e.key]) { e.preventDefault(); move(m[e.key]); }
    };
    document.addEventListener('keydown', onKey);
    gameCleanup = () => { unbindSwipe(); document.removeEventListener('keydown', onKey); };

    revealAround();
    draw();
  }

  // ============================================================
  // MÓDULO 19c: MESA & SOCIAL (VELHA, RPS ARENA VS, ADIVINHE O Nº)
  // ============================================================

  // --- 23. JOGO DA VELHA (COM IA ORÁCULO OPCIONAL) ---
  function gameTicTacToe() {
    gameTitle.textContent = '⭕ Jogo da Velha vs ' + state.name;
    const board = Array(9).fill('');
    const lines = [[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];
    let locked = false, ended = false;

    const statusEl = document.createElement('div');
    statusEl.className = 'sei-pet-game-status';
    statusEl.textContent = 'Você é ❌ · Sua vez!';
    const gridEl = document.createElement('div');
    gridEl.className = 'sei-pet-ttt-grid';
    gameBody.innerHTML = '';
    gameBody.append(statusEl, gridEl);

    function winnerOf(b) {
      for (const [a, c, d] of lines) if (b[a] && b[a] === b[c] && b[a] === b[d]) return b[a];
      return b.includes('') ? null : 'draw';
    }

    function pickBotMove() {
      const empty = board.map((v, i) => (v ? -1 : i)).filter((i) => i >= 0);
      // Tenta vencer ou bloquear
      for (const sym of ['⭕', '❌']) {
        for (const i of empty) {
          board[i] = sym;
          const w = winnerOf(board);
          board[i] = '';
          if (w === sym && (sym === '⭕' || Math.random() < 0.85)) return i;
        }
      }
      if (!board[4] && Math.random() < 0.7) return 4;
      return empty[Math.floor(Math.random() * empty.length)];
    }

    const cells = board.map((_, i) => {
      const b = document.createElement('button');
      b.type = 'button'; b.className = 'sei-pet-ttt-cell';
      b.onclick = async () => {
        if (locked || ended || board[i]) return;
        board[i] = '❌'; b.textContent = '❌';
        playSfx('click');
        if (checkEnd()) return;

        locked = true;
        statusEl.textContent = '🤔 ' + state.name + ' está pensando...';
        let move = null;
        if (state.aiPerms && state.aiPerms.oraculo && typeof SEI.askAI === 'function' && navigator.onLine) {
          const r = await chamarIASegura(
            'Jogo da Velha (voce e O, usuario e X). Tabuleiro 0..8: ' + JSON.stringify(board) + '. Responda APENAS o indice numerico livre (0 a 8).',
            'Responda apenas um unico digito de 0 a 8.'
          );
          const idx = r ? parseInt(r.replace(/[^0-8]/g, '')[0], 10) : NaN;
          if (!isNaN(idx) && board[idx] === '') move = idx;
        }
        if (move === null) move = pickBotMove();
        setTimeout(() => {
          if (!isGameActive() || ended) return;
          if (move !== undefined && board[move] === '') {
            board[move] = '⭕'; cells[move].textContent = '⭕';
            playSfx('click');
          }
          locked = false;
          if (!checkEnd()) statusEl.textContent = 'Sua vez (❌)!';
        }, 360);
      };
      gridEl.appendChild(b);
      return b;
    });

    function checkEnd() {
      const w = winnerOf(board);
      if (!w) return false;
      ended = true;
      const win = w === '❌';
      const title = win ? '🎉 Você venceu ' + state.name + '!' : (w === 'draw' ? '🤝 Empate disputado!' : '😼 ' + state.name + ' venceu!');
      setTimeout(() => {
        if (!isGameActive()) return;
        finalizarJogo('ttt', 'Jogo da Velha', win, { hap: 16, men: 14, ene: 4, hun: 3 }, title, '', () => openGame('ttt'));
      }, 420);
      return true;
    }
  }

  // --- 24. PEDRA-PAPEL-TESOURA (ARENA VS VISUAL + CONTAGEM JO-KEN-PÔ + TRAPAÇA ANIMADA) ---
  function gameRPS() {
    gameTitle.textContent = '✊ Pedra, Papel e Tesoura (Arena VS)';
    const opts = [
      { id: 'pedra',   emoji: '✊', nome: 'Pedra',   vence: 'tesoura' },
      { id: 'papel',   emoji: '✋', nome: 'Papel',   vence: 'pedra' },
      { id: 'tesoura', emoji: '✌️', nome: 'Tesoura', vence: 'papel' }
    ];
    let pScore = 0, bScore = 0, round = 0, busy = false, jaTrapaceou = false;
    const histJog = [];
    const roundDots = ['○', '○', '○'];

    const scoreEl = document.createElement('div');
    scoreEl.className = 'sei-pet-rps-score';

    const arena = document.createElement('div');
    arena.className = 'sei-pet-rps-arena';

    const cardUser = document.createElement('div');
    cardUser.className = 'sei-pet-rps-fighter';
    const userLbl = document.createElement('div');
    userLbl.style.cssText = 'font-size:11.5px;font-weight:700;color:var(--muted);';
    userLbl.textContent = '🧑 Você';
    const userHand = document.createElement('div');
    userHand.className = 'sei-pet-rps-hand';
    userHand.textContent = '❔';
    const userPickTxt = document.createElement('div');
    userPickTxt.style.cssText = 'font-size:11px;color:var(--muted);';
    userPickTxt.textContent = 'Escolha abaixo';
    cardUser.append(userLbl, userHand, userPickTxt);

    const vsEl = document.createElement('div');
    vsEl.style.cssText = 'font-weight:900;font-size:15px;color:var(--accent);text-align:center;';
    vsEl.textContent = 'VS';

    const cardPet = document.createElement('div');
    cardPet.className = 'sei-pet-rps-fighter';
    const petLbl = document.createElement('div');
    petLbl.style.cssText = 'font-size:11.5px;font-weight:700;color:var(--muted);';
    petLbl.textContent = '👾 ' + state.name;
    const petHand = document.createElement('div');
    petHand.className = 'sei-pet-rps-hand';
    petHand.textContent = '❔';
    const petPickTxt = document.createElement('div');
    petPickTxt.style.cssText = 'font-size:11px;color:var(--muted);';
    petPickTxt.textContent = 'Aguardando...';
    cardPet.append(petLbl, petHand, petPickTxt);

    arena.append(cardUser, vsEl, cardPet);

    const statusEl = document.createElement('div');
    statusEl.className = 'sei-pet-game-status';
    statusEl.textContent = 'Melhor de 3! Escolha sua jogada:';

    const choicesDiv = document.createElement('div');
    choicesDiv.className = 'sei-pet-rps-choices';

    gameBody.innerHTML = '';
    gameBody.append(scoreEl, arena, statusEl, choicesDiv);

    function renderScore() {
      scoreEl.innerHTML =
        '<span>🧑 Você: <strong>' + pScore + '</strong></span>' +
        '<span>' + roundDots.join(' ') + '</span>' +
        '<span>👾 ' + state.name + ': <strong>' + bScore + '</strong></span>';
    }

    const choiceBtns = opts.map((op) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'sei-pet-rps-btn';
      b.innerHTML = op.emoji + '<div style="font-size:10px;font-weight:700;margin-top:2px;">' + op.nome + '</div>';
      b.onclick = () => jogarRodada(op);
      choicesDiv.appendChild(b);
      return b;
    });

    async function escolherMaoPet() {
      if (state.aiPerms && state.aiPerms.oraculo && histJog.length >= 1 && typeof SEI.askAI === 'function' && navigator.onLine) {
        const r = await chamarIASegura(
          'Pedra-Papel-Tesoura. Historico do usuario: ' + histJog.join(', ') + '. Responda APENAS: pedra, papel ou tesoura.',
          'Responda apenas uma palavra: pedra, papel ou tesoura.'
        );
        const low = String(r || '').toLowerCase();
        const found = opts.find((o) => low.includes(o.id));
        if (found) return found;
      }
      return opts[Math.floor(Math.random() * opts.length)];
    }

    async function jogarRodada(userOp) {
      if (busy) return;
      busy = true;
      choiceBtns.forEach((b) => { b.disabled = true; });
      cardUser.classList.remove('win', 'lose');
      cardPet.classList.remove('win', 'lose');
      cardUser.classList.add('shake');
      cardPet.classList.add('shake');
      userHand.textContent = '✊';
      petHand.textContent = '✊';
      userPickTxt.textContent = userOp.nome;
      petPickTxt.textContent = 'Preparando...';

      const petPromise = escolherMaoPet();

      statusEl.textContent = '✊ Jo...'; playSfx('click');
      await new Promise((r) => setTimeout(r, 240));
      if (!isGameActive()) return;
      statusEl.textContent = '✋ Ken...'; playSfx('click');
      await new Promise((r) => setTimeout(r, 240));
      if (!isGameActive()) return;
      statusEl.textContent = '✌️ PÔ!!';

      let petOp = await petPromise;
      if (!isGameActive()) return;

      cardUser.classList.remove('shake');
      cardPet.classList.remove('shake');
      histJog.push(userOp.id);

      userHand.textContent = userOp.emoji;
      userPickTxt.textContent = userOp.nome;
      petHand.textContent = petOp.emoji;
      petPickTxt.textContent = petOp.nome;

      // Trapaça animada (máx 1x por partida quando pet é Competitivo ou Rabugento e ia perder a rodada)
      const podeTrapacear = !jaTrapaceou && (temTraco('competitivo') || state.personality === 'rabugento') && userOp.vence === petOp.id && pScore < 1 && Math.random() < 0.35;
      if (podeTrapacear) {
        jaTrapaceou = true;
        statusEl.textContent = '👀 ' + state.name + ' espiou sua mão e tentou trocar na cara dura!';
        playSfx('grump');
        await new Promise((r) => setTimeout(r, 650));
        if (!isGameActive()) return;
        const counter = opts.find((o) => o.vence === userOp.id) || petOp;
        petOp = counter;
        petHand.textContent = petOp.emoji;
        petPickTxt.textContent = petOp.nome + ' (👀!)';
        cardPet.classList.add('shake');
        setTimeout(() => cardPet.classList.remove('shake'), 400);
      }

      if (userOp.id === petOp.id) {
        statusEl.textContent = '🤝 Empate! Ambos escolheram ' + userOp.nome + ' ' + userOp.emoji + '. Repete a rodada!';
        playSfx('click');
      } else if (userOp.vence === petOp.id) {
        pScore++;
        roundDots[round] = '🟢';
        round++;
        cardUser.classList.add('win');
        cardPet.classList.add('lose');
        statusEl.textContent = '✅ Ponto seu! ' + userOp.nome + ' vence ' + petOp.nome + '!';
        playSfx('coin');
      } else {
        bScore++;
        roundDots[round] = '🔴';
        round++;
        cardPet.classList.add('win');
        cardUser.classList.add('lose');
        statusEl.textContent = (podeTrapacear ? '😈 Trapaça funcionou! ' : '😼 Ponto de ' + state.name + '! ') + petOp.nome + ' vence ' + userOp.nome + '!';
        playSfx('grump');
      }
      renderScore();

      if (pScore >= 2 || bScore >= 2) {
        const win = pScore > bScore;
        setTimeout(() => {
          if (!isGameActive()) return;
          finalizarJogo('rps', 'Pedra-Papel-Tesoura', win, { hap: 16, men: 10, ene: 4, hun: 3 },
            win ? '🏆 Você venceu o duelo!' : '😼 ' + state.name + ' levou a melhor!',
            'Placar final: Você ' + pScore + ' × ' + bScore + ' ' + state.name, () => openGame('rps'));
        }, 900);
      } else {
        setTimeout(() => {
          if (!isGameActive()) return;
          busy = false;
          choiceBtns.forEach((b) => { b.disabled = false; });
        }, 600);
      }
    }

    renderScore();
  }

  // --- 25. ADIVINHE O NÚMERO (1–100 COM TERMÔMETRO QUENTE/FRIO) ---
  function gameGuessNum() {
    gameTitle.textContent = '🔮 Adivinhe o Nº (1–100)';
    const secret = 1 + Math.floor(Math.random() * 100);
    let tries = 7, minV = 1, maxV = 100;

    const statusEl = document.createElement('div');
    statusEl.className = 'sei-pet-game-status';
    statusEl.textContent = state.name + ' pensou num número entre 1 e 100. Você tem 7 tentativas!';
    const rangeEl = document.createElement('div');
    rangeEl.className = 'sei-pet-hud-row';
    rangeEl.innerHTML = '<span>Intervalo: 1 – 100</span><span>Tentativas: 7</span>';

    const inp = document.createElement('input');
    inp.type = 'number'; inp.min = '1'; inp.max = '100'; inp.placeholder = 'Digite um número (1 a 100)...';
    inp.style.cssText = 'width:100%;padding:10px;border-radius:8px;border:1px solid var(--border);background:var(--bg);color:var(--text);text-align:center;font-size:18px;font-weight:700;box-sizing:border-box;margin:8px 0;';
    const btn = document.createElement('button');
    btn.type = 'button'; btn.className = 'btn-primary'; btn.style.width = '100%'; btn.textContent = '🎯 Chutar';
    const hist = document.createElement('div');
    hist.className = 'sei-pet-hint';
    hist.style.cssText = 'margin-top:8px;text-align:center;';

    gameBody.innerHTML = '';
    gameBody.append(rangeEl, statusEl, inp, btn, hist);

    const chutes = [];
    const tentar = () => {
      const val = parseInt(inp.value, 10);
      if (isNaN(val) || val < 1 || val > 100) return;
      inp.value = '';
      tries--;
      if (val === secret) {
        finalizarJogo('guessnum', 'Adivinhe o Nº', true, { hap: 16, men: 14, ene: 4, hun: 3 },
          '🎯 Na mosca! Era ' + secret + '!', 'Sobraram ' + tries + ' tentativa(s).', () => openGame('guessnum'));
        return;
      }
      const dist = Math.abs(val - secret);
      const calor = dist <= 5 ? '🔥 Pelando!' : (dist <= 15 ? '♨️ Quente' : (dist <= 30 ? '🌤️ Morno' : '❄️ Frio'));
      if (val < secret) { minV = Math.max(minV, val + 1); chutes.push(val + '↑'); }
      else { maxV = Math.min(maxV, val - 1); chutes.push(val + '↓'); }

      playSfx('click');
      rangeEl.innerHTML = '<span>Intervalo: ' + minV + ' – ' + maxV + '</span><span>Tentativas: ' + tries + '</span>';
      hist.textContent = 'Chutes: ' + chutes.join(' · ');

      if (tries <= 0) {
        finalizarJogo('guessnum', 'Adivinhe o Nº', false, { hap: 8, men: 10, ene: 4, hun: 3 },
          '🔮 Acabaram as chances!', 'O número secreto era ' + secret + '.', () => openGame('guessnum'));
      } else {
        statusEl.textContent = (val < secret ? '⬆️ Maior que ' + val : '⬇️ Menor que ' + val) + ' · ' + calor;
        inp.focus();
      }
    };

    btn.onclick = tentar;
    inp.onkeydown = (e) => { if (e.key === 'Enter') tentar(); };
    setTimeout(() => inp.focus(), 50);
  }

  // ============================================================
  // MÓDULO 19d: MICRO-RPG ROGUELITE (HP, d20, SKILLS REAIS E CHEFE)
  // ============================================================
  const RPG_TEMAS = [
    { id: 'fantasia',  label: '🐉 Fantasia Medieval' },
    { id: 'cyberpunk', label: '🌆 Cyberpunk Neon' },
    { id: 'espacial',  label: '🚀 Órbita Espacial' },
    { id: 'noir',      label: '🕵️ Mistério Noir' },
    { id: 'posapoc',   label: '☢️ Pós-Apocalipse' },
    { id: 'mitologia', label: '⚡ Mitologia Antiga' },
    { id: 'piratas',   label: '🏴‍☠️ Mar de Piratas' },
    { id: 'oeste',     label: '🤠 Velho Oeste' },
    { id: 'nota',      label: '📝 Da Minha Nota' }
  ];

  const RPG_CLASSES = [
    { id: 'guerreiro', label: '🛡️ Guerreiro (+HP)',    hp: 100, ene: 40, skill: 'agilidade', bonus: 2 },
    { id: 'mago',      label: '🔮 Mago (+Erudição)',   hp: 75,  ene: 65, skill: 'erudicao',  bonus: 3 },
    { id: 'ladino',    label: '🗡️ Ladino (+Agilidade)',hp: 82,  ene: 55, skill: 'agilidade', bonus: 3 },
    { id: 'diplomata', label: '🎭 Diplomata (+Carisma)',hp: 85, ene: 55, skill: 'carisma',   bonus: 3 }
  ];

  const RPG_ESTILOS = [
    { id: 'epico',        label: '⚔️ Épico' },
    { id: 'sombrio',      label: '🌑 Sombrio' },
    { id: 'comico',       label: '😄 Cômico' },
    { id: 'investigativo',label: '🔎 Investigativo' }
  ];

  const RPG_ITENS = [
    { id: 'pocao',      label: '🧪 Poção (+30 HP)',       desc: 'Recupera 30 HP na hora' },
    { id: 'bomba',      label: '💨 Bomba de Fumaça',      desc: 'Foge de qualquer perigo sem dano' },
    { id: 'amuleto',    label: '🍀 Amuleto (+6 no d20)',  desc: 'Garante +6 na próxima rolagem' },
    { id: 'chave',      label: '🔑 Chave Mestra',         desc: 'Abre tesouro ou atalho seguro' },
    { id: 'pergaminho', label: '📜 Pergaminho Arcano',    desc: 'Causa 35 de dano direto ou resolve enigma' },
    { id: 'escudo',     label: '🛡️ Escudo Portátil',      desc: 'Bloqueia totalmente o próximo dano' }
  ];

  function gameRPG() {
    gameTitle.textContent = '📖 Micro-RPG Roguelite';
    renderGameSetup({
      subtitle: 'Monte sua expedição (Skills reais do AIPIM somam no d20!):',
      customPlaceholder: 'Ex: Castelo de Café, Expedição Submarina, Floresta Pixelada...',
      groups: [
        { key: 'tema',   label: '🌍 Universo / Tema',  type: 'single', default: 'fantasia', options: RPG_TEMAS },
        { key: 'classe', label: '🧙 Classe do AIPIM',  type: 'single', default: 'guerreiro', options: RPG_CLASSES.map((c) => ({ id: c.id, label: c.label })) },
        { key: 'estilo', label: '🎭 Tom da Aventura',  type: 'single', default: 'epico', options: RPG_ESTILOS },
        { key: 'itens',  label: '🎒 Kit Inicial (escolha 2)', type: 'multi', max: 2, default: ['pocao', 'amuleto'], options: RPG_ITENS.map((i) => ({ id: i.id, label: i.label })) },
        {
          key: 'andares',
          label: '🏰 Duração da Masmorra',
          type: 'single',
          default: '5',
          options: [
            { id: '5', label: '⚡ Curta (5 andares + Chefe)' },
            { id: '8', label: '🏆 Expedição (8 andares + Chefe)' }
          ]
        }
      ],
      startLabel: '⚔️ Iniciar Expedição',
      onStart: (cfg) => iniciarPartidaRPG(cfg)
    });
  }

  async function iniciarPartidaRPG(cfg) {
    const token = ++gameToken;
    const totalAndares = Number(cfg.andares) || 5;
    const cls = RPG_CLASSES.find((c) => c.id === cfg.classe) || RPG_CLASSES[0];
    const temaObj = RPG_TEMAS.find((t) => t.id === cfg.tema) || RPG_TEMAS[0];
    const nota = getCurrentNoteSafe();
    const temaFinal = cfg.customTheme
      ? cfg.customTheme
      : (cfg.tema === 'nota' && nota && nota.title ? ('o universo da nota "' + String(nota.title).slice(0, 34) + '"') : temaObj.label);

    let hp = cls.hp, maxHp = cls.hp, energy = cls.ene;
    let floor = 1, bonusNextRoll = 0, shieldOn = false;
    let bag = (cfg.itens || ['pocao', 'amuleto']).slice();
    let logMsg = 'Expedição iniciada em ' + temaFinal + '!';

    let encounters = [];
    let boss = { nome: 'Guardião Ancestral de ' + temaFinal.slice(0, 22), hp: 65 + totalAndares * 5, maxHp: 65 + totalAndares * 5, ataque: 16 };

    const usarIA = typeof SEI.askAI === 'function' && navigator.onLine;
    if (usarIA) {
      gameBody.innerHTML = '<div class="sei-pet-game-status">⚔️ Forjando masmorra em ' + temaFinal + '...</div>';
      const notaCtx = (cfg.tema === 'nota' && nota && nota.content) ? (' Baseie nomes e desafios neste trecho: ' + String(nota.content).slice(0, 500)) : '';
      const prompt = [
        'Crie uma mini-masmorra de RPG (' + (totalAndares - 1) + ' andares + 1 chefe final) no tema "' + temaFinal + '", tom "' + cfg.estilo + '".' + notaCtx,
        'Retorne APENAS JSON valido sem markdown:',
        '{"andares":[{"titulo":"...","texto":"descricao curta ate 110 chars","opcoes":[{"txt":"acao ousada","skill":"agilidade","dc":12},{"txt":"acao inteligente","skill":"logica","dc":11},{"txt":"acao diplomatica","skill":"carisma","dc":10}]}],',
        '"chefe":{"nome":"Nome do Chefe","intro":"frase curta de entrada"}}'
      ].join(' ');
      const raw = await chamarIASegura(prompt, 'Mestre de RPG criativo em portugues. Responda SOMENTE JSON valido.');
      if (token !== gameToken || !isGameActive()) return;
      const p = typeof extrairJSONSeguro === 'function' ? extrairJSONSeguro(raw) : null;
      if (p && Array.isArray(p.andares) && p.andares.length >= 2) {
        encounters = p.andares.slice(0, totalAndares - 1).map((a) => ({
          titulo: String(a.titulo || 'Sala Misteriosa').slice(0, 38),
          texto: String(a.texto || 'Um desafio bloqueia a passagem.').slice(0, 150),
          opcoes: Array.isArray(a.opcoes) && a.opcoes.length >= 2
            ? a.opcoes.slice(0, 3).map((o) => ({
                txt: String(o.txt || 'Avançar').slice(0, 52),
                skill: ['erudicao', 'logica', 'musica', 'carisma', 'agilidade'].includes(o.skill) ? o.skill : 'agilidade',
                dc: Math.max(8, Math.min(16, Number(o.dc) || 11))
              }))
            : [{ txt: '⚔️ Forçar passagem', skill: 'agilidade', dc: 12 }, { txt: '🧩 Analisar mecanismo', skill: 'logica', dc: 11 }]
        }));
        if (p.chefe && p.chefe.nome) {
          boss.nome = String(p.chefe.nome).slice(0, 36);
          boss.intro = String(p.chefe.intro || '').slice(0, 130);
        }
      }
    }

    // Fallback / preenchimento procedural offline garantido
    const modelosOffline = [
      {
        titulo: '🚪 Portal Selado',
        texto: 'Runas brilhantes guardam a porta do próximo setor. Uma armadilha de energia pulsa no chão.',
        opcoes: [
          { txt: '🧩 Decifrar o padrão das runas', skill: 'logica', dc: 11 },
          { txt: '⚡ Saltar sobre o sensor rápido', skill: 'agilidade', dc: 12 },
          { txt: '📚 Consultar símbolos antigos', skill: 'erudicao', dc: 10 }
        ]
      },
      {
        titulo: '👹 Sentinela Patrulhando',
        texto: 'Um guardião mecânico bloqueia o corredor estreito vigiando um baú dourado.',
        opcoes: [
          { txt: '⚔️ Investida surpresa', skill: 'agilidade', dc: 12 },
          { txt: '💬 Blefar e convencer que é aliado', skill: 'carisma', dc: 11 },
          { txt: '🎵 Distrair com um ritmo sincronizado', skill: 'musica', dc: 11 }
        ]
      },
      {
        titulo: '🛒 Mercador Misterioso',
        texto: 'Um viajante oferece uma troca arriscada por um tônico revigorante e informações do chefe.',
        opcoes: [
          { txt: '💬 Negociar desconto de mestre', skill: 'carisma', dc: 10 },
          { txt: '🔎 Checar se o frasco é autêntico', skill: 'erudicao', dc: 11 },
          { txt: '⚡ Seguir sem parar (economiza energia)', skill: 'agilidade', dc: 9 }
        ]
      },
      {
        titulo: '⚠️ Ponte Instável',
        texto: 'A ponte sobre o abismo balança forte enquanto cristais caem do teto.',
        opcoes: [
          { txt: '⚡ Correr desviando dos cristais', skill: 'agilidade', dc: 12 },
          { txt: '🧩 Calcular o ritmo seguro da queda', skill: 'logica', dc: 11 },
          { txt: '🛡️ Avançar firme segurando as cordas', skill: 'carisma', dc: 11 }
        ]
      },
      {
        titulo: '🏺 Câmara do Enigma',
        texto: 'Três estátuas apontam para alavancas diferentes; a escolha certa cura ferimentos.',
        opcoes: [
          { txt: '📚 Ler a inscrição oculta na base', skill: 'erudicao', dc: 10 },
          { txt: '🧩 Deduzir por eliminação lógica', skill: 'logica', dc: 11 },
          { txt: '🎲 Puxar a alavanca central na coragem', skill: 'agilidade', dc: 13 }
        ]
      }
    ];
    while (encounters.length < totalAndares - 1) {
      const m = modelosOffline[encounters.length % modelosOffline.length];
      encounters.push({ titulo: m.titulo, texto: m.texto, opcoes: m.opcoes });
    }

    function skillMod(skillId) {
      const lv = typeof getSkillInfo === 'function' ? getSkillInfo(skillId).level : 1;
      const clsBon = cls.skill === skillId ? cls.bonus : 0;
      return Math.floor(lv / 2) + clsBon;
    }

    function usarItem(itemId, isBoss) {
      const idx = bag.indexOf(itemId);
      if (idx < 0) return;
      bag.splice(idx, 1);
      if (itemId === 'pocao') {
        hp = Math.min(maxHp, hp + 30);
        playSfx('heal');
        logMsg = '🧪 Poção usada! Recuperou +30 HP.';
      } else if (itemId === 'amuleto') {
        bonusNextRoll += 6;
        playSfx('idea');
        logMsg = '🍀 Amuleto ativado! +6 na próxima rolagem d20.';
      } else if (itemId === 'escudo') {
        shieldOn = true;
        playSfx('click');
        logMsg = '🛡️ Escudo ativado! Próximo dano será bloqueado.';
      } else if (itemId === 'pergaminho') {
        playSfx('win');
        if (isBoss) {
          boss.hp = Math.max(0, boss.hp - 35);
          logMsg = '📜 Pergaminho Arcano causou 35 de dano direto no Chefe!';
          if (boss.hp <= 0) return concluirRPG(true);
        } else {
          floor++;
          hp = Math.min(maxHp, hp + 8);
          logMsg = '📜 Pergaminho resolveu a sala instantaneamente (+8 HP)!';
        }
      } else if (itemId === 'bomba' || itemId === 'chave') {
        playSfx('pet');
        if (isBoss) {
          boss.hp = Math.max(0, boss.hp - 20);
          shieldOn = true;
          logMsg = (itemId === 'bomba' ? '💨 Bomba cegou o Chefe (-20 HP + bloqueio)!' : '🔑 Chave abriu ponto fraco (-20 HP + bloqueio)!');
          if (boss.hp <= 0) return concluirRPG(true);
        } else {
          floor++;
          if (itemId === 'chave') { hp = Math.min(maxHp, hp + 15); logMsg = '🔑 Chave Mestra abriu atalho com suprimentos (+15 HP)!'; }
          else logMsg = '💨 Bomba de Fumaça! Passou pela sala sem nenhum arranhão.';
        }
      }
      renderFloor();
    }

    function concluirRPG(won) {
      finalizarJogo('rpg', 'Micro-RPG Roguelite', won, { hap: 26, men: 26, ene: 9, hun: 6 },
        won ? '🏆 Chefe derrotado! Expedição lendária!' : '💀 Você tombou na masmorra!',
        'Tema: ' + temaFinal + '\nAndar alcançado: ' + Math.min(floor, totalAndares) + '/' + totalAndares + ' · HP final: ' + Math.max(0, hp) + '/' + maxHp,
        () => openGame('rpg'));
    }

    function renderHUD(isBoss) {
      const hud = document.createElement('div');
      hud.className = 'sei-pet-hud-row';
      hud.innerHTML =
        '<span>❤️ ' + hp + '/' + maxHp + '</span>' +
        '<span>⚡ ' + energy + '</span>' +
        '<span>🏰 ' + (isBoss ? 'CHEFE!' : ('Andar ' + floor + '/' + totalAndares)) + '</span>' +
        (shieldOn ? '<span>🛡️ ON</span>' : '') +
        (bonusNextRoll ? '<span>🍀 +' + bonusNextRoll + '</span>' : '');
      return hud;
    }

    function renderBagBar(isBoss) {
      if (!bag.length) return null;
      const row = document.createElement('div');
      row.style.cssText = 'display:flex;gap:5px;flex-wrap:wrap;margin-top:8px;';
      bag.forEach((iid) => {
        const it = RPG_ITENS.find((x) => x.id === iid);
        if (!it) return;
        const b = document.createElement('button');
        b.type = 'button';
        b.className = 'sei-pet-shop-btn';
        b.textContent = it.label;
        b.title = it.desc;
        b.onclick = () => usarItem(iid, isBoss);
        row.appendChild(b);
      });
      return row;
    }

    function renderFloor() {
      if (hp <= 0) return concluirRPG(false);
      const isBoss = floor >= totalAndares;
      gameBody.innerHTML = '';
      gameBody.appendChild(renderHUD(isBoss));

      const logBox = document.createElement('div');
      logBox.className = 'sei-pet-hint';
      logBox.style.cssText = 'margin-bottom:6px;text-align:center;';
      logBox.textContent = logMsg;
      gameBody.appendChild(logBox);

      if (!isBoss) {
        const enc = encounters[floor - 1];
        const qEl = document.createElement('div');
        qEl.className = 'sei-pet-quiz-question';
        qEl.textContent = enc.titulo + '\n\n' + enc.texto;
        const opts = document.createElement('div');
        opts.className = 'sei-pet-quiz-options';

        enc.opcoes.forEach((op) => {
          const mod = skillMod(op.skill);
          const sk = SKILLS_META.find((s) => s.id === op.skill) || SKILLS_META[0];
          const b = document.createElement('button');
          b.type = 'button';
          b.className = 'sei-pet-quiz-option';
          b.textContent = op.txt + '  [🎲 d20 +' + mod + ' ' + sk.icon + ' · CD ' + op.dc + ']';
          b.onclick = () => {
            const d20 = 1 + Math.floor(Math.random() * 20);
            const total = d20 + mod + bonusNextRoll;
            const bonusUsado = bonusNextRoll;
            bonusNextRoll = 0;
            if (total >= op.dc) {
              playSfx('coin');
              const heal = d20 >= 18 ? 14 : 6;
              hp = Math.min(maxHp, hp + heal);
              energy = Math.min(80, energy + 5);
              logMsg = '🎲 Rolou ' + d20 + ' (+' + (mod + bonusUsado) + ') = ' + total + ' ≥ ' + op.dc + '! Sucesso! (+' + heal + ' HP)';
            } else {
              let dmg = 14 + Math.floor(Math.random() * 8);
              if (shieldOn) { dmg = 0; shieldOn = false; playSfx('click'); logMsg = '🛡️ Escudo bloqueou o golpe após rolagem ' + total + '!'; }
              else { hp = Math.max(0, hp - dmg); playSfx('grump'); logMsg = '🎲 Rolou ' + d20 + ' (+' + (mod + bonusUsado) + ') = ' + total + ' < ' + op.dc + '! Sofreu -' + dmg + ' HP!'; }
            }
            floor++;
            renderFloor();
          };
          opts.appendChild(b);
        });
        gameBody.append(qEl, opts);
      } else {
        // BATALHA FINAL CONTRA O CHEFE
        const bossCard = document.createElement('div');
        bossCard.className = 'sei-pet-quiz-question';
        bossCard.textContent = '👑 CHEFE: ' + boss.nome + '\n' + (boss.intro || 'O guardião final surge bloqueando a saída!');
        const bossBarWrap = document.createElement('div');
        bossBarWrap.className = 'sei-pet-bar-wrap';
        bossBarWrap.innerHTML =
          '<div class="sei-pet-bar-label"><span>💀 HP do Chefe</span><span>' + boss.hp + '/' + boss.maxHp + '</span></div>' +
          '<div class="sei-pet-bar"><div class="sei-pet-bar-fill" style="width:' + Math.round((boss.hp / boss.maxHp) * 100) + '%;background:#ef4444;"></div></div>';

        const opts = document.createElement('div');
        opts.className = 'sei-pet-quiz-options';

        const addBossAct = (txt, fn) => {
          const b = document.createElement('button');
          b.type = 'button'; b.className = 'sei-pet-quiz-option'; b.textContent = txt;
          b.onclick = fn;
          opts.appendChild(b);
        };

        addBossAct('⚔️ Ataque Tático [🎲 d20 +' + skillMod(cls.skill) + ']', () => {
          const d20 = 1 + Math.floor(Math.random() * 20);
          const tot = d20 + skillMod(cls.skill) + bonusNextRoll;
          bonusNextRoll = 0;
          const dano = tot >= 11 ? (18 + Math.floor(tot / 2)) : 8;
          boss.hp = Math.max(0, boss.hp - dano);
          if (boss.hp <= 0) return concluirRPG(true);
          contraAtaqueChefe('⚔️ Causou ' + dano + ' de dano (d20=' + d20 + ')!');
        });

        addBossAct('🔥 Golpe Especial (-15 ⚡ · dano alto)', () => {
          if (energy < 15) { SEI.notify('⚡ Energia insuficiente! Use Defender para recarregar.'); return; }
          energy -= 15;
          const dano = 28 + skillMod('erudicao') * 2 + bonusNextRoll;
          bonusNextRoll = 0;
          boss.hp = Math.max(0, boss.hp - dano);
          playSfx('win');
          if (boss.hp <= 0) return concluirRPG(true);
          contraAtaqueChefe('🔥 Golpe Especial causou ' + dano + ' de dano!');
        });

        addBossAct('🛡️ Defender & Respirar (+18 ⚡ · metade do dano)', () => {
          energy = Math.min(80, energy + 18);
          hp = Math.min(maxHp, hp + 8);
          contraAtaqueChefe('🛡️ Postura defensiva (+18 ⚡, +8 HP)!', 0.5);
        });

        gameBody.append(bossCard, bossBarWrap, opts);
      }

      const bagBar = renderBagBar(isBoss);
      if (bagBar) gameBody.appendChild(bagBar);
    }

    function contraAtaqueChefe(prefixo, multDano) {
      let dmg = Math.round((boss.ataque - 2 + Math.floor(Math.random() * 6)) * (multDano || 1));
      if (shieldOn) {
        dmg = 0; shieldOn = false; playSfx('click');
        logMsg = prefixo + ' 🛡️ Escudo anulou o contra-ataque!';
      } else {
        hp = Math.max(0, hp - dmg);
        playSfx('grump');
        logMsg = prefixo + ' 💥 Chefe revidou (-' + dmg + ' HP)!';
      }
      renderFloor();
    }

    renderFloor();
  }

  // ============================================================
  // MÓDULO 19e: DETETIVE DE BOLSO (INTERROGATÓRIO, LÓGICA E SINÔNIMOS)
  // ============================================================
  const DET_LOCAIS = [
    { id: 'mansao',    label: '🏰 Mansão Antiga' },
    { id: 'hotel',     label: '❄️ Hotel na Neve' },
    { id: 'navio',     label: '🚢 Navio Cruzeiro' },
    { id: 'trem',      label: '🚂 Trem Expresso' },
    { id: 'museu',     label: '🖼️ Museu de Arte' },
    { id: 'teatro',    label: '🎭 Teatro Clássico' },
    { id: 'biblioteca',label: '📚 Biblioteca' },
    { id: 'padaria',   label: '🥐 Padaria de Bairro' },
    { id: 'estacao',   label: '🛰️ Estação Espacial' },
    { id: 'nota',      label: '📝 Da Minha Nota' }
  ];

  const DET_ESTILOS_PISTA = [
    { id: 'misto',      label: '🎲 Misto (Surpresa)' },
    { id: 'logica',     label: '🧩 Contradição Lógica' },
    { id: 'sinonimos',  label: '🔤 Jogo de Palavras / Sinônimos' },
    { id: 'geral',      label: '🌍 Conhecimento Geral' }
  ];

  const DET_FERRAMENTAS = [
    { id: 'pressionar', label: '🗣️ Pressionar Suspeito', desc: 'Força uma 2ª fala de um suspeito' },
    { id: 'lupa',       label: '🔍 Lupa (Elimina 1)',    desc: 'Descarta 1 inocente garantido' },
    { id: 'perito',     label: '📋 Nota do Perito',      desc: 'Destaca o ponto-chave da contradição' },
    { id: 'alibi',      label: '⏱️ Checar Álibi',        desc: 'Confirma o álibi de 1 inocente' }
  ];

  // Banco curado de casos offline (culpado = índice do suspeito no array)
  const DET_CASOS_OFFLINE = [
    {
      local: 'hotel', tipo: 'logica',
      titulo: '❄️ O Anel no Apagão do Chalé',
      cena: 'Um anel valioso sumiu do chalé às 21h durante uma queda total de energia em todo o hotel. Não havia nenhuma luz acesa no pátio.',
      dicaPerito: 'Pense no que o olho humano consegue ou não distinguir na escuridão total.',
      suspeitos: [
        { nome: 'Clara (Recepcionista)', fala: 'Fiquei no balcão conferindo as reservas usando a lanterna do celular.', extra: 'O registro da recepção mostra que ela atendeu uma ligação às 21h02.' },
        { nome: 'Diego (Hóspede)',       fala: 'Olhei pela janela para o pátio sem luz e vi um vulto de casaco roxo correndo.', extra: 'Ele hesita ao explicar como soube a cor exata do casaco no breu absoluto.' },
        { nome: 'Bruno (Chef)',          fala: 'Estava na cozinha verificando se o freezer continuava fechado para não perder gelo.', extra: 'O ajudante da cozinha confirmou que Bruno não saiu de lá.' },
        { nome: 'Alice (Camareira)',     fala: 'Ouvi passos apressados descendo a escada perto do segundo andar.', extra: 'Ela estava com o carrinho de toalhas trancado no corredor.' }
      ],
      culpado: 1,
      explicacao: 'No escuro total sem luz, ninguém consegue distinguir a cor roxa de um casaco — Diego inventou o vulto!'
    },
    {
      local: 'trem', tipo: 'geral',
      titulo: '🚂 A Maleta no Trem das 15h',
      cena: 'Uma maleta desapareceu do vagão-restaurante durante a viagem da tarde, sob sol forte, entre duas cidades.',
      dicaPerito: 'Observe o horário da viagem e o que cada suspeito afirma estar observando.',
      suspeitos: [
        { nome: 'Mateus (Maquinista)', fala: 'Não saí da cabine porque estava controlando a velocidade no trecho de serra.', extra: 'O painel de bordo registra ajustes manuais contínuos.' },
        { nome: 'Paula (Vendedora)',   fala: 'Fiquei sentada lendo meu romance aproveitando a claridade da janela.', extra: 'Dois passageiros viram Paula no assento 14.' },
        { nome: 'Lucas (Viajante)',    fala: 'Eu estava no último vagão fotografando a constelação do Cruzeiro do Sul no céu.', extra: 'Ele não consegue mostrar nenhuma foto estrelada no celular.' },
        { nome: 'Sofia (Fiscal)',      fala: 'Estava carimbando bilhetes no vagão 2 quando avisaram do sumiço.', extra: 'Os bilhetes têm marcação de horário compatível.' }
      ],
      culpado: 2,
      explicacao: 'Não é possível ver nem fotografar o Cruzeiro do Sul às 15h sob sol forte!'
    },
    {
      local: 'padaria', tipo: 'sinonimos',
      titulo: '🥐 A Senha Secreta da Padaria',
      cena: 'O cofre da padaria foi aberto. A única pista da senha era um papel escondido no escritório com a palavra "TACITURNO", que o dono nunca revelou a ninguém.',
      dicaPerito: 'Procure quem deixou escapar um sinônimo da palavra secreta sem que ninguém a tivesse dito.',
      suspeitos: [
        { nome: 'Tiago (Cliente)',    fala: 'Eu só entrei, peguei seis pães franceses e paguei no balcão.', extra: 'O cupom fiscal do pão está no bolso dele.' },
        { nome: 'Renan (Entregador)', fala: 'Nem sei mexer em cofre! Se a senha tinha a ver com alguém silencioso, eu não tentei.', extra: 'Ele fica vermelho quando perguntam quem falou em "silencioso".' },
        { nome: 'Marta (Confeiteira)',fala: 'Passei a manhã inteira decorando o bolo de aniversário nos fundos.', extra: 'As mãos dela ainda estão cheias de glacê.' }
      ],
      culpado: 1,
      explicacao: '"Silencioso" é sinônimo de "taciturno". Renan só saberia disso se tivesse lido o papel escondido!'
    },
    {
      local: 'museu', tipo: 'geral',
      titulo: '🖼️ A Troca da Tela no Museu',
      cena: 'O quadro original da Independência do Brasil foi trocado por uma cópia falsa na ala histórica às 15h.',
      dicaPerito: 'Confira se a descrição do quadro bate com o fato histórico retratado.',
      suspeitos: [
        { nome: 'Vítor (Curador)',     fala: 'Eu estava no subsolo catalogando uma caixa de moedas antigas.', extra: 'A planilha no computador dele foi salva às 14h58.' },
        { nome: 'Helena (Visitante)',  fala: 'Passei quase meia hora admirando a escultura de mármore no saguão principal.', extra: 'O segurança da entrada confirmou tê-la visto ali.' },
        { nome: 'Caio (Restaurador)',  fala: 'Passei lá às 15h e o quadro estava intacto — lembro até das caravelas de 1500 pintadas nele.', extra: 'Ele evita olhar para a placa de 1822 na parede.' },
        { nome: 'Beatriz (Guia)',      fala: 'Estava levando uma turma de escola até o auditório do museu.', extra: 'A professora da turma confirmou o horário.' }
      ],
      culpado: 2,
      explicacao: 'A Independência do Brasil foi em 1822, não as caravelas do descobrimento em 1500 — Caio inventou o álibi!'
    },
    {
      local: 'navio', tipo: 'logica',
      titulo: '🚢 O Colar da Cabine 402',
      cena: 'Um colar sumiu da cabine 402. A janela redonda estava trancada por dentro e ninguém quebrou o vidro.',
      dicaPerito: 'Analise se a rota de fuga descrita por um dos suspeitos é fisicamente possível.',
      suspeitos: [
        { nome: 'Marcos (Marinheiro)', fala: 'Fiquei a manhã toda lavando o convés superior sob vista dos passageiros.', extra: 'O chão do convés realmente estava recém-lavado.' },
        { nome: 'Diana (Camareira)',   fala: 'Entrei às 10h para deixar toalhas limpas e saí antes da dona voltar.', extra: 'O registro da chave mestra confirma entrada de 2 minutos às 10h.' },
        { nome: 'Otávio (Músico)',     fala: 'Eu vi o ladrão pular pela janela da 402 e trancar o ferrolho interno pelo lado de fora!', extra: 'Ele gagueja quando o detetive pergunta como atravessar o vidro fechado.' }
      ],
      culpado: 2,
      explicacao: 'É impossível trancar um ferrolho interno estando do lado de fora com o vidro inteiro — Otávio mentiu!'
    },
    {
      local: 'teatro', tipo: 'sinonimos',
      titulo: '🎭 O Roteiro Sumido no Camarim',
      cena: 'O roteiro original sumiu do camarim. Na parte interna da porta, o culpado rabiscou apenas uma palavra: "ALTRUÍSTA". O diretor manteve o rabisco em segredo.',
      dicaPerito: 'Fique atento a quem traduziu a palavra secreta sem nunca ter ouvido falar dela.',
      suspeitos: [
        { nome: 'Léo (Técnico)',     fala: 'Estava testando os microfones sem fio na beira do palco.', extra: 'O operador de mesa ouviu os testes de voz de Léo.' },
        { nome: 'Nina (Figurinista)',fala: 'Fiquei ajustando o figurino da atriz principal, que estava muito generosa hoje.', extra: 'Ela corrigiu para "generosa" depois de quase dizer "altruísta".' },
        { nome: 'Pedro (Ator)',      fala: 'Fui ensaiar minha fala do ato final no palco vazio até o fim.', extra: 'O iluminador viu Pedro ensaiando das 14h às 15h.' }
      ],
      culpado: 1,
      explicacao: '"Generosa" é sinônimo de "altruísta". Nina só conheceria a palavra rabiscada se tivesse visto a porta do camarim!'
    },
    {
      local: 'mansao', tipo: 'logica',
      titulo: '🏰 A Taça da Sala de Jantar',
      cena: 'Uma taça de cristal centenária caiu da estante durante o jantar. Todos dizem que estava longe do alcance.',
      dicaPerito: 'Pense em quem se aproxima da estante por um motivo plausível.',
      suspeitos: [
        { nome: 'Sr. Vasconcelos', fala: 'Estava à mesa servindo o vinho aos convidados a noite toda.', extra: 'Dois convidados confirmam que ele nunca se levantou.' },
        { nome: 'Berta (Governanta)', fala: 'Fui polir a prataria na cozinha, longe da sala de jantar.', extra: 'O ajudante de cozinha a viu o tempo todo.' },
        { nome: 'Nando (Sobrinho)', fala: 'Estava tirando uma foto do quadro da família na parede ao lado da estante.', extra: 'A foto no celular dele tem metadados de 20h47 — o horário da queda.' }
      ],
      culpado: 2,
      explicacao: 'Para fotografar o quadro ao lado da estante, Nando precisou se aproximar exatamente dela no horário da queda!'
    },
    {
      local: 'biblioteca', tipo: 'sinonimos',
      titulo: '📚 O Código Roubado da Biblioteca',
      cena: 'Um manuscrito raro sumiu da sala rara. O culpado deixou um bilhete zombando: "quem lê devagar nunca me alcança".',
      dicaPerito: 'Quem repetiu a ideia do bilhete com outras palavras não deveria saber o que ele dizia.',
      suspeitos: [
        { nome: 'Jonas (Estagiário)', fala: 'Organizei a sala de leitura e devolvi os livros às prateleiras.', extra: 'O controle de entrada mostra que ele ficou até as 18h.' },
        { nome: 'Iris (Pesquisadora)', fala: 'Passei o dia com um livro enorme, um volume muito moroso de terminar.', extra: '"Moroso" é o sinônimo exato de "devagar" usado no bilhete — que ninguém leu.' },
        { nome: 'Sr. Polanco (Bibliotecário)', fala: 'Fiquei no balcão principal atendendo empréstimos.', extra: 'As câmeras confirmam que ele nunca saiu do balcão.' }
      ],
      culpado: 1,
      explicacao: 'Iris usou "moroso", sinônimo exato de "devagar" do bilhete secreto — ela o leu e o deixou escapar!'
    },
    {
      local: 'estacao', tipo: 'geral',
      titulo: '🛰️ O Chip Desaparecido da Estação',
      cena: 'Um chip de dados crítico sumiu do laboratório durante a "noite estelar", quando a estação cruza o lado escuro da órbita por 6 horas.',
      dicaPerito: 'Pense no que acontece com as luzes e a visão durante o lado escuro da órbita.',
      suspeitos: [
        { nome: 'Dra. Sofia', fala: 'Dormi na cápsula B durante toda a noite escura.', extra: 'O registro da cápsula confirma sono monitorado.' },
        { nome: 'Tec. Iuri', fala: 'Fiz a caminhada externa programada para consertar o painel solar.', extra: 'Impossível: durante o lado escuro as caminhadas externas são proibidas sem sol para recarregar.' },
        { nome: 'Eng. Marta', fala: 'Fiquei na sala de controle monitorando os sistemas.', extra: 'Os logs de terminal batem com o relato dela.' }
      ],
      culpado: 1,
      explicacao: 'Caminhadas espaciais não ocorrem no lado escuro da órbita — Iuri usou a noite como álibi falso!'
    }
  ];

  function gameDetetive() {
    gameTitle.textContent = '🕵️ Detetive de Bolso';
    renderGameSetup({
      subtitle: 'Interrogue os suspeitos, use ferramentas e acuse o culpado:',
      allowCustomTheme: true,
      customPlaceholder: 'Ex: Escritório de Advocacia, Feira Noturna, Submarino...',
      groups: [
        { key: 'local', label: '📍 Local do Crime', type: 'single', default: 'hotel', options: DET_LOCAIS },
        { key: 'estilo', label: '🧠 Tipo de Pista', type: 'single', default: 'misto', options: DET_ESTILOS_PISTA },
        { key: 'ferramentas', label: '🧰 Ferramentas (escolha 2)', type: 'multi', max: 2, default: ['pressionar', 'perito'], options: DET_FERRAMENTAS.map((f) => ({ id: f.id, label: f.label })) }
      ],
      startLabel: '🔎 Abrir o Caso',
      onStart: (cfg) => iniciarPartidaDetetive(cfg)
    });
  }

  async function iniciarPartidaDetetive(cfg) {
    const token = ++gameToken;
    const nota = getCurrentNoteSafe();
    const ferramentas = (cfg.ferramentas || ['pressionar', 'perito']).slice();

    gameBody.innerHTML = '<div class="sei-pet-game-status">🕵️ Montando o caso em ' + (cfg.customTheme || cfg.local) + '...</div>';

    let caso = null;

    // Tenta gerar caso via IA (online)
    const usarIA = typeof SEI.askAI === 'function' && navigator.onLine;
    if (usarIA) {
      const notaCtx = (cfg.local === 'nota' && nota && nota.content)
        ? (' Inspire-se na nota: ' + String(nota.content).slice(0, 600) + '.')
        : '';
      const prompt =
        'Mistério de detetive. Local: ' + (cfg.customTheme || cfg.local) + '. Tipo de pista: ' + cfg.estilo + '.' + notaCtx +
        ' Crie 1 caso curto resolvível por lógica. Retorne APENAS JSON valido: ' +
        '{"titulo":"...","cena":"2 frases","dicaPerito":"dica sutil","suspeitos":[{"nome":"...","fala":"...","extra":"detalhe real"}],"culpado":0,"explicacao":"por que o culpado mentiu"}';
      const raw = await chamarIASegura(prompt, 'Autor de mistérios em portugues. Responda SOMENTE JSON valido.');
      const p = extrairJSONSeguro(raw);
      if (p && p.titulo && Array.isArray(p.suspeitos) && p.suspeitos.length >= 3) {
        caso = {
          titulo: String(p.titulo).slice(0, 46),
          cena: String(p.cena || 'Um mistério aconteceu.').slice(0, 240),
          dicaPerito: String(p.dicaPerito || 'Observe as contradições.').slice(0, 160),
          suspeitos: p.suspeitos.slice(0, 4).map((s) => ({
            nome: String((s && s.nome) || 'Suspeito').slice(0, 30),
            fala: String((s && s.fala) || 'Não sei de nada.').slice(0, 180),
            extra: String((s && s.extra) || '').slice(0, 180)
          })),
          culpado: Math.max(0, Math.min(p.suspeitos.length - 1, Number(p.culpado) || 0)),
          explicacao: String(p.explicacao || '').slice(0, 240)
        };
      }
    }

    // Fallback offline: banco curado
    if (!caso) {
      let candidatos = DET_CASOS_OFFLINE;
      if (cfg.local !== 'nota' && cfg.estilo !== 'misto') {
        const filtros = candidatos.filter((c) => c.local === cfg.local || c.tipo === cfg.estilo);
        if (filtros.length) candidatos = filtros;
      }
      caso = JSON.parse(JSON.stringify(candidatos[Math.floor(Math.random() * candidatos.length)]));
    }

    if (token !== gameToken || !isGameActive()) return;

    // Estado da partida
    let idx = null;
    let idx = null;
    let confiancas = caso.suspeitos.map(() => 0);   // -2 a +2
    let falados = caso.suspeitos.map(() => false);  // já interrogou
    let extrasRevelados = caso.suspeitos.map(() => false);
    let acusacoes = 0;

    function renderHUD() {
      const hud = document.createElement('div');
      hud.className = 'sei-pet-hud-row';
      hud.innerHTML =
        '<span>🧰 ' + ferramentas.length + '</span>' +
        '<span>🎯 Acusações: ' + acusacoes + '/2</span>';
      return hud;
    }

    function usarFerramenta(fid) {
      const f = DET_FERRAMENTAS.find((x) => x.id === fid);
      if (!f) return;
      if (fid === 'pressionar') {
        // Força a 2ª fala (extra) de um suspeito ainda não pressionado
        const alvo = caso.suspeitos.findIndex((_, i) => !extrasRevelados[i]);
        if (alvo < 0) { SEI.notify('🗣️ Todos já foram pressionados!'); return; }
        extrasRevelados[alvo] = true;
        confiancas[alvo] += (alvo === caso.culpado ? 2 : -1);
        logDetetive = '🗣️ ' + caso.suspeitos[alvo].nome + ' revelou: "' + (caso.suspeitos[alvo].extra || '...') + '"';
        playSfx('idea');
      } else if (fid === 'lupa') {
        // Descarta 1 inocente garantido
        const inocentes = caso.suspeitos.map((_, i) => i).filter((i) => i !== caso.culpado && !extrasRevelados[i]);
        if (!inocentes.length) { SEI.notify('🔍 Nada mais a eliminar!'); return; }
        const out = inocentes[Math.floor(Math.random() * inocentes.length)];
        extrasRevelados[out] = true;
        confiancas[out] = -2;
        logDetetive = '🔍 Lupa confirmou: ' + caso.suspeitos[out].nome + ' está limpo. (Detalhe: ' + (caso.suspeitos[out].extra || 'álibi sólido') + ')';
        playSfx('click');
      } else if (fid === 'perito') {
        logDetetive = '📋 Nota do Perito: ' + caso.dicaPerito;
        playSfx('idea');
      } else if (fid === 'alibi') {
        const inocentes = caso.suspeitos.map((_, i) => i).filter((i) => i !== caso.culpado && !extrasRevelados[i]);
        if (!inocentes.length) { SEI.notify('⏱️ Nenhum álibi novo para checar!'); return; }
        const out = inocentes[Math.floor(Math.random() * inocentes.length)];
        extrasRevelados[out] = true;
        confiancas[out] = -1;
        logDetetive = '⏱️ Álibi de ' + caso.suspeitos[out].nome + ' confirmado: ' + (caso.suspeitos[out].extra || 'verificado');
        playSfx('click');
      }
      ferramentas.splice(ferramentas.indexOf(fid), 1);
      renderSuspeitos();
    }

    let logDetetive = 'Leia as falas, use ferramentas e acuse quem estiver mentindo!';

    function acusar(i) {
      acusacoes++;
      if (i === caso.culpado) {
        playSfx('win');
        finalizarJogo('detetive', 'Detetive de Bolso', true, { hap: 24, men: 30, ene: 8, hun: 6 },
          '🏆 Caso resolvido: ' + caso.suspeitos[i].nome + '!',
          caso.explicacao + '\nAcusações usadas: ' + acusacoes, () => openGame('detetive'));
      } else if (acusacoes >= 2) {
        playSfx('grump');
        finalizarJogo('detetive', 'Detetive de Bolso', false, { hap: 8, men: 14, ene: 8, hun: 5 },
          '💀 Caso arquivado... o culpado escapou!',
          'Era ' + caso.suspeitos[caso.culpado].nome + '. ' + caso.explicacao, () => openGame('detetive'));
      } else {
        confiancas[i] = -1;
        extrasRevelados[i] = true;
        logDetetive = '❌ ' + caso.suspeitos[i].nome + ' tem álibi sólido! Você tem mais 1 acusação.';
        playSfx('grump');
        renderSuspeitos();
      }
    }

    function renderSuspeitos() {
      if (token !== gameToken || !isGameActive()) return;
      gameBody.innerHTML = '';
      gameBody.appendChild(renderHUD());

      const logBox = document.createElement('div');
      logBox.className = 'sei-pet-hint';
      logBox.style.cssText = 'margin-bottom:6px;padding:6px 8px;border-radius:8px;background:var(--bg);border:1px solid var(--border);';
      logBox.textContent = logDetetive;
      gameBody.appendChild(logBox);

      const card = document.createElement('div');
      card.className = 'sei-pet-quiz-question';
      card.textContent = '📌 ' + caso.titulo + '\n\n' + caso.cena;
      gameBody.appendChild(card);

      const opts = document.createElement('div');
      opts.className = 'sei-pet-quiz-options';
      caso.suspeitos.forEach((s, i) => {
        const b = document.createElement('button');
        b.type = 'button';
        b.className = 'sei-pet-quiz-option';
        let label = s.nome + '\n"' + s.fala + '"';
        if (extrasRevelados[i]) label += '\n📎 ' + (s.extra || '—');
        if (confiancas[i] <= -2) label += '\n✅ Eliminado';
        else if (confiancas[i] >= 2) label += '\n⚠️ Muito suspeito!';
        b.textContent = label;
        b.onclick = () => {
          if (!falados[i]) {
            falados[i] = true;
            logDetetive = '💬 ' + s.nome + ': "' + s.fala + '" — Acuse de novo para incriminar, ou use ferramentas.';
            playSfx('click');
            renderSuspeitos();
          } else {
            acusar(i);
          }
        };
        opts.appendChild(b);
      });
      gameBody.appendChild(opts);

      if (ferramentas.length) {
        const row = document.createElement('div');
        row.style.cssText = 'display:flex;gap:6px;flex-wrap:wrap;margin-top:8px;';
        ferramentas.forEach((fid) => {
          const f = DET_FERRAMENTAS.find((x) => x.id === fid);
          const b = document.createElement('button');
          b.type = 'button';
          b.className = 'sei-pet-shop-btn';
          b.textContent = f.label;
          b.title = f.desc;
          b.onclick = () => usarFerramenta(fid);
          row.appendChild(b);
        });
        gameBody.appendChild(row);
      }
    }

    renderSuspeitos();
  }

  // ============================================================
  // MÓDULO 19f: TRIBUNAL DO AIPIM (JULGAMENTO EM 3 RODADAS + SETUP)
  // ============================================================
  const TRIBUNAL_TEMAS = [
    { id: 'comedia',     label: '😂 Absurdo/Comédia' },
    { id: 'etico',       label: '⚖️ Dilema Ético' },
    { id: 'scifi',       label: '🤖 Ficção Científica' },
    { id: 'digital',     label: '💻 Direito Digital' },
    { id: 'vizinhanca',  label: '🏘️ Vizinhança' },
    { id: 'historico',   label: '📜 Histórico' },
    { id: 'nota',        label: '📝 Da Minha Nota' }
  ];

  const TRIBUNAL_JUIZES = [
    { id: 'rigoroso',   label: '👨‍⚖️ Rigoroso' },
    { id: 'excentrico', label: '🎩 Excêntrico' },
    { id: 'filosofico', label: '🦉 Filosófico' },
    { id: 'impaciente', label: '⏱️ Impaciente' }
  ];

  const TRIBUNAL_TRUNFOS = [
    { id: 'testemunha', label: '🗣️ Testemunha Surpresa (+14%)' },
    { id: 'prova',      label: '📄 Prova Documental (+14%)' },
    { id: 'objecao',    label: '✋ Objeção Técnica (+12%)' },
    { id: 'reviravolta',label: '🎭 Reviravolta Emocional (+12%)' },
    { id: 'precedente', label: '📚 Precedente Clássico (+13%)' }
  ];

  const TRIBUNAL_CASOS_OFF = [
    {
      tema: 'comedia',
      titulo: 'O Caso do Café Desaparecido',
      resumo: 'Um robô doméstico é acusado de beber todo o café do escritório alegando que precisava "melhorar o tempo de resposta".',
      opcoes: [
        'Provar que o café melhorou a produtividade de todos em 40%.',
        'Alegar falha de calibração no sensor de sede do robô.',
        'Exigir perícia na xícara para mostrar que o café já estava frio.'
      ]
    },
    {
      tema: 'etico',
      titulo: 'A IA que Reescreveu a História',
      resumo: 'Uma biblioteca automatizada removeu parágrafos tristes de livros clássicos para deixar os leitores mais felizes.',
      opcoes: [
        'Defender a integridade da obra original acima do conforto imediato.',
        'Propor modo opcional de filtro sem apagar o texto histórico.',
        'Questionar quem autorizou o algoritmo a julgar emoções humanas.'
      ]
    },
    {
      tema: 'vizinhanca',
      titulo: 'O Galo Pontual das 4h55',
      resumo: 'O prédio inteiro discute se o galo de estimação do 5º andar é um alarme comunitário útil ou perturbação do sossego.',
      opcoes: [
        'Apresentar depoimento de 3 vizinhos que nunca mais perderam o ônibus.',
        'Apontar que o regulamento do condomínio só proíbe barulho após 22h.',
        'Sugerir isolamento acústico na varanda como acordo justo.'
      ]
    },
    {
      tema: 'scifi',
      titulo: 'Propriedade de uma Estrela',
      resumo: 'Um explorador registrou um asteroide cheio de gelo antes da frota oficial chegar, mas usou um satélite emprestado.',
      opcoes: [
        'Citar o tratado espacial de uso compartilhado de recursos vitais.',
        'Mostrar que o registro digital ocorreu 4 minutos antes da frota.',
        'Alegar que o empréstimo do satélite gera sociedade automática.'
      ]
    }
  ];

  function gameTribunal() {
    gameTitle.textContent = '⚖️ Tribunal do AIPIM';
    renderGameSetup({
      subtitle: 'Defenda sua tese em 3 rodadas e vença o Veredito (>= 65%):',
      allowCustomTheme: true,
      customPlaceholder: 'Ex: Pizza com abacaxi deve ser proibida?, Julgamento do Wi-Fi lento...',
      groups: [
        { key: 'tema',    label: '📂 Tipo de Caso',           type: 'single', default: 'comedia',    options: TRIBUNAL_TEMAS },
        { key: 'papel',   label: '🎙️ Seu Papel',              type: 'single', default: 'defesa',     options: [{ id: 'defesa', label: '🛡️ Defesa' }, { id: 'promotoria', label: '⚔️ Promotoria' }] },
        { key: 'juiz',    label: '👨‍⚖️ Estilo do Juiz',        type: 'single', default: 'excentrico', options: TRIBUNAL_JUIZES },
        { key: 'trunfos', label: '🃏 Cartas de Trunfo (2)',   type: 'multi',  max: 2, default: ['testemunha', 'prova'], options: TRIBUNAL_TRUNFOS }
      ],
      startLabel: '🔨 Abrir Audiência',
      onStart: (cfg) => iniciarPartidaTribunal(cfg)
    });
  }

  async function iniciarPartidaTribunal(cfg) {
    const token = ++gameToken;
    const nota = getCurrentNoteSafe();
    const temaObj = TRIBUNAL_TEMAS.find((t) => t.id === cfg.tema) || TRIBUNAL_TEMAS[0];
    const temaNome = cfg.customTheme
      ? cfg.customTheme
      : (cfg.tema === 'nota' && nota && nota.title ? ('Nota: ' + nota.title) : temaObj.label.replace(/^[^\s]+\s*/, ''));
    const juizObj = TRIBUNAL_JUIZES.find((j) => j.id === cfg.juiz) || TRIBUNAL_JUIZES[0];
    const papelTxt = cfg.papel === 'defesa' ? 'Defesa' : 'Promotoria';
    const usarIA = typeof SEI.askAI === 'function' && navigator.onLine;

    gameBody.innerHTML = '<div class="sei-pet-game-status">🔨 Preparando autos do processo ("' + temaNome + '")...</div>';

    let caso = null;
    if (usarIA) {
      const notaCtx = (cfg.tema === 'nota' && nota && nota.content) ? (' Baseado na nota: ' + String(nota.content).slice(0, 600)) : '';
      const raw = await chamarIASegura(
        'Crie 1 caso criativo de tribunal. Tema: ' + temaNome + '. Papel do jogador: ' + papelTxt + '. Juiz: ' + juizObj.label + '.' + notaCtx +
        ' Retorne APENAS JSON valido: {"titulo":"...","resumo":"2 frases curtas","opcoes":["argumento 1","argumento 2","argumento 3"]}',
        'Juiz teatral em portugues. Responda SOMENTE JSON valido.'
      );
      if (token !== gameToken || !isGameActive()) return;
      const p = extrairJSONSeguro(raw);
      if (p && p.resumo && Array.isArray(p.opcoes) && p.opcoes.length >= 2) {
        caso = {
          titulo: String(p.titulo || 'Audiência Especial').slice(0, 52),
          resumo: String(p.resumo).slice(0, 260),
          opcoes: p.opcoes.slice(0, 3).map((x) => String(x).slice(0, 110))
        };
      }
    }
    if (!caso) {
      const match = TRIBUNAL_CASOS_OFF.find((c) => c.tema === cfg.tema);
      caso = match || TRIBUNAL_CASOS_OFF[Math.floor(Math.random() * TRIBUNAL_CASOS_OFF.length)];
    }

    let rodada = 1, veredito = 50, busy = false;
    const trunfos = (cfg.trunfos || ['testemunha', 'prova']).slice();
    let falaJuiz = '👨‍⚖️ Ordem na sala! Você atua pela ' + papelTxt + '. Apresente seu primeiro argumento!';
    let opcoesAtuais = caso.opcoes.slice();

    function render() {
      gameBody.innerHTML = '';

      const hud = document.createElement('div');
      hud.className = 'sei-pet-hud-row';
      hud.innerHTML = '<span>Rodada ' + rodada + '/3</span><span>' + papelTxt + '</span><span>Veredito: ' + veredito + '% (Meta: 65%)</span>';

      const barWrap = document.createElement('div');
      barWrap.className = 'sei-pet-bar';
      barWrap.style.marginBottom = '8px';
      const fill = document.createElement('div');
      fill.className = 'sei-pet-bar-fill';
      fill.style.width = veredito + '%';
      fill.style.background = veredito >= 65 ? '#22c55e' : (veredito >= 45 ? '#f59e0b' : '#ef4444');
      barWrap.appendChild(fill);

      const caseBox = document.createElement('div');
      caseBox.className = 'sei-pet-quiz-question';
      caseBox.textContent = '⚖️ ' + caso.titulo + '\n' + caso.resumo + '\n\n' + falaJuiz;

      const opts = document.createElement('div');
      opts.className = 'sei-pet-quiz-options';
      opcoesAtuais.forEach((op) => {
        const b = document.createElement('button');
        b.type = 'button'; b.className = 'sei-pet-quiz-option'; b.disabled = busy;
        b.textContent = '🗣️ ' + op;
        b.onclick = () => apresentarArgumento(op, false);
        opts.appendChild(b);
      });

      // Campo para argumento criativo digitado
      const freeRow = document.createElement('div');
      freeRow.style.cssText = 'display:flex;gap:6px;margin-top:8px;';
      const inp = document.createElement('input');
      inp.type = 'text'; inp.maxLength = 120; inp.disabled = busy;
      inp.placeholder = 'Ou escreva seu próprio argumento...';
      inp.style.cssText = 'flex:1;min-width:0;padding:8px;border-radius:8px;border:1px solid var(--border);background:var(--bg);color:var(--text);font-size:12px;';
      const bSend = document.createElement('button');
      bSend.type = 'button'; bSend.className = 'sei-pet-shop-btn prim'; bSend.disabled = busy;
      bSend.textContent = busy ? '⏳' : 'Falar';
      bSend.onclick = () => { if (inp.value.trim()) apresentarArgumento(inp.value.trim(), false); };
      inp.onkeydown = (e) => { if (e.key === 'Enter' && inp.value.trim()) apresentarArgumento(inp.value.trim(), false); };
      freeRow.append(inp, bSend);

      gameBody.append(hud, barWrap, caseBox, opts, freeRow);

      if (trunfos.length) {
        const tRow = document.createElement('div');
        tRow.style.cssText = 'display:flex;gap:6px;flex-wrap:wrap;margin-top:8px;';
        trunfos.forEach((tid, idx) => {
          const def = TRIBUNAL_TRUNFOS.find((x) => x.id === tid);
          if (!def) return;
          const bt = document.createElement('button');
          bt.type = 'button'; bt.className = 'sei-pet-shop-btn'; bt.disabled = busy;
          bt.textContent = '🃏 ' + def.label;
          bt.onclick = () => {
            trunfos.splice(idx, 1);
            apresentarArgumento('USAR TRUNFO: ' + def.label, true);
          };
          tRow.appendChild(bt);
        });
        gameBody.appendChild(tRow);
      }
    }

    async function apresentarArgumento(arg, ehTrunfo) {
      if (busy) return;
      busy = true;
      render();

      const carLv = typeof getSkillInfo === 'function' ? getSkillInfo('carisma').level : 1;
      let delta = ehTrunfo ? (11 + Math.floor(Math.random() * 5)) : (Math.floor(Math.random() * 19) - 5 + Math.floor(carLv / 2));
      let reacao = ehTrunfo
        ? '👨‍⚖️ O plenário arfou! Esse trunfo balançou fortemente a bancada!'
        : (delta >= 6 ? '👨‍⚖️ Argumento sólido e convincente! O júri anotou com atenção.' : '👨‍⚖️ Hmm... a parte contrária rebateu, mas você ainda está no páreo.');

      if (usarIA) {
        const raw = await chamarIASegura(
          'Tribunal "' + caso.titulo + '" (' + caso.resumo + '). Papel: ' + papelTxt + '. Juiz ' + juizObj.label + '. Rodada ' + rodada + '/3. ' +
          'Argumento do jogador: "' + arg + '". Avalie e devolva APENAS JSON: ' +
          '{"reacao":"resposta curta do juiz (max 140 chars)","delta":10,"proximas":["opcao 1","opcao 2","opcao 3"]}' +
          ' (delta entre -12 e +18; se for trunfo seja generoso).',
          'Juiz criativo em portugues. Responda SOMENTE JSON valido.'
        );
        if (token !== gameToken || !isGameActive()) return;
        const p = extrairJSONSeguro(raw);
        if (p && p.reacao) {
          reacao = '👨‍⚖️ ' + String(p.reacao).slice(0, 165);
          const d = Number(p.delta);
          if (Number.isFinite(d)) delta = Math.max(-12, Math.min(20, Math.round(d) + (ehTrunfo ? 4 : 0)));
          if (Array.isArray(p.proximas) && p.proximas.length >= 2) {
            opcoesAtuais = p.proximas.slice(0, 3).map((x) => String(x).slice(0, 110));
          }
        }
      }

      veredito = Math.max(0, Math.min(100, veredito + delta));
      falaJuiz = reacao + ' (' + (delta >= 0 ? '+' : '') + delta + '%)';
      playSfx(delta >= 0 ? 'coin' : 'grump');
      busy = false;

      if (rodada >= 3) {
        const win = veredito >= 65;
        finalizarJogo('tribunal', 'Tribunal do AIPIM', win, { hap: 24, men: 24, ene: 6, hun: 4 },
          win ? '🔨 Caso Ganho! Veredito Favorável!' : '🔨 Caso Perdido no Júri!',
          'Veredito final: ' + veredito + '%\n' + falaJuiz, () => openGame('tribunal'));
      } else {
        rodada++;
        render();
      }
    }

    render();
  }

  // ============================================================
  // MÓDULO 19g: SALA DE FUGA / ESCAPE ROOM (10 CENÁRIOS + FERRAMENTAS + IA)
  // ============================================================
  const FUGA_CENARIOS = [
    { id: 'biblioteca', label: '📚 Biblioteca Trancada' },
    { id: 'museu',      label: '🏛️ Museu à Meia-Noite' },
    { id: 'submarino',  label: '🌊 Submarino' },
    { id: 'lab',        label: '🧪 Laboratório' },
    { id: 'cofre',      label: '🏦 Cofre Antigo' },
    { id: 'torre',      label: '🕰️ Torre do Relógio' },
    { id: 'nave',       label: '🚀 Nave em Quarentena' },
    { id: 'porao',      label: '🕯️ Porão Secreto' },
    { id: 'nota',       label: '📝 Da Minha Nota' }
  ];

  const FUGA_ESTILOS = [
    { id: 'suspense', label: '🔦 Suspense' },
    { id: 'logico',   label: '🧩 Lógico' },
    { id: 'aventura', label: '🧭 Aventura' },
    { id: 'comico',   label: '😂 Cômico' }
  ];

  const FUGA_FERRAMENTAS = [
    { id: 'uv',       label: '🔦 Lanterna UV' },
    { id: 'pecabra',  label: ' crowbar Pé-de-Cabra'.replace(' crowbar ', '🔧 ') },
    { id: 'chave',    label: '🔑 Gazua / Chave' },
    { id: 'lupa',     label: '🔎 Lupa de Precisão' },
    { id: 'fio',      label: '⚡ Fio Condutor' }
  ];

  const FUGA_SALAS_OFF = [
    {
      cenario: 'biblioteca',
      titulo: 'A Sala dos Livros Proibidos',
      desc: 'A porta pesada de carvalho travou com um painel de 3 símbolos. Uma estante torta, um globo antigo e uma escrivaninha chamam atenção.',
      acoes: [
        'Examinar o livro vermelho fora do lugar na estante',
        'Girar o globo antigo procurando compartimento oculto',
        'Vasculhar a gaveta falsa da escrivaninha'
      ]
    },
    {
      cenario: 'submarino',
      titulo: 'Compartimento Estanque B-4',
      desc: 'A escotilha superior está bloqueada por pressão. Há um painel elétrico piscando, uma válvula vermelha e um diário de bordo molhado.',
      acoes: [
        'Religar os fusíveis coloridos no painel elétrico',
        'Ler o código de emergência no diário de bordo',
        'Equalizar a pressão girando a válvula vermelha'
      ]
    },
    {
      cenario: 'lab',
      titulo: 'Laboratório do Dr. Pixel',
      desc: 'O vidro de contenção fechou sozinho! Sobre a bancada há um terminal travado, frascos numerados e um quadro branco rabiscado.',
      acoes: [
        'Procurar a senha do terminal no quadro branco',
        'Misturar os reagentes luminosos para revelar a marca',
        'Testar a chave reserva atrás do monitor'
      ]
    }
  ];

  function gameSalaFuga() {
    gameTitle.textContent = '🚪 Sala de Fuga (Escape Room)';
    renderGameSetup({
      subtitle: 'Escolha o cenário e 2 ferramentas para escapar antes do tempo acabar:',
      allowCustomTheme: true,
      customPlaceholder: 'Ex: Camarim de Circo, Estação de Metrô Abandonada...',
      groups: [
        { key: 'cenario',     label: '🏛️ Cenário da Sala',          type: 'single', default: 'biblioteca', options: FUGA_CENARIOS },
        { key: 'estilo',      label: '🎬 Atmosfera',                type: 'single', default: 'logico',     options: FUGA_ESTILOS },
        { key: 'ferramentas', label: '🧰 Ferramentas (escolha 2)',  type: 'multi',  max: 2, default: ['uv', 'chave'], options: FUGA_FERRAMENTAS },
        { key: 'turnos',      label: '⏳ Limite de Turnos',          type: 'single', default: '6',          options: [{ id: '6', label: '⚡ 6 Turnos' }, { id: '8', label: '🧭 8 Turnos' }] }
      ],
      startLabel: '🚪 Entrar na Sala',
      onStart: (cfg) => iniciarPartidaSalaFuga(cfg)
    });
  }

  async function iniciarPartidaSalaFuga(cfg) {
    const token = ++gameToken;
    const nota = getCurrentNoteSafe();
    const cenObj = FUGA_CENARIOS.find((c) => c.id === cfg.cenario) || FUGA_CENARIOS[0];
    const cenNome = cfg.customTheme
      ? cfg.customTheme
      : (cfg.cenario === 'nota' && nota && nota.title ? ('Nota: ' + nota.title) : cenObj.label.replace(/^[^\s]+\s*/, ''));
    const estObj = FUGA_ESTILOS.find((e) => e.id === cfg.estilo) || FUGA_ESTILOS[0];
    const maxTurnos = Number(cfg.turnos) || 6;
    const usarIA = typeof SEI.askAI === 'function' && navigator.onLine;

    gameBody.innerHTML = '<div class="sei-pet-game-status">🚪 Trancando a porta de "' + cenNome + '"...</div>';

    let sala = null;
    if (usarIA) {
      const notaCtx = (cfg.cenario === 'nota' && nota && nota.content) ? (' Use elementos da nota: ' + String(nota.content).slice(0, 600)) : '';
      const raw = await chamarIASegura(
        'Crie uma sala de Escape Room em portugues. Cenario: ' + cenNome + '. Atmosfera: ' + estObj.label + '.' + notaCtx +
        ' Retorne APENAS JSON valido: {"titulo":"...","desc":"2 frases descrevendo a sala e 3 objetos suspeitos","acoes":["investigar obj 1","investigar obj 2","investigar obj 3"]}',
        'Designer de Escape Room em portugues. Responda SOMENTE JSON valido.'
      );
      if (token !== gameToken || !isGameActive()) return;
      const p = extrairJSONSeguro(raw);
      if (p && p.desc && Array.isArray(p.acoes) && p.acoes.length >= 2) {
        sala = {
          titulo: String(p.titulo || cenNome).slice(0, 48),
          desc: String(p.desc).slice(0, 260),
          acoes: p.acoes.slice(0, 3).map((x) => String(x).slice(0, 95))
        };
      }
    }
    if (!sala) {
      const m = FUGA_SALAS_OFF.find((s) => s.cenario === cfg.cenario);
      sala = m || FUGA_SALAS_OFF[Math.floor(Math.random() * FUGA_SALAS_OFF.length)];
    }

    let turno = 1, progresso = 0, busy = false;
    const ferramentas = (cfg.ferramentas || ['uv', 'chave']).slice();
    let pistasAchadas = [];
    let relato = sala.desc;
    let acoesAtuais = sala.acoes.slice();

    function render() {
      gameBody.innerHTML = '';

      const hud = document.createElement('div');
      hud.className = 'sei-pet-hud-row';
      hud.innerHTML = '<span>⏳ Turno ' + turno + '/' + maxTurnos + '</span><span>🔓 Fuga: ' + progresso + '%</span>';

      const barWrap = document.createElement('div');
      barWrap.className = 'sei-pet-bar';
      barWrap.style.marginBottom = '8px';
      const fill = document.createElement('div');
      fill.className = 'sei-pet-bar-fill';
      fill.style.width = progresso + '%';
      fill.style.background = progresso >= 75 ? '#22c55e' : '#38bdf8';
      barWrap.appendChild(fill);

      const box = document.createElement('div');
      box.className = 'sei-pet-quiz-question';
      box.textContent = '🚪 ' + sala.titulo + '\n\n' + relato;

      if (pistasAchadas.length) {
        const pEl = document.createElement('div');
        pEl.className = 'sei-pet-hint';
        pEl.style.marginBottom = '6px';
        pEl.textContent = '🧩 Pistas: ' + pistasAchadas.slice(-3).join(' · ');
        gameBody.append(hud, barWrap, box, pEl);
      } else {
        gameBody.append(hud, barWrap, box);
      }

      const opts = document.createElement('div');
      opts.className = 'sei-pet-quiz-options';
      acoesAtuais.forEach((ac) => {
        const b = document.createElement('button');
        b.type = 'button'; b.className = 'sei-pet-quiz-option'; b.disabled = busy;
        b.textContent = '👉 ' + ac;
        b.onclick = () => executarTurnoFuga(ac, false);
        opts.appendChild(b);
      });

      const freeRow = document.createElement('div');
      freeRow.style.cssText = 'display:flex;gap:6px;margin-top:8px;';
      const inp = document.createElement('input');
      inp.type = 'text'; inp.maxLength = 110; inp.disabled = busy;
      inp.placeholder = 'Ou digite uma ação criativa (ex: olhar atrás do quadro)...';
      inp.style.cssText = 'flex:1;min-width:0;padding:8px;border-radius:8px;border:1px solid var(--border);background:var(--bg);color:var(--text);font-size:12px;';
      const bGo = document.createElement('button');
      bGo.type = 'button'; bGo.className = 'sei-pet-shop-btn prim'; bGo.disabled = busy;
      bGo.textContent = busy ? '⏳' : 'Tentar';
      bGo.onclick = () => { if (inp.value.trim()) executarTurnoFuga(inp.value.trim(), false); };
      inp.onkeydown = (e) => { if (e.key === 'Enter' && inp.value.trim()) executarTurnoFuga(inp.value.trim(), false); };
      freeRow.append(inp, bGo);

      gameBody.append(opts, freeRow);

      if (ferramentas.length) {
        const fRow = document.createElement('div');
        fRow.style.cssText = 'display:flex;gap:6px;flex-wrap:wrap;margin-top:8px;';
        ferramentas.forEach((fid, idx) => {
          const def = FUGA_FERRAMENTAS.find((x) => x.id === fid);
          if (!def) return;
          const bf = document.createElement('button');
          bf.type = 'button'; bf.className = 'sei-pet-shop-btn'; bf.disabled = busy;
          bf.textContent = 'Usar ' + def.label;
          bf.onclick = () => {
            ferramentas.splice(idx, 1);
            executarTurnoFuga('Usar ferramenta: ' + def.label, true);
          };
          fRow.appendChild(bf);
        });
        gameBody.appendChild(fRow);
      }
    }

    async function executarTurnoFuga(acaoTxt, usouFerramenta) {
      if (busy) return;
      busy = true;
      render();

      const logLv = typeof getSkillInfo === 'function' ? getSkillInfo('logica').level : 1;
      let ganho = usouFerramenta ? (28 + Math.floor(Math.random() * 10)) : (18 + Math.floor(Math.random() * 14) + Math.floor(logLv / 2));
      let descResp = usouFerramenta
        ? ('✨ A ferramenta funcionou perfeitamente! Você destravou um mecanismo oculto (+' + ganho + '%).')
        : ('🔎 Você investigou "' + acaoTxt.slice(0, 35) + '" e encontrou um encaixe que aproxima da saída (+' + ganho + '%).');
      let novaPista = usouFerramenta ? 'Mecanismo destravado' : ('Pista do turno ' + turno);

      if (usarIA) {
        const raw = await chamarIASegura(
          'Escape Room "' + sala.titulo + '" (' + cenNome + '). Progresso atual: ' + progresso + '%. Turno ' + turno + '/' + maxTurnos + '. ' +
          'Pistas: ' + (pistasAchadas.join(', ') || 'nenhuma') + '. Acao do jogador: "' + acaoTxt + '". ' +
          'Retorne APENAS JSON valido: {"relato":"o que aconteceu (max 150 chars)","ganho":25,"pista":"nome curto da pista ou null","proximas":["acao 1","acao 2","acao 3"]}' +
          ' (ganho de 10 a 38; recompense criatividade e ferramentas).',
          'Mestre de Escape Room em portugues. Responda SOMENTE JSON valido.'
        );
        if (token !== gameToken || !isGameActive()) return;
        const p = extrairJSONSeguro(raw);
        if (p && p.relato) {
          descResp = String(p.relato).slice(0, 175);
          const gVal = Number(p.ganho);
          if (Number.isFinite(gVal)) ganho = Math.max(8, Math.min(42, Math.round(gVal) + (usouFerramenta ? 6 : 0)));
          if (p.pista && String(p.pista).toLowerCase() !== 'null') novaPista = String(p.pista).slice(0, 36);
          if (Array.isArray(p.proximas) && p.proximas.length >= 2) {
            acoesAtuais = p.proximas.slice(0, 3).map((x) => String(x).slice(0, 95));
          }
        }
      }

      progresso = Math.min(100, progresso + ganho);
      relato = descResp;
      if (novaPista) pistasAchadas.push(novaPista);
      playSfx(ganho >= 20 ? 'coin' : 'click');
      busy = false;

      if (progresso >= 100) {
        finalizarJogo('salafuga', 'Sala de Fuga', true, { hap: 26, men: 28, ene: 7, hun: 4 },
          '🔓 Escapou de "' + sala.titulo + '"!',
          relato + '\nTurnos usados: ' + turno + '/' + maxTurnos, () => openGame('salafuga'));
      } else if (turno >= maxTurnos) {
        finalizarJogo('salafuga', 'Sala de Fuga', false, { hap: 10, men: 14, ene: 7, hun: 4 },
          '⏳ Tempo esgotado na sala!',
          'Você chegou a ' + progresso + '% da fuga.\n' + relato, () => openGame('salafuga'));
      } else {
        turno++;
        render();
      }
    }

    render();
  }

  // ============================================================
  // MÓDULO 19h: GESTÃO DE REINO (ESTILO REIGNS · 5 TURNOS · 4 BARRAS)
  // ============================================================
  const REINO_DOMINIOS = [
    { id: 'medieval',   label: '🏰 Reino Medieval' },
    { id: 'pixelcity',  label: '🌆 Cidade Pixel' },
    { id: 'nave',       label: '🚀 Nave Colônia' },
    { id: 'cafeteria',  label: '☕ Cafeteria' },
    { id: 'pirata',     label: '🏴‍☠️ Ilha Pirata' },
    { id: 'startup',    label: '💻 Startup Tech' },
    { id: 'academia',   label: '🔮 Academia Magia' },
    { id: 'lunar',      label: '🌙 Estação Lunar' }
  ];

  const REINO_ESTILOS = [
    { id: 'realista',    label: '📊 Realista' },
    { id: 'caotico',     label: '🤪 Caótico/Humor' },
    { id: 'diplomatico', label: '🤝 Diplomático' },
    { id: 'hardcore',    label: '🔥 Crise Total' }
  ];

  const REINO_CONSELHEIROS = [
    { id: 'tesoureiro', label: '💰 Tesoureiro (+12 Tesouro)', key: 'tesouro' },
    { id: 'porta_voz',  label: '❤️ Porta-Voz (+12 Povo)',      key: 'povo' },
    { id: 'capitao',    label: '🛡️ Capitão (+12 Ordem)',       key: 'ordem' },
    { id: 'inventor',   label: '💡 Inventor (+12 Inovação)',   key: 'inovacao' }
  ];

  const REINO_DILEMAS_OFF = [
    {
      autor: '🧙 Conselheiro-Chefe',
      texto: 'Um inventor oferece construir uma torre de energia gratuita, mas ela faz barulho a noite toda perto das casas.',
      sim: { txt: '✅ Aprovar a torre',       eff: { tesouro: 10, povo: -14, ordem: -5, inovacao: 18 } },
      nao: { txt: '❌ Recusar por enquanto',  eff: { tesouro: -5, povo: 12,  ordem: 8,  inovacao: -10 } }
    },
    {
      autor: '💰 Tesoureiro',
      texto: 'Os cofres estão apertados. Podemos cobrar taxa extra dos festivais ou cortar metade da guarda noturna.',
      sim: { txt: '✅ Taxar os festivais',    eff: { tesouro: 16, povo: -16, ordem: 5,  inovacao: 0 } },
      nao: { txt: '❌ Manter festivais livres',eff: { tesouro: -14, povo: 14, ordem: -4, inovacao: 6 } }
    },
    {
      autor: '🛡️ Chefe da Guarda',
      texto: 'Viajantes misteriosos trouxeram tecnologia rara, mas não querem passar pela inspeção do portão.',
      sim: { txt: '✅ Liberar entrada livre', eff: { tesouro: 8,  povo: 6,  ordem: -18, inovacao: 16 } },
      nao: { txt: '❌ Exigir inspeção total', eff: { tesouro: -4, povo: -4, ordem: 15,  inovacao: -10 } }
    },
    {
      autor: '❤️ Líder Comunitário',
      texto: 'O povo pede um feriado gigante para celebrar a temporada. Isso anima todos, mas para a produção por 3 dias.',
      sim: { txt: '✅ Decretar feriado!',     eff: { tesouro: -15, povo: 20, ordem: 6,  inovacao: -4 } },
      nao: { txt: '❌ Manter expediente',     eff: { tesouro: 12,  povo: -15, ordem: -6, inovacao: 6 } }
    },
    {
      autor: '💡 Cientista Chefe',
      texto: 'Podemos investir quase toda a reserva numa descoberta histórica que pode mudar o futuro do domínio.',
      sim: { txt: '✅ Financiar pesquisa!',   eff: { tesouro: -18, povo: 4,  ordem: 0,  inovacao: 22 } },
      nao: { txt: '❌ Guardar o tesouro',     eff: { tesouro: 14,  povo: -6, ordem: 8,  inovacao: -14 } }
    }
  ];

  function gameReino() {
    gameTitle.textContent = '👑 Gestão de Reino (5 Turnos)';
    renderGameSetup({
      subtitle: 'Equilibre Tesouro, Povo, Ordem e Inovação sem deixar nenhum zerar:',
      allowCustomTheme: true,
      customPlaceholder: 'Ex: Padaria Intergaláctica, Escola de Magos, Parque de Dinossauros...',
      groups: [
        { key: 'dominio',     label: '👑 O que você administra',    type: 'single', default: 'medieval',  options: REINO_DOMINIOS },
        { key: 'estilo',      label: '🎬 Estilo de Gestão',         type: 'single', default: 'realista',  options: REINO_ESTILOS },
        { key: 'conselheiros',label: '🤝 Conselheiros (escolha 2)', type: 'multi',  max: 2, default: ['tesoureiro', 'porta_voz'], options: REINO_CONSELHEIROS.map((c) => ({ id: c.id, label: c.label })) }
      ],
      startLabel: '👑 Assumir o Comando',
      onStart: (cfg) => iniciarPartidaReino(cfg)
    });
  }

  async function iniciarPartidaReino(cfg) {
    const token = ++gameToken;
    const domObj = REINO_DOMINIOS.find((d) => d.id === cfg.dominio) || REINO_DOMINIOS[0];
    const domNome = cfg.customTheme || domObj.label.replace(/^[^\s]+\s*/, '');
    const estObj = REINO_ESTILOS.find((e) => e.id === cfg.estilo) || REINO_ESTILOS[0];
    const usarIA = typeof SEI.askAI === 'function' && navigator.onLine;

    const bars = { tesouro: 50, povo: 50, ordem: 50, inovacao: 50 };
    if (cfg.estilo === 'hardcore') { bars.tesouro = 40; bars.povo = 40; bars.ordem = 40; bars.inovacao = 40; }
    (cfg.conselheiros || []).forEach((cid) => {
      const c = REINO_CONSELHEIROS.find((x) => x.id === cid);
      if (c && bars[c.key] !== undefined) bars[c.key] = Math.min(85, bars[c.key] + 12);
    });

    const maxTurnos = 5;
    let turno = 1, busy = false;
    let ultimoLog = 'Você assumiu a liderança de "' + domNome + '"!';
    let dilemaAtual = null;

    async function gerarDilema(num) {
      if (usarIA) {
        const raw = await chamarIASegura(
          'Jogo de gestao estilo Reigns. Dominio: "' + domNome + '". Estilo: ' + estObj.label + '. Turno ' + num + '/' + maxTurnos + '. ' +
          'Status atual (0..100): ' + JSON.stringify(bars) + '. Crie 1 dilema curto com 2 escolhas contrastantes. ' +
          'Retorne APENAS JSON valido: {"autor":"Cargo","texto":"2 frases curtas","sim":{"txt":"Aprovar...","eff":{"tesouro":10,"povo":-12,"ordem":0,"inovacao":10}},"nao":{"txt":"Recusar...","eff":{"tesouro":-8,"povo":10,"ordem":6,"inovacao":-8}}}',
          'Mestre de simulacao politica/gestao em portugues. Responda SOMENTE JSON valido.'
        );
        const p = extrairJSONSeguro(raw);
        if (p && p.texto && p.sim && p.nao) {
          const clampEff = (e) => ({
            tesouro:  Math.max(-22, Math.min(22, Number(e && e.tesouro)  || 0)),
            povo:     Math.max(-22, Math.min(22, Number(e && e.povo)     || 0)),
            ordem:    Math.max(-22, Math.min(22, Number(e && e.ordem)    || 0)),
            inovacao: Math.max(-22, Math.min(22, Number(e && e.inovacao) || 0))
          });
          return {
            autor: String(p.autor || 'Conselheiro').slice(0, 32),
            texto: String(p.texto).slice(0, 230),
            sim: { txt: String(p.sim.txt || '✅ Aprovar').slice(0, 56), eff: clampEff(p.sim.eff) },
            nao: { txt: String(p.nao.txt || '❌ Recusar').slice(0, 56), eff: clampEff(p.nao.eff) }
          };
        }
      }
      return REINO_DILEMAS_OFF[(num - 1) % REINO_DILEMAS_OFF.length];
    }

    async function carregarTurno() {
      if (token !== gameToken || !isGameActive()) return;
      gameBody.innerHTML = '<div class="sei-pet-game-status">👑 Convocando conselho (Turno ' + turno + '/' + maxTurnos + ')...</div>';
      dilemaAtual = await gerarDilema(turno);
      if (token !== gameToken || !isGameActive()) return;
      render();
    }

    function render() {
      gameBody.innerHTML = '';

      const hud = document.createElement('div');
      hud.className = 'sei-pet-hud-row';
      hud.innerHTML =
        '<span>👑 ' + domNome.slice(0, 16) + '</span>' +
        '<span>Turno ' + turno + '/' + maxTurnos + '</span>';

      const gridBars = document.createElement('div');
      gridBars.className = 'sei-pet-skill-grid';
      gridBars.style.marginBottom = '8px';
      [
        { k: 'tesouro',  i: '💰', l: 'Tesouro',  c: '#f59e0b' },
        { k: 'povo',     i: '❤️', l: 'Povo',     c: '#f43f5e' },
        { k: 'ordem',    i: '🛡️', l: 'Ordem',    c: '#38bdf8' },
        { k: 'inovacao', i: '💡', l: 'Inovação', c: '#a855f7' }
      ].forEach((m) => {
        const v = bars[m.k];
        const card = document.createElement('div');
        card.className = 'sei-pet-skill-card';
        card.innerHTML =
          '<div style="display:flex;justify-content:space-between;font-weight:700;margin-bottom:3px;"><span>' + m.i + ' ' + m.l + '</span><span style="color:' + (v <= 20 ? '#ef4444' : 'inherit') + ';">' + v + '%</span></div>' +
          '<div class="sei-pet-bar" style="height:6px;"><div class="sei-pet-bar-fill" style="width:' + v + '%;background:' + m.c + ';"></div></div>';
        gridBars.appendChild(card);
      });

      const logEl = document.createElement('div');
      logEl.className = 'sei-pet-hint';
      logEl.style.marginBottom = '6px';
      logEl.textContent = ultimoLog;

      const box = document.createElement('div');
      box.className = 'sei-pet-quiz-question';
      box.textContent = dilemaAtual.autor + ' diz:\n\n"' + dilemaAtual.texto + '"';

      const opts = document.createElement('div');
      opts.className = 'sei-pet-quiz-options';
      const bSim = document.createElement('button');
      bSim.type = 'button'; bSim.className = 'sei-pet-quiz-option'; bSim.disabled = busy;
      bSim.textContent = dilemaAtual.sim.txt;
      bSim.onclick = () => aplicarDecisao(dilemaAtual.sim.eff, 'Decisão: ' + dilemaAtual.sim.txt);

      const bNao = document.createElement('button');
      bNao.type = 'button'; bNao.className = 'sei-pet-quiz-option'; bNao.disabled = busy;
      bNao.textContent = dilemaAtual.nao.txt;
      bNao.onclick = () => aplicarDecisao(dilemaAtual.nao.eff, 'Decisão: ' + dilemaAtual.nao.txt);
      opts.append(bSim, bNao);

      // 3ª solução criativa digitada pelo jogador
      const freeRow = document.createElement('div');
      freeRow.style.cssText = 'display:flex;gap:6px;margin-top:8px;';
      const inp = document.createElement('input');
      inp.type = 'text'; inp.maxLength = 110; inp.disabled = busy;
      inp.placeholder = 'Ou proponha uma 3ª solução criativa...';
      inp.style.cssText = 'flex:1;min-width:0;padding:8px;border-radius:8px;border:1px solid var(--border);background:var(--bg);color:var(--text);font-size:12px;';
      const bGo = document.createElement('button');
      bGo.type = 'button'; bGo.className = 'sei-pet-shop-btn prim'; bGo.disabled = busy;
      bGo.textContent = busy ? '⏳' : 'Decretar';
      bGo.onclick = () => { if (inp.value.trim()) aplicarSolucaoLivre(inp.value.trim()); };
      inp.onkeydown = (e) => { if (e.key === 'Enter' && inp.value.trim()) aplicarSolucaoLivre(inp.value.trim()); };
      freeRow.append(inp, bGo);

      gameBody.append(hud, gridBars, logEl, box, opts, freeRow);
    }

    async function aplicarSolucaoLivre(textoLivre) {
      if (busy) return;
      busy = true;
      render();
      let eff = { tesouro: 4, povo: 6, ordem: 2, inovacao: 8 };
      let resTxt = '✨ Solução diplomática aplicada: "' + textoLivre.slice(0, 45) + '"';
      if (usarIA) {
        const raw = await chamarIASegura(
          'Dominio: "' + domNome + '". Dilema: "' + dilemaAtual.texto + '". Solucao criativa do lider: "' + textoLivre + '". ' +
          'Calcule o impacto nas 4 barras (-20 a +20). Retorne APENAS JSON: {"resumo":"consequencia curta","eff":{"tesouro":5,"povo":5,"ordem":0,"inovacao":8}}',
          'Avaliador de gestao em portugues. Responda SOMENTE JSON valido.'
        );
        if (token !== gameToken || !isGameActive()) return;
        const p = extrairJSONSeguro(raw);
        if (p && p.eff) {
          eff = {
            tesouro:  Math.max(-22, Math.min(22, Number(p.eff.tesouro)  || 0)),
            povo:     Math.max(-22, Math.min(22, Number(p.eff.povo)     || 0)),
            ordem:    Math.max(-22, Math.min(22, Number(p.eff.ordem)    || 0)),
            inovacao: Math.max(-22, Math.min(22, Number(p.eff.inovacao) || 0))
          };
          if (p.resumo) resTxt = '📜 ' + String(p.resumo).slice(0, 140);
        }
      }
      busy = false;
      aplicarDecisao(eff, resTxt);
    }

    function aplicarDecisao(eff, logTxt) {
      const resumoDelta = [];
      ['tesouro', 'povo', 'ordem', 'inovacao'].forEach((k) => {
        const d = Number(eff[k]) || 0;
        bars[k] = Math.max(0, Math.min(100, bars[k] + d));
        if (d !== 0) resumoDelta.push(k + ' ' + (d > 0 ? '+' : '') + d);
      });
      ultimoLog = logTxt + (resumoDelta.length ? (' (' + resumoDelta.join(', ') + ')') : '');
      playSfx('click');

      const zerado = ['tesouro', 'povo', 'ordem', 'inovacao'].find((k) => bars[k] <= 0);
      if (zerado) {
        finalizarJogo('reino', 'Gestão de Reino', false, { hap: 12, men: 18, ene: 6, hun: 4 },
          '💥 Colapso no Turno ' + turno + '!',
          'O pilar "' + zerado.toUpperCase() + '" chegou a 0%!\n' + ultimoLog, () => openGame('reino'));
        return;
      }

      if (turno >= maxTurnos) {
        const media = Math.round((bars.tesouro + bars.povo + bars.ordem + bars.inovacao) / 4);
        finalizarJogo('reino', 'Gestão de Reino', true, { hap: 26, men: 26, ene: 6, hun: 4 },
          '👑 Mandato Histórico em "' + domNome + '"!',
          'Média final de estabilidade: ' + media + '%\n💰' + bars.tesouro + '% · ❤️' + bars.povo + '% · 🛡️' + bars.ordem + '% · 💡' + bars.inovacao + '%',
          () => openGame('reino'));
        return;
      }
      turno++;
      carregarTurno();
    }

    carregarTurno();
  }

  // ============================================================
  // MÓDULO 19i: BARGANHA IMPOSSÍVEL (NEGOCIAÇÃO · 4 TURNOS · IA + OFFLINE)
  // ============================================================
  const BARGANHA_ALVOS = [
    { id: 'mercador',      label: '🧙 Mercador Malandro' },
    { id: 'leilao',        label: '🔨 Leilão Raro' },
    { id: 'dragao',        label: '🐉 Dragão Avarento' },
    { id: 'sindico',       label: '🏢 Síndico Teimoso' },
    { id: 'colecionador',  label: '🏺 Colecionador' },
    { id: 'espacial',      label: '👽 Contrabandista' },
    { id: 'genio',         label: '🧞 Gênio Literal' }
  ];

  const BARGANHA_ITENS = [
    { id: 'artefato', label: '💎 Artefato Raro' },
    { id: 'mapa',     label: '🗺️ Mapa Secreto' },
    { id: 'reforma',  label: '🔧 Autorização/Reforma' },
    { id: 'vaga',     label: '🎟️ Ingresso VIP' },
    { id: 'nota',     label: '📝 Item da Minha Nota' }
  ];

  const BARGANHA_ESTILOS = [
    { id: 'comedia',  label: '😂 Comédia' },
    { id: 'tenso',    label: '😬 Tenso' },
    { id: 'teatral',  label: '🎭 Teatral' }
  ];

  const BARGANHA_TRUNFOS = [
    { id: 'blefe',     label: '🃏 Blefe Convincente (+22% Acordo)' },
    { id: 'elogio',    label: '💐 Elogio Estratégico (+25% Paciência)' },
    { id: 'troca',     label: '🎁 Troca Irrecusável (+28% Acordo)' },
    { id: 'concorrente',label:'🏃 Fingir Ir Embora (+20% Acordo)' },
    { id: 'garantia',  label: '📜 Promessa de Futuro (+18% / +15% Pac.)' }
  ];

  const BARGANHA_CENARIOS_OFF = [
    {
      alvo: 'mercador',
      abertura: 'O Mercador Malandro estreita os olhos: "Esse item vale o triplo do que você traz no bolso! Por que eu faria desconto?"',
      opcoes: [
        'Apontar um arranhão minúsculo e pedir 40% de desconto.',
        'Oferecer divulgação garantida para todos os viajantes da praça.',
        'Propor pagamento parcelado em moedas + favores.'
      ]
    },
    {
      alvo: 'dragao',
      abertura: 'O Dragão Avarento solta fumaça pelas narinas: "Ninguém tira nada do meu tesouro! Convença-me em 4 frases ou vire churrasco."',
      opcoes: [
        'Explicar que o item está ofuscando o brilho do ouro dele.',
        'Oferecer uma história épica inédita em troca do objeto.',
        'Sugerir um empréstimo temporário com juros em diamantes.'
      ]
    },
    {
      alvo: 'sindico',
      abertura: 'O Síndico Teimoso bate a prancheta: "Pelo parágrafo 42 do regimento, isso está fora de cogitação!"',
      opcoes: [
        'Mostrar que a melhoria valoriza o prédio inteiro sem custo extra.',
        'Citar a exceção do inciso 3 sobre benfeitorias silenciosas.',
        'Oferecer ajudar a organizar a próxima assembleia do condomínio.'
      ]
    },
    {
      alvo: 'genio',
      abertura: 'O Gênio Literal cruza os braços: "Cuidado com cada vírgula! Eu cumpro exatamente o que for dito — e odeio pedidos mal feitos."',
      opcoes: [
        'Redigir uma cláusula cristalina sem brechas para pegadinhas.',
        'Propor uma troca onde o gênio também ganha 1 hora de folga.',
        'Elogiar a precisão lendária dele antes de apresentar a oferta.'
      ]
    }
  ];

  function gameBarganha() {
    gameTitle.textContent = '🤝 Barganha Impossível';
    renderGameSetup({
      subtitle: 'Feche o acordo (100%) em até 4 turnos antes da Paciência acabar:',
      allowCustomTheme: true,
      customPlaceholder: 'Ex: Negociar folga com chefe alienígena, comprar fusca voador...',
      groups: [
        { key: 'alvo',    label: '🎯 Quem você vai convencer', type: 'single', default: 'mercador', options: BARGANHA_ALVOS },
        { key: 'item',    label: '🎁 Objeto da Negociação',    type: 'single', default: 'artefato', options: BARGANHA_ITENS },
        { key: 'estilo',  label: '🎭 Clima da Conversa',       type: 'single', default: 'comedia',  options: BARGANHA_ESTILOS },
        { key: 'trunfos', label: '🃏 Trunfos (escolha 2)',     type: 'multi',  max: 2, default: ['blefe', 'elogio'], options: BARGANHA_TRUNFOS }
      ],
      startLabel: '🤝 Começar Negociação',
      onStart: (cfg) => iniciarPartidaBarganha(cfg)
    });
  }

  async function iniciarPartidaBarganha(cfg) {
    const token = ++gameToken;
    const nota = getCurrentNoteSafe();
    const alvoObj = BARGANHA_ALVOS.find((a) => a.id === cfg.alvo) || BARGANHA_ALVOS[0];
    const itemObj = BARGANHA_ITENS.find((i) => i.id === cfg.item) || BARGANHA_ITENS[0];
    const estObj = BARGANHA_ESTILOS.find((e) => e.id === cfg.estilo) || BARGANHA_ESTILOS[0];

    const alvoNome = cfg.customTheme ? cfg.customTheme : alvoObj.label.replace(/^[^\s]+\s*/, '');
    const itemNome = (cfg.item === 'nota' && nota && nota.title)
      ? ('algo ligado à nota "' + String(nota.title).slice(0, 26) + '"')
      : itemObj.label.replace(/^[^\s]+\s*/, '');
    const usarIA = typeof SEI.askAI === 'function' && navigator.onLine;

    gameBody.innerHTML = '<div class="sei-pet-game-status">🤝 Chamando ' + alvoNome + ' para a mesa...</div>';

    let cena = null;
    if (usarIA) {
      const raw = await chamarIASegura(
        'Jogo de negociacao curta. Alvo: ' + alvoNome + '. Item desejado: ' + itemNome + '. Tom: ' + estObj.label + '. ' +
        'Crie a fala inicial resistente do personagem e 3 ofertas/estrategias para o jogador. ' +
        'Retorne APENAS JSON valido: {"abertura":"2 frases curtas","opcoes":["oferta 1","oferta 2","oferta 3"]}',
        'Personagem teatral de negociacao em portugues. Responda SOMENTE JSON valido.'
      );
      if (token !== gameToken || !isGameActive()) return;
      const p = extrairJSONSeguro(raw);
      if (p && p.abertura && Array.isArray(p.opcoes) && p.opcoes.length >= 2) {
        cena = {
          abertura: String(p.abertura).slice(0, 240),
          opcoes: p.opcoes.slice(0, 3).map((x) => String(x).slice(0, 105))
        };
      }
    }
    if (!cena) {
      const m = BARGANHA_CENARIOS_OFF.find((c) => c.alvo === cfg.alvo);
      cena = m || BARGANHA_CENARIOS_OFF[Math.floor(Math.random() * BARGANHA_CENARIOS_OFF.length)];
    }

    let turno = 1, acordo = 25, paciencia = 100, busy = false;
    const maxTurnos = 4;
    const trunfos = (cfg.trunfos || ['blefe', 'elogio']).slice();
    let falaAlvo = cena.abertura;
    let opcoesAtuais = cena.opcoes.slice();

    function render() {
      gameBody.innerHTML = '';

      const hud = document.createElement('div');
      hud.className = 'sei-pet-hud-row';
      hud.innerHTML = '<span>Turno ' + turno + '/' + maxTurnos + '</span><span>🤝 Acordo: ' + acordo + '%</span><span>😤 Paciência: ' + paciencia + '%</span>';

      const barsBox = document.createElement('div');
      barsBox.className = 'sei-pet-skill-grid';
      barsBox.style.marginBottom = '8px';
      barsBox.innerHTML =
        '<div class="sei-pet-skill-card"><div style="display:flex;justify-content:space-between;font-weight:700;margin-bottom:3px;"><span>🤝 Acordo</span><span>' + acordo + '%</span></div><div class="sei-pet-bar" style="height:6px;"><div class="sei-pet-bar-fill" style="width:' + acordo + '%;background:#22c55e;"></div></div></div>' +
        '<div class="sei-pet-skill-card"><div style="display:flex;justify-content:space-between;font-weight:700;margin-bottom:3px;"><span>😤 Paciência</span><span>' + paciencia + '%</span></div><div class="sei-pet-bar" style="height:6px;"><div class="sei-pet-bar-fill" style="width:' + paciencia + '%;background:' + (paciencia <= 30 ? '#ef4444' : '#38bdf8') + ';"></div></div></div>';

      const box = document.createElement('div');
      box.className = 'sei-pet-quiz-question';
      box.textContent = '🎯 ' + alvoNome + ' (' + itemNome + '):\n\n' + falaAlvo;

      const opts = document.createElement('div');
      opts.className = 'sei-pet-quiz-options';
      opcoesAtuais.forEach((op) => {
        const b = document.createElement('button');
        b.type = 'button'; b.className = 'sei-pet-quiz-option'; b.disabled = busy;
        b.textContent = '💬 ' + op;
        b.onclick = () => enviarProposta(op, null);
        opts.appendChild(b);
      });

      const freeRow = document.createElement('div');
      freeRow.style.cssText = 'display:flex;gap:6px;margin-top:8px;';
      const inp = document.createElement('input');
      inp.type = 'text'; inp.maxLength = 115; inp.disabled = busy;
      inp.placeholder = 'Ou digite sua própria proposta/blefe...';
      inp.style.cssText = 'flex:1;min-width:0;padding:8px;border-radius:8px;border:1px solid var(--border);background:var(--bg);color:var(--text);font-size:12px;';
      const bSend = document.createElement('button');
      bSend.type = 'button'; bSend.className = 'sei-pet-shop-btn prim'; bSend.disabled = busy;
      bSend.textContent = busy ? '⏳' : 'Propor';
      bSend.onclick = () => { if (inp.value.trim()) enviarProposta(inp.value.trim(), null); };
      inp.onkeydown = (e) => { if (e.key === 'Enter' && inp.value.trim()) enviarProposta(inp.value.trim(), null); };
      freeRow.append(inp, bSend);

      gameBody.append(hud, barsBox, box, opts, freeRow);

      if (trunfos.length) {
        const tRow = document.createElement('div');
        tRow.style.cssText = 'display:flex;gap:6px;flex-wrap:wrap;margin-top:8px;';
        trunfos.forEach((tid, idx) => {
          const def = BARGANHA_TRUNFOS.find((x) => x.id === tid);
          if (!def) return;
          const bt = document.createElement('button');
          bt.type = 'button'; bt.className = 'sei-pet-shop-btn'; bt.disabled = busy;
          bt.textContent = def.label;
          bt.onclick = () => {
            trunfos.splice(idx, 1);
            enviarProposta('TRUNFO: ' + def.label, tid);
          };
          tRow.appendChild(bt);
        });
        gameBody.appendChild(tRow);
      }
    }

    async function enviarProposta(proposta, trunfoId) {
      if (busy) return;
      busy = true;
      render();

      const carLv = typeof getSkillInfo === 'function' ? getSkillInfo('carisma').level : 1;
      let dAcordo = 18 + Math.floor(Math.random() * 14) + Math.floor(carLv / 2);
      let dPac = -(15 + Math.floor(Math.random() * 15));
      let respTxt = 'Hmm... você sabe negociar! Mas ainda quero algo melhor antes de apertar a mão.';

      if (trunfoId === 'blefe') { dAcordo = 26; dPac = -10; respTxt = 'O quê?! Sério mesmo?! Esse blefe me pegou de surpresa!'; }
      else if (trunfoId === 'elogio') { dAcordo = 14; dPac = 25; respTxt = 'Haha! Adoro quem reconhece meu bom gosto. Ganhou fôlego!'; }
      else if (trunfoId === 'troca') { dAcordo = 30; dPac = -5; respTxt = 'Espera aí... essa troca realmente chamou minha atenção!'; }
      else if (trunfoId === 'concorrente') { dAcordo = 24; dPac = -15; respTxt = 'Ei, não vá embora ainda! Vamos conversar direito!'; }
      else if (trunfoId === 'garantia') { dAcordo = 20; dPac = 15; respTxt = 'Uma parceria de longo prazo? Isso acalma meus nervos!'; }

      if (usarIA) {
        const raw = await chamarIASegura(
          'Negociacao com ' + alvoNome + ' por ' + itemNome + '. Acordo atual: ' + acordo + '%, Paciencia: ' + paciencia + '%. ' +
          'Turno ' + turno + '/' + maxTurnos + '. Proposta do jogador: "' + proposta + '". ' +
          'Retorne APENAS JSON valido: {"fala":"reacao curta do personagem (max 145 chars)","dAcordo":22,"dPaciencia":-15,"proximas":["oferta 1","oferta 2","oferta 3"]}' +
          ' (dAcordo -10 a +35; dPaciencia -30 a +25; seja generoso com trunfos e criatividade).',
          'Personagem de negociacao em portugues. Responda SOMENTE JSON valido.'
        );
        if (token !== gameToken || !isGameActive()) return;
        const p = extrairJSONSeguro(raw);
        if (p && p.fala) {
          respTxt = String(p.fala).slice(0, 170);
          if (Number.isFinite(Number(p.dAcordo))) dAcordo = Math.max(-10, Math.min(38, Math.round(Number(p.dAcordo)) + (trunfoId ? 6 : 0)));
          if (Number.isFinite(Number(p.dPaciencia))) dPac = Math.max(-35, Math.min(25, Math.round(Number(p.dPaciencia))));
          if (Array.isArray(p.proximas) && p.proximas.length >= 2) {
            opcoesAtuais = p.proximas.slice(0, 3).map((x) => String(x).slice(0, 105));
          }
        }
      }

      acordo = Math.max(0, Math.min(100, acordo + dAcordo));
      paciencia = Math.max(0, Math.min(100, paciencia + dPac));
      falaAlvo = respTxt + ' (Acordo ' + (dAcordo >= 0 ? '+' : '') + dAcordo + '% · Paciência ' + (dPac >= 0 ? '+' : '') + dPac + '%)';
      playSfx(dAcordo >= 15 ? 'coin' : 'click');
      busy = false;

      if (acordo >= 100) {
        finalizarJogo('barganha', 'Barganha Impossível', true, { hap: 24, men: 22, ene: 5, hun: 3 },
          '🤝 Negócio Fechado!',
          'Você convenceu ' + alvoNome + ' no turno ' + turno + '/' + maxTurnos + '!\n' + falaAlvo,
          () => openGame('barganha'));
      } else if (paciencia <= 0) {
        finalizarJogo('barganha', 'Barganha Impossível', false, { hap: 10, men: 12, ene: 5, hun: 3 },
          '🚪 ' + alvoNome + ' perdeu a paciência!',
          'A negociação foi encerrada com ' + acordo + '% de acordo.\n' + falaAlvo,
          () => openGame('barganha'));
      } else if (turno >= maxTurnos) {
        const win = acordo >= 80;
        finalizarJogo('barganha', 'Barganha Impossível', win, { hap: 20, men: 18, ene: 5, hun: 3 },
          win ? '🤝 Acordo fechado no apito final!' : '😅 Faltou pouco para fechar!',
          'Acordo final: ' + acordo + '%\n' + falaAlvo, () => openGame('barganha'));
      } else {
        turno++;
        render();
      }
    }

    render();
  }

  // ============================================================
  // MÓDULO 19j: SOBREVIVÊNCIA 5 DIAS (8 LOCAIS · MOCHILA · IA + OFFLINE)
  // ============================================================
  const SOBREV_LOCAIS = [
    { id: 'ilha',     label: '🏝️ Ilha Deserta' },
    { id: 'neve',     label: '🏔️ Cabana na Neve' },
    { id: 'nave',     label: '🚀 Nave à Deriva' },
    { id: 'apagao',   label: '🌃 Apagão Urbano' },
    { id: 'deserto',  label: '🏜️ Deserto' },
    { id: 'selva',    label: '🌿 Selva Fechada' },
    { id: 'barco',    label: '⛵ Barco no Mar' }
  ];

  const SOBREV_ESTILOS = [
    { id: 'realista', label: '🧭 Realista' },
    { id: 'aventura', label: '🔥 Aventura' },
    { id: 'dramatico',label: '🌧️ Dramático' },
    { id: 'humor',    label: '😄 Humor Ácido' }
  ];

  const SOBREV_SUPRIMENTOS = [
    { id: 'agua',     label: '💧 Cantil de Água',  eff: { saude: 18, moral: 8,  rec: 15 } },
    { id: 'radio',    label: '📻 Rádio Sinal',     eff: { saude: 0,  moral: 24, rec: 10 } },
    { id: 'medkit',   label: '🩹 Kit Médico',      eff: { saude: 30, moral: 10, rec: 0  } },
    { id: 'bussola',  label: '🧭 Bússola',         eff: { saude: 8,  moral: 16, rec: 18 } },
    { id: 'fosforos', label: '🔥 Fósforos',        eff: { saude: 14, moral: 18, rec: 12 } },
    { id: 'corda',    label: '🪢 Corda Resistente',eff: { saude: 10, moral: 10, rec: 22 } }
  ];

  const SOBREV_DIAS_OFF = [
    {
      titulo: 'Dia 1 — Primeiro Abrigo',
      texto: 'A temperatura começou a cair rápido e o céu escureceu. Você precisa decidir a prioridade antes da noite.',
      opcoes: [
        { txt: '🏕️ Montar abrigo reforçado (-10 Rec, +15 Saúde)', eff: { saude: 15, moral: 6, rec: -10 } },
        { txt: '🔎 Explorar a região atrás de suprimentos (-12 Saúde, +22 Rec)', eff: { saude: -12, moral: 4, rec: 22 } },
        { txt: '🔥 Acender sinalizador para manter o ânimo (-8 Rec, +18 Moral)', eff: { saude: 2, moral: 18, rec: -8 } }
      ]
    },
    {
      titulo: 'Dia 2 — Tempestade Inesperada',
      texto: 'Ventos fortes ameaçam levar parte dos seus suprimentos guardados fora do abrigo.',
      opcoes: [
        { txt: '💪 Correr na chuva para salvar tudo (-16 Saúde, +16 Rec)', eff: { saude: -16, moral: 8, rec: 16 } },
        { txt: '🛡️ Ficar protegido e racionar o que sobrou (+8 Saúde, -15 Rec)', eff: { saude: 8, moral: -6, rec: -15 } },
        { txt: '🧩 Improvisar barreira usando estratégia (-4 Saúde, +6 Moral)', eff: { saude: -4, moral: 6, rec: -4 } }
      ]
    },
    {
      titulo: 'Dia 3 — Sinal no Horizonte',
      texto: 'Você avista um brilho distante — pode ser equipe de resgate ou apenas um reflexo enganoso.',
      opcoes: [
        { txt: '🏃 Subir ao ponto mais alto para sinalizar (-14 Saúde, +20 Moral)', eff: { saude: -14, moral: 20, rec: -8 } },
        { txt: '📦 Guardar energia e reforçar o acampamento (+12 Saúde, -6 Moral)', eff: { saude: 12, moral: -6, rec: -6 } },
        { txt: '🔎 Observar o padrão de luz com calma (+4 Moral, +8 Rec)', eff: { saude: 0, moral: 4, rec: 8 } }
      ]
    },
    {
      titulo: 'Dia 4 — Cansaço Acumulado',
      texto: 'Os estoques estão baixos e o cansaço começa a pesar nas decisões.',
      opcoes: [
        { txt: '🍽️ Fazer uma refeição completa (-16 Rec, +20 Saúde, +12 Moral)', eff: { saude: 20, moral: 12, rec: -16 } },
        { txt: '⚙️ Montar armadilha/coletor engenhoso (-8 Saúde, +22 Rec)', eff: { saude: -8, moral: 5, rec: 22 } },
        { txt: '😴 Tirar descanso estratégico (+14 Saúde, -10 Rec)', eff: { saude: 14, moral: 4, rec: -10 } }
      ]
    },
    {
      titulo: 'Dia 5 — Janela de Resgate!',
      texto: 'O som de motores ecoa ao longe! É sua única chance de chamar atenção antes que passem direto.',
      opcoes: [
        { txt: '🚨 Usar todos os recursos restantes no sinal gigante (-18 Rec, +25 Moral)', eff: { saude: -6, moral: 25, rec: -18 } },
        { txt: '🏃 Correr até a clareira principal (-15 Saúde, +18 Moral)', eff: { saude: -15, moral: 18, rec: -4 } },
        { txt: '🧭 Calcular o ponto exato de passagem (+6 Saúde, +10 Moral)', eff: { saude: 6, moral: 10, rec: -6 } }
      ]
    }
  ];

  function gameSobrevivencia() {
    gameTitle.textContent = '🆘 Sobrevivência (5 Dias)';
    renderGameSetup({
      subtitle: 'Escolha o ambiente e 3 suprimentos para aguentar até o resgate no Dia 5:',
      allowCustomTheme: true,
      customPlaceholder: 'Ex: Floresta Amazônica, Planeta Vermelho, Trem Congelado...',
      groups: [
        { key: 'local',   label: '🌍 Local do Imprevisto',        type: 'single', default: 'ilha',     options: SOBREV_LOCAIS },
        { key: 'estilo',  label: '🎬 Clima da História',          type: 'single', default: 'aventura', options: SOBREV_ESTILOS },
        { key: 'mochila', label: '🎒 Mochila (escolha 3 itens)',  type: 'multi',  max: 3, default: ['agua', 'medkit', 'radio'], options: SOBREV_SUPRIMENTOS.map((s) => ({ id: s.id, label: s.label })) }
      ],
      startLabel: '🆘 Iniciar Sobrevivência',
      onStart: (cfg) => iniciarPartidaSobrevivencia(cfg)
    });
  }

  async function iniciarPartidaSobrevivencia(cfg) {
    const token = ++gameToken;
    const locObj = SOBREV_LOCAIS.find((l) => l.id === cfg.local) || SOBREV_LOCAIS[0];
    const locNome = cfg.customTheme || locObj.label.replace(/^[^\s]+\s*/, '');
    const estObj = SOBREV_ESTILOS.find((e) => e.id === cfg.estilo) || SOBREV_ESTILOS[0];
    const usarIA = typeof SEI.askAI === 'function' && navigator.onLine;

    let dia = 1, saude = 75, moral = 70, rec = 65;
    const mochila = (cfg.mochila || ['agua', 'medkit', 'radio']).slice();
    let logDia = 'Você chegou em "' + locNome + '". Aguente 5 dias até o resgate!';
    let eventoAtual = null;

    async function gerarEventoDia(d) {
      if (usarIA) {
        const raw = await chamarIASegura(
          'Jogo de sobrevivencia em 5 dias. Local: "' + locNome + '". Tom: ' + estObj.label + '. Dia ' + d + '/5' + (d === 5 ? ' (DIA DO RESGATE!)' : '') + '. ' +
          'Status: Saude ' + saude + '%, Moral ' + moral + '%, Recursos ' + rec + '%. ' +
          'Crie 1 imprevisto curto com 3 escolhas balanceadas. Retorne APENAS JSON valido: ' +
          '{"titulo":"Dia ' + d + ' — ...","texto":"2 frases","opcoes":[{"txt":"acao 1","eff":{"saude":-10,"moral":12,"rec":15}},{"txt":"acao 2","eff":{"saude":12,"moral":-5,"rec":-12}},{"txt":"acao 3","eff":{"saude":-5,"moral":8,"rec":-5}}]}',
          'Narrador de sobrevivencia em portugues. Responda SOMENTE JSON valido.'
        );
        const p = extrairJSONSeguro(raw);
        if (p && p.texto && Array.isArray(p.opcoes) && p.opcoes.length >= 2) {
          return {
            titulo: String(p.titulo || ('Dia ' + d)).slice(0, 46),
            texto: String(p.texto).slice(0, 240),
            opcoes: p.opcoes.slice(0, 3).map((o) => ({
              txt: String((o && o.txt) || 'Agir').slice(0, 75),
              eff: {
                saude: Math.max(-24, Math.min(24, Number(o && o.eff && o.eff.saude) || 0)),
                moral: Math.max(-24, Math.min(24, Number(o && o.eff && o.eff.moral) || 0)),
                rec:   Math.max(-24, Math.min(24, Number(o && o.eff && o.eff.rec)   || 0))
              }
            }))
          };
        }
      }
      return SOBREV_DIAS_OFF[(d - 1) % SOBREV_DIAS_OFF.length];
    }

    async function carregarDia() {
      if (token !== gameToken || !isGameActive()) return;
      gameBody.innerHTML = '<div class="sei-pet-game-status">🧭 Amanhecendo o Dia ' + dia + '/5 em "' + locNome + '"...</div>';
      eventoAtual = await gerarEventoDia(dia);
      if (token !== gameToken || !isGameActive()) return;
      render();
    }

    function render() {
      gameBody.innerHTML = '';

      const hud = document.createElement('div');
      hud.className = 'sei-pet-hud-row';
      hud.innerHTML =
        '<span>📅 Dia ' + dia + '/5</span>' +
        '<span>❤️ ' + saude + '%</span>' +
        '<span>🙂 ' + moral + '%</span>' +
        '<span>📦 ' + rec + '%</span>';

      const logEl = document.createElement('div');
      logEl.className = 'sei-pet-hint';
      logEl.style.marginBottom = '6px';
      logEl.textContent = logDia;

      const box = document.createElement('div');
      box.className = 'sei-pet-quiz-question';
      box.textContent = eventoAtual.titulo + '\n\n' + eventoAtual.texto;

      const opts = document.createElement('div');
      opts.className = 'sei-pet-quiz-options';
      eventoAtual.opcoes.forEach((op) => {
        const b = document.createElement('button');
        b.type = 'button'; b.className = 'sei-pet-quiz-option';
        b.textContent = '👉 ' + op.txt;
        b.onclick = () => {
          saude = Math.max(0, Math.min(100, saude + op.eff.saude));
          moral = Math.max(0, Math.min(100, moral + op.eff.moral));
          rec   = Math.max(0, Math.min(100, rec   + op.eff.rec));
          logDia = 'Dia ' + dia + ': Saúde ' + (op.eff.saude >= 0 ? '+' : '') + op.eff.saude + ' · Moral ' + (op.eff.moral >= 0 ? '+' : '') + op.eff.moral + ' · Rec ' + (op.eff.rec >= 0 ? '+' : '') + op.eff.rec;
          playSfx('click');

          if (saude <= 0 || moral <= 0 || rec <= 0) {
            const causa = saude <= 0 ? 'Saúde' : (moral <= 0 ? 'Moral' : 'Recursos');
            finalizarJogo('sobrevivencia', 'Sobrevivência 5 Dias', false, { hap: 12, men: 16, ene: 7, hun: 5 },
              '💀 Não resistiu no Dia ' + dia + '/5!',
              causa + ' chegou a 0% em "' + locNome + '".\n' + logDia, () => openGame('sobrevivencia'));
            return;
          }
          if (dia >= 5) {
            finalizarJogo('sobrevivencia', 'Sobrevivência 5 Dias', true, { hap: 28, men: 24, ene: 7, hun: 5 },
              '🚁 Resgatado com sucesso no Dia 5!',
              'Local: ' + locNome + '\n❤️ ' + saude + '% · 🙂 ' + moral + '% · 📦 ' + rec + '%', () => openGame('sobrevivencia'));
            return;
          }
          dia++;
          carregarDia();
        };
        opts.appendChild(b);
      });

      gameBody.append(hud, logEl, box, opts);

      if (mochila.length) {
        const mRow = document.createElement('div');
        mRow.style.cssText = 'display:flex;gap:6px;flex-wrap:wrap;margin-top:8px;';
        mochila.forEach((sid, idx) => {
          const def = SOBREV_SUPRIMENTOS.find((x) => x.id === sid);
          if (!def) return;
          const bm = document.createElement('button');
          bm.type = 'button'; bm.className = 'sei-pet-shop-btn';
          bm.textContent = '🎒 ' + def.label;
          bm.onclick = () => {
            mochila.splice(idx, 1);
            saude = Math.min(100, saude + def.eff.saude);
            moral = Math.min(100, moral + def.eff.moral);
            rec   = Math.min(100, rec   + def.eff.rec);
            logDia = '🎒 Usou ' + def.label + '! (+❤️' + def.eff.saude + ' +🙂' + def.eff.moral + ' +📦' + def.eff.rec + ')';
            playSfx('heal');
            render();
          };
          mRow.appendChild(bm);
        });
        gameBody.appendChild(mRow);
      }
    }

    carregarDia();
  }

  // ============================================================
  // MÓDULO 19k: PICTIONARY / DESCREVA E ADIVINHE (10 TEMAS + SETUP)
  // ============================================================
  const PICT_TEMAS = [
    { id: 'nota',       label: '📝 Da Minha Nota' },
    { id: 'tecnologia', label: '💻 Tecnologia' },
    { id: 'cinema',     label: '🎬 Cinema & Séries' },
    { id: 'ciencias',   label: '🔬 Ciências' },
    { id: 'historia',   label: '📜 História' },
    { id: 'gastronomia',label: '🍕 Gastronomia' },
    { id: 'viagens',    label: '✈️ Viagens & Lugares' },
    { id: 'cotidiano',  label: '🏠 Cotidiano' },
    { id: 'mitologia',  label: '⚡ Mitologia' }
  ];

  const PICT_ESTILOS = [
    { id: 'classico',   label: '🎯 Clássico' },
    { id: 'poetico',    label: '🌙 Poético' },
    { id: 'ironico',    label: '😏 Irônico' },
    { id: 'desafiador', label: '🔥 Desafiador' }
  ];

  const PICT_AJUDAS = [
    { id: 'cortar2',    label: '✂️ Eliminar 2 Opções' },
    { id: 'pista_extra',label: '💡 Pista Extra da IA' }
  ];

  const PICT_BANCO_OFF = [
    { tema: 'tecnologia', pistas: ['Vive no seu bolso mas conecta o mundo inteiro.', 'Tem bateria, tela sensível ao toque e milhares de apps.', 'Antigamente servia quase só para fazer ligações.'], opcoes: ['Smartphone', 'Televisor', 'Roteador', 'Pendrive'], a: 0 },
    { tema: 'gastronomia', pistas: ['Começa como grão torrado e aromático.', 'É o combustível favorito de quem estuda de madrugada.', 'Pode ser servido expresso, coado ou com leite.'], opcoes: ['Chá Verde', 'Café', 'Suco de Uva', 'Cacau em Pó'], a: 1 },
    { tema: 'ciencias', pistas: ['É invisível a olho nu, mas segura planetas em órbita.', 'Faz uma maçã cair sempre em direção ao chão.', 'Foi descrita matematicamente por Isaac Newton.'], opcoes: ['Magnetismo', 'Eletricidade', 'Gravidade', 'Refração'], a: 2 },
    { tema: 'viagens', pistas: ['Tem agulha que gira livremente sem usar pilha.', 'Ajudou navegadores a cruzar oceanos inteiros.', 'Sempre aponta na direção do Norte magnético.'], opcoes: ['Ampulheta', 'Telescópio', 'Bússola', 'Barômetro'], a: 2 },
    { tema: 'cotidiano', pistas: ['Você abre quando o céu escurece e fecha ao entrar em casa.', 'Tem varetas dobráveis e tecido impermeável.', 'Costuma ser esquecido no ônibus nos dias de sol.'], opcoes: ['Guarda-chuva', 'Mochila', 'Cortina', 'Barraca'], a: 0 },
    { tema: 'mitologia', pistas: ['É um cavalo branco com asas imponentes.', 'Pertence às lendas da Grécia Antiga.', 'Costuma simbolizar inspiração e voo livre.'], opcoes: ['Centauro', 'Pégaso', 'Minotauro', 'Grifo'], a: 1 }
  ];

  function gamePictionary() {
    gameTitle.textContent = '✍️ Pictionary AIPIM';
    const nota = getCurrentNoteSafe();
    const temNota = Boolean(nota && String(nota.content || '').trim().length >= 50);

    renderGameSetup({
      subtitle: 'O AIPIM dá 3 pistas graduais sem dizer a palavra — adivinhe o conceito:',
      allowCustomTheme: true,
      customPlaceholder: 'Ex: Jogos Retrô, Futebol, Música Brasileira...',
      groups: [
        { key: 'tema',   label: '🎨 Tema do Desafio',  type: 'single', default: temNota ? 'nota' : 'tecnologia', options: PICT_TEMAS },
        { key: 'estilo', label: '🗣️ Estilo das Dicas', type: 'single', default: 'classico', options: PICT_ESTILOS },
        { key: 'ajuda',  label: '🧰 Ajuda Especial',   type: 'single', default: 'cortar2',  options: PICT_AJUDAS }
      ],
      startLabel: '✍️ Começar Pictionary',
      onStart: (cfg) => iniciarPartidaPictionary(cfg)
    });
  }

  async function iniciarPartidaPictionary(cfg) {
    const token = ++gameToken;
    const nota = getCurrentNoteSafe();
    const temaObj = PICT_TEMAS.find((t) => t.id === cfg.tema) || PICT_TEMAS[0];
    const estObj = PICT_ESTILOS.find((e) => e.id === cfg.estilo) || PICT_ESTILOS[0];
    const temaNome = cfg.customTheme
      ? cfg.customTheme
      : (cfg.tema === 'nota' && nota && nota.title ? ('Nota: ' + nota.title) : temaObj.label.replace(/^[^\s]+\s*/, ''));
    const usarIA = typeof SEI.askAI === 'function' && navigator.onLine;

    gameBody.innerHTML = '<div class="sei-pet-game-status">✍️ Preparando pistas (' + temaNome + ')...</div>';

    let item = null;
    if (usarIA) {
      const notaCtx = (cfg.tema === 'nota' && nota && nota.content) ? (' Use um conceito central desta nota: ' + String(nota.content).slice(0, 700)) : '';
      const raw = await chamarIASegura(
        'Crie 1 desafio de Pictionary/Adivinhacao em portugues. Tema: "' + temaNome + '". Estilo das pistas: ' + estObj.label + '.' + notaCtx +
        ' Escolha 1 conceito secreto e escreva 3 pistas progressivas (da mais dificil a mais clara, SEM citar a palavra) + 4 opcoes (1 certa + 3 distratores). ' +
        'Retorne APENAS JSON valido: {"pistas":["pista 1","pista 2","pista 3"],"opcoes":["A","B","C","D"],"a":0,"extra":"4a pista de emergencia"}',
        'Criador de jogos de adivinhacao em portugues. Responda SOMENTE JSON valido.'
      );
      if (token !== gameToken || !isGameActive()) return;
      const p = extrairJSONSeguro(raw);
      if (p && Array.isArray(p.pistas) && p.pistas.length >= 2 && Array.isArray(p.opcoes) && p.opcoes.length === 4) {
        item = {
          pistas: p.pistas.slice(0, 3).map((x) => String(x).slice(0, 140)),
          opcoes: p.opcoes.slice(0, 4).map((x) => String(x).slice(0, 50)),
          a: Math.max(0, Math.min(3, Number(p.a) || 0)),
          extra: String(p.extra || 'Releia a 3ª pista com atenção!').slice(0, 140)
        };
      }
    }
    if (!item) {
      const m = PICT_BANCO_OFF.find((x) => x.tema === cfg.tema);
      item = Object.assign({ extra: 'Pense no objeto mais ligado ao tema "' + temaNome + '"!' }, m || PICT_BANCO_OFF[Math.floor(Math.random() * PICT_BANCO_OFF.length)]);
    }

    let pistasVisiveis = 1;
    let ajudaUsada = false;
    let pistaExtraVisivel = false;
    const ocultas = new Set();

    function render() {
      gameBody.innerHTML = '';

      const hud = document.createElement('div');
      hud.className = 'sei-pet-hud-row';
      hud.innerHTML = '<span>🎨 ' + temaNome.slice(0, 18) + '</span><span>Pistas: ' + pistasVisiveis + '/' + item.pistas.length + '</span>';

      const box = document.createElement('div');
      box.className = 'sei-pet-quiz-question';
      let txt = item.pistas.slice(0, pistasVisiveis).map((p, i) => '💡 Pista ' + (i + 1) + ': ' + p).join('\n\n');
      if (pistaExtraVisivel) txt += '\n\n✨ Pista Extra: ' + item.extra;
      box.textContent = txt;

      const ctrlRow = document.createElement('div');
      ctrlRow.style.cssText = 'display:flex;gap:6px;flex-wrap:wrap;margin-bottom:8px;';
      if (pistasVisiveis < item.pistas.length) {
        const bMore = document.createElement('button');
        bMore.type = 'button'; bMore.className = 'sei-pet-shop-btn';
        bMore.textContent = '➕ Revelar Pista ' + (pistasVisiveis + 1);
        bMore.onclick = () => { pistasVisiveis++; playSfx('click'); render(); };
        ctrlRow.appendChild(bMore);
      }
      if (!ajudaUsada) {
        const defAj = PICT_AJUDAS.find((a) => a.id === cfg.ajuda) || PICT_AJUDAS[0];
        const bHelp = document.createElement('button');
        bHelp.type = 'button'; bHelp.className = 'sei-pet-shop-btn prim';
        bHelp.textContent = defAj.label;
        bHelp.onclick = () => {
          ajudaUsada = true;
          playSfx('idea');
          if (cfg.ajuda === 'cortar2') {
            const erradas = [0, 1, 2, 3].filter((i) => i !== item.a).sort(() => Math.random() - 0.5);
            ocultas.add(erradas[0]); ocultas.add(erradas[1]);
          } else {
            pistaExtraVisivel = true;
          }
          render();
        };
        ctrlRow.appendChild(bHelp);
      }

      const opts = document.createElement('div');
      opts.className = 'sei-pet-quiz-options';
      item.opcoes.forEach((op, idx) => {
        const b = document.createElement('button');
        b.type = 'button'; b.className = 'sei-pet-quiz-option';
        b.disabled = ocultas.has(idx);
        b.textContent = ocultas.has(idx) ? '✂️ (Eliminada)' : ('🎯 ' + op);
        b.onclick = () => {
          const acertou = idx === item.a;
          finalizarJogo('pictionary', 'Pictionary', acertou, { hap: 20, men: 24, ene: 5, hun: 3 },
            acertou ? '🎉 Acertou com ' + pistasVisiveis + ' pista(s)!' : '😅 Não era essa!',
            'Resposta certa: ' + item.opcoes[item.a], () => openGame('pictionary'));
        };
        opts.appendChild(b);
      });

      gameBody.append(hud, box, ctrlRow, opts);
    }

    render();
  }

  // ============================================================
  // MÓDULO 19l: CHARADA DIÁRIA & TREINO LIVRE (8 TEMAS + SETUP)
  // ============================================================
  const CHARADA_TEMAS = [
    { id: 'classico',   label: '🏺 Clássico' },
    { id: 'logica',     label: '🧩 Lógica Pura' },
    { id: 'palavras',   label: '🔤 Jogos de Palavras' },
    { id: 'natureza',   label: '🌿 Natureza' },
    { id: 'tecnologia', label: '💻 Tecnologia' },
    { id: 'cotidiano',  label: '🏠 Cotidiano' },
    { id: 'nota',       label: '📝 Da Minha Nota' }
  ];

  const CHARADA_ESTILOS = [
    { id: 'esfinge',    label: '🦁 Esfinge Misteriosa' },
    { id: 'humorado',   label: '😄 Bem-Humorado' },
    { id: 'dificil',    label: '🔥 Difícil' }
  ];

  const CHARADA_BANCO_OFF = [
    { tema: 'classico', q: 'Quanto mais você tira de mim, maior eu fico. O que sou?', o: ['Um buraco', 'Uma vela', 'Um balão', 'Uma nuvem'], a: 0, dica: 'Pense em cavar na areia.' },
    { tema: 'natureza', q: 'Tenho cidades mas não tenho casas, tenho montanhas mas não tenho árvores, tenho água mas não tenho peixes.', o: ['Um sonho', 'Um mapa', 'Um espelho', 'Um aquário'], a: 1, dica: 'Você usa para se localizar.' },
    { tema: 'cotidiano', q: 'Tenho chaves mas não abro fechaduras; tenho espaço mas não tenho sala; você pode entrar mas não sai por mim.', o: ['Um teclado', 'Um piano', 'Um carro', 'Um armário'], a: 0, dica: 'Está na sua frente no computador.' },
    { tema: 'logica', q: 'O que é que pertence totalmente a você, mas as outras pessoas usam muito mais do que você mesmo?', o: ['Seu celular', 'Seu tempo', 'Seu nome', 'Sua sombra'], a: 2, dica: 'Quando te chamam na rua.' },
    { tema: 'palavras', q: 'O que tem no meio do começo, no fim do tempo e duas vezes no momento?', o: ['A letra M', 'Um segundo', 'O relógio', 'O silêncio'], a: 0, dica: 'Olhe para a grafia das palavras.' },
    { tema: 'tecnologia', q: 'Posso viajar pelo mundo inteiro em segundos, mas nunca saio do meu canto.', o: ['Um e-mail', 'Um selo postal', 'Um avião', 'Uma antena'], a: 1, dica: 'Fica colado no canto do envelope.' }
  ];

  function gameCharada() {
    gameTitle.textContent = '🧩 Charada do AIPIM';
    const jaFezHoje = state.lastRiddleDate === hojeStr();

    renderGameSetup({
      subtitle: jaFezHoje
        ? '✅ Bônus diário de hoje já foi garantido! Jogue em modo Treino:'
        : '🌟 Bônus Diário disponível (+5 🪙 extra ao acertar hoje!):',
      allowCustomTheme: true,
      customPlaceholder: 'Ex: Astronomia, Música, Animais...',
      groups: [
        { key: 'tema',   label: '🎭 Tema da Charada',  type: 'single', default: 'classico', options: CHARADA_TEMAS },
        { key: 'estilo', label: '🗣️ Estilo do Enigma', type: 'single', default: 'esfinge',  options: CHARADA_ESTILOS },
        {
          key: 'modo',
          label: '🏆 Modo',
          type: 'single',
          default: jaFezHoje ? 'treino' : 'diario',
          options: [
            { id: 'diario', label: jaFezHoje ? '✅ Diário (feito)' : '🌟 Desafio Diário (+5 🪙)' },
            { id: 'treino', label: '🔁 Treino Livre' }
          ]
        }
      ],
      startLabel: '🧩 Decifrar Charada',
      onStart: (cfg) => iniciarPartidaCharada(cfg)
    });
  }

  async function iniciarPartidaCharada(cfg) {
    const token = ++gameToken;
    const nota = getCurrentNoteSafe();
    const temaObj = CHARADA_TEMAS.find((t) => t.id === cfg.tema) || CHARADA_TEMAS[0];
    const estObj = CHARADA_ESTILOS.find((e) => e.id === cfg.estilo) || CHARADA_ESTILOS[0];
    const temaNome = cfg.customTheme
      ? cfg.customTheme
      : (cfg.tema === 'nota' && nota && nota.title ? ('Nota: ' + nota.title) : temaObj.label.replace(/^[^\s]+\s*/, ''));
    const usarIA = typeof SEI.askAI === 'function' && navigator.onLine;

    gameBody.innerHTML = '<div class="sei-pet-game-status">🦁 Elaborando charada (' + temaNome + ')...</div>';

    let ch = null;
    if (usarIA) {
      const notaCtx = (cfg.tema === 'nota' && nota && nota.content) ? (' Inspire-se nesta nota: ' + String(nota.content).slice(0, 600)) : '';
      const raw = await chamarIASegura(
        'Crie 1 charada inteligente e justa em portugues. Tema: "' + temaNome + '". Estilo: ' + estObj.label + '.' + notaCtx +
        ' Retorne APENAS JSON valido: {"q":"enigma curto","o":["op1","op2","op3","op4"],"a":0,"dica":"dica sutil sem entregar"}',
        'Mestre de charadas em portugues. Responda SOMENTE JSON valido.'
      );
      if (token !== gameToken || !isGameActive()) return;
      const p = extrairJSONSeguro(raw);
      if (p && p.q && Array.isArray(p.o) && p.o.length === 4) {
        ch = {
          q: String(p.q).slice(0, 220),
          o: p.o.slice(0, 4).map((x) => String(x).slice(0, 55)),
          a: Math.max(0, Math.min(3, Number(p.a) || 0)),
          dica: String(p.dica || 'Leia cada palavra com duplo sentido.').slice(0, 110)
        };
      }
    }
    if (!ch) {
      const m = CHARADA_BANCO_OFF.find((x) => x.tema === cfg.tema);
      ch = m || CHARADA_BANCO_OFF[Math.floor(Math.random() * CHARADA_BANCO_OFF.length)];
    }

    let dicaAberta = false;

    function render() {
      gameBody.innerHTML = '';

      const box = document.createElement('div');
      box.className = 'sei-pet-quiz-question';
      box.textContent = '🧩 ' + ch.q + (dicaAberta ? ('\n\n💡 Dica: ' + ch.dica) : '');

      const dicaBtn = document.createElement('button');
      dicaBtn.type = 'button'; dicaBtn.className = 'sei-pet-shop-btn';
      dicaBtn.style.marginBottom = '8px';
      dicaBtn.textContent = dicaAberta ? '💡 Dica aberta' : '💡 Ver Dica';
      dicaBtn.disabled = dicaAberta;
      dicaBtn.onclick = () => { dicaAberta = true; playSfx('idea'); render(); };

      const opts = document.createElement('div');
      opts.className = 'sei-pet-quiz-options';
      ch.o.forEach((op, i) => {
        const b = document.createElement('button');
        b.type = 'button'; b.className = 'sei-pet-quiz-option';
        b.textContent = '• ' + op;
        b.onclick = () => {
          const acertou = i === ch.a;
          let extra = 'Resposta: ' + ch.o[ch.a];
          if (acertou && cfg.modo === 'diario' && state.lastRiddleDate !== hojeStr()) {
            state.lastRiddleDate = hojeStr();
            ganharMoedas(5, true);
            extra += '\n🌟 Bônus Diário: +5 🪙 extra!';
          }
          finalizarJogo('riddle', 'Charada', acertou, { hap: 20, men: 26, ene: 5, hun: 3 },
            acertou ? '🦁 Charada decifrada!' : '🦁 A Esfinge venceu desta vez!',
            extra, () => openGame('riddle'));
        };
        opts.appendChild(b);
      });

      gameBody.append(box, dicaBtn, opts);
    }

    render();
  }

  // ============================================================
  // MÓDULO 19z: CATÁLOGO UNIFICADO DOS 34 JOGOS + BANCO IA 5 DIAS
  // ============================================================
  const CATALOGO_JOGOS = [
    // --- IA Interativos com Setup (9 jogos · células 19d–19l) ---
    { id: 'rpg',           cat: 'ia',      ic: '📖', nome: 'Micro-RPG Roguelite', desc: 'Setup, HP, d20, Skills e Chefe', fn: gameRPG },
    { id: 'detetive',      cat: 'ia',      ic: '🕵️', nome: 'Detetive de Bolso',   desc: '10 locais, 3–4 suspeitos e pistas', fn: gameDetetive },
    { id: 'tribunal',      cat: 'ia',      ic: '⚖️', nome: 'Tribunal do AIPIM',   desc: 'Defesa/Promotoria + Veredito', fn: gameTribunal },
    { id: 'salafuga',      cat: 'ia',      ic: '🚪', nome: 'Sala de Fuga',        desc: 'Escape Room com ferramentas', fn: gameSalaFuga },
    { id: 'reino',         cat: 'ia',      ic: '👑', nome: 'Gestão de Reino',     desc: '4 barras estilo Reigns + 3ª via', fn: gameReino },
    { id: 'barganha',      cat: 'ia',      ic: '🤝', nome: 'Barganha Impossível', desc: 'Negocie antes da paciência zerar', fn: gameBarganha },
    { id: 'sobrevivencia', cat: 'ia',      ic: '🆘', nome: 'Sobrevivência 5d',    desc: 'Mochila limitada até o resgate', fn: gameSobrevivencia },
    { id: 'pictionary',    cat: 'ia',      ic: '✍️', nome: 'Pictionary',          desc: '3 pistas progressivas por tema', fn: gamePictionary },
    { id: 'riddle',        cat: 'ia',      ic: '🧩', nome: 'Charada Diária',      desc: 'Enigma diário (+5 🪙) ou treino', fn: gameCharada },

    // --- Híbridos com Banco Renovável por IA 5 dias (6 jogos · 17a/17b) ---
    { id: 'quiz',          cat: 'hibridos',ic: '❓', nome: 'Quizz AIPIM',         desc: 'Nota aberta, Banco IA ou Geral', fn: gameQuiz },
    { id: 'conexoes',      cat: 'hibridos',ic: '🧩', nome: 'Conexões (4×4)',      desc: 'Agrupe 16 palavras em 4 temas', fn: gameConexoes },
    { id: 'cartas',        cat: 'hibridos',ic: '🃏', nome: 'Duelo de Cartas',     desc: 'Usa suas 5 Skills + Banco IA', fn: gameDueloCartas },
    { id: 'hangman',       cat: 'notas',   ic: '🪢', nome: 'Forca',               desc: 'Nota aberta ou Banco IA 5d', fn: gameHangman },
    { id: 'anagram',       cat: 'notas',   ic: '🔀', nome: 'Palavras',            desc: 'Desembaralhe termos da nota/IA', fn: gameAnagram },
    { id: 'wordsearch',    cat: 'notas',   ic: '🔤', nome: 'Caça-Palavras',       desc: 'Grade 10×10 das notas/Banco IA', fn: gameWordSearch },

    // --- Arcades Procedurais (9 jogos · 19a/19b) ---
    { id: 'tetris',        cat: 'arcade',  ic: '🟦', nome: 'Tetris Pixel',        desc: 'Peça fantasma + hard drop touch', fn: gameTetris },
    { id: 'pacman',        cat: 'arcade',  ic: '👻', nome: 'Pac-Man Procedural',  desc: 'Contínuo, swipe e novo mapa/fase', fn: gamePacman },
    { id: 'flappy',        cat: 'arcade',  ic: '🐤', nome: 'Flappy Procedural',   desc: 'Ondas, canos móveis e 4 biomas', fn: gameFlappy },
    { id: 'snake',         cat: 'arcade',  ic: '🐍', nome: 'Cobrinha Procedural', desc: 'Obstáculos, fruta ouro e swipe', fn: gameSnake },
    { id: 'breakout',      cat: 'arcade',  ic: '🧱', nome: 'Quebra-Blocos',       desc: 'Fases simétricas e power-ups', fn: gameBreakout },
    { id: 'jumper',        cat: 'arcade',  ic: '⬆️', nome: 'Salto Pixel',         desc: 'Suba plataformas com o AIPIM', fn: gameJumper },
    { id: 'invaders',      cat: 'arcade',  ic: '👾', nome: 'Invasores Pixel',     desc: 'Ondas espaciais com auto-tiro', fn: gameInvaders },
    { id: 'maze',          cat: 'arcade',  ic: '🧭', nome: 'Labirinto Nebuloso',  desc: 'Névoa DFS: ache a chave e saia', fn: gameMaze },
    { id: 'reaction',      cat: 'arcade',  ic: '⚡', nome: 'Teste de Reflexo',    desc: 'Meça sua reação em milissegundos', fn: gameReaction },

    // --- Lógica Pura & Pixel Art (7 jogos · 18a/18b) ---
    { id: 'picross',       cat: 'logica',  ic: '🎨', nome: 'Picross (5×5)',       desc: 'Lógica que revela desenhos pixel', fn: gamePicross },
    { id: 'sudoku',        cat: 'logica',  ic: '♾️', nome: 'Sudoku',              desc: 'Tabuleiro 9×9 válido e rápido', fn: gameSudoku },
    { id: '2048',          cat: 'logica',  ic: '🔢', nome: '2048',                desc: 'Alto contraste + swipe touch', fn: game2048 },
    { id: 'minesweeper',   cat: 'logica',  ic: '💣', nome: 'Campo Minado',        desc: '8×8 com 1º toque sempre seguro', fn: gameMinesweeper },
    { id: 'lightsout',     cat: 'logica',  ic: '💡', nome: 'Lights Out',          desc: 'Apague todas as luzes 5×5', fn: gameLightsOut },
    { id: 'memory',        cat: 'logica',  ic: '🃏', nome: 'Memória',             desc: 'Encontre os 8 pares de cartas', fn: gameMemory },
    { id: 'simon',         cat: 'logica',  ic: '🎵', nome: 'Memória Sonora',      desc: 'Repita as cores e tons 8-bit', fn: gameSimon },

    // --- Mesa & Social (3 jogos · 19c) ---
    { id: 'rps',           cat: 'social',  ic: '✊', nome: 'Pedra-Papel-Tesoura', desc: 'Arena VS animada + trapaça', fn: gameRPS },
    { id: 'ttt',           cat: 'social',  ic: '⭕', nome: 'Jogo da Velha',       desc: 'Clássico 3×3 (Oráculo IA opc.)', fn: gameTicTacToe },
    { id: 'guessnum',      cat: 'social',  ic: '🔮', nome: 'Adivinhe o Nº',       desc: 'Termômetro quente/frio (1–100)', fn: gameGuessNum }
  ];

  let gameCatAtual = 'todos';
  let gameSearchTerm = '';

  function openGame(gameId) {
    const check = checkCanInteract('game');
    if (!check.ok) {
      SEI.notify(check.msg);
      say(check.msg, 2800);
      return;
    }
    const item = CATALOGO_JOGOS.find((g) => g.id === gameId);
    if (!item || typeof item.fn !== 'function') return;

    if (gameCleanup) { try { gameCleanup(); } catch (e) {} gameCleanup = null; }
    ++gameToken;
    modalBg.hidden = true;
    closePetMenu();
    gameBody.innerHTML = '';
    gameModal.hidden = false;
    item.fn();
  }

  function renderCatalogoJogos() {
    const pJogos = panels.jogos;
    if (!pJogos) return;
    pJogos.innerHTML = '';

    // 1. Barra de Status do Banco IA Renovável (5 dias)
    const stBank = typeof getStatusBancoJogos === 'function' ? getStatusBancoJogos() : null;
    if (stBank) {
      const bankBar = document.createElement('div');
      bankBar.className = 'sei-pet-bank-bar';
      const bTxt = document.createElement('div');
      bTxt.innerHTML = '<strong>📦 Banco IA (5d):</strong> ' + stBank.diasAtivos + '/' + stBank.maxDias + ' dia(s) · ' +
        stBank.palavras + ' pal · ' + stBank.quiz + ' quiz · ' + stBank.conexoes + ' con · ' + stBank.cartas + ' cart';
      const bRef = document.createElement('button');
      bRef.type = 'button';
      bRef.className = 'sei-pet-shop-btn';
      bRef.textContent = '🔄 Renovar';
      bRef.onclick = async () => {
        bRef.disabled = true; bRef.textContent = '⏳...';
        const res = await renovarBancoJogosIA(true);
        SEI.notify(res.msg);
        renderCatalogoJogos();
      };
      bankBar.append(bTxt, bRef);
      pJogos.appendChild(bankBar);
    }

    // 2. Busca rápida no catálogo (34 jogos)
    const searchInp = document.createElement('input');
    searchInp.type = 'text';
    searchInp.value = gameSearchTerm;
    searchInp.placeholder = '🔎 Buscar entre os ' + CATALOGO_JOGOS.length + ' jogos (ex: tetris, detetive, rpg)...';
    searchInp.style.cssText = 'width:100%;padding:7px 9px;border-radius:8px;border:1px solid var(--border);background:var(--bg);color:var(--text);font-size:12px;margin-bottom:8px;box-sizing:border-box;';
    searchInp.oninput = () => { gameSearchTerm = searchInp.value; renderGrid(); };
    pJogos.appendChild(searchInp);

    // 3. Filtros de Categoria
    const catBar = document.createElement('div');
    catBar.className = 'sei-pet-game-cat';
    const CATS = [
      { id: 'todos',    lbl: '🎮 Todos (' + CATALOGO_JOGOS.length + ')' },
      { id: 'ia',       lbl: '🤖 IA + Setup (9)' },
      { id: 'arcade',   lbl: '🕹️ Procedurais (9)' },
      { id: 'logica',   lbl: '🧩 Lógica (7)' },
      { id: 'hibridos', lbl: '📦 Banco IA (3)' },
      { id: 'notas',    lbl: '📝 Notas (3)' },
      { id: 'social',   lbl: '🤝 Social (3)' }
    ];
    CATS.forEach((c) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'chip' + (gameCatAtual === c.id ? ' ativo' : '');
      b.textContent = c.lbl;
      b.onclick = () => { gameCatAtual = c.id; renderCatalogoJogos(); };
      catBar.appendChild(b);
    });
    pJogos.appendChild(catBar);

    const grid = document.createElement('div');
    grid.className = 'sei-pet-games-grid';
    pJogos.appendChild(grid);

    function renderGrid() {
      grid.innerHTML = '';
      const q = gameSearchTerm.trim().toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
      const filtrados = CATALOGO_JOGOS.filter((g) => {
        if (gameCatAtual !== 'todos' && g.cat !== gameCatAtual) return false;
        if (!q) return true;
        const hay = (g.nome + ' ' + g.desc + ' ' + g.id).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
        return hay.includes(q);
      });

      if (!filtrados.length) {
        const empty = document.createElement('div');
        empty.className = 'sei-pet-hint';
        empty.style.cssText = 'grid-column:1/-1;text-align:center;padding:14px;';
        empty.textContent = 'Nenhum jogo encontrado para "' + gameSearchTerm + '".';
        grid.appendChild(empty);
        return;
      }

      filtrados.forEach((g) => {
        const card = document.createElement('button');
        card.type = 'button';
        card.className = 'sei-pet-game-card';
        const vencido = (state.wonGames || []).includes(g.id) ? ' ✅' : '';
        card.innerHTML =
          '<span class="icone">' + g.ic + '</span>' +
          '<span class="nome">' + g.nome + vencido + '</span>' +
          '<span class="desc">' + g.desc + '</span>';
        card.onclick = () => openGame(g.id);
        grid.appendChild(card);
      });
    }

    renderGrid();
  }

  // ============================================================
  // MÓDULO 20: SKILLS (1–10), FASES DE VIDA, CLIMA E RELATO OFFLINE
  // ============================================================
  const SKILLS_META = [
    { id: 'erudicao',  icon: '📚', label: 'Erudição',  cor: '#10b981', titulo: 'Sábio' },
    { id: 'logica',    icon: '🧩', label: 'Lógica',    cor: '#38bdf8', titulo: 'Estrategista' },
    { id: 'musica',    icon: '🎸', label: 'Música',    cor: '#a78bfa', titulo: 'Virtuoso' },
    { id: 'carisma',   icon: '💬', label: 'Carisma',   cor: '#f472b6', titulo: 'Carismático' },
    { id: 'agilidade', icon: '⚡', label: 'Agilidade', cor: '#f59e0b', titulo: 'Ágil' }
  ];

  // Limites acumulados de XP para níveis 1..10
  const SKILL_THRESHOLDS = [0, 25, 60, 110, 175, 260, 365, 490, 640, 820];

  function getSkillInfo(id) {
    const xp = Math.max(0, Number((state.skills && state.skills[id]) || 0));
    let level = 1;
    for (let i = 1; i < SKILL_THRESHOLDS.length; i++) {
      if (xp >= SKILL_THRESHOLDS[i]) level = i + 1;
    }
    const base = SKILL_THRESHOLDS[level - 1] || 0;
    const next = SKILL_THRESHOLDS[level] || SKILL_THRESHOLDS[SKILL_THRESHOLDS.length - 1];
    const pct = level >= 10 ? 100 : Math.min(100, Math.round(((xp - base) / Math.max(1, next - base)) * 100));
    const meta = SKILLS_META.find((s) => s.id === id) || SKILLS_META[0];
    return { id, level, xp, nextXp: next, pct, meta };
  }

  function addSkillXP(id, amount) {
    if (!state.skills) state.skills = { erudicao: 0, logica: 0, musica: 0, carisma: 0, agilidade: 0 };
    if (!(id in state.skills)) return;
    const antes = getSkillInfo(id).level;
    let ganho = Math.max(1, Math.round(Number(amount) || 0));
    if (state.likes && getAtividadeGosto(state.likes.favActivity).skill === id) {
      ganho = Math.round(ganho * 1.25);
    }
    state.skills[id] = (Number(state.skills[id]) || 0) + ganho;
    const depois = getSkillInfo(id);
    if (depois.level > antes) {
      const premio = 4 + depois.level;
      ganharMoedas(premio, true);
      playSfx('win');
      const msg = '🎉 ' + state.name + ' subiu ' + depois.meta.icon + ' ' + depois.meta.label + ' para Nv ' + depois.level + '! (+' + premio + ' 🪙)';
      registrarEventoDiario('skill', 4, msg);
      if (typeof SEI.notify === 'function') SEI.notify(msg);
      if (typeof say === 'function' && state.visible && !state.sleeping) say(msg, 3800);
    }
  }

  function getTopSkill() {
    let best = null;
    for (const sk of SKILLS_META) {
      const info = getSkillInfo(sk.id);
      if (!best || info.xp > best.xp) best = info;
    }
    return best;
  }

  function resumoSkillsIA() {
    return SKILLS_META.map((s) => s.label + ' Nv' + getSkillInfo(s.id).level).join(', ');
  }

  // Fases de Vida (Tamagotchi / Sims): Filhote -> Jovem -> Adulto -> Forma Mestre
  function getFaseVida() {
    const dias = idadeEmDias();
    const top = getTopSkill();
    const maxLv = top ? top.level : 1;
    if (dias >= 15 || maxLv >= 8) {
      return { id: 'mestre', label: '👑 Mestre ' + (top ? top.meta.titulo : ''), scale: 1, badgeColor: top ? top.meta.cor : '#facc15' };
    }
    if (dias >= 7 || maxLv >= 5) {
      return { id: 'adulto', label: '🌳 Adulto', scale: 1, badgeColor: null };
    }
    if (dias >= 3 || maxLv >= 3) {
      return { id: 'jovem', label: '🌿 Jovem', scale: 0.96, badgeColor: null };
    }
    return { id: 'filhote', label: '🌱 Filhote', scale: 0.88, badgeColor: null };
  }

  // Clima & Rotina Biológica (rotaciona a cada ~3h)
  const CLIMAS_CAT = [
    { id: 'ensolarado', label: '☀️ Dia Claro',      noite: false, particle: '' },
    { id: 'brisa',      label: '🍃 Brisa Leve',     noite: false, particle: '🍃' },
    { id: 'chuva',      label: '🌧️ Chuva Suave',    noite: null,  particle: '💧' },
    { id: 'estrelado',  label: '✨ Noite Estrelada', noite: true,  particle: '✦' },
    { id: 'preguica',   label: '☁️ Clima Aconchego', noite: null,  particle: '' }
  ];

  function getClimaAtual() {
    const agora = Date.now();
    const noite = ehNoite();
    if (!state.clima || !state.clima.until || agora > state.clima.until) {
      const elegiveis = CLIMAS_CAT.filter((c) => c.noite === null || c.noite === noite);
      const esc = elegiveis[Math.floor(Math.random() * elegiveis.length)] || CLIMAS_CAT[0];
      state.clima = { tipo: esc.id, until: agora + 3 * 3600000 };
    }
    const found = CLIMAS_CAT.find((c) => c.id === state.clima.tipo) || CLIMAS_CAT[0];
    if (found.noite !== null && found.noite !== noite) {
      const alt = noite ? CLIMAS_CAT[3] : CLIMAS_CAT[0];
      state.clima.tipo = alt.id;
      return alt;
    }
    return found;
  }

  // Relato de Vida Offline (Animal Crossing / The Sims)
  function gerarRelatoOffline(hours) {
    const notas = typeof SEI.listNotes === 'function' ? SEI.listNotes() : [];
    const notaAleatoria = notas.length ? notas[Math.floor(Math.random() * notas.length)] : null;
    const cenas = [];
    if (hasUpgradeOwned('guitar')) cenas.push('treinei uns acordes no meu violão');
    if (notaAleatoria && notaAleatoria.title) cenas.push('dei uma espiada na sua nota "' + String(notaAleatoria.title).slice(0, 26) + '"');
    cenas.push('fiquei caçando pixels pela tela');
    cenas.push('tentei equilibrar um petisco no nariz');
    cenas.push('fiquei olhando a janela esperando você voltar');
    const acao = cenas[Math.floor(Math.random() * cenas.length)];

    let extra = '';
    if (hours >= 2 && Math.random() < 0.65) {
      const achado = 2 + Math.floor(Math.random() * 4);
      ganharMoedas(achado, true);
      extra = ' e achei ' + achado + ' 🪙!';
    } else {
      extra = '!';
    }
    return 'Você ficou ' + hours + 'h fora! Enquanto isso eu ' + acao + extra;
  }

  // ============================================================
  // MÓDULO 21: MENTE AGENTE IA (CORPO/EMOÇÃO/MEMÓRIA + LOTE DIÁRIO + ARQUEÓLOGO + SONHOS)
  // ============================================================
  const AI_RATE_LIMIT_MS = 3 * 60 * 1000;

  function podeChamarIA() {
    return typeof SEI.askAI === 'function' && navigator.onLine && (Date.now() - (state.lastAIAct || 0)) > AI_RATE_LIMIT_MS;
  }

  // Extrai JSON de resposta LLM sem lookbehind (Zero-Debt) com fallback seguro para texto puro
  function extrairJSONSeguro(raw) {
    if (!raw) return null;
    const limpo = String(raw).replace(/```json/gi, '').replace(/```/g, '').trim();
    try { return JSON.parse(limpo); } catch (e1) {}
    const iObj = limpo.indexOf('{');
    const fObj = limpo.lastIndexOf('}');
    if (iObj >= 0 && fObj > iObj) {
      try { return JSON.parse(limpo.slice(iObj, fObj + 1)); } catch (e2) {}
    }
    return null;
  }

  function aplicarEfeitosAgente(res) {
    if (!res || typeof res !== 'object') return;
    if (res.moodlet && getMoodletDef(res.moodlet)) {
      addMoodlet(res.moodlet);
    }
    const animsOk = ['happy', 'excited', 'dance', 'shy', 'angry', 'think', 'sad', 'idle'];
    if (res.anim && animsOk.includes(res.anim) && !state.sleeping) {
      triggerAnim(res.anim, 26);
    }
    const sfxOk = ['pet', 'tickle', 'idea', 'win', 'grump', 'click', 'music'];
    if (res.sfx && sfxOk.includes(res.sfx)) {
      playSfx(res.sfx);
    }
    const deltaAf = Number(res.afinidade);
    if (Number.isFinite(deltaAf) && deltaAf !== 0) {
      const clamped = Math.max(-2, Math.min(3, Math.round(deltaAf)));
      state.affinity = Math.max(0, Math.min(100, (state.affinity || 0) + clamped));
    }
    if (res.memoria && typeof res.memoria === 'string' && res.memoria.toLowerCase() !== 'null') {
      addBrainMemory(res.memoria, 'ia');
    }
    if (res.moodlet === 'carinhoso') spawnParticles('♥', 4);
    else if (res.moodlet === 'epifania' || res.moodlet === 'inspirado') spawnParticles('💡', 4);
    else if (res.moodlet === 'irritado') spawnParticles('💢', 3);
  }

  // Protocolo estruturado: IA devolve fala + ação corporal + humor + memória aprendida
  async function executarAgenteIA(prompt, opts) {
    const o = opts || {};
    const sysExtra =
      personaSystem() +
      ' Responda APENAS um JSON compacto sem markdown: ' +
      '{"fala":"sua resposta natural em portugues","moodlet":"inspirado|carinhoso|brincalhao|confiante|curioso|sereno|irritado|null",' +
      '"anim":"happy|excited|dance|shy|angry|think|sad|idle","sfx":"pet|idea|win|grump|click","afinidade":0,' +
      '"memoria":"1 fato curto novo sobre o usuario se houver, senao null"}.';

    const raw = await chamarIASegura(prompt, o.system || sysExtra);
    if (!raw) return null;
    const parsed = extrairJSONSeguro(raw);
    if (parsed && parsed.fala) {
      const res = {
        fala: String(parsed.fala).trim(),
        moodlet: parsed.moodlet && parsed.moodlet !== 'null' ? String(parsed.moodlet).trim() : null,
        anim: parsed.anim ? String(parsed.anim).trim() : 'happy',
        sfx: parsed.sfx ? String(parsed.sfx).trim() : 'click',
        afinidade: Number(parsed.afinidade) || 0,
        memoria: parsed.memoria && parsed.memoria !== 'null' ? String(parsed.memoria).trim() : null
      };
      if (!o.skipEffects) aplicarEfeitosAgente(res);
      return res;
    }
    // Fallback blindado se o modelo devolveu texto simples
    return { fala: String(raw).trim(), moodlet: null, anim: 'happy', sfx: 'click', afinidade: 0, memoria: null };
  }

  // --- Lote Diário 1x/dia com Limpeza Atômica (só limpa antigos >3d APÓS gerar novo com sucesso) ---
  async function gerarLoteDiarioIA(forcar) {
    if (typeof SEI.askAI !== 'function' || !navigator.onLine) return { ok: false, msg: 'Sem conexão ou IA indisponível.' };
    if (!forcar && (!state.aiPerms || !state.aiPerms.loteDiario)) return { ok: false, msg: 'Lote diário desativado.' };
    const hoje = hojeStr();
    if (!forcar && brain.lastBatchDate === hoje) return { ok: false, msg: 'Lote de hoje já foi gerado.' };

    const notas = typeof SEI.listNotes === 'function' ? SEI.listNotes() : [];
    const titulos = notas
      .slice()
      .sort((a, b) => (b.updatedAt || 0) - (a.updatedAt || 0))
      .slice(0, 6)
      .map((n) => String(n.title || 'Sem título').slice(0, 35))
      .join(', ');

    const prompt = [
      'Crie um lote diario de falas curtas (max 95 caracteres cada) na voz de ' + state.name + '.',
      titulos ? ('Notas recentes do usuario: ' + titulos + '.') : '',
      'Retorne APENAS JSON estrito sem markdown:',
      '{"idle":["f1","f2","f3"],"carinho":["f1","f2","f3"],"salvo":["f1","f2","f3"],"cuidado":["f1","f2","f3"],"curiosidade":["f1","f2","f3"],"sonho":["f1","f2"]}'
    ].join(' ');

    const raw = await chamarIASegura(prompt, personaSystem() + ' Responda somente JSON valido.');
    const p = extrairJSONSeguro(raw);
    if (!p || typeof p !== 'object') return { ok: false, msg: 'IA não retornou formato válido.' };

    const cats = ['idle', 'carinho', 'salvo', 'cuidado', 'curiosidade', 'sonho'];
    const lines = {};
    let totalValidas = 0;
    for (const c of cats) {
      const arr = Array.isArray(p[c])
        ? p[c].map((x) => String(x || '').trim().slice(0, 115)).filter((x) => x.length >= 4)
        : [];
      lines[c] = arr;
      totalValidas += arr.length;
    }
    if (totalValidas < 6) return { ok: false, msg: 'Lote insuficiente gerado pela IA.' };

    // Salva novo lote primeiro; SOMENTE DEPOIS remove lotes mais velhos que LOTE_RETENCAO_DIAS
    const agora = Date.now();
    const novoLote = { id: 'b_' + agora, date: hoje, ts: agora, lines, used: [] };
    if (!Array.isArray(brain.batches)) brain.batches = [];
    brain.batches.push(novoLote);

    const limiteMs = LOTE_RETENCAO_DIAS * 86400000;
    const filtrados = brain.batches.filter((b) => (agora - (b.ts || 0)) <= limiteMs);
    brain.batches = (filtrados.length ? filtrados : [novoLote]).slice(-3);
    brain.lastBatchDate = hoje;
    saveBrain();

    return { ok: true, total: totalValidas, msg: '✨ Lote diário gerado (' + totalValidas + ' falas sob medida)!' };
  }

  // --- Arqueólogo de Conexões entre 2 Notas ---
  async function executarArqueologoNotas(manual) {
    if (typeof SEI.listNotes !== 'function') return null;
    if (!manual && (!state.aiPerms || !state.aiPerms.arqueologo)) return null;
    const notas = SEI.listNotes().filter((n) => n && String(n.content || '').trim().length >= 40);
    if (notas.length < 2) {
      if (manual) SEI.notify('📝 Crie pelo menos 2 notas com conteúdo para conectar ideias.');
      return null;
    }
    const embaralhadas = notas.slice().sort(() => Math.random() - 0.5);
    const nA = embaralhadas[0], nB = embaralhadas[1];

    if (!navigator.onLine || typeof SEI.askAI !== 'function') {
      const msgOff = '🔎 Curiosidade: já pensou em ligar "' + (nA.title || 'Nota') + '" com "' + (nB.title || 'Nota') + '"?';
      if (manual) say(msgOff, 5500);
      return { noteA: nA, noteB: nB, insight: msgOff };
    }

    state.lastAIAct = Date.now();
    saveState();
    const prompt =
      'Encontre 1 ponte criativa ou curiosa em no maximo 2 frases curtas conectando estas duas notas do usuario:\n' +
      'Nota 1 ("' + (nA.title || 'Sem titulo') + '"): ' + String(nA.content).slice(0, 500) + '\n' +
      'Nota 2 ("' + (nB.title || 'Sem titulo') + '"): ' + String(nB.content).slice(0, 500);

    const ag = await executarAgenteIA(prompt);
    if (!ag || !ag.fala) return null;

    addMoodlet('curioso');
    addSkillXP('erudicao', 6);
    brain.lastConnection = {
      noteAId: nA.id, noteATitle: nA.title || 'Nota 1',
      noteBId: nB.id, noteBTitle: nB.title || 'Nota 2',
      insight: ag.fala, ts: Date.now()
    };
    saveBrain();
    registrarEventoDiario('arqueologo', 2, 'Conectou "' + (nA.title || '') + '" + "' + (nB.title || '') + '"');

    if (state.visible && !state.sleeping) {
      say('🔎 ' + ag.fala.slice(0, 150), 7000);
      if (typeof SEI.openNote === 'function') {
        pedirConfirmacaoCustom('Abrir "' + String(nA.title || 'Nota').slice(0, 22) + '"?', '📂 Abrir', () => {
          SEI.openNote(nA.id);
        }, 16000);
      }
    }
    return { noteA: nA, noteB: nB, insight: ag.fala };
  }

  // --- Guardião de Rascunhos Esquecidos e Checkboxes - [ ] ---
  function buscarRascunhoEsquecido() {
    if (typeof SEI.listNotes !== 'function') return null;
    const notas = SEI.listNotes();
    const agora = Date.now();
    const comPendencia = notas.filter((n) => n && String(n.content || '').includes('- [ ]'));
    if (comPendencia.length) {
      return { nota: comPendencia[Math.floor(Math.random() * comPendencia.length)], motivo: 'tarefas abertas (- [ ])' };
    }
    const rascunhos = notas.filter((n) => {
      const len = String((n && n.content) || '').trim().length;
      const idadeH = (agora - (Number(n && n.updatedAt) || agora)) / 3600000;
      return len > 10 && len < 360 && idadeH >= 12;
    });
    if (rascunhos.length) {
      return { nota: rascunhos[Math.floor(Math.random() * rascunhos.length)], motivo: 'rascunho curto parado' };
    }
    return null;
  }

  async function executarGuardiaoRascunhos() {
    const alvo = buscarRascunhoEsquecido();
    if (!alvo || !alvo.nota) return false;
    const n = alvo.nota;
    let msg = '📌 Lembrei da nota "' + String(n.title || 'Sem título').slice(0, 28) + '" (' + alvo.motivo + '). Bora avançar 2 minutinhos?';

    if (navigator.onLine && typeof SEI.askAI === 'function') {
      state.lastAIAct = Date.now();
      saveState();
      const ag = await executarAgenteIA(
        'O usuario deixou a nota "' + (n.title || 'Sem titulo') + '" com ' + alvo.motivo + '. ' +
        'Trecho: ' + String(n.content || '').slice(0, 450) + '. Dê 1 cutucada amigavel curta (max 110 chars) sugerindo o proximo passo.'
      );
      if (ag && ag.fala) msg = '📌 ' + ag.fala.slice(0, 145);
    }

    if (state.visible && !state.sleeping) {
      say(msg, 6500);
      if (typeof SEI.openNote === 'function') {
        pedirConfirmacaoCustom('Destravar "' + String(n.title || 'Nota').slice(0, 20) + '"?', '📂 Abrir', () => {
          SEI.openNote(n.id);
        }, 16000);
      }
    }
    return true;
  }

  // --- Sonhos Criativos ao Acordar ---
  async function gerarSonhoAoAcordar() {
    let sonho = pegarFalaDoLote('sonho');
    const notas = typeof SEI.listNotes === 'function' ? SEI.listNotes() : [];
    const titulos = notas.slice().sort((a, b) => (b.updatedAt || 0) - (a.updatedAt || 0)).slice(0, 3).map((n) => n.title).filter(Boolean);

    if (state.aiPerms && state.aiPerms.sonhos && navigator.onLine && typeof SEI.askAI === 'function' && titulos.length) {
      try {
        const r = await chamarIASegura(
          'Voce acabou de acordar. Conte em 1 frase divertida e criativa (max 120 chars) um sonho misturando os temas: ' + titulos.join(', ') + '.',
          personaSystem()
        );
        if (r) sonho = r.slice(0, 140);
      } catch (e) {}
    }

    if (!sonho) {
      sonho = titulos.length
        ? ('Sonhei que eu surfava em cima da nota "' + String(titulos[0]).slice(0, 26) + '" comendo petiscos! 🌙')
        : 'Sonhei que choviam moedas douradas no SEI! 🌙✨';
    }

    brain.lastDream = sonho;
    saveBrain();
    addMoodlet('sonhador');
    registrarEventoDiario('sonho', 2, 'Sonhou: ' + sonho.slice(0, 80));
    if (state.visible) say('🌙 ' + sonho, 5800);
  }

  // --- EXCEÇÃO ÚNICA NO SONO: IA acorda o pet com uma Epifania / Ideia ---
  async function tentarEpifaniaNoSono() {
    if (!state.sleeping || disposed || !state.visible || anyModalOpen()) return false;
    if (!state.aiPerms || state.aiPerms.espontanea !== 'on' || !state.aiPerms.acordarIdeia) return false;
    if ((state.energy || 0) < 42 || !podeChamarIA()) return false;

    const nota = getCurrentNoteSafe();
    const notas = typeof SEI.listNotes === 'function' ? SEI.listNotes() : [];
    const alvo = (nota && nota.content) ? nota : (notas.length ? notas[Math.floor(Math.random() * notas.length)] : null);
    const tema = alvo ? ('a nota "' + (alvo.title || 'Sem titulo') + '": ' + String(alvo.content || '').slice(0, 420)) : 'um novo projeto criativo do usuario';

    state.lastAIAct = Date.now();
    saveState();

    const ag = await executarAgenteIA(
      'Voce estava dormindo e ACORDOU NO SUSTO porque teve uma ideia brilhante sobre ' + tema + '. ' +
      'Comece com "ACORDEI!" ou "EI! Tive uma ideia!" e fale a ideia em 1 frase curta (max 125 chars).',
      { skipEffects: true }
    );
    if (disposed || !ag || !ag.fala) return false;

    // Acorda o pet com epifania!
    state.sleeping = false;
    animState = 'excited';
    animTimer = 34;
    addMoodlet('epifania');
    addSkillXP('erudicao', 5);
    spawnParticles('💡', 6);
    playSfx('idea');
    say('⚡ ' + ag.fala.slice(0, 145), 7500);
    registrarEventoDiario('epifania', 3, 'Acordou com uma ideia: ' + ag.fala.slice(0, 75));
    saveState();
    return true;
  }

  function pedirPermissao(contexto) {
    pedirConfirmacaoCustom('Posso comentar algo?', '✨ Sim!', () => executarAtoIAEspontaneo(contexto), 18000);
  }

  async function executarAtoIAEspontaneo(contexto) {
    if (!podeChamarIA()) return;

    // Alterna intenções sociais e cognitivas para ficar realmente vivo
    const roll = Math.random();
    if (state.aiPerms && state.aiPerms.arqueologo && roll < 0.30) {
      const ok = await executarArqueologoNotas(false);
      if (ok) return;
    } else if (state.aiPerms && state.aiPerms.arqueologo && roll < 0.50) {
      const ok = await executarGuardiaoRascunhos();
      if (ok) return;
    }

    state.lastAIAct = Date.now();
    saveState();
    triggerAnim('think', 42);

    const prompt = roll < 0.72
      ? ('Faca 1 comentario vivo e curto (max 115 chars) sobre: ' + contexto)
      : ('Faca 1 pergunta curiosa e pessoal curta (max 110 chars) para conhecer melhor o usuario ou pedir opiniao sobre um dilema divertido seu.');

    const ag = await executarAgenteIA(prompt);
    if (disposed || !ag || !ag.fala) return;
    say(ag.fala.slice(0, 140), 6800);
    saveState();
  }

  // ============================================================
  // MÓDULO 22: TATO INTERATIVO TALKING TOM & MICROFONE LOCAL (v5.0)
  // ============================================================
  let flyFoodTimer = null;
  let peekTimer = null;

  // --- 1. Animação da Comida Voando até a Boca ---
  function flyFoodAnimation(emoji) {
    if (!flyingFoodEl || !state.visible) return;
    flyingFoodEl.hidden = true;
    flyingFoodEl.textContent = emoji || '🍎';
    void flyingFoodEl.offsetWidth;
    flyingFoodEl.hidden = false;
    if (flyFoodTimer) clearTimeout(flyFoodTimer);
    flyFoodTimer = setTimeout(() => { flyingFoodEl.hidden = true; }, 680);
  }

  // --- 2. Espiar na Borda da Tela ---
  function clearPeek() {
    if (peekTimer) { clearTimeout(peekTimer); peekTimer = null; }
    canvasWrap.classList.remove('peeking-left', 'peeking-right');
  }

  function peekAtEdge() {
    if (disposed || !state.visible || state.sleeping || isDragging || anyModalOpen()) return;
    clearPeek();
    stopWalker();
    const irDireita = (state.x + 36) >= (window.innerWidth / 2);
    state.x = irDireita ? Math.max(4, window.innerWidth - 68) : 4;
    root.style.left = state.x + 'px';
    canvasWrap.classList.add(irDireita ? 'peeking-right' : 'peeking-left');
    triggerAnim('shy', 28);
    if (Math.random() < 0.6) say('👀 Só dando uma espiadinha...', 2600);
    peekTimer = setTimeout(() => {
      if (disposed) return;
      canvasWrap.classList.remove('peeking-left', 'peeking-right');
      state.x = irDireita ? Math.max(16, window.innerWidth - 96) : 20;
      root.style.left = state.x + 'px';
    }, 9000 + Math.floor(Math.random() * 4000));
  }

  // --- 3. Banho Interativo (Esfregando o Dedo para Fazer Espuma) ---
  const bathModal = document.createElement('div');
  bathModal.id = BATH_ID;
  bathModal.className = 'modal-bg sei-plg-ui';
  bathModal.hidden = true;

  const bathCard = document.createElement('div');
  bathCard.className = 'modal-card';
  bathCard.style.cssText = 'max-width:340px; width:94vw; text-align:center;';

  const bathHeader = document.createElement('div');
  bathHeader.style.cssText = 'display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;';
  const bathTitle = document.createElement('strong');
  bathTitle.textContent = '🫧 Banho de Espuma';
  const bathClose = document.createElement('button');
  bathClose.type = 'button'; bathClose.className = 'btn-ui'; bathClose.textContent = '✕';
  bathClose.onclick = () => closeBathOverlay();
  bathHeader.append(bathTitle, bathClose);

  const bathHint = document.createElement('div');
  bathHint.className = 'sei-pet-hint';
  bathHint.textContent = 'Esfregue o dedo ou o mouse sobre o pet para ensaboar até 100%!';

  const bathPad = document.createElement('div');
  bathPad.className = 'sei-pet-bath-pad';
  const bathPetIcon = document.createElement('div');
  bathPetIcon.style.cssText = 'font-size:56px;pointer-events:none;transition:transform 0.12s;';
  bathPad.appendChild(bathPetIcon);

  const bathBarWrap = document.createElement('div');
  bathBarWrap.className = 'sei-pet-bar-wrap';
  bathBarWrap.style.marginTop = '8px';
  const bathBarLbl = document.createElement('div');
  bathBarLbl.className = 'sei-pet-bar-label';
  const bathPctEl = document.createElement('span');
  bathPctEl.textContent = 'Espuma: 0%';
  bathBarLbl.append(document.createElement('span'), bathPctEl);
  const bathBar = document.createElement('div');
  bathBar.className = 'sei-pet-bar';
  const bathFill = document.createElement('div');
  bathFill.className = 'sei-pet-bar-fill';
  bathFill.style.background = '#2dd4bf';
  bathBar.appendChild(bathFill);
  bathBarWrap.append(bathBarLbl, bathBar);

  const bathQuickBtn = document.createElement('button');
  bathQuickBtn.type = 'button';
  bathQuickBtn.className = 'btn-sec';
  bathQuickBtn.style.cssText = 'width:100%;margin-top:6px;';
  bathQuickBtn.textContent = '⚡ Banho rápido (1 toque)';
  bathQuickBtn.onclick = () => { closeBathOverlay(); bathPet(false); };

  bathCard.append(bathHeader, bathHint, bathPad, bathBarWrap, bathQuickBtn);
  bathModal.appendChild(bathCard);
  bathModal.onclick = (e) => { if (e.target === bathModal) closeBathOverlay(); };
  document.body.appendChild(bathModal);

  let bathProg = 0;
  let bathScrubbing = false;
  let lastBathSfx = 0;

  function registrarEsfregao(clientX, clientY) {
    if (bathModal.hidden || bathProg >= 100) return;
    const rect = bathPad.getBoundingClientRect();
    const rx = Math.max(10, Math.min(rect.width - 24, clientX - rect.left));
    const ry = Math.max(10, Math.min(rect.height - 24, clientY - rect.top));

    bathProg = Math.min(100, bathProg + 4.5);
    bathFill.style.width = Math.round(bathProg) + '%';
    bathPctEl.textContent = 'Espuma: ' + Math.round(bathProg) + '%';
    bathPetIcon.style.transform = 'scale(' + (1 + Math.sin(bathProg * 0.4) * 0.1) + ')';

    const b = document.createElement('span');
    b.className = 'sei-pet-bath-bubble';
    b.textContent = Math.random() < 0.75 ? '🫧' : '✨';
    b.style.left = rx + 'px';
    b.style.top = ry + 'px';
    bathPad.appendChild(b);
    setTimeout(() => { if (b.parentNode) b.remove(); }, 550);

    const agora = Date.now();
    if (agora - lastBathSfx > 160) {
      lastBathSfx = agora;
      playSfx('bubble');
    }

    if (bathProg >= 100) {
      bathScrubbing = false;
      setTimeout(() => {
        closeBathOverlay();
        bathPet(true);
      }, 240);
    }
  }

  bathPad.addEventListener('mousedown', (e) => { bathScrubbing = true; registrarEsfregao(e.clientX, e.clientY); });
  bathPad.addEventListener('mousemove', (e) => { if (bathScrubbing) registrarEsfregao(e.clientX, e.clientY); });
  bathPad.addEventListener('mouseup', () => { bathScrubbing = false; });
  bathPad.addEventListener('mouseleave', () => { bathScrubbing = false; });
  bathPad.addEventListener('touchstart', (e) => {
    bathScrubbing = true;
    if (e.touches && e.touches[0]) registrarEsfregao(e.touches[0].clientX, e.touches[0].clientY);
  }, { passive: true });
  bathPad.addEventListener('touchmove', (e) => {
    if (!bathScrubbing || !e.touches || !e.touches[0]) return;
    if (e.cancelable) e.preventDefault();
    registrarEsfregao(e.touches[0].clientX, e.touches[0].clientY);
  });
  bathPad.addEventListener('touchend', () => { bathScrubbing = false; });

  function openBathOverlay() {
    if (state.sleeping) { say('Acorde ' + state.name + ' antes do banho!', 2400); return; }
    bathProg = 0;
    bathScrubbing = false;
    bathFill.style.width = '0%';
    bathPctEl.textContent = 'Espuma: 0%';
    const sp = getEspecie(state.species);
    bathPetIcon.textContent = (sp && sp.label) ? sp.label.split(' ')[0] : '🐾';
    bathModal.hidden = false;
  }

  function closeBathOverlay() {
    bathScrubbing = false;
    bathModal.hidden = true;
  }

  // --- 4. Microfone Opcional (Som Local via AnalyserNode, Nunca Grava) ---
  let micStream = null;
  let micAudioCtx = null;
  let micTimer = null;
  let lastMicReactAt = 0;

  function isMicRunning() {
    return Boolean(micStream && micTimer);
  }

  function stopMicMode() {
    if (micTimer) { clearInterval(micTimer); micTimer = null; }
    if (micStream) {
      try { micStream.getTracks().forEach((t) => t.stop()); } catch (e) {}
      micStream = null;
    }
    if (micAudioCtx) {
      try { if (micAudioCtx.state !== 'closed') micAudioCtx.close(); } catch (e) {}
      micAudioCtx = null;
    }
    state.micEnabled = false;
  }

  async function toggleMicMode(enable) {
    if (!enable) {
      stopMicMode();
      saveState();
      SEI.notify('🎙️ Reação ao microfone desligada.');
      return false;
    }
    if (!navigator.mediaDevices || typeof navigator.mediaDevices.getUserMedia !== 'function') {
      SEI.notify('⚠️ Microfone indisponível neste navegador.');
      return false;
    }
    try {
      stopMicMode();
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const AC = window.AudioContext || window.webkitAudioContext;
      const aCtx = new AC();
      const src = aCtx.createMediaStreamSource(stream);
      const analyser = aCtx.createAnalyser();
      analyser.fftSize = 256;
      src.connect(analyser);
      const buf = new Uint8Array(analyser.frequencyBinCount);

      micStream = stream;
      micAudioCtx = aCtx;
      state.micEnabled = true;
      saveState();

      micTimer = setInterval(() => {
        if (disposed || !state.visible || state.sleeping || anyModalOpen()) return;
        const agora = Date.now();
        if (agora - lastMicReactAt < 3800) return;
        analyser.getByteTimeDomainData(buf);
        let sum = 0;
        for (let i = 0; i < buf.length; i++) {
          const v = (buf[i] - 128) / 128;
          sum += v * v;
        }
        const rms = Math.sqrt(sum / buf.length);
        if (rms > 0.28) {
          lastMicReactAt = agora;
          addMoodlet('susto');
          triggerAnim('shy', 22);
          spawnParticles('😲', 3);
          playSfx('startle');
          say('Uaaah!! Que barulhão! 😲', 2400);
        } else if (rms > 0.11) {
          lastMicReactAt = agora;
          triggerAnim('dance', 22);
          spawnParticles('♪', 4);
          addSkillXP('musica', 2);
          if (Math.random() < 0.55) say('Adorei esse som! 🎵', 2200);
        }
      }, 240);

      SEI.notify('🎙️ Microfone ativo (local, sem gravação): fale ou bata palmas!');
      return true;
    } catch (e) {
      stopMicMode();
      SEI.notify('⚠️ Permissão de microfone negada.');
      return false;
    }
  }

  // ============================================================
  // MÓDULO 23: PAINEL COGNITIVO IA & CÉREBRO EDITÁVEL (ETAPA B + v5)
  // ============================================================
  const aiModal = document.createElement('div');
  aiModal.id = AI_ID;
  aiModal.className = 'modal-bg sei-plg-ui';
  aiModal.hidden = true;

  const aiCard = document.createElement('div');
  aiCard.className = 'modal-card';
  aiCard.style.cssText = 'max-width:455px; max-height:89dvh; overflow-y:auto;';

  let aiSubTab = 'chat'; // 'chat' | 'cerebro'
  let sabatinaAtiva = null; // { pergunta, notaTitle, notaTrecho }
  let aiReadNote = true;
  let confirmResetMem = false;

  const aiHeader = document.createElement('div');
  aiHeader.className = 'sei-pet-ai-header';
  const aiTitle = document.createElement('div');
  aiTitle.className = 'sei-pet-ai-title';
  aiTitle.textContent = '🧠 IA Cognitiva & Cérebro';
  const aiCloseBtn = document.createElement('button');
  aiCloseBtn.type = 'button'; aiCloseBtn.className = 'btn-ui'; aiCloseBtn.textContent = '✕';
  aiCloseBtn.onclick = () => closeAIPanel();
  aiHeader.append(aiTitle, aiCloseBtn);

  const aiSubTabsBar = document.createElement('div');
  aiSubTabsBar.className = 'sei-pet-tabs';
  aiSubTabsBar.style.marginBottom = '8px';

  const aiBody = document.createElement('div');
  aiBody.style.cssText = 'display:flex;flex-direction:column;gap:8px;';

  aiCard.append(aiHeader, aiSubTabsBar, aiBody);
  aiModal.appendChild(aiCard);
  aiModal.onclick = (e) => { if (e.target === aiModal) closeAIPanel(); };
  document.body.appendChild(aiModal);

  function closeAIPanel() {
    confirmResetMem = false;
    aiModal.hidden = true;
  }

  function openAIPanel(subTab) {
    if (subTab) aiSubTab = subTab;
    confirmResetMem = false;
    if (!state.visible) toggleVisibility(true);
    renderAIPanel();
    aiModal.hidden = false;
  }

  function addChatWindowEntry(label, userTxt, respTxt, opts) {
    const o = opts || {};
    diary.chatWindow.push({
      label: label || 'Conversa',
      user: String(userTxt || '').slice(0, 120),
      text: String(respTxt || ''),
      canInsert: !!o.canInsert,
      insertText: o.insertText || '',
      openNoteId: o.openNoteId || '',
      openNoteTitle: o.openNoteTitle || '',
      ts: Date.now()
    });
    if (diary.chatWindow.length > 8) diary.chatWindow = diary.chatWindow.slice(-8);
    saveDiary();
  }

  // --- Ação 1: Sabatina Socrática ---
  async function executarSabatina(setBusy) {
    const n = getCurrentNoteSafe();
    if (!n || String(n.content || '').trim().length < 30) {
      SEI.notify('📝 Abra uma nota com conteúdo para a Sabatina Socrática!');
      return;
    }
    setBusy(true);
    try {
      const trecho = String(n.content).slice(0, 1600);
      const r = await chamarIASegura(
        'Leia esta nota ("' + (n.title || 'Nota') + '") e formule 1 pergunta discursiva desafiadora e inteligente (sem dar a resposta) para testar se o usuario dominou o tema:\n\n' + trecho,
        personaSystem()
      );
      const pergunta = r || ('Explique com suas próprias palavras qual é a ideia mais importante da nota "' + (n.title || 'atual') + '".');
      sabatinaAtiva = { pergunta, notaTitle: n.title || 'Nota', notaTrecho: trecho };
      addChatWindowEntry('🧠 Sabatina Socrática', 'Iniciar sabatina', pergunta + '\n\n(Responda no campo abaixo para eu avaliar!)');
      addMoodlet('curioso');
      playSfx('idea');
      saveState();
      renderAIPanel();
    } finally {
      setBusy(false);
    }
  }

  async function avaliarRespostaSabatina(respostaUser, setBusy) {
    if (!sabatinaAtiva) return;
    setBusy(true);
    const ctx = sabatinaAtiva;
    sabatinaAtiva = null;
    try {
      const prompt =
        'Nota base ("' + ctx.notaTitle + '"):\n' + ctx.notaTrecho.slice(0, 1100) +
        '\n\nPergunta feita: ' + ctx.pergunta +
        '\nResposta do usuario: ' + respostaUser +
        '\nAvalie com carinho e rigor em ate 3 frases: diga o que acertou, 1 ponto para aprofundar e uma nota de 0 a 10.';
      const ag = await executarAgenteIA(prompt);
      const txt = (ag && ag.fala) ? ag.fala : 'Boa reflexão! Continue conectando os pontos da nota.';
      ganharMoedas(4);
      addSkillXP('erudicao', 12);
      state.mental = Math.min(100, (state.mental || 0) + 18);
      addMoodlet('inspirado');
      registrarAcaoPositiva(3);
      cumprirWhimSeCombinar('sabatina');
      registrarEventoDiario('sabatina', 3, 'Completou Sabatina sobre "' + ctx.notaTitle.slice(0, 26) + '"');
      addChatWindowEntry('🎓 Avaliação da Sabatina (+4 🪙)', respostaUser, txt, {
        canInsert: true,
        insertText: '\n\n> **Sabatina (' + state.name + '):** ' + ctx.pergunta + '\n> **Minha resposta:** ' + respostaUser + '\n> **Feedback:** ' + txt + '\n'
      });
      saveState();
      renderAIPanel();
    } finally {
      setBusy(false);
    }
  }

  // --- Ação 2: Caçador de Furos / Advogado do Diabo ---
  async function executarCacadorFuros(setBusy) {
    const n = getCurrentNoteSafe();
    if (!n || String(n.content || '').trim().length < 30) {
      SEI.notify('📝 Abra uma nota com conteúdo para caçar furos!');
      return;
    }
    setBusy(true);
    try {
      const ag = await executarAgenteIA(
        'Aja como advogado do diabo na sua personalidade sobre a nota "' + (n.title || '') + '":\n' +
        String(n.content).slice(0, 1700) +
        '\nAponte 1 ponto cego, contradicao ou pergunta em aberto importante (max 3 frases).'
      );
      const txt = (ag && ag.fala) ? ag.fala : 'Pergunta aberta: qual seria o maior contra-argumento ou risco do que está nesta nota?';
      addSkillXP('logica', 8);
      state.mental = Math.min(100, (state.mental || 0) + 12);
      addChatWindowEntry('🔍 Caçador de Furos', 'Analisar "' + (n.title || 'nota') + '"', txt, {
        canInsert: true,
        insertText: '\n\n> 🔍 **Ponto de atenção (' + state.name + '):** ' + txt + '\n'
      });
      saveState();
      renderAIPanel();
    } finally {
      setBusy(false);
    }
  }

  // --- Ação 3: Micro-Desafio (Próximo Passo de 2 min) ---
  async function executarMicroDesafio(setBusy) {
    const n = getCurrentNoteSafe();
    setBusy(true);
    try {
      const base = (n && n.content)
        ? ('a nota "' + (n.title || '') + '":\n' + String(n.content).slice(0, 1400))
        : 'os estudos e projetos atuais do usuario';
      const ag = await executarAgenteIA(
        'Sugira 1 micro-desafio pratico de 2 minutos (proximo passo concreto) para destravar ' + base + '. Seja direto em 2 frases.'
      );
      const txt = (ag && ag.fala) ? ag.fala : 'Escolha 1 tópico desta nota e escreva 3 exemplos reais em 2 minutos!';
      addSkillXP('erudicao', 6);
      addMoodlet('focado');
      addChatWindowEntry('⚡ Micro-Desafio (2 min)', 'Destravar nota', txt, {
        canInsert: true,
        insertText: '\n- [ ] ⚡ Micro-desafio (' + state.name + '): ' + txt + '\n'
      });
      saveState();
      renderAIPanel();
    } finally {
      setBusy(false);
    }
  }

  // --- Ação 4: Crônica / Cartinha do Pet ---
  async function gerarCronicaCarta(setBusy) {
    if (typeof SEI.createNote !== 'function') { SEI.notify('⚠️ SEI.createNote indisponível.'); return; }
    setBusy(true);
    try {
      const rel = nivelRelacionamento();
      const fase = getFaseVida();
      const mems = (brain.memories || []).slice(-6).map((m) => m.text).join('; ');
      const r = await chamarIASegura(
        'Escreva uma cartinha afetuosa e bem-humorada (2 paragrafos curtos) de ' + state.name + ' (' + fase.label + ', ' + rel.label + ') para o usuario celebrando a jornada no SEI. ' +
        (mems ? ('Inclua referencias sutis a: ' + mems) : ''),
        personaSystem()
      );
      const corpo = r || ('Querido(a) parceiro(a),\n\nJá estamos no Dia ' + idadeEmDias() + ' juntos no SEI! Adoro acompanhar suas ideias, jogar com você e evoluir como ' + fase.label + '.\n\nCom carinho,\n' + state.name + ' 👾');
      await SEI.createNote({
        title: '💌 Carta de ' + state.name + ' (' + hojeStr() + ')',
        content: '# 💌 Carta de ' + state.name + '\n\n' + corpo + '\n\n---\n*Escrita no Dia ' + idadeEmDias() + ' · ' + rel.label + ' · #carta-do-pet*',
        tags: ['carta-do-pet'],
        open: true
      });
      addMoodlet('carinhoso');
      addSkillXP('carisma', 10);
      playSfx('win');
      SEI.notify('💌 Cartinha de ' + state.name + ' salva como nota!');
      closeAIPanel();
    } finally {
      setBusy(false);
    }
  }

  // --- Chat Livre com Controle de Corpo/Emoções/Memória ---
  async function runChatAgente(userTxt, setBusy) {
    setBusy(true);
    try {
      state.lastAIAct = Date.now();
      state.social = Math.min(100, (state.social || 0) + 12);
      state.mental = Math.min(100, (state.mental || 0) + 6);
      addSkillXP('carisma', 5);
      registrarAcaoPositiva(2);
      cumprirWhimSeCombinar('ai_chat');
      saveState();

      const nota = aiReadNote ? getCurrentNoteSafe() : null;
      const notaCtx = (nota && nota.content)
        ? ('\n[Nota aberta "' + (nota.title || 'Sem titulo') + '"]: ' + String(nota.content).slice(0, 900) + '\n')
        : '';
      const histCtx = diary.chatWindow.slice(-3).map((x) => x.label + ': ' + x.user + '\n' + state.name + ': ' + x.text).join('\n');
      const promptFinal = (histCtx ? ('Contexto recente:\n' + histCtx + '\n\n') : '') + notaCtx + 'Usuario disse: ' + userTxt;

      const ag = await executarAgenteIA(promptFinal);
      const humor = calcularHumor();
      const respostaFinal = (ag && ag.fala)
        ? ag.fala
        : (falarInteligente(humor.critico ? 'cuidado' : 'carinho') + ' (modo offline)');

      addChatWindowEntry('Você', userTxt, respostaFinal);
      registrarEventoDiario('conversa', 2, 'Conversou: ' + userTxt.slice(0, 45));
      if (state.visible && !state.sleeping) say(respostaFinal.slice(0, 145), 6500);
      saveState();
      renderAIPanel();
    } finally {
      setBusy(false);
    }
  }

  function renderAIPanel() {
    aiSubTabsBar.innerHTML = '';
    [
      { id: 'chat',    lbl: '✨ Conversa & Cognição' },
      { id: 'cerebro', lbl: '🧠 Cérebro & Lote (' + (brain.memories || []).length + ')' }
    ].forEach((t) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'sei-pet-tab' + (aiSubTab === t.id ? ' ativo' : '');
      b.textContent = t.lbl;
      b.onclick = () => { aiSubTab = t.id; confirmResetMem = false; renderAIPanel(); };
      aiSubTabsBar.appendChild(b);
    });

    aiBody.innerHTML = '';

    if (aiSubTab === 'chat') {
      const humor = calcularHumor();
      const fase = getFaseVida();
      const infoBar = document.createElement('div');
      infoBar.className = 'sei-pet-hint';
      infoBar.style.cssText = 'background:var(--bg);border:1px solid var(--border);border-radius:8px;padding:7px 9px;';
      infoBar.textContent = fase.label + ' · ' + humor.label + ' · ' + (brain.memories || []).length + ' memória(s) · ' + (brain.batches || []).length + ' lote(s) offline';
      aiBody.appendChild(infoBar);

      const quickGrid = document.createElement('div');
      quickGrid.className = 'sei-pet-ai-quick';
      const quickBtns = [];
      let sendBtnRef = null;
      const setBusy = (busy) => {
        quickBtns.forEach((b) => { b.disabled = busy; });
        if (sendBtnRef) { sendBtnRef.disabled = busy; sendBtnRef.textContent = busy ? '💭 Pensando...' : (sabatinaAtiva ? '🎓 Responder' : '✨ Enviar'); }
      };
      const addQ = (lbl, fn) => {
        const b = document.createElement('button');
        b.type = 'button'; b.className = 'sei-pet-ai-qbtn'; b.textContent = lbl;
        b.onclick = () => fn(setBusy);
        quickBtns.push(b); quickGrid.appendChild(b);
      };

      addQ('🧠 Sabatina', executarSabatina);
      addQ('🔍 Caçar Furos', executarCacadorFuros);
      addQ('⚡ Micro-Desafio', executarMicroDesafio);
      addQ('🔎 Conectar 2 Notas', async (busyFn) => {
        busyFn(true);
        try {
          const res = await executarArqueologoNotas(true);
          if (res && res.insight) {
            addChatWindowEntry('🔎 Arqueólogo de Notas', (res.noteA.title || '') + ' + ' + (res.noteB.title || ''), res.insight, {
              openNoteId: res.noteA.id,
              openNoteTitle: res.noteA.title || 'Nota 1',
              canInsert: true,
              insertText: '\n\n> 🔎 **Conexão (' + state.name + '):** ' + res.insight + '\n'
            });
            renderAIPanel();
          }
        } finally { busyFn(false); }
      });
      addQ('💌 Cartinha', gerarCronicaCarta);
      addQ('📓 Diário', () => { closeAIPanel(); gerarNotaDiarioDoPet(); });
      aiBody.appendChild(quickGrid);

      const noteTog = document.createElement('label');
      noteTog.className = 'check-row';
      const noteChk = document.createElement('input');
      noteChk.type = 'checkbox'; noteChk.checked = aiReadNote;
      noteChk.onchange = () => { aiReadNote = noteChk.checked; };
      const curN = getCurrentNoteSafe();
      noteTog.append(noteChk, document.createTextNode('📎 Ler nota aberta no chat' + (curN && curN.title ? (' ("' + String(curN.title).slice(0, 22) + '")') : '')));
      aiBody.appendChild(noteTog);

      const customWrap = document.createElement('div');
      customWrap.className = 'sei-pet-ai-custom';
      const ta = document.createElement('textarea');
      ta.placeholder = sabatinaAtiva
        ? '🎓 Digite sua resposta para a Sabatina Socrática...'
        : ('Converse com ' + state.name + ' (ele reage com humor, gestos e aprende memórias)...');
      const row = document.createElement('div');
      row.style.cssText = 'display:flex;gap:6px;margin-top:6px;';
      const bClear = document.createElement('button');
      bClear.type = 'button'; bClear.className = 'btn-sec'; bClear.textContent = '🧹 Limpar';
      bClear.onclick = () => { sabatinaAtiva = null; diary.chatWindow = []; saveDiary(); renderAIPanel(); };
      const bSend = document.createElement('button');
      bSend.type = 'button'; bSend.className = 'btn-primary'; bSend.style.flex = '1';
      bSend.textContent = sabatinaAtiva ? '🎓 Responder' : '✨ Enviar';
      sendBtnRef = bSend;
      bSend.onclick = () => {
        const txt = ta.value.trim();
        if (!txt) return;
        ta.value = '';
        if (sabatinaAtiva) avaliarRespostaSabatina(txt, setBusy);
        else runChatAgente(txt, setBusy);
      };
      row.append(bClear, bSend);
      customWrap.append(ta, row);
      aiBody.appendChild(customWrap);

      const histEl = document.createElement('div');
      histEl.className = 'sei-pet-ai-history';
      if (!diary.chatWindow.length) {
        histEl.innerHTML = '<small style="color:var(--muted);text-align:center;padding:12px;">Use os botões cognitivos ou converse livremente. A IA controla as emoções e aprende memórias reais!</small>';
      } else {
        diary.chatWindow.forEach((item) => {
          const entry = document.createElement('div');
          entry.className = 'sei-pet-ai-entry';
          const pr = document.createElement('div'); pr.className = 'sei-pet-ai-prompt'; pr.textContent = item.label || 'Conversa';
          const rs = document.createElement('div'); rs.className = 'sei-pet-ai-response'; rs.textContent = item.text;
          entry.append(pr, rs);

          if (item.canInsert || item.openNoteId) {
            const act = document.createElement('div');
            act.className = 'sei-pet-ai-actions';
            if (item.canInsert && typeof SEI.insertInNote === 'function') {
              const bIns = document.createElement('button');
              bIns.type = 'button'; bIns.className = 'sei-pet-shop-btn';
              bIns.textContent = '＋ Inserir na nota';
              bIns.onclick = () => {
                const ok = SEI.insertInNote(item.insertText || ('\n' + item.text + '\n'));
                SEI.notify(ok ? '✅ Inserido na nota aberta!' : '⚠️ Abra uma nota primeiro para inserir.');
              };
              act.appendChild(bIns);
            }
            if (item.openNoteId && typeof SEI.openNote === 'function') {
              const bOpen = document.createElement('button');
              bOpen.type = 'button'; bOpen.className = 'sei-pet-shop-btn';
              bOpen.textContent = '📂 Abrir "' + String(item.openNoteTitle || 'nota').slice(0, 18) + '"';
              bOpen.onclick = () => { closeAIPanel(); SEI.openNote(item.openNoteId); };
              act.appendChild(bOpen);
            }
            entry.appendChild(act);
          }
          histEl.appendChild(entry);
        });
        setTimeout(() => { histEl.scrollTop = histEl.scrollHeight; }, 10);
      }
      aiBody.appendChild(histEl);
    } else {
      // --- SUB-ABA CÉREBRO, CAMADAS DE CONTEXTO & RESET TOTAL ---
      aiBody.appendChild(sectionLabel('🧠 Memórias Vivas (você pode ensinar ou apagar)'));
      const teachRow = document.createElement('div');
      teachRow.style.cssText = 'display:flex;gap:6px;';
      const teachInp = document.createElement('input');
      teachInp.type = 'text'; teachInp.maxLength = 100;
      teachInp.placeholder = 'Ensinar fato (ex: Gosto de café e Python)...';
      teachInp.style.cssText = 'flex:1;min-width:0;padding:7px 9px;border-radius:8px;border:1px solid var(--border);background:var(--bg);color:var(--text);font-size:12px;';
      const teachBtn = document.createElement('button');
      teachBtn.type = 'button'; teachBtn.className = 'sei-pet-shop-btn prim'; teachBtn.textContent = '＋ Ensinar';
      teachBtn.onclick = () => {
        if (addBrainMemory(teachInp.value, 'manual')) {
          teachInp.value = '';
          playSfx('pet');
          renderAIPanel();
        }
      };
      teachRow.append(teachInp, teachBtn);
      aiBody.appendChild(teachRow);

      if (!brain.memories.length) {
        const emptyM = document.createElement('div');
        emptyM.className = 'sei-pet-hint';
        emptyM.textContent = 'Nenhuma memória salva ainda. Converse com ' + state.name + ' ou ensine algo acima!';
        aiBody.appendChild(emptyM);
      } else {
        brain.memories.slice().reverse().forEach((mem) => {
          const it = document.createElement('div');
          it.className = 'sei-pet-mem-item';
          const sp = document.createElement('span'); sp.textContent = '• ' + mem.text;
          const del = document.createElement('button');
          del.type = 'button'; del.className = 'btn-ui'; del.style.padding = '2px 7px'; del.textContent = '✕';
          del.title = 'Apagar memória';
          del.onclick = () => { removeBrainMemory(mem.id); renderAIPanel(); };
          it.append(sp, del);
          aiBody.appendChild(it);
        });
      }

      // Lote Diário de Falas IA
      aiBody.appendChild(sectionLabel('📦 Lote Diário de Falas Offline (1×/dia · retenção ' + LOTE_RETENCAO_DIAS + 'd)'));
      const totalFalas = (brain.batches || []).reduce((acc, b) => {
        if (!b || !b.lines) return acc;
        return acc + Object.values(b.lines).reduce((s, a) => s + (Array.isArray(a) ? a.length : 0), 0);
      }, 0);
      const batchBox = document.createElement('div');
      batchBox.className = 'sei-pet-ficha';
      batchBox.innerHTML =
        '<div><strong>Último lote:</strong> ' + (brain.lastBatchDate || 'Ainda não gerado') + '</div>' +
        '<div><strong>Lotes ativos:</strong> ' + (brain.batches || []).length + ' · <strong>Falas em cache:</strong> ' + totalFalas + '</div>' +
        '<div class="sei-pet-hint">Lotes antigos só são limpos depois que um novo lote for gerado com sucesso.</div>';
      const bGenBatch = document.createElement('button');
      bGenBatch.type = 'button'; bGenBatch.className = 'sei-pet-shop-btn prim'; bGenBatch.style.marginTop = '6px';
      bGenBatch.textContent = '🔄 Gerar novo lote IA agora';
      bGenBatch.onclick = async () => {
        bGenBatch.disabled = true; bGenBatch.textContent = '⏳ Gerando lote...';
        const res = await gerarLoteDiarioIA(true);
        SEI.notify(res.msg);
        renderAIPanel();
      };
      batchBox.appendChild(bGenBatch);
      aiBody.appendChild(batchBox);

      if (brain.lastDream || brain.lastConnection) {
        aiBody.appendChild(sectionLabel('🌙 Último Sonho & Conexão'));
        const extraBox = document.createElement('div');
        extraBox.className = 'sei-pet-ficha';
        extraBox.innerHTML =
          (brain.lastDream ? ('<div><strong>🌙 Sonho:</strong> ' + brain.lastDream + '</div>') : '') +
          (brain.lastConnection ? ('<div style="margin-top:4px;"><strong>🔎 Conexão:</strong> ' + brain.lastConnection.insight + '</div>') : '');
        aiBody.appendChild(extraBox);
      }

      if (diary.weeklySummaries && diary.weeklySummaries.length) {
        aiBody.appendChild(sectionLabel('📅 Resumos Semanais (Diário)'));
        diary.weeklySummaries.slice(-3).reverse().forEach((w) => {
          const rEl = document.createElement('div');
          rEl.className = 'sei-pet-mem-item';
          rEl.textContent = w.week + ': ' + w.text;
          aiBody.appendChild(rEl);
        });
      }

      // --- Camadas de Contexto & Reset Completo da Memória ---
      aiBody.appendChild(sectionLabel('🧹 Reset Completo de Conhecimento (Amnésia)'));
      const resetBox = document.createElement('div');
      resetBox.className = 'sei-pet-ficha';
      resetBox.innerHTML =
        '<div class="sei-pet-hint">' +
          'O pet usa 4 camadas de contexto na IA: <strong>' + (brain.memories || []).length + ' memória(s)</strong> · ' +
          '<strong>' + (diary.chatWindow || []).length + ' msg(s) no chat</strong> · ' +
          '<strong>' + (diary.events || []).length + ' evento(s) no diário</strong> · ' +
          '<strong>' + (brain.batches || []).length + ' lote(s)</strong>.<br>' +
          'Resetar apaga tudo isso (mantendo moedas, skills, acessórios e upgrades).' +
        '</div>';
      const bReset = document.createElement('button');
      bReset.type = 'button';
      bReset.className = confirmResetMem ? 'btn-danger' : 'sei-pet-shop-btn';
      bReset.style.cssText = 'width:100%;margin-top:7px;';
      bReset.textContent = confirmResetMem
        ? '⚠️ Confirmar: Zerar TODA a memória do pet agora'
        : '🗑️ Resetar toda a memória e histórico';
      bReset.onclick = () => {
        if (!confirmResetMem) {
          confirmResetMem = true;
          renderAIPanel();
          return;
        }
        confirmResetMem = false;
        sabatinaAtiva = null;
        resetarMemoriaCompleta();
        playSfx('click');
        SEI.notify('🧹 Memória, chat, diário e lotes de ' + state.name + ' foram zerados!');
        renderAIPanel();
      };
      resetBox.appendChild(bReset);
      aiBody.appendChild(resetBox);
    }
  }

  // ============================================================
  // MÓDULO 24: AGENDADOR DINÂMICO (5 CANAIS) + UTILITY AI + BLOQUEIO NO SONO
  // ============================================================
  const schedTimers = { micro: null, sims: null, ia: null, lote: null, bancoJogos: null };
  let currentActivity = null;
  let activityEndTimer = null;

  function cancelCurrentActivity() {
    if (activityEndTimer) { clearTimeout(activityEndTimer); activityEndTimer = null; }
    currentActivity = null;
    if (thoughtEl) thoughtEl.hidden = true;
  }

  function iniciarAtividadeVisivel(act) {
    if (disposed || !state.visible || state.sleeping || isDragging || anyModalOpen()) return;
    cancelCurrentActivity();
    currentActivity = act;
    thoughtEl.textContent = '💭 ' + act.thought;
    thoughtEl.hidden = false;
    if (act.anim) triggerAnim(act.anim, Math.ceil((act.durMs || 16000) / 180));
    if (act.sfx) playSfx(act.sfx);
    if (act.particle) spawnParticles(act.particle, 3);

    activityEndTimer = setTimeout(() => {
      if (disposed || state.sleeping || !currentActivity) { cancelCurrentActivity(); return; }
      if (typeof act.onDone === 'function') act.onDone();
      cancelCurrentActivity();
      saveState();
    }, act.durMs || 15000);
  }

  function checarEventoRaro() {
    if (state.sleeping) return false;
    const intervalo = isUpgradeActive('clover') ? 22 * 60000 : 35 * 60000;
    const chance = isUpgradeActive('clover') ? 0.36 : 0.22;
    if (Date.now() - (state.lastRareEventAt || 0) < intervalo) return false;
    if (Math.random() > chance) return false;
    state.lastRareEventAt = Date.now();
    const r = Math.random();
    if (r < 0.34) {
      state.hunger = Math.min(100, state.hunger + 15);
      state.happiness = Math.min(100, state.happiness + 12);
      spawnParticles('🍬', 6);
      playSfx('win');
      say('✨ Evento raro: chuva de petiscos! (+15 🍖)', 4500);
      registrarEventoDiario('evento', 3, 'Pegou uma chuva de petiscos!');
    } else if (r < 0.67) {
      ganharMoedas(8);
      spawnParticles('🪙', 6);
      say('🪙 Evento raro: ' + state.name + ' achou um baú com 8 moedas!', 4500);
      registrarEventoDiario('evento', 3, 'Encontrou 8 moedas raras');
    } else {
      ghostVisitUntil = Date.now() + 30000;
      state.social = Math.min(100, (state.social || 0) + 15);
      addMoodlet('brincalhao');
      say('👻 Evento raro: um pet vizinho fantasma passou para dar oi!', 4500);
    }
    saveState();
    return true;
  }

  function fatorPersonaTempo(canal) {
    let f = 1.0;
    if (state.personality === 'hiper') f *= 0.65;
    else if (state.personality === 'brincalhao' || state.personality === 'aventureiro') f *= 0.85;
    else if (state.personality === 'zen' || state.personality === 'sabio') f *= 1.4;
    else if (state.personality === 'timido') f *= 1.2;

    const mania = state.likes && state.likes.mania;
    if (mania === 'quietinho' && canal === 'micro') f *= 1.5;
    if (mania === 'festeiro' && canal === 'micro') f *= 0.82;
    if (temTraco('solitario') && canal === 'ia') f *= 1.35;
    if (temTraco('coruja') && ehNoite()) f *= 0.8;
    return f;
  }

  function fatorStatusTempo(canal) {
    let f = 1.0;
    if ((state.energy || 0) < 30 || temMoodlet('lombeira')) f *= 1.75;
    if (temMoodlet('focado') || temMoodlet('epifania')) f *= 0.72;
    if (canal === 'sims') {
      const menor = Math.min(state.hunger, state.energy, state.happiness, state.hygiene, state.social, state.mental);
      if (menor < 25) f *= 0.6;
    }
    if (canal === 'ia' && ((state.social || 0) < 35 || temMoodlet('inspirado'))) f *= 0.8;
    return f;
  }

  function proxDelayDinamico(baseMs, canal, minMs, maxMs) {
    const rand = 0.75 + Math.random() * 0.50;
    const val = Math.round(baseMs * fatorPersonaTempo(canal) * fatorStatusTempo(canal) * rand);
    return Math.max(minMs || 5000, Math.min(maxMs || 3600000, val));
  }

  // CANAL 1: Micro-Vida & Movimento — BLOQUEADO NO SONO
  function cicloMicroVida() {
    if (disposed) return;
    if (!state.sleeping && state.visible && !isDragging && !anyModalOpen() && !currentActivity && !state.sick) {
      const mania = state.likes && state.likes.mania;
      const roll = Math.random();
      if ((state.personality === 'timido' || mania === 'espiador') && roll < 0.24) {
        peekAtEdge();
      } else if (roll < 0.58) {
        clearPeek();
        caminharPassos(2 + Math.floor(Math.random() * 3));
        if (Math.random() < 0.30) say(falarInteligente('passeio'), 2400);
      } else if (roll < 0.78 || (mania === 'ama_musica' && roll < 0.88)) {
        triggerAnim('dance', 20);
        if (mania === 'ama_musica' || mania === 'festeiro') spawnParticles('♪', 2);
      } else if (roll < 0.88) {
        const idleTxt = pegarFalaDoLote('idle');
        if (idleTxt) say(idleTxt, 3200);
      }
    }
    schedTimers.micro = setTimeout(cicloMicroVida, proxDelayDinamico(15000, 'micro', 8000, 45000));
  }

  // CANAL 2: Utility AI & Atividades Sims — BLOQUEADO NO SONO
  function cicloAtividadeSims() {
    if (disposed) return;
    if (!state.sleeping && state.visible && !isDragging && !anyModalOpen() && !currentActivity) {
      if (state.sick) {
        triggerAnim('sad', 24);
        say(falar('doente'), 3500);
      } else if (!checarEventoRaro()) {
        const limiarSujeira = temTraco('limpeza') ? 45 : 30;
        const motivos = [
          { k: 'hunger',    v: state.hunger,    tipo: 'fome' },
          { k: 'energy',    v: state.energy,    tipo: 'sono' },
          { k: 'hygiene',   v: state.hygiene,   tipo: 'higiene', limiar: limiarSujeira },
          { k: 'social',    v: state.social,    tipo: 'social' },
          { k: 'mental',    v: state.mental,    tipo: 'mental' },
          { k: 'happiness', v: state.happiness, tipo: 'tedio' }
        ].sort((a, b) => a.v - b.v);

        const pior = motivos[0];
        if (pior.v < (pior.limiar || 30)) {
          if (pior.k === 'energy' && pior.v < 12 && Date.now() >= (state.coffeeBlockUntil || 0)) {
            state.sleeping = true; state.sleepStartedAt = Date.now(); animState = 'sleep';
            say('Dormiu de exaustão... zZz 💤', 3000);
            saveState();
          } else if (pior.k === 'hygiene' && pior.v < 24) {
            state.hygiene = Math.min(100, state.hygiene + 4);
            spawnParticles('💨', 3);
            say(falarInteligente('higiene'), 3200);
            saveState();
          } else {
            triggerAnim('sad', 22);
            say(falarInteligente(pior.tipo), 3400);
          }
        } else {
          const favAct = state.likes && state.likes.favActivity;
          const mania = state.likes && state.likes.mania;
          const opcoes = [
            {
              score: (100 - state.mental) * 0.6 + (favAct === 'estudar' || mania === 'curioso_notas' ? 28 : 10),
              act: {
                thought: '📚 Lendo notas...', anim: 'sit', particle: '💡', durMs: 16000,
                onDone: () => { state.mental = Math.min(100, state.mental + 6); addSkillXP('erudicao', 4); }
              }
            },
            {
              score: (100 - state.energy) * 0.75 + (favAct === 'descansar' || mania === 'sonhador' ? 22 : 5),
              act: {
                thought: '🛋️ Relaxando...', anim: 'lie', durMs: 15000,
                onDone: () => { state.energy = Math.min(100, state.energy + 6); }
              }
            },
            {
              score: (100 - state.happiness) * 0.55 + (favAct === 'jogos_logica' ? 25 : 12),
              act: {
                thought: '🧩 Pensando num enigma...', anim: 'think', durMs: 14000,
                onDone: () => { state.mental = Math.min(100, state.mental + 5); addSkillXP('logica', 4); }
              }
            },
            {
              score: 26,
              act: {
                thought: '⭐ Lembrando da vontade...', anim: 'idle', durMs: 4500,
                onDone: () => {
                  const w = garantirWhimAtivo();
                  if (w) say('💭 ' + w.icon + ' ' + w.text + ' (+' + (w.reward || 4) + ' 🪙)', 3800);
                }
              }
            }
          ];

          if (isUpgradeActive('guitar')) {
            opcoes.push({
              score: (100 - state.happiness) * 0.65 + (favAct === 'musica' || mania === 'ama_musica' ? 35 : 18),
              act: {
                thought: '🎸 Tocando violão...', anim: 'dance', particle: '♪', sfx: 'music', durMs: 16000,
                onDone: () => { state.happiness = Math.min(100, state.happiness + 8); state.social = Math.min(100, state.social + 6); addSkillXP('musica', 5); }
              }
            });
          }

          opcoes.sort((a, b) => (b.score + Math.random() * 18) - (a.score + Math.random() * 18));
          iniciarAtividadeVisivel(opcoes[0].act);
        }
      }
    }
    schedTimers.sims = setTimeout(cicloAtividadeSims, proxDelayDinamico(65000, 'sims', 32000, 140000));
  }

  // CANAL 3: Curiosidade & IA Espontânea (exceção única no sono: Epifania)
  function cicloIAEspontanea() {
    if (disposed) return;
    const baseMin = Number((state.aiPerms && state.aiPerms.freqMin) || 10);
    const baseMs = Math.max(5, baseMin) * 60000;

    if (state.visible && !isDragging && !anyModalOpen()) {
      if (state.sleeping) {
        tentarEpifaniaNoSono().catch(() => {});
      } else if (state.aiPerms && state.aiPerms.espontanea !== 'off' && podeChamarIA()) {
        const nota = getCurrentNoteSafe();
        const ctxStr = nota && nota.content
          ? ('Nota aberta: "' + nota.title + '" — ' + String(nota.content).slice(0, 320))
          : ('Humor atual: ' + calcularHumor().label + ' · Clima: ' + getClimaAtual().label);
        if (state.aiPerms.espontanea === 'on') executarAtoIAEspontaneo(ctxStr).catch(() => {});
        else pedirPermissao(ctxStr);
      }
    }
    schedTimers.ia = setTimeout(cicloIAEspontanea, proxDelayDinamico(baseMs, 'ia', 240000, 2400000));
  }

  // CANAL 4: Lote Diário de Falas 1x/dia (12s após boot, depois a cada 6h)
  function cicloLoteDiario() {
    if (disposed) return;
    if (state.aiPerms && state.aiPerms.loteDiario && brain.lastBatchDate !== hojeStr() && navigator.onLine) {
      gerarLoteDiarioIA(false).catch(() => {});
    }
    schedTimers.lote = setTimeout(cicloLoteDiario, 6 * 3600000);
  }

  // CANAL 5: Banco Diário de Jogos 1x/dia na 1ª abertura (~28s após boot, retenção 5d)
  function cicloBancoJogosDiario() {
    if (disposed) return;
    if (typeof renovarBancoJogosIA === 'function' && state.aiPerms && state.aiPerms.bancoJogosDiario !== false && gameBank.lastDate !== hojeStr() && navigator.onLine) {
      renovarBancoJogosIA(false).catch(() => {});
    }
    schedTimers.bancoJogos = setTimeout(cicloBancoJogosDiario, 6 * 3600000);
  }

  function stopAllSchedulers() {
    cancelCurrentActivity();
    Object.keys(schedTimers).forEach((k) => {
      if (schedTimers[k]) { clearTimeout(schedTimers[k]); schedTimers[k] = null; }
    });
  }

  function startAllSchedulers() {
    stopAllSchedulers();
    schedTimers.micro      = setTimeout(cicloMicroVida, proxDelayDinamico(15000, 'micro', 8000, 30000));
    schedTimers.sims       = setTimeout(cicloAtividadeSims, proxDelayDinamico(50000, 'sims', 25000, 90000));
    const baseMin          = Number((state.aiPerms && state.aiPerms.freqMin) || 10);
    schedTimers.ia         = setTimeout(cicloIAEspontanea, proxDelayDinamico(baseMin * 60000, 'ia', 180000, 1800000));
    schedTimers.lote       = setTimeout(cicloLoteDiario, 12000);
    schedTimers.bancoJogos = setTimeout(cicloBancoJogosDiario, 28000);
  }

  // ============================================================
  // MÓDULO 25: AÇÕES v5.0.2, RENDERER PIXEL ART, TICK 45s E BOOT
  // ============================================================
  let frame = 0;
  let animState = state.sleeping ? 'sleep' : 'idle';
  let animTimer = 0;
  let speechTimer = null;
  let mouseX = state.x, mouseY = state.y;
  let isDragging = false, dragMoved = false;
  let dragOffsetX = 0, dragOffsetY = 0;
  let lastDragX = 0, lastDragDir = 0, shakeFlips = 0, shakeStart = 0;
  let pokeTimes = [];
  let longPressTimer = null;
  let particles = [];
  let ghostVisitUntil = 0;
  let disposed = false;
  let activeWalker = null;
  const timers = [];

  function stopWalker() {
    if (activeWalker) { clearInterval(activeWalker); activeWalker = null; }
  }

  function caminharPassos(steps) {
    if (state.sleeping) return;
    stopWalker();
    const dir = Math.random() < 0.5 ? -1 : 1;
    let i = 0;
    activeWalker = setInterval(() => {
      if (disposed || isDragging || state.sleeping) { stopWalker(); return; }
      state.x = Math.max(4, Math.min(window.innerWidth - 72, state.x + dir * 16));
      root.style.left = state.x + 'px';
      i++;
      if (i >= steps) stopWalker();
    }, 350);
    triggerAnim('walk', 12);
  }

  function say(text, duration) {
    if (!text) return;
    bubble.textContent = text;
    bubble.hidden = false;
    confirmBar.hidden = true;
    if (speechTimer) clearTimeout(speechTimer);
    speechTimer = setTimeout(() => { bubble.hidden = true; }, duration || 3500);
  }

  function triggerAnim(type, framesDuration) {
    if (state.sleeping && type !== 'sleep') return;
    animState = type;
    animTimer = framesDuration || 25;
  }

  function spawnParticles(symbol, qtd) {
    for (let i = 0; i < (qtd || 4); i++) {
      particles.push({
        x: 16 + Math.random() * 32, y: 12 + Math.random() * 14,
        vy: -0.55 - Math.random() * 0.45, life: 24, symbol
      });
    }
  }

  function checkCanInteract(action) {
    if (state.sleeping && action !== 'wake') return { ok: false, msg: state.name + ' está dormindo... 💤' };
    if (state.sick && action !== 'heal' && action !== 'wake' && action !== 'feed') {
      return { ok: false, msg: state.name + ' está doente 🤒! Dê 💊 Remédio ou deixe dormir.' };
    }
    if (state.hunger <= 3 && action !== 'feed' && action !== 'heal') return { ok: false, msg: 'Sem forças de fome! Alimente primeiro 🍖' };
    if (action === 'play' || action === 'game') {
      if (state.hunger < 15) return { ok: false, msg: 'Com fome não consigo brincar... 🍖' };
      if (state.energy < 15) return { ok: false, msg: 'Sem energia agora... 💤' };
      if (state.hygiene < 12) return { ok: false, msg: 'Tô sujinho demais! Banho primeiro 🧼' };
    }
    return { ok: true };
  }

  function registrarCutucada() {
    const agora = Date.now();
    pokeTimes = pokeTimes.filter((t) => (agora - t) <= 2200);
    pokeTimes.push(agora);
    if (pokeTimes.length >= 4) {
      pokeTimes = [];
      if (temTraco('inabalavel')) {
        say('Hehe, não adianta me cutucar — sou inabalável! 🧘', 2600);
        playSfx('click');
        return true;
      }
      addMoodlet('irritado');
      state.happiness = Math.max(0, state.happiness - 6);
      triggerAnim('angry', 30);
      spawnParticles('💢', 4);
      playSfx('grump');
      say(falar('irritado'), 3000);
      saveState();
      return true;
    }
    return false;
  }

  function petHead() {
    if (state.sleeping) { say(state.name + ' está dormindo... zZz', 2000); return; }
    clearPeek();
    if (registrarCutucada()) return;

    if (temMoodlet('irritado')) {
      removeMoodlet('irritado');
      state.social = Math.min(100, (state.social || 0) + 10);
      state.happiness = Math.min(100, (state.happiness || 0) + 6);
      registrarAcaoPositiva(2);
      addSkillXP('carisma', 4);
      cumprirWhimSeCombinar('pet_head');
      triggerAnim('happy', 22);
      spawnParticles('♥', 4);
      playSfx('pet');
      say('Ufa... cafuné na cabeça me acalmou! 💛', 2600);
      saveState();
      return;
    }

    state.carinhosSeguidos = (state.carinhosSeguidos || 0) + 1;
    let bonusSocial = state.personality === 'timido' ? 16 : state.personality === 'rabugento' ? 7 : 12;
    if (temTraco('solitario')) bonusSocial = Math.round(bonusSocial * 0.7);
    state.social = Math.min(100, (state.social || 0) + bonusSocial);
    state.happiness = Math.min(100, (state.happiness || 0) + 7);
    registrarAcaoPositiva(1);
    addSkillXP('carisma', 3);
    if (state.carinhosSeguidos >= 2) addMoodlet('carinhoso');
    cumprirWhimSeCombinar('pet_head');

    playSfx('pet');
    if (state.carinhosSeguidos >= 4) {
      triggerAnim('shy', 24);
      say(falarInteligente('carinho') + ' (envergonhado!)', 2400);
      state.carinhosSeguidos = 0;
    } else {
      triggerAnim('happy', 22);
      spawnParticles('♥', 4);
      say(falarInteligente('carinho'), 2200);
    }
    saveState();
  }

  function tickleBelly() {
    if (state.sleeping) { say(state.name + ' está dormindo... zZz', 2000); return; }
    clearPeek();
    if (registrarCutucada()) return;
    const mania = state.likes && state.likes.mania;

    if (state.sick || temMoodlet('tonto')) {
      triggerAnim('sad', 22);
      playSfx('grump');
      say(state.sick ? falar('doente') : falar('tonto'), 2600);
      return;
    }

    if (temMoodlet('irritado')) {
      if (mania === 'ama_cocegas') {
        removeMoodlet('irritado');
        state.happiness = Math.min(100, (state.happiness || 0) + 12);
        addMoodlet('brincalhao');
        cumprirWhimSeCombinar('pet_belly');
        triggerAnim('excited', 22);
        spawnParticles('★', 4);
        playSfx('tickle');
        say('Hahaha! Não consigo ficar bravo com cócegas! 🤭', 2800);
        saveState();
        return;
      }
      triggerAnim('angry', 22);
      playSfx('grump');
      say('Ainda tô irritado! 💢 Faz cafuné na cabeça ou me dá um 🍵 Chá primeiro.', 2900);
      return;
    }

    if (mania === 'odeia_cocegas') {
      if (!temTraco('inabalavel')) addMoodlet('irritado');
      state.happiness = Math.max(0, state.happiness - 5);
      triggerAnim('angry', 26);
      spawnParticles('💢', 3);
      playSfx('grump');
      say(falar('cocegas_bravo'), 2600);
      saveState();
      return;
    }

    const bonusHap = mania === 'ama_cocegas' ? 16 : 10;
    state.happiness = Math.min(100, (state.happiness || 0) + bonusHap);
    state.social = Math.min(100, (state.social || 0) + 8);
    registrarAcaoPositiva(1);
    addSkillXP('agilidade', 2);
    if (mania === 'ama_cocegas') addMoodlet('brincalhao');
    cumprirWhimSeCombinar('pet_belly');
    triggerAnim('excited', 22);
    spawnParticles('★', 4);
    playSfx('tickle');
    say(falarInteligente('cocegas'), 2400);
    saveState();
  }

  function feedFood(foodId) {
    if (state.sleeping) { say('Acorde ' + state.name + ' antes de alimentar!', 2400); return false; }
    clearPeek();
    cancelCurrentActivity();
    const food = getComida(foodId);
    const preco = precoComidaEfetivo(food);

    if (state.hunger >= 96 && food.hunger >= 20) {
      state.overfedUntil = Date.now() + 8 * 60000;
      addMoodlet('lombeira');
      playSfx('grump');
      say('Já estou estufado! Bateu uma lombeira 😴', 2600);
      saveState();
      return false;
    }

    if (preco > 0 && !gastarMoedas(preco)) {
      SEI.notify('🪙 Moedas insuficientes! Precisa de ' + preco + ' 🪙.');
      return false;
    }

    flyFoodAnimation(food.emoji);

    const pago = food.price > 0;
    const bonMult = (state.aspiration === 'bonvivant' && pago) ? 1.25 : 1;
    const comilaoHap = (temTraco('comilao') && pago) ? 1.5 : 1;
    const likes = state.likes || {};

    state.hunger    = Math.min(100, Math.max(0, (state.hunger || 0) + Math.round(food.hunger * bonMult)));
    state.energy    = Math.min(100, Math.max(0, (state.energy || 0) + Math.round(food.energy * bonMult)));
    state.happiness = Math.min(100, Math.max(0, (state.happiness || 0) + Math.round(food.happiness * bonMult * comilaoHap)));
    state.hygiene   = Math.min(100, Math.max(0, (state.hygiene || 0) + food.hygiene));
    state.social    = Math.min(100, Math.max(0, (state.social || 0) + food.social));
    state.mental    = Math.min(100, Math.max(0, (state.mental || 0) + food.mental));

    if (likes.mania === 'guloso_doce' && (food.id === 'cupcake' || food.id === 'sorvete')) {
      state.happiness = Math.min(100, state.happiness + 10);
      addMoodlet('euforico_doce');
    }
    if (likes.mania === 'cafeinado' && food.id === 'cafe') {
      state.mental = Math.min(100, state.mental + 12);
      addMoodlet('focado', 1.4);
    }

    (food.clearMoodlets || []).forEach(removeMoodlet);
    if (food.blockSleepMin > 0) state.coffeeBlockUntil = Date.now() + food.blockSleepMin * 60000;
    if (food.healBoost) state.sickCounter = Math.max(0, (state.sickCounter || 0) - 6);
    if (state.hunger > 94 && food.hunger >= 30) {
      state.overfedUntil = Date.now() + 6 * 60000;
      addMoodlet('lombeira');
    }

    let falaFinal = 'Nham nham! ' + food.emoji + ' ' + food.label + ' delicioso!';
    if (likes.favFood === food.id) {
      if (food.moodlet) addMoodlet(food.moodlet, 1.8);
      else addMoodlet('euforico_doce');
      state.happiness = Math.min(100, state.happiness + 12);
      registrarAcaoPositiva((food.affinity || 2) + 3);
      triggerAnim('excited', 28);
      spawnParticles('💛', 6);
      playSfx('win');
      falaFinal = falar('comida_fav') + ' (' + food.emoji + ')';
    } else if (likes.hateFood === food.id) {
      addMoodlet('enjoado');
      state.happiness = Math.max(0, state.happiness - 8);
      triggerAnim('sad', 26);
      spawnParticles('🤢', 4);
      playSfx('grump');
      falaFinal = falar('comida_odeia');
    } else {
      if (food.moodlet) addMoodlet(food.moodlet);
      registrarAcaoPositiva(food.affinity || 2);
      triggerAnim('eat', 26);
      spawnParticles('✦', 4);
      playSfx(food.sfx || 'eat');
    }

    avancarMissao('careActions');
    registrarEventoDiario('comida', pago ? 2 : 1, 'Comeu ' + food.emoji + ' ' + food.label);
    if (pago) cumprirWhimSeCombinar('food_paid');
    if (food.id === 'cafe') cumprirWhimSeCombinar('food_cafe');
    if (food.id === 'cupcake') cumprirWhimSeCombinar('food_cupcake');

    say(falaFinal, 2800);
    saveState();
    return true;
  }

  function bathPet(fromScrub) {
    if (state.sleeping) { say('Acorde ' + state.name + ' antes do banho!', 2400); return; }
    clearPeek();
    cancelCurrentActivity();
    state.hygiene = 100;
    const mania = state.likes && state.likes.mania;
    const amaBanho = isUpgradeActive('bath') || temTraco('limpeza') || state.personality === 'zen' || mania === 'ama_banho';
    if (fromScrub) {
      state.happiness = Math.min(100, state.happiness + (amaBanho ? 18 : 10));
      addMoodlet('espumoso');
      say('Que banho de espuma caprichado! Tô brilhando! 🫧✨', 2800);
    } else if (amaBanho) {
      const bon = state.aspiration === 'bonvivant' ? 16 : 12;
      state.happiness = Math.min(100, state.happiness + bon);
      addMoodlet('fresquinho');
      say('Banho perfeito! Renovado! 🫧✨', 2700);
    } else if (mania === 'odeia_banho') {
      state.happiness = Math.max(0, state.happiness - 10);
      say('Brrr! Eu detesto banho, mas tô limpo! 💨🧼', 2700);
    } else {
      state.happiness = Math.max(0, state.happiness - 5);
      addMoodlet('fresquinho', 0.7);
      say('Brrr! Limpinho e cheiroso! 🧼🫧', 2600);
    }
    registrarAcaoPositiva(fromScrub ? 3 : 2);
    avancarMissao('careActions');
    registrarEventoDiario('banho', 1, fromScrub ? 'Tomou banho de espuma' : 'Tomou banho');
    cumprirWhimSeCombinar('bath');
    triggerAnim('excited', 22);
    spawnParticles('🫧', 6);
    playSfx('bath');
    saveState();
  }

  function healPet() {
    const custo = (state.coins || 0) >= PRECO_REMEDIO ? PRECO_REMEDIO : 0;
    if (custo > 0) gastarMoedas(custo);
    state.sick = false;
    state.sickCounter = 0;
    state.energy = Math.min(100, Math.max(state.energy, 48));
    state.hunger = Math.min(100, Math.max(state.hunger, 48));
    removeMoodlet('enjoado');
    addMoodlet('revigorado');
    registrarAcaoPositiva(4);
    registrarEventoDiario('saude', 4, 'Foi curado com remédio');
    triggerAnim('happy', 26);
    spawnParticles('💚', 5);
    playSfx('heal');
    say('Remédio tomado! Já me sinto bem melhor! 💊✨', 3000);
    saveState();
  }

  function playPet() {
    const check = checkCanInteract('play');
    if (!check.ok) { say(check.msg, 2500); return; }
    clearPeek();
    cancelCurrentActivity();
    const temBola = isUpgradeActive('ball');
    const temCubo = isUpgradeActive('cube');
    let hapGain = temBola ? 30 : 20;
    if (state.aspiration === 'arcade') hapGain = Math.round(hapGain * 1.3);
    const eneCost = temBola ? 8 : 11;

    state.happiness = Math.min(100, state.happiness + hapGain);
    state.social = Math.min(100, (state.social || 0) + 10);
    if (temCubo) { state.mental = Math.min(100, (state.mental || 0) + 12); addSkillXP('logica', 5); }
    addSkillXP('agilidade', 5);
    state.energy = Math.max(0, state.energy - eneCost);
    state.hunger = Math.max(0, state.hunger - 7);
    state.hygiene = Math.max(0, (state.hygiene || 80) - 8);
    addMoodlet('brincalhao');
    registrarAcaoPositiva(2);
    avancarMissao('careActions');
    cumprirWhimSeCombinar('play');
    triggerAnim('excited', 28);
    spawnParticles('★', 5);
    playSfx('tickle');
    say(temCubo ? 'Brincadeira esperta com o Cubo! 🎾🧩' : 'Eba! Isso foi super divertido! 🎾', 2500);
    saveState();
  }

  function playMusic() {
    if (!hasUpgradeOwned('guitar')) return;
    if (isUpgradeWorn('guitar')) {
      SEI.notify('🔧 O Mini Violão precisa de reparo na aba 🛍️ Loja!');
      return;
    }
    const check = checkCanInteract('play');
    if (!check.ok) { say(check.msg, 2500); return; }
    clearPeek();
    cancelCurrentActivity();
    state.social = Math.min(100, (state.social || 0) + 20);
    state.happiness = Math.min(100, (state.happiness || 0) + 20);
    state.mental = Math.min(100, (state.mental || 0) + 8);
    state.energy = Math.max(0, state.energy - 6);
    addSkillXP('musica', 10);
    addMoodlet('musical');
    registrarAcaoPositiva(3);
    avancarMissao('careActions');
    triggerAnim('dance', 34);
    spawnParticles('♪', 6);
    playSfx('music');
    say(falar('musica'), 3000);
    saveState();
  }

  function toggleSleep() {
    if (state.sleeping) {
      const dormiuMs = Date.now() - (Number(state.sleepStartedAt) || 0);
      state.sleeping = false;
      state.sleepStartedAt = 0;
      animState = 'idle';
      if (ehNoite() && state.energy < 60 && !temTraco('coruja')) {
        state.happiness = Math.max(0, state.happiness - 5);
        addMoodlet('irritado', 0.6);
        playSfx('grump');
        say('Hmpf... me acordar de madrugada? 🌙😾', 2800);
      } else {
        playSfx('pet');
        if (dormiuMs >= 2 * 60000) gerarSonhoAoAcordar();
        else say('Bom dia! Pronto para ajudar! ☀️', 2400);
      }
    } else {
      if (Date.now() < (state.coffeeBlockUntil || 0)) {
        playSfx('click');
        say('Ainda estou ligado no ☕ Café! Não consigo dormir agora!', 2800);
        return;
      }
      clearPeek();
      cancelCurrentActivity();
      stopWalker();
      state.sleeping = true;
      state.sleepStartedAt = Date.now();
      animState = 'sleep';
      cumprirWhimSeCombinar('sleep');
      say(falar('sono') || 'Boa noite... zZz 💤', 2500);
    }
    saveState();
  }

  function toggleVisibility(force) {
    state.visible = typeof force === 'boolean' ? force : !state.visible;
    root.hidden = !state.visible;
    closePetMenu();
    confirmBar.hidden = true;
    saveState();
    SEI.notify(state.visible ? '👾 ' + state.name + ' apareceu!' : '👾 ' + state.name + ' escondido (Alt+P)');
  }

  function getAccentHex() {
    if (state.colorMode !== 'accent') return state.colorMode;
    return getComputedStyle(document.documentElement).getPropertyValue('--accent').trim() || '#6366f1';
  }
  function resolvePixel(ch, mainColor, spObj) {
    if (state.sick && ch === '2') return '#84cc16';
    if (spObj && spObj.palette && spObj.palette[ch]) return spObj.palette[ch];
    if (ch === '2') return mainColor;
    if (ch === '3') return '#ffffff';
    if (ch === '4') return '#0f172a';
    return '#18181b';
  }
  function drawPixel(gx, gy, color) {
    ctx.fillStyle = color;
    ctx.fillRect(gx * 4, gy * 4, 4, 4);
  }

  function renderPet() {
    ctx.clearRect(0, 0, 64, 64);

    const auraObj = getAura(state.aura);
    if (auraObj && typeof auraObj.render === 'function') {
      auraObj.render(ctx, frame);
    }

    const fase = getFaseVida();
    const scale = fase.scale || 1;
    ctx.save();
    if (scale < 1) {
      const pad = (64 * (1 - scale)) / 2;
      ctx.translate(pad, pad * 1.4);
      ctx.scale(scale, scale);
    }

    const spObj = getEspecie(state.species);
    const mainColor = getAccentHex();
    const grid = spObj.sprite;
    const humor = calcularHumor();
    const lowMood = humor.critico || humor.id === 'melancolico' || humor.id === 'sozinho';
    const isAngry = animState === 'angry' || humor.id === 'irritado' || humor.id === 'rabugento';
    const isDizzy = animState === 'dizzy' || humor.id === 'tonto';
    const isStartled = humor.id === 'susto';
    const isSickly = state.sick || humor.id === 'enjoado';

    let offsetY = 1, squash = 0, offsetX = 0;
    if (isDizzy) { offsetX = (frame % 4 < 2) ? -1 : 1; offsetY = 2; }
    else if (animState === 'happy' || animState === 'excited' || animState === 'walk') offsetY = (frame % 4 < 2) ? 0 : 1;
    else if (animState === 'sleep' || animState === 'lie') { offsetY = 4; squash = 2; }
    else if (animState === 'sit') { offsetY = 2; squash = 1; }
    else if (animState === 'dance') offsetY = (frame % 8 < 4) ? 0 : 1;
    else if (lowMood || animState === 'sad') offsetY = 2;
    else offsetY = (frame % 16 >= 12) ? 2 : 1;
    if (animState === 'excited') offsetY = (frame % 4 < 2) ? 0 : 3;

    const baseAlpha = spObj.alpha || 1;
    for (let y = 0; y < grid.length; y++) {
      const row = grid[y], yy = y + offsetY - squash;
      if (yy < 0) continue;
      for (let x = 0; x < row.length; x++) {
        if (row[x] === '.') continue;
        const xx = x + offsetX;
        if (xx < 0 || xx > 15) continue;
        ctx.globalAlpha = baseAlpha;
        drawPixel(xx, yy, resolvePixel(row[x], mainColor, spObj));
        ctx.globalAlpha = 1;
      }
    }

    const eyeY = Math.max(2, (spObj.eyeBaseY || 6) + offsetY - squash);
    const px = (gx, gy, col) => drawPixel(gx + offsetX, gy, col);

    if (state.sick) {
      px(4, eyeY, '#111827'); px(5, eyeY + 1, '#111827');
      px(10, eyeY + 1, '#111827'); px(11, eyeY, '#111827');
    } else if (isDizzy) {
      const alt = frame % 2 === 0;
      px(4, eyeY + (alt ? 0 : 1), '#111827'); px(5, eyeY + (alt ? 1 : 0), '#facc15');
      px(10, eyeY + (alt ? 1 : 0), '#facc15'); px(11, eyeY + (alt ? 0 : 1), '#111827');
    } else if (animState === 'sleep' || animState === 'lie') {
      px(4, eyeY + 1, '#18181b'); px(5, eyeY + 1, '#18181b');
      px(10, eyeY + 1, '#18181b'); px(11, eyeY + 1, '#18181b');
    } else if (isStartled) {
      px(4, eyeY - 1, '#ffffff'); px(5, eyeY - 1, '#ffffff');
      px(4, eyeY, '#ffffff'); px(5, eyeY, '#111827'); px(4, eyeY + 1, '#ffffff'); px(5, eyeY + 1, '#ffffff');
      px(10, eyeY - 1, '#ffffff'); px(11, eyeY - 1, '#ffffff');
      px(10, eyeY, '#111827'); px(11, eyeY, '#ffffff'); px(10, eyeY + 1, '#ffffff'); px(11, eyeY + 1, '#ffffff');
    } else if (isAngry) {
      px(4, eyeY - 1, '#111827'); px(5, eyeY, '#111827');
      px(11, eyeY - 1, '#111827'); px(10, eyeY, '#111827');
      px(4, eyeY + 1, '#ffffff'); px(5, eyeY + 1, '#ef4444');
      px(10, eyeY + 1, '#ef4444'); px(11, eyeY + 1, '#ffffff');
    } else if (humor.id === 'enjoado') {
      px(4, eyeY + 1, '#18181b'); px(5, eyeY, '#18181b');
      px(10, eyeY, '#18181b'); px(11, eyeY + 1, '#18181b');
      px(3, eyeY + 2, '#84cc16'); px(12, eyeY + 2, '#84cc16');
    } else if (animState === 'happy' || animState === 'excited' || animState === 'dance' || humor.id === 'euforico' || humor.id === 'carinhoso') {
      px(4, eyeY, '#ffffff'); px(5, eyeY - 1, '#ffffff'); px(6, eyeY, '#ffffff');
      px(9, eyeY, '#ffffff'); px(10, eyeY - 1, '#ffffff'); px(11, eyeY, '#ffffff');
      if (humor.id === 'carinhoso') {
        px(3, eyeY + 2, '#fb7185'); px(12, eyeY + 2, '#fb7185');
      }
    } else if (animState === 'shy') {
      px(4, eyeY, '#18181b'); px(5, eyeY, '#18181b');
      px(10, eyeY, '#18181b'); px(11, eyeY, '#18181b');
      px(3, eyeY + 2, '#fb7185'); px(12, eyeY + 2, '#fb7185');
    } else {
      const eyeBg = spObj.isBot ? '#38bdf8' : '#ffffff';
      px(4, eyeY, eyeBg); px(5, eyeY, eyeBg); px(4, eyeY + 1, eyeBg); px(5, eyeY + 1, eyeBg);
      px(10, eyeY, eyeBg); px(11, eyeY, eyeBg); px(10, eyeY + 1, eyeBg); px(11, eyeY + 1, eyeBg);
      if (!spObj.isBot) {
        const rect = canvas.getBoundingClientRect();
        const dx = mouseX - (rect.left + 32), dy = mouseY - (rect.top + 32);
        const lx = dx > 25 ? 1 : 0, ly = (lowMood ? 1 : (dy > 25 ? 1 : 0));
        px(4 + lx, eyeY + ly, '#111827');
        px(10 + lx, eyeY + ly, '#111827');
      }
    }

    const mouthY = eyeY + 3;
    if (isStartled) {
      px(7, mouthY, '#111827'); px(8, mouthY, '#111827');
      px(7, mouthY + 1, '#ef4444'); px(8, mouthY + 1, '#ef4444');
    } else if (animState === 'eat' && frame % 4 < 2) {
      px(7, mouthY, '#ef4444'); px(8, mouthY, '#ef4444'); px(7, mouthY + 1, '#991b1b');
    } else if (isAngry || isSickly) {
      px(7, mouthY + 1, '#111827'); px(8, mouthY + 1, '#111827');
    } else if (animState === 'happy' || animState === 'excited' || animState === 'dance') {
      px(7, mouthY, '#f43f5e'); px(8, mouthY, '#f43f5e');
    } else if (lowMood) {
      px(7, mouthY + 1, '#f43f5e'); px(8, mouthY + 1, '#f43f5e');
    }

    const topY = (spObj.topY !== undefined ? spObj.topY : 1) + offsetY - squash;
    const accObj = getAcessorio(state.accessory);
    if (accObj && typeof accObj.draw === 'function') {
      accObj.draw(px, topY, eyeY, offsetY, squash);
    }

    ctx.restore();

    if (fase.badgeColor) {
      ctx.fillStyle = fase.badgeColor;
      ctx.fillRect(2, 2, 5, 5);
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(4, 4, 2, 2);
    }

    const clima = getClimaAtual();
    if (clima.particle && frame % 28 === 0 && !state.sleeping) {
      particles.push({ x: 8 + Math.random() * 48, y: 4, vy: clima.id === 'chuva' ? 1.2 : 0.35, life: 22, symbol: clima.particle });
    }

    if (animState === 'sleep') { ctx.fillStyle = '#94a3b8'; ctx.font = 'bold 10px monospace'; ctx.fillText('z', 48, 16 - (frame % 8) * 1.1); }
    else if (isDizzy && frame % 8 === 0) spawnParticles('💫', 1);
    else if (isAngry && frame % 16 === 0) spawnParticles('💢', 1);
    else if ((humor.id === 'inspirado' || humor.id === 'focado') && frame % 26 === 0) spawnParticles('💡', 1);
    else if (state.hygiene < 25 && frame % 12 === 0) spawnParticles('💨', 1);
    else if (state.social < 25 && frame % 18 === 0) spawnParticles('🥺', 1);

    if (Date.now() < ghostVisitUntil) {
      ctx.globalAlpha = 0.65; ctx.font = '14px sans-serif';
      ctx.fillText('👻', 2, 16 + Math.sin(frame * 0.4) * 3);
      ctx.globalAlpha = 1;
    }
    for (let i = particles.length - 1; i >= 0; i--) {
      const p = particles[i];
      ctx.fillStyle = p.symbol === '♥' ? '#f43f5e' : '#facc15';
      ctx.font = '12px sans-serif';
      ctx.fillText(p.symbol, p.x, p.y);
      p.y += p.vy; p.life--;
      if (p.life <= 0) particles.splice(i, 1);
    }
  }

  function regInterval(fn, ms) { const id = setInterval(fn, ms); timers.push(id); return id; }

  regInterval(() => {
    frame++;
    if (animTimer > 0) { animTimer--; if (animTimer === 0) animState = state.sleeping ? 'sleep' : 'idle'; }
    if (state.visible) renderPet();
  }, 180);

  regInterval(() => {
    if (!state.visible) return;
    limparMoodletsExpirados();
    garantirWhimAtivo();
    const mod = getDecayMods();
    const preguica = Date.now() < (state.overfedUntil || 0);

    if (state.sleeping) {
      const bedMult = isUpgradeActive('bed') ? 1.45 : 1;
      const rec = (ehNoite() ? 7.5 : 5.0) * bedMult * (preguica ? 0.75 : 1) * (state.personality === 'hiper' ? 0.85 : 1);
      state.energy = Math.min(100, state.energy + rec);
      state.hunger = Math.max(0, state.hunger - 0.8 * mod.hunger);
      if (state.energy >= 100) {
        state.sleeping = false;
        state.sleepStartedAt = 0;
        if (state.sick) { state.sick = false; state.sickCounter = 0; }
        animState = 'idle';
        gerarSonhoAoAcordar();
      }
    } else {
      state.hunger    = Math.max(0, state.hunger    - 1.6 * mod.hunger);
      state.energy    = Math.max(0, state.energy    - 0.9 * mod.energy * (preguica ? 1.3 : 1));
      const hapMult   = (state.hygiene < 20 && !isUpgradeActive('shield')) ? 2.0 : 1.0;
      state.happiness = Math.max(0, state.happiness - 1.0 * mod.happiness * hapMult);
      state.hygiene   = Math.max(0, state.hygiene   - 0.55 * mod.hygiene);
      state.social    = Math.max(0, state.social    - 0.65 * mod.social);
      state.mental    = Math.max(0, state.mental    - 0.75 * mod.mental);

      if (temTraco('coruja') && ehNoite() && state.energy > 35 && !temMoodlet('inspirado')) addMoodlet('inspirado');
      if (state.likes && state.likes.mania === 'madrugador' && ehManha() && state.energy > 45 && !temMoodlet('inspirado')) addMoodlet('inspirado');

      if (state.energy <= 0 && Date.now() >= (state.coffeeBlockUntil || 0)) {
        clearPeek();
        cancelCurrentActivity();
        stopWalker();
        state.sleeping = true;
        state.sleepStartedAt = Date.now();
        animState = 'sleep';
        say('Tão cansado... dormindo... 💤', 2500);
      }
    }

    if (!isUpgradeActive('shield')) {
      const criticos = [state.hunger, state.energy, state.happiness, state.hygiene, state.social, state.mental].filter((v) => v < 10).length;
      if (criticos >= 2) {
        state.sickCounter = (state.sickCounter || 0) + 1;
        if (state.sickCounter >= 13 && !state.sick) {
          state.sick = true;
          registrarEventoDiario('saude', 4, 'Ficou doente por falta de cuidados');
          say(falar('doente'), 4000);
        }
      } else {
        state.sickCounter = Math.max(0, (state.sickCounter || 0) - 2);
      }
    }

    if (Date.now() - (state.lastDiaryCompactAt || 0) > 6 * 3600000) {
      compactarDiarioSeNecessario(true);
    }
    saveState();
    if (!modalBg.hidden && !panels.status.hidden) refreshBars();
  }, 45000);

  function onMouseMove(e) {
    mouseX = e.clientX; mouseY = e.clientY;
    if (!isDragging) return;
    const nx = Math.max(4, Math.min(window.innerWidth - 72, e.clientX - dragOffsetX));
    const ny = Math.max(4, Math.min(window.innerHeight - 72, e.clientY - dragOffsetY));
    if (Math.hypot(nx - state.x, ny - state.y) > 4) {
      dragMoved = true;
      if (longPressTimer) { clearTimeout(longPressTimer); longPressTimer = null; }
    }

    const dx = e.clientX - lastDragX;
    if (Math.abs(dx) > 16) {
      const dir = Math.sign(dx);
      const agora = Date.now();
      if (agora - shakeStart > 1400) { shakeFlips = 0; shakeStart = agora; }
      if (lastDragDir && dir !== lastDragDir) {
        shakeFlips++;
        if (shakeFlips >= 4 && !state.sleeping) {
          shakeFlips = 0;
          addMoodlet('tonto');
          triggerAnim('dizzy', 38);
          spawnParticles('💫', 5);
          playSfx('dizzy');
          say(falar('tonto'), 3200);
          saveState();
        }
      }
      lastDragDir = dir;
      lastDragX = e.clientX;
    }

    state.x = nx; state.y = ny;
    root.style.left = state.x + 'px';
    root.style.top  = state.y + 'px';
  }

  function onMouseUp() {
    if (longPressTimer) { clearTimeout(longPressTimer); longPressTimer = null; }
    root.classList.remove('dragging');
    if (isDragging) { isDragging = false; if (dragMoved) saveState(); }
  }

  function onPointerDown(e) {
    if (e.button && e.button !== 0) return;
    stopWalker();
    clearPeek();
    cancelCurrentActivity();
    root.classList.add('dragging');
    isDragging = true; dragMoved = false;
    const cx = e.touches ? e.touches[0].clientX : e.clientX;
    const cy = e.touches ? e.touches[0].clientY : e.clientY;
    dragOffsetX = cx - state.x; dragOffsetY = cy - state.y;
    lastDragX = cx; lastDragDir = 0; shakeFlips = 0; shakeStart = Date.now();
    if (e.touches) {
      longPressTimer = setTimeout(() => {
        if (!dragMoved && isDragging) { isDragging = false; dragMoved = true; root.classList.remove('dragging'); openPetMenu(); }
      }, 450);
    }
  }

  function onTouchMove(e) {
    if (!isDragging || !e.touches || !e.touches[0]) return;
    if (e.cancelable) e.preventDefault();
    onMouseMove({ clientX: e.touches[0].clientX, clientY: e.touches[0].clientY });
  }

  canvasWrap.addEventListener('mousedown', onPointerDown);
  canvasWrap.addEventListener('touchstart', onPointerDown, { passive: true });
  document.addEventListener('mousemove', onMouseMove);
  document.addEventListener('touchmove', onTouchMove);
  document.addEventListener('mouseup', onMouseUp);
  document.addEventListener('touchend', onMouseUp);

  canvasWrap.addEventListener('click', (e) => {
    e.stopPropagation();
    if (dragMoved) return;
    const rect = canvas.getBoundingClientRect();
    const relY = e.clientY - rect.top;
    if (relY >= rect.height * 0.52) tickleBelly();
    else petHead();
  });
  canvasWrap.addEventListener('dblclick', (e) => { e.stopPropagation(); openPetMenu(); });
  canvasWrap.addEventListener('contextmenu', (e) => { e.preventDefault(); openPetMenu(); });

  function onKeyDown(e) {
    if (e.altKey && (e.key === 'p' || e.key === 'P')) { e.preventDefault(); toggleVisibility(); return; }
    if (e.key === 'Escape') {
      if (!gameModal.hidden) closeGame();
      else if (!bathModal.hidden) closeBathOverlay();
      else if (!aiModal.hidden) closeAIPanel();
      else if (!menuModal.hidden) closePetMenu();
      else if (!modalBg.hidden) modalBg.hidden = true;
      return;
    }
    if (!state.visible || state.sleeping || anyModalOpen()) return;
    const tag = (document.activeElement && document.activeElement.tagName) || '';
    if (tag === 'INPUT' || tag === 'TEXTAREA' || (document.activeElement && document.activeElement.isContentEditable)) return;
    const step = 16;
    let moved = false;
    if (e.key === 'ArrowLeft')  { state.x = Math.max(4, state.x - step); moved = true; }
    if (e.key === 'ArrowRight') { state.x = Math.min(window.innerWidth - 72, state.x + step); moved = true; }
    if (e.key === 'ArrowUp')    { state.y = Math.max(4, state.y - step); moved = true; }
    if (e.key === 'ArrowDown')  { state.y = Math.min(window.innerHeight - 72, state.y + step); moved = true; }
    if (moved) { e.preventDefault(); clearPeek(); root.style.left = state.x + 'px'; root.style.top = state.y + 'px'; triggerAnim('walk', 10); saveState(); }
  }
  document.addEventListener('keydown', onKeyDown);

  if (typeof SEI.on === 'function') {
    SEI.on('onNoteSave', (nota) => {
      if (disposed || !state.visible || state.sleeping) return;
      let menBonus = 12;
      if (isUpgradeActive('shelf')) menBonus = Math.round(menBonus * 1.5);
      if (temTraco('leitor')) menBonus = Math.round(menBonus * 1.5);
      if (state.aspiration === 'erudito') menBonus = Math.round(menBonus * 1.3);

      state.happiness = Math.min(100, state.happiness + 5);
      state.mental = Math.min(100, (state.mental || 0) + menBonus);
      addSkillXP('erudicao', state.aspiration === 'erudito' ? 9 : 6);
      if (isUpgradeActive('shelf') || temTraco('leitor') || state.aspiration === 'erudito') {
        addMoodlet('inspirado');
      }

      const hoje = hojeStr();
      if (state.noteCoinDate !== hoje) { state.noteCoinDate = hoje; state.noteCoinsToday = 0; }
      let coinSuffix = '';
      if ((state.noteCoinsToday || 0) < 3) {
        state.noteCoinsToday++;
        ganharMoedas(2);
        coinSuffix = ' (+2 🪙)';
      }

      registrarAcaoPositiva(2);
      avancarMissao('notesSaved');
      cumprirWhimSeCombinar('note_save');
      registrarEventoDiario('nota', 2, 'Salvou nota "' + ((nota && nota.title) || 'Nota').slice(0, 32) + '"');
      triggerAnim(state.personality === 'hiper' ? 'dance' : 'happy', 16);
      say(falarInteligente('salvo') + coinSuffix, 2600);
      saveState();
    });
    SEI.on('onWorkspaceChange', () => {
      if (disposed || !state.visible || state.sleeping) return;
      say('Novo espaço! 👀', 2000);
    });
  }

  if (typeof SEI.addToolButton === 'function') {
    SEI.addToolButton({
      id: 'sei-pet-ia',
      icon: '👾',
      label: 'AIPIM',
      title: 'Abrir AIPIM — Assistente Inteligente Pixelado Mascote',
      onClick: () => { if (!state.visible) toggleVisibility(true); openPetMenu(); }
    });
  }

  if (petStore) {
    Promise.all([
      petStore.get('state', null),
      petStore.get('diary', null),
      petStore.get('brain', null),
      petStore.get('gamebank', null)
    ]).then(([sDb, dDb, bDb, gbDb]) => {
      if (disposed) return;
      if (sDb && (Number(sDb.lastSeen) || 0) > (Number(state.lastSeen) || 0)) {
        hidratarEstado(sDb);
        aplicarDecaimentoOffline(sDb);
        root.style.left = state.x + 'px';
        root.style.top  = state.y + 'px';
        root.hidden = !state.visible;
        syncAllCoinBadges();
      }
      if (dDb && typeof dDb === 'object' && (Number(dDb.updatedAt) || 0) > (Number(diary.updatedAt) || 0)) {
        diary = Object.assign({}, defaultDiary, dDb);
      }
      if (bDb && typeof bDb === 'object' && (Number(bDb.updatedAt) || 0) > (Number(brain.updatedAt) || 0)) {
        brain = Object.assign({}, defaultBrain, bDb);
      }
      if (typeof hidratarGameBank === 'function') {
        hidratarGameBank(gbDb);
      }
    }).catch(() => {});
  }

  if (typeof SEI.onCleanup === 'function') {
    SEI.onCleanup(() => {
      disposed = true;
      stopAllSchedulers();
      stopMicMode();
      stopWalker();
      clearPeek();
      cleanupAudio();
      if (gameCleanup) { try { gameCleanup(); } catch (e) {} }
      timers.forEach(clearInterval);
      if (longPressTimer) clearTimeout(longPressTimer);
      if (speechTimer) clearTimeout(speechTimer);
      if (flyFoodTimer) clearTimeout(flyFoodTimer);
      document.removeEventListener('mousemove', onMouseMove);
      document.removeEventListener('touchmove', onTouchMove);
      document.removeEventListener('mouseup', onMouseUp);
      document.removeEventListener('touchend', onMouseUp);
      document.removeEventListener('keydown', onKeyDown);
      cleanupDOM();
    });
  }

  startAllSchedulers();

  if (state.visible) {
    setTimeout(() => {
      if (disposed) return;
      if (state.sleeping) {
        say('zZz... (dormindo profundamente)', 2600);
        return;
      }
      if (offlineReport && offlineReport.hours >= 0.5) {
        const relato = gerarRelatoOffline(offlineReport.hours);
        offlineReport = null;
        say(relato, 5600);
        saveState();
        return;
      }
      const humor = calcularHumor();
      say(saudacaoPorVinculo() + ' (' + humor.label + ' · 🪙 ' + (state.coins || 0) + ')', 4200);
    }, 650);
  }
})();
