"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check, Loader2, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";

const BUDGETS = ["Not sure yet", "Under ₦500k", "₦500k – ₦2m", "₦2m – ₦10m", "₦10m+"];

/** Enquiry form. Messages land in the admin inbox and the owner's email. Reads ?idea= and ?service= from the URL. */
export default function ContactForm({ services }: { services: { slug: string; title: string }[] }) {
  const [idea, setIdea] = useState("");
  const [form, setForm] = useState({ name: "", email: "", phone: "", company: "", service: "", budget: "", message: "", website: "" });
  const [state, setState] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [error, setError] = useState("");

  // Prefill from the link the visitor followed, without making the page dynamic.
  useEffect(() => {
    const q = new URLSearchParams(window.location.search);
    const fromIdea = q.get("idea")?.slice(0, 200) ?? "";
    const fromService = services.find((s) => s.slug === q.get("service"))?.title ?? "";
    if (!fromIdea && !fromService) return;
    // The URL is only readable after hydration, so the prefill has to happen here.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setIdea(fromIdea);
    setForm((f) => ({ ...f, service: fromService || f.service, message: fromIdea ? `My idea: ${fromIdea}\n\n` : f.message }));
  }, [services]);

  const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => setForm({ ...form, [k]: e.target.value });

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setState("sending");
    setError("");
    try {
      const res = await fetch("/api/enquiries", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ ...form, idea }) });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error || "Something went wrong.");
      setState("sent");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong.");
      setState("error");
    }
  };

  return (
    <div className="panel glow-border relative overflow-hidden p-6 sm:p-8">
      <AnimatePresence mode="wait">
        {state === "sent" ? (
          <motion.div key="sent" initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} className="flex min-h-[420px] flex-col items-center justify-center text-center">
            <motion.span initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: "spring", stiffness: 260, damping: 14 }} className="grid size-16 place-items-center rounded-full bg-teal text-ink">
              <Check className="size-8" strokeWidth={3} />
            </motion.span>
            <h2 className="mt-6 font-display text-3xl font-extrabold">Message received.</h2>
            <p className="mt-2 max-w-sm text-muted">Thank you, {form.name.split(" ")[0] || "friend"}. We&apos;ll be in touch shortly, usually within one working day.</p>
            <p className="mt-4 font-mono text-[11px] text-faint">&gt; enquiry.status = &quot;received&quot; ✓</p>
          </motion.div>
        ) : (
          <motion.form key="form" onSubmit={submit} className="grid gap-4 sm:grid-cols-2" exit={{ opacity: 0 }}>
            {idea ? (
              <p className="font-mono text-xs text-teal sm:col-span-2">
                &gt; idea loaded: <span className="text-paper">“{idea}”</span>
              </p>
            ) : null}
            <div className="grid gap-2">
              <Label htmlFor="c-name">Full name *</Label>
              <Input id="c-name" placeholder="Ada Okafor" required value={form.name} onChange={set("name")} maxLength={100} autoComplete="name" />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="c-email">Email *</Label>
              <Input id="c-email" type="email" placeholder="you@company.com" required value={form.email} onChange={set("email")} maxLength={160} autoComplete="email" />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="c-phone">Phone</Label>
              <Input id="c-phone" type="tel" placeholder="+234…" value={form.phone} onChange={set("phone")} maxLength={40} autoComplete="tel" />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="c-company">Company</Label>
              <Input id="c-company" placeholder="Optional" value={form.company} onChange={set("company")} maxLength={120} autoComplete="organization" />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="c-service">What do you need?</Label>
              <Select value={form.service || undefined} onValueChange={(v) => setForm({ ...form, service: v })}>
                <SelectTrigger id="c-service"><SelectValue placeholder="Choose a service" /></SelectTrigger>
                <SelectContent>
                  {services.map((s) => <SelectItem key={s.slug} value={s.title}>{s.title}</SelectItem>)}
                  <SelectItem value="Something else">Something else</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="grid gap-2">
              <Label htmlFor="c-budget">Budget</Label>
              <Select value={form.budget || undefined} onValueChange={(v) => setForm({ ...form, budget: v })}>
                <SelectTrigger id="c-budget"><SelectValue placeholder="Optional" /></SelectTrigger>
                <SelectContent>
                  {BUDGETS.map((b) => <SelectItem key={b} value={b}>{b}</SelectItem>)}
                </SelectContent>
              </Select>
            </div>
            <div className="grid gap-2 sm:col-span-2">
              <Label htmlFor="c-message">Your idea *</Label>
              <Textarea id="c-message" className="min-h-36" placeholder="What should it do, and who is it for?" required minLength={10} maxLength={4000} value={form.message} onChange={set("message")} />
            </div>
            {/* Honeypot: hidden from people, tempting to bots */}
            <input type="text" name="website" tabIndex={-1} autoComplete="off" value={form.website} onChange={set("website")} className="hidden" aria-hidden />
            {state === "error" && <p role="alert" className="text-sm text-coral sm:col-span-2">{error}</p>}
            <div className="flex flex-wrap items-center justify-between gap-3 sm:col-span-2">
              <p className="font-mono text-[10px] text-faint">Your details are only used to reply to you.</p>
              <Button type="submit" size="lg" disabled={state === "sending"}>
                {state === "sending" ? <Loader2 className="animate-spin" /> : <Send />}
                {state === "sending" ? "Sending…" : "Send message"}
              </Button>
            </div>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
}
