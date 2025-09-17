import React from 'react';
import { MapPin, User, LogOut, Shield } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';

interface HeaderProps {
  currentView: 'map' | 'report' | 'admin';
  onViewChange: (view: 'map' | 'report' | 'admin') => void;
}

export const Header: React.FC<HeaderProps> = ({ currentView, onViewChange }) => {
  const { user, logout } = useAuth();

  return (
    <header className="bg-white shadow-lg border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center">
            <div className="flex items-center space-x-3">
              <div className="bg-blue-600 p-2 rounded-lg">
                <MapPin className="h-6 w-6 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-gray-900">R.A.D.A.R</h1>
                <p className="text-xs text-gray-500">Roadway Anomaly Detection & Reporting</p>
              </div>
            </div>
          </div>

          <nav className="hidden md:flex space-x-1">
            <button
              onClick={() => onViewChange('map')}
              className={`px-4 py-2 rounded-lg transition-all ${
                currentView === 'map'
                  ? 'bg-blue-100 text-blue-700 font-medium'
                  : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
              }`}
            >
              Map View
            </button>
            <button
              onClick={() => onViewChange('report')}
              className={`px-4 py-2 rounded-lg transition-all ${
                currentView === 'report'
                  ? 'bg-orange-100 text-orange-700 font-medium'
                  : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
              }`}
            >
              Report Issue
            </button>
            {user?.role === 'admin' && (
              <button
                onClick={() => onViewChange('admin')}
                className={`px-4 py-2 rounded-lg transition-all ${
                  currentView === 'admin'
                    ? 'bg-purple-100 text-purple-700 font-medium'
                    : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
                }`}
              >
                <Shield className="h-4 w-4 inline mr-2" />
                Admin Panel
              </button>
            )}
          </nav>

          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2 text-sm text-gray-600">
              <User className="h-4 w-4" />
              <span className="hidden sm:inline">{user?.name}</span>
            </div>
            <button
              onClick={logout}
              className="text-gray-600 hover:text-gray-900 p-2 rounded-lg hover:bg-gray-100 transition-all"
              title="Logout"
            >
              <LogOut className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};