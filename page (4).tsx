import Link from "next/link";

export default function HomePage() {
  return (
    <div className="space-y-16">
      {/* Hero */}
      <section className="text-center py-16">
        <div className="inline-block bg-blue-100 text-blue-800 text-sm font-medium px-3 py-1 rounded-full mb-6">
          Built for shortage regions • Waikato first
        </div>
        <h1 className="text-4xl md:text-5xl font-bold tracking-tight max-w-3xl mx-auto">
          Find licensed tradies when you need them most
        </h1>
        <p className="mt-6 text-lg text-slate-600 max-w-2xl mx-auto">
          Post a job free. Get quotes from verified plumbers, drainlayers and gasfitters 
          in Hamilton, Waikato and other high-demand areas where demand outstrips supply.
        </p>
        <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            href="/jobs/new"
            className="bg-blue-600 text-white px-8 py-3.5 rounded-xl font-semibold hover:bg-blue-700 transition"
          >
            Post a Job — Free
          </Link>
          <Link
            href="/tradies"
            className="border border-slate-300 px-8 py-3.5 rounded-xl font-semibold hover:bg-white transition"
          >
            I’m a Tradie — Get Leads
          </Link>
        </div>
      </section>

      {/* Value props */}
      <section className="grid md:grid-cols-3 gap-8">
        <div className="bg-white p-6 rounded-2xl border shadow-sm">
          <div className="text-3xl mb-3">🔧</div>
          <h3 className="font-semibold text-lg">Verified & Local</h3>
          <p className="mt-2 text-slate-600 text-sm">
            We prioritise PGDB-licensed plumbers and drainlayers serving Waikato, Hamilton and nearby towns.
          </p>
        </div>
        <div className="bg-white p-6 rounded-2xl border shadow-sm">
          <div className="text-3xl mb-3">⚡</div>
          <h3 className="font-semibold text-lg">Urgency Matching</h3>
          <p className="mt-2 text-slate-600 text-sm">
            Emergency jobs get pushed to available tradies first. Standard jobs still find quality quotes fast.
          </p>
        </div>
        <div className="bg-white p-6 rounded-2xl border shadow-sm">
          <div className="text-3xl mb-3">💰</div>
          <h3 className="font-semibold text-lg">Fair for Tradies</h3>
          <p className="mt-2 text-slate-600 text-sm">
            Simple monthly subscription. No aggressive per-lead fees that eat your margins.
          </p>
        </div>
      </section>

      {/* How it works */}
      <section className="bg-white rounded-2xl border p-8 md:p-12">
        <h2 className="text-2xl font-bold text-center mb-10">How it works</h2>
        <div className="grid md:grid-cols-3 gap-8 text-center">
          <div>
            <div className="w-10 h-10 bg-blue-600 text-white rounded-full flex items-center justify-center mx-auto font-bold">1</div>
            <h3 className="mt-4 font-semibold">Post your job</h3>
            <p className="mt-2 text-sm text-slate-600">Describe the work, location and urgency. Free for homeowners.</p>
          </div>
          <div>
            <div className="w-10 h-10 bg-blue-600 text-white rounded-full flex items-center justify-center mx-auto font-bold">2</div>
            <h3 className="mt-4 font-semibold">Get matched</h3>
            <p className="mt-2 text-sm text-slate-600">Licensed local tradies in your region receive the job and can quote.</p>
          </div>
          <div>
            <div className="w-10 h-10 bg-blue-600 text-white rounded-full flex items-center justify-center mx-auto font-bold">3</div>
            <h3 className="mt-4 font-semibold">Choose & hire</h3>
            <p className="mt-2 text-sm text-slate-600">Compare quotes, message, and hire the right person for the job.</p>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="text-center bg-blue-600 text-white rounded-2xl p-12">
        <h2 className="text-3xl font-bold">Shortage areas need better matching</h2>
        <p className="mt-4 text-blue-100 max-w-xl mx-auto">
          Waikato and other provincial regions still struggle with trades shortages. 
          TradeMatch is built specifically to close that gap.
        </p>
        <Link
          href="/jobs/new"
          className="inline-block mt-8 bg-white text-blue-700 px-8 py-3.5 rounded-xl font-semibold hover:bg-blue-50 transition"
        >
          Post your first job
        </Link>
      </section>
    </div>
  );
}
