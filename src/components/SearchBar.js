import React from "react";

function SearchBar({ value, onChange }) {
  return (
    <div className="w-full">
      <label className="block text-xs font-semibold tracking-wide text-slate-400 mb-1 uppercase">
        Search by Vehicle
      </label>
      <div className="relative">
        <span className="pointer-events-none absolute inset-y-0 left-3 flex items-center text-slate-500">
          🔍
        </span>
        <input
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder="Search vehicles..."
          className="w-full rounded-xl bg-slate-900/80 border border-slate-700 pl-9 pr-3 py-2 text-sm text-slate-100 placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-colors"
        />
      </div>
    </div>
  );
}

export default SearchBar;


