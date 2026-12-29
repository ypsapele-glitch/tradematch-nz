import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Link from "next/link";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "TradeMatch NZ | Find Licensed Tradies in Shortage Areas",
  description: "Connect with licensed plumbers, drainlayers and tradespeople in Waikato, Hamilton and other high-demand New Zealand regions. Free for homeowners.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={`${inter.className} min-h-screen bg-slate-50 text-slate-900`}>
        <header className="border-b bg-white sticky top-0 z-50">
          <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
            <Link href="/" className="font-bold text-xl text-blue-700">
              TradeMatch <span className="text-slate-500 font-normal">NZ</span>
            </Link>
            <nav className="flex items-center gap-6 text-sm font-medium">
              <Link href="/jobs" className="hover:text-blue-600">Find Work</Link>
              <Link href="/jobs/new" className="hover:text-blue-600">Post a Job</Link>
              <Link href="/tradies" className="hover:text-blue-600">For Tradies</Link>
              <Link href="/dashboard" className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700">
                Dashboard
              </Link>
            </nav>
          </div>
        </header>
        <main className="max-w-6xl mx-auto px-4 py-8">{children}</main>
        <footer className="border-t mt-20 py-10 text-center text-sm text-slate-500">
          <p>TradeMatch NZ — Connecting supply & demand in New Zealand’s shortage regions.</p>
          <p className="mt-1">Waikato • Hamilton • Canterbury • Provincial NZ</p>
        </footer>
      </body>
    </html>
  );
}
