import { useCallback, useContext, useEffect, useState } from "react";
import CryptoRow from "../components/crypto/CryptoRow";
import { AppContext } from "../context/AppContext";

const TABS = [
  { label: "Tradable", endpoint: "/crypto" },
  { label: "Top gainers", endpoint: "/crypto/gainers" },
  { label: "New on Coinbase", endpoint: "/crypto/new" },
];

function Explore({ watchlist, onToggleWatchlist }) {
  const { API } = useContext(AppContext);
  const [activeTab, setActiveTab] = useState(0);
  const [searchTerm, setSearchTerm] = useState("");
  const [cryptos, setCryptos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchCryptos = useCallback(
    async (tabIndex) => {
      setLoading(true);
      setError("");
      try {
        const res = await fetch(`${API}${TABS[tabIndex].endpoint}`);
        const data = await res.json();
        if (!res.ok) throw new Error(data.message);
        setCryptos(data.cryptos);
      } catch (err) {
        setError(err.message || "Failed to load crypto data.");
      } finally {
        setLoading(false);
      }
    },
    [API]
  );

  useEffect(() => {
    fetchCryptos(activeTab);
  }, [activeTab, fetchCryptos]);

  const filtered = cryptos.filter((c) => {
    const q = searchTerm.trim().toLowerCase();
    return !q || c.name.toLowerCase().includes(q) || c.symbol.toLowerCase().includes(q);
  });

  // Adapt backend shape → what CryptoRow expects
  const adaptedAssets = filtered.map((c, i) => ({
    id: c._id,
    rank: i + 1,
    name: c.name,
    symbol: c.symbol,
    price: `GHS ${Number(c.price).toLocaleString("en-GH", { minimumFractionDigits: 2 })}`,
    change: c.change24h >= 0 ? `+${c.change24h.toFixed(2)}%` : `${c.change24h.toFixed(2)}%`,
    image: c.image || null,
    marketCap: "—",
    volume: "—",
  }));

  return (
    <section className="mx-auto w-full max-w-6xl px-4 py-14 sm:px-6">
      <h1 className="text-3xl font-bold tracking-tight text-slate-900">Explore crypto prices</h1>
      <p className="mt-3 text-slate-600">
        Track market data and curate your watchlist.
      </p>

      {/* Tabs */}
      <div className="mt-7 flex gap-6 border-b border-[#e9edf5]">
        {TABS.map((tab, i) => (
          <button
            key={tab.label}
            onClick={() => {
              setActiveTab(i);
              setSearchTerm("");
            }}
            className={`pb-3 text-sm font-semibold transition-colors ${
              activeTab === i
                ? "border-b-2 border-[#0052ff] text-[#0052ff]"
                : "text-slate-500 hover:text-slate-800"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div className="mt-6">
        <input
          type="text"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          placeholder="Search by asset name or symbol"
          className="w-full rounded-xl border border-[#d7deeb] bg-white px-4 py-3 text-sm outline-none ring-[#0052ff] focus:ring-2"
        />
      </div>

      <div className="mt-6 overflow-x-auto rounded-2xl border border-[#e9edf5] bg-white">
        {loading ? (
          <p className="p-10 text-center text-sm text-slate-400">Loading…</p>
        ) : error ? (
          <p className="p-10 text-center text-sm text-rose-500">{error}</p>
        ) : adaptedAssets.length === 0 ? (
          <p className="p-10 text-center text-sm text-slate-400">
            No cryptocurrencies found. Add some via POST /api/crypto.
          </p>
        ) : (
          <table className="w-full min-w-[700px] border-collapse">
            <thead className="bg-[#f8faff] text-left text-xs uppercase tracking-wider text-slate-500">
              <tr>
                <th className="px-3 py-3">#</th>
                <th className="px-3 py-3">Asset</th>
                <th className="px-3 py-3">Price</th>
                <th className="px-3 py-3">Change</th>
                <th className="hidden px-3 py-3 lg:table-cell">Market Cap</th>
                <th className="hidden px-3 py-3 lg:table-cell">Volume</th>
                <th className="px-3 py-3 text-right">Watchlist</th>
              </tr>
            </thead>
            <tbody>
              {adaptedAssets.map((asset) => (
                <CryptoRow
                  key={asset.id}
                  asset={asset}
                  inWatchlist={watchlist.includes(asset.id)}
                  onToggleWatchlist={onToggleWatchlist}
                />
              ))}
            </tbody>
          </table>
        )}
      </div>
    </section>
  );
}

export default Explore;
