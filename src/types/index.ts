export interface Report {
  id: string;
  title: string;
  description: string;
  category: 'pothole' | 'streetlight' | 'traffic_signal' | 'road_damage' | 'debris' | 'other';
  severity: 'low' | 'medium' | 'high' | 'critical';
  status: 'pending' | 'under_review' | 'in_progress' | 'resolved' | 'rejected';
  location: {
    lat: number;
    lng: number;
    address: string;
  };
  images: string[];
  reporter: {
    id: string;
    name: string;
    email: string;
  };
  votes: {
    upvotes: number;
    downvotes: number;
    userVotes: Record<string, 'up' | 'down'>;
  };
  admin_notes?: string;
  created_at: string;
  updated_at: string;
  resolved_at?: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: 'citizen' | 'admin';
  created_at: string;
}

export interface MapFilters {
  categories: string[];
  severities: string[];
  statuses: string[];
  dateRange: {
    start?: string;
    end?: string;
  };
}