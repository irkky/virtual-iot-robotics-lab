import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { defaultProgress, loadProgress, saveProgress } from '../utils/storage';
import { lessons } from '../data/lessons';
import { experiments } from '../data/experiments';

const ProgressContext = createContext(null);

const nowLabel = () => new Intl.DateTimeFormat('en-IN', { day: 'numeric', month: 'short', hour: 'numeric', minute: '2-digit' }).format(new Date());

export function ProgressProvider({ children }) {
  const [progress, setProgress] = useState(loadProgress);
  const [storageError, setStorageError] = useState(false);

  useEffect(() => {
    setStorageError(!saveProgress(progress));
  }, [progress]);

  const update = (recipe) => setProgress((current) => recipe(current));

  const addActivity = (current, label, type) => [
    { id: `${Date.now()}-${Math.random()}`, label, type, date: nowLabel() },
    ...current.recentActivities,
  ].slice(0, 12);

  const selectClass = (selectedClass) => update((current) => ({ ...current, selectedClass: Number(selectedClass) }));

  const completeLesson = (id, title) => update((current) => {
    if (current.completedLessons.includes(id)) return current;
    return {
      ...current,
      completedLessons: [...current.completedLessons, id],
      recentActivities: addActivity(current, `Completed lesson: ${title}`, 'lesson'),
    };
  });

  const completeExperiment = (id, title) => update((current) => {
    if (current.completedExperiments.includes(id)) return current;
    return {
      ...current,
      completedExperiments: [...current.completedExperiments, id],
      recentActivities: addActivity(current, `Completed experiment: ${title}`, 'experiment'),
    };
  });

  const saveQuizAttempt = (quizId, label, score, total) => update((current) => ({
    ...current,
    quizAttempts: [...current.quizAttempts, { quizId, score, total, date: Date.now() }].slice(-30),
    recentActivities: addActivity(current, `${label} quiz: ${score}/${total}`, 'quiz'),
  }));

  const resetProgress = () => {
    const next = { ...defaultProgress, selectedClass: progress.selectedClass };
    setProgress(next);
  };

  const uniqueQuizzes = new Set(progress.quizAttempts.map((attempt) => attempt.quizId)).size;
  const completedCount = progress.completedLessons.length + progress.completedExperiments.length + uniqueQuizzes;
  const totalActivities = lessons.length + experiments.length + 3;
  const overallPercent = Math.round((completedCount / totalActivities) * 100);

  const value = useMemo(() => ({
    progress, storageError, selectClass, completeLesson, completeExperiment, saveQuizAttempt, resetProgress,
    stats: {
      lessonsCompleted: progress.completedLessons.length,
      experimentsCompleted: progress.completedExperiments.length,
      quizzesAttempted: progress.quizAttempts.length,
      uniqueQuizzes,
      completedCount,
      totalActivities,
      overallPercent,
    },
  }), [progress, storageError, overallPercent, uniqueQuizzes, completedCount]);

  return <ProgressContext.Provider value={value}>{children}</ProgressContext.Provider>;
}

export function useProgress() {
  const value = useContext(ProgressContext);
  if (!value) throw new Error('useProgress must be used inside ProgressProvider');
  return value;
}
