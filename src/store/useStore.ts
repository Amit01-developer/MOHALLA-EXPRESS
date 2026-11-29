import { useState, useCallback, useEffect } from 'react';
import { AppState } from '../types';
import { seedInitialData } from '../data/seed';

export const STORAGE_KEY = 'mohalla_express_state';

export function useStore(): [AppState, (updater: (prev: AppState) => AppState) => void] {
  const [state, setState] = useState<AppState>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) return JSON.parse(raw) as AppState;
      const seeded = seedInitialData();
      localStorage.setItem(STORAGE_KEY, JSON.stringify(seeded));
      return seeded;
    } catch {
      return seedInitialData();
    }
  });

  const updateState = useCallback((updater: (prev: AppState) => AppState) => {
    setState(prev => {
      const next = updater(prev);
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
        window.dispatchEvent(new Event('mohalla_state_change'));
      } catch {
        // localStorage write failed — keep in-memory state
      }
      return next;
    });
  }, []);

  useEffect(() => {
    const handler = () => {
      try {
        const raw = localStorage.getItem(STORAGE_KEY);
        if (raw) setState(JSON.parse(raw) as AppState);
      } catch {
        // ignore
      }
    };
    window.addEventListener('mohalla_state_change', handler);
    window.addEventListener('storage', handler);
    return () => {
      window.removeEventListener('mohalla_state_change', handler);
      window.removeEventListener('storage', handler);
    };
  }, []);

  return [state, updateState];
}
