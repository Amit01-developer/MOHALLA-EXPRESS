import { useState } from 'react';
import type { Session } from '../types';

const SESSION_KEY = 'mohalla_session';

export function useSession(): {
  session: Session | null;
  login: (s: Session) => void;
  logout: () => void;
} {
  const [session, setSession] = useState<Session | null>(() => {
    try {
      const raw = localStorage.getItem(SESSION_KEY);
      return raw ? (JSON.parse(raw) as Session) : null;
    } catch {
      return null;
    }
  });

  const login = (s: Session) => {
    localStorage.setItem(SESSION_KEY, JSON.stringify(s));
    setSession(s);
  };

  const logout = () => {
    localStorage.removeItem(SESSION_KEY);
    setSession(null);
  };

  return { session, login, logout };
}
