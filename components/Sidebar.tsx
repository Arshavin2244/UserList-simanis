"use client";

import { Home, User, Settings, Grid, Package } from "lucide-react";

export default function Sidebar() {
  const goTo = (path: string) => {
    window.location.href = path;
  };

  return (
    <div className="fixed bottom-4 left-1/2 -translate-x-1/2 bg-gray-800 p-3 rounded-xl flex gap-6 shadow-lg">
      
      {/* GRID */}
      <button
        onClick={() => goTo("/grid")}
        className="hover:opacity-80 transition"
      >
        <Grid className="text-gray-400 hover:text-white" />
      </button>

      {/* BOX */}
      <button
        onClick={() => goTo("/box")}
        className="hover:opacity-80 transition"
      >
        <Package className="text-gray-400 hover:text-white" />
      </button>

      {/* HOME */}
      <button
        onClick={() => goTo("/home")}
        className="hover:opacity-80 transition"
      >
        <Home className="text-gray-400 hover:text-white" />
      </button>

      {/* USER (aktif) */}
      <button
        onClick={() => goTo("/user")}
        className="hover:opacity-80 transition"
      >
        <User className="text-yellow-400" />
      </button>

      {/* SETTINGS */}
      <button
        onClick={() => goTo("/settings")}
        className="hover:opacity-80 transition"
      >
        <Settings className="text-gray-400 hover:text-white" />
      </button>

    </div>
  );
}