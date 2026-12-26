import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

export default function NotFound() {
  return (
    <section className="max-w-3xl mx-auto px-6 py-28 text-center">
      <p className="text-xs font-semibold tracking-[0.16em] uppercase text-[#ED1C24] mb-3">
        404
      </p>
      <h1 className="font-display text-4xl sm:text-5xl font-semibold text-[#00529C] dark:text-white">
        Page Not Found
      </h1>
      <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 mt-4">
        The requested page could not be located on Tsemex Business Group.
      </p>
      <Link
        href="/"
        className="inline-flex items-center gap-2 mt-8 px-6 py-3 bg-[#00529C] text-white text-sm font-semibold hover:bg-[#003A70] transition-colors"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>Return Home</span>
      </Link>
    </section>
  );
}
