/**
 * Session Registry — Central scalable manager for مذاكرة IT
 *
 * لإضافة Session جديدة مستقبلاً (مثل session3.js أو session4.js):
 * 1) أنشئ ملفاً جديداً داخل js/data/ واستدعِ window.SessionRegistry.register({ ... })
 * 2) أضف <script src="js/data/session3.js"></script> في index.html
 * ستظهر السيشن تلقائياً في الصفحة الرئيسية ونظام الاختبارات والنتائج دون أي تعديل على الواجهة.
 */
(function (global) {
  "use strict";

  const sessions = [];

  function validateSession(session) {
    if (!session || typeof session !== "object") {
      throw new Error("Session must be an object.");
    }
    if (!session.id || !session.title || !Array.isArray(session.questions) || session.questions.length === 0) {
      throw new Error("Session requires id, title, and a non-empty questions array.");
    }

    session.questions.forEach((q, idx) => {
      if (
        typeof q.id === "undefined" ||
        typeof q.question !== "string" ||
        !Array.isArray(q.options) ||
        q.options.length !== 4 ||
        typeof q.correctAnswer !== "number" ||
        q.correctAnswer < 0 ||
        q.correctAnswer > 3 ||
        typeof q.explanation_ar !== "string" ||
        typeof q.explanation_en !== "string"
      ) {
        throw new Error(`Invalid question structure at index ${idx} in session "${session.id}".`);
      }
    });
  }

  function getDifficultyBreakdown(questions) {
    const counts = { Easy: 0, Medium: 0, Hard: 0 };
    questions.forEach((q) => {
      if (q.difficulty && Object.prototype.hasOwnProperty.call(counts, q.difficulty)) {
        counts[q.difficulty] += 1;
      }
    });
    return counts;
  }

  const SessionRegistry = {
    register(session) {
      validateSession(session);
      const exists = sessions.some((s) => s.id === session.id);
      if (exists) {
        throw new Error(`Duplicate session id "${session.id}".`);
      }
      sessions.push(Object.freeze({
        ...session,
        questions: session.questions.map((q) => Object.freeze({ ...q, options: [...q.options] }))
      }));
    },

    getAll() {
      return [...sessions].sort((a, b) => (a.number || 0) - (b.number || 0));
    },

    getById(id) {
      return sessions.find((s) => s.id === id) || null;
    },

    getDifficultyBreakdown
  };

  global.SessionRegistry = SessionRegistry;
})(window);
