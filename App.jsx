import { Toaster } from '@/components/ui/toaster';
import { QueryClientProvider } from '@tanstack/react-query';
import { queryClientInstance } from '@/lib/query-client';
import { BrowserRouter as Router, Route, Routes, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import PageNotFound from './lib/PageNotFound';
import { AuthProvider, useAuth } from '@/lib/AuthContext';
import UserNotRegisteredError from '@/components/UserNotRegisteredError';
import { Toaster as Sonner } from 'sonner';
import ThemeProvider from './lib/ThemeProvider';

// Pages
import Home from './pages/Home';
import Dashboard from './pages/Dashboard';
import InvestPage from './pages/InvestPage';
import InvestDeposit from './pages/InvestDeposit';
import EarningsPage from './pages/EarningsPage';
import WithdrawPage from './pages/WithdrawPage';
import ReferralPage from './pages/ReferralPage';
import AdminPanel from './pages/AdminPanel';
import AdminDeposits from './pages/AdminDeposits';
import AdminWithdrawals from './pages/AdminWithdrawals';
import AdminInvestments from './pages/AdminInvestments';
import AdminUsers from './pages/AdminUsers';
import AdminKyc from './pages/AdminKyc';
import DepositPage from './pages/DepositPage';
import ProfilePage from './pages/ProfilePage';
import SettingsPage from './pages/SettingsPage';
import HistoryPage from './pages/HistoryPage';
import MessagesPage from './pages/MessagesPage';
import AdminMessages from './pages/AdminMessages';
import AdminReferrals from './pages/AdminReferrals';
import PlanCalculator from './pages/PlanCalculator';
import Layout from './components/Layout';

const slideVariants = {
  initial:  { opacity: 0, x: 24 },
  animate:  { opacity: 1, x: 0 },
  exit:     { opacity: 0, x: -24 },
};

const transition = { duration: 0.2, ease: 'easeInOut' };

function AnimatedRoutes() {
  const location = useLocation();
  return (
    <AnimatePresence mode="wait" initial={false}>
      <motion.div
        key={location.pathname}
        variants={slideVariants}
        initial="initial"
        animate="animate"
        exit="exit"
        transition={transition}
        className="w-full h-full"
      >
        <Routes location={location}>
          <Route path="/" element={<Home />} />
          <Route path="/plan-calculator" element={<PlanCalculator />} />
          <Route element={<Layout />}>
            <Route path="/dashboard"        element={<Dashboard />} />
            <Route path="/deposit"          element={<DepositPage />} />
            <Route path="/invest"           element={<InvestPage />} />
            <Route path="/invest/:plan"     element={<InvestDeposit />} />
            <Route path="/earnings"         element={<EarningsPage />} />
            <Route path="/withdraw"         element={<WithdrawPage />} />
            <Route path="/referral"         element={<ReferralPage />} />
            <Route path="/history"          element={<HistoryPage />} />
            <Route path="/admin"               element={<AdminPanel />} />
            <Route path="/admin/deposits"      element={<AdminDeposits />} />
            <Route path="/admin/withdrawals"   element={<AdminWithdrawals />} />
            <Route path="/admin/investments"   element={<AdminInvestments />} />
            <Route path="/admin/users"         element={<AdminUsers />} />
            <Route path="/admin/kyc"           element={<AdminKyc />} />
            <Route path="/admin/messages"      element={<AdminMessages />} />
            <Route path="/admin/referrals"     element={<AdminReferrals />} />
            <Route path="/messages"            element={<MessagesPage />} />
            <Route path="/profile"             element={<ProfilePage />} />
            <Route path="/settings"            element={<SettingsPage />} />
          </Route>
          <Route path="*" element={<PageNotFound />} />
        </Routes>
      </motion.div>
    </AnimatePresence>
  );
}

const AuthenticatedApp = () => {
  const { isLoadingAuth, isLoadingPublicSettings, authError, navigateToLogin } = useAuth();

  if (isLoadingPublicSettings || isLoadingAuth) {
    return (
      <div className="fixed inset-0 flex items-center justify-center bg-background">
        <div className="w-8 h-8 border-4 border-primary/30 border-t-primary rounded-full animate-spin" />
      </div>
    );
  }

  if (authError) {
    if (authError.type === 'user_not_registered') return <UserNotRegisteredError />;
    if (authError.type === 'auth_required') { navigateToLogin(); return null; }
  }

  return <AnimatedRoutes />;
};

function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <QueryClientProvider client={queryClientInstance}>
          <Router>
            <AuthenticatedApp />
          </Router>
          <Toaster />
          <Sonner richColors position="top-center" />
        </QueryClientProvider>
      </AuthProvider>
    </ThemeProvider>
  );
}

export default App;