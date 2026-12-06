// @nome: AIPIM
// @versao: 5.0.1
// @icone: 👾
// @categoria: Diversão
// @descricao: Mascote pixel art vivo com inteligência artificial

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
  // MÓDULO 11: ESTADO v5.0, ECONOMIA, UPGRADES (OPÇÃO C) E HUMOR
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

  // Custos após usar a 1ª edição grátis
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
    espontanea: 'off',     // 'off' | 'pedir' | 'on'
    freqMin: 10,           // 20 | 10 | 6 minutos base
    arqueologo: true,      // explorar conexões entre notas
    sonhos: true,          // gerar sonhos ao acordar
    oraculo: false,        // IA Oráculo em Velha/RPS
    acordarIdeia: true     // permitir acordar do sono com uma epifania/ideia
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
    // Skills v5 (XP bruto -> níveis 1..10)
    skills: { erudicao: 0, logica: 0, musica: 0, carisma: 0, agilidade: 0 },
    clima: { tipo: 'ensolarado', until: 0 },
    // 6 motivos (The Sims style)
    hunger: 85,
    energy: 95,
    happiness: 90,
    hygiene: 90,
    social: 85,
    mental: 85,
    // Saúde, sono, timers, economia e progresso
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

  // --- Upgrades (Opção C: permanente + desgaste após 7 dias) ---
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

  // --- Curvas de Decaimento Unificadas ---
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
    // Sincronia retroativa de flags antigas da v4.2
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

  // --- Moodlets ---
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

  // --- Vontades (Whims) ---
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

  // --- Motor de Humor em 3 Camadas ---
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
  // MÓDULO 14: CSS ZERO-DEBT v5, DOM FLUTUANTE E MENU RÁPIDO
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
    '.sei-pet-game-canvas { display: block; margin: 0 auto; background: var(--bg); border: 1px solid var(--border); border-radius: 8px; max-width: 100%; touch-action: manipulation; }',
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
    '.sei-pet-quiz-question { font-size: 13.5px; font-weight: 600; margin-bottom: 10px; padding: 11px; background: var(--bg-soft); border-radius: 8px; color: var(--text); line-height: 1.45; }',
    '.sei-pet-quiz-options { display: flex; flex-direction: column; gap: 6px; }',
    '.sei-pet-quiz-option { padding: 9px 11px; background: var(--bg-soft); border: 1px solid var(--border); border-radius: 8px; cursor: pointer; text-align: left; font-size: 12.5px; color: var(--text); }',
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
    '.sei-pet-rps-choices { display: flex; gap: 10px; justify-content: center; margin: 14px 0; }',
    '.sei-pet-rps-btn { font-size: 32px; padding: 12px 16px; background: var(--bg-soft); border: 1px solid var(--border); border-radius: 14px; cursor: pointer; }',
    '.sei-pet-rps-score { display: flex; justify-content: center; gap: 22px; font-size: 13px; color: var(--muted); }',
    '.sei-pet-game-result { text-align: center; padding: 10px; border-radius: 8px; background: var(--bg-soft); font-size: 13px; margin-top: 10px; white-space: pre-line; border: 1px solid var(--border); }',
    '.sei-pet-game-result.win { background: var(--hover); border-color: var(--accent); }',
    '.sei-pet-game-result.lose { border-color: var(--danger); }',
    '.sei-pet-game-btns { display: flex; gap: 8px; margin-top: 10px; }',
    '.sei-pet-game-btns .btn-primary, .sei-pet-game-btns .btn-sec { flex: 1; padding: 9px; }',
    '.sei-pet-game-cat { display: flex; flex-wrap: wrap; gap: 5px; margin-bottom: 10px; }',
    '.sei-pet-games-grid { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); gap: 7px; }',
    '.sei-pet-game-card { display: flex; flex-direction: column; align-items: center; text-align: center; padding: 11px 8px; border: 1px solid var(--border); border-radius: 10px; background: var(--bg-soft); cursor: pointer; gap: 3px; }',
    '.sei-pet-game-card:hover { border-color: var(--accent); background: var(--hover); }',
    '.sei-pet-game-card .icone { font-size: 24px; }',
    '.sei-pet-game-card .nome { font-weight: 700; font-size: 12.5px; color: var(--text); }',
    '.sei-pet-game-card .desc { font-size: 10.5px; color: var(--muted); line-height: 1.25; }',
    '@keyframes seiPetPop { from { opacity: 0; transform: translateY(4px) scale(0.95); } to { opacity: 1; transform: translateY(0) scale(1); } }',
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

  // --- DOM Flutuante do Pet ---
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
  canvasWrap.title = 'Cabeça: Cafuné | Barriga: Cócegas | Arraste rápido: Tonto | ☰: Menu';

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
  miniMenuBtn.title = 'Abrir Menu do Pet';
  miniMenuBtn.textContent = '☰';
  miniMenuBtn.addEventListener('click', (e) => { e.stopPropagation(); openPetMenu(); });
  miniMenuBtn.addEventListener('mousedown', (e) => e.stopPropagation());
  miniMenuBtn.addEventListener('touchstart', (e) => e.stopPropagation(), { passive: true });

  canvasWrap.append(flyingFoodEl, canvas, miniMenuBtn);
  root.append(thoughtEl, bubble, confirmBar, canvasWrap);
  document.body.appendChild(root);

  // --- Menu Modal do Pet ---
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
  addMenuBtn('🎮', 'Jogos (20)', () => openConfig('jogos'), 'games');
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
  // MÓDULO 15: CENTRAL DO PET v5 (6 ABAS + SKILLS + MATRIZ IA + LOJA)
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
  modalTitle.textContent = '👾 Central do Pet v5.0';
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

  // ============================================================
  // ABA 1: VISUAL (Edições 1x Grátis/Moedas + Acessórios + Auras + Som + Mic)
  // ============================================================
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

    pApar.appendChild(sectionLabel('Efeitos Sonoros & Reação a Som (Talking Tom)'));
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
    micWrap.append(micChk, document.createTextNode('🎙️ Reagir ao volume da voz (local, sem gravar: dança com som / assusta com palmas)'));
    pApar.appendChild(micWrap);
  }

  // ============================================================
  // ABA 2: PERSONA v5 (Ficha + Arquétipo + Traços + Aspiração + Gostos + Matriz IA)
  // ============================================================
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

    // --- Matriz Granular de Permissões de IA ---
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

    pPers.appendChild(sectionLabel('Frequência base da IA espontânea (anti-gasto de tokens)'));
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
      chk.checked = !!state.aiPerms[key];
      chk.onchange = () => { state.aiPerms[key] = chk.checked; saveState(); };
      wrap.append(chk, document.createTextNode(label));
      pPers.appendChild(wrap);
    };

    addAiCheck('loteDiario', 'Lote diário de falas IA (1×/dia, funciona 100% offline depois)');
    addAiCheck('arqueologo', 'Arqueólogo & Guardião: conectar notas e lembrar rascunhos');
    addAiCheck('sonhos', 'Sonhos criativos ao acordar (misturando suas notas recentes)');
    addAiCheck('acordarIdeia', 'Epifania: IA pode acordar o pet dormindo se tiver uma ideia');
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

  // ============================================================
  // ABA 3: STATUS (6 Motivos + Moodlets + Whim + Skills + Evolução + Clima)
  // ============================================================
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

  // ============================================================
  // ABA 4: LOJA DO PET (Comidas, Acessórios, Auras e Upgrades Opção C)
  // ============================================================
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
        btn.onclick = () => {
          const ok = feedFood(food.id);
          if (ok) renderLojaTab();
        };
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

  // ============================================================
  // ABA 5: MISSÕES DIÁRIAS & COLEÇÃO
  // ============================================================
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
    const statsBox = document.createElement('div');
    statsBox.className = 'sei-pet-hint';
    statsBox.style.cssText = 'background:var(--bg); border:1px solid var(--border); border-radius:9px; padding:9px 10px; line-height:1.55;';
    statsBox.innerHTML =
      '• <strong>Fase de Vida:</strong> ' + fase.label + ' (Dia ' + idadeEmDias() + ')<br>' +
      '• <strong>Moedas atuais:</strong> 🪙 ' + (state.coins || 0) + '<br>' +
      '• <strong>Vitórias totais:</strong> ' + (state.totalWins || 0) + '<br>' +
      '• <strong>Jogos diferentes vencidos:</strong> ' + (state.wonGames || []).length + '/20<br>' +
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
  // MÓDULO 16: MOTOR DE JOGOS (MOEDAS, SKILLS XP, MOODLETS E WHIMS)
  // ============================================================
  const GAME_COIN_REWARDS = {
    ttt: 2, rps: 2, reaction: 2, guessnum: 2,
    memory: 3, hangman: 3, anagram: 3, wordsearch: 3, quiz: 3,
    snake: 3, flappy: 3, pacman: 3, lightsout: 3,
    sudoku: 4, '2048': 4, minesweeper: 4, simon: 4, pictionary: 4, riddle: 4, rpg: 4
  };

  const GAME_SKILL_MAP = {
    hangman: 'erudicao', anagram: 'erudicao', wordsearch: 'erudicao', quiz: 'erudicao',
    pictionary: 'erudicao', riddle: 'erudicao', rpg: 'carisma',
    sudoku: 'logica', '2048': 'logica', minesweeper: 'logica', lightsout: 'logica', memory: 'logica',
    simon: 'musica',
    snake: 'agilidade', flappy: 'agilidade', pacman: 'agilidade', reaction: 'agilidade',
    ttt: 'logica', rps: 'carisma', guessnum: 'carisma'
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
      // Bônus de maestria da Skill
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
  // MÓDULO 17: JOGOS DAS NOTAS E IA (FORCA, PALAVRAS, CAÇA, QUIZZ, PICTIONARY, CHARADA, RPG)
  // ============================================================

  // --- 1. Forca da Nota ---
  function startHangman() {
    gameTitle.textContent = '🪢 Forca da Nota';
    const pool = extrairPalavrasDaNota(5, 10, 30);
    const fallback = ['CADERNO', 'PROJETO', 'ESTUDOS', 'CONEXAO', 'MEMORIA', 'SISTEMA', 'OFFLINE'];
    const lista = pool.length ? pool : fallback;
    const palavra = lista[Math.floor(Math.random() * lista.length)];
    const certas = new Set();
    let erros = 0;
    const MAX_ERROS = 6;

    const status = document.createElement('div');
    status.className = 'sei-pet-game-status';
    const wordBox = document.createElement('div');
    wordBox.style.cssText = 'text-align:center; font-family:ui-monospace,Consolas,monospace; font-size:24px; letter-spacing:6px; font-weight:800; margin:14px 0; color:var(--accent);';
    const vidasEl = document.createElement('div');
    vidasEl.style.cssText = 'text-align:center; font-size:18px; margin-bottom:6px;';
    const kb = document.createElement('div');
    kb.className = 'sei-pet-kb';

    function render() {
      vidasEl.textContent = '❤️'.repeat(MAX_ERROS - erros) + '🖤'.repeat(erros);
      status.textContent = pool.length ? 'Palavra extraída da sua nota aberta!' : 'Palavra do banco offline (abra uma nota maior para usar palavras dela)';
      wordBox.textContent = palavra.split('').map((ch) => certas.has(ch) ? ch : '_').join('');
    }
    'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('').forEach((letra) => {
      const b = document.createElement('button');
      b.type = 'button'; b.textContent = letra;
      b.onclick = () => {
        b.disabled = true;
        if (palavra.includes(letra)) {
          certas.add(letra);
          render();
          if (palavra.split('').every((ch) => certas.has(ch))) {
            setTimeout(() => finalizarJogo('hangman', 'Forca da Nota', true, { hap: 20, men: 20, ene: 5, hun: 3, hyg: 0 },
              '🎉 Salvou ' + state.name + '! Palavra: ' + palavra, '', () => openGame('hangman')), 300);
          }
        } else {
          erros++; render();
          if (erros >= MAX_ERROS) {
            setTimeout(() => finalizarJogo('hangman', 'Forca da Nota', false, { hap: 6, men: 8, ene: 5, hun: 3, hyg: 0 },
              '😵 Fim! A palavra era: ' + palavra, '', () => openGame('hangman')), 350);
          }
        }
      };
      kb.appendChild(b);
    });
    gameBody.append(status, vidasEl, wordBox, kb);
    render();
    gameCleanup = () => {};
  }

  // --- 2. Palavras da Nota (Complete a Frase / Anagrama) ---
  function startAnagram() {
    gameTitle.textContent = '🔀 Palavras da Nota';
    const nota = getCurrentNoteSafe();
    const frases = nota && nota.content
      ? String(nota.content).replace(/```[\s\S]*?```/g, ' ').replace(/[#*_`>\[\]]/g, ' ').split(/[.!?\n]+/).map((s) => s.trim()).filter((s) => s.split(/\s+/).length >= 5)
      : [];

    let modo = frases.length ? 'complete' : 'anagrama';
    let alvo = '', desafioTxt = '';

    function montarDesafio() {
      if (modo === 'complete' && frases.length) {
        const f = frases[Math.floor(Math.random() * frases.length)];
        const toks = f.split(/\s+/);
        const cands = toks.map((w, i) => ({ w: w.replace(/[^a-zA-ZÀ-ÿ]/g, ''), i })).filter((x) => x.w.length >= 5);
        if (cands.length) {
          const esc = cands[Math.floor(Math.random() * cands.length)];
          alvo = esc.w.toUpperCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
          toks[esc.i] = '______';
          desafioTxt = 'Complete a lacuna retirada da sua nota:\n\n"' + toks.join(' ').slice(0, 180) + '"';
          return;
        }
      }
      modo = 'anagrama';
      const pool = extrairPalavrasDaNota(5, 9, 25);
      const lista = pool.length ? pool : ['CADERNO', 'MEMORIA', 'SISTEMA', 'PROJETO', 'LEITURA'];
      alvo = lista[Math.floor(Math.random() * lista.length)];
      let emb = alvo.split('').sort(() => Math.random() - 0.5).join('');
      if (emb === alvo) emb = alvo.split('').reverse().join('');
      desafioTxt = 'Desembaralhe esta palavra (' + alvo.length + ' letras):\n\n🔤 ' + emb.split('').join(' ');
    }
    montarDesafio();

    const box = document.createElement('div');
    box.className = 'sei-pet-quiz-question';
    box.style.whiteSpace = 'pre-wrap';
    box.textContent = desafioTxt;

    const row = document.createElement('div');
    row.style.cssText = 'display:flex; gap:6px;';
    const inp = document.createElement('input');
    inp.type = 'text'; inp.placeholder = 'Digite a palavra...';
    inp.style.cssText = 'flex:1; min-width:0; padding:9px; border-radius:8px; border:1px solid var(--border); background:var(--bg); color:var(--text);';
    const btn = document.createElement('button');
    btn.type = 'button'; btn.className = 'btn-primary'; btn.textContent = 'Verificar';
    row.append(inp, btn);

    const st = document.createElement('div');
    st.className = 'sei-pet-game-status';
    st.textContent = 'Dica: começa com "' + alvo[0] + '" (' + alvo.length + ' letras)';
    let tent = 0;

    const checar = () => {
      const resp = inp.value.trim().toUpperCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
      if (!resp) return;
      tent++;
      if (resp === alvo) {
        return finalizarJogo('anagram', 'Palavras da Nota', true, { hap: 18, men: 22, ene: 5, hun: 2, hyg: 0 },
          '🎉 Acertou: ' + alvo + '!', 'Tentativas: ' + tent, () => openGame('anagram'));
      }
      if (tent >= 3) {
        return finalizarJogo('anagram', 'Palavras da Nota', false, { hap: 6, men: 10, ene: 5, hun: 2, hyg: 0 },
          '😅 A palavra era: ' + alvo, '', () => openGame('anagram'));
      }
      st.textContent = 'Não foi dessa vez (' + tent + '/3). Dica: começa com "' + alvo.slice(0, 2) + '..."';
      inp.value = ''; inp.focus();
    };
    btn.onclick = checar;
    inp.onkeydown = (e) => { if (e.key === 'Enter') checar(); };
    gameBody.append(box, row, st);
    gameCleanup = () => {};
  }

  // --- 3. Caça-Palavras ---
  function startWordSearch() {
    gameTitle.textContent = '🔤 Caça-Palavras';
    let words = extrairPalavrasDaNota(4, 8, 5);
    if (words.length < 3) words = ['NOTA', 'IDEIA', 'FOCO', 'GRAFO', 'SABER'];
    const SIZE = 10;
    const grid = Array(SIZE).fill(0).map(() => Array(SIZE).fill(''));
    const placed = [];
    for (const w of words) {
      for (let t = 0; t < 160; t++) {
        const h = Math.random() < 0.5;
        const r = Math.floor(Math.random() * SIZE), c = Math.floor(Math.random() * SIZE);
        const dr = h ? 0 : 1, dc = h ? 1 : 0;
        if (r + dr * w.length > SIZE || c + dc * w.length > SIZE) continue;
        let ok = true;
        for (let i = 0; i < w.length; i++) if (grid[r + dr * i][c + dc * i] && grid[r + dr * i][c + dc * i] !== w[i]) { ok = false; break; }
        if (!ok) continue;
        for (let i = 0; i < w.length; i++) grid[r + dr * i][c + dc * i] = w[i];
        placed.push(w); break;
      }
    }
    const alpha = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    for (let r = 0; r < SIZE; r++) for (let c = 0; c < SIZE; c++) if (!grid[r][c]) grid[r][c] = alpha[Math.floor(Math.random() * 26)];

    const gridEl = document.createElement('div');
    gridEl.className = 'sei-pet-ws-grid';
    gridEl.style.gridTemplateColumns = 'repeat(' + SIZE + ', 1fr)';
    const cellEls = [];
    let startPos = null;
    const wordList = document.createElement('div');
    wordList.className = 'sei-pet-ws-words';
    const wordEls = {};
    placed.forEach((w) => { const sp = document.createElement('span'); sp.className = 'sei-pet-ws-word'; sp.textContent = w; wordEls[w] = sp; wordList.appendChild(sp); });

    for (let r = 0; r < SIZE; r++) for (let c = 0; c < SIZE; c++) {
      const cell = document.createElement('div');
      cell.className = 'sei-pet-ws-cell'; cell.textContent = grid[r][c];
      cell.onclick = () => {
        if (!startPos) { startPos = { r, c }; cellEls[r * SIZE + c].classList.add('selected'); return; }
        const dr = Math.sign(r - startPos.r), dc = Math.sign(c - startPos.c);
        const len = Math.max(Math.abs(r - startPos.r), Math.abs(c - startPos.c)) + 1;
        let word = '', ok = (dr === 0 || dc === 0 || Math.abs(r - startPos.r) === Math.abs(c - startPos.c));
        for (let i = 0; i < len && ok; i++) {
          const rr = startPos.r + dr * i, cc = startPos.c + dc * i;
          if (rr < 0 || rr >= SIZE || cc < 0 || cc >= SIZE) { ok = false; break; }
          word += grid[rr][cc];
        }
        const rev = word.split('').reverse().join('');
        const found = ok ? placed.find((w) => w === word || w === rev) : null;
        if (found && !wordEls[found].classList.contains('found')) {
          wordEls[found].classList.add('found');
          for (let i = 0; i < len; i++) {
            const rr = startPos.r + dr * i, cc = startPos.c + dc * i;
            cellEls[rr * SIZE + cc].classList.add('found');
          }
          if (placed.every((w) => wordEls[w].classList.contains('found'))) {
            setTimeout(() => finalizarJogo('wordsearch', 'Caça-Palavras', true, { hap: 20, men: 20, ene: 6, hun: 3, hyg: 1 },
              '🎉 Todas as palavras encontradas!', '', () => openGame('wordsearch')), 300);
          }
        }
        cellEls.forEach((e) => e.classList.remove('selected'));
        startPos = null;
      };
      cellEls.push(cell); gridEl.appendChild(cell);
    }
    gameBody.append(gridEl, wordList);
    gameCleanup = () => {};
  }

  // --- 4. Quizz ---
  function startQuiz() {
    gameTitle.textContent = '❓ Quizz';
    const myToken = gameToken;
    const FALLBACK = [
      { q: 'O que significa SEI?', options: ['Seu Espaço Inteligente', 'Sistema Estático', 'Serviço Externo', 'Sinal Eletrônico'], correct: 0 },
      { q: 'Qual é o atalho de teclado para recolher o menu de notas no Desktop?', options: ['Ctrl+\\', 'Ctrl+K', 'Alt+M', 'F4'], correct: 0 },
      { q: 'Qual planeta é conhecido como Planeta Vermelho?', options: ['Vênus', 'Marte', 'Júpiter', 'Saturno'], correct: 1 },
      { q: 'Quanto é 12 × 9?', options: ['96', '104', '108', '112'], correct: 2 }
    ];
    async function load() {
      let qs = [];
      if (typeof SEI.askAI === 'function' && navigator.onLine) {
        gameBody.innerHTML = '<div class="sei-pet-game-status">⏳ Gerando perguntas...</div>';
        const nota = getCurrentNoteSafe();
        const base = nota && nota.content ? ('este conteúdo:\n' + String(nota.content).slice(0, 1200)) : 'conhecimentos gerais e tecnologia';
        const resp = await chamarIASegura('Gere 3 perguntas JSON estrito [{"q":"...","options":["A","B","C","D"],"correct":0}] sobre ' + base + '. Sem markdown.', 'Responda apenas JSON válido.');
        if (myToken !== gameToken) return;
        try {
          const parsed = JSON.parse(String(resp || '').replace(/```json|```/g, '').trim());
          if (Array.isArray(parsed) && parsed.length) qs = parsed.slice(0, 5);
        } catch (e) {}
      }
      if (myToken !== gameToken) return;
      if (!qs.length) qs = FALLBACK.slice();
      let idx = 0, score = 0;
      const show = () => {
        if (idx >= qs.length) {
          return finalizarJogo('quiz', 'Quizz', score >= Math.ceil(qs.length / 2), { hap: 8 + score * 6, men: 12 + score * 6, ene: 5, hun: 3, hyg: 1 },
            '🎯 Quizz finalizado!', 'Acertos: ' + score + '/' + qs.length, () => openGame('quiz'));
        }
        const q = qs[idx];
        gameBody.innerHTML = '';
        const prog = document.createElement('div'); prog.className = 'sei-pet-game-status'; prog.textContent = 'Pergunta ' + (idx + 1) + '/' + qs.length + ' · Acertos: ' + score;
        const qEl = document.createElement('div'); qEl.className = 'sei-pet-quiz-question'; qEl.textContent = q.q;
        const opts = document.createElement('div'); opts.className = 'sei-pet-quiz-options';
        (q.options || []).forEach((o, i) => {
          const b = document.createElement('button'); b.type = 'button'; b.className = 'sei-pet-quiz-option'; b.textContent = o;
          b.onclick = () => {
            opts.querySelectorAll('button').forEach((el, k) => { el.disabled = true; if (k === q.correct) el.classList.add('correct'); else if (k === i) el.classList.add('wrong'); });
            if (i === q.correct) score++;
            setTimeout(() => { idx++; show(); }, 900);
          };
          opts.appendChild(b);
        });
        gameBody.append(prog, qEl, opts);
      };
      show();
    }
    load();
    gameCleanup = () => {};
  }

  // --- 5. Pictionary de Palavras (IA + fallback offline) ---
  function startPictionary() {
    gameTitle.textContent = '✍️ Pictionary de Palavras';
    const myToken = gameToken;
    const FALLBACK = [
      { dicas: ['É um instrumento usado no dia a dia de estudos.', 'Organiza pensamentos em tópicos e páginas.', 'No SEI você cria vários deles em Markdown.'], opcoes: ['Caderno', 'Relógio', 'Bússola', 'Lanterna'], correta: 0 },
      { dicas: ['Conecta pontos espalhados num mapa visual.', 'Mostra relações entre ideias diferentes.', 'No SEI tem bolinhas e linhas com zoom por pinça.'], opcoes: ['Planilha', 'Grafo', 'Calendário', 'Recibo'], correta: 1 }
    ];

    async function load() {
      let item = null;
      if (typeof SEI.askAI === 'function' && navigator.onLine) {
        gameBody.innerHTML = '<div class="sei-pet-game-status">⏳ ' + state.name + ' está bolando as 3 dicas...</div>';
        const nota = getCurrentNoteSafe();
        const ctxNota = nota && nota.content ? ('Escolha um conceito desta nota:\n' + String(nota.content).slice(0, 1200)) : 'Escolha um objeto ou conceito conhecido.';
        const r = await chamarIASegura(
          ctxNota + '\nCrie 1 rodada de adivinhação em JSON estrito: {"dicas":["dica dificil","dica media","dica facil"],"opcoes":["A","B","C","D"],"correta":0}. Sem markdown.',
          'Responda apenas JSON válido em português.'
        );
        if (myToken !== gameToken) return;
        try {
          const p = JSON.parse(String(r || '').replace(/```json|```/g, '').trim());
          if (p && Array.isArray(p.dicas) && Array.isArray(p.opcoes)) item = p;
        } catch (e) {}
      }
      if (myToken !== gameToken) return;
      if (!item) item = FALLBACK[Math.floor(Math.random() * FALLBACK.length)];

      let dicasVisiveis = 1;
      const render = () => {
        gameBody.innerHTML = '';
        const qBox = document.createElement('div');
        qBox.className = 'sei-pet-quiz-question';
        qBox.innerHTML = item.dicas.slice(0, dicasVisiveis).map((d, i) => '<strong>Dica ' + (i + 1) + ':</strong> ' + d).join('<br><br>');

        const bDica = document.createElement('button');
        bDica.type = 'button'; bDica.className = 'btn-sec'; bDica.style.cssText = 'width:100%; margin-bottom:8px;';
        bDica.textContent = '💡 Pedir próxima dica (' + dicasVisiveis + '/' + item.dicas.length + ')';
        bDica.disabled = dicasVisiveis >= item.dicas.length;
        bDica.onclick = () => { dicasVisiveis++; render(); };

        const opts = document.createElement('div'); opts.className = 'sei-pet-quiz-options';
        item.opcoes.forEach((o, i) => {
          const b = document.createElement('button'); b.type = 'button'; b.className = 'sei-pet-quiz-option'; b.textContent = o;
          b.onclick = () => {
            const ok = i === item.correta;
            const bonus = ok ? (4 - dicasVisiveis) * 6 + 10 : 5;
            finalizarJogo('pictionary', 'Pictionary', ok, { hap: bonus, men: ok ? 20 : 8, ene: 5, hun: 2, hyg: 0 },
              ok ? '🎉 Acertou na dica ' + dicasVisiveis + '!' : '😅 Era: ' + item.opcoes[item.correta], '', () => openGame('pictionary'));
          };
          opts.appendChild(b);
        });
        gameBody.append(qBox, bDica, opts);
      };
      render();
    }
    load();
    gameCleanup = () => {};
  }

  // --- 6. Charada Diária (IA + fallback offline + bônus +5 🪙) ---
  function startRiddle() {
    gameTitle.textContent = '🧩 Charada Diária';
    const myToken = gameToken;
    const BANCO = [
      { q: 'Tem cidades, mas não tem casas; tem rios, mas não tem água; tem estradas, mas não tem carros. O que é?', opcoes: ['Um mapa', 'Um livro', 'Um espelho', 'Um relógio'], correta: 0 },
      { q: 'Quanto mais você tira de mim, maior eu fico. O que sou eu?', opcoes: ['Uma dívida', 'Um buraco', 'Uma sombra', 'O tempo'], correta: 1 },
      { q: 'Falo sem boca e ouço sem ouvidos. Não tenho corpo, mas ganho vida com o vento. O que sou?', opcoes: ['Nuvem', 'Eco', 'Rádio', 'Pensamento'], correta: 1 }
    ];

    async function load() {
      const jaFez = state.lastRiddleDate === hojeStr();
      let ch = null;
      if (typeof SEI.askAI === 'function' && navigator.onLine) {
        gameBody.innerHTML = '<div class="sei-pet-game-status">⏳ Preparando a charada de hoje...</div>';
        const r = await chamarIASegura('Crie 1 charada inteligente em português no formato JSON estrito: {"q":"...","opcoes":["A","B","C","D"],"correta":0}. Sem markdown.', personaSystem());
        if (myToken !== gameToken) return;
        try {
          const p = JSON.parse(String(r || '').replace(/```json|```/g, '').trim());
          if (p && p.q && Array.isArray(p.opcoes)) ch = p;
        } catch (e) {}
      }
      if (myToken !== gameToken) return;
      if (!ch) ch = BANCO[new Date().getDate() % BANCO.length];

      gameBody.innerHTML = '';
      const st = document.createElement('div'); st.className = 'sei-pet-game-status';
      st.textContent = jaFez ? '✓ Bônus diário já coletado hoje (jogando por diversão).' : '🎁 Bônus diário disponível (+5 🪙 extra)!';
      const qBox = document.createElement('div'); qBox.className = 'sei-pet-quiz-question'; qBox.textContent = ch.q;
      const opts = document.createElement('div'); opts.className = 'sei-pet-quiz-options';
      ch.opcoes.forEach((o, i) => {
        const b = document.createElement('button'); b.type = 'button'; b.className = 'sei-pet-quiz-option'; b.textContent = o;
        b.onclick = () => {
          const ok = i === ch.correta;
          if (ok && !jaFez) { state.lastRiddleDate = hojeStr(); ganharMoedas(5, true); }
          finalizarJogo('riddle', 'Charada Diária', ok, { hap: ok ? 20 : 6, men: ok ? 24 : 8, ene: 4, hun: 2, hyg: 0 },
            ok ? '🧩 Acertou a charada!' : '😅 Resposta: ' + ch.opcoes[ch.correta], !jaFez && ok ? '🎁 +5 moedas bônus do dia!' : '', () => openGame('riddle'));
        };
        opts.appendChild(b);
      });
      gameBody.append(st, qBox, opts);
    }
    load();
    gameCleanup = () => {};
  }

  // --- 7. Micro-RPG Interativo (5 escolhas, IA + fallback offline) ---
  function startRPG() {
    gameTitle.textContent = '📖 Micro-RPG do Pet';
    const myToken = gameToken;
    const CENAS_OFFLINE = [
      { texto: 'Você e ' + state.name + ' encontram uma biblioteca flutuante no meio da neblina.', opcoes: ['Entrar pela porta dourada', 'Escalar a torre dos arquivos'] },
      { texto: 'Um guardião de papel pede uma senha para liberar o mapa secreto.', opcoes: ['Recitar um trecho das suas notas', 'Oferecer um petisco brilhante'] },
      { texto: 'Dois corredores surgem: um ecoa música, o outro brilha com constelações.', opcoes: ['Seguir a luz das constelações', 'Acompanhar o som misterioso'] },
      { texto: 'Vocês acham um baú trancado por um enigma lógico.', opcoes: ['Resolver o enigma com calma', 'Deixar ' + state.name + ' apertar o botão oculto'] },
      { texto: 'O baú se abre revelando uma página luminosa de sabedoria!', opcoes: ['Guardar a recompensa e celebrar', 'Compartilhar a luz com a biblioteca'] }
    ];
    let passo = 0, hist = [];

    async function renderPasso(escolhaAnterior) {
      if (escolhaAnterior) hist.push(escolhaAnterior);
      if (passo >= 5) {
        return finalizarJogo('rpg', 'Micro-RPG', true, { hap: 26, men: 24, ene: 8, hun: 4, hyg: 2 },
          '🏆 Aventura concluída!', 'Escolhas: ' + hist.slice(-3).join(' → '), () => openGame('rpg'));
      }
      let cena = CENAS_OFFLINE[passo];
      if (typeof SEI.askAI === 'function' && navigator.onLine) {
        gameBody.innerHTML = '<div class="sei-pet-game-status">📖 Narrando capítulo ' + (passo + 1) + '/5...</div>';
        const r = await chamarIASegura(
          'Micro-RPG capítulo ' + (passo + 1) + ' de 5 com o mascote ' + state.name + '. Histórico: ' + (hist.join(' -> ') || 'início') +
          '. Responda JSON estrito: {"texto":"cena curta 2 frases","opcoes":["escolha 1","escolha 2"]}. Sem markdown.',
          personaSystem()
        );
        if (myToken !== gameToken) return;
        try {
          const p = JSON.parse(String(r || '').replace(/```json|```/g, '').trim());
          if (p && p.texto && Array.isArray(p.opcoes) && p.opcoes.length >= 2) cena = p;
        } catch (e) {}
      }
      if (myToken !== gameToken) return;
      gameBody.innerHTML = '';
      const st = document.createElement('div'); st.className = 'sei-pet-game-status'; st.textContent = 'Capítulo ' + (passo + 1) + ' de 5';
      const box = document.createElement('div'); box.className = 'sei-pet-quiz-question'; box.textContent = cena.texto;
      const opts = document.createElement('div'); opts.className = 'sei-pet-quiz-options';
      cena.opcoes.slice(0, 3).forEach((op) => {
        const b = document.createElement('button'); b.type = 'button'; b.className = 'sei-pet-quiz-option'; b.textContent = '▶ ' + op;
        b.onclick = () => { passo++; renderPasso(op); };
        opts.appendChild(b);
      });
      gameBody.append(st, box, opts);
    }
    renderPasso(null);
    gameCleanup = () => {};
  }

  // ============================================================
  // MÓDULO 18: JOGOS DE LÓGICA (6 CLÁSSICOS OFFLINE)
  // ============================================================

  // --- 1. Sudoku ---
  function _sudokuValid(g, r, c, n) {
    for (let i = 0; i < 9; i++) if (g[r][i] === n || g[i][c] === n) return false;
    const br = Math.floor(r / 3) * 3, bc = Math.floor(c / 3) * 3;
    for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) if (g[br + i][bc + j] === n) return false;
    return true;
  }
  function _sudokuSolve(grid) {
    for (let r = 0; r < 9; r++) for (let c = 0; c < 9; c++) {
      if (grid[r][c] === 0) {
        const nums = [1,2,3,4,5,6,7,8,9].sort(() => Math.random() - 0.5);
        for (const n of nums) {
          if (_sudokuValid(grid, r, c, n)) { grid[r][c] = n; if (_sudokuSolve(grid)) return true; grid[r][c] = 0; }
        }
        return false;
      }
    }
    return true;
  }
  function startSudoku() {
    gameTitle.textContent = '♾️ Sudoku';
    const sol = Array(9).fill(0).map(() => Array(9).fill(0));
    for (let b = 0; b < 9; b += 3) {
      const nums = [1,2,3,4,5,6,7,8,9].sort(() => Math.random() - 0.5);
      let k = 0;
      for (let r = 0; r < 3; r++) for (let c = 0; c < 3; c++) sol[b + r][b + c] = nums[k++];
    }
    _sudokuSolve(sol);
    const puzzle = sol.map((r) => r.slice());
    const pos = [];
    for (let r = 0; r < 9; r++) for (let c = 0; c < 9; c++) pos.push([r, c]);
    pos.sort(() => Math.random() - 0.5);
    for (let i = 0; i < 42; i++) puzzle[pos[i][0]][pos[i][1]] = 0;

    const grid = document.createElement('div');
    grid.className = 'sei-pet-sudoku-grid';
    const cells = [];
    let selected = null;
    for (let r = 0; r < 9; r++) for (let c = 0; c < 9; c++) {
      const cell = document.createElement('button');
      cell.type = 'button'; cell.className = 'sei-pet-sudoku-cell';
      if (puzzle[r][c]) { cell.textContent = puzzle[r][c]; cell.classList.add('given'); cell.disabled = true; }
      const idx = r * 9 + c;
      cell.onclick = () => { if (cell.disabled) return; cells.forEach((x) => x.classList.remove('selected')); cell.classList.add('selected'); selected = idx; };
      cells.push(cell); grid.appendChild(cell);
    }
    const pad = document.createElement('div');
    pad.className = 'sei-pet-sudoku-pad';
    const place = (n) => {
      if (selected === null) return;
      const r = Math.floor(selected / 9), c = selected % 9;
      puzzle[r][c] = n;
      cells[selected].textContent = n || '';
      cells[selected].classList.toggle('error', Boolean(n && n !== sol[r][c]));
      for (let i = 0; i < 9; i++) for (let j = 0; j < 9; j++) if (puzzle[i][j] !== sol[i][j]) return;
      finalizarJogo('sudoku', 'Sudoku', true, { hap: 28, men: 25, ene: 10, hun: 5, hyg: 1 },
        '🎉 Sudoku resolvido!', '', () => openGame('sudoku'));
    };
    for (let n = 1; n <= 9; n++) { const b = document.createElement('button'); b.type = 'button'; b.textContent = n; b.onclick = () => place(n); pad.appendChild(b); }
    const er = document.createElement('button'); er.type = 'button'; er.textContent = '⌫'; er.onclick = () => place(0); pad.appendChild(er);
    gameBody.append(grid, pad);
    gameCleanup = () => {};
  }

  // --- 2. 2048 (Contraste Corrigido) ---
  function start2048() {
    gameTitle.textContent = '🔢 2048';
    const grid = Array(4).fill(0).map(() => Array(4).fill(0));
    let score = 0, over = false;
    function addTile() {
      const empty = [];
      for (let r = 0; r < 4; r++) for (let c = 0; c < 4; c++) if (!grid[r][c]) empty.push({ r, c });
      if (!empty.length) return;
      const p = empty[Math.floor(Math.random() * empty.length)];
      grid[p.r][p.c] = Math.random() < 0.9 ? 2 : 4;
    }
    function tileColor(v) {
      return { 2:'#eee4da', 4:'#ede0c8', 8:'#f2b179', 16:'#f59563', 32:'#f67c5f', 64:'#f65e3b', 128:'#edcf72', 256:'#edcc61', 512:'#edc850', 1024:'#edc53f', 2048:'#edc22e' }[v] || '#3c3a32';
    }
    const scoreEl = document.createElement('div'); scoreEl.className = 'sei-pet-game-status';
    const gridEl = document.createElement('div'); gridEl.className = 'sei-pet-2048-grid';
    for (let i = 0; i < 16; i++) { const el = document.createElement('div'); el.className = 'sei-pet-2048-cell'; gridEl.appendChild(el); }

    function draw() {
      gridEl.querySelectorAll('.sei-pet-2048-cell').forEach((el, i) => {
        const v = grid[Math.floor(i / 4)][i % 4];
        el.textContent = v || '';
        el.style.background = v ? tileColor(v) : 'var(--bg)';
        el.style.color = !v ? 'var(--text)' : (v <= 4 ? '#3c3a32' : '#ffffff');
      });
      scoreEl.textContent = 'Pontos: ' + score;
    }
    function checkEnd() {
      for (let r = 0; r < 4; r++) for (let c = 0; c < 4; c++) if (grid[r][c] >= 2048) {
        over = true;
        return finalizarJogo('2048', '2048', true, { hap: 30, men: 25, ene: 8, hun: 4, hyg: 1 }, '🎉 2048 alcançado!', 'Pontos: ' + score, () => openGame('2048'));
      }
      for (let r = 0; r < 4; r++) for (let c = 0; c < 4; c++) {
        if (!grid[r][c]) return;
        if (c < 3 && grid[r][c] === grid[r][c + 1]) return;
        if (r < 3 && grid[r][c] === grid[r + 1][c]) return;
      }
      over = true;
      finalizarJogo('2048', '2048', score >= 512, { hap: Math.min(22, 5 + Math.floor(score / 80)), men: 14, ene: 7, hun: 4, hyg: 1 },
        '🔢 Fim de jogo!', 'Pontos: ' + score, () => openGame('2048'));
    }
    function move(dir) {
      if (over) return;
      const old = JSON.stringify(grid);
      for (let i = 0; i < 4; i++) {
        let line = dir === 'left' ? [grid[i][0],grid[i][1],grid[i][2],grid[i][3]]
          : dir === 'right' ? [grid[i][3],grid[i][2],grid[i][1],grid[i][0]]
          : dir === 'up' ? [grid[0][i],grid[1][i],grid[2][i],grid[3][i]]
          : [grid[3][i],grid[2][i],grid[1][i],grid[0][i]];
        const c = line.filter((x) => x);
        for (let k = 0; k < c.length - 1; k++) if (c[k] === c[k + 1]) { c[k] *= 2; score += c[k]; c.splice(k + 1, 1); }
        while (c.length < 4) c.push(0);
        for (let j = 0; j < 4; j++) {
          if (dir === 'left') grid[i][j] = c[j];
          else if (dir === 'right') grid[i][3 - j] = c[j];
          else if (dir === 'up') grid[j][i] = c[j];
          else grid[3 - j][i] = c[j];
        }
      }
      if (JSON.stringify(grid) !== old) { addTile(); draw(); checkEnd(); }
    }
    gameBody.append(scoreEl, gridEl, makeDpad(move));
    addTile(); addTile(); draw();
    const kb = (e) => { const m = { ArrowUp: 'up', ArrowDown: 'down', ArrowLeft: 'left', ArrowRight: 'right' }; if (m[e.key]) { e.preventDefault(); move(m[e.key]); } };
    document.addEventListener('keydown', kb);
    gameCleanup = () => { over = true; document.removeEventListener('keydown', kb); };
  }

  // --- 3. Campo Minado 8x8 ---
  function startMinesweeper() {
    gameTitle.textContent = '💣 Campo Minado (8×8)';
    const S = 8, MINES = 10;
    let board = [], opened = [], planted = false, over = false, openCount = 0;
    const status = document.createElement('div');
    status.className = 'sei-pet-game-status';
    status.textContent = 'Abra as ' + (S * S - MINES) + ' casas seguras (10 minas).';
    const grid = document.createElement('div');
    grid.className = 'sei-pet-mine-grid';
    const btns = [];

    for (let i = 0; i < S * S; i++) {
      board.push(0); opened.push(false);
      const b = document.createElement('button');
      b.type = 'button'; b.className = 'sei-pet-mine-cell';
      b.onclick = () => clickCell(Math.floor(i / S), i % S);
      btns.push(b); grid.appendChild(b);
    }

    function plant(safeR, safeC) {
      let placed = 0;
      while (placed < MINES) {
        const r = Math.floor(Math.random() * S), c = Math.floor(Math.random() * S);
        if (board[r * S + c] === -1 || (Math.abs(r - safeR) <= 1 && Math.abs(c - safeC) <= 1)) continue;
        board[r * S + c] = -1; placed++;
      }
      for (let r = 0; r < S; r++) for (let c = 0; c < S; c++) {
        if (board[r * S + c] === -1) continue;
        let cnt = 0;
        for (let dr = -1; dr <= 1; dr++) for (let dc = -1; dc <= 1; dc++) {
          const rr = r + dr, cc = c + dc;
          if (rr >= 0 && rr < S && cc >= 0 && cc < S && board[rr * S + cc] === -1) cnt++;
        }
        board[r * S + c] = cnt;
      }
      planted = true;
    }

    function reveal(r, c) {
      if (r < 0 || r >= S || c < 0 || c >= S) return;
      const idx = r * S + c;
      if (opened[idx]) return;
      opened[idx] = true; openCount++;
      const b = btns[idx];
      b.classList.add('open'); b.disabled = true;
      const v = board[idx];
      if (v > 0) {
        const cores = ['', '#38bdf8', '#22c55e', '#f97316', '#ef4444', '#a855f7'];
        b.textContent = String(v);
        b.style.color = cores[v] || 'var(--text)';
      } else if (v === 0) {
        for (let dr = -1; dr <= 1; dr++) for (let dc = -1; dc <= 1; dc++) if (dr || dc) reveal(r + dr, c + dc);
      }
    }

    function clickCell(r, c) {
      if (over) return;
      if (!planted) plant(r, c);
      const idx = r * S + c;
      if (opened[idx]) return;
      if (board[idx] === -1) {
        over = true;
        for (let i = 0; i < S * S; i++) if (board[i] === -1) { btns[i].textContent = '💣'; btns[i].classList.add('boom'); }
        setTimeout(() => finalizarJogo('minesweeper', 'Campo Minado', false, { hap: 6, men: 8, ene: 6, hun: 3, hyg: 2 },
          '💥 Kabum! Você acertou uma mina.', 'Casas abertas: ' + openCount, () => openGame('minesweeper')), 650);
        return;
      }
      reveal(r, c);
      const rest = S * S - MINES - openCount;
      status.textContent = 'Faltam ' + rest + ' casa(s) segura(s).';
      if (rest <= 0) {
        over = true;
        setTimeout(() => finalizarJogo('minesweeper', 'Campo Minado', true, { hap: 24, men: 22, ene: 7, hun: 4, hyg: 1 },
          '🏆 Campo Minado limpo!', '', () => openGame('minesweeper')), 350);
      }
    }
    gameBody.append(status, grid);
    gameCleanup = () => { over = true; };
  }

  // --- 4. Lights Out 5x5 ---
  function startLightsOut() {
    gameTitle.textContent = '💡 Lights Out (5×5)';
    const S = 5;
    const gridState = Array(S * S).fill(false);
    let moves = 0;
    const toggle = (r, c) => {
      [[0,0],[1,0],[-1,0],[0,1],[0,-1]].forEach(([dr, dc]) => {
        const rr = r + dr, cc = c + dc;
        if (rr >= 0 && rr < S && cc >= 0 && cc < S) gridState[rr * S + cc] = !gridState[rr * S + cc];
      });
    };
    for (let k = 0; k < 7; k++) toggle(Math.floor(Math.random() * S), Math.floor(Math.random() * S));
    if (gridState.every((x) => !x)) toggle(2, 2);

    const status = document.createElement('div');
    status.className = 'sei-pet-game-status';
    const grid = document.createElement('div');
    grid.className = 'sei-pet-lo-grid';
    const btns = [];
    const render = () => {
      let acesas = 0;
      btns.forEach((b, i) => { b.classList.toggle('on', gridState[i]); if (gridState[i]) acesas++; });
      status.textContent = 'Apague todas as luzes! Acesas: ' + acesas + ' · Jogadas: ' + moves;
      if (acesas === 0) {
        setTimeout(() => finalizarJogo('lightsout', 'Lights Out', true, { hap: 22, men: 22, ene: 5, hun: 3, hyg: 1 },
          '💡 Todas as luzes apagadas!', 'Resolvido em ' + moves + ' jogadas', () => openGame('lightsout')), 280);
      }
    };
    for (let i = 0; i < S * S; i++) {
      const b = document.createElement('button'); b.type = 'button'; b.className = 'sei-pet-lo-cell';
      b.onclick = () => { moves++; toggle(Math.floor(i / S), i % S); render(); };
      btns.push(b); grid.appendChild(b);
    }
    gameBody.append(status, grid);
    render();
    gameCleanup = () => {};
  }

  // --- 5. Memória ---
  function startMemory() {
    gameTitle.textContent = '🃏 Jogo da Memória';
    const pairs = ['🍎', '🍌', '🍇', '🍓', '🍒', '🍊'];
    const cards = pairs.concat(pairs).map((e) => ({ e, matched: false })).sort(() => Math.random() - 0.5);
    let firstCard = null, lock = false, matchedCount = 0, attempts = 0;

    const status = document.createElement('div');
    status.className = 'sei-pet-game-status';
    status.textContent = 'Encontre os 6 pares!';
    const grid = document.createElement('div');
    grid.className = 'sei-pet-memory-grid';

    const cardEls = cards.map((card, idx) => {
      const btn = document.createElement('button');
      btn.type = 'button'; btn.className = 'sei-pet-memory-card'; btn.textContent = '?';
      btn.onclick = () => {
        if (lock || btn.classList.contains('matched') || btn.classList.contains('flipped')) return;
        btn.textContent = cards[idx].e; btn.classList.add('flipped');
        if (firstCard === null) { firstCard = idx; return; }
        lock = true; attempts++;
        if (cards[firstCard].e === cards[idx].e) {
          setTimeout(() => {
            cardEls[firstCard].classList.add('matched'); cardEls[idx].classList.add('matched');
            matchedCount++; firstCard = null; lock = false;
            if (matchedCount === pairs.length) {
              const rw = Math.max(8, 25 - Math.floor(attempts / 2));
              finalizarJogo('memory', 'Memória', true, { hap: rw, men: 12, ene: 6, hun: 4, hyg: 1 },
                '🎉 Completo em ' + attempts + ' tentativas!', '', () => openGame('memory'));
            }
          }, 300);
        } else {
          setTimeout(() => {
            cardEls[firstCard].textContent = '?'; cardEls[firstCard].classList.remove('flipped');
            btn.textContent = '?'; btn.classList.remove('flipped');
            firstCard = null; lock = false;
          }, 750);
        }
      };
      grid.appendChild(btn);
      return btn;
    });
    gameBody.append(status, grid);
    gameCleanup = () => { lock = true; };
  }

  // --- 6. Memória Sonora (Simon) ---
  function startSimon() {
    gameTitle.textContent = '🎵 Memória Sonora (Simon)';
    const CORES = [
      { bg: '#22c55e', freq: 330 },
      { bg: '#ef4444', freq: 440 },
      { bg: '#eab308', freq: 554 },
      { bg: '#3b82f6', freq: 659 }
    ];
    let seq = [], idxUser = 0, locked = true, alive = true, audioCtx = null;

    function beep(freq) {
      try {
        const AC = window.AudioContext || window.webkitAudioContext;
        if (!AC) return;
        if (!audioCtx) audioCtx = new AC();
        const osc = audioCtx.createOscillator(), gain = audioCtx.createGain();
        osc.type = 'sine'; osc.frequency.value = freq;
        gain.gain.setValueAtTime(0.14, audioCtx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.25);
        osc.connect(gain); gain.connect(audioCtx.destination);
        osc.start(); osc.stop(audioCtx.currentTime + 0.26);
      } catch (e) {}
    }

    const status = document.createElement('div');
    status.className = 'sei-pet-game-status';
    status.textContent = 'Observe a sequência que ' + state.name + ' cantar...';
    const grid = document.createElement('div');
    grid.className = 'sei-pet-simon-grid';
    const btns = CORES.map((c, i) => {
      const b = document.createElement('button');
      b.type = 'button'; b.className = 'sei-pet-simon-btn';
      b.style.background = c.bg; b.style.color = c.bg;
      b.onclick = () => pick(i);
      grid.appendChild(b);
      return b;
    });
    gameBody.append(status, grid);

    function flash(i) {
      btns[i].classList.add('lit');
      beep(CORES[i].freq);
      setTimeout(() => { if (btns[i]) btns[i].classList.remove('lit'); }, 280);
    }
    function nextRound() {
      if (!alive) return;
      seq.push(Math.floor(Math.random() * 4));
      idxUser = 0; locked = true;
      status.textContent = 'Rodada ' + seq.length + ' — observe!';
      seq.forEach((step, k) => {
        setTimeout(() => { if (alive) flash(step); }, 450 * (k + 1));
      });
      setTimeout(() => { if (alive) { locked = false; status.textContent = 'Sua vez! Repita ' + seq.length + ' nota(s).'; } }, 450 * (seq.length + 1));
    }
    function pick(i) {
      if (locked || !alive) return;
      flash(i);
      if (seq[idxUser] !== i) {
        alive = false;
        const rod = Math.max(0, seq.length - 1);
        setTimeout(() => finalizarJogo('simon', 'Simon', rod >= 4, { hap: Math.min(24, 5 + rod * 3), men: Math.min(24, 6 + rod * 3), ene: 6, hun: 3, hyg: 1 },
          '🎵 Sequência encerrada!', 'Você completou ' + rod + ' rodada(s).', () => openGame('simon')), 350);
        return;
      }
      idxUser++;
      if (idxUser >= seq.length) {
        locked = true;
        if (seq.length >= 7) {
          alive = false;
          setTimeout(() => finalizarJogo('simon', 'Simon', true, { hap: 26, men: 25, ene: 7, hun: 3, hyg: 1 },
            '🏆 Ouvido absoluto! 7 rodadas!', '', () => openGame('simon')), 350);
        } else {
          setTimeout(nextRound, 550);
        }
      }
    }
    setTimeout(nextRound, 400);
    gameCleanup = () => { alive = false; try { if (audioCtx) audioCtx.close(); } catch (e) {} };
  }

  // ============================================================
  // MÓDULO 19: JOGOS ARCADE, SOCIAL (7 JOGOS) + CATÁLOGO DE 20 JOGOS
  // ============================================================

  // --- 1. Cobrinha ---
  function startSnake() {
    gameTitle.textContent = '🐍 Cobrinha';
    const G = 16, C = 17;
    const cv = document.createElement('canvas');
    cv.width = G * C; cv.height = G * C; cv.className = 'sei-pet-game-canvas';
    const g = cv.getContext('2d');
    let snake = [{ x: 8, y: 8 }], dir = { x: 1, y: 0 }, next = { x: 1, y: 0 };
    let score = 0, alive = true, timer;
    function randFood() {
      let f;
      do { f = { x: Math.floor(Math.random() * G), y: Math.floor(Math.random() * G) }; }
      while (snake.some((s) => s.x === f.x && s.y === f.y));
      return f;
    }
    let food = randFood();
    function setDir(d) {
      if (d === 'up' && dir.y === 0) next = { x: 0, y: -1 };
      if (d === 'down' && dir.y === 0) next = { x: 0, y: 1 };
      if (d === 'left' && dir.x === 0) next = { x: -1, y: 0 };
      if (d === 'right' && dir.x === 0) next = { x: 1, y: 0 };
    }
    function draw() {
      g.fillStyle = getCSSVar('--bg'); g.fillRect(0, 0, cv.width, cv.height);
      g.fillStyle = '#ef4444'; g.fillRect(food.x * C + 2, food.y * C + 2, C - 4, C - 4);
      snake.forEach((s, i) => {
        g.fillStyle = i === 0 ? getCSSVar('--accent') : '#94a3b8';
        g.fillRect(s.x * C + 1, s.y * C + 1, C - 2, C - 2);
      });
    }
    function end() {
      alive = false; clearInterval(timer);
      finalizarJogo('snake', 'Cobrinha', score >= 5, { hap: Math.min(25, 4 + score * 2), men: 4, ene: 8, hun: 5, hyg: 4 },
        '🐍 Fim! Pontos: ' + score, '', () => openGame('snake'));
    }
    function tick() {
      if (!alive) return;
      dir = next;
      const head = { x: snake[0].x + dir.x, y: snake[0].y + dir.y };
      if (head.x < 0 || head.x >= G || head.y < 0 || head.y >= G || snake.some((s) => s.x === head.x && s.y === head.y)) return end();
      snake.unshift(head);
      if (head.x === food.x && head.y === food.y) { score++; food = randFood(); } else snake.pop();
      draw();
    }
    gameBody.append(cv, makeDpad(setDir));
    draw();
    timer = setInterval(tick, 150);
    const kb = (e) => { const m = { ArrowUp: 'up', ArrowDown: 'down', ArrowLeft: 'left', ArrowRight: 'right' }; if (m[e.key]) { e.preventDefault(); setDir(m[e.key]); } };
    document.addEventListener('keydown', kb);
    gameCleanup = () => { alive = false; clearInterval(timer); document.removeEventListener('keydown', kb); };
  }

  // --- 2. Flappy ---
  function startFlappy() {
    gameTitle.textContent = '🐤 Flappy';
    const W = 280, H = 340;
    const cv = document.createElement('canvas');
    cv.width = W; cv.height = H; cv.className = 'sei-pet-game-canvas';
    const g = cv.getContext('2d');
    let bird = { y: H / 2, vy: 0 }, pipes = [], score = 0, alive = true, timer, f = 0;
    const flap = () => { if (alive) bird.vy = -5.8; };
    function draw() {
      g.fillStyle = '#38bdf8'; g.fillRect(0, 0, W, H);
      g.fillStyle = '#8b5a2b'; g.fillRect(0, H - 18, W, 18);
      pipes.forEach((p) => {
        g.fillStyle = '#22c55e';
        g.fillRect(p.x, 0, 44, p.topH);
        g.fillRect(p.x, p.topH + p.gap, 44, H - p.topH - p.gap - 18);
      });
      g.fillStyle = '#fbbf24'; g.beginPath(); g.arc(58, bird.y, 11, 0, Math.PI * 2); g.fill();
      g.fillStyle = '#000'; g.fillRect(61, bird.y - 3, 4, 4);
      g.fillStyle = '#fff'; g.font = 'bold 20px sans-serif'; g.fillText(String(score), W / 2 - 6, 28);
    }
    function end() {
      alive = false; clearInterval(timer);
      finalizarJogo('flappy', 'Flappy', score >= 3, { hap: Math.min(25, 4 + score * 3), men: 3, ene: 9, hun: 5, hyg: 4 },
        '🐤 Pontos: ' + score, '', () => openGame('flappy'));
    }
    function tick() {
      if (!alive) return;
      f++; bird.vy += 0.42; bird.y += bird.vy;
      if (bird.y > H - 28 || bird.y < 11) return end();
      if (f % 80 === 0) pipes.push({ x: W, topH: 36 + Math.random() * (H - 180), gap: 108, passed: false });
      pipes.forEach((p) => { p.x -= 2.4; });
      pipes = pipes.filter((p) => p.x > -50);
      for (const p of pipes) {
        if (p.x < 68 && p.x + 44 > 48 && (bird.y < p.topH || bird.y > p.topH + p.gap)) return end();
        if (!p.passed && p.x + 44 < 58) { p.passed = true; score++; }
      }
      draw();
    }
    const flapBtn = document.createElement('button');
    flapBtn.className = 'btn-primary'; flapBtn.style.cssText = 'width:100%;padding:11px;font-size:15px;margin-top:8px;';
    flapBtn.textContent = '👆 Voar! (ou Espaço)'; flapBtn.onclick = flap;
    cv.onclick = flap;
    gameBody.append(cv, flapBtn);
    draw();
    timer = setInterval(tick, 30);
    const kb = (e) => { if (e.key === ' ' || e.key === 'ArrowUp') { e.preventDefault(); flap(); } };
    document.addEventListener('keydown', kb);
    gameCleanup = () => { alive = false; clearInterval(timer); document.removeEventListener('keydown', kb); };
  }

  // --- 3. Pacman ---
  function startPacman() {
    gameTitle.textContent = '👻 Pacman';
    const MAZE = ['###########','#.........#','#.###.###.#','#.........#','#.#.###.#.#','#.........#','#.#.###.#.#','#.........#','#.###.###.#','#.........#','###########'];
    const ROWS = MAZE.length, COLS = MAZE[0].length, CELL = 22;
    const cv = document.createElement('canvas');
    cv.width = COLS * CELL; cv.height = ROWS * CELL; cv.className = 'sei-pet-game-canvas';
    const g = cv.getContext('2d');
    const pellets = [];
    for (let r = 0; r < ROWS; r++) for (let c = 0; c < COLS; c++) if (MAZE[r][c] === '.') pellets.push({ r, c, eaten: false });
    const player = { r: 9, c: 1 }, ghost = { r: 1, c: 9 };
    let alive = true, timer, score = 0;
    const isWall = (r, c) => r < 0 || r >= ROWS || c < 0 || c >= COLS || MAZE[r][c] === '#';
    function draw() {
      g.fillStyle = getCSSVar('--bg'); g.fillRect(0, 0, cv.width, cv.height);
      for (let r = 0; r < ROWS; r++) for (let c = 0; c < COLS; c++) if (MAZE[r][c] === '#') { g.fillStyle = '#1e40af'; g.fillRect(c * CELL, r * CELL, CELL, CELL); }
      pellets.forEach((p) => { if (!p.eaten) { g.fillStyle = '#fbbf24'; g.beginPath(); g.arc(p.c * CELL + CELL / 2, p.r * CELL + CELL / 2, 2.5, 0, Math.PI * 2); g.fill(); } });
      g.fillStyle = '#fbbf24'; g.beginPath(); g.arc(player.c * CELL + CELL / 2, player.r * CELL + CELL / 2, CELL / 2 - 3, 0, Math.PI * 2); g.fill();
      g.fillStyle = '#ef4444'; g.beginPath(); g.arc(ghost.c * CELL + CELL / 2, ghost.r * CELL + CELL / 2, CELL / 2 - 3, Math.PI, 0); g.fill();
      g.fillRect(ghost.c * CELL + 3, ghost.r * CELL + CELL / 2, CELL - 6, CELL / 2 - 3);
    }
    function end(won) {
      alive = false; clearInterval(timer);
      finalizarJogo('pacman', 'Pacman', won, { hap: won ? 25 : 8, men: 6, ene: 9, hun: 5, hyg: 4 },
        won ? '🎉 Labirinto limpo!' : '👻 O fantasma te pegou!', 'Pontos: ' + score, () => openGame('pacman'));
    }
    function movePlayer(d) {
      if (!alive) return;
      const nr = player.r + (d === 'up' ? -1 : d === 'down' ? 1 : 0);
      const nc = player.c + (d === 'left' ? -1 : d === 'right' ? 1 : 0);
      if (isWall(nr, nc)) return;
      player.r = nr; player.c = nc;
      pellets.forEach((p) => { if (!p.eaten && p.r === nr && p.c === nc) { p.eaten = true; score += 10; } });
      if (player.r === ghost.r && player.c === ghost.c) return end(false);
      if (pellets.every((p) => p.eaten)) return end(true);
      draw();
    }
    function moveGhost() {
      if (!alive) return;
      const opts = [];
      const dr = Math.sign(player.r - ghost.r), dc = Math.sign(player.c - ghost.c);
      if (dr) opts.push({ r: ghost.r + dr, c: ghost.c });
      if (dc) opts.push({ r: ghost.r, c: ghost.c + dc });
      opts.sort(() => Math.random() - 0.5);
      for (const o of opts) { if (!isWall(o.r, o.c)) { ghost.r = o.r; ghost.c = o.c; break; } }
      if (player.r === ghost.r && player.c === ghost.c) return end(false);
      draw();
    }
    gameBody.append(cv, makeDpad(movePlayer));
    draw();
    timer = setInterval(moveGhost, 580);
    const kb = (e) => { const m = { ArrowUp: 'up', ArrowDown: 'down', ArrowLeft: 'left', ArrowRight: 'right' }; if (m[e.key]) { e.preventDefault(); movePlayer(m[e.key]); } };
    document.addEventListener('keydown', kb);
    gameCleanup = () => { alive = false; clearInterval(timer); document.removeEventListener('keydown', kb); };
  }

  // --- 4. Teste de Reflexo (ms) ---
  function startReaction() {
    gameTitle.textContent = '⚡ Teste de Reflexo';
    let round = 0, tempos = [], fase = 'wait', t0 = 0, waitTimer = null;
    const status = document.createElement('div');
    status.className = 'sei-pet-game-status';
    const pad = document.createElement('div');
    pad.className = 'sei-pet-react-pad';
    gameBody.append(status, pad);

    function startRound() {
      fase = 'wait';
      status.textContent = 'Rodada ' + (round + 1) + ' de 3';
      pad.style.background = 'var(--bg-soft)'; pad.style.color = 'var(--text)';
      pad.innerHTML = '<span style="font-size:32px;">👀</span><span>Aguarde ficar VERDE...</span>';
      waitTimer = setTimeout(() => {
        fase = 'go'; t0 = performance.now();
        pad.style.background = '#16a34a'; pad.style.color = '#ffffff';
        pad.innerHTML = '<span style="font-size:36px;">⚡</span><span>TOQUE AGORA!</span>';
      }, 1200 + Math.random() * 2400);
    }

    pad.onclick = () => {
      if (fase === 'wait') {
        clearTimeout(waitTimer);
        pad.style.background = 'var(--danger)'; pad.style.color = '#fff';
        pad.innerHTML = '<span>Muito cedo! 😅</span><small>Reiniciando rodada...</small>';
        fase = 'pause';
        waitTimer = setTimeout(startRound, 900);
      } else if (fase === 'go') {
        const ms = Math.round(performance.now() - t0);
        tempos.push(ms); round++; fase = 'pause';
        pad.style.background = 'var(--bg)'; pad.style.color = 'var(--accent)';
        pad.innerHTML = '<span style="font-size:28px;">' + ms + ' ms</span>';
        if (round >= 3) {
          const media = Math.round(tempos.reduce((a, b) => a + b, 0) / tempos.length);
          setTimeout(() => finalizarJogo('reaction', 'Reflexo', media < 420, { hap: 16, men: 12, ene: 5, hun: 3, hyg: 1 },
            '⚡ Média: ' + media + ' ms!', 'Rodadas: ' + tempos.join('ms · ') + 'ms', () => openGame('reaction')), 650);
        } else {
          waitTimer = setTimeout(startRound, 900);
        }
      }
    };
    startRound();
    gameCleanup = () => { clearTimeout(waitTimer); };
  }

  // --- 5. Jogo da Velha (com IA Oráculo opcional) ---
  function startTicTacToe() {
    gameTitle.textContent = '⭕ Jogo da Velha';
    const board = Array(9).fill('');
    let over = false;
    const grid = document.createElement('div'); grid.className = 'sei-pet-ttt-grid';
    const cells = [];
    for (let i = 0; i < 9; i++) {
      const b = document.createElement('button'); b.type = 'button'; b.className = 'sei-pet-ttt-cell';
      b.onclick = () => play(i);
      cells.push(b); grid.appendChild(b);
    }
    const status = document.createElement('div'); status.className = 'sei-pet-game-status'; status.textContent = 'Sua vez (❌)';
    gameBody.append(status, grid);

    function winner() {
      const L = [[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];
      for (const [a,b,c] of L) if (board[a] && board[a] === board[b] && board[a] === board[c]) return board[a];
      return null;
    }
    function finish(w) {
      over = true;
      const won = w === 'X';
      finalizarJogo('ttt', 'Jogo da Velha', won, { hap: won ? 16 : 7, men: 10, ene: 5, hun: 3, hyg: 1 },
        w === 'X' ? '🏆 Você venceu!' : w === 'O' ? ('😼 ' + state.name + ' venceu!') : '🤝 Empate!', '', () => openGame('ttt'));
    }
    function play(i) {
      if (over || board[i]) return;
      board[i] = 'X'; cells[i].textContent = '❌'; cells[i].disabled = true;
      const w = winner(); if (w) return finish(w);
      if (board.every((c) => c)) return finish('draw');
      status.textContent = 'Vez de ' + state.name + '...';
      setTimeout(petMove, 350);
    }
    async function petMove() {
      if (over) return;
      let pick = -1, fala = '';
      if (state.aiOracleGames && navigator.onLine) {
        const livres = board.map((v, i) => v ? -1 : i).filter((i) => i >= 0);
        const r = await chamarIASegura('Jogo da Velha (você é O, humano é X). Tabuleiro 0-8: ' + JSON.stringify(board) + '. Livres: ' + livres.join(',') + '. Responda INDICE|FALA_CURTA', personaSystem());
        if (r) {
          const m = r.match(/([0-8])\s*\|\s*(.+)/);
          if (m && !board[Number(m[1])]) { pick = Number(m[1]); fala = '💬 ' + m[2].trim().slice(0, 65); }
        }
      }
      if (pick < 0) {
        for (const sym of ['O', 'X']) {
          for (let i = 0; i < 9; i++) {
            if (!board[i]) { board[i] = sym; if (winner() === sym) { board[i] = ''; pick = i; break; } board[i] = ''; }
          }
          if (pick >= 0) break;
        }
      }
      if (pick < 0) {
        const empty = board.map((v, i) => v ? -1 : i).filter((i) => i >= 0);
        pick = empty[Math.floor(Math.random() * empty.length)];
      }
      board[pick] = 'O'; cells[pick].textContent = '⭕'; cells[pick].disabled = true;
      const w = winner(); if (w) return finish(w);
      if (board.every((c) => c)) return finish('draw');
      status.textContent = fala || 'Sua vez (❌)';
    }
    gameCleanup = () => { over = true; };
  }

  // --- 6. Pedra-Papel-Tesoura (IA Oráculo + trapaça cômica Rabugento/Competitivo) ---
  function startRPS() {
    gameTitle.textContent = '✊ Pedra-Papel-Tesoura';
    const OPTS = [
      { id: 'rock', icon: '✊', nome: 'Pedra' },
      { id: 'paper', icon: '✋', nome: 'Papel' },
      { id: 'scissors', icon: '✌️', nome: 'Tesoura' }
    ];
    const BEATS = { rock: 'scissors', paper: 'rock', scissors: 'paper' };
    const LOSES_TO = { rock: 'paper', paper: 'scissors', scissors: 'rock' };
    let scorePet = 0, scoreUser = 0;

    const scoreEl = document.createElement('div');
    scoreEl.className = 'sei-pet-rps-score';
    const renderScore = () => {
      scoreEl.innerHTML = '<div>Você <strong>' + scoreUser + '</strong></div><div>' + state.name + ' <strong>' + scorePet + '</strong></div>';
    };
    renderScore();

    const status = document.createElement('div');
    status.className = 'sei-pet-game-status';
    status.textContent = 'Melhor de 3' + (state.aiOracleGames ? ' · ✨ IA Oráculo ativa' : '') + ':';

    const choices = document.createElement('div');
    choices.className = 'sei-pet-rps-choices';
    const buttons = OPTS.map((o) => {
      const b = document.createElement('button');
      b.type = 'button'; b.className = 'sei-pet-rps-btn'; b.textContent = o.icon; b.title = o.nome;
      b.onclick = () => play(o.id);
      choices.appendChild(b);
      return b;
    });

    const resultBox = document.createElement('div');
    resultBox.className = 'sei-pet-game-result';
    resultBox.hidden = true;
    gameBody.append(status, choices, scoreEl, resultBox);

    const labelOf = (id) => OPTS.find((o) => o.id === id).nome;

    async function play(userPick) {
      buttons.forEach((b) => { b.disabled = true; });
      let petPick = OPTS[Math.floor(Math.random() * 3)].id;
      let comentario = '';

      if ((state.personality === 'rabugento' || temTraco('competitivo')) && Math.random() < 0.25 && scorePet < 1) {
        petPick = LOSES_TO[userPick];
        comentario = ' (hmpf... juro que não espiei!)';
      } else if (state.aiOracleGames && navigator.onLine) {
        status.textContent = '💭 ' + state.name + ' está decidindo...';
        const r = await chamarIASegura('Escolha rock, paper ou scissors para Pedra-Papel-Tesoura e faça 1 comentário de até 8 palavras. Formato: JOGADA|COMENTARIO', personaSystem());
        if (r) {
          const m = r.match(/(rock|paper|scissors)\s*\|\s*(.+)/i);
          if (m) { petPick = m[1].toLowerCase(); comentario = '\n💬 "' + m[2].trim().slice(0, 70) + '"'; }
        }
        status.textContent = 'Melhor de 3:';
      }

      let msg, klass = '';
      if (userPick === petPick) msg = 'Empate! Ambos: ' + labelOf(petPick) + '.' + comentario;
      else if (BEATS[userPick] === petPick) { scoreUser++; msg = 'Você ganhou! ' + labelOf(userPick) + ' vence ' + labelOf(petPick) + '.' + comentario; klass = 'win'; }
      else { scorePet++; msg = state.name + ' ganhou! ' + labelOf(petPick) + ' vence ' + labelOf(userPick) + '.' + comentario; klass = 'lose'; }

      renderScore();
      resultBox.hidden = false;
      resultBox.className = 'sei-pet-game-result ' + klass;
      resultBox.textContent = msg;

      if (scoreUser >= 2 || scorePet >= 2) {
        const won = scoreUser > scorePet;
        setTimeout(() => {
          finalizarJogo('rps', 'Pedra-Papel-Tesoura', won, { hap: won ? 20 : 8, men: 4, ene: 6, hun: 4, hyg: 1 },
            won ? '🏆 Você venceu!' : ('😅 ' + state.name + ' venceu!'), 'Placar: ' + scoreUser + ' × ' + scorePet, () => openGame('rps'));
        }, 700);
        return;
      }
      buttons.forEach((b) => { b.disabled = false; });
    }
    gameCleanup = () => { buttons.forEach((b) => { b.disabled = true; }); };
  }

  // --- 7. Adivinhe o Número (voz da personalidade) ---
  function startGuessNum() {
    gameTitle.textContent = '🔮 Adivinhe o Número (1–100)';
    const segredo = 1 + Math.floor(Math.random() * 100);
    let tent = 0;
    const status = document.createElement('div');
    status.className = 'sei-pet-game-status';
    status.textContent = state.name + ' pensou num número entre 1 e 100!';

    const falaEl = document.createElement('div');
    falaEl.className = 'sei-pet-quiz-question';
    falaEl.textContent = '💭 "Chute um número e eu direi se é maior ou menor!"';

    const row = document.createElement('div');
    row.style.cssText = 'display:flex; gap:6px;';
    const inp = document.createElement('input');
    inp.type = 'number'; inp.min = '1'; inp.max = '100'; inp.placeholder = '1 a 100...';
    inp.style.cssText = 'flex:1; min-width:0; padding:9px; border-radius:8px; border:1px solid var(--border); background:var(--bg); color:var(--text);';
    const btn = document.createElement('button');
    btn.type = 'button'; btn.className = 'btn-primary'; btn.textContent = 'Chutar';
    row.append(inp, btn);
    gameBody.append(status, falaEl, row);

    function dicaVoz(dir) {
      const m = dir > 0 ? 'MAIOR' : 'MENOR';
      const frases = {
        sabio: 'A verdade habita num valor ' + m + '.',
        rabugento: 'Errou. É ' + m + '. Tenta pensar dessa vez.',
        hiper: 'QUASE!! É ' + m + '!! VAI DE NOVO!',
        zen: 'Respire... o caminho aponta para um número ' + m + '.',
        nerd: 'Ajuste binário recomendado: valor ' + m + '.',
        timido: 'D-desculpa, é um pouquinho ' + m + '...'
      };
      return frases[state.personality] || ('Tente um número ' + m + '!');
    }

    const chutar = () => {
      const v = parseInt(inp.value, 10);
      if (!Number.isFinite(v) || v < 1 || v > 100) return;
      tent++; inp.value = '';
      if (v === segredo) {
        return finalizarJogo('guessnum', 'Adivinhe o Número', true, { hap: Math.max(10, 26 - tent * 2), men: 14, ene: 4, hun: 2, hyg: 0 },
          '🎯 Acertou! Era ' + segredo + '!', 'Tentativas: ' + tent, () => openGame('guessnum'));
      }
      status.textContent = 'Tentativas: ' + tent + ' · Último chute: ' + v;
      falaEl.textContent = '💬 "' + dicaVoz(segredo - v) + '"';
      inp.focus();
    };
    btn.onclick = chutar;
    inp.onkeydown = (e) => { if (e.key === 'Enter') chutar(); };
    gameCleanup = () => {};
  }

  // --- Catálogo Geral de 20 Jogos (para plugar novos jogos, basta adicionar 1 linha) ---
  const CATALOGO_JOGOS = [
    { id: 'hangman',     cat: 'notas',  icon: '🪢', nome: 'Forca da Nota',    desc: 'Palavras da nota (+3🪙)', fn: startHangman },
    { id: 'anagram',     cat: 'notas',  icon: '🔀', nome: 'Palavras da Nota', desc: 'Complete/Anagrama (+3🪙)', fn: startAnagram },
    { id: 'wordsearch',  cat: 'notas',  icon: '🔤', nome: 'Caça-Palavras',    desc: 'Grade da nota (+3🪙)', fn: startWordSearch },
    { id: 'quiz',        cat: 'notas',  icon: '❓', nome: 'Quizz',            desc: 'Sobre sua nota (+3🪙)', fn: startQuiz },
    { id: 'pictionary',  cat: 'ia',     icon: '✍️', nome: 'Pictionary',       desc: '3 dicas IA (+4🪙)', fn: startPictionary },
    { id: 'riddle',      cat: 'ia',     icon: '🧩', nome: 'Charada Diária',   desc: 'Bônus diário (+4🪙)', fn: startRiddle },
    { id: 'rpg',         cat: 'ia',     icon: '📖', nome: 'Micro-RPG',        desc: '5 escolhas (+4🪙)', fn: startRPG },
    { id: 'minesweeper', cat: 'logica', icon: '💣', nome: 'Campo Minado',     desc: 'Grade 8×8 (+4🪙)', fn: startMinesweeper },
    { id: 'lightsout',   cat: 'logica', icon: '💡', nome: 'Lights Out',       desc: 'Apague luzes (+3🪙)', fn: startLightsOut },
    { id: 'simon',       cat: 'logica', icon: '🎵', nome: 'Memória Sonora',   desc: 'Cores e sons (+4🪙)', fn: startSimon },
    { id: '2048',        cat: 'logica', icon: '🔢', nome: '2048',             desc: 'Junte até 2048 (+4🪙)', fn: start2048 },
    { id: 'sudoku',      cat: 'logica', icon: '♾️', nome: 'Sudoku',           desc: 'Grade 9×9 (+4🪙)', fn: startSudoku },
    { id: 'memory',      cat: 'logica', icon: '🃏', nome: 'Memória',          desc: '6 pares (+3🪙)', fn: startMemory },
    { id: 'ttt',         cat: 'social', icon: '⭕', nome: 'Jogo da Velha',    desc: 'Contra o pet (+2🪙)', fn: startTicTacToe },
    { id: 'rps',         cat: 'social', icon: '✊', nome: 'Pedra-Papel-Tes.', desc: 'Melhor de 3 (+2🪙)', fn: startRPS },
    { id: 'guessnum',    cat: 'social', icon: '🔮', nome: 'Adivinhe o Nº',    desc: '1–100 (+2🪙)', fn: startGuessNum },
    { id: 'reaction',    cat: 'arcade', icon: '⚡', nome: 'Teste Reflexo',    desc: 'Reação ms (+2🪙)', fn: startReaction },
    { id: 'snake',       cat: 'arcade', icon: '🐍', nome: 'Cobrinha',         desc: 'Clássico Snake (+3🪙)', fn: startSnake },
    { id: 'flappy',      cat: 'arcade', icon: '🐤', nome: 'Flappy',           desc: 'Desvie canos (+3🪙)', fn: startFlappy },
    { id: 'pacman',      cat: 'arcade', icon: '👻', nome: 'Pacman',           desc: 'Labirinto (+3🪙)', fn: startPacman }
  ];

  function openGame(kind) {
    const g = CATALOGO_JOGOS.find((x) => x.id === kind);
    if (!g) return;
    gameToken++;
    if (gameCleanup) { try { gameCleanup(); } catch (e) {} gameCleanup = null; }
    gameBody.innerHTML = '';
    gameModal.hidden = false;
    closePetMenu();
    g.fn();
  }

  let catJogoAtual = 'todos';
  const pJogos = panels.jogos;
  const catBar = document.createElement('div');
  catBar.className = 'sei-pet-game-cat';
  const gamesGrid = document.createElement('div');
  gamesGrid.className = 'sei-pet-games-grid';
  pJogos.append(catBar, gamesGrid);

  function renderCatalogoJogos() {
    catBar.innerHTML = '';
    [
      { id: 'todos',  lbl: '🎮 Todos (' + CATALOGO_JOGOS.length + ')' },
      { id: 'notas',  lbl: '📝 Das Notas' },
      { id: 'ia',     lbl: '✨ IA' },
      { id: 'logica', lbl: '🧠 Lógica' },
      { id: 'arcade', lbl: '🕹️ Arcade' },
      { id: 'social', lbl: '💬 Social' }
    ].forEach((c) => {
      const b = document.createElement('button');
      b.type = 'button'; b.className = 'chip' + (catJogoAtual === c.id ? ' ativo' : '');
      b.textContent = c.lbl;
      b.onclick = () => { catJogoAtual = c.id; renderCatalogoJogos(); };
      catBar.appendChild(b);
    });

    gamesGrid.innerHTML = '';
    CATALOGO_JOGOS.filter((g) => catJogoAtual === 'todos' || g.cat === catJogoAtual).forEach((g) => {
      const card = document.createElement('div');
      card.className = 'sei-pet-game-card';
      const venceu = (state.wonGames || []).includes(g.id);
      card.innerHTML = '<div class="icone">' + g.icon + '</div><div class="nome">' + g.nome + (venceu ? ' ✓' : '') + '</div><div class="desc">' + g.desc + '</div>';
      card.onclick = () => {
        if (isGameActive()) return;
        const check = checkCanInteract('game');
        if (!check.ok) { SEI.notify('⚠️ ' + check.msg); return; }
        modalBg.hidden = true;
        openGame(g.id);
      };
      gamesGrid.appendChild(card);
    });
  }
  renderCatalogoJogos();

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
  // MÓDULO 24: AGENDADOR DINÂMICO (4 CANAIS) + UTILITY AI + BLOQUEIO NO SONO
  // Fórmula: Base * FatorPersona * FatorStatus * Aleatório(0.75..1.25)
  // ============================================================
  const schedTimers = { micro: null, sims: null, ia: null, lote: null };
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

  // Fator de ritmo da Persona (menor = mais agitado/frequente; maior = mais calmo)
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

  // Fator dinâmico dos Status atuais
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

  // --- CANAL 1: Micro-Vida & Movimento (Base: 15s) — BLOQUEADO NO SONO ---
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

  // --- CANAL 2: Utility AI & Atividades Sims (Base: 65s) — BLOQUEADO NO SONO ---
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
          // Utility AI: pontua atividades visíveis com base em status, gostos e upgrades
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

  // --- CANAL 3: Curiosidade & IA Espontânea (Base: 10 min configurável) ---
  function cicloIAEspontanea() {
    if (disposed) return;
    const baseMin = Number((state.aiPerms && state.aiPerms.freqMin) || 10);
    const baseMs = Math.max(5, baseMin) * 60000;

    if (state.visible && !isDragging && !anyModalOpen()) {
      if (state.sleeping) {
        // Exceção única no sono: IA pode acordar o pet com uma Epifania/Ideia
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

  // --- CANAL 4: Lote Diário 1x/dia (Checa 12s após boot e depois a cada 6h) ---
  function cicloLoteDiario() {
    if (disposed) return;
    if (state.aiPerms && state.aiPerms.loteDiario && brain.lastBatchDate !== hojeStr() && navigator.onLine) {
      gerarLoteDiarioIA(false).catch(() => {});
    }
    schedTimers.lote = setTimeout(cicloLoteDiario, 6 * 3600000);
  }

  function stopAllSchedulers() {
    cancelCurrentActivity();
    Object.keys(schedTimers).forEach((k) => {
      if (schedTimers[k]) { clearTimeout(schedTimers[k]); schedTimers[k] = null; }
    });
  }

  function startAllSchedulers() {
    stopAllSchedulers();
    schedTimers.micro = setTimeout(cicloMicroVida, proxDelayDinamico(15000, 'micro', 8000, 30000));
    schedTimers.sims  = setTimeout(cicloAtividadeSims, proxDelayDinamico(50000, 'sims', 25000, 90000));
    const baseMin = Number((state.aiPerms && state.aiPerms.freqMin) || 10);
    schedTimers.ia    = setTimeout(cicloIAEspontanea, proxDelayDinamico(baseMin * 60000, 'ia', 180000, 1800000));
    schedTimers.lote  = setTimeout(cicloLoteDiario, 12000);
  }

  // ============================================================
  // MÓDULO 25: AÇÕES v5, RENDERER PIXEL ART, TICK 45s E BOOT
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

  // --- Zonas de Toque & Cutucar (Talking Tom — Respeita 100% os Gostos Configurados) ---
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

    // Somente a mania "odeia_cocegas" recusa cócegas e irrita o pet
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

  // --- Alimentar (Comprar e Dar na Hora + Comida Voando + Manias de Doces/Café) ---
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
        if (dormiuMs >= 2 * 60000) {
          gerarSonhoAoAcordar();
        } else {
          say('Bom dia! Pronto para ajudar! ☀️', 2400);
        }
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

  // --- Renderer Pixel Art 64x64 (Fases de Vida + Clima + Auras + 18 Acessórios + Expressões v5) ---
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

  // Loop de render (180ms)
  regInterval(() => {
    frame++;
    if (animTimer > 0) { animTimer--; if (animTimer === 0) animState = state.sleeping ? 'sleep' : 'idle'; }
    if (state.visible) renderPet();
  }, 180);

  // Tick de Vida v5 (45s)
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

  // --- Interações: Cabeça = Cafuné · Barriga = Cócegas · Cutucar = Irritado · Chacoalhar = Tonto ---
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

  // --- Integração com SEI + Hidratação SEI.storage por updatedAt + Cleanup ---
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
      label: 'SEI Pet IA',
      title: 'Abrir Menu do Pet Virtual',
      onClick: () => { if (!state.visible) toggleVisibility(true); openPetMenu(); }
    });
  }

  if (petStore) {
    Promise.all([
      petStore.get('state', null),
      petStore.get('diary', null),
      petStore.get('brain', null)
    ]).then(([sDb, dDb, bDb]) => {
      if (disposed) return;
      if (sDb && (Number(sDb.lastSeen) || 0) > (Number(state.lastSeen) || 0)) {
        hidratarEstado(sDb);
        aplicarDecaimentoOffline(sDb);
        root.style.left = state.x + 'px';
        root.style.top  = state.y + 'px';
        root.hidden = !state.visible;
        syncAllCoinBadges();
      }
      // Usa updatedAt (nunca .length) para que resets e exclusões nunca ressuscitem!
      if (dDb && typeof dDb === 'object' && (Number(dDb.updatedAt) || 0) > (Number(diary.updatedAt) || 0)) {
        diary = Object.assign({}, defaultDiary, dDb);
      }
      if (bDb && typeof bDb === 'object' && (Number(bDb.updatedAt) || 0) > (Number(brain.updatedAt) || 0)) {
        brain = Object.assign({}, defaultBrain, bDb);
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
