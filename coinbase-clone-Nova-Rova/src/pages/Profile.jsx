import { useContext } from "react";
import { useNavigate } from "react-router-dom";
import { AppContext } from "../context/AppContext";

function StatCard({ label, value }) {
  return (
    <div className="rounded-2xl border border-[#e9edf5] bg-white p-5">
      <p className="text-xs font-semibold uppercase tracking-widest text-slate-400">{label}</p>
      <p className="mt-2 text-lg font-semibold text-slate-900 break-all">{value}</p>
    </div>
  );
}

function Profile() {
  const { user, logout } = useContext(AppContext);
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate("/signin");
  };

  const memberSince = user?.memberSince
    ? new Date(user.memberSince).toLocaleDateString("en-GB", {
        year: "numeric",
        month: "long",
        day: "numeric",
      })
    : "—";

  const initial = user?.name?.charAt(0).toUpperCase() ?? "?";

  return (
    <section className="mx-auto w-full max-w-3xl px-4 py-16 sm:px-6">

      {/* Header */}
      <div className="flex flex-col items-center text-center">
        <div className="relative">
          <div className="flex h-24 w-24 items-center justify-center rounded-full bg-[#0052ff] text-4xl font-bold text-white shadow-lg">
            {initial}
          </div>
          <span className="absolute bottom-1 right-1 h-4 w-4 rounded-full border-2 border-white bg-emerald-400" />
        </div>
        <h1 className="mt-4 text-3xl font-bold tracking-tight text-slate-900">{user?.name}</h1>
        <p className="mt-1 text-slate-500">{user?.email}</p>
        <span className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-[#eef3ff] px-3 py-1 text-xs font-semibold text-[#0052ff]">
          <span className="h-1.5 w-1.5 rounded-full bg-[#0052ff]" />
          Active member
        </span>
      </div>

      {/* Stats grid */}
      <div className="mt-10 grid gap-4 sm:grid-cols-2">
        <StatCard label="Full name" value={user?.name ?? "—"} />
        <StatCard label="Email address" value={user?.email ?? "—"} />
        <StatCard label="Member since" value={memberSince} />
        <StatCard label="Account ID" value={user?.id ?? "—"} />
      </div>

      {/* Account actions */}
      <div className="mt-8 rounded-2xl border border-[#e9edf5] bg-white p-6">
        <h2 className="text-base font-semibold text-slate-900">Account actions</h2>
        <div className="mt-4 flex flex-wrap gap-3">
          <button
            onClick={handleLogout}
            className="rounded-full bg-rose-50 px-5 py-2.5 text-sm font-semibold text-rose-600 transition-colors hover:bg-rose-100"
          >
            Sign out
          </button>
        </div>
      </div>

    </section>
  );
}

export default Profile;
