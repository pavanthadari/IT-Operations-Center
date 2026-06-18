// Type definitions
export interface Ticket {
  id: number;
  ticket_number: string;
  title: string;
  description: string;
  priority: 'low' | 'medium' | 'high' | 'critical';
  status: 'open' | 'in_progress' | 'on_hold' | 'resolved' | 'closed';
  category: string;
  assigned_to_id?: number;
  created_at: string;
  updated_at: string;
  resolved_at?: string;
  resolution_time_minutes?: number;
  sla_breached: boolean;
}

export interface User {
  id: number;
  username: string;
  email: string;
  full_name: string;
  is_active: boolean;
  role: 'user' | 'analyst' | 'admin';
  created_at: string;
  updated_at: string;
}

export interface DashboardStats {
  open_tickets: number;
  in_progress_tickets: number;
  resolved_today: number;
  avg_resolution_time: number;
  sla_compliance: number;
  system_health: number;
  critical_alerts: number;
}

export interface Alert {
  id: number;
  alert_type: string;
  severity: 'info' | 'warning' | 'critical';
  message: string;
  is_resolved: boolean;
  created_at: string;
  resolved_at?: string;
}

export interface Metric {
  id: number;
  metric_type: string;
  metric_name: string;
  value: number;
  unit: string;
  resource_id?: string;
  timestamp: string;
}
