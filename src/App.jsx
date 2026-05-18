// Main App Component - Sets up routing for the entire dashboard
// Author: Fareeha Shah | TechNexus Internship | 18 May 2026

import { BrowserRouter, Routes, Route } from 'react-router-dom';
import DashboardLayout from './components/DashboardLayout';
import Profile from './pages/Profile';
import MyBookings from './pages/MyBookings';
import Invoices from './pages/Invoices';
import SupportTickets from './pages/SupportTickets';

function App() {
  return (
    // BrowserRouter enables client-side routing
    <BrowserRouter>
      <Routes>
        {/* DashboardLayout wraps all pages - contains sidebar + header */}
        <Route path="/" element={<DashboardLayout />}>
          {/* index = default page when visiting "/" */}
          <Route index element={<Profile />} />
          <Route path="bookings" element={<MyBookings />} />
          <Route path="invoices" element={<Invoices />} />
          <Route path="tickets" element={<SupportTickets />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
