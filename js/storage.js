/**
 * ProgressStorage — LocalStorage persistence for مذاكرة IT
 * Saves best score, completion status, attempt count, and last attempt timestamp per session.
 */
(function (global) {
  "use strict";

  const STORAGE_KEY = "mozakara_it_progress_v1";
  let memoryFallback = {};

  function readAll() {
    try {
      const raw = global.localStorage.getItem(STORAGE_KEY);
      if (!raw) return {};
      const parsed = JSON.parse(raw);
      return parsed && typeof parsed === "object" ? parsed : {};
    } catch (err) {
      return { ...memoryFallback };
    }
  }

  function writeAll(data) {
    memoryFallback = { ...data };
    try {
      global.localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
      return true;
    } catch (err) {
      return false;
    }
  }

  const ProgressStorage = {
    getAll() {
      return readAll();
    },

    getSessionProgress(sessionId) {
      const all = readAll();
      return all[sessionId] || null;
    },

    saveAttempt(sessionId, score, totalQuestions) {
      const all = readAll();
      const prev = all[sessionId] || null;
      const percentage = totalQuestions > 0 ? Math.round((score / totalQuestions) * 100) : 0;
      const prevBestScore = prev ? prev.bestScore : -1;
      const isNewRecord = prev ? score > prevBestScore : true;

      const updated = {
        completed: true,
        bestScore: prev ? Math.max(prev.bestScore, score) : score,
        bestPercentage: prev ? Math.max(prev.bestPercentage, percentage) : percentage,
        totalQuestions,
        lastScore: score,
        lastPercentage: percentage,
        attempts: prev ? (prev.attempts || 0) + 1 : 1,
        lastAttemptAt: new Date().toISOString()
      };

      all[sessionId] = updated;
      writeAll(all);

      return { record: updated, isNewRecord };
    },

    clearAll() {
      memoryFallback = {};
      try {
        global.localStorage.removeItem(STORAGE_KEY);
      } catch (err) {
        // Ignore storage restriction errors
      }
    },

    getEssayState(essayId) {
      const key = `${STORAGE_KEY}_essay_${essayId}`;
      try {
        const raw = global.localStorage.getItem(key);
        if (!raw) return { checkedParts: [], draftCode: "" };
        const parsed = JSON.parse(raw);
        return {
          checkedParts: Array.isArray(parsed.checkedParts) ? parsed.checkedParts : [],
          draftCode: typeof parsed.draftCode === "string" ? parsed.draftCode : ""
        };
      } catch (err) {
        return { checkedParts: [], draftCode: "" };
      }
    },

    saveEssayState(essayId, essayState) {
      const key = `${STORAGE_KEY}_essay_${essayId}`;
      try {
        global.localStorage.setItem(key, JSON.stringify(essayState));
      } catch (err) {
        // Ignore storage restriction errors
      }
    },

    formatArabicDate(isoString) {
      if (!isoString) return "";
      try {
        const date = new Date(isoString);
        return new Intl.DateTimeFormat("ar-EG", {
          year: "numeric",
          month: "short",
          day: "numeric",
          hour: "2-digit",
          minute: "2-digit"
        }).format(date);
      } catch (err) {
        return new Date(isoString).toLocaleDateString();
      }
    }
  };

  global.ProgressStorage = ProgressStorage;
})(window);
