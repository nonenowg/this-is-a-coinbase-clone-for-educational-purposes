import { Link, useParams } from "react-router-dom";
import Button from "../components/common/Button";
import { trendingAssets } from "../data/mockData";

function AssetDetail({ watchlist, onToggleWatchlist }) {
  const { assetId } = useParams();
  const asset = trendingAssets.find((item) => item.id === assetId);

  if (!asset) {
    return (
      <section className="mx-auto w-full max-w-4xl px-4 py-16 text-center sm:px-6">
        <h1 className="text-3xl font-bold tracking-tight text-slate-900">Asset not found</h1>
        <p className="mt-4 text-slate-600">The requested asset does not exist in this frontend demo.</p>
        <Button to="/explore" className="mt-6">
          Back to explore
        </Button>
      </section>
    );
  }

  const inWatchlist = watchlist.includes(asset.id);
  const isPositive = asset.change.startsWith("+");

  return (
    <section className="mx-auto w-full max-w-6xl px-4 py-14 sm:px-6">
      <Link to="/explore" className="text-sm font-semibold text-[#0052ff] hover:underline">
        ← Back to explore
      </Link>

      <div className="mt-5 grid gap-8 lg:grid-cols-[1fr_320px]">
        <article className="rounded-3xl border border-[#e9edf5] bg-white p-6 shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <h1 className="text-3xl font-bold tracking-tight text-slate-900">{asset.name}</h1>
              <p className="mt-1 text-slate-500">{asset.symbol} · Rank #{asset.rank}</p>
            </div>
            <button
              className={`rounded-full px-4 py-2 text-sm font-semibold ${
                inWatchlist ? "bg-[#0052ff] text-white" : "bg-[#eef3ff] text-[#0052ff]"
              }`}
              onClick={() => onToggleWatchlist(asset.id)}
            >
              {inWatchlist ? "In watchlist" : "Add to watchlist"}
            </button>
          </div>

          <p className="mt-8 text-4xl font-bold text-slate-900">{asset.price}</p>
          <p className={`mt-2 text-sm font-semibold ${isPositive ? "text-emerald-600" : "text-rose-600"}`}>
            {asset.change} (24h)
          </p>

          <div className="mt-8 rounded-2xl border border-dashed border-[#cbd5e1] bg-[#f8faff] p-5">
            <div className="mb-5 text-sm font-medium text-slate-600">Price chart placeholder</div>
            <div className="flex h-48 items-end gap-2">
              {[35, 50, 42, 63, 58, 74, 65, 82, 73, 88, 79, 90].map((height, index) => (
                <span
                  key={`${height}-${index}`}
                  style={{ height: `${height}%` }}
                  className="w-full rounded-t-md bg-gradient-to-t from-[#0052ff] to-[#7da7ff] opacity-80 motion-safe:animate-pulse"
                />
              ))}
            </div>
          </div>
        </article>

        <aside className="rounded-3xl border border-[#e9edf5] bg-white p-6 shadow-sm">
          <h2 className="text-lg font-semibold text-slate-900">Market stats</h2>
          <div className="mt-5 space-y-4 text-sm">
            <div className="flex items-center justify-between">
              <span className="text-slate-500">Market Cap</span>
              <span className="font-semibold text-slate-900">{asset.marketCap}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-slate-500">Volume (24h)</span>
              <span className="font-semibold text-slate-900">{asset.volume}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-slate-500">Circulating supply</span>
              <span className="font-semibold text-slate-900">Placeholder</span>
            </div>
          </div>
        </aside>
      </div>
    </section>
  );
}

export default AssetDetail;
