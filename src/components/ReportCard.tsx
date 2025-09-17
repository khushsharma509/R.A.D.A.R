import React from 'react';
import { X, MapPin, Calendar, User, ThumbsUp, ThumbsDown, AlertTriangle } from 'lucide-react';
import { Report } from '../types';

interface ReportCardProps {
  report: Report;
  onClose?: () => void;
  onVote: (reportId: string, type: 'up' | 'down') => void;
}

export const ReportCard: React.FC<ReportCardProps> = ({ report, onClose, onVote }) => {
  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'critical': return 'bg-red-500';
      case 'high': return 'bg-orange-500';
      case 'medium': return 'bg-yellow-500';
      default: return 'bg-gray-500';
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'resolved': return 'text-green-600 bg-green-100';
      case 'in_progress': return 'text-blue-600 bg-blue-100';
      case 'rejected': return 'text-red-600 bg-red-100';
      default: return 'text-orange-600 bg-orange-100';
    }
  };

  return (
    <div className="relative">
      {onClose && (
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 text-gray-400 hover:text-gray-600 z-10"
        >
          <X className="h-5 w-5" />
        </button>
      )}

      <div className="p-6">
        <div className="flex items-start justify-between mb-4">
          <div className="flex-1">
            <div className="flex items-center space-x-3 mb-2">
              <div className={`w-3 h-3 rounded-full ${getSeverityColor(report.severity)}`} />
              <span className="text-xs font-medium text-gray-500 uppercase tracking-wide">
                {report.category.replace('_', ' ')}
              </span>
              <span className={`px-2 py-1 text-xs font-medium rounded-full ${getStatusColor(report.status)}`}>
                {report.status.replace('_', ' ')}
              </span>
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">{report.title}</h3>
          </div>
        </div>

        <p className="text-gray-700 mb-6 leading-relaxed">{report.description}</p>

        {report.images && report.images.length > 0 && (
          <div className="mb-6">
            <h4 className="text-sm font-medium text-gray-700 mb-3">Photos</h4>
            <div className="grid grid-cols-2 gap-3">
              {report.images.map((image, index) => (
                <img
                  key={index}
                  src={image}
                  alt={`Issue photo ${index + 1}`}
                  className="w-full h-32 object-cover rounded-lg"
                />
              ))}
            </div>
          </div>
        )}

        <div className="space-y-4 mb-6">
          <div className="flex items-center space-x-2 text-gray-600">
            <MapPin className="h-4 w-4" />
            <span className="text-sm">{report.location.address}</span>
          </div>
          
          <div className="flex items-center space-x-2 text-gray-600">
            <Calendar className="h-4 w-4" />
            <span className="text-sm">
              Reported {new Date(report.created_at).toLocaleDateString()}
            </span>
          </div>
          
          <div className="flex items-center space-x-2 text-gray-600">
            <User className="h-4 w-4" />
            <span className="text-sm">By {report.reporter.name}</span>
          </div>
        </div>

        <div className="border-t border-gray-200 pt-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <button
                onClick={() => onVote(report.id, 'up')}
                className="flex items-center space-x-2 px-3 py-2 text-green-600 hover:text-green-700 hover:bg-green-50 rounded-lg transition-all"
              >
                <ThumbsUp className="h-4 w-4" />
                <span className="text-sm font-medium">{report.votes.upvotes}</span>
              </button>
              
              <button
                onClick={() => onVote(report.id, 'down')}
                className="flex items-center space-x-2 px-3 py-2 text-red-600 hover:text-red-700 hover:bg-red-50 rounded-lg transition-all"
              >
                <ThumbsDown className="h-4 w-4" />
                <span className="text-sm font-medium">{report.votes.downvotes}</span>
              </button>
            </div>
            
            <div className="flex items-center space-x-2">
              <AlertTriangle className="h-4 w-4 text-gray-400" />
              <span className="text-sm text-gray-600 capitalize">{report.severity} priority</span>
            </div>
          </div>
        </div>

        {report.admin_notes && (
          <div className="mt-4 p-4 bg-gray-50 rounded-lg">
            <h4 className="text-sm font-medium text-gray-700 mb-2">Admin Notes</h4>
            <p className="text-sm text-gray-600">{report.admin_notes}</p>
          </div>
        )}
      </div>
    </div>
  );
};