import React from "react";

export default function Header({ employeeName, onLogout }) {
  return (
    <header className="w-full bg-white shadow-md py-3 px-6 flex items-center justify-between">
      
      {/* Left: App Title */}
      <h1 className="text-xl font-semibold text-gray-800">
        Employee Management System
      </h1>

      {/* Right: User + Logout */}
      <div className="flex items-center gap-4">
        <span className="text-gray-600 font-medium">
          {employeeName}
        </span>

        <button
          onClick={onLogout}
          className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg transition-all"
        >
          Logout
        </button>
      </div>
    </header>
  );
}
