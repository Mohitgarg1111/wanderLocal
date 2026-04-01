import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "404 — Lost on the trail?",
};

export default function NotFound() {
  return (
    <div className="min-h-screen bg-brand-50 flex flex-col items-center justify-center px-6 text-center pt-[68px]">
      <p className="font-serif text-[120px] leading-none text-brand-200 font-bold select-none">
        404
      </p>
      <h1 className="font-serif text-3xl text-forest font-bold mt-4 mb-3">
        Lost on the trail?
      </h1>
      <p className="text-stone-muted text-[15px] max-w-sm leading-relaxed mb-8">
        This page doesn't exist — but plenty of beautiful hidden places do.
      </p>
      <div className="flex gap-4 flex-wrap justify-center">
        <Link
          href="/"
          className="px-6 py-3 rounded-lg bg-amber-primary text-white text-sm font-bold hover:bg-amber-dark transition-colors"
        >
          Back to Home
        </Link>
        <Link
          href="/destinations"
          className="px-6 py-3 rounded-lg border border-brand-300 text-forest text-sm font-semibold hover:bg-brand-100 transition-colors"
        >
          Browse Destinations
        </Link>
      </div>
    </div>
  );
}
