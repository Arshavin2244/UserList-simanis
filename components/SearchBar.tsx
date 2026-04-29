"use client";

import { Search } from "lucide-react";

export default function SearchBar({
  value,
  onChange,
}: {
  value: string;
  onChange: (e: any) => void;
}) {
  return (
    <div className="relative">
      {/* ICON SEARCH */}
      <Search
        size={18}
        className="absolute left-3 top-1/2 -translate-y-1/2 text-yellow-400"
      />

      {/* INPUT */}
      <input
        type="text"
        placeholder="Search by Name or ID..."
        value={value}
        onChange={onChange}
        className="w-full pl-10 pr-2 py-2 rounded bg-gray-800 text-white"
      />
    </div>
  );
}