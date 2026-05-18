// Profile Page
// Allows client to view and edit their personal information
// Uses local state for editing - will connect to PUT /api/users/me when backend is ready
// Author: Fareeha Shah | TechNexus Internship | 18 May 2026

import { useState } from 'react';
import { UserCircle, Phone, Mail, MapPin, Edit2, Save, X } from 'lucide-react';

export default function Profile() {
  // State for stored profile data
  const [isEditing, setIsEditing] = useState(false);
  const [profile, setProfile] = useState({
    fullName: 'Fareeha Shah',
    email: 'fareeha@email.com',
    phone: '+92 300 1234567',
    address: 'Lahore, Pakistan',
  });

  // Temporary state used while editing - avoids changing real data until Save is clicked
  const [tempProfile, setTempProfile] = useState({ ...profile });
  // Toggle edit mode on
  const handleEdit = () => {
    setTempProfile({ ...profile });
    setIsEditing(true);
  };
  // Save temp data into real profile state
  const handleSave = () => {
    setProfile({ ...tempProfile });
    setIsEditing(false);
  };
  // Discard changes and exit edit mode
  const handleCancel = () => {
    setIsEditing(false);
  };
  // Update tempProfile as user types
  const handleChange = (e) => {
    setTempProfile({ ...tempProfile, [e.target.name]: e.target.value });
  };

  return (
    <div className="max-w-3xl mx-auto">
      {/* Page Title */}
      <h1 className="text-2xl font-bold font-poppins text-[#0F172A] mb-6">
        My Profile
      </h1>

      {/* Profile Card */}
      <div className="bg-white rounded-2xl shadow-md overflow-hidden">
        {/* Top Banner */}
        <div className="h-28 bg-gradient-to-r from-[#0F172A] to-[#2563EB]" />

        {/* Avatar + Name */}
        <div className="px-8 pb-6">
          <div className="flex items-end justify-between -mt-12 mb-6">
            <div className="w-24 h-24 rounded-full bg-[#2563EB] border-4 border-white flex items-center justify-center shadow-lg">
              <span className="text-4xl font-bold text-white">F</span>
            </div>

            {/* Edit / Save / Cancel Buttons */}
            {!isEditing ? (
              <button
                onClick={handleEdit}
                className="flex items-center gap-2 px-4 py-2 bg-[#2563EB] text-white rounded-lg hover:bg-blue-700 transition"
              >
                <Edit2 size={16} />
                Edit Profile
              </button>
            ) : (
              <div className="flex gap-2">
                <button
                  onClick={handleSave}
                  className="flex items-center gap-2 px-4 py-2 bg-[#10B981] text-white rounded-lg hover:bg-green-600 transition"
                >
                  <Save size={16} />
                  Save
                </button>
                <button
                  onClick={handleCancel}
                  className="flex items-center gap-2 px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition"
                >
                  <X size={16} />
                  Cancel
                </button>
              </div>
            )}
          </div>

          {/* Name Display */}
          <h2 className="text-2xl font-bold font-poppins text-[#0F172A]">
            {profile.fullName}
          </h2>
          <p className="text-[#64748B] text-sm mt-1">Client Account</p>

          <hr className="my-6" />

          {/* Profile Fields */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Full Name */}
            <div>
              <label className="flex items-center gap-2 text-sm font-semibold text-[#64748B] mb-2">
                <UserCircle size={16} className="text-[#2563EB]" />
                Full Name
              </label>
              {isEditing ? (
                <input
                  type="text"
                  name="fullName"
                  value={tempProfile.fullName}
                  onChange={handleChange}
                  className="w-full border border-gray-300 rounded-lg px-4 py-2 text-gray-700 focus:outline-none focus:ring-2 focus:ring-[#2563EB]"
                />
              ) : (
                <p className="text-[#0F172A] bg-[#F1F5F9] px-4 py-2 rounded-lg">
                  {profile.fullName}
                </p>
              )}
            </div>

            {/* Email */}
            <div>
              <label className="flex items-center gap-2 text-sm font-semibold text-[#64748B] mb-2">
                <Mail size={16} className="text-[#2563EB]" />
                Email Address
              </label>
              {isEditing ? (
                <input
                  type="email"
                  name="email"
                  value={tempProfile.email}
                  onChange={handleChange}
                  className="w-full border border-gray-300 rounded-lg px-4 py-2 text-gray-700 focus:outline-none focus:ring-2 focus:ring-[#2563EB]"
                />
              ) : (
                <p className="text-[#0F172A] bg-[#F1F5F9] px-4 py-2 rounded-lg">
                  {profile.email}
                </p>
              )}
            </div>

            {/* Phone */}
            <div>
              <label className="flex items-center gap-2 text-sm font-semibold text-[#64748B] mb-2">
                <Phone size={16} className="text-[#2563EB]" />
                Phone Number
              </label>
              {isEditing ? (
                <input
                  type="text"
                  name="phone"
                  value={tempProfile.phone}
                  onChange={handleChange}
                  className="w-full border border-gray-300 rounded-lg px-4 py-2 text-gray-700 focus:outline-none focus:ring-2 focus:ring-[#2563EB]"
                />
              ) : (
                <p className="text-[#0F172A] bg-[#F1F5F9] px-4 py-2 rounded-lg">
                  {profile.phone}
                </p>
              )}
            </div>

            {/* Address */}
            <div>
              <label className="flex items-center gap-2 text-sm font-semibold text-[#64748B]mb-2">
                <MapPin size={16} className="text-[#2563EB]" />
                Address
              </label>
              {isEditing ? (
                <input
                  type="text"
                  name="address"
                  value={tempProfile.address}
                  onChange={handleChange}
                  className="w-full border border-gray-300 rounded-lg px-4 py-2 text-gray-700 focus:outline-none focus:ring-2 focus:ring-[#2563EB]"
                />
              ) : (
                <p className=" text-[#0F172A] bg-[#F1F5F9] px-4 py-2 rounded-lg">
                  {profile.address}
                </p>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Stats Row */}
      <div className="grid grid-cols-3 gap-4 mt-6">
        {[
          {
            label: 'Total Bookings',
            value: '12',
            color: 'bg-blue-50 text-[#2563EB]',
          },
          {
            label: 'Active Tickets',
            value: '2',
            color: 'bg-yellow-50 text-yellow-600',
          },
          {
            label: 'Invoices',
            value: '8',
            color: 'bg-green-50 text-[#10B981]',
          },
        ].map((stat) => (
          <div
            key={stat.label}
            className={`${stat.color} rounded-2xl p-5 text-center shadow-sm`}
          >
            <p className="text-3xl font-bold">{stat.value}</p>
            <p className="text-sm font-medium mt-1">{stat.label}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
