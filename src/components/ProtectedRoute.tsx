import React from 'react';
import { Navigate } from 'react-router-dom';
import { useSession } from '../hooks/useSession';
import type { UserRole } from '../types';

const roleHome: Record<UserRole, string> = {
  customer: '/shop',
  shopkeeper: '/kirana',
  delivery: '/delivery',
  admin: '/admin',
};

interface ProtectedRouteProps {
  role: UserRole;
  children: React.ReactNode;
}

export function ProtectedRoute({ role, children }: ProtectedRouteProps) {
  const { session } = useSession();

  if (!session) return <Navigate to="/login" replace />;
  if (session.role !== role) return <Navigate to={roleHome[session.role]} replace />;

  return <>{children}</>;
}
