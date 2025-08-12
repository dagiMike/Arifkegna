"use client";
import React from "react";
import { FaSignOutAlt } from "react-icons/fa";

export default function Logout() {
  const handleLogout = () => {
    // Logic for logging out the user
  };

  return (
    <div
      className="cursor-pointer p-6 flex items-center space-x-3 text-gray-600 hover:text-red-500 transition mt-auto"
      onClick={handleLogout}
    >
      <FaSignOutAlt className="text-xl" />
      <span className="hidden md:inline">Logout</span>
    </div>
  );
}
