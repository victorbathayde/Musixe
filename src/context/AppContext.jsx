import React, { createContext, useState, useEffect } from "react";
import { mockUserStats, mockCourses } from "../data/mockData";

export const AppContext = createContext();

export const AppProvider = ({ children }) => {
  const [userStats, setUserStats] = useState(() => {
    const saved = localStorage.getItem("musixe_user_stats");
    if (saved) {
      const parsed = JSON.parse(saved);
      if (parsed.name === "Marcos Vinicius" || parsed.name === "Marcos V.") {
        parsed.name = "Victor";
        localStorage.setItem("musixe_user_stats", JSON.stringify(parsed));
      }
      return parsed;
    }
    return mockUserStats;
  });

  const [completedLessons, setCompletedLessons] = useState(() => {
    const saved = localStorage.getItem("musixe_completed_lessons");
    return saved ? JSON.parse(saved) : ["git-blues-l1"]; // seed with one completed lesson
  });

  const [favorites, setFavorites] = useState(() => {
    const saved = localStorage.getItem("musixe_favorites");
    return saved ? JSON.parse(saved) : ["guitarra-iniciante-blues"]; // seed
  });

  const [annotations, setAnnotations] = useState(() => {
    const saved = localStorage.getItem("musixe_annotations");
    return saved ? JSON.parse(saved) : { "git-blues-l1": "Lembrar de relaxar o pulso nos acordes com sétima." };
  });

  const [qaThreads, setQaThreads] = useState(() => {
    const saved = localStorage.getItem("musixe_qa");
    if (saved) return JSON.parse(saved);

    // Initial state from mockCourses
    const initial = {};
    mockCourses.forEach(course => {
      course.lessons.forEach(lesson => {
        initial[lesson.id] = lesson.qa || [];
      });
    });
    return initial;
  });

  const [activeMetronomeBpm, setActiveMetronomeBpm] = useState(120);
  const [isMetronomePlaying, setIsMetronomePlaying] = useState(false);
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
      const allLessonsCompleted = course.lessons.every(l =>
        l.id === lessonId ? !isCompleted : newCompleted.includes(l.id)
      );
      if (allLessonsCompleted && !isCompleted) {
        // Course newly completed
        addColcheias(500);
      }
    }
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
      author: "Você (Victor)",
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
      theme,
      toggleTheme,
      addColcheias,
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
