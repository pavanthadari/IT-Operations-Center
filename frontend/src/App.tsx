import React, { useState, useEffect } from 'react';
import './index.css';
import Navbar from './components/Navbar';
import Sidebar from './components/Sidebar';
import { DashboardStatistics } from './components/DashboardStatistics';
import { Charts } from './components/Charts';
import { TicketsTable } from './components/TicketsTable';
import { AlertsWidget } from './components/AlertsWidget';
import { dashboardAPI, ticketAPI } from './services/api';
import { DashboardStats, Ticket, Alert } from './types';

function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [tickets, setTickets] = useState<Ticket[]>([]);
  const [alerts, setAlerts] = useState<Alert[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        
        // Fetch dashboard stats
        const statsRes = await dashboardAPI.getStats();
        setStats(statsRes.data);

        // Fetch tickets
        const ticketsRes = await ticketAPI.getTickets(0, 10);
        setTickets(ticketsRes.data.tickets);

        // Fetch alerts
        const alertsRes = await dashboardAPI.getAlerts();
        setAlerts(alertsRes.data.alerts);

        setError(null);
      } catch (err: any) {
        console.error('Error fetching data:', err);
        setError('Failed to load dashboard data. Make sure the backend is running.');
        
        // Set mock data for demo
        setStats({
          open_tickets: 12,
          in_progress_tickets: 5,
          resolved_today: 8,
          avg_resolution_time: 4.5,
          sla_compliance: 94.2,
          system_health: 98.5,
          critical_alerts: 2,
        });
      } finally {
        setLoading(false);
      }
    };

    fetchData();

    // Set up refresh interval
    const interval = setInterval(fetchData, 30000); // Refresh every 30 seconds
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navbar */}
      <Navbar onMenuClick={() => setIsMenuOpen(!isMenuOpen)} isMenuOpen={isMenuOpen} />

      <div className="flex">
        {/* Sidebar */}
        <Sidebar />

        {/* Main Content */}
        <main className="flex-1">
          <div className="max-w-7xl mx-auto p-6">
            {/* Header */}
            <div className="mb-8">
              <h2 className="text-3xl font-bold text-gray-900">Dashboard</h2>
              <p className="text-gray-600 mt-2">Welcome to IT Operations Center</p>
              {error && (
                <div className="mt-4 bg-yellow-50 border border-yellow-200 p-4 rounded-lg text-yellow-800">
                  ℹ️ {error}
                </div>
              )}
            </div>

            {/* Statistics */}
            {stats && <DashboardStatistics stats={stats} />}

            {/* Charts */}
            <Charts />

            {/* Active Alerts */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
              <div className="lg:col-span-2">
                <div className="bg-white p-6 rounded-lg shadow">
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">Recent Tickets</h3>
                  <TicketsTable tickets={tickets} loading={loading} />
                </div>
              </div>

              <div className="bg-white p-6 rounded-lg shadow">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Active Alerts</h3>
                <AlertsWidget alerts={alerts} loading={loading} />
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}

export default App;
