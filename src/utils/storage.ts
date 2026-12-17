import { SavedProgress } from '../types/economy';

const STORAGE_KEY = 'economy_inside_progress_v1';

export function loadProgress(): SavedProgress | null {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as SavedProgress;
    if (
      (parsed.episodeId === 'ep1' || parsed.episodeId === 'ep2') &&
      typeof parsed.storyIndex === 'number' &&
      parsed.storyIndex >= 0 &&
      parsed.storyIndex <= 6 &&
      typeof parsed.stepIndex === 'number' &&
      parsed.stepIndex >= 0 &&
      parsed.stepIndex <= 4
    ) {
      return parsed;
    }
    return null;
  } catch {
    return null;
  }
}

export function saveProgress(progress: Omit<SavedProgress, 'updatedAt'>): void {
  try {
    const payload: SavedProgress = {
      ...progress,
      updatedAt: Date.now(),
    };
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
  } catch {
    // Ignore storage quota errors in restricted iframe environments
  }
}

export function clearProgress(): void {
  try {
    window.localStorage.removeItem(STORAGE_KEY);
  } catch {
    // Ignore
  }
}
