import React, { useState } from 'react';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import { Header } from './components/Header';
import { LoginForm } from './components/LoginForm';
import { MapView } from './components/MapView';
import { ReportForm } from './components/ReportForm';
import { AdminDashboard } from './components/AdminDashboard';
import { useReports } from './hooks/useReports';

function AppContent() {
  const { user, loading: authLoading } = useAuth();
  const [currentView, setCurrentView] = useState<'map' | 'report' | 'admin'>('map');
  const { reports, loading: reportsLoading, addReport, updateReport, voteOnReport } = useReports();

  if (authLoading) {
    return (
      <div className="min-h-screen bg-gray-100 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading...</p>
        </div>
      </div>
    );
  }

  if (!user) {
    return <LoginForm />;
  }

  const handleReportSubmit = async (reportData: any) => {
    await addReport(reportData);
    setCurrentView('map');
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header currentView={currentView} onViewChange={setCurrentView} />
      
      <main className="relative">
        {currentView === 'map' && (
          <MapView reports={reports} onVote={voteOnReport} />
        )}
        
        {currentView === 'report' && (
          <div className="py-8">
            <ReportForm onSubmit={handleReportSubmit} />
          </div>
        )}
        
        {currentView === 'admin' && user.role === 'admin' && (
          <AdminDashboard reports={reports} onUpdateReport={updateReport} />
        )}
      </main>
    </div>
  );
}

function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}

export default App;