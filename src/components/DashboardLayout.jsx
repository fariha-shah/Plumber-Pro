// DashboardLayout Component
// This is the main layout wrapper - contains Sidebar + Header + Page Content
// All dashboard pages are rendered inside this layout via <Outlet />
// Author: Fareeha Shah | TechNexus Internship | 18 May 2026

import { useState } from 'react';
import { NavLink, Outlet } from 'react-router-dom';
import {
  UserCircle,
  CalendarCheck,
  FileText,
  Ticket,
  LogOut,
  Menu,
  X,
} from 'lucide-react';

// Navigation Items
const navItems = [
  {
    to: '/',
    icon: <UserCircle size={20} />,
    label: 'Profile',
  },
  {
    to: '/bookings',
    icon: <CalendarCheck size={20} />,
    label: 'My Bookings',
  },
  {
    to: '/invoices',
    icon: <FileText size={20} />,
    label: 'Invoices',
  },
  {
    to: '/tickets',
    icon: <Ticket size={20} />,
    label: 'Support Tickets',
  },
];

export default function DashboardLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#F1F5F9]">
      {/* ================= MOBILE OVERLAY ================= */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-20 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* ================= SIDEBAR ================= */}
      <aside
        className={`
          fixed top-0 left-0 h-full w-64 bg-[#0F172A] text-white flex flex-col z-30
          transform transition-transform duration-300 ease-in-out
          ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'}
          lg:translate-x-0
        `}
      >
        {/* Logo */}
        <div className="p-6 border-b border-slate-700 flex items-center justify-between">
          <div>
            <h1 className="text-xl font-bold text-[#2563EB] font-poppins">
              🔧 Plumber Pro
            </h1>
            <p className="text-xs text-gray-400 mt-1">Client Dashboard</p>
          </div>

          {/* Close Button (Mobile Only) */}
          <button
            onClick={() => setSidebarOpen(false)}
            className="lg:hidden text-gray-400 hover:text-white"
          >
            <X size={20} />
          </button>
        </div>

        {/* Navigation */}
        <nav className="flex-1 p-4 space-y-2">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              onClick={() => setSidebarOpen(false)}
              className={({ isActive }) =>
                `flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 ${
                  isActive
                    ? 'bg-[#2563EB] text-white font-semibold'
                    : 'text-gray-400 hover:bg-slate-700 hover:text-white'
                }`
              }
            >
              {item.icon}
              {item.label}
            </NavLink>
          ))}
        </nav>

        {/* Logout */}
        <div className="p-4 border-t border-slate-700">
          <button className="flex items-center gap-3 px-4 py-3 w-full text-gray-400 hover:text-red-400 hover:bg-slate-700 rounded-lg transition-all">
            <LogOut size={20} />
            Logout
          </button>
        </div>
      </aside>

      {/* ================= MAIN CONTENT ================= */}
      {/* Desktop par content ko sidebar ke baad shift karne ke liye lg:ml-64 */}
      <div className="flex flex-col min-h-screen lg:ml-64">
        {/* ================= HEADER ================= */}
        <header className="bg-white shadow-sm px-4 md:px-8 py-4 flex items-center justify-between sticky top-0 z-10">
          {/* Left Side */}
          <div className="flex items-center gap-3">
            {/* Hamburger Menu */}
            <button
              onClick={() => setSidebarOpen(true)}
              className="lg:hidden text-[#0F172A] hover:text-[#2563EB]"
            >
              <Menu size={24} />
            </button>

            <h2 className="text-base md:text-lg font-semibold text-gray-700 font-poppins">
              Welcome back, Fareeha 👋
            </h2>
          </div>

          {/* Right Side */}
          <div className="flex items-center gap-3">
            <span className="hidden md:block text-sm text-[#64748B]">
              fareeha@email.com
            </span>

            <div className="w-9 h-9 rounded-full bg-[#2563EB] text-white flex items-center justify-center font-bold">
              F
            </div>
          </div>
        </header>

        {/* ================= PAGE CONTENT ================= */}
        <main className="flex-1 p-4 md:p-6 lg:p-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
