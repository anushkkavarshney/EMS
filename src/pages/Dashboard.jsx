// src/pages/Dashboard.jsx
import React from "react";

const Dashboard = () => {
  return (
    <div className="p-6 w-full">
      {/* Page Heading */}
      <h2 className="text-2xl font-bold mb-6">Task Assignment Dashboard</h2>
      <p className="text-gray-600 mb-8">
        Manage and assign tasks to your team members
      </p>

      {/* Stats Section */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        {/* Total Tasks */}
        <div className="bg-white shadow rounded-lg p-5">
          <h3 className="text-lg font-semibold">Total Tasks</h3>
          <p className="text-3xl font-bold mt-2">24</p>
          <p className="text-sm text-gray-500">+3 from last week</p>
        </div>

        {/* Completed */}
        <div className="bg-white shadow rounded-lg p-5">
          <h3 className="text-lg font-semibold">Completed</h3>
          <p className="text-3xl font-bold mt-2">18</p>
          <p className="text-sm text-gray-500">75% completion rate</p>
        </div>

        {/* Pending */}
        <div className="bg-white shadow rounded-lg p-5">
          <h3 className="text-lg font-semibold">Pending</h3>
          <p className="text-3xl font-bold mt-2">6</p>
          <p className="text-sm text-gray-500">Due this week</p>
        </div>
      </div>

      {/* Recent Tasks Section */}
      <h3 className="text-xl font-semibold mb-4">Recent Tasks</h3>
      <div className="space-y-4">
        {/* Task 1 */}
        <div className="bg-white shadow rounded-lg p-4 flex justify-between items-center">
          <div>
            <p className="font-semibold">Website Redesign</p>
            <p className="text-sm text-gray-500">
              Assigned to John Doe • Due: Jan 15, 2025
            </p>
          </div>
          <span className="text-sm bg-yellow-100 text-yellow-800 px-3 py-1 rounded-full">
            In Progress
          </span>
        </div>

        {/* Task 2 */}
        <div className="bg-white shadow rounded-lg p-4 flex justify-between items-center">
          <div>
            <p className="font-semibold">Database Migration</p>
            <p className="text-sm text-gray-500">
              Assigned to Sarah Smith • Due: Jan 20, 2025
            </p>
          </div>
          <span className="text-sm bg-green-100 text-green-800 px-3 py-1 rounded-full">
            Completed
          </span>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
  