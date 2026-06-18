import React from 'react';
import { Alert } from '../types';
import { AlertCircle, AlertTriangle, Info } from 'lucide-react';

interface AlertsWidgetProps {
  alerts: Alert[];
  loading?: boolean;
}

const getSeverityIcon = (severity: string) => {
  switch (severity) {
    case 'critical':
      return <AlertCircle className="w-5 h-5 text-red-500" />;
    case 'warning':
      return <AlertTriangle className="w-5 h-5 text-yellow-500" />;
    default:
      return <Info className="w-5 h-5 text-blue-500" />;
  }
};

const getSeverityColor = (severity: string) => {
  switch (severity) {
    case 'critical':
      return 'bg-red-50 border-red-200';
    case 'warning':
      return 'bg-yellow-50 border-yellow-200';
    default:
      return 'bg-blue-50 border-blue-200';
  }
};

export const AlertsWidget: React.FC<AlertsWidgetProps> = ({ alerts, loading }) => {
  if (loading) {
    return <div className="text-center py-8 text-gray-500">Loading alerts...</div>;
  }

  if (!alerts || alerts.length === 0) {
    return (
      <div className="bg-green-50 border border-green-200 p-6 rounded-lg">
        <p className="text-green-800 font-medium">✓ No active alerts</p>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {alerts.slice(0, 5).map((alert) => (
        <div key={alert.id} className={`border p-4 rounded-lg flex gap-3 ${getSeverityColor(alert.severity)}`}>
          <div className="flex-shrink-0">{getSeverityIcon(alert.severity)}</div>
          <div className="flex-1">
            <p className="font-semibold text-gray-900">{alert.alert_type}</p>
            <p className="text-sm text-gray-700 mt-1">{alert.message}</p>
            <p className="text-xs text-gray-500 mt-2">
              {new Date(alert.created_at).toLocaleString()}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
};

export default AlertsWidget;
