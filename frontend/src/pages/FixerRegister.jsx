import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { apiClient } from '../lib/api';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Loader2, Wrench } from 'lucide-react';
import { toast } from 'sonner';
import { CITIES } from '../data/constants';

export default function FixerRegister() {
  const [formData, setFormData] = useState({ name: '', email: '', phone: '', password: '', city: CITIES[0].name });
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const submit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await apiClient.post('/fixer/register', formData);
      toast.success('Registration successful! Please wait for admin approval.');
      navigate('/fixer/login');
    } catch (err) {
      toast.error(err?.response?.data?.error || 'Registration failed');
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  return (
    <div className="min-h-screen flex items-center justify-center bg-brand-black text-white px-4 py-12 relative overflow-hidden">
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-[0.05]"
        style={{
          backgroundImage:
            'linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)',
          backgroundSize: '60px 60px',
        }}
      />
      <div className="relative w-full max-w-md">
        <div className="absolute -inset-1 border border-brand-border" />
        <div className="relative bg-brand-paper border border-brand-border p-8 md:p-10">
          <Link to="/" className="flex items-center gap-2 mb-8">
            <div className="h-8 w-8 bg-brand-orange flex items-center justify-center">
              <span className="font-display font-black text-white text-lg leading-none">D</span>
            </div>
            <div className="font-display font-black text-lg">
              Doorstep<span className="text-brand-orange">Screens</span>
            </div>
          </Link>

          <div className="flex items-center gap-2 mb-2">
            <Wrench size={12} className="text-brand-orange" />
            <span className="text-xs font-bold tracking-[0.2em] uppercase text-brand-orange">
              Fixer Portal
            </span>
          </div>
          <h1 className="font-display font-black text-3xl mb-2">Register as Fixer</h1>
          <p className="text-sm text-brand-muted mb-8">Join our network of expert technicians.</p>

          <form onSubmit={submit} className="space-y-4">
            <div>
              <Label className="text-xs text-brand-muted">Full Name</Label>
              <Input
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                className="bg-brand-black border-brand-border text-white rounded-none h-11 mt-1"
              />
            </div>
            <div>
              <Label className="text-xs text-brand-muted">Email</Label>
              <Input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                className="bg-brand-black border-brand-border text-white rounded-none h-11 mt-1"
              />
            </div>
            <div>
              <Label className="text-xs text-brand-muted">Phone Number</Label>
              <Input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                required
                className="bg-brand-black border-brand-border text-white rounded-none h-11 mt-1"
              />
            </div>
            <div>
              <Label className="text-xs text-brand-muted">City</Label>
              <select
                name="city"
                value={formData.city}
                onChange={handleChange}
                required
                className="w-full bg-brand-black border border-brand-border text-white rounded-none h-11 mt-1 px-3 outline-none focus:border-brand-orange"
              >
                {CITIES.map(c => (
                  <option key={c.slug} value={c.name}>{c.name}</option>
                ))}
              </select>
            </div>
            <div>
              <Label className="text-xs text-brand-muted">Password</Label>
              <Input
                type="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                required
                className="bg-brand-black border-brand-border text-white rounded-none h-11 mt-1"
              />
            </div>
            <Button
              type="submit"
              disabled={loading}
              className="w-full rounded-none bg-brand-orange hover:bg-brand-orangeHover text-white font-bold h-12 mt-4"
            >
              {loading ? <Loader2 className="animate-spin mr-2" size={16} /> : null}
              Register
            </Button>
          </form>

          <p className="text-xs text-brand-muted text-center mt-6">
            Already have an account?{' '}
            <Link to="/fixer/login" className="text-brand-orange hover:underline">Login here</Link>
          </p>
        </div>
      </div>
    </div>
  );
}
