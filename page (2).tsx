"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function NewJobPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    title: "",
    description: "",
    tradeType: "PLUMBING",
    urgency: "STANDARD",
    suburb: "",
    region: "Waikato",
    budgetMin: "",
    budgetMax: "",
  });

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    // In production: POST to /api/jobs
    // For now simulate success
    await new Promise((r) => setTimeout(r, 800));
    alert("Job posted successfully! (Demo mode — wire to API + Prisma for live)");
    router.push("/jobs");
    setLoading(false);
  }

  return (
    <div className="max-w-2xl mx-auto">
      <h1 className="text-3xl font-bold mb-2">Post a Job</h1>
      <p className="text-slate-600 mb-8">Free for homeowners. Get quotes from licensed local tradies.</p>

      <form onSubmit={handleSubmit} className="bg-white border rounded-2xl p-6 md:p-8 space-y-6">
        <div>
          <label className="block text-sm font-medium mb-1.5">Job title</label>
          <input
            required
            className="w-full border rounded-lg px-3 py-2.5 focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="e.g. Blocked drain / Hot water cylinder"
            value={form.title}
            onChange={(e) => setForm({ ...form, title: e.target.value })}
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-1.5">Description</label>
          <textarea
            required
            rows={4}
            className="w-full border rounded-lg px-3 py-2.5 focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Describe the problem, access, preferred times..."
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium mb-1.5">Trade</label>
            <select
              className="w-full border rounded-lg px-3 py-2.5"
              value={form.tradeType}
              onChange={(e) => setForm({ ...form, tradeType: e.target.value })}
            >
              <option value="PLUMBING">Plumbing</option>
              <option value="DRAINLAYING">Drainlaying</option>
              <option value="GASFITTING">Gasfitting</option>
              <option value="ELECTRICAL">Electrical</option>
              <option value="GENERAL">General / Other</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium mb-1.5">Urgency</label>
            <select
              className="w-full border rounded-lg px-3 py-2.5"
              value={form.urgency}
              onChange={(e) => setForm({ ...form, urgency: e.target.value })}
            >
              <option value="EMERGENCY">Emergency</option>
              <option value="URGENT">Urgent (this week)</option>
              <option value="STANDARD">Standard</option>
              <option value="FLEXIBLE">Flexible</option>
            </select>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium mb-1.5">Suburb / Town</label>
            <input
              required
              className="w-full border rounded-lg px-3 py-2.5"
              placeholder="Hamilton East, Cambridge..."
              value={form.suburb}
              onChange={(e) => setForm({ ...form, suburb: e.target.value })}
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1.5">Region</label>
            <select
              className="w-full border rounded-lg px-3 py-2.5"
              value={form.region}
              onChange={(e) => setForm({ ...form, region: e.target.value })}
            >
              <option value="Waikato">Waikato</option>
              <option value="Auckland">Auckland</option>
              <option value="Canterbury">Canterbury</option>
              <option value="Bay of Plenty">Bay of Plenty</option>
              <option value="Other">Other</option>
            </select>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium mb-1.5">Budget min (optional)</label>
            <input
              type="number"
              className="w-full border rounded-lg px-3 py-2.5"
              placeholder="NZD"
              value={form.budgetMin}
              onChange={(e) => setForm({ ...form, budgetMin: e.target.value })}
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1.5">Budget max (optional)</label>
            <input
              type="number"
              className="w-full border rounded-lg px-3 py-2.5"
              placeholder="NZD"
              value={form.budgetMax}
              onChange={(e) => setForm({ ...form, budgetMax: e.target.value })}
            />
          </div>
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-blue-600 text-white py-3 rounded-xl font-semibold hover:bg-blue-700 disabled:opacity-60"
        >
          {loading ? "Posting..." : "Post Job Free"}
        </button>
      </form>
    </div>
  );
}
