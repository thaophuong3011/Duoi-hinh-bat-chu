/*!
 * ĐUỔI HÌNH BẮT CHỮ — game.js
 * Optimized: GPU compositing, memory pooling, Web Audio API
 * Flow: Intro → Name → Game → Result → Final → Leaderboard
 */
'use strict';

/* ================================================================
   PUZZLES — 20 câu ca dao / tục ngữ / thành ngữ
   Mỗi câu có 4-6 hint với emoji + caption
================================================================ */
const PUZZLES = [
  {
    id: 1,
    answer: 'Nước chảy đá mòn',
    hints: [
      { emoji: '🌊', cap: 'Nước chảy' },
      { emoji: '🪨', cap: 'Hòn đá' },
      { emoji: '⏳', cap: 'Thời gian' },
      { emoji: '💧', cap: 'Kiên trì' }
    ],
    meaning: 'Sự kiên trì, bền bỉ lâu ngày sẽ thắng mọi khó khăn.',
    hintClue: 'Liên quan đến nước, đá và sự kiên nhẫn...',
    alts: ['nuoc chay da mon']
  },
  {
    id: 2,
    answer: 'Lá rụng về cội',
    hints: [
      { emoji: '🍂', cap: 'Lá rụng' },
      { emoji: '🌳', cap: 'Cội cây' },
      { emoji: '🏡', cap: 'Quê nhà' },
      { emoji: '🔄', cap: 'Trở về' }
    ],
    meaning: 'Dù đi đâu xa, cuối cùng cũng trở về nơi cội nguồn.',
    hintClue: 'Về nguồn cội, quê hương...',
    alts: ['la rung ve coi']
  },
  {
    id: 3,
    answer: 'Có công mài sắt có ngày nên kim',
    hints: [
      { emoji: '🔩', cap: 'Thanh sắt' },
      { emoji: '🪛', cap: 'Mài giũa' },
      { emoji: '🪡', cap: 'Cây kim' },
      { emoji: '✨', cap: 'Thành công' }
    ],
    meaning: 'Kiên trì luyện tập bền bỉ sẽ đạt được kết quả tốt.',
    hintClue: 'Sái→kim, kiên nhẫn mài dũa...',
    alts: ['co cong mai sat co ngay nen kim']
  },
  {
    id: 4,
    answer: 'Uống nước nhớ nguồn',
    hints: [
      { emoji: '🥤', cap: 'Uống nước' },
      { emoji: '💧', cap: 'Nguồn nước' },
      { emoji: '❤️', cap: 'Nhớ ơn' },
      { emoji: '🙏', cap: 'Biết ơn' }
    ],
    meaning: 'Khi hưởng thành quả phải nhớ ơn người tạo ra nó.',
    hintClue: 'Lòng biết ơn nguồn gốc...',
    alts: ['uong nuoc nho nguon']
  },
  {
    id: 5,
    answer: 'Gần mực thì đen gần đèn thì sáng',
    hints: [
      { emoji: '🖋️', cap: 'Bình mực' },
      { emoji: '⬛', cap: 'Đen tối' },
      { emoji: '🕯️', cap: 'Ngọn đèn' },
      { emoji: '☀️', cap: 'Sáng sủa' },
      { emoji: '👥', cap: 'Môi trường' }
    ],
    meaning: 'Môi trường xung quanh ảnh hưởng lớn đến nhân cách.',
    hintClue: 'Môi trường và ảnh hưởng xã hội...',
    alts: ['gan muc thi den gan den thi sang']
  },
  {
    id: 6,
    answer: 'Thương người như thể thương thân',
    hints: [
      { emoji: '🤝', cap: 'Giúp đỡ' },
      { emoji: '❤️', cap: 'Yêu thương' },
      { emoji: '👤', cap: 'Người khác' },
      { emoji: '🫀', cap: 'Trái tim' }
    ],
    meaning: 'Hãy yêu thương người khác như yêu chính bản thân.',
    hintClue: 'Tình yêu thương đồng loại...',
    alts: ['thuong nguoi nhu the thuong than']
  },
  {
    id: 7,
    answer: 'Bầu ơi thương lấy bí cùng',
    hints: [
      { emoji: '🎃', cap: 'Quả bầu' },
      { emoji: '💚', cap: 'Yêu thương' },
      { emoji: '🥬', cap: 'Quả bí' },
      { emoji: '🌿', cap: 'Cùng giàn' }
    ],
    meaning: 'Người cùng hoàn cảnh phải biết thương yêu đùm bọc nhau.',
    hintClue: 'Bầu, bí cùng giàn...',
    alts: ['bau oi thuong lay bi cung']
  },
  {
    id: 8,
    answer: 'Cái khó ló cái khôn',
    hints: [
      { emoji: '😤', cap: 'Khó khăn' },
      { emoji: '💡', cap: 'Ý tưởng' },
      { emoji: '🧠', cap: 'Trí khôn' },
      { emoji: '🔍', cap: 'Tìm cách' }
    ],
    meaning: 'Khi gặp khó khăn, con người mới nảy sinh sáng kiến.',
    hintClue: 'Từ khó khăn sinh ra sự khôn ngoan...',
    alts: ['cai kho lo cai khon']
  },
  {
    id: 9,
    answer: 'Tốt gỗ hơn tốt nước sơn',
    hints: [
      { emoji: '🪵', cap: 'Gỗ tốt' },
      { emoji: '🎨', cap: 'Nước sơn' },
      { emoji: '✅', cap: 'Bên trong' },
      { emoji: '⚖️', cap: 'So sánh' }
    ],
    meaning: 'Phẩm chất bên trong quan trọng hơn vẻ đẹp bề ngoài.',
    hintClue: 'Nội dung hơn hình thức...',
    alts: ['tot go hon tot nuoc son']
  },
  {
    id: 10,
    answer: 'Ăn quả nhớ kẻ trồng cây',
    hints: [
      { emoji: '🍎', cap: 'Ăn quả' },
      { emoji: '🙏', cap: 'Biết ơn' },
      { emoji: '👩‍🌾', cap: 'Người trồng' },
      { emoji: '🌱', cap: 'Trồng cây' }
    ],
    meaning: 'Khi hưởng thụ thành quả phải biết ơn người tạo ra.',
    hintClue: 'Lòng biết ơn người lao động...',
    alts: ['an qua nho ke trong cay']
  },
  {
    id: 11,
    answer: 'Đi một ngày đàng học một sàng khôn',
    hints: [
      { emoji: '🚶', cap: 'Đi đường' },
      { emoji: '📅', cap: 'Một ngày' },
      { emoji: '📚', cap: 'Học hỏi' },
      { emoji: '🧠', cap: 'Sàng khôn' },
      { emoji: '🌍', cap: 'Trải nghiệm' }
    ],
    meaning: 'Đi xa, trải nghiệm thực tế sẽ học được nhiều điều hay.',
    hintClue: 'Học qua trải nghiệm thực tế...',
    alts: ['di mot ngay dang hoc mot sang khon']
  },
  {
    id: 12,
    answer: 'Thuận vợ thuận chồng tát biển Đông cũng cạn',
    hints: [
      { emoji: '👰', cap: 'Vợ' },
      { emoji: '🤵', cap: 'Chồng' },
      { emoji: '🤝', cap: 'Đồng lòng' },
      { emoji: '🌊', cap: 'Biển Đông' },
      { emoji: '💪', cap: 'Cùng sức' }
    ],
    meaning: 'Vợ chồng đồng lòng thì công việc khó đến đâu cũng thành.',
    hintClue: 'Sức mạnh của sự đồng lòng vợ chồng...',
    alts: ['thuan vo thuan chong tat bien dong cung can']
  },
  {
    id: 13,
    answer: 'Học thầy không tày học bạn',
    hints: [
      { emoji: '👨‍🏫', cap: 'Người thầy' },
      { emoji: '👫', cap: 'Bạn bè' },
      { emoji: '📖', cap: 'Học hỏi' },
      { emoji: '🏫', cap: 'Trường học' }
    ],
    meaning: 'Học từ bạn bè đồng lứa đôi khi hiệu quả hơn học từ thầy.',
    hintClue: 'Học từ bạn bè...',
    alts: ['hoc thay khong tay hoc ban']
  },
  {
    id: 14,
    answer: 'Con hơn cha là nhà có phúc',
    hints: [
      { emoji: '👶', cap: 'Con cái' },
      { emoji: '👨', cap: 'Người cha' },
      { emoji: '🏠', cap: 'Gia đình' },
      { emoji: '🍀', cap: 'Có phúc' }
    ],
    meaning: 'Cha mẹ vui khi con cái giỏi hơn mình, đó là điều tốt lành.',
    hintClue: 'Sự tiến bộ của thế hệ sau...',
    alts: ['con hon cha la nha co phuc']
  },
  {
    id: 15,
    answer: 'Môi hở răng lạnh',
    hints: [
      { emoji: '👄', cap: 'Môi miệng' },
      { emoji: '🦷', cap: 'Hàm răng' },
      { emoji: '🥶', cap: 'Lạnh giá' },
      { emoji: '🔗', cap: 'Gắn bó' }
    ],
    meaning: 'Những người thân thiết phải nương tựa vào nhau.',
    hintClue: 'Sự phụ thuộc lẫn nhau, môi và răng...',
    alts: ['moi ho rang lanh']
  },
  {
    id: 16,
    answer: 'Trăm hay không bằng tay quen',
    hints: [
      { emoji: '💯', cap: 'Trăm cái hay' },
      { emoji: '👐', cap: 'Đôi tay' },
      { emoji: '🔄', cap: 'Thực hành' },
      { emoji: '🏆', cap: 'Thành thạo' }
    ],
    meaning: 'Lý thuyết dù hay đến đâu cũng không bằng thực hành thành thạo.',
    hintClue: 'Thực hành quan trọng hơn lý thuyết...',
    alts: ['tram hay khong bang tay quen']
  },
  {
    id: 17,
    answer: 'Chớ thấy sóng cả mà ngã tay chèo',
    hints: [
      { emoji: '🌊', cap: 'Sóng cả' },
      { emoji: '🚣', cap: 'Chèo thuyền' },
      { emoji: '💪', cap: 'Kiên cường' },
      { emoji: '🚫', cap: 'Không bỏ cuộc' }
    ],
    meaning: 'Không nên bỏ cuộc khi gặp khó khăn, thử thách lớn.',
    hintClue: 'Tiếp tục chiến đấu dù khó khăn...',
    alts: ['cho thay song ca ma nga tay cheo']
  },
  {
    id: 18,
    answer: 'Một con ngựa đau cả tàu bỏ cỏ',
    hints: [
      { emoji: '🐴', cap: 'Con ngựa' },
      { emoji: '🤕', cap: 'Đau ốm' },
      { emoji: '🌾', cap: 'Bỏ cỏ' },
      { emoji: '❤️', cap: 'Đồng cảm' }
    ],
    meaning: 'Một người gặp nạn, cả tập thể cùng chia sẻ nỗi đau.',
    hintClue: 'Sự đồng cảm và đoàn kết...',
    alts: ['mot con ngua dau ca tau bo co']
  },
  {
    id: 19,
    answer: 'Chim khôn hót tiếng rảnh rang người khôn nói tiếng dịu dàng',
    hints: [
      { emoji: '🐦', cap: 'Chim khôn' },
      { emoji: '🎵', cap: 'Tiếng hót' },
      { emoji: '👤', cap: 'Người khôn' },
      { emoji: '🗣️', cap: 'Lời dịu dàng' },
      { emoji: '✨', cap: 'Khéo léo' }
    ],
    meaning: 'Người thông minh biết dùng lời lẽ khéo léo, dịu dàng.',
    hintClue: 'Lời nói và sự khéo léo của người khôn...',
    alts: ['chim khon hot tieng ranh rang nguoi khon noi tieng diu dang']
  },
  {
    id: 20,
    answer: 'Đồng tiền liền khúc ruột',
    hints: [
      { emoji: '💰', cap: 'Đồng tiền' },
      { emoji: '🔗', cap: 'Liền kết' },
      { emoji: '🫁', cap: 'Khúc ruột' },
      { emoji: '😬', cap: 'Xót xa' }
    ],
    meaning: 'Tiền bạc rất quan trọng và gắn chặt với đời sống con người.',
    hintClue: 'Tiền bạc và cơ thể liên quan nhau...',
    alts: ['dong tien lien khuc ruot']
  }
];

/* ================================================================
   CONSTANTS
================================================================ */
const TIMER_SEC = 30;
const BASE_PTS = 100;
const TIME_BONUS = 60;
const STREAK_MULT = 15;
const MAX_LB = 50;
const MAX_HINTS = 3;
const LB_KEY = 'dhbc_lb_v2';
const CIRC = 2 * Math.PI * 18;

/* 25 avatar nhân vật */
const AVATAR_LIST = [
  { emoji: '😊', name: 'Vui vẻ' }, { emoji: '🤘', name: 'Ngầu' },
  { emoji: '🤣', name: 'Hài hước' }, { emoji: '😎', name: 'Thông thái' },
  { emoji: '🤓', name: 'Giỏi văn' }, { emoji: '🤤', name: 'Buồn ngủ' },
  { emoji: '😇', name: 'Thần thánh' }, { emoji: '🥳', name: 'Ăn mừng' },
  { emoji: '🤠', name: 'Tài phép' }, { emoji: '😈', name: 'Tinh nghịch' },
  { emoji: '👻', name: 'Ma vui' }, { emoji: '🦊', name: 'Tinh khôn' },
  { emoji: '🐼', name: 'Hiền lành' }, { emoji: '🐯', name: 'Mạnh mẽ' },
  { emoji: '🐸', name: 'Nhảy nhot' }, { emoji: '🐲', name: 'Rồng thần' },
  { emoji: '🤖', name: 'Thông minh' }, { emoji: '🧙', name: 'Pháp sư' },
  { emoji: '🦸', name: 'Siêu hùng' }, { emoji: '🐊', name: 'Điềm tĩnh' },
  { emoji: '👼', name: 'Tờ thần' }, { emoji: '🦄', name: 'Kỳ lân' },
  { emoji: '🎅', name: 'Ông già' }, { emoji: '🧑‍🚀', name: 'Phi hành gia' },
  { emoji: '🦉', name: 'Trí tuệ' }
];

/* ================================================================
   AUDIO ENGINE  (Web Audio API — no external files)
================================================================ */
const Audio = (() => {
  let ctx = null;

  function get() {
    if (!ctx) {
      try { ctx = new (window.AudioContext || window.webkitAudioContext)(); } catch (_) { }
    }
    return ctx;
  }

  function resume() {
    const c = get();
    if (c && c.state === 'suspended') c.resume();
  }

  /** Ding melody on correct answer */
  function correct() {
    const c = get(); if (!c) return;
    resume();
    const notes = [523.25, 659.25, 783.99, 1046.5];
    notes.forEach((freq, i) => {
      const osc = c.createOscillator();
      const gain = c.createGain();
      const t = c.currentTime + i * 0.13;
      osc.type = 'sine';
      osc.frequency.value = freq;
      gain.gain.setValueAtTime(0, t);
      gain.gain.linearRampToValueAtTime(0.22, t + 0.04);
      gain.gain.exponentialRampToValueAtTime(0.001, t + 0.55);
      osc.connect(gain); gain.connect(c.destination);
      osc.start(t); osc.stop(t + 0.56);
    });
  }

  /** Applause burst (white noise + bandpass) */
  function applause() {
    const c = get(); if (!c) return;
    resume();
    const dur = 2.2;
    const rate = c.sampleRate;
    const buf = c.createBuffer(1, rate * dur, rate);
    const data = buf.getChannelData(0);
    const env = [];

    // Build envelope: bursts simulate clapping rhythm
    for (let i = 0; i < data.length; i++) {
      const t = i / rate;
      const mod = Math.abs(Math.sin(t * 8)) * Math.pow(Math.sin(t / dur * Math.PI), .5);
      data[i] = (Math.random() * 2 - 1) * mod;
    }

    const src = c.createBufferSource();
    src.buffer = buf;

    const bpf1 = c.createBiquadFilter();
    bpf1.type = 'bandpass';
    bpf1.frequency.value = 1500;
    bpf1.Q.value = 0.4;

    const bpf2 = c.createBiquadFilter();
    bpf2.type = 'bandpass';
    bpf2.frequency.value = 3000;
    bpf2.Q.value = 0.3;

    const gain = c.createGain();
    gain.gain.setValueAtTime(0, c.currentTime);
    gain.gain.linearRampToValueAtTime(0.35, c.currentTime + 0.08);
    gain.gain.exponentialRampToValueAtTime(0.001, c.currentTime + dur);

    src.connect(bpf1); src.connect(bpf2);
    bpf1.connect(gain); bpf2.connect(gain);
    gain.connect(c.destination);
    src.start(c.currentTime);
  }

  /** Low buzz on wrong */
  function wrong() {
    const c = get(); if (!c) return;
    resume();
    const osc = c.createOscillator();
    const gain = c.createGain();
    osc.type = 'square';
    osc.frequency.setValueAtTime(200, c.currentTime);
    osc.frequency.exponentialRampToValueAtTime(60, c.currentTime + 0.35);
    gain.gain.setValueAtTime(0.15, c.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, c.currentTime + 0.35);
    osc.connect(gain); gain.connect(c.destination);
    osc.start(c.currentTime); osc.stop(c.currentTime + 0.36);
  }

  /** Tick sound for last 5 seconds */
  function tick() {
    const c = get(); if (!c) return;
    const osc = c.createOscillator();
    const gain = c.createGain();
    osc.type = 'square';
    osc.frequency.value = 880;
    gain.gain.setValueAtTime(0.06, c.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, c.currentTime + 0.06);
    osc.connect(gain); gain.connect(c.destination);
    osc.start(c.currentTime); osc.stop(c.currentTime + 0.07);
  }

  return { correct, applause, wrong, tick, resume };
})();

/* ================================================================
   FIREWORKS  (canvas — GPU layer, object-pooled particles)
================================================================ */
const Fireworks = (() => {
  const canvas = document.getElementById('fireworks-canvas');
  const ctx = canvas.getContext('2d');
  const POOL_SIZE = 600;
  const pool = new Float32Array(POOL_SIZE * 7); // x,y,vx,vy,alpha,r,colorIdx
  const COLORS = [
    [255, 215, 0], [255, 100, 100], [78, 205, 196], [255, 165, 0],
    [200, 100, 255], [100, 200, 100], [255, 75, 75], [255, 200, 50]
  ];
  let active = 0;
  let rafId = 0;
  let running = false;
  let stopAt = 0;

  function resize() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }
  resize();
  window.addEventListener('resize', resize, { passive: true });

  function burst(bx, by, count) {
    for (let i = 0; i < count && active < POOL_SIZE; i++) {
      const angle = (Math.PI * 2 / count) * i + Math.random() * .3;
      const speed = Math.random() * 4.5 + 1.5;
      const base = active * 7;
      pool[base] = bx;
      pool[base + 1] = by;
      pool[base + 2] = Math.cos(angle) * speed;
      pool[base + 3] = Math.sin(angle) * speed;
      pool[base + 4] = 1;   // alpha
      pool[base + 5] = Math.random() * 3.5 + 1.5;  // radius
      pool[base + 6] = Math.floor(Math.random() * COLORS.length);
      active++;
    }
  }

  function launch() {
    canvas.style.display = 'block';
    active = 0;
    const W = canvas.width, H = canvas.height;
    // 6 bursts at random positions
    for (let b = 0; b < 6; b++) {
      burst(
        Math.random() * W * 0.8 + W * 0.1,
        Math.random() * H * 0.45 + 40,
        70
      );
    }
    running = true;
    stopAt = performance.now() + 3200;
    cancelAnimationFrame(rafId);
    frame();
  }

  function frame() {
    if (!running) return;
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    let newActive = 0;
    for (let i = 0; i < active; i++) {
      const b = i * 7;
      pool[b] += pool[b + 2];
      pool[b + 1] += pool[b + 3];
      pool[b + 3] += 0.07;   // gravity
      pool[b + 4] -= 0.016;  // fade
      if (pool[b + 4] <= 0) continue;

      const ci = pool[b + 6] | 0;
      const [r, g, bl] = COLORS[ci];
      ctx.globalAlpha = pool[b + 4];
      ctx.fillStyle = `rgb(${r},${g},${bl})`;
      ctx.beginPath();
      ctx.arc(pool[b], pool[b + 1], pool[b + 5], 0, Math.PI * 2);
      ctx.fill();

      // Compact pool
      if (i !== newActive) {
        const src = b, dst = newActive * 7;
        for (let k = 0; k < 7; k++) pool[dst + k] = pool[src + k];
      }
      newActive++;
    }
    ctx.globalAlpha = 1;
    active = newActive;

    if (performance.now() < stopAt && active > 0) {
      rafId = requestAnimationFrame(frame);
    } else {
      stop();
    }
  }

  function stop() {
    running = false;
    cancelAnimationFrame(rafId);
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    canvas.style.display = 'none';
    active = 0;
  }

  return { launch, stop };
})();

/* ================================================================
   PARTICLES BACKGROUND  (decorative floating emojis)
================================================================ */
const Particles = (() => {
  const bg = document.getElementById('particles-bg');
  const SRC = ['🌸', '🌺', '🍃', '⭐', '✨', '🌟', '🎋', '🎍', '🎏', '🌼'];

  function init() {
    bg.innerHTML = '';
    const frag = document.createDocumentFragment();
    for (let i = 0; i < 16; i++) {
      const el = document.createElement('span');
      el.className = 'ptcl';
      el.textContent = SRC[i % SRC.length];
      el.style.cssText = [
        `--s:${(Math.random() * .7 + .6).toFixed(2)}rem`,
        `--d:${(Math.random() * 10 + 7).toFixed(1)}s`,
        `--dl:${(Math.random() * -10).toFixed(1)}s`,
        `--dx:${((Math.random() - .5) * 70).toFixed(0)}px`,
        `left:${Math.floor(Math.random() * 98)}%`
      ].join(';');
      frag.appendChild(el);
    }
    bg.appendChild(frag);
  }

  return { init };
})();

/* ================================================================
   LOCAL STORAGE  (leaderboard — up to 50 players)
================================================================ */
const Storage = (() => {
  function getAll() {
    try { return JSON.parse(localStorage.getItem(LB_KEY)) || []; }
    catch { return []; }
  }
  function save(list) {
    try { localStorage.setItem(LB_KEY, JSON.stringify(list)); } catch { }
  }
  /** Upsert: same name+avatar → replace if score higher or now complete */
  function addEntry(entry) {
    let list = getAll();
    const key = entry.name + '||' + (entry.avatar || '?');
    const idx = list.findIndex(e => (e.name + '||' + (e.avatar || '?')) === key);
    if (idx >= 0) {
      if (entry.score >= list[idx].score || !entry.partial) list[idx] = entry;
    } else {
      list.push(entry);
    }
    list.sort((a, b) => b.score - a.score);
    list = list.slice(0, MAX_LB);
    save(list);
    return list;
  }
  function getSavedPlayers() {
    const seen = new Set(), out = [];
    for (const e of getAll()) {
      const k = e.name + '||' + (e.avatar || '?');
      if (!seen.has(k)) { seen.add(k); out.push({ name: e.name, avatar: e.avatar || '😊' }); }
      if (out.length >= 10) break;
    }
    return out;
  }
  function clear() { save([]); }
  return { getAll, addEntry, getSavedPlayers, clear };
})();

/* ================================================================
   SCREEN MANAGER
================================================================ */
const Screens = (() => {
  let current = null;
  function show(id) {
    if (current) {
      const prev = document.getElementById(current);
      if (prev) prev.classList.remove('active');
    }
    current = id;
    const next = document.getElementById(id);
    if (next) {
      // Force repaint before making active (avoids flash)
      next.getBoundingClientRect();
      next.classList.add('active');
    }
  }
  return { show };
})();

/* ================================================================
   GAME STATE  (single source of truth, no scattered globals)
================================================================ */
let S = {};  // game state object

function resetState() {
  S = {
    playerName: '',
    selectedAvatar: AVATAR_LIST[0],
    questions: [],
    idx: 0,
    score: 0,
    streak: 0,
    hintsLeft: MAX_HINTS,
    correctCount: 0,
    timings: [],
    answered: false,
    hintUsed: false,
    wrongCount: 0,
    gameStarted: false,
  };
}

/* ================================================================
   TIMER  (requestAnimationFrame — smoother than setInterval)
================================================================ */
const Timer = (() => {
  let raf = 0;
  let startTime = 0;
  let remaining = TIMER_SEC;
  let callback = null;

  function getEls() {
    return {
      ringBar: document.getElementById('ring-bar'),
      numEl: document.getElementById('timer-num')
    };
  }

  function updateDisplay(val) {
    const { ringBar, numEl } = getEls();
    const pct = val / TIMER_SEC;
    const offset = CIRC * (1 - pct);
    if (ringBar) {
      ringBar.style.strokeDashoffset = offset.toFixed(2);
      ringBar.setAttribute('class', 'ring-bar' + (val <= 10 ? ' warn' : ''));
    }
    if (numEl) {
      numEl.textContent = val;
      numEl.className = 'timer-num' + (val <= 5 ? ' blink' : '');
    }
  }

  function loop(now) {
    const elapsed = (now - startTime) / 1000;
    const val = Math.max(0, Math.ceil(TIMER_SEC - elapsed));

    if (val !== remaining) {
      remaining = val;
      updateDisplay(val);
      S.timerVal = val;
      if (val <= 5 && val > 0) Audio.tick();
      if (val <= 0) { stop(); callback && callback(); return; }
    }
    raf = requestAnimationFrame(loop);
  }

  function start(onExpire) {
    stop();
    remaining = TIMER_SEC;
    startTime = performance.now();
    callback = onExpire;
    updateDisplay(TIMER_SEC);
    raf = requestAnimationFrame(loop);
  }

  function stop() {
    cancelAnimationFrame(raf);
    raf = 0;
  }

  function getElapsed() {
    return TIMER_SEC - remaining;
  }

  return { start, stop, getElapsed };
})();

/* ================================================================
   GAME — main namespace, exposed globally for HTML onclick
================================================================ */
const Game = (() => {

  /* ── Utility ───────────────────────────────────────────────── */
  function norm(str) {
    return str.toLowerCase()
      .normalize('NFD').replace(/[\u0300-\u036f]/g, '')
      .replace(/đ/gi, 'd')
      .replace(/[^a-z0-9\s]/g, '')
      .replace(/\s+/g, ' ').trim();
  }

  function shuffle(arr) {
    const a = [...arr];
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function esc(str) {
    return str.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }

  function bump(id) {
    const el = document.getElementById(id);
    if (!el) return;
    el.classList.remove('bump');
    void el.offsetWidth;  // force reflow to restart animation
    el.classList.add('bump');
  }

  /* ── Auto-save (partial or complete) ──────────────────────── */
  function autoSave(isComplete) {
    if (!S.gameStarted || !S.playerName) return;
    const answered = S.idx + (S.answered ? 1 : 0);
    Storage.addEntry({
      name: S.playerName,
      avatar: S.selectedAvatar ? S.selectedAvatar.emoji : '😊',
      score: S.score,
      correct: S.correctCount,
      total: answered,
      partial: !isComplete,
      date: new Date().toLocaleDateString('vi-VN')
    });
  }

  /* ── Name screen ───────────────────────────────────────────── */
  function gotoName() {
    renderAvatarGrid();
    renderSavedPlayers();
    Screens.show('screen-name');
    setTimeout(() => document.getElementById('player-name-input').focus(), 300);
  }

  function renderAvatarGrid() {
    const grid = document.getElementById('avatar-grid');
    if (!grid) return;
    grid.innerHTML = '';
    const frag = document.createDocumentFragment();
    AVATAR_LIST.forEach((av, i) => {
      const btn = document.createElement('button');
      btn.className = 'avatar-btn' + (i === 0 ? ' selected' : '');
      btn.textContent = av.emoji;
      btn.setAttribute('role', 'option');
      btn.setAttribute('aria-label', av.name);
      btn.onclick = () => selectAvatar(i);
      frag.appendChild(btn);
    });
    grid.appendChild(frag);
    S.selectedAvatar = AVATAR_LIST[0];
    updatePreview();
  }

  function selectAvatar(idx) {
    S.selectedAvatar = AVATAR_LIST[idx];
    document.querySelectorAll('.avatar-btn').forEach((b, i) =>
      b.classList.toggle('selected', i === idx)
    );
    updatePreview();
    Audio.resume();
  }

  function updatePreview() {
    const av = S.selectedAvatar || AVATAR_LIST[0];
    const emEl = document.getElementById('selected-avatar-emoji');
    const nmEl = document.getElementById('selected-avatar-name');
    if (emEl) {
      emEl.textContent = av.emoji;
      emEl.classList.remove('pop'); void emEl.offsetWidth; emEl.classList.add('pop');
    }
    if (nmEl) nmEl.textContent = av.name;
  }

  function renderSavedPlayers() {
    const players = Storage.getSavedPlayers();
    const wrap = document.getElementById('saved-players-wrap');
    const list = document.getElementById('saved-players-list');
    list.innerHTML = '';
    if (!players.length) { wrap.style.display = 'none'; return; }
    wrap.style.display = '';
    players.forEach(p => {
      const btn = document.createElement('button');
      btn.className = 'saved-chip';
      btn.innerHTML = `${p.avatar} ${esc(p.name)}`;
      btn.onclick = () => pickPlayer(p);
      list.appendChild(btn);
    });
  }

  function pickPlayer(p) {
    const inp = document.getElementById('player-name-input');
    inp.value = p.name;
    onNameInput(p.name);
    const avIdx = AVATAR_LIST.findIndex(a => a.emoji === p.avatar);
    if (avIdx >= 0) selectAvatar(avIdx);
    inp.focus();
  }

  function onNameInput(val) {
    document.getElementById('btn-start-game').disabled = val.trim().length < 1;
  }

  function onNameKey(e) {
    if (e.key === 'Enter') startGame();
    Audio.resume();
  }

  /* ── Game start ────────────────────────────────────────────── */
  function startGame() {
    const name = document.getElementById('player-name-input').value.trim();
    if (!name) return;

    resetState();
    S.playerName = name;
    S.selectedAvatar = S.selectedAvatar || AVATAR_LIST[0];
    S.questions = shuffle(PUZZLES);
    S.gameStarted = true;

    // Update player chip in header
    const av = S.selectedAvatar;
    const avEl = document.getElementById('hdr-avatar');
    const nmEl = document.getElementById('hdr-name');
    if (avEl) avEl.textContent = av.emoji;
    if (nmEl) nmEl.textContent = name;

    Screens.show('screen-game');
    loadQuestion();
  }

  /* ── Load question ─────────────────────────────────────────── */
  function loadQuestion() {
    Fireworks.stop();
    const q = S.questions[S.idx];
    S.answered = false;
    S.hintUsed = false;
    S.wrongCount = 0;

    // Header
    document.getElementById('hdr-level').textContent = `${S.idx + 1}/20`;
    updateScoreUI();
    updateStreak();

    // Progress bar
    const pct = (S.idx / 20 * 100).toFixed(1);
    document.getElementById('progress-fill').style.width = Math.max(+pct, 2) + '%';

    // Hints grid
    const grid = document.getElementById('hints-grid');
    grid.innerHTML = '';
    const frag = document.createDocumentFragment();
    q.hints.forEach((h, i) => {
      const card = document.createElement('div');
      card.className = 'hint-card';
      card.setAttribute('role', 'listitem');
      card.style.animationDelay = `${i * 80}ms`;
      card.innerHTML = `<span class="hint-emoji" aria-hidden="true">${h.emoji}</span>
                        <span class="hint-cap">${esc(h.cap)}</span>`;
      frag.appendChild(card);
    });
    grid.appendChild(frag);

    // Answer input
    const inp = document.getElementById('ans-inp');
    inp.value = '';
    inp.className = 'ans-inp';
    inp.disabled = false;

    // Reset UI elements
    setFeedback('', '');
    setHintBox('', false);
    document.getElementById('hint-count').textContent = S.hintsLeft;
    document.getElementById('btn-hint').disabled = S.hintsLeft === 0;

    // Focus (with small delay to allow animation)
    setTimeout(() => inp.focus(), 180);

    // Start timer
    Timer.start(onTimeout);
  }

  /* ── Answer handling ───────────────────────────────────────── */
  function onAnswerKey(e) {
    if (e.key === 'Enter') submit();
    Audio.resume();   // resume AudioContext on first keydown (browser policy)
  }

  function submit() {
    if (S.answered) return;
    const inp = document.getElementById('ans-inp');
    const val = inp.value.trim();
    if (!val) { shakeInput(); return; }

    Audio.resume();
    const q = S.questions[S.idx];
    const hit = norm(val) === norm(q.answer) ||
      (q.alts || []).some(a => norm(a) === norm(val));

    if (hit) {
      const elapsed = Timer.getElapsed();
      Timer.stop();
      S.answered = true;
      S.timings.push(elapsed);
      const pts = calcPoints(elapsed, S.wrongCount);
      S.score += pts;
      S.streak++;
      S.correctCount++;
      onCorrect(pts);
    } else {
      S.wrongCount++;
      onWrong();
    }
  }

  function onCorrect(pts) {
    Audio.correct();
    setTimeout(() => Audio.applause(), 350);
    Fireworks.launch();
    updateScoreUI(true);
    updateStreak();
    showResultScreen(true, pts);
  }

  function onWrong() {
    S.streak = 0;
    updateStreak();
    Audio.wrong();
    shakeInput();

    const overlay = document.getElementById('wrong-flash');
    overlay.classList.remove('active');
    void overlay.offsetWidth;
    overlay.classList.add('active');
    setTimeout(() => overlay.classList.remove('active'), 550);

    setFeedback('❌ Chưa đúng! Thử lại nhé...', 'err');
    setTimeout(() => setFeedback('', ''), 2200);
  }

  function onTimeout() {
    if (S.answered) return;
    S.answered = true;
    S.streak = 0;
    S.timings.push(TIMER_SEC);
    updateStreak();
    document.getElementById('ans-inp').disabled = true;
    showResultScreen(false, 0);
  }

  function skip() {
    if (S.answered) return;
    Timer.stop();
    S.answered = true;
    S.streak = 0;
    S.timings.push(TIMER_SEC);
    updateStreak();
    showResultScreen(false, 0);
  }

  function useHint() {
    if (S.hintsLeft <= 0 || S.hintUsed) return;
    S.hintsLeft--;
    S.hintUsed = true;
    document.getElementById('hint-count').textContent = S.hintsLeft;
    if (S.hintsLeft === 0) document.getElementById('btn-hint').disabled = true;

    const q = S.questions[S.idx];
    setHintBox('💡 ' + q.hintClue, true);
  }

  function shakeInput() {
    const inp = document.getElementById('ans-inp');
    inp.classList.remove('wrong');
    void inp.offsetWidth;
    inp.classList.add('wrong');
    setTimeout(() => inp.classList.remove('wrong'), 600);
  }

  function calcPoints(elapsed, wrongAttempts) {
    const timeBonus = Math.round(TIME_BONUS * Math.max(0, (TIMER_SEC - elapsed) / TIMER_SEC));
    const streakBonus = S.streak > 0 ? STREAK_MULT * Math.min(S.streak, 6) : 0;
    const wrongPenalty = wrongAttempts * 15;
    return Math.max(10, BASE_PTS + timeBonus + streakBonus - wrongPenalty);
  }

  /* ── Result screen ─────────────────────────────────────────── */
  function showResultScreen(correct, pts) {
    autoSave(false);   // save partial after every question
    const q = S.questions[S.idx];

    document.getElementById('result-emoji').textContent = correct ? '🎉' : '😢';

    const title = document.getElementById('result-title');
    title.textContent = correct ? 'Chính Xác!' : 'Hết Giờ!';
    title.className = correct ? 'result-title' : 'result-title bad';

    document.getElementById('result-ans').textContent = q.answer;
    document.getElementById('result-meaning').textContent = `"${q.meaning}"`;

    const ptsEl = document.getElementById('result-pts');
    ptsEl.textContent = correct ? `+${pts} điểm ⭐` : '+0 điểm';
    ptsEl.className = correct ? 'result-pts' : 'result-pts bad';

    Screens.show('screen-result');
  }

  function next() {
    S.idx++;
    if (S.idx >= 20) {
      showFinal();
    } else {
      Screens.show('screen-game');
      loadQuestion();
    }
  }

  /* ── Final screen ──────────────────────────────────────────── */
  function showFinal() {
    const avg = S.timings.length
      ? Math.round(S.timings.reduce((a, b) => a + b, 0) / S.timings.length)
      : 0;

    document.getElementById('st-score').textContent = S.score;
    document.getElementById('st-correct').textContent = `${S.correctCount}/20`;
    document.getElementById('st-avg').textContent = `${avg}s`;
    document.getElementById('final-player').textContent = `Người chơi: ${S.playerName}`;

    const pct = S.correctCount / 20;
    const rankMsg = pct === 1 ? '🏆 Xuất Sắc — Bậc Thầy Ca Dao!' :
      pct >= .8 ? '🥈 Giỏi Lắm — Vua Tục Ngữ!' :
        pct >= .6 ? '🥉 Khá Tốt — Rất Có Tiềm Năng!' :
          pct >= .4 ? '😊 Cố Gắng Thêm Nhé!' :
            '💪 Luyện Tập Thêm Nào!';
    document.getElementById('final-rank-msg').textContent = rankMsg;

    // Auto-save to leaderboard
    Storage.addEntry({
      name: S.playerName,
      score: S.score,
      correct: S.correctCount,
      date: new Date().toLocaleDateString('vi-VN')
    });

    Screens.show('screen-final');
    Fireworks.launch();
  }

  function restart() {
    Fireworks.stop();
    Timer.stop();
    Screens.show('screen-name');
    renderSavedNames();
    const inp = document.getElementById('player-name-input');
    inp.value = S.playerName;
    onNameInput(S.playerName);
  }

  /* ── Leaderboard ───────────────────────────────────────────── */
  function showLeaderboard() {
    renderLeaderboard();
    Screens.show('screen-leaderboard');
  }

  function renderLeaderboard() {
    const list = Storage.getAll();
    const body = document.getElementById('lb-body');
    body.innerHTML = '';

    if (!list.length) {
      body.innerHTML = '<div class="lb-empty">Chưa có điểm nào được lưu.<br>Hãy chơi và để lại dấu ấn! 🎮</div>';
      return;
    }

    const medals = ['🥇', '🥈', '🥉'];
    const frag = document.createDocumentFragment();
    list.forEach((e, i) => {
      const row = document.createElement('div');
      row.className = 'lb-row';
      row.innerHTML = `
        <span class="lb-rank">${medals[i] || (i + 1)}</span>
        <span class="lb-name">${esc(e.name)}</span>
        <span class="lb-score">${e.score}</span>
        <span class="lb-meta">${e.correct}/20 · ${e.date}</span>`;
      frag.appendChild(row);
    });
    body.appendChild(frag);
  }

  function clearLB() {
    if (confirm('Xóa toàn bộ dữ liệu bảng xếp hạng?')) {
      Storage.clear();
      renderLeaderboard();
    }
  }

  /* ── UI helpers ────────────────────────────────────────────── */
  function updateScoreUI(dopBump = false) {
    const el = document.getElementById('hdr-score');
    el.textContent = S.score;
    if (dopBump) bump('hdr-score');
  }

  function updateStreak() {
    const block = document.getElementById('streak-block');
    const el = document.getElementById('hdr-streak');
    if (S.streak >= 2) {
      const flames = '🔥'.repeat(Math.min(S.streak, 5));
      el.textContent = `${flames}×${S.streak}`;
      block.style.display = '';
    } else {
      block.style.display = 'none';
    }
  }

  function setFeedback(msg, cls) {
    const el = document.getElementById('feedback');
    el.textContent = msg;
    el.className = cls ? `feedback ${cls}` : 'feedback';
  }

  function setHintBox(msg, visible) {
    const el = document.getElementById('hint-box');
    el.textContent = msg;
    el.className = visible ? 'hint-box show' : 'hint-box';
  }

  /* ── Screens nav ───────────────────────────────────────────── */
  function showIntro() {
    Timer.stop();
    Fireworks.stop();
    Screens.show('screen-intro');
  }

  function confirmQuit() {
    if (confirm('Bạn có muốn thoát không? Tiến trình sẽ bị mất.')) {
      Timer.stop();
      Fireworks.stop();
      showIntro();
    }
  }

  /* ── Init ──────────────────────────────────────────────────── */
  function init() {
    Particles.init();
    Screens.show('screen-intro');

    // Re-init particles on resize
    let resizeTimer = 0;
    window.addEventListener('resize', () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(Particles.init, 300);
    }, { passive: true });
  }

  /* ── Public API ────────────────────────────────────────────── */
  return {
    init,
    gotoName,
    showIntro,
    showLeaderboard,
    onNameInput,
    onNameKey,
    startGame,
    onAnswerKey,
    submit,
    skip,
    useHint,
    next,
    restart,
    clearLB,
    confirmQuit,
  };
})();

/* ── Bootstrap ─────────────────────────────────────────────────── */
document.addEventListener('DOMContentLoaded', Game.init);
