import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { apiClient } from "../lib/api";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import { Loader2, Lock } from "lucide-react";
import { toast } from "sonner";

export default function AdminLogin() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const submit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const { data } = await apiClient.post("/admin/login", { username, password });
      localStorage.setItem("doorstep_admin_token", data.token);
      localStorage.setItem("doorstep_admin_username", username);
      toast.success("Welcome back!");
      navigate("/admin");
    } catch (err) {
      toast.error(err?.response?.data?.detail || "Invalid credentials");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-brand-black text-white px-4 relative overflow-hidden">
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-[0.05]"
        style={{
          backgroundImage:
            "linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />
      <div className="relative w-full max-w-md">
        <div className="absolute -inset-1 border border-brand-border" />
        <div className="relative bg-brand-paper border border-brand-border p-8 md:p-10">
          <Link to="/" data-testid="admin-home-link" className="flex items-center gap-2 mb-8">
            <div className="h-8 w-8 bg-brand-orange flex items-center justify-center">
              <span className="font-display font-black text-white text-lg leading-none">D</span>
            </div>
            <div className="font-display font-black text-lg">
              Doorstep<span className="text-brand-orange">Screens</span>
            </div>
          </Link>

          <div className="flex items-center gap-2 mb-2">
            <Lock size={12} className="text-brand-orange" />
            <span className="text-xs font-bold tracking-[0.2em] uppercase text-brand-orange">
              Admin Access
            </span>
          </div>
          <h1 className="font-display font-black text-3xl mb-2">Welcome back.</h1>
          <p className="text-sm text-brand-muted mb-8">Sign in to manage bookings.</p>

          <form onSubmit={submit} className="space-y-4">
            <div>
              <Label className="text-xs text-brand-muted">Username</Label>
              <Input
                data-testid="admin-username-input"
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                required
                className="bg-brand-black border-brand-border text-white rounded-none h-11 mt-1"
                placeholder="admin"
              />
            </div>
            <div>
              <Label className="text-xs text-brand-muted">Password</Label>
              <Input
                data-testid="admin-password-input"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="bg-brand-black border-brand-border text-white rounded-none h-11 mt-1"
              />
            </div>
            <Button
              type="submit"
              disabled={loading}
              data-testid="admin-submit-btn"
              className="w-full rounded-none bg-brand-orange hover:bg-brand-orangeHover text-white font-bold h-12"
            >
              {loading ? <Loader2 className="animate-spin mr-2" size={16} /> : null}
              Sign In
            </Button>
          </form>

          <p className="text-xs text-brand-muted text-center mt-8">
            <Link to="/" className="hover:text-white">← Back to website</Link>
          </p>
        </div>
      </div>
    </div>
  );
}
