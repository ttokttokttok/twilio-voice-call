"use client";

import { useState } from 'react';

export default function CallForm() {
  const [to, setTo] = useState('');
  const [message, setMessage] = useState('Hello from Twilio');
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState<string | null>(null);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setStatus(null);

    try {
      const res = await fetch('/api/call', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ to, message }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Failed to place call');
      setStatus(`Call created: ${data.callSid}`);
    } catch (err) {
      setStatus(err instanceof Error ? err.message : 'Something went wrong');
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={onSubmit} className="space-y-4">
      <div>
        <label className="mb-2 block text-sm font-medium text-slate-200" htmlFor="to">Phone number</label>
        <input id="to" value={to} onChange={(e) => setTo(e.target.value)} placeholder="+15551234567" className="w-full rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 text-white outline-none ring-0 placeholder:text-slate-500 focus:border-cyan-400" />
      </div>
      <div>
        <label className="mb-2 block text-sm font-medium text-slate-200" htmlFor="message">Message</label>
        <textarea id="message" value={message} onChange={(e) => setMessage(e.target.value)} rows={4} className="w-full rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 text-white outline-none placeholder:text-slate-500 focus:border-cyan-400" />
      </div>
      <button disabled={loading} className="inline-flex items-center rounded-xl bg-cyan-500 px-5 py-3 font-medium text-slate-950 transition hover:bg-cyan-400 disabled:cursor-not-allowed disabled:opacity-60">{loading ? 'Placing call...' : 'Place call'}</button>
      {status ? <p className="rounded-xl border border-slate-800 bg-slate-950 px-4 py-3 text-sm text-slate-200">{status}</p> : null}
    </form>
  );
}
