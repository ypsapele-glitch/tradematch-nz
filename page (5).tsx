import Link from "next/link";

export default function TradiesPage() {
  return (
    <div className="max-w-3xl mx-auto space-y-12">
      <div className="text-center">
        <h1 className="text-3xl md:text-4xl font-bold">Get more of the right jobs</h1>
        <p className="mt-4 text-lg text-slate-600">
          TradeMatch focuses on shortage regions first — especially Waikato plumbing, 
          drainlaying and gasfitting. Simple pricing, no aggressive lead fees.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <div className="bg-white border rounded-2xl p-6">
          <h3 className="font-semibold text-lg">Basic</h3>
          <p className="text-3xl font-bold mt-2">$39<span className="text-base font-normal text-slate-500">/mo</span></p>
          <ul className="mt-4 space-y-2 text-sm text-slate-600">
            <li>✓ Receive job alerts in your regions</li>
            <li>✓ Quote on open jobs</li>
            <li>✓ Basic profile</li>
            <li>✓ Email support</li>
          </ul>
          <Link
            href="/dashboard"
            className="mt-6 block text-center bg-slate-900 text-white py-2.5 rounded-lg font-medium hover:bg-slate-800"
          >
            Start Basic
          </Link>
        </div>

        <div className="bg-blue-600 text-white rounded-2xl p-6 relative">
          <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-amber-400 text-amber-900 text-xs font-bold px-3 py-1 rounded-full">
            RECOMMENDED
          </div>
          <h3 className="font-semibold text-lg">Pro</h3>
          <p className="text-3xl font-bold mt-2">$79<span className="text-base font-normal text-blue-200">/mo</span></p>
          <ul className="mt-4 space-y-2 text-sm text-blue-100">
            <li>✓ Priority placement in matching</li>
            <li>✓ Instant emergency job alerts</li>
            <li>✓ Featured profile badge</li>
            <li>✓ Higher visibility in search</li>
            <li>✓ Priority support</li>
          </ul>
          <Link
            href="/dashboard"
            className="mt-6 block text-center bg-white text-blue-700 py-2.5 rounded-lg font-medium hover:bg-blue-50"
          >
            Start Pro
          </Link>
        </div>
      </div>

      <div className="bg-slate-100 rounded-2xl p-8 text-center">
        <h3 className="font-semibold text-lg">Why tradies join</h3>
        <p className="mt-3 text-slate-600 max-w-xl mx-auto">
          National platforms often flood metros and under-serve provincial areas. 
          We deliberately prioritise regions with documented shortages so you get 
          jobs that are actually available and local.
        </p>
      </div>
    </div>
  );
}
