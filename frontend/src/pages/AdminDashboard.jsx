import React, { useEffect, useState, useCallback } from "react";
import { useNavigate, Link } from "react-router-dom";
import { adminClient } from "../lib/api";
import { Button } from "../components/ui/button";
import { Badge } from "../components/ui/badge";
import { Loader2, LogOut, Phone, RefreshCw, Trash2 } from "lucide-react";
import { toast } from "sonner";

const STATUSES = ["new", "contacted", "scheduled", "completed", "cancelled"];

const STATUS_COLORS = {
  new: "bg-brand-orange text-white",
  contacted: "bg-blue-600 text-white",
  scheduled: "bg-yellow-600 text-white",
  completed: "bg-emerald-600 text-white",
  cancelled: "bg-zinc-700 text-white",
};

export default function AdminDashboard() {
  const [bookings, setBookings] = useState([]);
  const [fixers, setFixers] = useState([]);
  const [stats, setStats] = useState(null);
  const [abStats, setAbStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState("all");
  const [activeTab, setActiveTab] = useState("bookings");
  const navigate = useNavigate();
  const email = localStorage.getItem("doorstep_admin_email");

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const [b, s, ab, f] = await Promise.all([
        adminClient().get("/admin/bookings"),
        adminClient().get("/admin/stats"),
        adminClient().get("/admin/ab-stats"),
        adminClient().get("/admin/fixers"),
      ]);
      setBookings(b.data);
      setStats(s.data);
      setAbStats(ab.data);
      setFixers(f.data);
    } catch (e) {
      if (e?.response?.status === 401) {
        localStorage.removeItem("doorstep_admin_token");
        navigate("/admin/login");
      } else {
        toast.error("Failed to load bookings");
      }
    } finally {
      setLoading(false);
    }
  }, [navigate]);

  useEffect(() => {
    const token = localStorage.getItem("doorstep_admin_token");
    if (!token) { navigate("/admin/login"); return; }
    load();
  }, [load, navigate]);

  const logout = () => {
    localStorage.removeItem("doorstep_admin_token");
    localStorage.removeItem("doorstep_admin_email");
    navigate("/admin/login");
  };

  const updateStatus = async (id, status) => {
    try {
      await adminClient().patch(`/admin/bookings/${id}`, { status });
      toast.success(`Status updated → ${status}`);
      load();
    } catch {
      toast.error("Update failed");
    }
  };

  const remove = async (id) => {
    if (!window.confirm("Delete this booking?")) return;
    try {
      await adminClient().delete(`/admin/bookings/${id}`);
      toast.success("Deleted");
      load();
    } catch {
      toast.error("Delete failed");
    }
  };

  const updateFixerStatus = async (id, status) => {
    try {
      await adminClient().patch(`/admin/fixers/${id}/status`, { status });
      toast.success(`Fixer status updated to ${status}`);
      load();
    } catch {
      toast.error("Failed to update fixer");
    }
  };

  const filtered = filter === "all" ? bookings : bookings.filter((b) => b.status === filter);

  return (
    <div className="min-h-screen bg-brand-black text-white">
      {/* Header */}
      <header className="border-b border-brand-border sticky top-0 bg-brand-black/85 backdrop-blur z-40">
        <div className="mx-auto max-w-7xl px-4 md:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Link to="/" className="flex items-center gap-2">
              <div className="h-7 w-7 bg-brand-orange flex items-center justify-center">
                <span className="font-display font-black text-white text-sm leading-none">D</span>
              </div>
              <div className="font-display font-black text-base">
                Doorstep<span className="text-brand-orange">Screens</span>
              </div>
            </Link>
            <Badge className="ml-2 bg-brand-paper border border-brand-border text-brand-orange rounded-none font-mono text-[10px]">
              ADMIN
            </Badge>
          </div>
          <div className="flex items-center gap-3">
            <span className="hidden md:block text-xs text-brand-muted">{email}</span>
            <Button
              data-testid="admin-refresh-btn"
              onClick={load}
              variant="outline"
              size="sm"
              className="rounded-none border-brand-border bg-transparent hover:bg-brand-paper text-white"
            >
              <RefreshCw size={14} className="mr-2" /> Refresh
            </Button>
            <Button
              data-testid="admin-logout-btn"
              onClick={logout}
              variant="outline"
              size="sm"
              className="rounded-none border-brand-border bg-transparent hover:bg-brand-paper text-white"
            >
              <LogOut size={14} className="mr-2" /> Logout
            </Button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 md:px-8 py-10">
        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-0 border-l border-t border-brand-border mb-6">
          {[
            { label: "Total", value: stats?.total ?? "–" },
            { label: "New", value: stats?.new ?? "–", accent: true },
            { label: "Contacted", value: stats?.contacted ?? "–" },
            { label: "Completed", value: stats?.completed ?? "–" },
          ].map((s) => (
            <div key={s.label} className="border-r border-b border-brand-border bg-brand-paper p-6">
              <div className="text-[10px] font-bold tracking-[0.2em] uppercase text-brand-muted">
                {s.label}
              </div>
              <div className={`font-display font-black text-4xl mt-2 ${s.accent ? "text-brand-orange" : ""}`}>
                {s.value}
              </div>
            </div>
          ))}
        </div>

        {/* Tabs */}
        <div className="flex gap-4 mb-8 border-b border-brand-border">
          <button
            onClick={() => setActiveTab("bookings")}
            className={`pb-2 font-display font-bold text-lg px-2 border-b-2 transition ${activeTab === "bookings" ? "border-brand-orange text-brand-orange" : "border-transparent text-brand-muted hover:text-white"}`}
          >
            Bookings
          </button>
          <button
            onClick={() => setActiveTab("fixers")}
            className={`pb-2 font-display font-bold text-lg px-2 border-b-2 transition ${activeTab === "fixers" ? "border-brand-orange text-brand-orange" : "border-transparent text-brand-muted hover:text-white"}`}
          >
            Fixers
          </button>
        </div>

        {activeTab === "bookings" && (
          <>
            {/* A/B test card */}
        {abStats && (abStats.variant_A_bookings > 0 || abStats.variant_B_bookings > 0) && (
          <div className="border border-brand-border bg-brand-paper p-6 mb-10" data-testid="admin-ab-card">
            <div className="flex items-center justify-between mb-4">
              <div>
                <div className="text-[10px] font-bold tracking-[0.2em] uppercase text-brand-orange mb-1">
                  Hero CTA A/B Test
                </div>
                <div className="font-display font-black text-2xl">
                  Variant <span className="text-brand-orange">{abStats.winner.toUpperCase()}</span>{" "}
                  {abStats.winner !== "tie" ? "winning" : "tied"}
                </div>
              </div>
              {abStats.lift_pct != null && (
                <div className="text-right">
                  <div className="text-[10px] font-bold tracking-[0.2em] uppercase text-brand-muted">
                    Booking Lift
                  </div>
                  <div className="font-display font-black text-3xl text-brand-orange">
                    +{abStats.lift_pct}%
                  </div>
                </div>
              )}
            </div>
            <div className="grid grid-cols-2 gap-0 border-l border-t border-brand-border">
              <div className="border-r border-b border-brand-border p-4 bg-brand-black">
                <div className="text-[10px] font-bold tracking-[0.2em] uppercase text-brand-muted mb-1">
                  Variant A — "Book in {`{City}`}"
                </div>
                <div className="font-display font-black text-3xl">{abStats.variant_A_bookings}</div>
                <div className="text-xs text-brand-muted mt-1">bookings</div>
              </div>
              <div className="border-r border-b border-brand-border p-4 bg-brand-black">
                <div className="text-[10px] font-bold tracking-[0.2em] uppercase text-brand-muted mb-1">
                  Variant B — "Fix My {`{Brand}`} Now"
                </div>
                <div className="font-display font-black text-3xl">{abStats.variant_B_bookings}</div>
                <div className="text-xs text-brand-muted mt-1">bookings</div>
              </div>
            </div>
            <p className="text-xs text-brand-muted mt-4">
              Sticky 50/50 assignment per visitor. Exposure events tracked via GA4 ({`ab_exposure`}).
              Pair with GA4 exposure counts for true conversion-rate comparison.
            </p>
          </div>
        )}

        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
          <h1 className="font-display font-black text-2xl md:text-3xl">Bookings</h1>
          <div className="flex flex-wrap gap-1">
            {["all", ...STATUSES].map((s) => (
              <button
                key={s}
                data-testid={`filter-${s}`}
                onClick={() => setFilter(s)}
                className={`px-3 py-1.5 text-[10px] font-bold tracking-[0.15em] uppercase border transition ${
                  filter === s
                    ? "bg-brand-orange border-brand-orange text-white"
                    : "bg-transparent border-brand-border text-white/70 hover:border-white"
                }`}
              >
                {s}
              </button>
            ))}
          </div>
        </div>

        {/* Bookings Table */}
        {loading ? (
          <div className="flex justify-center py-20">
            <Loader2 className="animate-spin text-brand-orange" size={32} />
          </div>
        ) : filtered.length === 0 ? (
          <div className="border border-brand-border p-16 text-center bg-brand-paper">
            <div className="font-display font-black text-2xl mb-2">No bookings yet</div>
            <div className="text-sm text-brand-muted">New customer bookings will appear here instantly.</div>
          </div>
        ) : (
          <div className="border border-brand-border bg-brand-paper overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-brand-black border-b border-brand-border">
                <tr className="text-[10px] font-bold tracking-[0.2em] uppercase text-brand-muted text-left">
                  <th className="px-4 py-3">Customer</th>
                  <th className="px-4 py-3">Device</th>
                  <th className="px-4 py-3">Issue</th>
                  <th className="px-4 py-3">City</th>
                  <th className="px-4 py-3">Assigned Fixer</th>
                  <th className="px-4 py-3">Status</th>
                  <th className="px-4 py-3">Created</th>
                  <th className="px-4 py-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((b) => (
                  <tr
                    key={b.id}
                    data-testid={`booking-row-${b.id}`}
                    className="border-b border-brand-border hover:bg-brand-black transition"
                  >
                    <td className="px-4 py-4">
                      <div className="font-bold">{b.name}</div>
                      <a
                        href={`tel:${b.phone}`}
                        className="text-xs text-brand-muted hover:text-brand-orange inline-flex items-center gap-1"
                      >
                        <Phone size={10} /> {b.phone}
                      </a>
                    </td>
                    <td className="px-4 py-4">
                      <div className="font-bold">{b.model}</div>
                      <div className="text-xs text-brand-muted">{b.brand}</div>
                    </td>
                    <td className="px-4 py-4 text-xs max-w-[200px]">{b.issue}</td>
                    <td className="px-4 py-4">{b.city}</td>
                    <td className="px-4 py-4">
                      {b.fixerName ? (
                        <Badge className="bg-brand-black border-brand-orange text-brand-orange rounded-none text-xs">{b.fixerName}</Badge>
                      ) : (
                        <span className="text-brand-muted text-xs italic">Unassigned</span>
                      )}
                    </td>
                    <td className="px-4 py-4">
                      <select
                        value={b.status}
                        onChange={(e) => updateStatus(b.id, e.target.value)}
                        data-testid={`status-select-${b.id}`}
                        className={`text-[10px] font-bold tracking-[0.1em] uppercase px-2 py-1 border-none ${STATUS_COLORS[b.status]}`}
                      >
                        {STATUSES.map((s) => (<option key={s} value={s}>{s}</option>))}
                      </select>
                    </td>
                    <td className="px-4 py-4 text-xs text-brand-muted font-mono">
                      {new Date(b.created_at).toLocaleString("en-IN", { dateStyle: "medium", timeStyle: "short" })}
                    </td>
                    <td className="px-4 py-4 text-right">
                      <button
                        onClick={() => remove(b.id)}
                        data-testid={`delete-${b.id}`}
                        className="text-brand-muted hover:text-red-400"
                        aria-label="Delete"
                      >
                        <Trash2 size={14} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
        </>
        )}

        {/* Fixers Tab */}
        {activeTab === "fixers" && (
          <div>
            <h1 className="font-display font-black text-2xl md:text-3xl mb-6">Registered Fixers</h1>
            {loading ? (
              <div className="flex justify-center py-20"><Loader2 className="animate-spin text-brand-orange" size={32} /></div>
            ) : fixers.length === 0 ? (
              <div className="border border-brand-border p-16 text-center bg-brand-paper">
                <div className="font-display font-black text-2xl mb-2">No fixers yet</div>
              </div>
            ) : (
              <div className="border border-brand-border bg-brand-paper overflow-x-auto">
                <table className="w-full text-sm">
                  <thead className="bg-brand-black border-b border-brand-border">
                    <tr className="text-[10px] font-bold tracking-[0.2em] uppercase text-brand-muted text-left">
                      <th className="px-4 py-3">Name</th>
                      <th className="px-4 py-3">Contact</th>
                      <th className="px-4 py-3">City</th>
                      <th className="px-4 py-3">Jobs Fixed</th>
                      <th className="px-4 py-3">Joined</th>
                      <th className="px-4 py-3">Status</th>
                      <th className="px-4 py-3 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {fixers.map(f => (
                      <tr key={f.id} className="border-b border-brand-border hover:bg-brand-black transition">
                        <td className="px-4 py-4 font-bold">{f.name}</td>
                        <td className="px-4 py-4 text-xs">
                          <div>{f.email}</div>
                          <div className="text-brand-orange">{f.phone}</div>
                        </td>
                        <td className="px-4 py-4">{f.city}</td>
                        <td className="px-4 py-4 font-bold text-brand-orange">{f.completedCount || 0}</td>
                        <td className="px-4 py-4 text-xs font-mono text-brand-muted">
                          {new Date(f.created_at).toLocaleDateString()}
                        </td>
                        <td className="px-4 py-4">
                          <select
                            value={f.status}
                            onChange={(e) => updateFixerStatus(f.id, e.target.value)}
                            className={`text-[10px] font-bold tracking-[0.1em] uppercase px-2 py-1 border-none ${
                              f.status === 'approved' ? 'bg-emerald-600 text-white' :
                              f.status === 'rejected' ? 'bg-red-600 text-white' :
                              'bg-brand-orange text-white'
                            }`}
                          >
                            <option value="pending">Pending</option>
                            <option value="approved">Approved</option>
                            <option value="rejected">Rejected</option>
                          </select>
                        </td>
                        <td className="px-4 py-4 text-right">
                          {f.status === 'pending' && (
                            <Button onClick={() => updateFixerStatus(f.id, 'approved')} size="sm" className="bg-emerald-600 hover:bg-emerald-700 h-8 rounded-none mr-2 text-xs">
                              Approve
                            </Button>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}
      </main>
    </div>
  );
}
