import { AppProvider, useApp } from './context/AppContext';
import LandingPage from './pages/LandingPage';
import AdminDashboard from './pages/AdminDashboard';
import EmployeePortal from './pages/EmployeePortal';

function AppRouter() {
  const { view } = useApp();
  if (view === 'admin') return <AdminDashboard />;
  if (view === 'employee') return <EmployeePortal />;
  return <LandingPage />;
}

export default function App() {
  return (
    <AppProvider>
      <AppRouter />
    </AppProvider>
  );
}
