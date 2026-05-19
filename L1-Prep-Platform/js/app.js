/* ============================================================
   L1 MCQ Preparation Platform - Enhanced App Logic v2
   ============================================================ */

// ---- PROGRESS STORAGE ----
function saveProgress(topicKey, attempted, correct, total) {
  try {
    localStorage.setItem('l1_progress_' + topicKey, JSON.stringify({ attempted, correct, total }));
  } catch(e) {}
}

function getTopicKeyFromUrl() {
  const path = window.location.pathname;
  if (path.includes('linq-ef'))    return 'linq-ef';
  if (path.includes('adonet'))     return 'adonet';
  if (path.includes('csharp'))     return 'csharp';
  if (path.includes('aspnet'))     return 'aspnet';
  if (path.includes('javascript')) return 'js';
  if (path.includes('sql'))        return 'sql';
  if (path.includes('angular'))    return 'angular';
  if (path.includes('testing'))    return 'testing';
  if (path.includes('code-mcq'))   return 'code-mcq';
  if (path.includes('pattern-mcq'))return 'pattern-mcq';
  return null;
}

// ---- DARK MODE ----
function initDarkMode() {
  const saved = localStorage.getItem('l1_darkmode');
  if (saved === 'true') document.body.classList.add('dark');
}
function toggleDarkMode() {
  document.body.classList.toggle('dark');
  localStorage.setItem('l1_darkmode', document.body.classList.contains('dark'));
  const btn = document.getElementById('darkModeBtn');
  if (btn) btn.textContent = document.body.classList.contains('dark') ? '☀️' : '🌙';
}

// ---- FONT SIZE ----
let currentFontSize = parseInt(localStorage.getItem('l1_fontsize') || '16');
function setFontSize(size) {
  currentFontSize = Math.max(12, Math.min(22, size));
  document.documentElement.style.fontSize = currentFontSize + 'px';
  localStorage.setItem('l1_fontsize', currentFontSize);
}
function initFontSize() {
  setFontSize(currentFontSize);
}

// ---- MCQ ENGINE ----
class MCQEngine {
  constructor(questions, containerId) {
    this.questions = questions;
    this.container = document.getElementById(containerId);
    this.topicKey = getTopicKeyFromUrl();
    this.bookmarks = new Set();
    this.streak = 0;
    this.maxStreak = 0;

    // ---- RESTORE saved state from localStorage ----
    const saved = this.loadState();
    if (saved) {
      this.current = saved.current || 0;
      this.score = saved.score || 0;
      this.answered = saved.answered || new Array(questions.length).fill(null);
      this.selectedOptions = saved.selectedOptions || new Array(questions.length).fill(null);
      this.bookmarks = new Set(saved.bookmarks || []);
      this.streak = saved.streak || 0;
      this.maxStreak = saved.maxStreak || 0;
      this.startTime = Date.now() - (saved.elapsed || 0);
    } else {
      this.current = 0;
      this.score = 0;
      this.answered = new Array(questions.length).fill(null);
      this.selectedOptions = new Array(questions.length).fill(null);
      this.startTime = Date.now();
    }

    this.render();
    this.initKeyboard();
  }

  // ---- SAVE full state to localStorage ----
  saveState() {
    if (!this.topicKey) return;
    const state = {
      current: this.current,
      score: this.score,
      answered: this.answered,
      selectedOptions: this.selectedOptions,
      bookmarks: [...this.bookmarks],
      streak: this.streak,
      maxStreak: this.maxStreak,
      elapsed: Date.now() - this.startTime,
      savedAt: Date.now()
    };
    try {
      localStorage.setItem('l1_state_' + this.topicKey, JSON.stringify(state));
      // Also update the summary progress for dashboard
      const attempted = this.answered.filter(a => a !== null).length;
      const correct = this.answered.filter(a => a === 'correct').length;
      saveProgress(this.topicKey, attempted, correct, this.questions.length);
    } catch(e) {}
  }

  // ---- LOAD state from localStorage ----
  loadState() {
    if (!this.topicKey) return null;
    try {
      const raw = localStorage.getItem('l1_state_' + this.topicKey);
      if (!raw) return null;
      const state = JSON.parse(raw);
      // Validate: array lengths must match current question set
      if (!state.answered || state.answered.length !== this.questions.length) return null;
      return state;
    } catch(e) { return null; }
  }

  // ---- CLEAR state for this topic ----
  clearState() {
    if (!this.topicKey) return;
    localStorage.removeItem('l1_state_' + this.topicKey);
    localStorage.removeItem('l1_progress_' + this.topicKey);
  }

  // ---- KEYBOARD SHORTCUTS ----
  initKeyboard() {
    document.addEventListener('keydown', (e) => {
      if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return;
      const isAnswered = this.answered[this.current] !== null;
      switch(e.key) {
        case 'a': case 'A': if (!isAnswered) this.selectOption(0); break;
        case 'b': case 'B': if (!isAnswered) this.selectOption(1); break;
        case 'c': case 'C': if (!isAnswered) this.selectOption(2); break;
        case 'd': case 'D': if (!isAnswered) this.selectOption(3); break;
        case 'ArrowRight': case 'n': case 'N': this.next(); break;
        case 'ArrowLeft':  case 'p': case 'P': this.prev(); break;
        case 'b': case 'B': this.toggleBookmark(); break;
        case 's': case 'S': if (!isAnswered) this.skipQuestion(); break;
      }
    });
  }

  render() {
    if (!this.container) return;
    const q = this.questions[this.current];
    const total = this.questions.length;
    const progress = ((this.current + 1) / total) * 100;
    const isAnswered = this.answered[this.current] !== null;
    const isBookmarked = this.bookmarks.has(this.current);
    const correct = this.answered.filter(a => a === 'correct').length;
    const wrong = this.answered.filter(a => a === 'wrong').length;
    const attempted = this.answered.filter(a => a !== null).length;

    this.container.innerHTML = `
      <div class="mcq-container">
        <!-- HEADER -->
        <div class="mcq-header">
          <div class="mcq-progress-info">
            <span class="q-counter">Q ${this.current + 1} / ${total}</span>
            <div class="progress-bar-wrap">
              <div class="progress-bar-fill" style="width:${progress}%"></div>
            </div>
          </div>
          <div class="mcq-header-right">
            <span class="score-display">✅ ${correct}</span>
            <span class="score-display wrong-score">❌ ${wrong}</span>
            <span class="streak-badge ${this.streak >= 3 ? 'hot' : ''}">🔥 ${this.streak}</span>
            <button class="icon-btn ${isBookmarked ? 'bookmarked' : ''}" onclick="mcqEngine.toggleBookmark()" title="Bookmark (B)">🔖</button>
          </div>
        </div>

        <!-- QUESTION JUMP GRID -->
        <div class="q-jump-bar" id="qJumpBar">
          <div class="q-jump-grid" id="qJumpGrid">
            ${this.questions.map((_, i) => {
              let cls = 'qj';
              if (i === this.current) cls += ' qj-current';
              else if (this.answered[i] === 'correct') cls += ' qj-correct';
              else if (this.answered[i] === 'wrong') cls += ' qj-wrong';
              else if (this.answered[i] === 'skipped') cls += ' qj-skipped';
              if (this.bookmarks.has(i)) cls += ' qj-bookmarked';
              return `<button class="${cls}" onclick="mcqEngine.jumpTo(${i})" title="Q${i+1}">${i+1}</button>`;
            }).join('')}
          </div>
          <div class="q-jump-legend">
            <span class="qj qj-correct" style="pointer-events:none">✓</span> Correct
            <span class="qj qj-wrong" style="pointer-events:none">✗</span> Wrong
            <span class="qj qj-skipped" style="pointer-events:none">–</span> Skipped
            <span class="qj qj-bookmarked" style="pointer-events:none">🔖</span> Bookmarked
          </div>
        </div>

        <!-- BODY -->
        <div class="mcq-body">
          <div class="question-num">
            Q${this.current + 1}
            ${isBookmarked ? '<span class="bookmark-indicator">🔖</span>' : ''}
          </div>
          ${q.code ? `<div class="question-code">${this.formatCode(q.code)}</div>` : ''}
          <div class="question-text">${q.question}</div>

          <div class="keyboard-hint">Press A/B/C/D to select • ←/→ to navigate • S to skip</div>

          <div class="options-list" id="options-list">
            ${q.options.map((opt, i) => `
              <button class="option-btn ${this.getOptionClass(i)}"
                onclick="mcqEngine.selectOption(${i})"
                ${isAnswered ? 'disabled' : ''}
                data-index="${i}">
                <span class="option-label">${String.fromCharCode(65 + i)}</span>
                <span>${opt}</span>
              </button>
            `).join('')}
          </div>

          <div id="explanation-area">
            ${isAnswered ? this.renderExplanation(q, this.selectedOptions[this.current]) : ''}
          </div>
        </div>

        <!-- FOOTER -->
        <div class="mcq-footer">
          <div class="nav-btns">
            <button class="btn btn-secondary" onclick="mcqEngine.prev()" ${this.current === 0 ? 'disabled' : ''}>← Prev</button>
            <button class="btn btn-secondary" onclick="mcqEngine.next()" ${this.current === total - 1 ? 'disabled' : ''}>Next →</button>
          </div>
          <div class="nav-btns">
            <button class="btn btn-secondary" onclick="mcqEngine.showBookmarks()">🔖 ${this.bookmarks.size}</button>
            ${!isAnswered ? `<button class="btn btn-secondary" onclick="mcqEngine.skipQuestion()">Skip</button>` : ''}
            ${this.current === total - 1 ? `<button class="btn btn-success" onclick="mcqEngine.showResults()">🏁 Finish</button>` : ''}
          </div>
        </div>
      </div>
    `;

    // Scroll current Q button into view in jump grid
    setTimeout(() => {
      const cur = document.querySelector('.qj-current');
      if (cur) cur.scrollIntoView({ block: 'nearest', inline: 'center', behavior: 'smooth' });
    }, 50);
  }

  getOptionClass(index) {
    const isAnswered = this.answered[this.current] !== null;
    if (!isAnswered) return '';
    const q = this.questions[this.current];
    const selected = this.selectedOptions[this.current];
    const correctIndex = q.correct;
    if (Array.isArray(correctIndex)) {
      if (correctIndex.includes(index)) return 'correct';
      if (index === selected && !correctIndex.includes(selected)) return 'wrong';
    } else {
      if (index === correctIndex) return 'correct';
      if (index === selected && selected !== correctIndex) return 'wrong';
    }
    return '';
  }

  selectOption(index) {
    if (this.answered[this.current] !== null) return;
    const q = this.questions[this.current];
    this.selectedOptions[this.current] = index;
    const correctIndex = q.correct;
    let isCorrect = Array.isArray(correctIndex) ? correctIndex.includes(index) : index === correctIndex;
    this.answered[this.current] = isCorrect ? 'correct' : 'wrong';

    if (isCorrect) {
      this.score++;
      this.streak++;
      if (this.streak > this.maxStreak) this.maxStreak = this.streak;
      if (this.streak >= 3) this.showStreakToast(this.streak);
    } else {
      this.streak = 0;
    }

    this.saveState();
    this.render();
  }

  skipQuestion() {
    if (this.answered[this.current] !== null) return;
    this.answered[this.current] = 'skipped';
    this.streak = 0;
    this.saveState();
    this.render();
  }

  toggleBookmark() {
    if (this.bookmarks.has(this.current)) {
      this.bookmarks.delete(this.current);
    } else {
      this.bookmarks.add(this.current);
    }
    this.saveState();
    this.render();
  }

  jumpTo(index) {
    this.current = index;
    this.saveState();
    this.render();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  prev() {
    if (this.current > 0) {
      this.current--;
      this.saveState();
      this.render();
      window.scrollTo({top:0});
    }
  }

  next() {
    if (this.current < this.questions.length - 1) {
      this.current++;
      this.saveState();
      this.render();
      window.scrollTo({top:0});
    }
  }

  showStreakToast(streak) {
    const existing = document.getElementById('streakToast');
    if (existing) existing.remove();
    const toast = document.createElement('div');
    toast.id = 'streakToast';
    toast.className = 'streak-toast';
    toast.innerHTML = `🔥 ${streak} in a row! Keep going!`;
    document.body.appendChild(toast);
    setTimeout(() => toast.classList.add('show'), 10);
    setTimeout(() => { toast.classList.remove('show'); setTimeout(() => toast.remove(), 300); }, 2500);
  }

  showBookmarks() {
    if (this.bookmarks.size === 0) {
      alert('No bookmarks yet. Press 🔖 on any question to bookmark it.');
      return;
    }
    const list = [...this.bookmarks].sort((a,b) => a-b);
    const msg = `Bookmarked questions: ${list.map(i => `Q${i+1}`).join(', ')}\n\nClick OK to go to first bookmarked question.`;
    if (confirm(msg)) this.jumpTo(list[0]);
  }

  renderExplanation(q, selectedIndex) {
    const correctIndex = q.correct;
    let isCorrect = Array.isArray(correctIndex) ? correctIndex.includes(selectedIndex) : selectedIndex === correctIndex;
    const headerClass = isCorrect ? 'correct-header' : 'wrong-header';
    const icon = isCorrect ? '✅' : '❌';
    const title = isCorrect ? 'Correct! Well done!' : 'Incorrect — Let\'s learn from this';

    let correctAnswerText = '';
    if (Array.isArray(correctIndex)) {
      correctAnswerText = correctIndex.map(i => `Option ${String.fromCharCode(65+i)}: ${q.options[i]}`).join(', ');
    } else {
      correctAnswerText = `Option ${String.fromCharCode(65+correctIndex)}: ${q.options[correctIndex]}`;
    }

    return `
      <div class="explanation-box">
        <div class="explanation-header ${headerClass}">${icon} ${title}</div>
        <div class="explanation-body">
          ${!isCorrect ? `<div class="correct-answer-highlight">✅ Correct Answer: ${correctAnswerText}</div>` : ''}
          <h4>📖 Explanation</h4>
          <p>${q.explanation || 'The correct answer is shown above.'}</p>
          ${q.whyWrong && q.whyWrong.length ? `<h4>❌ Why Other Options Are Wrong</h4><ul>${q.whyWrong.map(w => `<li>${w}</li>`).join('')}</ul>` : ''}
          ${q.tip ? `<div class="tip-box">💡 <strong>Exam Tip:</strong> ${q.tip}</div>` : ''}
        </div>
      </div>
    `;
  }

  showResults() {
    const total = this.questions.length;
    const correct = this.answered.filter(a => a === 'correct').length;
    const wrong = this.answered.filter(a => a === 'wrong').length;
    const skipped = this.answered.filter(a => a === 'skipped' || a === null).length;
    const pct = Math.round((correct / total) * 100);
    const timeTaken = Math.round((Date.now() - this.startTime) / 1000);
    const mins = Math.floor(timeTaken / 60);
    const secs = timeTaken % 60;

    let grade = '', gradeColor = '';
    if (pct >= 80) { grade = 'Excellent! 🎉'; gradeColor = 'var(--success)'; }
    else if (pct >= 60) { grade = 'Good Job! 👍'; gradeColor = 'var(--primary)'; }
    else if (pct >= 40) { grade = 'Keep Practicing 📚'; gradeColor = 'var(--warning)'; }
    else { grade = 'Needs More Study 💪'; gradeColor = 'var(--danger)'; }

    this.container.innerHTML = `
      <div class="results-panel">
        <div class="results-score-circle">
          <span class="big-num">${pct}%</span>
          <span class="small-lbl">Score</span>
        </div>
        <div class="results-title" style="color:${gradeColor}">${grade}</div>
        <div class="results-subtitle">You scored ${correct} out of ${total} questions</div>
        <div class="results-breakdown">
          <div class="breakdown-item correct"><div class="b-num">${correct}</div><div class="b-lbl">Correct</div></div>
          <div class="breakdown-item wrong"><div class="b-num">${wrong}</div><div class="b-lbl">Wrong</div></div>
          <div class="breakdown-item skipped"><div class="b-num">${skipped}</div><div class="b-lbl">Skipped</div></div>
        </div>
        <div class="results-extra">
          <span>⏱️ Time: ${mins}m ${secs}s</span>
          <span>🔥 Best Streak: ${this.maxStreak}</span>
          <span>📊 Accuracy: ${attempted > 0 ? Math.round((correct/(correct+wrong))*100) : 0}%</span>
        </div>
        <div style="display:flex;gap:1rem;justify-content:center;flex-wrap:wrap;margin-top:1.5rem">
          <button class="btn btn-primary" onclick="mcqEngine.restart()">🔄 Restart</button>
          <button class="btn btn-secondary" onclick="mcqEngine.showReview()">📋 Review Answers</button>
          <button class="btn btn-secondary" onclick="mcqEngine.showWrongOnly()">❌ Review Wrong Only</button>
        </div>
      </div>
    `;

    // Confetti for good scores
    if (pct >= 70) this.showConfetti();
  }

  get attempted() { return this.answered.filter(a => a !== null && a !== 'skipped').length; }

  showConfetti() {
    const colors = ['#2563eb','#16a34a','#f59e0b','#e11d48','#7c3aed'];
    for (let i = 0; i < 80; i++) {
      const el = document.createElement('div');
      el.className = 'confetti-piece';
      el.style.cssText = `
        position:fixed; top:-10px; left:${Math.random()*100}vw;
        width:${6+Math.random()*8}px; height:${6+Math.random()*8}px;
        background:${colors[Math.floor(Math.random()*colors.length)]};
        border-radius:${Math.random()>0.5?'50%':'2px'};
        animation: confettiFall ${1.5+Math.random()*2}s ease-in forwards;
        animation-delay:${Math.random()*0.8}s;
        z-index:9999;
      `;
      document.body.appendChild(el);
      setTimeout(() => el.remove(), 4000);
    }
  }

  showReview() { this._showReviewMode(this.questions.map((_,i) => i)); }
  showWrongOnly() {
    const wrongIdxs = this.answered.map((a,i) => a === 'wrong' ? i : -1).filter(i => i >= 0);
    if (wrongIdxs.length === 0) { alert('No wrong answers! Great job!'); return; }
    this._showReviewMode(wrongIdxs);
  }

  _showReviewMode(indices) {
    let html = `
      <div style="margin-bottom:1rem;display:flex;gap:8px;flex-wrap:wrap;">
        <button class="btn btn-primary" onclick="mcqEngine.restart()">🔄 Restart</button>
        <button class="btn btn-secondary" onclick="mcqEngine.showResults()">📊 Results</button>
      </div>
    `;
    indices.forEach(i => {
      const q = this.questions[i];
      const status = this.answered[i];
      const isCorrect = status === 'correct';
      const headerClass = isCorrect ? 'correct-bg' : (status === 'skipped' ? 'skipped-bg' : 'wrong-bg');
      const icon = isCorrect ? '✅' : (status === 'skipped' ? '⏭️' : '❌');
      html += `
        <div class="review-item">
          <div class="review-item-header ${headerClass}" onclick="toggleReview(${i})">
            ${icon} Q${i+1}: ${q.question.substring(0,80)}${q.question.length>80?'...':''}
          </div>
          <div class="review-item-body" id="review-${i}">
            ${q.code ? `<div class="question-code">${this.formatCode(q.code)}</div>` : ''}
            <p style="font-weight:600;margin-bottom:0.75rem">${q.question}</p>
            <div class="options-list">
              ${q.options.map((opt,j) => {
                const ci = q.correct;
                let cls = Array.isArray(ci) ? (ci.includes(j)?'correct':(j===this.selectedOptions[i]?'wrong':'')) : (j===ci?'correct':(j===this.selectedOptions[i]&&j!==ci?'wrong':''));
                return `<div class="option-btn ${cls}" style="cursor:default"><span class="option-label">${String.fromCharCode(65+j)}</span><span>${opt}</span></div>`;
              }).join('')}
            </div>
            <div class="explanation-box" style="margin-top:1rem">
              <div class="explanation-header ${isCorrect?'correct-header':'wrong-header'}">${isCorrect?'✅ Correct':'❌ Incorrect'}</div>
              <div class="explanation-body">
                <p>${q.explanation || 'See correct answer above.'}</p>
                ${q.tip ? `<div class="tip-box">💡 ${q.tip}</div>` : ''}
              </div>
            </div>
          </div>
        </div>
      `;
    });
    this.container.innerHTML = html;
  }

  restart() {
    this.current = 0;
    this.score = 0;
    this.streak = 0;
    this.maxStreak = 0;
    this.answered = new Array(this.questions.length).fill(null);
    this.selectedOptions = new Array(this.questions.length).fill(null);
    this.bookmarks = new Set();
    this.startTime = Date.now();
    this.clearState();
    this.render();
    window.scrollTo({top:0});
  }

  formatCode(code) {
    const withNewlines = code.replace(/\\n/g, '\n');
    return this.escapeHtml(withNewlines);
  }

  escapeHtml(str) {
    return str.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
  }
}

// ---- TABS ----
function initTabs() {
  document.querySelectorAll('.tab-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const target = btn.dataset.tab;
      document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
      document.querySelectorAll('.tab-panel').forEach(p => p.classList.remove('active'));
      btn.classList.add('active');
      const panel = document.getElementById(target);
      if (panel) panel.classList.add('active');
    });
  });
}

function toggleReview(index) {
  const body = document.getElementById(`review-${index}`);
  if (body) body.classList.toggle('open');
}

let mcqEngine = null;
function initMCQ(questions, containerId) {
  mcqEngine = new MCQEngine(questions, containerId);
}

// ---- DOM READY ----
document.addEventListener('DOMContentLoaded', () => {
  initTabs();
  initDarkMode();
  initFontSize();
});
