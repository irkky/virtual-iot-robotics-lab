export const STORAGE_KEY = 'virtual-iot-robotics-lab-progress-v1';

export const defaultProgress = {
  selectedClass: 5,
  completedLessons: [],
  completedExperiments: [],
  quizAttempts: [],
  recentActivities: [],
};

const uniqueStrings = (value) => Array.isArray(value) ? [...new Set(value.filter((item) => typeof item === 'string'))] : [];

export function normalizeProgress(value) {
  if (!value || typeof value !== 'object') return { ...defaultProgress };
  const parsedClass = Number(value.selectedClass);
  return {
    selectedClass: Number.isInteger(parsedClass) && parsedClass >= 1 && parsedClass <= 9 ? parsedClass : defaultProgress.selectedClass,
    completedLessons: uniqueStrings(value.completedLessons),
    completedExperiments: uniqueStrings(value.completedExperiments),
    quizAttempts: Array.isArray(value.quizAttempts)
      ? value.quizAttempts.filter((attempt) => attempt && typeof attempt.quizId === 'string' && Number.isFinite(attempt.score)).slice(-30)
      : [],
    recentActivities: Array.isArray(value.recentActivities)
      ? value.recentActivities.filter((activity) => activity && typeof activity.label === 'string').slice(0, 12)
      : [],
  };
}

export function loadProgress() {
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    return saved ? normalizeProgress(JSON.parse(saved)) : { ...defaultProgress };
  } catch {
    return { ...defaultProgress };
  }
}

export function saveProgress(progress) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(normalizeProgress(progress)));
    return true;
  } catch {
    return false;
  }
}
