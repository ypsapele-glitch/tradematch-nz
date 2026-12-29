import Link from "next/link";

export default function DashboardPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold">Dashboard</h1>
        <p className="text-slate-600 mt-1">Manage jobs, quotes and subscription</p>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        <div className="bg-white border rounded-xl p-6">
          <p className="text-sm text-slate-500">Open jobs (your region)</p>
          <p className="text-3xl font-bold mt-1">3</p>
          <Link href="/jobs" className="text-blue-600 text-sm mt-3 inline-block">View all →</Link>
        </div>
        <div className="bg-white border rounded-xl p-6">
          <p className="text-sm text-slate-500">Active subscription</p>
          <p className="text-3xl font-bold mt-1">Pro</p>
          <p className="text-sm text-slate-500 mt-1">Renews in 22 days</p>
        </div>
        <div className="bg-white border rounded-xl p-6">
          <p className="text-sm text-slate-500">Quotes sent this month</p>
          <p className="text-3xl font-bold mt-1">7</p>
        </div>
      </div>

      <div className="bg-white border rounded-xl p-6">
        <h2 className="font-semibold text-lg mb-4">Quick actions</h2>
        <div className="flex flex-wrap gap-3">
          <Link href="/jobs/new" className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-medium">
            Post a Job
          </Link>
          <Link href="/tradies" className="border px-4 py-2 rounded-lg text-sm font-medium">
            Upgrade / Manage Plan
          </Link>
          <button className="border px-4 py-2 rounded-lg text-sm font-medium text-slate-600">
            Edit Profile (coming)
          </button>
        </div>
      </div>

      <p className="text-sm text-slate-500">
        This is a functional UI shell. Wire to Prisma + NextAuth + Stripe for full live data.
      </p>
    </div>
  );
}
