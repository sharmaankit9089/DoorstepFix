import React, { useState, useEffect } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "./ui/dialog";
import { Input } from "./ui/input";
import { Textarea } from "./ui/textarea";
import { Button } from "./ui/button";
import { Label } from "./ui/label";
import { Check, ChevronRight, Loader2, ShieldCheck } from "lucide-react";
import { toast } from "sonner";
import { useBooking } from "../context/BookingContext";
import { BRANDS, BUSINESS, CITY_NAMES, ISSUES, MODELS_BY_BRAND, SERVICES } from "../data/constants";
import { apiClient } from "../lib/api";
import { trackBooking } from "../lib/analytics";

const STEPS = ["Brand", "Model", "Issue", "Contact"];

export const BookingForm = () => {
  const { open, closeBooking, prefill } = useBooking();
  const [step, setStep] = useState(0);
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(null);

  const [form, setForm] = useState({
    brand: "",
    model: "",
    issue: "",
    name: "",
    phone: "",
    city: "",
    preferred_time: "",
    address: "",
    notes: "",
    cta_variant: "",
  });

  useEffect(() => {
    if (open) {
      setForm((f) => ({
        ...f,
        brand: prefill.brand || "",
        model: prefill.model || "",
        issue: prefill.issue || "",
        city: prefill.city || "",
        cta_variant: prefill.cta_variant || "",
      }));
      // Decide starting step from prefill
      if (prefill.brand && prefill.model && prefill.issue) setStep(3);
      else if (prefill.brand && prefill.model) setStep(2);
      else if (prefill.brand) setStep(1);
      else setStep(0);
      setSuccess(null);
    }
  }, [open, prefill]);

  const brandKey = BRANDS.find((b) => b.name === form.brand)?.id;
  const modelsForBrand = brandKey ? MODELS_BY_BRAND[brandKey] || [] : [];

  const update = (k, v) => setForm((f) => ({ ...f, [k]: v }));

  const next = () => setStep((s) => Math.min(s + 1, STEPS.length - 1));
  const back = () => setStep((s) => Math.max(s - 1, 0));

  const canNext = () => {
    if (step === 0) return !!form.brand;
    if (step === 1) return !!form.model;
    if (step === 2) return !!form.issue;
    if (step === 3) return form.name && form.phone.length >= 10 && form.city;
    return false;
  };

  const submit = async () => {
    // Basic validation
    if (!form.name || !form.phone) {
      toast.error("Please fill in your name and phone number.");
      return;
    }

    setSubmitting(true);

    try {
      // Calculate price
      const serviceObj = SERVICES.find(s => s.title === form.issue);
      const calculatedPrice = serviceObj ? serviceObj.from : 999;
      const payload = { ...form, price: calculatedPrice };

      // Save booking in backend
      await apiClient.post("/submissions", payload);
      
      // Mock success data from local form for display
      const mockSuccess = {
        ...payload,
        id: Math.random().toString(36).substr(2, 9),
      };
      setSuccess(mockSuccess);
      trackBooking(mockSuccess);
      toast.success("Submitted!");
    } catch (error) {
      console.error(error);
      toast.error("Failed to submit form. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  const reset = () => {
    setStep(0);
    setSuccess(null);
    setForm({
      brand: "", model: "", issue: "", name: "", phone: "", city: "",
      preferred_time: "", address: "", notes: "",
    });
  };

  return (
    <Dialog
      open={open}
      onOpenChange={(o) => {
        if (!o) {
          closeBooking();
          setTimeout(reset, 300);
        }
      }}
    >
      <DialogContent
        data-testid="booking-dialog"
        className="max-w-2xl bg-brand-paper border border-brand-border text-white p-0 rounded-none max-h-[92vh] overflow-hidden flex flex-col"
      >
        {!success ? (
          <>
            <DialogHeader className="p-6 md:p-8 pb-4 border-b border-brand-border">
              <div className="flex items-center gap-2 mb-2">
                <span className="h-1.5 w-1.5 bg-brand-orange rounded-full" />
                <span className="text-xs font-bold tracking-[0.2em] uppercase text-brand-orange">
                  Book Repair
                </span>
              </div>
              <DialogTitle className="font-display font-black text-2xl md:text-3xl">
                Let's fix your phone.
              </DialogTitle>
              <DialogDescription className="text-brand-muted text-sm">
                Takes 30 seconds. Our expert calls within 10 minutes.
              </DialogDescription>

              {/* Progress */}
              <div className="flex gap-1 pt-4">
                {STEPS.map((_, i) => (
                  <div
                    key={i}
                    className={`h-1 flex-1 ${i <= step ? "bg-brand-orange" : "bg-brand-border"}`}
                  />
                ))}
              </div>
              <div className="text-[10px] font-bold tracking-[0.2em] uppercase text-brand-muted mt-2">
                Step {step + 1} of {STEPS.length} — {STEPS[step]}
              </div>
            </DialogHeader>

            <div className="p-6 md:p-8 overflow-y-auto flex-1">
              {step === 0 && (
                <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
                  {BRANDS.map((b) => (
                    <button
                      key={b.id}
                      data-testid={`form-brand-${b.id}`}
                      onClick={() => { update("brand", b.name); setStep(1); }}
                      className={`p-4 border text-left transition ${form.brand === b.name
                        ? "border-brand-orange bg-brand-orange/10"
                        : "border-brand-border bg-brand-black hover:border-white/40"
                        }`}
                    >
                      <div className="font-display font-bold text-base">{b.name}</div>
                      <div className="text-[10px] text-brand-muted mt-1">{b.tagline}</div>
                    </button>
                  ))}
                </div>
              )}

              {step === 1 && (
                <div className="space-y-3">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-2 max-h-96 overflow-y-auto">
                    {modelsForBrand.length > 0 ? (
                      modelsForBrand.map((m) => (
                        <button
                          key={m}
                          data-testid={`form-model-${m.replace(/[()]/g, "").replace(/\s+/g, "-").toLowerCase()}`}
                          onClick={() => { update("model", m); setStep(2); }}
                          className={`flex items-center justify-between p-3 border transition ${form.model === m
                            ? "border-brand-orange bg-brand-orange/10"
                            : "border-brand-border bg-brand-black hover:border-white/40"
                            }`}
                        >
                          <div className="text-left">
                            <div className="font-display font-bold text-sm">{m}</div>
                          </div>
                          <ChevronRight size={14} className="text-brand-muted shrink-0" />
                        </button>
                      ))
                    ) : null}
                  </div>
                  <div className="pt-2">
                    <Label className="text-xs text-brand-muted">Can't find your model? Type it</Label>
                    <Input
                      data-testid="form-model-custom"
                      value={form.model}
                      onChange={(e) => update("model", e.target.value)}
                      placeholder="e.g. iPhone 13 mini, Galaxy S21 FE"
                      className="bg-brand-black border-brand-border rounded-none text-white mt-1 h-11"
                    />
                  </div>
                </div>
              )}

              {step === 2 && (
                <div className="space-y-3">
                  <div className="grid md:grid-cols-2 gap-2">
                    {SERVICES.map((s) => (
                      <button
                        key={s.id}
                        data-testid={`form-service-${s.id}`}
                        onClick={() => { update("issue", s.title); setStep(3); }}
                        className={`p-4 border text-left transition ${form.issue === s.title
                          ? "border-brand-orange bg-brand-orange/10"
                          : "border-brand-border bg-brand-black hover:border-white/40"
                          }`}
                      >
                        <div className="font-display font-bold">{s.title}</div>
                        <div className="text-xs text-brand-muted mt-1">
                          Starting ₹{s.from.toLocaleString("en-IN")}
                        </div>
                      </button>
                    ))}
                  </div>
                  <div className="pt-2">
                    <Label className="text-xs text-brand-muted">Or describe the issue</Label>
                    <select
                      data-testid="form-issue-select"
                      value={ISSUES.includes(form.issue) ? form.issue : ""}
                      onChange={(e) => update("issue", e.target.value)}
                      className="mt-1 w-full bg-brand-black border border-brand-border h-11 px-3 text-white"
                    >
                      <option value="">Select an issue</option>
                      {ISSUES.map((i) => (
                        <option key={i} value={i}>{i}</option>
                      ))}
                    </select>
                  </div>
                </div>
              )}

              {step === 3 && (
                <div className="grid gap-4">
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <Label className="text-xs text-brand-muted">Your Name *</Label>
                      <Input
                        data-testid="form-name"
                        value={form.name}
                        onChange={(e) => update("name", e.target.value)}
                        placeholder="Full name"
                        className="bg-brand-black border-brand-border rounded-none text-white mt-1 h-11"
                      />
                    </div>
                    <div>
                      <Label className="text-xs text-brand-muted">Phone Number *</Label>
                      <Input
                        data-testid="form-phone"
                        value={form.phone}
                        onChange={(e) => update("phone", e.target.value.replace(/[^\d+\s]/g, ""))}
                        placeholder="10-digit mobile"
                        className="bg-brand-black border-brand-border rounded-none text-white mt-1 h-11"
                      />
                    </div>
                  </div>

                  <div>
                    <Label className="text-xs text-brand-muted">City *</Label>
                    <select
                      data-testid="form-city"
                      value={form.city}
                      onChange={(e) => update("city", e.target.value)}
                      className="mt-1 w-full bg-brand-black border border-brand-border h-11 px-3 text-white"
                    >
                      <option value="">Select city</option>
                      {CITY_NAMES.map((c) => <option key={c} value={c}>{c}</option>)}
                    </select>
                  </div>

                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <Label className="text-xs text-brand-muted">Preferred Time</Label>
                      <Input
                        data-testid="form-time"
                        value={form.preferred_time}
                        onChange={(e) => update("preferred_time", e.target.value)}
                        placeholder="e.g. Today 5pm"
                        className="bg-brand-black border-brand-border rounded-none text-white mt-1 h-11"
                      />
                    </div>
                    <div>
                      <Label className="text-xs text-brand-muted">Address / Area</Label>
                      <Input
                        data-testid="form-address"
                        value={form.address}
                        onChange={(e) => update("address", e.target.value)}
                        placeholder="Area / Pincode"
                        className="bg-brand-black border-brand-border rounded-none text-white mt-1 h-11"
                      />
                    </div>
                  </div>

                  <div>
                    <Label className="text-xs text-brand-muted">Notes</Label>
                    <Textarea
                      data-testid="form-notes"
                      value={form.notes}
                      onChange={(e) => update("notes", e.target.value)}
                      placeholder="Anything else we should know?"
                      className="bg-brand-black border-brand-border rounded-none text-white mt-1"
                      rows={2}
                    />
                  </div>

                  <div className="flex items-start gap-2 pt-2 text-xs text-brand-muted">
                    <ShieldCheck size={16} className="text-brand-orange mt-0.5 shrink-0" />
                    <div>
                      Your info stays private. We only use it to contact you for this repair.
                      <span className="text-white"> 365 days warranty on parts + service.</span>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Sticky footer */}
            <div className="p-4 md:p-6 border-t border-brand-border flex items-center justify-between gap-3 bg-brand-paper">
              <Button
                variant="outline"
                onClick={back}
                disabled={step === 0}
                data-testid="form-back-btn"
                className="rounded-none border-brand-border bg-transparent text-white hover:bg-brand-black"
              >
                Back
              </Button>
              {step < 3 ? (
                <Button
                  onClick={next}
                  disabled={!canNext()}
                  data-testid="form-next-btn"
                  className="rounded-none bg-brand-orange hover:bg-brand-orangeHover text-white font-bold px-8 h-11"
                >
                  Continue
                  <ChevronRight size={16} className="ml-1" />
                </Button>
              ) : (
                <Button
                  onClick={submit}
                  disabled={!canNext() || submitting}
                  data-testid="form-submit-btn"
                  className="rounded-none bg-brand-orange hover:bg-brand-orangeHover text-white font-bold px-8 h-11"
                >
                  {submitting ? <Loader2 className="animate-spin mr-2" size={16} /> : null}
                  Confirm Booking
                </Button>
              )}
            </div>
          </>
        ) : (
          <div className="p-10 text-center" data-testid="booking-success">
            <div className="mx-auto mb-5 h-16 w-16 bg-brand-orange flex items-center justify-center">
              <Check className="text-white" size={32} />
            </div>
            <h3 className="font-display font-black text-3xl mb-3">Booking Confirmed!</h3>
            <p className="text-brand-muted mb-6">
              Thanks <span className="text-white font-bold">{success.name}</span>!
              Our expert will call you at <span className="text-white font-bold">{success.phone}</span> within 10 minutes to confirm the technician visit in {success.city}.
            </p>
            <div className="bg-brand-black border border-brand-border p-4 mb-6 text-left text-sm">
              <div className="text-[10px] font-bold tracking-[0.2em] uppercase text-brand-orange mb-2">
                Booking Summary
              </div>
              <div className="grid grid-cols-2 gap-2 text-brand-muted">
                <div>Booking ID</div><div className="text-white font-mono">{success.id.slice(0, 8).toUpperCase()}</div>
                <div>Device</div><div className="text-white">{success.brand} {success.model}</div>
                <div>Issue</div><div className="text-white">{success.issue}</div>
                <div>City</div><div className="text-white">{success.city}</div>
              </div>
            </div>
            <Button
              onClick={() => { closeBooking(); setTimeout(reset, 300); }}
              data-testid="booking-close-btn"
              className="rounded-none bg-brand-orange hover:bg-brand-orangeHover text-white font-bold h-11 px-8"
            >
              Close
            </Button>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
};
