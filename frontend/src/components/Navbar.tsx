import React from 'react';
import { Menu, X, Home, Ticket, Settings, LogOut } from 'lucide-react';

interface NavbarProps {
  onMenuClick?: () => void;
  isMenuOpen?: boolean;
}

export const Navbar: React.FC<NavbarProps> = ({ onMenuClick, isMenuOpen }) => {
  return (
    <nav className="bg-gradient-to-r from-slate-900 to-slate-800 text-white shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-blue-500 rounded-lg flex items-center justify-center font-bold">
              IC
            </div>
            <div>
              <h1 className="text-xl font-bold">OpsCentral</h1>
              <p className="text-xs text-gray-400">IT Operations Center</p>
            </div>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-6">
            <a href="#/" className="hover:text-blue-400 transition">Dashboard</a>
            <a href="#/tickets" className="hover:text-blue-400 transition">Tickets</a>
            <a href="#/users" className="hover:text-blue-400 transition">Users</a>
            <a href="#/reports" className="hover:text-blue-400 transition">Reports</a>
          </div>

          {/* User Menu */}
          <div className="hidden md:flex items-center gap-4">
            <button className="p-2 hover:bg-slate-700 rounded-lg transition">
              <Settings className="w-5 h-5" />
            </button>
            <button className="p-2 hover:bg-slate-700 rounded-lg transition">
              <LogOut className="w-5 h-5" />
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button onClick={onMenuClick} className="md:hidden p-2">
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
