import React, { useEffect, useState, useCallback } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { apiClient } from '../lib/api';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { Loader2, LogOut, Phone, RefreshCw, CheckCircle2, MapPin } from 'lucide-react';
import { toast } from 'sonner';

export default function FixerDashboard() {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();
  const name = localStorage.getItem('doorstep_fixer_name');

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const token = localStorage.getItem('doorstep_fixer_token');
      const { data } = await apiClient.get('/fixer/jobs', {
        headers: { Authorization: `Bearer ${token}` }
      });
      setJobs(data);
    } catch (e) {
      if (e?.response?.status === 401 || e?.response?.status === 403) {
        logout();
      } else {
        toast.error('Failed to load jobs');
      }
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    const token = localStorage.getItem('doorstep_fixer_token');
    if (!token) { navigate('/fixer/login'); return; }
    load();
  }, [load, navigate]);

  const logout = () => {
    localStorage.removeItem('doorstep_fixer_token');
    localStorage.removeItem('doorstep_fixer_name');
    navigate('/fixer/login');
  };

  const acceptJob = async (id) => {
    try {
      const token = localStorage.getItem('doorstep_fixer_token');
      await apiClient.post(`/fixer/jobs/${id}/accept`, {}, {
        headers: { Authorization: `Bearer ${token}` }
      });
      toast.success('Job accepted successfully!');
      load();
    } catch (err) {
      toast.error(err?.response?.data?.error || 'Failed to accept job');
      load(); // Reload in case someone else took it
    }
  };

  const completeJob = async (id) => {
    if (!window.confirm('Are you sure you have completed this repair?')) return;
    try {
      const token = localStorage.getItem('doorstep_fixer_token');
      await apiClient.post(`/fixer/jobs/${id}/complete`, {}, {
        headers: { Authorization: `Bearer ${token}` }
      });
      toast.success('Job marked as completed!');
      load();
    } catch (err) {
      toast.error('Failed to complete job');
    }
  };

  const myJobs = jobs.filter(j => j.status === 'scheduled');
  const newJobs = jobs.filter(j => j.status === 'new');
  const completedJobs = jobs.filter(j => j.status === 'completed');
  
  const totalEarnings = completedJobs.reduce((sum, job) => sum + (job.price || 0), 0);

  return (
    <div className="min-h-screen bg-brand-black text-white">
      <header className="border-b border-brand-border sticky top-0 bg-brand-black/85 backdrop-blur z-40">
        <div className="mx-auto max-w-7xl px-4 md:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Link to="/" className="flex items-center gap-2">
              <div className="h-7 w-7 bg-brand-orange flex items-center justify-center">
                <span className="font-display font-black text-white text-sm leading-none">D</span>
              </div>
              <div className="font-display font-black text-base hidden md:block">
                Doorstep<span className="text-brand-orange">Screens</span>
              </div>
            </Link>
            <Badge className="ml-2 bg-brand-paper border border-brand-border text-brand-orange rounded-none font-mono text-[10px]">
              FIXER
            </Badge>
          </div>
          <div className="flex items-center gap-3">
            <span className="hidden md:block text-xs text-brand-muted">Welcome, {name}</span>
            <Button onClick={load} variant="outline" size="sm" className="rounded-none border-brand-border bg-transparent hover:bg-brand-paper text-white">
              <RefreshCw size={14} className="md:mr-2" /> <span className="hidden md:inline">Refresh</span>
            </Button>
            <Button onClick={logout} variant="outline" size="sm" className="rounded-none border-brand-border bg-transparent hover:bg-brand-paper text-white">
              <LogOut size={14} className="md:mr-2" /> <span className="hidden md:inline">Logout</span>
            </Button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 md:px-8 py-10">
        {/* Earnings Card */}
        <div className="mb-10 p-6 border border-brand-border bg-brand-paper flex items-center justify-between">
          <div>
            <h2 className="text-sm font-bold tracking-[0.2em] uppercase text-brand-muted mb-1">Total Earnings</h2>
            <div className="font-display font-black text-4xl text-emerald-500">
              ₹{totalEarnings.toLocaleString('en-IN')}
            </div>
          </div>
          <Badge className="bg-emerald-600/20 text-emerald-500 rounded-none border-none py-2 px-4 text-xs font-bold">
            {completedJobs.length} Jobs Completed
          </Badge>
        </div>

        {/* My Jobs Section */}
        <h2 className="font-display font-black text-2xl md:text-3xl mb-6">My Active Jobs</h2>
        {loading ? (
          <div className="flex justify-center py-10"><Loader2 className="animate-spin text-brand-orange" size={32} /></div>
        ) : myJobs.length === 0 ? (
          <div className="border border-brand-border p-10 text-center bg-brand-paper mb-12">
            <div className="text-sm text-brand-muted">You have no active jobs right now. Accept a new job below.</div>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 gap-4 mb-12">
            {myJobs.map(job => (
              <div key={job.id} className="border border-brand-border bg-brand-paper p-6">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <div className="font-bold text-lg">{job.brand} {job.model}</div>
                    <div className="text-brand-orange text-sm font-bold">{job.issue}</div>
                    <div className="text-emerald-500 font-black text-xl mt-2">₹{(job.price || 999).toLocaleString('en-IN')}</div>
                  </div>
                  <Badge className="bg-yellow-600/20 text-yellow-500 rounded-none border border-yellow-600/30">Scheduled</Badge>
                </div>
                <div className="space-y-2 text-sm mb-6">
                  <div className="flex justify-between"><span className="text-brand-muted">Customer:</span> <span>{job.name}</span></div>
                  <div className="flex justify-between"><span className="text-brand-muted">Phone:</span> <a href={`tel:${job.phone}`} className="text-brand-orange">{job.phone}</a></div>
                  <div className="flex justify-between"><span className="text-brand-muted">Time:</span> <span>{job.preferred_time || 'ASAP'}</span></div>
                  <div className="flex justify-between"><span className="text-brand-muted">Address:</span> <span className="text-right max-w-[200px]">{job.address || job.city}</span></div>
                </div>
                <Button onClick={() => completeJob(job.id)} className="w-full bg-emerald-600 hover:bg-emerald-700 text-white rounded-none h-12">
                  <CheckCircle2 size={16} className="mr-2" /> Mark as Completed
                </Button>
              </div>
            ))}
          </div>
        )}

        {/* New Jobs Section */}
        <h2 className="font-display font-black text-2xl md:text-3xl mb-6">Available Jobs in your City</h2>
        {loading ? (
          <div className="flex justify-center py-10"><Loader2 className="animate-spin text-brand-orange" size={32} /></div>
        ) : newJobs.length === 0 ? (
          <div className="border border-brand-border p-10 text-center bg-brand-paper">
            <div className="text-sm text-brand-muted">No new jobs available right now.</div>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {newJobs.map(job => (
              <div key={job.id} className="border border-brand-border bg-brand-black p-6 flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-2 text-xs font-bold text-brand-muted uppercase tracking-wider mb-2">
                    <MapPin size={12} className="text-brand-orange" /> {job.city}
                  </div>
                  <div className="font-bold text-lg leading-tight mb-1">{job.brand} {job.model}</div>
                  <div className="text-brand-orange text-sm mb-2">{job.issue}</div>
                  <div className="text-emerald-500 font-black text-xl mb-4">₹{(job.price || 999).toLocaleString('en-IN')}</div>
                  <div className="text-xs text-brand-muted mb-6">Requested on {new Date(job.created_at).toLocaleDateString()}</div>
                </div>
                <Button onClick={() => acceptJob(job.id)} className="w-full bg-brand-orange hover:bg-brand-orangeHover text-white rounded-none">
                  Accept Job
                </Button>
              </div>
            ))}
          </div>
        )}

        {/* Completed Jobs Section */}
        {completedJobs.length > 0 && (
          <div className="mt-16 pt-12 border-t border-brand-border">
            <h2 className="font-display font-black text-2xl md:text-3xl mb-6 text-emerald-500">Completed Jobs</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
              {completedJobs.map(job => (
                <div key={job.id} className="border border-brand-border bg-brand-paper p-6 opacity-75 grayscale hover:grayscale-0 transition">
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <div className="font-bold text-lg">{job.brand} {job.model}</div>
                      <div className="text-brand-orange text-sm font-bold">{job.issue}</div>
                      <div className="text-emerald-500 font-black text-xl mt-2">₹{(job.price || 999).toLocaleString('en-IN')}</div>
                    </div>
                    <Badge className="bg-emerald-600/20 text-emerald-500 rounded-none border border-emerald-600/30">Completed</Badge>
                  </div>
                  <div className="text-xs text-brand-muted">
                    Completed for {job.name}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
