import React, { useState } from 'react';
import { Filter, Search, MapPin, Clock, AlertTriangle, CheckCircle, XCircle } from 'lucide-react';
import { Report } from '../types';
import { ReportCard } from './ReportCard';

interface MapViewProps {
  reports: Report[];
  onVote: (reportId: string, type: 'up' | 'down') => void;
}

export const MapView: React.FC<MapViewProps> = ({ reports, onVote }) => {
  const [selectedReport, setSelectedReport] = useState<Report | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [filters, setFilters] = useState({
    status: 'all',
    category: 'all',
    severity: 'all'
  });

  const filteredReports = reports.filter(report => {
    const matchesSearch = report.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         report.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = filters.status === 'all' || report.status === filters.status;
    const matchesCategory = filters.category === 'all' || report.category === filters.category;
    const matchesSeverity = filters.severity === 'all' || report.severity === filters.severity;
    
    return matchesSearch && matchesStatus && matchesCategory && matchesSeverity;
  });

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'resolved': return <CheckCircle className="h-4 w-4 text-green-500" />;
      case 'in_progress': return <Clock className="h-4 w-4 text-blue-500" />;
      case 'rejected': return <XCircle className="h-4 w-4 text-red-500" />;
      default: return <AlertTriangle className="h-4 w-4 text-orange-500" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'resolved': return 'bg-green-100 text-green-800 border-green-200';
      case 'in_progress': return 'bg-blue-100 text-blue-800 border-blue-200';
      case 'rejected': return 'bg-red-100 text-red-800 border-red-200';
      default: return 'bg-orange-100 text-orange-800 border-orange-200';
    }
  };

  return (
    <div className="flex h-[calc(100vh-4rem)]">
      {/* Map Area */}
      <div className="flex-1 relative bg-gray-100">
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center">
            <MapPin className="h-16 w-16 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">Interactive Map</h3>
            <p className="text-gray-600">
              Map integration would display reports as markers with real-time updates
            </p>
          </div>
        </div>

        {/* Search and Filter Bar */}
        <div className="absolute top-4 left-4 right-4 bg-white rounded-lg shadow-lg p-4">
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
              <input
                type="text"
                placeholder="Search reports..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div className="flex gap-2">
              <select
                value={filters.status}
                onChange={(e) => setFilters(prev => ({ ...prev, status: e.target.value }))}
                className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="all">All Status</option>
                <option value="pending">Pending</option>
                <option value="in_progress">In Progress</option>
                <option value="resolved">Resolved</option>
              </select>
              <button className="px-4 py-2 bg-gray-100 hover:bg-gray-200 rounded-lg transition-all">
                <Filter className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Reports Sidebar */}
      <div className="w-96 bg-white border-l border-gray-200 overflow-y-auto">
        <div className="p-4 border-b border-gray-200">
          <h2 className="text-lg font-semibold text-gray-900">
            Reports ({filteredReports.length})
          </h2>
        </div>
        
        <div className="p-4 space-y-4">
          {filteredReports.map(report => (
            <div
              key={report.id}
              className={`p-4 rounded-lg border-2 cursor-pointer transition-all ${
                selectedReport?.id === report.id
                  ? 'border-blue-500 bg-blue-50'
                  : 'border-gray-200 hover:border-gray-300 hover:bg-gray-50'
              }`}
              onClick={() => setSelectedReport(report)}
            >
              <div className="flex items-start justify-between mb-2">
                <h3 className="font-medium text-gray-900 truncate">{report.title}</h3>
                <span className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium border ${getStatusColor(report.status)}`}>
                  {getStatusIcon(report.status)}
                  {report.status.replace('_', ' ')}
                </span>
              </div>
              
              <p className="text-sm text-gray-600 mb-3 line-clamp-2">{report.description}</p>
              
              <div className="flex items-center justify-between text-xs text-gray-500">
                <span className="capitalize">{report.category.replace('_', ' ')}</span>
                <span>{new Date(report.created_at).toLocaleDateString()}</span>
              </div>
              
              <div className="flex items-center justify-between mt-3 pt-3 border-t border-gray-100">
                <div className="flex items-center space-x-4">
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onVote(report.id, 'up');
                    }}
                    className="flex items-center space-x-1 text-green-600 hover:text-green-700"
                  >
                    <span className="text-sm">↑</span>
                    <span className="text-xs">{report.votes.upvotes}</span>
                  </button>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onVote(report.id, 'down');
                    }}
                    className="flex items-center space-x-1 text-red-600 hover:text-red-700"
                  >
                    <span className="text-sm">↓</span>
                    <span className="text-xs">{report.votes.downvotes}</span>
                  </button>
                </div>
                <span className={`px-2 py-1 text-xs rounded-full ${
                  report.severity === 'critical' ? 'bg-red-100 text-red-800' :
                  report.severity === 'high' ? 'bg-orange-100 text-orange-800' :
                  report.severity === 'medium' ? 'bg-yellow-100 text-yellow-800' :
                  'bg-gray-100 text-gray-800'
                }`}>
                  {report.severity}
                </span>
              </div>
            </div>
          ))}
          
          {filteredReports.length === 0 && (
            <div className="text-center py-8">
              <AlertTriangle className="h-12 w-12 text-gray-400 mx-auto mb-4" />
              <p className="text-gray-600">No reports match your filters</p>
            </div>
          )}
        </div>
      </div>

      {/* Report Detail Modal */}
      {selectedReport && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <ReportCard
              report={selectedReport}
              onClose={() => setSelectedReport(null)}
              onVote={onVote}
            />
          </div>
        </div>
      )}
    </div>
  );
};