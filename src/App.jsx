import { useState } from 'react';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import SubscriptionPlanManagement from './pages/SubscriptionPlanManagement';
import PaymentMonitoring from './pages/PaymentMonitoring';
import SupportQueries from './pages/SupportQueries';

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [currentPage, setCurrentPage] = useState('dashboard'); // 'dashboard', 'subscriptions', 'payments', 'support'

  const handleLogin = () => {
    setIsLoggedIn(true);
  };

  const handlePageChange = (page) => {
    setCurrentPage(page);
  };

  if (!isLoggedIn) {
    return <Login onLoginSuccess={handleLogin} />;
  }

  // Render based on current page
  if (currentPage === 'subscriptions') {
  return <SubscriptionPlanManagement activePage={currentPage} onPageChange={handlePageChange} />;
}

if (currentPage === 'payments') {
  return <PaymentMonitoring activePage={currentPage} onPageChange={handlePageChange} />;
}

if (currentPage === 'support') {
  return <SupportQueries activePage={currentPage} onPageChange={handlePageChange} />;
}

return <Dashboard activePage={currentPage} onPageChange={handlePageChange} />;
}
export default App;
