// ================= Debug the Reasoning — app.js (unified subjects) =================

// ---------- Helpers ----------
function esc(s) {
  return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;');
}
function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}
function gcd(a, b) { return b === 0 ? a : gcd(b, a % b); }
function lcm(a, b) { return (a * b) / gcd(a, b); }
function fmtNum(n) { return parseFloat(Number(n).toFixed(2)).toString(); }
function fracStr(n, d) { const g = gcd(n, d); return `${n / g}/${d / g}`; }

// ---------- Web Audio (no external files) ----------
let soundOn = true;
let audioCtx = null;
function playTone(type) {
  if (!soundOn) return;
  try {
    if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    const now = audioCtx.currentTime;
    if (type === 'good') {
      osc.type = 'sine';
      osc.frequency.setValueAtTime(523.25, now);
      osc.frequency.exponentialRampToValueAtTime(783.99, now + 0.14);
      gain.gain.setValueAtTime(0.12, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.22);
      osc.start(now); osc.stop(now + 0.22);
    } else {
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(220, now);
      osc.frequency.exponentialRampToValueAtTime(160, now + 0.15);
      gain.gain.setValueAtTime(0.1, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.18);
      osc.start(now); osc.stop(now + 0.18);
    }
  } catch (e) {}
}
function toggleSound() {
  soundOn = !soundOn;
  document.getElementById('sound-btn').textContent = soundOn ? '🔊' : '🔇';
}

// ---------- Subject lessons (one per subject) ----------
const BUILTIN_LEVELS = [
  {
    id: 0, cat: 'Fractions', type: 'predict',
    short: "1. Fractions",
    topic: "Math • Fractions (Predict → Test → Revise)",
    misconception: "Adding denominators directly across different-sized pieces",
    explainQuestion: "Now explain to the student why adding the denominators fails:",
    sampleExplanation: "Thirds and fourths are different-sized pieces, so you need a common denominator like 12ths. Adding denominators gives 2/7, which is even smaller than 1/3 alone.",
    rubric: [
      { name: "Piece Size", words: ["size", "different", "equal", "same", "piece", "unit"], socratic: "Think about the size of a third versus a fourth. Are they equal pieces?" },
      { name: "Mechanism", words: ["common", "denominator", "12", "twelfth", "convert", "match"], socratic: "What do you need to do to the denominators before you can add?" },
      { name: "Reality Check", words: ["small", "less", "shrink", "2/7", "7/12", "wrong", "larger", "more"], socratic: "Compare 2/7 to 1/3 alone. Why is 2/7 an impossible sum?" }
    ]
  },
  {
    id: 1, cat: 'Algebra',
    short: "2. Algebra",
    topic: "Algebra • Distribution",
    misconception: "Multiplying only the first term inside parentheses",
    prompt: 'A student tried to simplify <span class="font-mono text-white font-semibold">2(x + 5)</span>. <span class="text-emerald-400">Click the first step where their reasoning breaks.</span>',
    steps: [
      { label: "Step 1", text: "Expression: 2(x + 5)", hint: "Step 1 is the original expression. Check the expansion step." },
      { label: "Step 2", text: "Multiply 2 by x, keep the + 5: 2x + 5", correct: true },
      { label: "Step 3", text: "Plug in x = 3 → 2(3) + 5 = 11", hint: "The arithmetic in Step 3 is right, but it uses the broken formula from Step 2." }
    ],
    sandboxType: "algebra",
    explainQuestion: "Explain why 2(x + 5) must equal 2x + 10 instead of 2x + 5:",
    sampleExplanation: "The 2 multiplies the entire group inside the parentheses, so you must distribute 2 to both x and 5 to get 2x + 10.",
    rubric: [
      { name: "Grouping", words: ["group", "parenthes", "inside", "entire", "whole", "both", "every"], socratic: "What does the 2 outside the parentheses apply to?" },
      { name: "Mechanism", words: ["distribute", "multipl", "twice", "two", "times"], socratic: "What operation must happen to the 5 as well as the x?" },
      { name: "Result", words: ["10", "5", "missing", "short", "2x"], socratic: "What do you get when you double the 5?" }
    ],
    transferPrompt: 'Another student simplifies <span class="font-mono text-white">3(y + 4) = 3y + 4</span>. What is the exact flaw?',
    transferOptions: [
      { text: "A. They added 3 and y instead of multiplying.", correct: false },
      { text: "B. They forgot to distribute the 3 to the 4, so it should be 3y + 12.", correct: true },
      { text: "C. You cannot multiply a number by a variable.", correct: false }
    ]
  },
  {
    id: 2, cat: 'Coding',
    short: "3. Coding",
    topic: "Coding • Off-by-One Loop",
    misconception: "Starting an array loop at index 1 instead of index 0",
    prompt: 'A student wrote code to sum <span class="font-mono text-white font-semibold">nums = [10, 20, 30]</span>. <span class="text-emerald-400">Click the line where the bug occurs.</span>',
    steps: [
      { label: "Line 1", text: "let sum = 0;", hint: "Initializing sum to 0 is completely fine." },
      { label: "Line 2", text: "for (let i = 1; i < nums.length; i++)", correct: true },
      { label: "Line 3", text: "  sum += nums[i]; // returns 50 instead of 60", hint: "Line 3 adds whatever index i points to. Look at where i starts." }
    ],
    sandboxType: "coding",
    explainQuestion: "Explain why this loop returned 50 instead of 60:",
    sampleExplanation: "Arrays are zero-indexed, so starting the loop at i = 1 skips the first element (10) at index 0.",
    rubric: [
      { name: "Zero-Indexing", words: ["0", "zero", "index"], socratic: "What index number does the first element of an array live at?" },
      { name: "Mechanism", words: ["start", "i = 1", "loop", "begin", "init"], socratic: "Look at where the loop variable i begins." },
      { name: "Impact", words: ["skip", "miss", "first", "10", "50", "60"], socratic: "Which exact value in [10, 20, 30] never gets added to sum?" }
    ],
    transferPrompt: 'A student loops over <span class="font-mono text-white">scores = [100, 80, 90]</span> using <span class="font-mono text-white">for (let i = 1; i < scores.length; i++)</span>. What happens?',
    transferOptions: [
      { text: "A. The loop crashes immediately.", correct: false },
      { text: "B. It skips 100 at index 0 and only processes 80 and 90.", correct: true },
      { text: "C. It skips 90 at the end of the array.", correct: false }
    ]
  },
  {
    id: 3, cat: 'Percentages',
    short: "4. Percentages",
    topic: "Everyday Math • Percentages",
    misconception: "Assuming +50% and -50% cancel out on different base values",
    prompt: 'A $100 jacket rises by 50%, then goes on sale for 50% off. <span class="text-emerald-400">Click the step where the student\'s logic breaks.</span>',
    steps: [
      { label: "Step 1", text: "Start at $100. Increase by 50% → $100 + $50 = $150.", hint: "Step 1 is accurate: 50% of $100 is $50." },
      { label: "Step 2", text: "Then subtract 50%: +50% and -50% cancel out, so back to $100.", correct: true },
      { label: "Step 3", text: "Conclusion: The final price is $100.", hint: "The conclusion is wrong because of the flawed assumption in Step 2." }
    ],
    sandboxType: "percentages",
    explainQuestion: "Explain why +50% followed by -50% does not return to $100:",
    sampleExplanation: "The 50% discount is calculated on the larger new base of $150 instead of $100, so it subtracts $75 instead of $50.",
    rubric: [
      { name: "Changing Base", words: ["base", "150", "new", "different", "larger", "bigger"], socratic: "What dollar amount is the second 50% being taken from?" },
      { name: "Mechanism", words: ["discount", "subtract", "drop", "take", "calculat", "percent"], socratic: "How does taking 50% of $150 compare to adding 50% of $100?" },
      { name: "Outcome", words: ["75", "more", "less", "lower", "shrink", "cancel"], socratic: "Why is the final price lower than $100?" }
    ],
    transferPrompt: 'A $100 stock drops 20% to $80, then rises 20% the next day. What is its real final price and why?',
    transferOptions: [
      { text: "A. $100, because -20% and +20% always cancel out.", correct: false },
      { text: "B. $96, because the 20% gain is calculated on the smaller base of $80 (+$16).", correct: true },
      { text: "C. $104, because percentage gains are larger than losses.", correct: false }
    ]
  },
  {
    id: 4, cat: 'Everyday Logic',
    short: "5. Everyday Logic",
    topic: "Everyday Logic • Average Speed",
    misconception: "Averaging two speeds instead of using total distance ÷ total time",
    prompt: 'A car drives 120 km at 60 km/h, then returns 120 km at 40 km/h. <span class="text-emerald-400">Click the first step where the reasoning breaks.</span>',
    steps: [
      { label: "Step 1", text: "Out: 60 km/h. Back: 40 km/h", hint: "Step 1 just states the facts. Look at how the student combines them." },
      { label: "Step 2", text: "Average speed = (60 + 40) / 2 = 50 km/h", correct: true },
      { label: "Step 3", text: "Answer: 50 km/h", hint: "That answer is wrong, but the mistake started one step earlier." }
    ],
    sandboxType: "speed",
    explainQuestion: "Explain why the average speed is not simply 50 km/h:",
    sampleExplanation: "Average speed is total distance divided by total time. The slower return leg takes more time, so it counts for more and the true average is 48 km/h.",
    rubric: [
      { name: "Total Time", words: ["time", "hour", "longer", "takes"], socratic: "How long does each leg take? Which leg takes longer?" },
      { name: "Definition", words: ["total distance", "divided", "distance", "÷"], socratic: "What is average speed: what divided by what?" },
      { name: "Result", words: ["48", "less", "lower", "smaller", "slower"], socratic: "Is the true average closer to the faster or the slower speed?" }
    ],
    transferPrompt: 'A cyclist rides 30 km uphill at 10 km/h and returns 30 km downhill at 30 km/h. What is the average speed?',
    transferOptions: [
      { text: "A. 20 km/h, because (10 + 30) / 2 = 20.", correct: false },
      { text: "B. 15 km/h, because total distance 60 km ÷ total time 4 h = 15 km/h.", correct: true },
      { text: "C. 30 km/h, because the downhill leg is faster.", correct: false }
    ]
  }
];

let LEVELS = [...BUILTIN_LEVELS];
let currentLevel = 0;
const mastered = new Set();
let xp = 0, streak = 0, bestStreak = 0;
const stats = { diagRight: 0, diagTotal: 0, expRight: 0, expTotal: 0, transRight: 0, transTotal: 0 };
let practiceActive = false;
let pq = null;

// ---------- Navigation & badges ----------
function switchView(view) {
  ['play', 'create', 'analytics'].forEach(v => {
    document.getElementById(`view-${v}`).classList.toggle('hidden', v !== view);
    document.getElementById(`nav-${v}`).className = v === view
      ? 'py-2.5 px-3 rounded-xl text-sm font-semibold border transition bg-emerald-500/20 border-emerald-400 text-emerald-300'
      : 'py-2.5 px-3 rounded-xl text-sm font-semibold border transition bg-slate-900 border-slate-800 text-slate-400 hover:text-slate-200';
  });
  if (view === 'analytics') updateAnalytics();
}
function addXP(n) { xp += n; streak += 1; if (streak > bestStreak) bestStreak = streak; updateHeaderBadges(); }
function resetStreak() { streak = 0; updateHeaderBadges(); }
function updateHeaderBadges() {
  document.getElementById('xp-badge').textContent = `${xp} XP`;
  document.getElementById('streak-badge').textContent = `🔥 ${streak} Streak`;
}

// ---------- Sandboxes ----------
let codeStepIdx = -1;
let codeStartIndex = 1;

function renderSandbox(type) {
  const box = document.getElementById('s2-sandbox');
  if (type === 'algebra') {
    box.innerHTML = `
      <div class="flex items-center justify-between mb-2">
        <span class="text-xs uppercase tracking-wider text-amber-400 font-semibold">Interactive Sandbox: Test Any Value of x</span>
        <span id="alg-x-val" class="font-mono text-xs text-sky-400 font-bold">x = 3</span>
      </div>
      <input type="range" min="1" max="10" value="3" oninput="updateAlgebra(this.value)" class="w-full accent-emerald-400 mb-3" />
      <div id="alg-display" class="grid grid-cols-3 gap-2 text-center font-mono text-xs"></div>`;
    updateAlgebra(3);
  } else if (type === 'coding') {
    codeStepIdx = -1;
    codeStartIndex = 1;
    box.innerHTML = `
      <div class="flex flex-wrap items-center justify-between gap-2 mb-3">
        <span class="text-xs uppercase tracking-wider text-amber-400 font-semibold">Interactive Sandbox: Live Loop Debugger</span>
        <div class="flex gap-1.5 text-xs">
          <button onclick="toggleCodeStart()" id="code-start-btn" class="px-2.5 py-1 rounded-lg bg-rose-500/20 border border-rose-400 text-rose-300">Buggy: i = 1</button>
          <button onclick="stepCode()" class="px-2.5 py-1 rounded-lg bg-emerald-500 text-slate-950 font-semibold">Step Next ▶</button>
        </div>
      </div>
      <div id="code-display" class="grid grid-cols-3 gap-2 text-center font-mono text-xs mb-2"></div>
      <div id="code-sum" class="text-xs font-mono text-slate-300"></div>`;
    renderCodeState();
  } else if (type === 'percentages') {
    box.innerHTML = `
      <div class="flex items-center justify-between mb-2">
        <span class="text-xs uppercase tracking-wider text-amber-400 font-semibold">Interactive Sandbox: % Up Then % Down</span>
        <span id="pct-val" class="font-mono text-xs text-sky-400 font-bold">±50%</span>
      </div>
      <input type="range" min="10" max="90" step="10" value="50" oninput="updatePct(this.value)" class="w-full accent-emerald-400 mb-3" />
      <div id="pct-display" class="space-y-2 text-xs"></div>`;
    updatePct(50);
  } else if (type === 'speed') {
    box.innerHTML = `
      <div class="flex items-center justify-between mb-2">
        <span class="text-xs uppercase tracking-wider text-amber-400 font-semibold">Interactive Sandbox: Change the Return Speed</span>
        <span id="spd-val" class="font-mono text-xs text-sky-400 font-bold">Back: 40 km/h</span>
      </div>
      <input type="range" min="10" max="120" step="5" value="40" oninput="updateSpeed(this.value)" class="w-full accent-emerald-400 mb-3" />
      <div id="spd-display" class="grid grid-cols-3 gap-2 text-center font-mono text-xs"></div>`;
    updateSpeed(40);
  } else {
    box.innerHTML = `<p class="text-xs text-emerald-300 font-semibold">Custom Puzzle Mode • Explain the broken step clearly to finish the level.</p>`;
  }
}

function updateAlgebra(x) {
  x = Number(x);
  document.getElementById('alg-x-val').textContent = `x = ${x}`;
  const real = 2 * (x + 5), buggy = 2 * x + 5;
  document.getElementById('alg-display').innerHTML = `
    <div class="bg-emerald-500/15 border border-emerald-500/40 rounded-lg p-2.5"><div class="text-slate-400">2(x + 5)</div><div class="text-lg font-bold text-emerald-300">${real}</div></div>
    <div class="bg-rose-500/15 border border-rose-500/40 rounded-lg p-2.5"><div class="text-slate-400">Student: 2x + 5</div><div class="text-lg font-bold text-rose-300">${buggy}</div></div>
    <div class="bg-slate-800 border border-slate-700 rounded-lg p-2.5"><div class="text-slate-400">Missing Amount</div><div class="text-lg font-bold text-amber-300">-${real - buggy}</div></div>`;
}
function toggleCodeStart() {
  codeStartIndex = codeStartIndex === 1 ? 0 : 1;
  codeStepIdx = -1;
  const btn = document.getElementById('code-start-btn');
  btn.textContent = codeStartIndex === 1 ? 'Buggy: i = 1' : 'Fixed: i = 0';
  btn.className = codeStartIndex === 1
    ? 'px-2.5 py-1 rounded-lg bg-rose-500/20 border border-rose-400 text-rose-300'
    : 'px-2.5 py-1 rounded-lg bg-emerald-500/20 border border-emerald-400 text-emerald-300';
  renderCodeState();
}
function stepCode() {
  if (codeStepIdx === -1) codeStepIdx = codeStartIndex;
  else if (codeStepIdx < 2) codeStepIdx++;
  else codeStepIdx = -1;
  renderCodeState();
}
function renderCodeState() {
  const arr = [10, 20, 30];
  let sum = 0;
  document.getElementById('code-display').innerHTML = arr.map((v, i) => {
    const visited = codeStepIdx >= i && i >= codeStartIndex;
    const skipped = i < codeStartIndex;
    if (visited) sum += v;
    const cls = visited ? 'bg-emerald-500/20 border-emerald-400 text-emerald-300' : skipped ? 'bg-rose-500/15 border-rose-500/40 text-rose-300' : 'bg-slate-800 border-slate-700 text-slate-400';
    return `<div class="rounded-lg p-2 border ${cls}"><div class="text-[10px]">index ${i}</div><div class="text-base font-bold text-white">${v}</div><div class="text-[10px]">${visited ? 'added' : skipped ? 'SKIPPED' : 'waiting'}</div></div>`;
  }).join('');
  document.getElementById('code-sum').textContent = `Current sum = ${sum} (Expected full sum: 60)`;
}
function updatePct(p) {
  p = Number(p);
  document.getElementById('pct-val').textContent = `±${p}%`;
  const afterUp = 100 * (1 + p / 100);
  const afterDown = afterUp * (1 - p / 100);
  document.getElementById('pct-display').innerHTML = `
    <div class="flex justify-between"><span>Start: $100</span><span class="text-sky-400">After +${p}%: $${afterUp.toFixed(0)}</span><span class="text-rose-400 font-bold">After -${p}%: $${afterDown.toFixed(0)}</span></div>
    <div class="w-full bg-slate-800 h-3.5 rounded overflow-hidden"><div class="bg-rose-500 h-3.5 transition-all" style="width:${afterDown}%"></div></div>
    <p class="text-slate-400">You always lose $${(100 - afterDown).toFixed(0)} because the -${p}% applies to the larger $${afterUp.toFixed(0)} base.</p>`;
}
function updateSpeed(v) {
  v = Number(v);
  document.getElementById('spd-val').textContent = `Back: ${v} km/h`;
  const total = 2 + 120 / v;
  const trueAvg = 240 / total;
  const naive = (60 + v) / 2;
  document.getElementById('spd-display').innerHTML = `
    <div class="bg-rose-500/15 border border-rose-500/40 rounded-lg p-2.5"><div class="text-slate-400">Student: (60 + ${v}) / 2</div><div class="text-lg font-bold text-rose-300">${naive.toFixed(1)}</div></div>
    <div class="bg-emerald-500/15 border border-emerald-500/40 rounded-lg p-2.5"><div class="text-slate-400">240 km ÷ ${total.toFixed(1)} h</div><div class="text-lg font-bold text-emerald-300">${trueAvg.toFixed(1)}</div></div>
    <div class="bg-slate-800 border border-slate-700 rounded-lg p-2.5"><div class="text-slate-400">Student is off by</div><div class="text-lg font-bold text-amber-300">${(naive - trueAvg).toFixed(1)}</div></div>`;
}

// ---------- Fractions lesson: Predict → Test → Revise ----------
let pf = {};
function pfReset() {
  pf = { phase: 0, prediction: null, revised: null, c3: new Set(), c4: new Set(), tested: false, firstTry: null, attempts: 0 };
}
function ensurePredictContainer() {
  if (!document.getElementById('predict-flow')) {
    const d = document.createElement('div');
    d.id = 'predict-flow';
    d.className = 'hidden';
    document.getElementById('view-play').appendChild(d);
  }
}
const PF_LABELS = ['Predict', 'Test', 'Revise', 'Explain', 'Fresh Problem', 'Summary'];
const verdictText = v => v === 'ok' ? 'Believable' : 'Not believable';

function pfFeedback(msg, cls) {
  const el = document.getElementById('pf-fb');
  if (el) { el.className = `text-sm mt-3 min-h-[22px] ${cls}`; el.textContent = msg; }
}
function pfSetStage() {
  document.getElementById('progress-bar').style.width = `${Math.round(((pf.phase + 1) / PF_LABELS.length) * 100)}%`;
  document.getElementById('stage-label').textContent = `Lesson • Step ${pf.phase + 1} of ${PF_LABELS.length} • ${PF_LABELS[pf.phase]}`;
}
function renderCells(key, colorClass) {
  const set = pf[key];
  return `<div class="grid grid-cols-12 gap-1">${Array.from({ length: 12 }, (_, i) => `
    <button onclick="pfToggle('${key}', ${i})" class="h-9 rounded-md border transition ${set.has(i) ? colorClass + ' border-white/40' : 'bg-slate-800 border-slate-700 hover:bg-slate-700'}"></button>`).join('')}</div>`;
}

function renderPredict() {
  const el = document.getElementById('predict-flow');
  pfSetStage();
  const intro = `<div class="bg-slate-950/80 border border-slate-800 rounded-xl p-4 mb-5 text-sm text-slate-300">
      A student solved <span class="font-mono text-white font-semibold">1/3 + 1/4</span> by adding tops and bottoms:
      <span class="font-mono text-white font-semibold">(1+1)/(3+4) = 2/7</span>.</div>`;
  let body = '';

  if (pf.phase === 0) {
    body = `${intro}
      <p class="text-sm text-slate-200 font-medium mb-3">Before testing anything, commit to a prediction: is 2/7 a believable answer?</p>
      <div class="grid grid-cols-2 gap-3">
        <button onclick="pfPredict('ok')" class="p-4 rounded-xl bg-slate-800/70 hover:bg-slate-800 border border-slate-700 text-sm">✅ Believable</button>
        <button onclick="pfPredict('bad')" class="p-4 rounded-xl bg-slate-800/70 hover:bg-slate-800 border border-slate-700 text-sm">❌ Not believable</button>
      </div>`;
  } else if (pf.phase === 1) {
    body = `${intro}
      <p class="text-xs uppercase tracking-wider text-amber-400 font-semibold mb-2">Test it: shade the bar in twelfths</p>
      <p class="text-sm text-slate-300 mb-1">Click pieces to shade <span class="text-sky-300 font-semibold">1/3</span> of a bar split into 12 equal pieces:</p>
      ${renderCells('c3', 'bg-sky-400')}
      <p class="text-sm text-slate-300 mt-4 mb-1">Now shade <span class="text-indigo-300 font-semibold">1/4</span> of another 12-piece bar:</p>
      ${renderCells('c4', 'bg-indigo-400')}
      <button onclick="pfCheckShade()" class="mt-4 px-5 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-semibold text-sm transition">Check my shading</button>
      <div id="pf-evidence" class="${pf.tested ? '' : 'hidden'} mt-4 p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-sm text-slate-200">
        <p class="font-semibold text-emerald-300 mb-1">Evidence</p>
        <p>1/3 = 4 twelfths and 1/4 = 3 twelfths, so the true sum is 7 twelfths (7/12 ≈ 0.58).</p>
        <p class="mt-1">The student's 2/7 ≈ 0.29, which is smaller than 1/3 ≈ 0.33 on its own. Adding a positive amount can't make a number smaller.</p>
        <button onclick="pfGo(2)" class="mt-3 px-4 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-600 text-xs font-semibold">Continue →</button>
      </div>
      <p id="pf-fb" class="text-sm mt-3 min-h-[22px]"></p>`;
  } else if (pf.phase === 2) {
    body = `<div class="bg-slate-950/80 border border-slate-800 rounded-xl p-4 mb-5 text-sm text-slate-300">
        Your first prediction: <span class="text-white font-semibold">${verdictText(pf.prediction)}</span>.</div>
      <p class="text-sm text-slate-200 font-medium mb-3">Having seen the evidence, what is your final verdict on 2/7?</p>
      <div class="grid grid-cols-2 gap-3">
        <button onclick="pfRevise('ok')" class="p-4 rounded-xl bg-slate-800/70 hover:bg-slate-800 border border-slate-700 text-sm">✅ Believable</button>
        <button onclick="pfRevise('bad')" class="p-4 rounded-xl bg-slate-800/70 hover:bg-slate-800 border border-slate-700 text-sm">❌ Not believable</button>
      </div>
      <p id="pf-fb" class="text-sm mt-3 min-h-[22px]"></p>`;
  } else if (pf.phase === 3) {
    body = `<p class="text-sm text-slate-200 font-medium mb-2">${esc(BUILTIN_LEVELS[0].explainQuestion)}</p>
      <div id="pf-pills" class="flex flex-wrap gap-2 mb-2.5 text-xs"></div>
      <textarea id="pf-input" rows="3" oninput="pfLive()" placeholder="Explain the flaw in your own words..."
        class="w-full rounded-xl bg-slate-950 border border-slate-700 p-3 text-slate-100 text-sm focus:outline-none focus:border-emerald-400 mb-3"></textarea>
      <div class="flex flex-wrap gap-2 items-center justify-between">
        <button onclick="pfFill()" class="text-xs text-slate-400 hover:text-slate-200 underline">Judge Demo: Fill sample explanation</button>
        <button onclick="pfExplain()" class="px-5 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-semibold text-sm transition">Submit to Rubric Coach</button>
      </div>
      <p id="pf-fb" class="text-sm mt-3 min-h-[22px]"></p>`;
  } else if (pf.phase === 4) {
    body = `<div class="bg-emerald-500/10 border border-emerald-500/30 rounded-xl p-4 mb-5">
        <p class="text-xs uppercase tracking-wider text-emerald-300 font-semibold">Fresh Problem (no worked example)</p>
        <p class="text-slate-200 text-sm mt-1.5">Solve <span class="font-mono text-white font-semibold">1/2 + 1/5</span>. Type your answer as a fraction.</p>
      </div>
      <div class="flex items-center gap-3 mb-3">
        <input id="pf-num" type="number" placeholder="top" class="w-24 rounded-xl bg-slate-950 border border-slate-700 p-2.5 text-center text-slate-100" />
        <span class="text-2xl text-slate-500">/</span>
        <input id="pf-den" type="number" placeholder="bottom" class="w-24 rounded-xl bg-slate-950 border border-slate-700 p-2.5 text-center text-slate-100" />
        <button onclick="pfSolve()" class="px-5 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-semibold text-sm transition">Submit</button>
      </div>
      <p id="pf-fb" class="text-sm mt-3 min-h-[22px]"></p>`;
  } else {
    const changed = pf.revised !== pf.prediction;
    body = `<div class="text-center mb-4">
        <div class="text-3xl mb-1">📋</div>
        <h2 class="text-xl font-bold text-white">Lesson Summary</h2>
      </div>
      <div class="space-y-2 text-sm mb-5">
        <div class="p-3 rounded-xl bg-slate-950 border border-slate-800 flex justify-between"><span class="text-slate-400">First prediction</span><span class="text-white font-semibold">${verdictText(pf.prediction)}</span></div>
        <div class="p-3 rounded-xl bg-slate-950 border border-slate-800 flex justify-between"><span class="text-slate-400">Revised verdict after evidence</span><span class="text-white font-semibold">${verdictText(pf.revised)} ${changed ? '(changed)' : '(unchanged)'}</span></div>
        <div class="p-3 rounded-xl bg-slate-950 border border-slate-800 flex justify-between"><span class="text-slate-400">Fresh problem 1/2 + 1/5</span><span class="text-white font-semibold">${pf.firstTry ? 'Correct on first try' : 'Solved after ' + pf.attempts + ' attempts'}</span></div>
      </div>
      <div class="text-center">
        <button onclick="startPractice('Fractions')" class="px-5 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-semibold text-sm transition">Continue to Practice (${bankFor('Fractions').length} questions) →</button>
      </div>`;
  }
  el.innerHTML = body;
  if (pf.phase === 3) pfLive();
}

function pfGo(p) { pf.phase = p; renderPredict(); }
function pfPredict(v) {
  pf.prediction = v;
  stats.diagTotal++;
  if (v === 'bad') stats.diagRight++;
  addXP(10);
  playTone('good');
  pfGo(1);
}
function pfToggle(key, i) {
  if (pf[key].has(i)) pf[key].delete(i); else pf[key].add(i);
  pf.tested = false;
  renderPredict();
}
function pfCheckShade() {
  if (pf.c3.size === 4 && pf.c4.size === 3) {
    pf.tested = true;
    addXP(25);
    playTone('good');
    renderPredict();
  } else {
    resetStreak();
    playTone('bad');
    pf.tested = false;
    let msg = 'Not yet. ';
    if (pf.c3.size !== 4) msg += 'How many twelfths make one third? (12 ÷ 3). ';
    if (pf.c4.size !== 3) msg += 'How many twelfths make one fourth? (12 ÷ 4).';
    renderPredict();
    pfFeedback(msg, 'text-amber-400');
  }
}
function pfRevise(v) {
  pf.revised = v;
  if (v === 'bad') {
    playTone('good');
    addXP(15);
    pfGo(3);
  } else {
    resetStreak();
    playTone('bad');
    pfFeedback('Look again: 2/7 is smaller than 1/3 alone, yet we added another positive amount. Can a sum be smaller than one of its parts?', 'text-amber-400');
  }
}
function pfLive() {
  const text = (document.getElementById('pf-input') || { value: '' }).value.toLowerCase();
  document.getElementById('pf-pills').innerHTML = BUILTIN_LEVELS[0].rubric.map(r => {
    const hit = r.words.some(w => text.includes(w));
    return `<span class="px-2.5 py-1 rounded-full border ${hit ? 'bg-emerald-500/20 border-emerald-400 text-emerald-300' : 'bg-slate-800 border-slate-700 text-slate-400'}">${hit ? '✓' : '○'} ${r.name}</span>`;
  }).join('');
}
function pfFill() {
  document.getElementById('pf-input').value = BUILTIN_LEVELS[0].sampleExplanation;
  pfLive();
}
function pfExplain() {
  const text = document.getElementById('pf-input').value.toLowerCase();
  stats.expTotal++;
  const missing = BUILTIN_LEVELS[0].rubric.filter(r => !r.words.some(w => text.includes(w)));
  if (text.trim().length < 15) {
    playTone('bad');
    pfFeedback('Rubric Coach: Write at least one full sentence explaining the flaw.', 'text-amber-400');
  } else if (missing.length <= 1) {
    stats.expRight++;
    addXP(40);
    playTone('good');
    pfFeedback('Rubric Coach: Your explanation covers the key ideas. +40 XP. Now try a fresh problem.', 'text-emerald-400');
    setTimeout(() => pfGo(4), 800);
  } else {
    resetStreak();
    playTone('bad');
    pfFeedback(`Rubric Coach: ${missing[0].socratic}`, 'text-amber-400');
  }
}
function pfSolve() {
  const n = parseInt(document.getElementById('pf-num').value, 10);
  const d = parseInt(document.getElementById('pf-den').value, 10);
  if (isNaN(n) || isNaN(d) || d <= 0) {
    pfFeedback('Enter a whole number for the top and a positive whole number for the bottom.', 'text-amber-400');
    return;
  }
  pf.attempts++;
  if (pf.attempts === 1) stats.transTotal++;
  if (n * 10 === 7 * d) {
    if (pf.attempts === 1) { pf.firstTry = true; stats.transRight++; }
    else pf.firstTry = false;
    addXP(50);
    playTone('good');
    mastered.add(0);
    renderTabs();
    pfFeedback('Correct! 1/2 + 1/5 = 5/10 + 2/10 = 7/10.', 'text-emerald-400');
    setTimeout(() => pfGo(5), 900);
  } else {
    pf.firstTry = false;
    resetStreak();
    playTone('bad');
    pfFeedback(pf.attempts === 1
      ? 'Not quite. Hint: what denominator do 2 and 5 both divide into? Convert both fractions to that size first.'
      : 'Still off. Try tenths: 1/2 = ?/10 and 1/5 = ?/10, then add the tops.', 'text-rose-400');
  }
}

// ---------- Tabs, subject bar, lesson flow ----------
function renderTabs() {
  document.getElementById('level-tabs').innerHTML = LEVELS.map((lvl, idx) => {
    const isDone = mastered.has(idx);
    const isActive = idx === currentLevel;
    return `<button onclick="loadLevel(${idx})" class="px-2.5 py-2 rounded-xl text-xs font-medium border transition truncate ${
      isActive ? 'bg-emerald-500/20 border-emerald-400 text-emerald-300'
      : isDone ? 'bg-slate-800/80 border-emerald-500/40 text-emerald-400'
      : 'bg-slate-800/40 border-slate-700 text-slate-400 hover:text-slate-200'
    }">${isDone ? '✓ ' : ''}${lvl.short}</button>`;
  }).join('');
  renderSubjectBar();
}

function renderSubjectBar() {
  let bar = document.getElementById('subject-bar');
  if (!bar) {
    bar = document.createElement('div');
    bar.id = 'subject-bar';
    document.getElementById('level-tabs').insertAdjacentElement('afterend', bar);
  }
  const lvl = LEVELS[currentLevel];
  if (!lvl || !lvl.cat) { bar.className = ''; bar.innerHTML = ''; return; }
  const n = bankFor(lvl.cat).length;
  const on = 'bg-indigo-500/25 border-indigo-400 text-indigo-100';
  const off = 'bg-slate-900 border-slate-700 text-slate-400 hover:text-slate-200';
  bar.className = 'flex gap-2 mb-5 text-xs';
  bar.innerHTML = `
    <button onclick="loadLevel(${currentLevel})" class="flex-1 py-2 rounded-xl border font-semibold transition ${practiceActive ? off : on}">📘 Lesson</button>
    <button onclick="openPractice('${lvl.cat}')" class="flex-1 py-2 rounded-xl border font-semibold transition ${practiceActive ? on : off}">🎯 Practice (${n} questions)</button>`;
}

function ensurePracticeContainer() {
  if (!document.getElementById('practice-flow')) {
    const d = document.createElement('div');
    d.id = 'practice-flow';
    d.className = 'hidden';
    document.getElementById('view-play').appendChild(d);
  }
}

function loadLevel(idx) {
  currentLevel = idx;
  practiceActive = false;
  const lvl = LEVELS[idx];
  ensurePredictContainer();
  ensurePracticeContainer();
  document.getElementById('practice-flow').classList.add('hidden');
  ['stage-1', 'stage-2', 'stage-3', 'stage-done'].forEach(id => document.getElementById(id).classList.add('hidden'));
  document.getElementById('level-topic').innerHTML = lvl.topic;

  const pfEl = document.getElementById('predict-flow');
  if (lvl.type === 'predict') {
    pfReset();
    pfEl.classList.remove('hidden');
    renderPredict();
    renderTabs();
    return;
  }
  pfEl.classList.add('hidden');

  document.getElementById('stage-1').classList.remove('hidden');
  document.getElementById('progress-bar').style.width = '33%';
  document.getElementById('stage-label').textContent = 'Lesson • Stage 1 of 3 • Spot the Flaw';
  document.getElementById('s1-prompt').innerHTML = lvl.prompt;
  document.getElementById('s1-feedback').textContent = '';
  document.getElementById('s1-steps').innerHTML = lvl.steps.map((s, i) => `
    <button onclick="checkStep(${i})" class="w-full text-left p-3.5 rounded-xl bg-slate-800/70 hover:bg-slate-800 border border-slate-700 transition">
      <span class="text-xs text-slate-400 block">${s.label}</span>
      <span class="font-mono text-sm md:text-base text-white">${s.text}</span>
    </button>`).join('');

  renderSandbox(lvl.sandboxType);
  document.getElementById('s2-question').innerHTML = lvl.explainQuestion;
  document.getElementById('s2-input').value = '';
  document.getElementById('s2-feedback').textContent = '';
  liveRubricCheck();

  if (!lvl.noTransfer) {
    document.getElementById('s3-prompt').innerHTML = lvl.transferPrompt;
    document.getElementById('s3-feedback').textContent = '';
    document.getElementById('s3-options').innerHTML = shuffle(lvl.transferOptions).map(opt => `
      <button onclick="checkTransfer(${opt.correct})" class="w-full text-left p-3.5 rounded-xl bg-slate-800/70 hover:bg-slate-800 border border-slate-700 transition text-sm">
        ${opt.text}
      </button>`).join('');
  }
  renderTabs();
}

function checkStep(stepIdx) {
  const step = LEVELS[currentLevel].steps[stepIdx];
  const fb = document.getElementById('s1-feedback');
  stats.diagTotal++;
  if (step.correct) {
    stats.diagRight++;
    addXP(25);
    playTone('good');
    fb.className = 'text-sm text-emerald-400';
    fb.textContent = 'Spot on! +25 XP. Explore the sandbox and explain why it breaks...';
    setTimeout(() => {
      document.getElementById('stage-1').classList.add('hidden');
      document.getElementById('stage-2').classList.remove('hidden');
      document.getElementById('progress-bar').style.width = '66%';
      document.getElementById('stage-label').textContent = 'Lesson • Stage 2 of 3 • Sandbox & Rubric Coach';
    }, 650);
  } else {
    resetStreak();
    playTone('bad');
    fb.className = 'text-sm text-amber-400';
    fb.textContent = step.hint;
  }
}

function liveRubricCheck() {
  const lvl = LEVELS[currentLevel];
  if (!lvl || !lvl.rubric) return;
  const text = document.getElementById('s2-input').value.toLowerCase();
  document.getElementById('s2-rubric-pills').innerHTML = lvl.rubric.map(r => {
    const hit = r.words.some(w => text.includes(w));
    return `<span class="px-2.5 py-1 rounded-full border ${hit ? 'bg-emerald-500/20 border-emerald-400 text-emerald-300' : 'bg-slate-800 border-slate-700 text-slate-400'}">${hit ? '✓' : '○'} ${r.name}</span>`;
  }).join('');
}
function fillSample() {
  document.getElementById('s2-input').value = LEVELS[currentLevel].sampleExplanation;
  liveRubricCheck();
}

function finishLevel() {
  const lvl = LEVELS[currentLevel];
  mastered.add(currentLevel);
  renderTabs();
  document.getElementById('stage-2').classList.add('hidden');
  document.getElementById('stage-3').classList.add('hidden');
  document.getElementById('stage-done').classList.remove('hidden');
  document.getElementById('progress-bar').style.width = '100%';
  document.getElementById('stage-label').textContent = 'Lesson complete';
  document.getElementById('done-title').textContent = `${lvl.short} Lesson Complete!`;
  document.getElementById('done-summary').innerHTML = `Misconception debugged: ${lvl.misconception}.`;
  document.getElementById('next-btn').textContent = lvl.cat
    ? `Continue to Practice (${bankFor(lvl.cat).length} questions) →`
    : 'Back to Subjects →';
}

function checkExplanation() {
  const lvl = LEVELS[currentLevel];
  const text = document.getElementById('s2-input').value.toLowerCase();
  const fb = document.getElementById('s2-feedback');
  stats.expTotal++;
  const missing = lvl.rubric.filter(r => !r.words.some(w => text.includes(w)));
  if (text.trim().length < 15) {
    playTone('bad');
    fb.className = 'text-sm text-amber-400';
    fb.textContent = 'Rubric Coach: Write at least one full sentence explaining the flaw.';
  } else if (missing.length <= 1) {
    stats.expRight++;
    addXP(40);
    playTone('good');
    fb.className = 'text-sm text-emerald-400';
    if (lvl.noTransfer) {
      fb.textContent = 'Rubric Coach: Your explanation covers the key ideas. +40 XP.';
      setTimeout(finishLevel, 700);
      return;
    }
    fb.textContent = 'Rubric Coach: Your explanation covers the key ideas. +40 XP. Now try the transfer problem.';
    setTimeout(() => {
      document.getElementById('stage-2').classList.add('hidden');
      document.getElementById('stage-3').classList.remove('hidden');
      document.getElementById('progress-bar').style.width = '90%';
      document.getElementById('stage-label').textContent = 'Lesson • Stage 3 of 3 • Transfer Challenge';
    }, 750);
  } else {
    resetStreak();
    playTone('bad');
    fb.className = 'text-sm text-amber-400';
    fb.textContent = `Rubric Coach: ${missing[0].socratic}`;
  }
}

function checkTransfer(isCorrect) {
  const fb = document.getElementById('s3-feedback');
  stats.transTotal++;
  if (isCorrect) {
    stats.transRight++;
    addXP(50);
    playTone('good');
    finishLevel();
  } else {
    resetStreak();
    playTone('bad');
    fb.className = 'text-sm text-rose-400';
    fb.textContent = 'Not quite. Apply the exact reasoning you explained in Stage 2.';
  }
}

function goNextLevel() {
  const lvl = LEVELS[currentLevel];
  if (lvl && lvl.cat) startPractice(lvl.cat);
  else loadLevel(0);
}

// ---------- Practice questions (inside each subject) ----------
function buildQuestionBank() {
  const bank = [];
  const add = (cat, prompt, steps, mono, right, wrongs, fix) =>
    bank.push({ cat, prompt, steps, mono, bug: 1, right, wrongs, fix });

  // Fractions (20)
  [[1,3,1,4],[1,2,1,5],[2,3,1,4],[1,2,1,3],[3,4,1,6],[1,5,1,2],[2,5,1,3],[1,4,1,6],[3,5,1,2],[2,7,1,3]].forEach(([a,b,c,d]) => {
    const num = a * d + c * b, den = b * d;
    add('Fractions', `A student solved ${a}/${b} + ${c}/${d}. Which step is the first wrong one?`,
      [`Problem: ${a}/${b} + ${c}/${d}`, `Add tops and bottoms: (${a} + ${c}) / (${b} + ${d})`, `Answer: ${a + c}/${b + d}`], false,
      'Fractions can only be added when the pieces are the same size, so you need a common denominator first and then add the numerators.',
      ['You should multiply the numerators instead of adding them.', 'The denominators should be subtracted, not added.'],
      `Use a common denominator of ${den}: ${a * d}/${den} + ${c * b}/${den} = ${num}/${den}${fracStr(num, den) !== `${num}/${den}` ? ' = ' + fracStr(num, den) : ''}.`);
  });
  [[2,3],[3,5],[4,7],[5,8],[2,9],[3,4],[4,5],[6,10],[5,6],[3,8]].forEach(([a,b]) => {
    add('Fractions', `A student compares 1/${a} and 1/${b}. Which step is the first wrong one?`,
      [`Compare 1/${a} and 1/${b}`, `${b} is bigger than ${a}, so 1/${b} is bigger`, `Answer: 1/${b} > 1/${a}`], false,
      'A bigger denominator means the whole is cut into more pieces, so each piece is smaller.',
      ['The fraction with the larger numerator is always smaller.', 'When the numerators match, the two fractions are equal.'],
      `1/${a} is bigger than 1/${b} because ${a} pieces are larger than ${b} pieces.`);
  });

  // Algebra (20)
  [[2,5],[3,4],[4,3],[5,2],[3,7],[6,2],[2,9],[4,6],[7,3],[5,5]].forEach(([a,b]) => {
    add('Algebra', `A student simplifies ${a}(x + ${b}). Which step is the first wrong one?`,
      [`Expression: ${a}(x + ${b})`, `Multiply ${a} by x only: ${a}x + ${b}`, `Plug in x = 1 → ${a}(1) + ${b} = ${a + b}`], false,
      'The number outside must multiply every term inside the parentheses, not just the first one.',
      ['The number outside only multiplies the last term.', 'Parentheses mean you add the numbers instead of multiplying.'],
      `${a}(x + ${b}) = ${a}x + ${a * b}.`);
  });
  [[5,3],[8,2],[10,4],[7,1],[9,6]].forEach(([k,b]) => {
    add('Algebra', `A student simplifies ${k} - (x + ${b}). Which step is the first wrong one?`,
      [`Expression: ${k} - (x + ${b})`, `Remove parentheses: ${k} - x + ${b}`, `Answer: ${k + b} - x`], false,
      'A minus sign in front of parentheses flips the sign of every term inside.',
      ['Minus signs only affect the first term inside the parentheses.', 'Minus signs disappear once the parentheses are removed.'],
      `${k} - (x + ${b}) = ${k} - x - ${b} = ${k - b} - x.`);
  });
  [2,3,4,5,6].forEach(b => {
    add('Algebra', `A student expands (x + ${b})². Which step is the first wrong one?`,
      [`Expression: (x + ${b})²`, `Square each term: x² + ${b * b}`, `Plug in x = 1 → 1 + ${b * b} = ${1 + b * b}`], false,
      `(x + ${b})² means (x + ${b})(x + ${b}), which also creates a middle term 2·${b}·x.`,
      ['Squaring a sum is the same as squaring only the second term.', 'You square a sum by doubling each term.'],
      `(x + ${b})² = x² + ${2 * b}x + ${b * b}. At x = 1 that is ${(1 + b) ** 2}, not ${1 + b * b}.`);
  });

  // Coding (20)
  [[4,8,15],[2,4,6,8],[5,10,15],[1,2,3,4,5],[7,3,9]].forEach(arr => {
    const sum = arr.reduce((p, c) => p + c, 0);
    add('Coding', `A student sums nums = [${arr.join(', ')}]. Which line has the bug?`,
      ['let total = 0;', 'for (let i = 1; i < nums.length; i++)', `  total += nums[i]; // gives ${sum - arr[0]}, expected ${sum}`], true,
      'Arrays start at index 0, so starting the loop at i = 1 skips the first element.',
      ['Loops must always start at 1 in JavaScript.', 'nums.length counts one element too few.'],
      'Start at i = 0 so index 0 is included.');
  });
  [[3,6,9],[2,5,8],[10,20],[1,4,7,9],[6,6,6]].forEach(arr => {
    add('Coding', `A student sums nums = [${arr.join(', ')}] and gets NaN. Which line has the bug?`,
      ['let total = 0;', 'for (let i = 0; i <= nums.length; i++)', '  total += nums[i]; // last pass adds undefined → NaN'], true,
      'Valid indexes run from 0 to length − 1, so i <= length reads one position past the end (undefined).',
      ['The loop never runs because the condition is false.', '<= is not allowed inside a for loop.'],
      'Use i < nums.length so the loop stops at the last valid index.');
  });
  [['level',3,5,'Boss!'],['coins',2,10,'Shop open'],['score',40,100,'Winner'],['lives',1,3,'Bonus round'],['stage',2,9,'Final stage']].forEach(([v,a,b,msg]) => {
    add('Coding', `A student wants to print "${msg}" only when ${v} is ${b}, but it prints every time. Which line has the bug?`,
      [`let ${v} = ${a};`, `if (${v} = ${b}) {`, `  console.log("${msg}"); // prints even though ${v} started as ${a}`], true,
      'A single = assigns a value (making the condition truthy); use === to compare.',
      ['= and === behave identically inside an if statement.', 'The if statement needs a second set of curly braces to compare values.'],
      `Write if (${v} === ${b}) to compare instead of assign.`);
  });
  [[10,20,30],[5,15,10],[3,6,9],[4,8,12],[7,8,9]].forEach(arr => {
    const sum = arr.reduce((p, c) => p + c, 0);
    add('Coding', `A student averages nums = [${arr.join(', ')}] but the answer looks too big. Which line has the bug?`,
      ['let sum = nums.reduce((a, b) => a + b, 0);', 'let avg = sum / (nums.length - 1);', `// gives ${sum / (arr.length - 1)}, expected ${sum / arr.length}`], true,
      'An average divides by the number of items (length), not length − 1.',
      ['Averages divide by the largest value in the list.', 'The sum should always be divided by 2.'],
      `Use sum / nums.length = ${sum / arr.length}.`);
  });

  // Percentages (20)
  [10,20,25,30,40,50,60,70,75,80].forEach(p => {
    const up = 100 + p, fin = (up * (100 - p)) / 100;
    add('Percentages', `A $100 item rises ${p}%, then falls ${p}%. Which step is the first wrong one?`,
      [`Rises ${p}%: $100 → $${up}`, `Then falls ${p}%, so +${p}% and -${p}% cancel: back to $100`, 'Final price: $100'], false,
      'The second percentage applies to the new, larger amount, so the two changes do not cancel.',
      ['Percent changes always cancel when they use the same number.', 'The decrease should be calculated on the original $100.'],
      `${p}% of $${up} = $${fmtNum((up * p) / 100)}, so the final price is $${fmtNum(fin)}.`);
  });
  [[20,30],[10,40],[30,30],[25,25],[40,20],[10,10],[50,20],[15,35],[20,20],[30,10]].forEach(([d1,d2]) => {
    const fin = ((100 - d1) * (100 - d2)) / 100;
    add('Percentages', `A $100 item gets ${d1}% off, then another ${d2}% off. Which step is the first wrong one?`,
      [`Take ${d1}% off, then ${d2}% off`, `Add the discounts: ${d1}% + ${d2}% = ${d1 + d2}% off`, `Final price: $${100 - d1 - d2}`], false,
      'The second discount applies to the already-reduced price, so percentages cannot simply be added.',
      ['Discounts should be multiplied together as whole numbers.', 'Only the larger discount ever applies.'],
      `$100 × ${(100 - d1) / 100} × ${(100 - d2) / 100} = $${fmtNum(fin)}.`);
  });

  // Everyday Logic (20)
  [[60,40],[30,60],[20,30],[10,15],[60,90]].forEach(([v1,v2]) => {
    const d = lcm(v1, v2), t = d / v1 + d / v2, avg = (2 * d) / t;
    add('Everyday Logic', `A trip goes ${d} km at ${v1} km/h and returns ${d} km at ${v2} km/h. Which step is the first wrong one?`,
      [`Out: ${v1} km/h. Back: ${v2} km/h`, `Average speed = (${v1} + ${v2}) / 2 = ${fmtNum((v1 + v2) / 2)} km/h`, `Answer: ${fmtNum((v1 + v2) / 2)} km/h`], false,
      'Average speed is total distance divided by total time; the slower leg takes more time, so it counts for more.',
      ['Averaging only works when you add the two speeds instead.', 'The average of the speeds is right; the distance should be halved.'],
      `Total distance ${2 * d} km ÷ total time ${fmtNum(t)} h = ${fmtNum(avg)} km/h.`);
  });
  [2,3,4,5,6].forEach(s => {
    add('Everyday Logic', `A ${s} m by ${s} m room. A student converts its area to cm² (1 m = 100 cm). Which step is the first wrong one?`,
      [`Area = ${s} × ${s} = ${s * s} m²`, `Convert: ${s * s} m² × 100 = ${s * s * 100} cm²`, `Answer: ${s * s * 100} cm²`], false,
      'Area units scale by the square: 1 m² = 100 cm × 100 cm = 10,000 cm².',
      ['Area scales the same way as length, so × 100 is enough.', 'You should divide by 100 when converting metres to centimetres.'],
      `${s * s} m² × 10,000 = ${(s * s * 10000).toLocaleString('en-US')} cm².`);
  });
  [
    ['a six in 2 rolls of a die', '1/6 + 1/6 = 1/3', '1 − (5/6)² = 11/36'],
    ['a six in 3 rolls of a die', '1/6 + 1/6 + 1/6 = 1/2', '1 − (5/6)³ = 91/216'],
    ['a head in 2 coin flips', '1/2 + 1/2 = 1 (certain!)', '1 − (1/2)² = 3/4'],
    ['a head in 3 coin flips', '1/2 + 1/2 + 1/2 = 3/2', '1 − (1/2)³ = 7/8 (and a probability can never exceed 1)'],
    ['a six in 4 rolls of a die', '4 × 1/6 = 2/3', '1 − (5/6)⁴ = 671/1296']
  ].forEach(([event, wrong, fix]) => {
    add('Everyday Logic', `A student finds the chance of getting ${event}. Which step is the first wrong one?`,
      [`Find P(at least one of: ${event})`, `Add the chance of each try: ${wrong}`, `Answer: ${wrong.split('= ').pop()}`], false,
      'The tries can overlap, so adding double-counts; use 1 − P(none) instead.',
      ['You should multiply the chances of each try instead of adding.', 'Each extra try halves the probability.'],
      fix + '.');
  });
  [[2,3,4],[5,2,6],[1,4,5],[3,3,3],[10,2,3]].forEach(([a,b,c]) => {
    add('Everyday Logic', `A student evaluates ${a} + ${b} × ${c}. Which step is the first wrong one?`,
      [`Evaluate ${a} + ${b} × ${c}`, `Work left to right: (${a} + ${b}) × ${c}`, `Answer: ${(a + b) * c}`], false,
      'Multiplication comes before addition, so compute the product first.',
      ['Expressions must always be evaluated strictly left to right.', 'Addition comes before multiplication.'],
      `${b} × ${c} = ${b * c}, then ${a} + ${b * c} = ${a + b * c}.`);
  });
  return bank;
}

const QUESTION_BANK = buildQuestionBank();
function bankFor(cat) { return QUESTION_BANK.filter(q => q.cat === cat); }
function lessonIndexFor(cat) { return LEVELS.findIndex(l => l.cat === cat); }

function pqResetQuestion() {
  Object.assign(pq, { phase: 1, m1: false, m2: false, c1: false, c2: false, msg: '', msgCls: '', opts: [] });
}
function startPractice(cat) {
  pq = { cat, bank: shuffle(bankFor(cat)), i: 0, results: [] };
  pqResetQuestion();
  showPracticeView(cat);
}
function openPractice(cat) {
  if (pq && pq.cat === cat && pq.i < pq.bank.length) showPracticeView(cat);
  else startPractice(cat);
}
function showPracticeView(cat) {
  ensurePredictContainer();
  ensurePracticeContainer();
  practiceActive = true;
  const li = lessonIndexFor(cat);
  if (li >= 0) currentLevel = li;
  ['stage-1', 'stage-2', 'stage-3', 'stage-done', 'predict-flow'].forEach(id => document.getElementById(id).classList.add('hidden'));
  document.getElementById('practice-flow').classList.remove('hidden');
  renderTabs();
  renderPractice();
}

function renderPractice() {
  const el = document.getElementById('practice-flow');
  const total = pq.bank.length;

  if (pq.i >= total) {
    const okCount = pq.results.filter(r => r.ok).length;
    document.getElementById('progress-bar').style.width = '100%';
    document.getElementById('stage-label').textContent = 'Practice complete';
    const li = lessonIndexFor(pq.cat);
    const hasNext = li + 1 < BUILTIN_LEVELS.length;
    el.innerHTML = `
      <div class="text-center mb-5"><div class="text-4xl mb-1">🏁</div>
        <h2 class="text-xl font-bold text-white">${esc(pq.cat)} Practice Complete</h2>
        <p class="text-sm text-slate-300 mt-1">First-try accuracy: <span class="text-emerald-300 font-semibold">${okCount} / ${total}</span></p></div>
      <div class="flex flex-wrap justify-center gap-3">
        <button onclick="startPractice('${pq.cat}')" class="px-5 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-white text-sm">Replay</button>
        <button onclick="pqNextSubject()" class="px-5 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-semibold text-sm">${hasNext ? 'Next Subject →' : 'View Analytics →'}</button>
      </div>`;
    return;
  }

  const q = pq.bank[pq.i];
  document.getElementById('progress-bar').style.width = `${Math.round((pq.i / total) * 100)}%`;
  document.getElementById('stage-label').textContent = `Practice • Question ${pq.i + 1} of ${total}`;
  document.getElementById('level-topic').textContent = `${q.cat} • Practice`;
  const okSoFar = pq.results.filter(r => r.ok).length;

  let body = `<div class="flex items-center justify-between mb-3 text-xs">
      <span class="px-2.5 py-1 rounded-full bg-sky-500/15 border border-sky-500/30 text-sky-300 font-semibold">${esc(q.cat)}</span>
      <span class="text-slate-400">First-try correct: ${okSoFar} / ${pq.results.length}</span></div>
    <p class="text-slate-200 text-sm md:text-base mb-4">${esc(q.prompt)}</p>`;

  if (pq.phase === 1) {
    body += `<div class="space-y-2.5 mb-3">${q.steps.map((s, i) => `
      <button onclick="pqStep(${i})" class="w-full text-left p-3.5 rounded-xl bg-slate-800/70 hover:bg-slate-800 border border-slate-700 transition">
        <span class="text-xs text-slate-400 block">${q.mono ? 'Line' : 'Step'} ${i + 1}</span>
        <span class="${q.mono ? 'font-mono' : ''} text-sm md:text-base text-white">${esc(s)}</span></button>`).join('')}</div>`;
  } else {
    body += `<div class="space-y-1.5 mb-4 opacity-90">${q.steps.map((s, i) => `
      <div class="px-3 py-2 rounded-lg text-xs border ${i === q.bug ? 'bg-rose-500/15 border-rose-500/40 text-rose-200' : 'bg-slate-900 border-slate-800 text-slate-400'} ${q.mono ? 'font-mono' : ''}">${esc(s)}</div>`).join('')}</div>`;
    if (pq.phase === 2) {
      body += `<p class="text-sm text-slate-200 font-medium mb-2">Why is that step wrong?</p>
        <div class="space-y-2.5 mb-3">${pq.opts.map((o, k) => `
          <button onclick="pqPick(${k})" class="w-full text-left p-3.5 rounded-xl bg-slate-800/70 hover:bg-slate-800 border border-slate-700 transition text-sm">${esc(o.text)}</button>`).join('')}</div>`;
    } else {
      body += `<div class="p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-sm text-slate-200 mb-3">
          <p class="font-semibold text-emerald-300 mb-1">Why: ${esc(q.right)}</p>
          <p>Fix: ${esc(q.fix)}</p></div>`;
    }
  }
  body += `<p class="text-sm min-h-[22px] ${pq.msgCls}">${esc(pq.msg)}</p>
    <div class="flex justify-between items-center mt-3">
      <button onclick="pqSkip()" class="text-xs text-slate-400 hover:text-slate-200 underline">Skip question</button>
      ${pq.phase === 3 ? `<button onclick="pqNext()" class="px-5 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-semibold text-sm">${pq.i === total - 1 ? 'See Results →' : 'Next Question →'}</button>` : ''}
    </div>`;
  el.innerHTML = body;
}

function pqStep(i) {
  const q = pq.bank[pq.i];
  if (!pq.c1) { pq.c1 = true; stats.diagTotal++; }
  if (i === q.bug) {
    if (!pq.m1) stats.diagRight++;
    addXP(10);
    playTone('good');
    pq.phase = 2;
    pq.opts = shuffle([{ text: q.right, ok: true }, { text: q.wrongs[0], ok: false }, { text: q.wrongs[1], ok: false }]);
    pq.msg = 'Found it! +10 XP. Now pick the best reason.';
    pq.msgCls = 'text-emerald-400';
  } else {
    pq.m1 = true;
    resetStreak();
    playTone('bad');
    pq.msg = i < q.bug ? 'That step just sets up the problem. Look at what happens next.' : 'That result is wrong, but the mistake started one step earlier.';
    pq.msgCls = 'text-amber-400';
  }
  renderPractice();
}

function pqPick(k) {
  const q = pq.bank[pq.i];
  if (!pq.c2) { pq.c2 = true; stats.expTotal++; }
  if (pq.opts[k].ok) {
    if (!pq.m2) stats.expRight++;
    addXP(15);
    playTone('good');
    pq.phase = 3;
    pq.msg = '+15 XP';
    pq.msgCls = 'text-emerald-400';
    pq.results.push({ cat: q.cat, ok: !pq.m1 && !pq.m2 });
  } else {
    pq.m2 = true;
    resetStreak();
    playTone('bad');
    pq.opts.splice(k, 1);
    pq.msg = 'Not quite. Think about what really goes wrong, then try again.';
    pq.msgCls = 'text-amber-400';
  }
  renderPractice();
}

function pqNext() { pq.i++; pqResetQuestion(); renderPractice(); }
function pqSkip() {
  if (pq.phase !== 3) pq.results.push({ cat: pq.bank[pq.i].cat, ok: false });
  pqNext();
}
function pqNextSubject() {
  const li = lessonIndexFor(pq.cat);
  if (li + 1 < BUILTIN_LEVELS.length) loadLevel(li + 1);
  else switchView('analytics');
}

// ---------- Create Studio (safe, shareable URL) ----------
function createAndPlayCustom() {
  const bugIdx = Number(document.getElementById('c-bug-idx').value);
  const kws = document.getElementById('c-keywords').value.split(',').map(s => s.trim().toLowerCase()).filter(Boolean);
  const customData = {
    topic: document.getElementById('c-topic').value || 'Custom Puzzle',
    prompt: document.getElementById('c-prompt').value,
    steps: ['c-step1', 'c-step2', 'c-step3'].map((id, i) => ({ text: document.getElementById(id).value, correct: bugIdx === i })),
    explainQuestion: document.getElementById('c-explain-q').value,
    keywords: kws.length ? kws : ['because', 'reason']
  };
  const encoded = btoa(unescape(encodeURIComponent(JSON.stringify(customData))));
  document.getElementById('c-share-url').value = `${location.origin}${location.pathname}#custom=${encoded}`;
  document.getElementById('c-share-box').classList.remove('hidden');
  addCustomLevelToGame(customData);
  switchView('play');
  loadLevel(LEVELS.length - 1);
}

function addCustomLevelToGame(data) {
  const steps = (Array.isArray(data.steps) ? data.steps : []).slice(0, 3).map((s, i) => ({
    label: `Step ${i + 1}`,
    text: esc(String(s.text || '').slice(0, 200)),
    correct: !!s.correct,
    hint: 'Look closely at the other steps.'
  }));
  if (steps.length < 3 || steps.filter(s => s.correct).length !== 1) throw new Error('Invalid puzzle');
  const kws = (Array.isArray(data.keywords) ? data.keywords : []).slice(0, 10).map(k => String(k).toLowerCase().slice(0, 30)).filter(Boolean);
  if (!kws.length) kws.push('because');
  const half = Math.ceil(kws.length / 2);
  const first = kws.slice(0, half);
  const rest = kws.slice(half).length ? kws.slice(half) : first;
  const topic = esc(String(data.topic || 'Custom Puzzle').slice(0, 80));

  const customLvl = {
    id: LEVELS.length,
    short: '★ Custom',
    topic,
    misconception: `Custom challenge: ${topic}`,
    prompt: esc(String(data.prompt || '').slice(0, 300)),
    steps,
    sandboxType: 'custom',
    noTransfer: true,
    explainQuestion: esc(String(data.explainQuestion || 'Explain the flaw:').slice(0, 300)),
    sampleExplanation: `This reasoning breaks because of ${kws.slice(0, 3).join(', ')}.`,
    rubric: [
      { name: 'Key Concept 1', words: first, socratic: `Try mentioning concepts like: ${first.slice(0, 2).join(', ')}.` },
      { name: 'Key Concept 2', words: rest, socratic: `Also explain how ${rest.slice(0, 2).join(' or ')} affects the result.` }
    ]
  };
  if (LEVELS.length > BUILTIN_LEVELS.length) {
    mastered.delete(LEVELS.length - 1);
    LEVELS.pop();
  }
  LEVELS.push(customLvl);
}

// ---------- Analytics ----------
function pct(right, total) { return total === 0 ? 0 : Math.round((right / total) * 100); }

function updateAnalytics() {
  document.getElementById('stat-mastered').textContent = `${mastered.size} / ${LEVELS.length}`;
  document.getElementById('stat-xp').textContent = xp;
  document.getElementById('stat-streak').textContent = bestStreak;
  const d = pct(stats.diagRight, stats.diagTotal);
  const e = pct(stats.expRight, stats.expTotal);
  const t = pct(stats.transRight, stats.transTotal);
  document.getElementById('pct-diagnosis').textContent = `${d}%`;
  document.getElementById('bar-diagnosis').style.width = `${d}%`;
  document.getElementById('pct-explanation').textContent = `${e}%`;
  document.getElementById('bar-explanation').style.width = `${e}%`;
  document.getElementById('pct-transfer').textContent = `${t}%`;
  document.getElementById('bar-transfer').style.width = `${t}%`;
  document.getElementById('analytics-list').innerHTML = LEVELS.map((lvl, i) => `
    <div class="p-3 rounded-xl border flex items-center justify-between text-xs ${mastered.has(i) ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-200' : 'bg-slate-950 border-slate-800 text-slate-500'}">
      <div><span class="font-semibold">${lvl.short}</span>: ${lvl.misconception}</div>
      <span>${mastered.has(i) ? '✓ Lesson done' : 'Pending'}</span>
    </div>`).join('');
}

function resetAll() {
  mastered.clear();
  LEVELS = [...BUILTIN_LEVELS];
  pq = null;
  xp = 0; streak = 0; bestStreak = 0;
  Object.keys(stats).forEach(k => stats[k] = 0);
  updateHeaderBadges();
  switchView('play');
  loadLevel(0);
}

// ---------- Boot ----------
if (location.hash.startsWith('#custom=')) {
  try {
    const parsed = JSON.parse(decodeURIComponent(escape(atob(location.hash.slice(8)))));
    addCustomLevelToGame(parsed);
    loadLevel(LEVELS.length - 1);
  } catch (e) {
    loadLevel(0);
  }
} else {
  loadLevel(0);
}
