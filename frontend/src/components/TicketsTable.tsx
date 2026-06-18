import React from 'react';
import { Ticket } from '../types';
import { Badge } from './Badge';

interface TicketsTableProps {
  tickets: Ticket[];
  loading?: boolean;
}

const priorityColors: Record<string, string> = {
  low: '#10b981',
  medium: '#f59e0b',
  high: '#ef4444',
  critical: '#dc2626',
};

const statusColors: Record<string, string> = {
  open: '#3b82f6',
  in_progress: '#8b5cf6',
  on_hold: '#f59e0b',
  resolved: '#10b981',
  closed: '#6b7280',
};

export const TicketsTable: React.FC<TicketsTableProps> = ({ tickets, loading }) => {
  if (loading) {
    return <div className="text-center py-8 text-gray-500">Loading tickets...</div>;
  }

  if (!tickets || tickets.length === 0) {
    return <div className="text-center py-8 text-gray-500">No tickets found</div>;
  }

  return (
    <div className="bg-white rounded-lg shadow overflow-hidden">
      <table className="w-full">
        <thead className="bg-gray-50 border-b border-gray-200">
          <tr>
            <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">Ticket</th>
            <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">Title</th>
            <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">Priority</th>
            <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">Status</th>
            <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">Category</th>
            <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">Created</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-200">
          {tickets.map((ticket) => (
            <tr key={ticket.id} className="hover:bg-gray-50">
              <td className="px-6 py-4 text-sm font-mono text-blue-600">
                {ticket.ticket_number}
              </td>
              <td className="px-6 py-4 text-sm text-gray-900 max-w-xs truncate">
                {ticket.title}
              </td>
              <td className="px-6 py-4 text-sm">
                <Badge
                  text={ticket.priority.toUpperCase()}
                  color={priorityColors[ticket.priority]}
                />
              </td>
              <td className="px-6 py-4 text-sm">
                <Badge
                  text={ticket.status.replace('_', ' ')}
                  color={statusColors[ticket.status]}
                />
              </td>
              <td className="px-6 py-4 text-sm text-gray-600">{ticket.category}</td>
              <td className="px-6 py-4 text-sm text-gray-500">
                {new Date(ticket.created_at).toLocaleDateString()}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default TicketsTable;
