import { useContext, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Button from "../components/common/Button";
import { AppContext } from "../context/AppContext";

function SignUp() {
  const { login, API } = useContext(AppContext);
  const navigate = useNavigate();

  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    setError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const res = await fetch(`${API}/auth/register`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify(form),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.message || "Registration failed. Please try again.");
        return;
      }

      login(data.user);
      navigate("/");
    } catch {
      setError("Could not connect to server. Is the backend running?");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="mx-auto flex w-full max-w-md flex-col px-4 py-16 sm:px-6">
      <div className="mb-6 rounded-xl border border-amber-300 bg-amber-50 px-4 py-3 text-sm text-amber-800">
        <strong>⚠️ Demo project only.</strong> This is not the real Coinbase. Please do not use your real password or any sensitive information.
      </div>
      <h1 className="text-3xl font-bold tracking-tight text-slate-900">Create your account</h1>
      <p className="mt-3 text-sm text-slate-600">Start your crypto journey today.</p>

      <form
        onSubmit={handleSubmit}
        className="mt-8 space-y-4 rounded-2xl border border-[#e9edf5] bg-white p-6 shadow-sm"
      >
        {error && (
          <p className="rounded-lg bg-rose-50 px-4 py-3 text-sm font-medium text-rose-600">
            {error}
          </p>
        )}

        <label className="block text-sm font-medium text-slate-700">
          Full Name
          <input
            type="text"
            name="name"
            value={form.name}
            onChange={handleChange}
            placeholder="Your name"
            required
            className="mt-1 w-full rounded-lg border border-[#d7deeb] px-3 py-2.5 outline-none ring-[#0052ff] focus:ring-2"
          />
        </label>

        <label className="block text-sm font-medium text-slate-700">
          Email
          <input
            type="email"
            name="email"
            value={form.email}
            onChange={handleChange}
            placeholder="you@example.com"
            required
            className="mt-1 w-full rounded-lg border border-[#d7deeb] px-3 py-2.5 outline-none ring-[#0052ff] focus:ring-2"
          />
        </label>

        <label className="block text-sm font-medium text-slate-700">
          Password
          <input
            type="password"
            name="password"
            value={form.password}
            onChange={handleChange}
            placeholder="At least 6 characters"
            required
            minLength={6}
            className="mt-1 w-full rounded-lg border border-[#d7deeb] px-3 py-2.5 outline-none ring-[#0052ff] focus:ring-2"
          />
        </label>

        <Button type="submit" className="w-full" disabled={loading}>
          {loading ? "Creating account…" : "Create account"}
        </Button>
      </form>

      <p className="mt-5 text-sm text-slate-600">
        Already have an account?{" "}
        <Link to="/signin" className="font-semibold text-[#0052ff] hover:underline">
          Sign in
        </Link>
      </p>
    </section>
  );
}

export default SignUp;
