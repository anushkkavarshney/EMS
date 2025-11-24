// src/App.jsx
import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Sidebar from "./components/Sidebar";
import Dashboard from "./pages/Dashboard";
import Login from "./pages/Login";
import ManageUsers from "./pages/UserManagement/ManageUsers";
// ... import other HR pages

const App = () => {
  return (
    <Router>
      <Routes>
        {/* Public Route */}
        <Route path="/" element={<Login />} />

        {/* Protected HR Routes with Sidebar */}
        <Route
          path="/*"
          element={
            <div className="flex">
              <Sidebar />
              <div className="flex-1 bg-gray-100 min-h-screen p-6">
                <Routes>
                  <Route path="dashboard" element={<Dashboard />} />
                  <Route path="users" element={<ManageUsers />} />
                  {/* add all other HR routes */}
                </Routes>
              </div>
            </div>
          }
        />
      </Routes>
    </Router>
  );
};

export default App;
