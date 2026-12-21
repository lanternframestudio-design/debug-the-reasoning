// --- Web Audio Synthesizer (Zero External Files) ---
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
      osc.start(now);
      osc.stop(now + 0.22);
    } else {
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(220, now);
      osc.frequency.exponentialRampToValueAtTime(160, now + 0.15);
      gain.gain.setValueAtTime(0.1, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.18);
      osc.start(now);
      osc.stop(now + 0.18);
    }
  } catch (e) {}
}

function toggleSound() {
  soundOn = !soundOn;
  document.getElementById('sound-btn').textContent = soundOn ? '🔊' : '🔇';
}

// --- Core Levels ---
const BUILTIN_LEVELS = [
  {
    id: 0,
    short: "1. Fractions",
    topic: "Math • Fractions",
    misconception: "Adding denominators directly across different-sized pieces",
    prompt: 'A student tried to solve <span class="font-mono text-white font-semibold">1/3 + 1/4</span>. <span class="text-emerald-400">Click the first step where their reasoning breaks.</span>',
    steps: [
      { label: "Step 1", text: "Problem: 1/3 + 1/4", hint: "Step 1 just states the problem. Look at what the student does next." },
      { label: "Step 2", text: "Add tops and bottoms: (1 + 1) / (3 + 4)", correct: true },
      { label: "Step 3", text: "Final Answer: 2/7", hint: "2/7 is wrong, but the logical mistake happened one step earlier." }
    ],
    sandboxType: "fractions",
    explainQuestion: "Explain to the student why adding denominators directly fails:",
    sampleExplanation: "Adding denominators shrinks the pieces because thirds and fourths are different sizes; you need a common denominator like 12ths, since 2/7 is even smaller than 1/3.",
    rubric: [
      { name: "Piece Size", words: ["size", "different", "equal", "same", "piece", "unit"], socratic: "Think about the size of a third versus a fourth—are they equal pieces?" },
      { name: "Mechanism", words: ["common", "denominator", "12", "twelfth", "convert", "match"], socratic: "What do you need to do to the denominators before you can add them?" },
      { name: "Reality Check", words: ["small", "less", "shrink", "2/7", "7/12", "wrong", "larger", "more"], socratic: "Compare 2/7 to 1/3 alone—why is 2/7 an impossible sum?" }
    ],
    transferPrompt: 'Another student writes: <span class="font-mono text-white">1/2 + 1/5 = 2/7</span>. Which explanation best exposes the same flaw?',
    transferOptions: [
      { text: "A. They forgot to multiply the numerators together.", correct: false },
      { text: "B. 2/7 is smaller than 1/2 alone because halves and fifths are different-sized pieces and need a common denominator.", correct: true },
      { text: "C. You can only add fractions when the numerators are different.", correct: false }
    ]
  },
  {
    id: 1,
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
    id: 2,
    short: "3. Coding",
    topic: "Coding • Off-by-One Loop",
    misconception: "Starting an array loop at index 1 instead of index 0",
    prompt: 'A student wrote code to sum <span class="font-mono text-white font-semibold">nums = [10, 20, 30]</span>. <span class="text-emerald-400">Click the line where the bug occurs.</span>',
    steps: [
      { label: "Line 1", text: "let sum = 0;", hint: "Initializing sum to 0 is completely fine." },
      { label: "Line 2", text: "for (let i = 1; i < nums.length; i++)", correct: true },
      { label: "Line 3", text: "  sum += nums[i]; // returns 50 instead of 60", hint: "Line 3 adds whatever index i points to—look at where i starts." }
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
    id: 3,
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
  }
];

let LEVELS = [...BUILTIN_LEVELS];
let currentLevel = 0;
const mastered = new Set();
let xp = 0;
let streak = 0;
let bestStreak = 0;
const stats = { diagRight: 0, diagTotal: 0, expRight: 0, expTotal: 0, transRight: 0, transTotal: 0 };

// --- Navigation ---
function switchView(view) {
  ['play', 'create', 'analytics'].forEach(v => {
    document.getElementById(`view-${v}`).classList.toggle('hidden', v !== view);
    const btn = document.getElementById(`nav-${v}`);
    btn.className = v === view
      ? 'py-2.5 px-3 rounded-xl text-sm font-semibold border transition bg-emerald-500/20 border-emerald-400 text-emerald-300'
      : 'py-2.5 px-3 rounded-xl text-sm font-semibold border transition bg-slate-900 border-slate-800 text-slate-400 hover:text-slate-200';
  });
  if (view === 'analytics') updateAnalytics();
}

function addXP(amount) {
  xp += amount;
  streak += 1;
  if (streak > bestStreak) bestStreak = streak;
  updateHeaderBadges();
}

function resetStreak() {
  streak = 0;
  updateHeaderBadges();
}

function updateHeaderBadges() {
  document.getElementById('xp-badge').textContent = `${xp} XP`;
  document.getElementById('streak-badge').textContent = `🔥 ${streak} Streak`;
}

// --- Interactive Sandboxes ---
let codeStepIdx = -1;
let codeStartIndex = 1;

function renderSandbox(type) {
  const box = document.getElementById('s2-sandbox');
  if (type === 'fractions') {
    box.innerHTML = `
      <div class="flex flex-wrap items-center justify-between gap-2 mb-3">
        <span class="text-xs uppercase tracking-wider text-amber-400 font-semibold">Interactive Sandbox: Fraction Slicer</span>
        <div class="flex gap-1.5 text-xs">
          <button onclick="setFracMode('raw')" class="px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-600">Raw Pieces</button>
          <button onclick="setFracMode('common')" class="px-2.5 py-1 rounded-lg bg-emerald-500/20 hover:bg-emerald-500/30 border border-emerald-400 text-emerald-300">Slice into 12ths</button>
        </div>
      </div>
      <div id="frac-display" class="space-y-2.5 text-xs"></div>`;
    setFracMode('raw');
  } else if (type === 'algebra') {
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
  } else {
    box.innerHTML = `<p class="text-xs text-emerald-300 font-semibold">Custom Puzzle Mode • Explain the broken step clearly to unlock the transfer check.</p>`;
  }
}

function setFracMode(mode) {
  const el = document.getElementById('frac-display');
  if (mode === 'raw') {
    el.innerHTML = `
      <div><div class="flex justify-between mb-1"><span>1/3</span><span>33.3%</span></div><div class="w-full bg-slate-800 h-4 rounded overflow-hidden"><div class="bg-sky-400 h-4" style="width:33.3%"></div></div></div>
      <div><div class="flex justify-between mb-1"><span>1/4</span><span>25.0%</span></div><div class="w-full bg-slate-800 h-4 rounded overflow-hidden"><div class="bg-indigo-400 h-4" style="width:25%"></div></div></div>
      <div><div class="flex justify-between mb-1"><span>Student's 2/7</span><span class="text-rose-400">28.6% (smaller than 1/3!)</span></div><div class="w-full bg-slate-800 h-4 rounded overflow-hidden"><div class="bg-rose-500 h-4" style="width:28.6%"></div></div></div>`;
  } else {
    el.innerHTML = `
      <div><div class="flex justify-between mb-1"><span>1/3 = 4/12</span><span>4 equal pieces</span></div><div class="grid grid-cols-12 gap-0.5 h-4">${Array.from({length:12},(_,i)=>`<div class="rounded-sm ${i<4?'bg-sky-400':'bg-slate-800'}"></div>`).join('')}</div></div>
      <div><div class="flex justify-between mb-1"><span>1/4 = 3/12</span><span>3 equal pieces</span></div><div class="grid grid-cols-12 gap-0.5 h-4">${Array.from({length:12},(_,i)=>`<div class="rounded-sm ${i<3?'bg-indigo-400':'bg-slate-800'}"></div>`).join('')}</div></div>
      <div><div class="flex justify-between mb-1"><span class="text-emerald-400 font-semibold">True Sum = 7/12 (58.3%)</span><span>4 + 3 = 7 twelfths!</span></div><div class="grid grid-cols-12 gap-0.5 h-4">${Array.from({length:12},(_,i)=>`<div class="rounded-sm ${i<7?'bg-emerald-400':'bg-slate-800'}"></div>`).join('')}</div></div>`;
  }
}

function updateAlgebra(x) {
  x = Number(x);
  document.getElementById('alg-x-val').textContent = `x = ${x}`;
  const real = 2 * (x + 5);
  const buggy = 2 * x + 5;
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
    <p class="text-slate-400">Notice you always lose $${(100 - afterDown).toFixed(0)} because the -${p}% applies to the larger $${afterUp.toFixed(0)} base!</p>`;
}

// --- Game Flow ---
function renderTabs() {
  const container = document.getElementById('level-tabs');
  container.innerHTML = LEVELS.map((lvl, idx) => {
    const isDone = mastered.has(idx);
    const isActive = idx === currentLevel;
    return `<button onclick="loadLevel(${idx})" class="px-2.5 py-2 rounded-xl text-xs font-medium border transition truncate ${
      isActive ? 'bg-emerald-500/20 border-emerald-400 text-emerald-300'
      : isDone ? 'bg-slate-800/80 border-emerald-500/40 text-emerald-400'
      : 'bg-slate-800/40 border-slate-700 text-slate-400 hover:text-slate-200'
    }">${isDone ? '✓ ' : ''}${lvl.short}</button>`;
  }).join('');
}

function loadLevel(idx) {
  currentLevel = idx;
  const lvl = LEVELS[idx];
  ['stage-1', 'stage-2', 'stage-3', 'stage-done'].forEach(id => document.getElementById(id).classList.add('hidden'));
  document.getElementById('stage-1').classList.remove('hidden');
  document.getElementById('progress-bar').style.width = '33%';
  document.getElementById('level-topic').textContent = lvl.topic;
  document.getElementById('stage-label').textContent = 'Stage 1 of 3 • Spot the Flaw';

  document.getElementById('s1-prompt').innerHTML = lvl.prompt;
  document.getElementById('s1-feedback').textContent = '';
  document.getElementById('s1-steps').innerHTML = lvl.steps.map((s, i) => `
    <button onclick="checkStep(${i})" class="w-full text-left p-3.5 rounded-xl bg-slate-800/70 hover:bg-slate-800 border border-slate-700 transition">
      <span class="text-xs text-slate-400 block">${s.label}</span>
      <span class="font-mono text-sm md:text-base text-white">${s.text}</span>
    </button>`).join('');

  renderSandbox(lvl.sandboxType);
  document.getElementById('s2-question').textContent = lvl.explainQuestion;
  document.getElementById('s2-input').value = '';
  document.getElementById('s2-feedback').textContent = '';
  liveRubricCheck();

  document.getElementById('s3-prompt').innerHTML = lvl.transferPrompt;
  document.getElementById('s3-feedback').textContent = '';
  document.getElementById('s3-options').innerHTML = lvl.transferOptions.map(opt => `
    <button onclick="checkTransfer(${opt.correct})" class="w-full text-left p-3.5 rounded-xl bg-slate-800/70 hover:bg-slate-800 border border-slate-700 transition text-sm">
      ${opt.text}
    </button>`).join('');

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
    fb.textContent = 'Spot on! +25 XP. Explore the interactive sandbox and explain why it breaks...';
    setTimeout(() => {
      document.getElementById('stage-1').classList.add('hidden');
      document.getElementById('stage-2').classList.remove('hidden');
      document.getElementById('progress-bar').style.width = '66%';
      document.getElementById('stage-label').textContent = 'Stage 2 of 3 • Sandbox & Socratic Coach';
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
  const text = document.getElementById('s2-input').value.toLowerCase();
  const pills = document.getElementById('s2-rubric-pills');
  pills.innerHTML = lvl.rubric.map(r => {
    const hit = r.words.some(w => text.includes(w));
    return `<span class="px-2.5 py-1 rounded-full border ${hit ? 'bg-emerald-500/20 border-emerald-400 text-emerald-300' : 'bg-slate-800 border-slate-700 text-slate-400'}">${hit ? '✓' : '○'} ${r.name}</span>`;
  }).join('');
}

function fillSample() {
  document.getElementById('s2-input').value = LEVELS[currentLevel].sampleExplanation;
  liveRubricCheck();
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
    fb.textContent = 'Socratic Coach: Write at least one full sentence explaining the flaw.';
  } else if (missing.length <= 1) {
    stats.expRight++;
    addXP(40);
    playTone('good');
    fb.className = 'text-sm text-emerald-400';
    fb.textContent = 'Socratic Coach: Strong reasoning! +40 XP. Now prove it on an unassisted transfer problem.';
    setTimeout(() => {
      document.getElementById('stage-2').classList.add('hidden');
      document.getElementById('stage-3').classList.remove('hidden');
      document.getElementById('progress-bar').style.width = '90%';
      document.getElementById('stage-label').textContent = 'Stage 3 of 3 • Transfer Challenge';
    }, 750);
  } else {
    resetStreak();
    playTone('bad');
    fb.className = 'text-sm text-amber-400';
    fb.textContent = `Socratic Coach: ${missing[0].socratic}`;
  }
}

function checkTransfer(isCorrect) {
  const fb = document.getElementById('s3-feedback');
  stats.transTotal++;
  if (isCorrect) {
    stats.transRight++;
    addXP(50);
    playTone('good');
    mastered.add(currentLevel);
    renderTabs();
    document.getElementById('stage-3').classList.add('hidden');
    document.getElementById('stage-done').classList.remove('hidden');
    document.getElementById('progress-bar').style.width = '100%';
    document.getElementById('stage-label').textContent = 'Completed (+50 XP)';
    document.getElementById('done-title').textContent = `${LEVELS[currentLevel].short} Mastered!`;
    document.getElementById('done-summary').textContent = `Misconception debugged: ${LEVELS[currentLevel].misconception}.`;
    document.getElementById('next-btn').textContent = mastered.size === LEVELS.length ? 'View Reasoning Analytics →' : 'Next Level →';
  } else {
    resetStreak();
    playTone('bad');
    fb.className = 'text-sm text-rose-400';
    fb.textContent = 'Not quite—apply the exact reasoning you explained in Stage 2.';
  }
}

function goNextLevel() {
  if (mastered.size === LEVELS.length) {
    switchView('analytics');
  } else {
    const nextIdx = LEVELS.findIndex((_, i) => !mastered.has(i));
    loadLevel(nextIdx !== -1 ? nextIdx : 0);
  }
}

// --- Create Studio (Shareable URL Hash) ---
function createAndPlayCustom() {
  const bugIdx = Number(document.getElementById('c-bug-idx').value);
  const kws = document.getElementById('c-keywords').value.split(',').map(s => s.trim().toLowerCase()).filter(Boolean);
  const customData = {
    topic: document.getElementById('c-topic').value || 'Custom Puzzle',
    prompt: document.getElementById('c-prompt').value,
    steps: [
      { label: 'Step 1', text: document.getElementById('c-step1').value, correct: bugIdx === 0, hint: 'Look closely at the other steps.' },
      { label: 'Step 2', text: document.getElementById('c-step2').value, correct: bugIdx === 1, hint: 'Look closely at the other steps.' },
      { label: 'Step 3', text: document.getElementById('c-step3').value, correct: bugIdx === 2, hint: 'Look closely at the other steps.' }
    ],
    explainQuestion: document.getElementById('c-explain-q').value,
    keywords: kws.length ? kws : ['because', 'reason']
  };

  const encoded = btoa(unescape(encodeURIComponent(JSON.stringify(customData))));
  const shareUrl = `${location.origin}${location.pathname}#custom=${encoded}`;
  document.getElementById('c-share-url').value = shareUrl;
  document.getElementById('c-share-box').classList.remove('hidden');

  addCustomLevelToGame(customData);
  switchView('play');
  loadLevel(LEVELS.length - 1);
}

function addCustomLevelToGame(data) {
  const customLvl = {
    id: LEVELS.length,
    short: '★ Custom',
    topic: data.topic,
    misconception: `Custom challenge: ${data.topic}`,
    prompt: data.prompt,
    steps: data.steps,
    sandboxType: 'custom',
    explainQuestion: data.explainQuestion,
    sampleExplanation: `This reasoning breaks because of ${data.keywords.slice(0, 3).join(', ')}.`,
    rubric: [
      { name: 'Key Concept 1', words: data.keywords.slice(0, Math.ceil(data.keywords.length / 2)), socratic: `Try mentioning concepts like: ${data.keywords.slice(0, 2).join(', ')}.` },
      { name: 'Key Concept 2', words: data.keywords.slice(Math.ceil(data.keywords.length / 2)), socratic: `Also explain how ${data.keywords.slice(-2).join(' or ')} affects the result.` }
    ],
    transferPrompt: 'Quick Transfer Check: Did you identify the root cause rather than just memorizing the final answer?',
    transferOptions: [
      { text: 'A. Yes — I diagnosed the broken step and explained the underlying mechanism.', correct: true },
      { text: 'B. No — I only guessed the final number.', correct: false }
    ]
  };
  if (LEVELS.length > BUILTIN_LEVELS.length) LEVELS.pop();
  LEVELS.push(customLvl);
}

// --- Analytics ---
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
      <div><span class="font-semibold">${lvl.topic}</span> — ${lvl.misconception}</div>
      <span>${mastered.has(i) ? '✓ Mastered' : 'Pending'}</span>
    </div>`).join('');
}

function resetAll() {
  mastered.clear();
  xp = 0; streak = 0; bestStreak = 0;
  Object.keys(stats).forEach(k => stats[k] = 0);
  updateHeaderBadges();
  updateAnalytics();
  switchView('play');
  loadLevel(0);
}

// --- Boot & Check for Shared Custom URL ---
if (location.hash.startsWith('#custom=')) {
  try {
    const raw = location.hash.slice(8);
    const parsed = JSON.parse(decodeURIComponent(escape(atob(raw))));
    addCustomLevelToGame(parsed);
    loadLevel(LEVELS.length - 1);
  } catch (e) {
    loadLevel(0);
  }
} else {
  loadLevel(0);
}
