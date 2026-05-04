import { Link } from "react-router-dom";

function CryptoRow({ asset, inWatchlist, onToggleWatchlist }) {
  const isPositive = asset.change.startsWith("+");

  return (
    <tr className="border-t border-[#edf1f7] text-sm">
      <td className="px-3 py-4 text-slate-500">{asset.rank}</td>
      <td className="px-3 py-4">
        <Link to={`/asset/${asset.id}`} className="font-semibold text-slate-900 hover:text-[#0052ff]">
          {asset.name}
        </Link>
        <p className="text-xs text-slate-500">{asset.symbol}</p>
      </td>
      <td className="px-3 py-4 font-medium text-slate-900">{asset.price}</td>
      <td className={`px-3 py-4 font-semibold ${isPositive ? "text-emerald-600" : "text-rose-600"}`}>
        {asset.change}
      </td>
      <td className="hidden px-3 py-4 text-slate-600 lg:table-cell">{asset.marketCap}</td>
      <td className="hidden px-3 py-4 text-slate-600 lg:table-cell">{asset.volume}</td>
      <td className="px-3 py-4 text-right">
        <button
          className={`rounded-full px-3 py-1 text-xs font-semibold ${
            inWatchlist ? "bg-[#0052ff] text-white" : "bg-[#eef3ff] text-[#0052ff]"
          }`}
          onClick={() => onToggleWatchlist(asset.id)}
        >
          {inWatchlist ? "Watching" : "Watch"}
        </button>
      </td>
    </tr>
  );
}

export default CryptoRow;
