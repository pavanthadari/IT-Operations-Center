import React from 'react';

export const Sidebar: React.FC = () => {
  const menuItems = [
    { label: 'Dashboard', icon: '📊', href: '#/' },
    { label: 'Tickets', icon: '🎫', href: '#/tickets' },
    { label: 'Users', icon: '👥', href: '#/users' },
    { label: 'Reports', icon: '📈', href: '#/reports' },
    { label: 'Settings', icon: '⚙️', href: '#/settings' },
  ];

  return (
    <aside className="hidden lg:block w-64 bg-slate-50 border-r border-gray-200 h-screen sticky top-0">
      <div className="p-6 space-y-4">
        {menuItems.map((item) => (
          <a
            key={item.label}
            href={item.href}
            className="flex items-center gap-3 px-4 py-2 rounded-lg hover:bg-blue-50 text-gray-700 hover:text-blue-600 transition"
          >
            <span className="text-xl">{item.icon}</span>
            <span className="font-medium">{item.label}</span>
          </a>
        ))}
      </div>

      {/* Stats Section */}
      <div className="border-t border-gray-200 p-6 mt-6 space-y-4">
        <h3 className="text-sm font-semibold text-gray-900">Quick Stats</h3>
        <div className="space-y-2 text-sm">
          <div className="flex justify-between">
            <span className="text-gray-600">Active Tickets</span>
            <span className="font-bold text-blue-600">12</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-600">SLA Health</span>
            <span className="font-bold text-green-600">94%</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-600">System Load</span>
            <span className="font-bold text-yellow-600">58%</span>
          </div>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
