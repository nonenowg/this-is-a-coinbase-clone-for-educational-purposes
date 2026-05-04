import { useContext, useState } from "react";
import { useNavigate } from "react-router-dom";
import { AppContext } from "../context/AppContext";

const FIELDS = [
  { name: "name", label: "Name", type: "text", placeholder: "e.g. Bitcoin" },
  { name: "symbol", label: "Symbol", type: "text", placeholder: "e.g. BTC" },
  { name: "price", label: "Price (GHS)", type: "number", placeholder: "e.g. 723418.69", min: 0, step: "any" },
  { name: "image", label: "Image URL (optional)", type: "url", placeholder: "https://..." },
  { name: "change24h", label: "24h Change (%)", type: "number", placeholder: "e.g. +2.5 or -1.03", step: "any" },
];

function AddCrypto() {
  const { API } = useContext(AppContext);
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "", symbol: "", price: "", image: "", change24h: "",
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    setError("");
    setSuccess("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setSuccess("");

    try {
      const res = await fetch(`${API}/crypto`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({
          ...form,
          price: Number(form.price),
          change24h: Number(form.change24h),
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.message || "Failed to add cryptocurrency.");
        return;
      }

      setSuccess(`${data.crypto.name} (${data.crypto.symbol}) added successfully!`);
      setForm({ name: "", symbol: "", price: "", image: "", change24h: "" });
    } catch {
      setError("Could not connect to server. Is the backend running?");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="mx-auto w-full max-w-xl px-4 py-16 sm:px-6">

      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold tracking-tight text-slate-900">Add Cryptocurrency</h1>
        <p className="mt-2 text-sm text-slate-500">
          New assets will appear immediately in the Explore page and on the homepage ticker.
        </p>
      </div>

      <form
        onSubmit={handleSubmit}
        className="space-y-5 rounded-2xl border border-[#e9edf5] bg-white p-6 shadow-sm"
      >
        {/* Success */}
        {success && (
          <div className="flex items-center gap-3 rounded-xl bg-emerald-50 px-4 py-3">
            <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-emerald-500 text-xs text-white font-bold">✓</span>
            <p className="text-sm font-medium text-emerald-700">{success}</p>
          </div>
        )}

        {/* Error */}
        {error && (
          <div className="rounded-xl bg-rose-50 px-4 py-3">
            <p className="text-sm font-medium text-rose-600">{error}</p>
          </div>
        )}

        {FIELDS.map((field) => (
          <label key={field.name} className="block">
            <span className="text-sm font-medium text-slate-700">{field.label}</span>
            <input
              type={field.type}
              name={field.name}
              value={form[field.name]}
              onChange={handleChange}
              placeholder={field.placeholder}
              required={field.name !== "image"}
              min={field.min}
              step={field.step}
              className="mt-1.5 w-full rounded-xl border border-[#d7deeb] px-4 py-2.5 text-sm text-slate-900 outline-none ring-[#0052ff] placeholder:text-slate-400 focus:ring-2"
            />
          </label>
        ))}

        {/* Preview */}
        {form.name && (
          <div className="rounded-xl border border-dashed border-[#c5ccd8] bg-[#f8faff] p-4">
            <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-slate-400">Preview</p>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                {form.image ? (
                  <img src={form.image} alt={form.name} className="h-9 w-9 rounded-full object-cover" onError={(e) => e.target.style.display = "none"} />
                ) : (
                  <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#0052ff] text-sm font-bold text-white">
                    {form.symbol?.charAt(0) || form.name?.charAt(0)}
                  </span>
                )}
                <div>
                  <p className="font-semibold text-slate-900">{form.name || "—"}</p>
                  <p className="text-xs text-slate-500">{form.symbol?.toUpperCase() || "—"}</p>
                </div>
              </div>
              <div className="text-right">
                <p className="font-semibold text-slate-900">
                  {form.price ? `GHS ${Number(form.price).toLocaleString("en-GH", { minimumFractionDigits: 2 })}` : "—"}
                </p>
                <p className={`text-sm font-medium ${Number(form.change24h) >= 0 ? "text-emerald-500" : "text-rose-500"}`}>
                  {form.change24h ? `${Number(form.change24h) >= 0 ? "+" : ""}${form.change24h}%` : "—"}
                </p>
              </div>
            </div>
          </div>
        )}

        <div className="flex gap-3 pt-2">
          <button
            type="submit"
            disabled={loading}
            className="flex-1 rounded-xl bg-[#0052ff] py-3 text-sm font-semibold text-white transition-colors hover:bg-[#0040cc] disabled:opacity-60"
          >
            {loading ? "Adding…" : "Add cryptocurrency"}
          </button>
          <button
            type="button"
            onClick={() => navigate("/explore")}
            className="rounded-xl border border-[#d7deeb] px-5 py-3 text-sm font-semibold text-slate-700 transition-colors hover:bg-[#f0f2f5]"
          >
            View all
          </button>
        </div>
      </form>
    </section>
  );
}

export default AddCrypto;
