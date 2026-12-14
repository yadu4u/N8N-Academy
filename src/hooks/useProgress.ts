import { useCallback, useEffect, useState } from 'react';
import { SITE_CONFIG } from '../config/site';

export interface LearningProgress {
  completedModules: string[];
  completedProjectSteps: Record<string, string[]>;
  completedProjects: string[];
  quizScores: Record<string, boolean>;
}

const DEFAULT_PROGRESS: LearningProgress = {
  completedModules: [],
  completedProjectSteps: {},
  completedProjects: [],
  quizScores: {},
};

const STORAGE_KEY = `${SITE_CONFIG.storagePrefix}_progress`;

function loadProgress(): LearningProgress {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_PROGRESS;
    const parsed = JSON.parse(raw) as Partial<LearningProgress>;
    return {
      completedModules: Array.isArray(parsed.completedModules) ? parsed.completedModules : [],
      completedProjectSteps:
        parsed.completedProjectSteps && typeof parsed.completedProjectSteps === 'object'
          ? parsed.completedProjectSteps
          : {},
      completedProjects: Array.isArray(parsed.completedProjects) ? parsed.completedProjects : [],
      quizScores:
        parsed.quizScores && typeof parsed.quizScores === 'object' ? parsed.quizScores : {},
    };
  } catch {
    return DEFAULT_PROGRESS;
  }
}

export function useProgress() {
  const [progress, setProgress] = useState<LearningProgress>(loadProgress);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch {
      // Ignore storage quota errors in restricted browsing modes.
    }
  }, [progress]);

  const toggleModuleComplete = useCallback((moduleId: string) => {
    setProgress((prev) => {
      const exists = prev.completedModules.includes(moduleId);
      return {
        ...prev,
        completedModules: exists
          ? prev.completedModules.filter((id) => id !== moduleId)
          : [...prev.completedModules, moduleId],
      };
    });
  }, []);

  const markQuizPassed = useCallback((moduleId: string, passed: boolean) => {
    setProgress((prev) => ({
      ...prev,
      quizScores: { ...prev.quizScores, [moduleId]: passed },
    }));
  }, []);

  const toggleProjectStep = useCallback((projectSlug: string, stepId: string) => {
    setProgress((prev) => {
      const current = prev.completedProjectSteps[projectSlug] ?? [];
      const exists = current.includes(stepId);
      const nextSteps = exists ? current.filter((id) => id !== stepId) : [...current, stepId];
      return {
        ...prev,
        completedProjectSteps: {
          ...prev.completedProjectSteps,
          [projectSlug]: nextSteps,
        },
      };
    });
  }, []);

  const toggleProjectComplete = useCallback((projectSlug: string) => {
    setProgress((prev) => {
      const exists = prev.completedProjects.includes(projectSlug);
      return {
        ...prev,
        completedProjects: exists
          ? prev.completedProjects.filter((slug) => slug !== projectSlug)
          : [...prev.completedProjects, projectSlug],
      };
    });
  }, []);

  const resetProgress = useCallback(() => {
    setProgress(DEFAULT_PROGRESS);
  }, []);

  return {
    progress,
    toggleModuleComplete,
    markQuizPassed,
    toggleProjectStep,
    toggleProjectComplete,
    resetProgress,
  };
}
