import React, { useMemo, useState, useEffect } from "react";
import auctionsData from "../data/auctions";
import AuctionCard from "../components/AuctionCard";
import SearchBar from "../components/SearchBar";
import StatusTabs from "../components/StatusTabs";

function Auctions() {
  const [auctions, setAuctions] = useState(auctionsData);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [displayCount, setDisplayCount] = useState(6);

  const handleStatusChangeForAuction = (id, nextStatus) => {
    setAuctions((prev) =>
      prev.map((a) => (a.id === id ? { ...a, status: nextStatus } : a))
    );
  };

  const filteredAuctions = useMemo(() => {
    return auctions.filter((a) => {
      const matchesSearch = a.vehicleName
        .toLowerCase()
        .includes(search.toLowerCase());
      const matchesStatus =
        statusFilter === "all" ? true : a.status === statusFilter;
      return matchesSearch && matchesStatus;
    });
  }, [auctions, search, statusFilter]);

  const displayedAuctions = useMemo(() => {
    return filteredAuctions.slice(0, displayCount);
  }, [filteredAuctions, displayCount]);

  const hasMore = filteredAuctions.length > displayCount;

  const handleShowMore = () => {
    setDisplayCount((prev) => prev + 6);
  };

  // Reset display count when filters change
  useEffect(() => {
    setDisplayCount(6);
  }, [search, statusFilter]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 text-slate-100">
      <div className="mx-auto max-w-6xl px-4 py-6 md:py-8">
        <header className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-6">
          <div>
            <h1 className="text-3xl md:text-4xl font-bold tracking-tight">
              Vehicle Auctions
            </h1>
            <p className="mt-2 text-sm text-slate-400">
              Monitor scheduled, upcoming, live and completed dealer auctions.
            </p>
          </div>
          <div className="flex flex-col items-stretch gap-3 md:items-end">
            <SearchBar value={search} onChange={setSearch} />
            <StatusTabs active={statusFilter} onChange={setStatusFilter} />
          </div>
        </header>

        <main>
          {filteredAuctions.length === 0 ? (
            <div className="mt-12 text-center text-slate-500">
              <p className="text-sm">
                No auctions found. Try adjusting your search or status filter.
              </p>
            </div>
          ) : (
            <>
              <div className="auction-grid">
                {displayedAuctions.map((auction) => (
                  <AuctionCard
                    key={auction.id}
                    auction={auction}
                    onStatusChange={handleStatusChangeForAuction}
                  />
                ))}
              </div>
              {hasMore && (
                <div className="mt-8 text-center">
                  <button
                    onClick={handleShowMore}
                    className="inline-flex items-center justify-center rounded-xl bg-emerald-500 px-6 py-3 text-sm font-semibold text-slate-950 shadow-lg shadow-emerald-500/40 hover:bg-emerald-400 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-slate-900 focus:ring-emerald-500 transition-colors"
                  >
                    Show More
                  </button>
                </div>
              )}
            </>
          )}
        </main>
      </div>
    </div>
  );
}

export default Auctions;


