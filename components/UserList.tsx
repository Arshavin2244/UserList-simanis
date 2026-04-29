"use client";

import { useEffect, useState } from "react";
import { User, MoreVertical, ArrowLeft } from "lucide-react";
import SearchBar from "./SearchBar";

export default function UserList() {
  const [users, setUsers] = useState<any[]>([]);
  const [search, setSearch] = useState("");
  const [openMenuId, setOpenMenuId] = useState<string | null>(null);

  const currentUserId = "001";

  useEffect(() => {
    fetch("/api/users")
      .then((res) => res.json())
      .then((data) => setUsers(data))
      .catch((err) => console.error(err)); // biar tidak blank kalau error
  }, []);

  const handleDelete = (id: string) => {
    setUsers((prev) => prev.filter((user) => user.id !== id));
    setOpenMenuId(null);
  };

  const handleClose = () => {
    setOpenMenuId(null);
  };

  return (
    <div
      className="w-[300px] bg-gray-900 text-white rounded-2xl p-4 shadow-xl"
      onClick={handleClose}
    >
      {/* (BACK BUTTON) */}
      <h2
        className="text-lg font-semibold mb-3 flex items-center gap-2 cursor-pointer hover:opacity-80 transition"
        onClick={() => (window.location.href = "/back")}
      >
        {/* stroke */}
        <ArrowLeft stroke="#facc15" size={20} />
        <span>Users</span>
      </h2>

      {/* SEARCH */}
      <div className="mb-3">
        <SearchBar
          value={search}
          onChange={(e: any) => setSearch(e.target.value)}
        />
      </div>

      {/* USER LIST */}
      <div className="mt-4 space-y-3">
        {users
          .filter((user: any) => {
            const keyword = search.toLowerCase();
            return (
              user.name.toLowerCase().includes(keyword) ||
              user.id.toLowerCase().includes(keyword)
            );
          })
          .map((user: any) => (
            <div
              key={user.id}
              className="flex items-center justify-between bg-gray-800 p-2 rounded hover:bg-gray-700 transition relative"
              onClick={(e) => e.stopPropagation()}
            >
              {/* LEFT */}
              <div className="flex items-center gap-3">
                <User
                  size={18}
                  className={
                    user.id === currentUserId
                      ? "text-yellow-400"
                      : "text-white"
                  }
                />

                <div className="flex items-center gap-2">
                  <p
                    className={
                      user.id === currentUserId
                        ? "font-bold text-yellow-400"
                        : "font-medium text-white"
                    }
                  >
                    {user.name}
                  </p>

                  <span className="text-xs bg-gray-700 px-2 py-1 rounded">
                    {user.id}
                  </span>
                </div>
              </div>

              {/* RIGHT */}
              <div className="flex items-center gap-2 relative">
                {/* ROLE */}
                <span className="text-xs bg-gray-700 text-gray-300 px-3 py-1 rounded-full">
                  {user.role || "user"}
                </span>

                {/* DELETE */}
                {openMenuId === user.id && (
                  <button
                    onClick={() => handleDelete(user.id)}
                    className="absolute right-8 text-red-400 bg-gray-700 px-2 py-1 rounded text-sm z-50"
                  >
                    Delete
                  </button>
                )}

                {/* ⋮ */}
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    setOpenMenuId(
                      openMenuId === user.id ? null : user.id
                    );
                  }}
                >
                  <MoreVertical className="text-gray-400 hover:text-white" />
                </button>
              </div>
            </div>
          ))}

        {/* EMPTY USER CARD */}
        {[1, 2].map((i) => (
          <div
            key={i}
            className="flex items-center justify-between bg-gray-800/40 p-2 rounded animate-pulse"
          >
            {/* LEFT */}
            <div className="flex items-center gap-3">
              <div className="w-[18px] h-[18px] bg-gray-700 rounded-full"></div>

              <div className="flex items-center gap-2">
                <div className="w-20 h-3 bg-gray-700 rounded"></div>
                <div className="w-10 h-3 bg-gray-700 rounded"></div>
              </div>
            </div>

            {/* RIGHT */}
            <div className="flex items-center gap-2">
              <div className="w-12 h-4 bg-gray-700 rounded-full"></div>
              <div className="w-4 h-4 bg-gray-700 rounded"></div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}