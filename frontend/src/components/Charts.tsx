import React from 'react';
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

// Mock data for charts
const resolutionTrendData = [
  { date: 'Mon', resolved: 12, breached: 2 },
  { date: 'Tue', resolved: 19, breached: 1 },
  { date: 'Wed', resolved: 15, breached: 3 },
  { date: 'Thu', resolved: 25, breached: 2 },
  { date: 'Fri', resolved: 22, breached: 1 },
  { date: 'Sat', resolved: 8, breached: 0 },
  { date: 'Sun', resolved: 5, breached: 1 },
];

const ticketsByCategory = [
  { name: 'Network', value: 45 },
  { name: 'Software', value: 32 },
  { name: 'Hardware', value: 28 },
  { name: 'Database', value: 18 },
  { name: 'Security', value: 12 },
];

export const Charts: React.FC = () => {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
      {/* Resolution Trend Chart */}
      <div className="bg-white p-6 rounded-lg shadow">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Resolution Trend</h3>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={resolutionTrendData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="date" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Line type="monotone" dataKey="resolved" stroke="#3b82f6" name="Resolved" />
            <Line type="monotone" dataKey="breached" stroke="#ef4444" name="SLA Breached" />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* Tickets by Category Chart */}
      <div className="bg-white p-6 rounded-lg shadow">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Tickets by Category</h3>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={ticketsByCategory}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="name" />
            <YAxis />
            <Tooltip />
            <Bar dataKey="value" fill="#8b5cf6" name="Tickets" />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default Charts;
