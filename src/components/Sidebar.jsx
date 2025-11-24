// src/components/Sidebar.jsx
import React from "react";
import { Link } from "react-router-dom";
import {
  LayoutDashboard,
  Users,
  Settings,
  Briefcase,
  Calendar,
  FileText,
  ClipboardList,
  DollarSign,
  FileSpreadsheet,
} from "lucide-react";

const Sidebar = () => {
  return (
    <div className="w-64 h-screen bg-[#200322] text-gray-200 flex flex-col p-5 overflow-y-auto no-scrollbar">
      {/* Logo Section */}
      <div className="flex items-center gap-3 mb-10">
        <div className="w-10 h-10 bg-[#47074b] rounded flex items-center justify-center">
          <span className="text-lg font-bold text-white">EMS</span>
        </div>
        <h1 className="text-xl font-bold text-white">XXX Portal</h1>
      </div>

      {/* Navigation */}
      <nav className="flex flex-col gap-6 text-sm overflow-y-auto">
        {/* Dashboard */}
        <Link
          to="/dashboard"
          className="flex items-center gap-3 hover:bg-[#47074b] px-3 py-2 rounded-lg transition"
        >
          <LayoutDashboard size={18} /> Dashboard
        </Link>

        {/* User Management */}
        <div>
          <p className="font-semibold text-gray-400 mb-2 px-3">User Management</p>
          <Link to="/users" className="flex items-center gap-3 hover:bg-[#47074b] px-3 py-2 rounded-lg">
            <Users size={18} /> Manage Users
          </Link>
          <Link to="/user-settings" className="flex items-center gap-3 hover:bg-[#47074b] px-3 py-2 rounded-lg">
            <Settings size={18} /> User Settings
          </Link>
        </div>

        {/* Employee Management */}
        <div>
          <p className="font-semibold text-gray-400 mb-2 px-3">Employee Management</p>
          <Link to="/employees" className="flex items-center gap-3 hover:bg-[#47074b] px-3 py-2 rounded-lg">
            <Briefcase size={18} /> Manage Employees
          </Link>
          <Link to="/departments" className="flex items-center gap-3 hover:bg-[#47074b] px-3 py-2 rounded-lg">
            <ClipboardList size={18} /> Manage Departments
          </Link>
          <Link to="/designations" className="flex items-center gap-3 hover:bg-[#47074b] px-3 py-2 rounded-lg">
            <ClipboardList size={18} /> Manage Designations
          </Link>
        </div>

        {/* Attendance */}
        <div>
          <p className="font-semibold text-gray-400 mb-2 px-3">Attendance</p>
          <Link to="/schedule" className="flex items-center gap-3 hover:bg-[#47074b] px-3 py-2 rounded-lg">
            <Calendar size={18} /> Schedule
          </Link>
          <Link to="/daily-attendance" className="flex items-center gap-3 hover:bg-[#47074b] px-3 py-2 rounded-lg">
            <ClipboardList size={18} /> Daily Attendance
          </Link>
          <Link to="/sheet-report" className="flex items-center gap-3 hover:bg-[#47074b] px-3 py-2 rounded-lg">
            <FileSpreadsheet size={18} /> Sheet Report
          </Link>
        </div>

        {/* Leave Management */}
        <div>
          <p className="font-semibold text-gray-400 mb-2 px-3">Leave Management</p>
          <Link to="/leaves" className="flex items-center gap-3 hover:bg-[#47074b] px-3 py-2 rounded-lg">
            <FileText size={18} /> Manage Leaves
          </Link>
        </div>

        {/* Loan Management */}
        <div>
          <p className="font-semibold text-gray-400 mb-2 px-3">Loan Management</p>
          <Link to="/loans" className="flex items-center gap-3 hover:bg-[#47074b] px-3 py-2 rounded-lg">
            <DollarSign size={18} /> Manage Loans
          </Link>
        </div>

        {/* Payroll Management */}
        <div>
          <p className="font-semibold text-gray-400 mb-2 px-3">Payroll Management</p>
          <Link to="/payroll" className="flex items-center gap-3 hover:bg-[#47074b] px-3 py-2 rounded-lg">
            <DollarSign size={18} /> Manage Payroll
          </Link>
          <Link to="/salary-slips" className="flex items-center gap-3 hover:bg-[#47074b] px-3 py-2 rounded-lg">
            <FileText size={18} /> Salary Slips
          </Link>
        </div>
      </nav>
    </div>
  );
};

export default Sidebar;
