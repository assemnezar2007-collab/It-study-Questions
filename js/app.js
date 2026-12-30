/**
 * مذاكرة IT | IT Study Platform — Generic Session & Quiz Controller
 */
(function () {
  "use strict";

  const OPTION_LETTERS = ["A", "B", "C", "D"];
  const RING_CIRCUMFERENCE = 2 * Math.PI * 58; // r = 58

  // Application State
  const state = {
    currentView: "home", // "home" | "quiz" | "results" | "web-essays"
    activeSession: null,
    activeEssayId: null, // null = cards list, string = specific essay detail
    questionIndex: 0,
    selectedOption: null,
    isConfirmed: false,
    answers: [], // Array of { questionId, selectedIndex, correctIndex, isCorrect }
    reviewFilter: "all",
    lastAttemptMeta: null
  };

  // DOM Elements
  const dom = {
    navLinks: document.getElementById("navLinks"),
    navToggle: document.getElementById("navToggle"),
    navItems: document.querySelectorAll("[data-nav]"),

    homeView: document.getElementById("homeView"),
    quizView: document.getElementById("quizView"),
    resultsView: document.getElementById("resultsView"),
    webEssaysView: document.getElementById("webEssaysView"),
    backFromWebEssaysBtn: document.getElementById("backFromWebEssaysBtn"),
    backFromWebEssaysText: document.getElementById("backFromWebEssaysText"),
    webEssaysTopBadge: document.getElementById("webEssaysTopBadge"),
    webEssaysCountBadge: document.getElementById("webEssaysCountBadge"),
    webEssaysHero: document.getElementById("webEssaysHero"),
    webEssaysContainer: document.getElementById("webEssaysContainer"),

    startStudyingBtn: document.getElementById("startStudyingBtn"),
    heroMetrics: document.getElementById("heroMetrics"),
    overallCompletionText: document.getElementById("overallCompletionText"),
    overallCompletionBar: document.getElementById("overallCompletionBar"),
    resetProgressBtn: document.getElementById("resetProgressBtn"),

    sessionsCountPill: document.getElementById("sessionsCountPill"),
    sessionsGrid: document.getElementById("sessionsGrid"),

    // Quiz elements
    exitQuizBtn: document.getElementById("exitQuizBtn"),
    quizSessionBadge: document.getElementById("quizSessionBadge"),
    quizCounter: document.getElementById("quizCounter"),
    quizProgressBar: document.getElementById("quizProgressBar"),
    quizProgressDots: document.getElementById("quizProgressDots"),
    quizCard: document.getElementById("quizCard"),
    questionCounterLabel: document.getElementById("questionCounterLabel"),
    questionDifficulty: document.getElementById("questionDifficulty"),
    questionText: document.getElementById("questionText"),
    optionsList: document.getElementById("optionsList"),
    selectionHint: document.getElementById("selectionHint"),
    confirmAnswerBtn: document.getElementById("confirmAnswerBtn"),
    nextQuestionBtn: document.getElementById("nextQuestionBtn"),
    nextQuestionBtnText: document.getElementById("nextQuestionBtnText"),

    feedbackPanel: document.getElementById("feedbackPanel"),
    feedbackStatusIcon: document.getElementById("feedbackStatusIcon"),
    feedbackStatusTitle: document.getElementById("feedbackStatusTitle"),
    correctAnswerChip: document.getElementById("correctAnswerChip"),
    explanationArText: document.getElementById("explanationArText"),
    explanationEnText: document.getElementById("explanationEnText"),

    // Results elements
    resultsSessionName: document.getElementById("resultsSessionName"),
    resultsMessage: document.getElementById("resultsMessage"),
    scoreRingFill: document.getElementById("scoreRingFill"),
    resultsPercentage: document.getElementById("resultsPercentage"),
    resultsFraction: document.getElementById("resultsFraction"),
    resultsBestNote: document.getElementById("resultsBestNote"),
    statFinalScore: document.getElementById("statFinalScore"),
    statPercentage: document.getElementById("statPercentage"),
    statCorrectCount: document.getElementById("statCorrectCount"),
    statWrongCount: document.getElementById("statWrongCount"),
    retakeQuizBtn: document.getElementById("retakeQuizBtn"),
    backToSessionsBtn: document.getElementById("backToSessionsBtn"),
    filterPills: document.querySelectorAll(".filter-pill"),
    filterAllCount: document.getElementById("filterAllCount"),
    filterWrongCount: document.getElementById("filterWrongCount"),
    filterCorrectCount: document.getElementById("filterCorrectCount"),
    reviewList: document.getElementById("reviewList")
  };

  /* ========================================================================
     Utilities
     ======================================================================== */

  function escapeHtml(text) {
    return String(text)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  /**
   * Escapes HTML safely, highlights **key terms**, renders *italic*, and renders `inline code`.
   */
  function formatExplanation(text) {
    const safe = escapeHtml(text);
    return safe
      .replace(/`([^`]+)`/g, '<code class="inline-code" dir="ltr">$1</code>')
      .replace(/\*\*(.+?)\*\*/g, '<mark class="term-highlight">$1</mark>')
      .replace(/\*(.+?)\*/g, "<em>$1</em>");
  }

  function getCheckIconSvg() {
    return '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>';
  }

  function getCrossIconSvg() {
    return '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>';
  }

  function getMotivationalMessage(percentage) {
    if (percentage === 100) {
      return "أداء مثالي! إلمام كامل بمحتوى السيشن — استمر على هذا المستوى المتميز.";
    }
    if (percentage >= 80) {
      return "ممتاز جداً! فهمك للمفاهيم قوي، راجع الملاحظات البسيطة لتثبيت الدرجة الكاملة.";
    }
    if (percentage >= 60) {
      return "أداء جيد جداً! لديك أساس سليم، ومراجعة الأسئلة الخاطئة بالشرح سترفع مستواك سريعاً.";
    }
    if (percentage >= 40) {
      return "بداية جيدة للتدريب! اقرأ الشروحات بعناية ثم أعد الاختبار لقياس تحسّنك.";
    }
    return "لا تقلق، هذا هو الهدف من المذاكرة! راجع الشرح بالعربي والإنجليزي لكل سؤال وجرّب مرة أخرى.";
  }

  function switchView(viewName) {
    state.currentView = viewName;
    dom.homeView.classList.toggle("active", viewName === "home");
    dom.quizView.classList.toggle("active", viewName === "quiz");
    dom.resultsView.classList.toggle("active", viewName === "results");
    if (dom.webEssaysView) {
      dom.webEssaysView.classList.toggle("active", viewName === "web-essays");
    }
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function setActiveNavLink(target) {
    document.querySelectorAll(".nav-link").forEach((link) => {
      link.classList.toggle("active", link.dataset.nav === target);
    });
  }

  function confirmLeaveQuizIfNeeded() {
    if (state.currentView !== "quiz") return true;
    const hasProgress = state.answers.length > 0 || state.selectedOption !== null;
    if (!hasProgress) return true;
    return window.confirm("هل تريد الخروج من الاختبار الحالي؟ لن تُحفظ إجابات هذه المحاولة غير المكتملة.");
  }

  /* ========================================================================
     Home View Rendering
     ======================================================================== */

  function renderHome() {
    const sessions = window.SessionRegistry.getAll();
    const progressMap = window.ProgressStorage.getAll();

    // Summary metrics
    let completedCount = 0;
    let totalAttempts = 0;
    let bestPercentSum = 0;

    sessions.forEach((session) => {
      const rec = progressMap[session.id];
      if (rec && rec.completed) {
        completedCount += 1;
        totalAttempts += rec.attempts || 1;
        bestPercentSum += rec.bestPercentage || 0;
      }
    });

    const overallPercent = sessions.length > 0 ? Math.round((completedCount / sessions.length) * 100) : 0;
    const avgBest = completedCount > 0 ? `${Math.round(bestPercentSum / completedCount)}%` : "—";

    dom.heroMetrics.innerHTML = `
      <div class="metric-item">
        <span class="metric-value" dir="ltr">${completedCount} / ${sessions.length}</span>
        <span class="metric-label">سيشنات مكتملة</span>
      </div>
      <div class="metric-item">
        <span class="metric-value" dir="ltr">${avgBest}</span>
        <span class="metric-label">متوسط أعلى درجة</span>
      </div>
      <div class="metric-item">
        <span class="metric-value" dir="ltr">${totalAttempts}</span>
        <span class="metric-label">إجمالي المحاولات</span>
      </div>
    `;

    dom.overallCompletionText.textContent = `${overallPercent}%`;
    dom.overallCompletionBar.style.width = `${overallPercent}%`;
    dom.resetProgressBtn.classList.toggle("hidden", completedCount === 0);

    dom.sessionsCountPill.textContent = `${sessions.length} ${sessions.length === 1 ? "Session" : "Sessions"}`;

    // Render each Session Card independently
    dom.sessionsGrid.innerHTML = sessions
      .map((session) => {
        const rec = progressMap[session.id];
        const isCompleted = Boolean(rec && rec.completed);
        const diff = window.SessionRegistry.getDifficultyBreakdown(session.questions);

        const diffHtml = ["Easy", "Medium", "Hard"]
          .filter((lvl) => diff[lvl] > 0)
          .map((lvl) => `<span class="diff-pill ${lvl.toLowerCase()}">${diff[lvl]} ${lvl}</span>`)
          .join("");

        const progressHtml = isCompleted
          ? `
            <div class="session-progress-box">
              <div class="best-score">
                أعلى نتيجة: <span dir="ltr">${rec.bestScore} / ${session.questions.length} (${rec.bestPercentage}%)</span>
              </div>
              <div class="last-date">
                آخر محاولة: ${escapeHtml(window.ProgressStorage.formatArabicDate(rec.lastAttemptAt))}
              </div>
            </div>
          `
          : `
            <div class="session-progress-box">
              <div class="last-date">لم تقم بحل هذا الاختبار بعد — ابدأ الآن لاختبار مستواك.</div>
            </div>
          `;

        return `
          <article class="session-card" data-session-card="${escapeHtml(session.id)}">
            <div class="session-card-top">
              <span class="session-number" dir="ltr">${escapeHtml(session.badge || `Session 0${session.number}`)}</span>
              <span class="status-badge ${isCompleted ? "completed" : "not-started"}">
                ${isCompleted ? "✓ تم الحل" : "لم يبدأ"}
              </span>
            </div>

            <div class="session-card-body">
              <h3 class="session-title" dir="ltr">${escapeHtml(session.title)}</h3>
              ${session.topic ? `<p class="session-topic">${escapeHtml(session.topic)}</p>` : ""}
              <p class="session-desc">${escapeHtml(session.description || "")}</p>
            </div>

            <div class="session-meta-row">
              <span class="meta-chip">${session.questions.length} ${session.questions.length >= 3 && session.questions.length <= 10 ? "أسئلة" : "سؤال"} MCQ</span>
              ${diffHtml ? `<div class="diff-pills" dir="ltr">${diffHtml}</div>` : ""}
            </div>

            ${progressHtml}

            <div class="session-card-footer">
              <button type="button" class="btn btn-primary" data-start-session="${escapeHtml(session.id)}">
                <span>ابدأ الاختبار</span>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <path d="M19 12H5" />
                  <path d="m12 19-7-7 7-7" />
                </svg>
              </button>
            </div>
          </article>
        `;
      })
      .join("");
  }

  /* ========================================================================
     Quiz Engine
     ======================================================================== */

  function startSession(sessionId) {
    const session = window.SessionRegistry.getById(sessionId);
    if (!session) return;

    state.activeSession = session;
    state.questionIndex = 0;
    state.selectedOption = null;
    state.isConfirmed = false;
    state.answers = [];
    state.reviewFilter = "all";
    state.lastAttemptMeta = null;

    dom.quizSessionBadge.textContent = session.title;
    switchView("quiz");
    renderQuestion();
  }

  function renderProgressDots() {
    const total = state.activeSession.questions.length;
    dom.quizProgressDots.style.gridTemplateColumns = `repeat(${total}, 1fr)`;

    let html = "";
    for (let i = 0; i < total; i += 1) {
      let cls = "step-dot";
      if (state.answers[i]) {
        cls += state.answers[i].isCorrect ? " correct" : " wrong";
      } else if (i === state.questionIndex) {
        cls += " current";
      }
      html += `<span class="${cls}"></span>`;
    }
    dom.quizProgressDots.innerHTML = html;
  }

  function renderQuestion() {
    const session = state.activeSession;
    const total = session.questions.length;
    const q = session.questions[state.questionIndex];

    // Animate card cleanly
    dom.quizCard.classList.remove("question-enter");
    void dom.quizCard.offsetWidth;
    dom.quizCard.classList.add("question-enter");

    // Counters & Progress Bar
    const currentNum = state.questionIndex + 1;
    const labelText = `Question ${currentNum} of ${total}`;
    dom.quizCounter.textContent = labelText;
    dom.questionCounterLabel.textContent = labelText;

    const completedCount = state.answers.length;
    dom.quizProgressBar.style.width = `${Math.round((completedCount / total) * 100)}%`;
    renderProgressDots();

    // Difficulty badge
    if (q.difficulty) {
      dom.questionDifficulty.textContent = q.difficulty;
      dom.questionDifficulty.className = `difficulty-badge ${q.difficulty.toLowerCase()}`;
      dom.questionDifficulty.classList.remove("hidden");
    } else {
      dom.questionDifficulty.classList.add("hidden");
    }

    // Question text (English LTR)
    dom.questionText.textContent = q.question;

    // Render 4 options (unanswered, never revealing correctAnswer!)
    dom.optionsList.innerHTML = q.options
      .map(
        (optText, idx) => `
          <button
            type="button"
            class="option-btn"
            role="radio"
            aria-checked="false"
            data-option-index="${idx}"
          >
            <span class="option-letter">${OPTION_LETTERS[idx]}</span>
            <span class="option-text">${escapeHtml(optText)}</span>
            <span class="option-indicator" aria-hidden="true"></span>
          </button>
        `
      )
      .join("");

    // Reset action bar & hide feedback strictly before confirmation
    state.selectedOption = null;
    state.isConfirmed = false;

    dom.confirmAnswerBtn.disabled = true;
    dom.confirmAnswerBtn.classList.remove("hidden");
    dom.nextQuestionBtn.classList.add("hidden");
    dom.selectionHint.textContent = "اختر إجابة واحدة ثم اضغط على «تأكيد الإجابة»";

    dom.feedbackPanel.classList.add("hidden");
    dom.feedbackPanel.classList.remove("is-correct", "is-wrong");
    dom.explanationArText.innerHTML = "";
    dom.explanationEnText.innerHTML = "";
  }

  function selectOption(optionIndex) {
    // Disallow changing answer once confirmed
    if (state.isConfirmed) return;

    state.selectedOption = optionIndex;
    dom.confirmAnswerBtn.disabled = false;
    dom.selectionHint.textContent = `تم تحديد الاختيار (${OPTION_LETTERS[optionIndex]}) — اضغط «تأكيد الإجابة» للتحقق`;

    const buttons = dom.optionsList.querySelectorAll(".option-btn");
    buttons.forEach((btn, idx) => {
      const isSelected = idx === optionIndex;
      btn.classList.toggle("selected", isSelected);
      btn.setAttribute("aria-checked", isSelected ? "true" : "false");
    });
  }

  function confirmCurrentAnswer() {
    if (state.isConfirmed || state.selectedOption === null) return;

    const session = state.activeSession;
    const total = session.questions.length;
    const q = session.questions[state.questionIndex];
    const selected = state.selectedOption;
    const correct = q.correctAnswer;
    const isCorrect = selected === correct;

    state.isConfirmed = true;
    state.answers.push({
      questionId: q.id,
      questionIndex: state.questionIndex,
      selectedIndex: selected,
      correctIndex: correct,
      isCorrect
    });

    // Lock all options and highlight correct/wrong clearly
    const buttons = dom.optionsList.querySelectorAll(".option-btn");
    buttons.forEach((btn, idx) => {
      btn.disabled = true;
      btn.classList.remove("selected");
      const indicator = btn.querySelector(".option-indicator");

      if (idx === correct) {
        btn.classList.add("correct");
        indicator.innerHTML = getCheckIconSvg();
      } else if (idx === selected && !isCorrect) {
        btn.classList.add("wrong");
        indicator.innerHTML = getCrossIconSvg();
      } else {
        btn.classList.add("dimmed");
      }
    });

    // Update progress bar & dots
    dom.quizProgressBar.style.width = `${Math.round((state.answers.length / total) * 100)}%`;
    renderProgressDots();

    // Show bilingual feedback panel
    dom.feedbackPanel.classList.remove("hidden", "is-correct", "is-wrong");
    dom.feedbackPanel.classList.add(isCorrect ? "is-correct" : "is-wrong");
    dom.feedbackStatusIcon.innerHTML = isCorrect ? getCheckIconSvg() : getCrossIconSvg();
    dom.feedbackStatusTitle.textContent = isCorrect ? "إجابة صحيحة! أحسنت" : "إجابة غير صحيحة";
    dom.correctAnswerChip.textContent = `Correct Answer: ${OPTION_LETTERS[correct]}`;
    dom.explanationArText.innerHTML = formatExplanation(q.explanation_ar);
    dom.explanationEnText.innerHTML = formatExplanation(q.explanation_en);

    // Switch action buttons
    dom.confirmAnswerBtn.classList.add("hidden");
    dom.nextQuestionBtn.classList.remove("hidden");

    const isLast = state.questionIndex === total - 1;
    dom.nextQuestionBtnText.textContent = isLast ? "عرض النتيجة النهائية" : "السؤال التالي";
    dom.selectionHint.textContent = isLast
      ? "تم تأكيد آخر سؤال — اضغط لعرض نتيجتك الكاملة"
      : "اقرأ الشرح ثم انتقل إلى السؤال التالي";
  }

  function advanceQuestion() {
    if (!state.isConfirmed) return;

    const total = state.activeSession.questions.length;
    if (state.questionIndex < total - 1) {
      state.questionIndex += 1;
      renderQuestion();
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else {
      finishSession();
    }
  }

  /* ========================================================================
     Results Dashboard & Review
     ======================================================================== */

  function finishSession() {
    const session = state.activeSession;
    const total = session.questions.length;
    const correctCount = state.answers.filter((a) => a.isCorrect).length;
    const wrongCount = total - correctCount;
    const percentage = Math.round((correctCount / total) * 100);

    // Persist in LocalStorage
    const saved = window.ProgressStorage.saveAttempt(session.id, correctCount, total);
    state.lastAttemptMeta = saved;

    // Populate Results Dashboard
    dom.resultsSessionName.textContent = session.title;
    dom.resultsMessage.textContent = getMotivationalMessage(percentage);
    dom.resultsPercentage.textContent = `${percentage}%`;
    dom.resultsFraction.textContent = `${correctCount} / ${total}`;

    dom.statFinalScore.textContent = `${correctCount} / ${total}`;
    dom.statPercentage.textContent = `${percentage}%`;
    dom.statCorrectCount.textContent = String(correctCount);
    dom.statWrongCount.textContent = String(wrongCount);

    if (saved.isNewRecord && saved.record.attempts > 1) {
      dom.resultsBestNote.textContent = `رقم قياسي جديد! أعلى نتيجة لك: ${saved.record.bestScore} / ${total}`;
    } else {
      dom.resultsBestNote.textContent = `أعلى نتيجة مسجلة لك: ${saved.record.bestScore} / ${total} (${saved.record.bestPercentage}%)`;
    }

    // Filter counts
    dom.filterAllCount.textContent = String(total);
    dom.filterWrongCount.textContent = String(wrongCount);
    dom.filterCorrectCount.textContent = String(correctCount);

    // Reset filter pills to All
    state.reviewFilter = "all";
    dom.filterPills.forEach((pill) => {
      pill.classList.toggle("active", pill.dataset.filter === "all");
    });

    renderReviewList();
    switchView("results");

    // Animate SVG score ring cleanly
    dom.scoreRingFill.style.strokeDasharray = String(RING_CIRCUMFERENCE);
    dom.scoreRingFill.style.strokeDashoffset = String(RING_CIRCUMFERENCE);
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        const offset = RING_CIRCUMFERENCE * (1 - percentage / 100);
        dom.scoreRingFill.style.strokeDashoffset = String(offset);
      });
    });
  }

  function renderReviewList() {
    const session = state.activeSession;
    if (!session) return;

    const filtered = state.answers.filter((entry) => {
      if (state.reviewFilter === "correct") return entry.isCorrect;
      if (state.reviewFilter === "wrong") return !entry.isCorrect;
      return true;
    });

    if (filtered.length === 0) {
      const emptyMsg =
        state.reviewFilter === "wrong"
          ? "لا توجد إجابات خاطئة — أحسنت!"
          : "لا توجد إجابات مطابقة لهذا التصنيف.";
      dom.reviewList.innerHTML = `<div class="review-empty">${emptyMsg}</div>`;
      return;
    }

    dom.reviewList.innerHTML = filtered
      .map((entry) => {
        const q = session.questions[entry.questionIndex];
        const qNum = entry.questionIndex + 1;
        const userLetter = OPTION_LETTERS[entry.selectedIndex];
        const correctLetter = OPTION_LETTERS[entry.correctIndex];
        const userText = q.options[entry.selectedIndex];
        const correctText = q.options[entry.correctIndex];

        const answersHtml = entry.isCorrect
          ? `
            <div class="review-answer-row user-correct">
              <span class="review-answer-label">إجابتك (صحيحة):</span>
              <span class="review-answer-value" dir="ltr">${userLetter}. ${escapeHtml(userText)}</span>
            </div>
          `
          : `
            <div class="review-answer-row user-wrong">
              <span class="review-answer-label">إجابتك:</span>
              <span class="review-answer-value" dir="ltr">${userLetter}. ${escapeHtml(userText)}</span>
            </div>
            <div class="review-answer-row right-answer">
              <span class="review-answer-label">الإجابة الصحيحة:</span>
              <span class="review-answer-value" dir="ltr">${correctLetter}. ${escapeHtml(correctText)}</span>
            </div>
          `;

        return `
          <article class="review-card ${entry.isCorrect ? "is-correct" : "is-wrong"}">
            <div class="review-card-top">
              <div class="review-card-badges">
                <span class="question-label" dir="ltr">Question ${qNum} of ${session.questions.length}</span>
                ${q.difficulty ? `<span class="difficulty-badge ${q.difficulty.toLowerCase()}" dir="ltr">${escapeHtml(q.difficulty)}</span>` : ""}
              </div>
              <span class="review-status-pill ${entry.isCorrect ? "correct" : "wrong"}">
                ${entry.isCorrect ? "✓ إجابة صحيحة" : "✕ إجابة خاطئة"}
              </span>
            </div>

            <p class="review-question" dir="ltr">${escapeHtml(q.question)}</p>

            <div class="review-answers">${answersHtml}</div>

            <details class="review-details" ${entry.isCorrect ? "" : "open"}>
              <summary>عرض / إخفاء الشرح بالعربي والإنجليزي</summary>
              <div class="explanation-grid">
                <div class="explanation-block explanation-ar">
                  <div class="explanation-heading">
                    <span class="lang-tag">عربي</span>
                    <h4>الشرح بالعربي</h4>
                  </div>
                  <p>${formatExplanation(q.explanation_ar)}</p>
                </div>
                <div class="explanation-block explanation-en" dir="ltr">
                  <div class="explanation-heading">
                    <span class="lang-tag">EN</span>
                    <h4>English Explanation</h4>
                  </div>
                  <p>${formatExplanation(q.explanation_en)}</p>
                </div>
              </div>
            </details>
          </article>
        `;
      })
      .join("");
  }

  /* ========================================================================
     Web Programming Essay View (أسئلة برمجة الويب: Cards Grid -> Detail)
     ======================================================================== */

  function renderWebEssayCards(essays) {
    if (dom.backFromWebEssaysText) {
      dom.backFromWebEssaysText.textContent = "العودة للرئيسية";
    }
    if (dom.webEssaysTopBadge) {
      dom.webEssaysTopBadge.textContent = "أسئلة برمجة الويب";
    }
    if (dom.webEssaysCountBadge) {
      dom.webEssaysCountBadge.textContent = `${essays.length} ${essays.length === 1 ? "Essay" : "Essays"}`;
    }
    if (dom.webEssaysHero) {
      dom.webEssaysHero.classList.remove("hidden");
    }

    dom.webEssaysContainer.innerHTML = `
      <div class="essay-cards-grid">
        ${essays
          .map((essay) => {
            const saved = window.ProgressStorage.getEssayState(essay.id);
            const checkedSet = new Set(saved.checkedParts);
            const totalParts = essay.parts.length;
            const doneCount = essay.parts.filter((p) => checkedSet.has(p.id)).length;
            const isFullyDone = totalParts > 0 && doneCount === totalParts;
            const label = essay.cardLabel || `السؤال ${essay.number}`;

            let statusClass = "not-started";
            let statusText = "لم يبدأ";
            if (isFullyDone) {
              statusClass = "completed";
              statusText = `✓ مكتمل (${doneCount}/${totalParts})`;
            } else if (doneCount > 0) {
              statusClass = "in-progress";
              statusText = `تم إنجاز ${doneCount} / ${totalParts}`;
            }

            return `
              <article class="session-card essay-select-card" data-open-essay-card="${escapeHtml(essay.id)}">
                <div class="session-card-top">
                  <span class="session-number">${escapeHtml(label)}</span>
                  <span class="status-badge ${statusClass}">${statusText}</span>
                </div>

                <div class="session-card-body">
                  <p class="session-topic"><span dir="ltr" style="unicode-bidi: isolate;">${escapeHtml(essay.badge)}</span> • ${escapeHtml(essay.level)}</p>
                  <h2 class="essay-select-title">${escapeHtml(essay.title)}</h2>
                  <p class="session-desc">${escapeHtml(essay.cardDescription || essay.scenario)}</p>
                </div>

                <div class="session-meta-row">
                  <span class="meta-chip">${totalParts} أجزاء</span>
                  <span class="meta-chip essay-points-chip">${essay.totalPoints} درجة</span>
                </div>

                <div class="session-card-footer">
                  <button type="button" class="btn btn-primary" data-open-essay="${escapeHtml(essay.id)}">
                    <span>ابدأ ${escapeHtml(label)}</span>
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                      <path d="M19 12H5" />
                      <path d="m12 19-7-7 7-7" />
                    </svg>
                  </button>
                </div>
              </article>
            `;
          })
          .join("")}
      </div>
    `;
  }

  function renderWebEssayDetail(essay) {
    const label = essay.cardLabel || `السؤال ${essay.number}`;
    if (dom.backFromWebEssaysText) {
      dom.backFromWebEssaysText.textContent = "العودة إلى أسئلة برمجة الويب";
    }
    if (dom.webEssaysTopBadge) {
      dom.webEssaysTopBadge.textContent = label;
    }
    if (dom.webEssaysCountBadge) {
      dom.webEssaysCountBadge.textContent = essay.badge;
    }
    if (dom.webEssaysHero) {
      dom.webEssaysHero.classList.add("hidden");
    }

    const saved = window.ProgressStorage.getEssayState(essay.id);
    const checkedSet = new Set(saved.checkedParts);
    const totalParts = essay.parts.length;
    const doneCount = essay.parts.filter((p) => checkedSet.has(p.id)).length;
    const donePercent = totalParts > 0 ? Math.round((doneCount / totalParts) * 100) : 0;
    const initialCode = saved.draftCode ? saved.draftCode : essay.starterTemplate;

    const focusTagsHtml = Array.isArray(essay.focusTags) && essay.focusTags.length > 0
      ? `
          <div class="essay-focus-wrap">
            <span class="essay-focus-label">العناصر المطلوبة في الحل:</span>
            <div class="essay-focus-tags">
              ${essay.focusTags.map((t) => `<span class="essay-tag-chip" dir="ltr">${escapeHtml(t)}</span>`).join("")}
            </div>
          </div>
        `
      : "";

    const partsHtml = essay.parts
      .map((part) => {
        const isChecked = checkedSet.has(part.id);
        const tagsHtml = Array.isArray(part.tags) && part.tags.length > 0
          ? `<div class="part-tags-row" dir="ltr">${part.tags.map((tag) => `<code class="part-tag-pill" dir="ltr">${escapeHtml(tag)}</code>`).join("")}</div>`
          : "";
        const reqsHtml = part.requirements
          .map((req) => `<li>${formatExplanation(req)}</li>`)
          .join("");

        return `
          <div class="essay-part-card ${isChecked ? "part-done" : ""}" data-part-card="${escapeHtml(part.id)}">
            <div class="essay-part-top">
              <label class="part-check-label">
                <input
                  type="checkbox"
                  class="part-checkbox"
                  data-essay-id="${escapeHtml(essay.id)}"
                  data-part-id="${escapeHtml(part.id)}"
                  ${isChecked ? "checked" : ""}
                />
                <span class="part-number-badge">الجزء ${part.number}</span>
                <h3 class="part-title">${escapeHtml(part.title)}</h3>
              </label>
              <span class="part-points-badge">${part.points} درجات</span>
            </div>

            ${tagsHtml}

            <ul class="part-reqs-list">
              ${reqsHtml}
            </ul>
          </div>
        `;
      })
      .join("");

    const tagsTableHtml = essay.tagsSummary
      .map(
        (item) => `
          <div class="tag-ref-item">
            <code class="tag-ref-code" dir="ltr">${escapeHtml(item.tag)}</code>
            <span class="tag-ref-role">${escapeHtml(item.role)}</span>
          </div>
        `
      )
      .join("");

    dom.webEssaysContainer.innerHTML = `
      <article class="essay-card" data-essay-card="${escapeHtml(essay.id)}">
        <div class="essay-card-header">
          <div class="essay-badges">
            <span class="session-number">${escapeHtml(label)}</span>
            <span class="meta-chip" dir="ltr">${escapeHtml(essay.badge)}</span>
            <span class="meta-chip">${escapeHtml(essay.level)}</span>
            <span class="meta-chip essay-points-chip">${essay.totalPoints} درجة · ${totalParts} أجزاء</span>
            ${essay.pdfUrl ? `<a class="meta-chip" href="${escapeHtml(essay.pdfUrl)}" target="_blank" rel="noopener noreferrer" style="color: var(--primary-hover); border: 1px solid var(--primary-border); background: var(--primary-soft);">📄 فتح نسخة PDF</a>` : ""}
          </div>

          <h2 class="essay-title">${escapeHtml(essay.title)}</h2>
          <p class="essay-title-en" dir="ltr">${escapeHtml(essay.titleEn)}</p>
          <p class="essay-scenario">${formatExplanation(essay.scenario)}</p>

          ${focusTagsHtml}
        </div>

        <div class="essay-checklist-progress">
          <div class="summary-progress-meta">
            <span>تقدّمك في تنفيذ أجزاء السؤال (ضع علامة ✓ بعد كتابة كل جزء)</span>
            <strong data-essay-progress-text="${escapeHtml(essay.id)}">${doneCount} / ${totalParts} (${donePercent}%)</strong>
          </div>
          <div class="progress-track">
            <div class="progress-fill" data-essay-progress-bar="${escapeHtml(essay.id)}" style="width: ${donePercent}%;"></div>
          </div>
        </div>

        <div class="essay-parts-list">
          ${partsHtml}
        </div>

        <!-- Student Code Editor & Live Preview -->
        <div class="essay-workspace">
          <div class="essay-workspace-head">
            <div>
              <h3>جرّب كتابة حلك هنا (Code Practice Editor)</h3>
              <p>اكتب كود HTML / CSS الخاص بك ثم اضغط «معاينة الكود» لمشاهدة النتيجة مباشرةً، ويتم حفظ مسوّدتك تلقائياً.</p>
            </div>
            <div class="essay-workspace-actions">
              <button type="button" class="btn btn-primary btn-sm" data-preview-essay="${escapeHtml(essay.id)}">معاينة الكود</button>
              <button type="button" class="btn btn-ghost btn-sm" data-reset-essay-code="${escapeHtml(essay.id)}">إعادة القالب</button>
            </div>
          </div>

          <textarea
            class="essay-code-editor"
            dir="ltr"
            spellcheck="false"
            rows="12"
            aria-label="محرر كتابة كود HTML و CSS"
            data-essay-editor="${escapeHtml(essay.id)}"
          >${escapeHtml(initialCode)}</textarea>

          <div class="essay-preview-box hidden" data-essay-preview-box="${escapeHtml(essay.id)}">
            <div class="essay-preview-bar">
              <span>المعاينة الحية للكود (Live Preview)</span>
              <button type="button" class="text-btn" data-close-preview="${escapeHtml(essay.id)}">إخفاء المعاينة</button>
            </div>
            <iframe
              class="essay-preview-frame"
              sandbox=""
              title="معاينة كود HTML و CSS"
              data-essay-preview-frame="${escapeHtml(essay.id)}"
            ></iframe>
          </div>
        </div>

        <!-- Collapsible Model Solution -->
        <div class="essay-solution-wrap">
          <div class="essay-solution-bar">
            <button
              type="button"
              class="btn btn-secondary"
              data-toggle-solution="${escapeHtml(essay.id)}"
              aria-expanded="false"
            >
              إظهار الحل النموذجي وشرح العناصر
            </button>
            <span class="storage-hint">حاول كتابة الحل بنفسك أولاً قبل إظهار الإجابة النموذجية</span>
          </div>

          <div class="essay-solution-panel hidden" data-solution-panel="${escapeHtml(essay.id)}">
            ${essay.importantNote ? `<div class="essay-note-box"><span>${formatExplanation(essay.importantNote)}</span></div>` : ""}

            <div class="solution-code-header">
              <h4>الحل النموذجي الكامل (Complete Model Solution)</h4>
              <button type="button" class="btn btn-ghost btn-sm" data-copy-solution="${escapeHtml(essay.id)}">نسخ الكود</button>
            </div>
            <pre class="solution-code-block" dir="ltr"><code>${escapeHtml(essay.modelCode)}</code></pre>

            <div class="tags-ref-section">
              <h4>ملخص سريع لأهم العناصر والقواعد المستخدمة</h4>
              <div class="tags-ref-grid">
                ${tagsTableHtml}
              </div>
            </div>
          </div>
        </div>
      </article>
    `;
  }

  function renderWebEssays() {
    if (!dom.webEssaysContainer || !window.WebEssayRegistry) return;
    const essays = window.WebEssayRegistry.getAll();
    if (state.activeEssayId) {
      const selected = window.WebEssayRegistry.getById(state.activeEssayId);
      if (selected) {
        renderWebEssayDetail(selected);
        return;
      }
      state.activeEssayId = null;
    }
    renderWebEssayCards(essays);
  }

  function openWebEssaysView(essayId) {
    if (!confirmLeaveQuizIfNeeded()) return;
    dom.navLinks.classList.remove("open");
    dom.navToggle.setAttribute("aria-expanded", "false");
    state.activeEssayId = essayId || null;
    setActiveNavLink("web-essays");
    renderWebEssays();
    switchView("web-essays");
  }

  /* ========================================================================
     Navigation & Event Binding
     ======================================================================== */

  function navigateHomeSection(target) {
    if (target === "web-essays") {
      openWebEssaysView();
      return;
    }

    if (!confirmLeaveQuizIfNeeded()) return;

    dom.navLinks.classList.remove("open");
    dom.navToggle.setAttribute("aria-expanded", "false");

    renderHome();
    setActiveNavLink(target);

    if (state.currentView !== "home") {
      state.currentView = "home";
      dom.homeView.classList.add("active");
      dom.quizView.classList.remove("active");
      dom.resultsView.classList.remove("active");
      if (dom.webEssaysView) {
        dom.webEssaysView.classList.remove("active");
      }
    }

    requestAnimationFrame(() => {
      if (target === "home") {
        window.scrollTo({ top: 0, behavior: "smooth" });
      } else {
        const el = document.getElementById(target);
        if (el) {
          el.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      }
    });
  }

  function bindEvents() {
    // Navbar links
    dom.navItems.forEach((item) => {
      item.addEventListener("click", (e) => {
        e.preventDefault();
        navigateHomeSection(item.dataset.nav);
      });
    });

    // Mobile navbar toggle
    dom.navToggle.addEventListener("click", () => {
      const isOpen = dom.navLinks.classList.toggle("open");
      dom.navToggle.setAttribute("aria-expanded", isOpen ? "true" : "false");
    });

    // Hero CTA button
    dom.startStudyingBtn.addEventListener("click", () => {
      navigateHomeSection("sessions");
    });

    // Reset progress button
    dom.resetProgressBtn.addEventListener("click", () => {
      if (window.confirm("هل تريد مسح جميع نتائج الاختبارات المحفوظة على هذا الجهاز؟")) {
        window.ProgressStorage.clearAll();
        renderHome();
      }
    });

    // Session card "Start Quiz" delegation
    dom.sessionsGrid.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-start-session]");
      if (!btn) return;
      startSession(btn.dataset.startSession);
    });

    // Quiz option selection delegation
    dom.optionsList.addEventListener("click", (e) => {
      const btn = e.target.closest(".option-btn");
      if (!btn || btn.disabled) return;
      selectOption(Number(btn.dataset.optionIndex));
    });

    // Confirm & Next buttons
    dom.confirmAnswerBtn.addEventListener("click", confirmCurrentAnswer);
    dom.nextQuestionBtn.addEventListener("click", advanceQuestion);

    // Exit quiz back to sessions
    dom.exitQuizBtn.addEventListener("click", () => {
      navigateHomeSection("sessions");
    });

    // Results actions
    dom.retakeQuizBtn.addEventListener("click", () => {
      if (state.activeSession) {
        startSession(state.activeSession.id);
      }
    });

    dom.backToSessionsBtn.addEventListener("click", () => {
      navigateHomeSection("sessions");
    });

    // Review filter pills
    dom.filterPills.forEach((pill) => {
      pill.addEventListener("click", () => {
        state.reviewFilter = pill.dataset.filter;
        dom.filterPills.forEach((p) => p.classList.toggle("active", p === pill));
        renderReviewList();
      });
    });

    // Web Programming Essays view interactions
    if (dom.backFromWebEssaysBtn) {
      dom.backFromWebEssaysBtn.addEventListener("click", () => {
        if (state.activeEssayId) {
          state.activeEssayId = null;
          renderWebEssays();
          window.scrollTo({ top: 0, behavior: "smooth" });
        } else {
          navigateHomeSection("home");
        }
      });
    }

    if (dom.webEssaysContainer) {
      dom.webEssaysContainer.addEventListener("change", (e) => {
        const checkbox = e.target.closest(".part-checkbox");
        if (!checkbox) return;

        const essayId = checkbox.dataset.essayId;
        const partId = checkbox.dataset.partId;
        const essay = window.WebEssayRegistry.getById(essayId);
        if (!essay) return;

        const current = window.ProgressStorage.getEssayState(essayId);
        const set = new Set(current.checkedParts);
        if (checkbox.checked) {
          set.add(partId);
        } else {
          set.delete(partId);
        }
        current.checkedParts = [...set];
        window.ProgressStorage.saveEssayState(essayId, current);

        const card = checkbox.closest(".essay-part-card");
        if (card) card.classList.toggle("part-done", checkbox.checked);

        const total = essay.parts.length;
        const done = essay.parts.filter((p) => set.has(p.id)).length;
        const pct = total > 0 ? Math.round((done / total) * 100) : 0;
        const textEl = dom.webEssaysContainer.querySelector(`[data-essay-progress-text="${essayId}"]`);
        const barEl = dom.webEssaysContainer.querySelector(`[data-essay-progress-bar="${essayId}"]`);
        if (textEl) textEl.textContent = `${done} / ${total} (${pct}%)`;
        if (barEl) barEl.style.width = `${pct}%`;
      });

      dom.webEssaysContainer.addEventListener("input", (e) => {
        const editor = e.target.closest(".essay-code-editor");
        if (!editor) return;
        const essayId = editor.dataset.essayEditor;
        const current = window.ProgressStorage.getEssayState(essayId);
        current.draftCode = editor.value;
        window.ProgressStorage.saveEssayState(essayId, current);
      });

      dom.webEssaysContainer.addEventListener("click", (e) => {
        const openBtn = e.target.closest("[data-open-essay]");
        if (openBtn) {
          state.activeEssayId = openBtn.dataset.openEssay;
          renderWebEssays();
          window.scrollTo({ top: 0, behavior: "smooth" });
          return;
        }

        const previewBtn = e.target.closest("[data-preview-essay]");
        if (previewBtn) {
          const essayId = previewBtn.dataset.previewEssay;
          const editor = dom.webEssaysContainer.querySelector(`[data-essay-editor="${essayId}"]`);
          const box = dom.webEssaysContainer.querySelector(`[data-essay-preview-box="${essayId}"]`);
          const frame = dom.webEssaysContainer.querySelector(`[data-essay-preview-frame="${essayId}"]`);
          if (editor && box && frame) {
            frame.setAttribute("srcdoc", editor.value);
            box.classList.remove("hidden");
          }
          return;
        }

        const closePreviewBtn = e.target.closest("[data-close-preview]");
        if (closePreviewBtn) {
          const essayId = closePreviewBtn.dataset.closePreview;
          const box = dom.webEssaysContainer.querySelector(`[data-essay-preview-box="${essayId}"]`);
          if (box) box.classList.add("hidden");
          return;
        }

        const resetCodeBtn = e.target.closest("[data-reset-essay-code]");
        if (resetCodeBtn) {
          const essayId = resetCodeBtn.dataset.resetEssayCode;
          const essay = window.WebEssayRegistry.getById(essayId);
          const editor = dom.webEssaysContainer.querySelector(`[data-essay-editor="${essayId}"]`);
          if (essay && editor) {
            editor.value = essay.starterTemplate;
            const current = window.ProgressStorage.getEssayState(essayId);
            current.draftCode = "";
            window.ProgressStorage.saveEssayState(essayId, current);
          }
          return;
        }

        const toggleSolBtn = e.target.closest("[data-toggle-solution]");
        if (toggleSolBtn) {
          const essayId = toggleSolBtn.dataset.toggleSolution;
          const panel = dom.webEssaysContainer.querySelector(`[data-solution-panel="${essayId}"]`);
          if (!panel) return;
          const willShow = panel.classList.contains("hidden");
          panel.classList.toggle("hidden", !willShow);
          toggleSolBtn.setAttribute("aria-expanded", willShow ? "true" : "false");
          toggleSolBtn.textContent = willShow
            ? "إخفاء الحل النموذجي وشرح العناصر"
            : "إظهار الحل النموذجي وشرح العناصر";
          return;
        }

        const copySolBtn = e.target.closest("[data-copy-solution]");
        if (copySolBtn) {
          const essayId = copySolBtn.dataset.copySolution;
          const essay = window.WebEssayRegistry.getById(essayId);
          if (!essay) return;
          if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(essay.modelCode).then(() => {
              const prev = copySolBtn.textContent;
              copySolBtn.textContent = "تم النسخ ✓";
              setTimeout(() => {
                copySolBtn.textContent = prev;
              }, 1600);
            });
          }
        }
      });
    }
  }

  // Initialize App
  document.addEventListener("DOMContentLoaded", () => {
    bindEvents();
    renderHome();
  });
})();
