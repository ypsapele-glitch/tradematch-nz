import Link from "next/link";

// Placeholder data — replace with Prisma query in production
const sampleJobs = [
  {
    id: "1",
    title: "Blocked sewer / drain clearance",
    suburb: "Hamilton East",
    region: "Waikato",
    tradeType: "DRAINLAYING",
    urgency: "EMERGENCY",
    createdAt: "2 hours ago",
  },
  {
    id: "2",
    title: "Hot water cylinder replacement",
    suburb: "Cambridge",
    region: "Waikato",
    tradeType: "PLUMBING",
    urgency: "URGENT",
    createdAt: "5 hours ago",
  },
  {
    id: "3",
    title: "Bathroom renovation plumbing",
    suburb: "Te Awamutu",
    region: "Waikato",
    tradeType: "PLUMBING",
    urgency: "STANDARD",
    createdAt: "1 day ago",
  },
];

export default function JobsPage() {
  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold">Open Jobs</h1>
          <p className="text-slate-600 mt-1">Current demand in Waikato & surrounding areas</p>
        </div>
        <Link
          href="/jobs/new"
          className="bg-blue-600 text-white px-5 py-2.5 rounded-lg font-medium hover:bg-blue-700"
        >
          + Post Job
        </Link>
      </div>

      <div className="space-y-4">
        {sampleJobs.map((job) => (
          <Link
            key={job.id}
            href={`/jobs/${job.id}`}
            className="block bg-white border rounded-xl p-5 hover:border-blue-300 hover:shadow-sm transition"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <h2 className="font-semibold text-lg">{job.title}</h2>
                <p className="text-sm text-slate-500 mt-1">
                  {job.suburb}, {job.region} • {job.tradeType.replace("_", " ")}
                </p>
              </div>
              <div className="text-right shrink-0">
                <span
                  className={`inline-block text-xs font-medium px-2.5 py-1 rounded-full ${
                    job.urgency === "EMERGENCY"
                      ? "bg-red-100 text-red-700"
                      : job.urgency === "URGENT"
                      ? "bg-amber-100 text-amber-700"
                      : "bg-slate-100 text-slate-600"
                  }`}
                >
                  {job.urgency}
                </span>
                <p className="text-xs text-slate-400 mt-2">{job.createdAt}</p>
              </div>
            </div>
          </Link>
        ))}
      </div>

      <p className="text-center text-sm text-slate-500 mt-10">
        In production this list is live from the database and filtered by region/trade.
      </p>
    </div>
  );
}
