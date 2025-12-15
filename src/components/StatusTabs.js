import React from "react";

const TABS = [
  { id: "all", label: "All" },
  { id: "scheduled", label: "Scheduled" },
  { id: "upcoming", label: "Upcoming" },
  { id: "live", label: "Live" },
  { id: "completed", label: "Completed" }
];

function StatusTabs({ active, onChange }) {
  return (
    <div className="flex flex-wrap gap-2">
      {TABS.map((tab) => {
        const isActive = active === tab.id;
        return (
          <button
            key={tab.id}
            type="button"
            onClick={() => onChange(tab.id)}
            className={
              "px-3 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wide border transition-all " +
              (isActive
                ? "bg-emerald-500 text-slate-900 border-emerald-400 shadow-lg shadow-emerald-500/40"
                : "bg-slate-900/60 text-slate-300 border-slate-700 hover:bg-slate-800 hover:text-white")
            }
          >
            {tab.label}
          </button>
        );
      })}
    </div>
  );
}

export default StatusTabs;


