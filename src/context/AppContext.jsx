import { createContext, useState, useEffect, useCallback } from "react";
import { mockUserStats, mockCourses } from "../data/mockData";

export const AppContext = createContext();

// Dados salvos ilegíveis voltam ao valor inicial em vez de derrubar o app
const loadSaved = (key, fallback) => {
  try {
    return JSON.parse(localStorage.getItem(key)) ?? fallback;
  } catch {
    return fallback;
  }
};

const initialQaThreads = Object.fromEntries(
  mockCourses.flatMap(course => course.lessons.map(lesson => [lesson.id, lesson.qa || []]))
);

export const AppProvider = ({ children }) => {
  const [userStats, setUserStats] = useState(() => {
    const saved = { ...mockUserStats, ...loadSaved("musixe_user_stats", {}) };
    if (saved.name === "Marcos Vinicius" || saved.name === "Marcos V.") {
      saved.name = mockUserStats.name;
    }
    return saved;
  });

  const [completedLessons, setCompletedLessons] = useState(() =>
    loadSaved("musixe_completed_lessons", ["git-blues-l1"]) // seed with one completed lesson
  );

  const [favorites, setFavorites] = useState(() =>
    loadSaved("musixe_favorites", ["git-blues-l1"]) // seed
  );

  const [annotations, setAnnotations] = useState(() =>
    loadSaved("musixe_annotations", { "git-blues-l1": "Lembrar de relaxar o pulso nos acordes com sétima." })
  );

  const [qaThreads, setQaThreads] = useState(() => loadSaved("musixe_qa", initialQaThreads));

  const [toast, setToast] = useState(null);
  const notify = useCallback((message) => setToast({ message }), []);
  const dismissToast = useCallback(() => setToast(null), []);

  const [activeMetronomeBpm, setActiveMetronomeBpm] = useState(120);
  const [isMetronomePlaying, setIsMetronomePlaying] = useState(false);
  const [beatsPerBar, setBeatsPerBar] = useState(4);
  const [rhythmMode, setRhythmMode] = useState("classical"); // "classical" or "sequencer"
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem("musixe_theme") || "dark";
  });

  const toggleTheme = () => {
    setTheme(prev => prev === "dark" ? "light" : "dark");
  };

  useEffect(() => {
    localStorage.setItem("musixe_theme", theme);
    if (theme === "light") {
      document.body.classList.add("light-mode");
    } else {
      document.body.classList.remove("light-mode");
    }
  }, [theme]);

  useEffect(() => {
    localStorage.setItem("musixe_user_stats", JSON.stringify(userStats));
  }, [userStats]);

  useEffect(() => {
    localStorage.setItem("musixe_completed_lessons", JSON.stringify(completedLessons));
  }, [completedLessons]);

  useEffect(() => {
    localStorage.setItem("musixe_favorites", JSON.stringify(favorites));
  }, [favorites]);

  useEffect(() => {
    localStorage.setItem("musixe_annotations", JSON.stringify(annotations));
  }, [annotations]);

  useEffect(() => {
    localStorage.setItem("musixe_qa", JSON.stringify(qaThreads));
  }, [qaThreads]);

  const addColcheias = (amount) => {
    setUserStats(prev => ({
      ...prev,
      colcheias: prev.colcheias + amount
    }));
  };

  const toggleLessonComplete = (lessonId, courseId) => {
    const isCompleted = completedLessons.includes(lessonId);
    let newCompleted;
    if (isCompleted) {
      newCompleted = completedLessons.filter(id => id !== lessonId);
      // Deduct points
      addColcheias(-100);
    } else {
      newCompleted = [...completedLessons, lessonId];
      // Reward points
      addColcheias(100);

      // Trigger achievement logic
      if (newCompleted.length === 1 && !userStats.achievements.find(a => a.id === "badge-01").unlocked) {
        unlockAchievement("badge-01");
      }
    }
    setCompletedLessons(newCompleted);

    // Re-evaluate completed courses
    const course = mockCourses.find(c => c.id === courseId);
    if (course) {
      const isCourseDone = (completed) => course.lessons.every(l => completed.includes(l.id));
      if (isCourseDone(newCompleted)) {
        // Course newly completed
        addColcheias(500);
      } else if (isCourseDone(completedLessons)) {
        // Course no longer complete: take the bonus back
        addColcheias(-500);
      }
    }
  };

  const updateProfile = (changes) => {
    setUserStats(prev => ({ ...prev, ...changes }));
  };

  const toggleFavorite = (id) => {
    setFavorites(prev =>
      prev.includes(id) ? prev.filter(fId => fId !== id) : [...prev, id]
    );
  };

  const saveAnnotation = (lessonId, text) => {
    setAnnotations(prev => ({
      ...prev,
      [lessonId]: text
    }));
  };

  const addQuestion = (lessonId, questionText) => {
    if (!questionText.trim()) return;
    const newQuestion = {
      author: `Você (${userStats.name})`,
      avatar: "https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?auto=format&fit=crop&q=80&w=80&h=80",
      question: questionText,
      answer: null
    };

    setQaThreads(prev => ({
      ...prev,
      [lessonId]: [newQuestion, ...(prev[lessonId] || [])]
    }));

    addColcheias(50); // reward points for engaging
  };

  const unlockAchievement = (badgeId) => {
    setUserStats(prev => ({
      ...prev,
      achievements: prev.achievements.map(a =>
        a.id === badgeId ? { ...a, unlocked: true } : a
      )
    }));
  };

  return (
    <AppContext.Provider value={{
      userStats,
      completedLessons,
      favorites,
      annotations,
      qaThreads,
      activeMetronomeBpm,
      setActiveMetronomeBpm,
      isMetronomePlaying,
      setIsMetronomePlaying,
      beatsPerBar,
      setBeatsPerBar,
      rhythmMode,
      setRhythmMode,
      toast,
      notify,
      dismissToast,
      theme,
      toggleTheme,
      addColcheias,
      updateProfile,
      toggleLessonComplete,
      toggleFavorite,
      saveAnnotation,
      addQuestion,
      unlockAchievement
    }}>
      {children}
    </AppContext.Provider>
  );
};
