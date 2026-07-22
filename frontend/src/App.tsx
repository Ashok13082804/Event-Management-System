import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import { ThemeProvider } from './context/ThemeContext';
import { Navbar } from './components/Navbar';
import { Sidebar } from './components/Sidebar';
import { FloatingAIAssistant } from './components/FloatingAIAssistant';
import { CommandPalette } from './components/CommandPalette';

import { LoginPage } from './pages/LoginPage';
import { SignupPage } from './pages/SignupPage';
import { ForgotPasswordPage } from './pages/ForgotPasswordPage';
import { DashboardPage } from './pages/DashboardPage';
import { EventsPage } from './pages/EventsPage';
import { EventDetailPage } from './pages/EventDetailPage';
import { CreateEventPage } from './pages/CreateEventPage';
import { RegistrationsPage } from './pages/RegistrationsPage';
import { AIAssistantPage } from './pages/AIAssistantPage';
import { AttendancePage } from './pages/AttendancePage';
import { CertificatesPage } from './pages/CertificatesPage';
import { VenuesPage } from './pages/VenuesPage';
import { SponsorsBudgetPage } from './pages/SponsorsBudgetPage';
import { UserManagementPage } from './pages/UserManagementPage';
import { ReportsPage } from './pages/ReportsPage';
import { SettingsPage } from './pages/SettingsPage';

const ProtectedLayout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { user, loading } = useAuth();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [cmdPaletteOpen, setCmdPaletteOpen] = useState(false);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-950 text-slate-100 font-semibold text-sm">
        Authenticating EventPulse AI Session...
      </div>
    );
  }

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100">
      <Navbar
        onOpenCommandPalette={() => setCmdPaletteOpen(true)}
        onToggleSidebar={() => setSidebarOpen(!sidebarOpen)}
      />

      <div className="flex-1 flex overflow-hidden">
        <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />

        <main className="flex-1 p-6 md:p-8 overflow-y-auto max-w-7xl mx-auto w-full">
          {children}
        </main>
      </div>

      <FloatingAIAssistant />
      <CommandPalette isOpen={cmdPaletteOpen} onClose={() => setCmdPaletteOpen(false)} />
    </div>
  );
};

export function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <Router>
          <Routes>
            <Route path="/login" element={<LoginPage />} />
            <Route path="/signup" element={<SignupPage />} />
            <Route path="/forgot-password" element={<ForgotPasswordPage />} />

            <Route path="/" element={<ProtectedLayout><DashboardPage /></ProtectedLayout>} />
            <Route path="/events" element={<ProtectedLayout><EventsPage /></ProtectedLayout>} />
            <Route path="/events/create" element={<ProtectedLayout><CreateEventPage /></ProtectedLayout>} />
            <Route path="/events/:id" element={<ProtectedLayout><EventDetailPage /></ProtectedLayout>} />
            <Route path="/registrations" element={<ProtectedLayout><RegistrationsPage /></ProtectedLayout>} />
            <Route path="/ai-assistant" element={<ProtectedLayout><AIAssistantPage /></ProtectedLayout>} />
            <Route path="/attendance" element={<ProtectedLayout><AttendancePage /></ProtectedLayout>} />
            <Route path="/certificates" element={<ProtectedLayout><CertificatesPage /></ProtectedLayout>} />
            <Route path="/venues" element={<ProtectedLayout><VenuesPage /></ProtectedLayout>} />
            <Route path="/sponsors-budget" element={<ProtectedLayout><SponsorsBudgetPage /></ProtectedLayout>} />
            <Route path="/users" element={<ProtectedLayout><UserManagementPage /></ProtectedLayout>} />
            <Route path="/reports" element={<ProtectedLayout><ReportsPage /></ProtectedLayout>} />
            <Route path="/settings" element={<ProtectedLayout><SettingsPage /></ProtectedLayout>} />
          </Routes>
        </Router>
      </AuthProvider>
    </ThemeProvider>
  );
}

export default App;
