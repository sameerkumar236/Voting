import React from "react";
import { Link, useLocation } from "react-router-dom";

const AdminLayout = ({ children }) => {
  const { pathname } = useLocation();

  const menu = [
    { name: "Dashboard", path: "/admin/dashboard" },
    { name: "Candidates", path: "/admin/candidates" },
    { name: "Voters", path: "/admin/voters" },
    { name: "Results", path: "/admin/results" },
    { name: "Settings", path: "/admin/settings" },
  ];

  return (
    <div className="flex h-screen bg-gray-100">

      <aside className="w-64 bg-blue-900 text-white shadow-lg flex flex-col p-6">
        <h2 className="text-2xl font-bold mb-10 text-center">Admin Panel</h2>

        <nav className="space-y-3">
          {menu.map((item, index) => (
            <Link
              key={index}
              to={item.path}
              className={`block px-4 py-2 rounded-lg text-lg 
                ${pathname === item.path ? "bg-blue-700" : "hover:bg-blue-600"}`}
            >
              {item.name}
            </Link>
          ))}
        </nav>
      </aside>

      <main className="flex-1 p-8 overflow-auto">{children}</main>

    </div>
  );
};

export default AdminLayout;
