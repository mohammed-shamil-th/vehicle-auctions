import React from "react";
import CountdownTimer from "./CountdownTimer";

const statusConfig = {
  scheduled: {
    label: "Scheduled",
    className: "bg-gray-700 text-gray-100"
  },
  upcoming: {
    label: "Upcoming",
    className: "bg-blue-600 text-white"
  },
  live: {
    label: "Live",
    className: "bg-green-600 text-white"
  },
  completed: {
    label: "Completed",
    className: "bg-red-600 text-white"
  }
};

function AuctionCard({ auction, onStatusChange }) {
  const {
    vehicleName,
    vehicleImage,
    basePrice,
    status,
    startTime,
    endTime,
    description
  } = auction;

  const statusMeta = statusConfig[status] || statusConfig.scheduled;

  return (
    <div className="auction-card group rounded-2xl bg-slate-900/80 border border-slate-800 shadow-xl shadow-slate-900/40 hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 flex flex-col overflow-hidden">
      <div className="relative overflow-hidden">
        <img
          src={vehicleImage}
          alt={vehicleName}
          className="h-40 w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <span
          className={`absolute top-3 left-3 px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wide ${statusMeta.className}`}
        >
          {statusMeta.label}
        </span>
      </div>

      <div className="flex-1 flex flex-col p-4 space-y-3">
        <div>
          <h3 className="text-lg font-semibold text-slate-50 line-clamp-2">
            {vehicleName}
          </h3>
          {description && (
            <p className="mt-1 text-sm text-slate-400 line-clamp-2">
              {description}
            </p>
          )}
        </div>

        <div className="flex items-center justify-between text-sm text-slate-300">
          <div>
            <p className="text-xs uppercase tracking-wide text-slate-400">
              Base Price
            </p>
            <p className="font-semibold text-emerald-300">
              ₹{basePrice.toLocaleString('en-IN')}
            </p>
          </div>
          <div className="text-right">
            <p className="text-xs uppercase tracking-wide text-slate-400">
              Starts
            </p>
            <p className="font-medium">
              {new Date(startTime).toLocaleString('en-IN', {
                year: 'numeric',
                month: 'short',
                day: 'numeric',
                hour: 'numeric',
                minute: '2-digit',
                hour12: true
              })}
            </p>
          </div>
        </div>

        <div className="flex items-center justify-between text-xs text-slate-400">
          <span>
            Ends: {new Date(endTime).toLocaleString('en-IN', {
              year: 'numeric',
              month: 'short',
              day: 'numeric',
              hour: 'numeric',
              minute: '2-digit',
              hour12: true
            })}
          </span>
        </div>

        {(status === "upcoming" || status === "live") && (
          <div className="mt-2">
            <CountdownTimer
              status={status}
              startTime={startTime}
              endTime={endTime}
              onStatusChange={(nextStatus) =>
                onStatusChange && onStatusChange(auction.id, nextStatus)
              }
            />
          </div>
        )}
      </div>
    </div>
  );
}

export default AuctionCard;


