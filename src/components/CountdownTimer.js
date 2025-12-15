import React, { useEffect, useState } from "react";

function formatTime(msRemaining) {
  if (msRemaining <= 0) {
    return "00 : 00 : 00";
  }
  const totalSeconds = Math.floor(msRemaining / 1000);
  const hours = String(Math.floor(totalSeconds / 3600)).padStart(2, "0");
  const minutes = String(
    Math.floor((totalSeconds % 3600) / 60)
  ).padStart(2, "0");
  const seconds = String(totalSeconds % 60).padStart(2, "0");

  return `${hours} : ${minutes} : ${seconds}`;
}

function CountdownTimer({ status, startTime, endTime, onStatusChange }) {
  const [now, setNow] = useState(Date.now());
  const [message, setMessage] = useState("");

  useEffect(() => {
    const interval = setInterval(() => {
      setNow(Date.now());
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    setMessage("");
  }, [status]);

  if (status !== "upcoming" && status !== "live") {
    return null;
  }

  const targetTime =
    status === "upcoming" ? new Date(startTime).getTime() : new Date(endTime).getTime();
  const diff = targetTime - now;

  if (diff <= 0) {
    if (status === "upcoming") {
      if (!message) {
        setMessage("Starting Soon");
        if (onStatusChange) {
          onStatusChange("live");
        }
      }
      return (
        <div className="countdown-timer flex items-center justify-between rounded-xl border border-blue-600/40 bg-blue-950/40 px-3 py-2 text-xs text-blue-200">
          <span className="font-semibold tracking-wide uppercase">
            Starting Soon
          </span>
        </div>
      );
    }

    if (status === "live") {
      if (!message) {
        setMessage("Auction Ended");
        if (onStatusChange) {
          onStatusChange("completed");
        }
      }
      return (
        <div className="countdown-timer flex items-center justify-between rounded-xl border border-red-600/40 bg-red-950/40 px-3 py-2 text-xs text-red-200">
          <span className="font-semibold tracking-wide uppercase">
            Auction Ended
          </span>
        </div>
      );
    }
  }

  const label = status === "upcoming" ? "Starts In" : "Time Left";
  const formatted = formatTime(diff);

  return (
    <div className="countdown-timer flex items-center justify-between rounded-xl border border-emerald-500/40 bg-emerald-950/40 px-3 py-2">
      <span className="text-xs font-semibold uppercase tracking-wide text-emerald-200">
        {label}
      </span>
      <span className="countdown-digits font-mono text-sm md:text-base font-bold text-emerald-100">
        {formatted}
      </span>
    </div>
  );
}

export default CountdownTimer;


