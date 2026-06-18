import React from 'react';
import { DashboardStats as DashboardStatsType } from '../types';
import { TrendingUp, AlertCircle, Clock, Zap } from 'lucide-react';

interface StatCardProps {
  icon: React.ReactNode;
  label: string;
  value: string | number;
  change?: string;
  trend?: 'up' | 'down';
  color: string;
}

const StatCard: React.FC<StatCardProps> = ({ icon, label, value, change, trend, color }) => {
  return (
    <div className="bg-white p-6 rounded-lg shadow border-l-4" style={{ borderLeftColor: color }}>
      <div className="flex items-center justify-between">
        <div>
          <p className="text-gray-600 text-sm font-medium">{label}</p>
          <p className="text-3xl font-bold text-gray-900 mt-2">{value}</p>
          {change && (
            <p className={`text-sm mt-2 ${trend === 'up' ? 'text-green-600' : 'text-red-600'}`}>
              {trend === 'up' ? '↑' : '↓'} {change}
            </p>
          )}
        </div>
        <div className="text-3xl opacity-20">{icon}</div>
      </div>
    </div>
  );
};

interface DashboardStatsProps {
  stats: DashboardStatsType;
}

export const DashboardStatistics: React.FC<DashboardStatsProps> = ({ stats }) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
      <StatCard
        icon={<AlertCircle />}
        label="Open Tickets"
        value={stats.open_tickets}
        change={`${stats.open_tickets > 5 ? '+' : ''}${Math.floor(Math.random() * 5)}`}
        trend="down"
        color="#3b82f6"
      />
      <StatCard
        icon={<TrendingUp />}
        label="In Progress"
        value={stats.in_progress_tickets}
        change="12%"
        trend="up"
        color="#8b5cf6"
      />
      <StatCard
        icon={<Clock />}
        label="Avg Resolution"
        value={`${stats.avg_resolution_time.toFixed(1)}h`}
        change="8% faster"
        trend="up"
        color="#10b981"
      />
      <StatCard
        icon={<Zap />}
        label="SLA Compliance"
        value={`${stats.sla_compliance.toFixed(1)}%`}
        change="2% improvement"
        trend="up"
        color="#f59e0b"
      />
    </div>
  );
};

export default DashboardStatistics;
