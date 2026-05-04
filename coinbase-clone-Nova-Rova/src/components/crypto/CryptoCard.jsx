import Card from "../common/Card";

function CryptoCard({ asset }) {
  const isPositive = asset.delta.startsWith("+");

  return (
    <Card className="transition-transform duration-300 hover:-translate-y-1">
      <p className="text-sm font-medium text-slate-500">{asset.subtitle}</p>
      <h3 className="mt-2 text-lg font-semibold text-slate-900">{asset.title}</h3>
      <p className="mt-6 text-2xl font-bold tracking-tight text-slate-900">{asset.value}</p>
      <p className={`mt-2 text-sm font-semibold ${isPositive ? "text-emerald-600" : "text-rose-600"}`}>
        {asset.delta}
      </p>
    </Card>
  );
}

export default CryptoCard;
