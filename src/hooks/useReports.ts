import { useState, useEffect } from 'react';
import { Report } from '../types';
import { useAuth } from '../contexts/AuthContext';

export const useReports = () => {
  const [reports, setReports] = useState<Report[]>([]);
  const [loading, setLoading] = useState(true);
  const { user } = useAuth();

  // Mock data for demonstration
  const mockReports: Report[] = [
    {
      id: '1',
      title: 'Large pothole on Main Street',
      description: 'Deep pothole causing vehicle damage near the intersection of Main St and 1st Ave. Multiple cars have been affected.',
      category: 'pothole',
      severity: 'high',
      status: 'in_progress',
      location: {
        lat: 40.7128,
        lng: -74.0060,
        address: 'Main St & 1st Ave, New York, NY'
      },
      images: ['https://images.pexels.com/photos/7599735/pexels-photo-7599735.jpeg'],
      reporter: {
        id: '1',
        name: 'John Smith',
        email: 'john@example.com'
      },
      votes: {
        upvotes: 15,
        downvotes: 2,
        userVotes: {}
      },
      created_at: '2024-01-15T10:30:00Z',
      updated_at: '2024-01-16T09:15:00Z'
    },
    {
      id: '2',
      title: 'Broken streetlight on Oak Avenue',
      description: 'Streetlight has been out for over a week, creating safety concerns for pedestrians at night.',
      category: 'streetlight',
      severity: 'medium',
      status: 'pending',
      location: {
        lat: 40.7589,
        lng: -73.9851,
        address: 'Oak Ave, New York, NY'
      },
      images: [],
      reporter: {
        id: '2',
        name: 'Sarah Johnson',
        email: 'sarah@example.com'
      },
      votes: {
        upvotes: 8,
        downvotes: 0,
        userVotes: {}
      },
      created_at: '2024-01-14T16:45:00Z',
      updated_at: '2024-01-14T16:45:00Z'
    },
    {
      id: '3',
      title: 'Traffic signal malfunction',
      description: 'Traffic light stuck on red in all directions causing major delays during rush hour.',
      category: 'traffic_signal',
      severity: 'critical',
      status: 'resolved',
      location: {
        lat: 40.7505,
        lng: -73.9934,
        address: 'Broadway & 42nd St, New York, NY'
      },
      images: [],
      reporter: {
        id: '3',
        name: 'Mike Davis',
        email: 'mike@example.com'
      },
      votes: {
        upvotes: 25,
        downvotes: 1,
        userVotes: {}
      },
      admin_notes: 'Signal timing reprogrammed and tested. Issue resolved.',
      created_at: '2024-01-12T08:20:00Z',
      updated_at: '2024-01-13T14:30:00Z',
      resolved_at: '2024-01-13T14:30:00Z'
    }
  ];

  useEffect(() => {
    // Simulate API call
    const loadReports = async () => {
      setLoading(true);
      // In a real app, this would be an API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      setReports(mockReports);
      setLoading(false);
    };

    loadReports();
  }, []);

  const addReport = async (reportData: any) => {
    const newReport: Report = {
      id: Date.now().toString(),
      ...reportData,
      status: 'pending' as const,
      reporter: {
        id: user?.id || '1',
        name: user?.name || 'Anonymous',
        email: user?.email || 'anonymous@example.com'
      },
      votes: {
        upvotes: 0,
        downvotes: 0,
        userVotes: {}
      },
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString()
    };

    setReports(prev => [newReport, ...prev]);
    return newReport;
  };

  const updateReport = (reportId: string, updates: Partial<Report>) => {
    setReports(prev => prev.map(report => 
      report.id === reportId 
        ? { ...report, ...updates, updated_at: new Date().toISOString() }
        : report
    ));
  };

  const voteOnReport = (reportId: string, voteType: 'up' | 'down') => {
    if (!user) return;

    setReports(prev => prev.map(report => {
      if (report.id !== reportId) return report;

      const currentVote = report.votes.userVotes[user.id];
      const newUserVotes = { ...report.votes.userVotes };
      let newUpvotes = report.votes.upvotes;
      let newDownvotes = report.votes.downvotes;

      // Remove previous vote if exists
      if (currentVote === 'up') newUpvotes--;
      if (currentVote === 'down') newDownvotes--;

      // Add new vote if different from current
      if (currentVote !== voteType) {
        newUserVotes[user.id] = voteType;
        if (voteType === 'up') newUpvotes++;
        if (voteType === 'down') newDownvotes++;
      } else {
        // Remove vote if same as current
        delete newUserVotes[user.id];
      }

      return {
        ...report,
        votes: {
          upvotes: newUpvotes,
          downvotes: newDownvotes,
          userVotes: newUserVotes
        }
      };
    }));
  };

  return {
    reports,
    loading,
    addReport,
    updateReport,
    voteOnReport
  };
};