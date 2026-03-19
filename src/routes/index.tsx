// ============================================================
// routes/index.tsx
// Equivalente ao Spring Security — protege rotas autenticadas
// PrivateRoute verifica token antes de renderizar (como o filtro JWT)
// ============================================================

import { lazy, Suspense } from 'react';
import { BrowserRouter, Routes, Route, Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { AppLayout } from '../components/layout/AppLayout';
import { LoadingSpinner } from '../components/ui/LoadingSpinner';

// Lazy loading — carrega a página só quando necessário (performance)
const LoginPage       = lazy(() => import('../pages/Login/LoginPage'));
const DashboardPage   = lazy(() => import('../pages/Dashboard/DashboardPage'));
const VoluntariosPage = lazy(() => import('../pages/Voluntarios/VoluntariosPage'));
const EscalasPage     = lazy(() => import('../pages/Escalas/EscalasPage'));

/** Guarda de rota — equivalente ao @PreAuthorize do Spring */
function PrivateRoute() {
  const { isAuthenticated } = useAuth();
  return isAuthenticated ? <Outlet /> : <Navigate to="/login" replace />;
}

export function AppRouter() {
  return (
    <BrowserRouter>
      <Suspense fallback={<LoadingSpinner fullPage />}>
        <Routes>
          {/* Rota pública */}
          <Route path="/login" element={<LoginPage />} />

          {/* Rotas protegidas */}
          <Route element={<PrivateRoute />}>
            <Route element={<AppLayout />}>
              <Route path="/"              element={<Navigate to="/dashboard" replace />} />
              <Route path="/dashboard"     element={<DashboardPage />} />
              <Route path="/voluntarios"   element={<VoluntariosPage />} />
              <Route path="/escalas"       element={<EscalasPage />} />
            </Route>
          </Route>

          {/* Fallback */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Suspense>
    </BrowserRouter>
  );
}
