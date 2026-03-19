// ============================================================
// App.tsx — raiz da aplicação
// Equivalente ao ApplicationContext do Spring:
// inicializa os Providers (beans globais) e o Router
// ============================================================

import { AuthProvider } from './context/AuthContext';
import { AppRouter } from './routes';

export default function App() {
  return (
    <AuthProvider>
      <AppRouter />
    </AuthProvider>
  );
}
