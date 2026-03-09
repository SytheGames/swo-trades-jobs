import Link from "next/link";

export default function Navbar() {
  return (
    <header className="border-b border-slate-200 bg-white">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-6 py-4">
        <div className="min-w-0">
          <Link href="/" className="block text-5xl font-black tracking-tight leading-none">
            <span className="text-slate-900">SWO</span>
            <span className="text-yellow-400">JOBS</span>
          </Link>

          <p className="mt-1 hidden text-sm text-slate-600 md:block">
            Skilled Trades & Manufacturing Jobs in Southwestern Ontario
          </p>
        </div>

        <nav className="hidden items-center gap-6 lg:flex">
          <Link href="/jobs" className="text-base font-medium text-slate-900 hover:text-slate-700">
            Jobs
          </Link>
          <Link
            href="/employers"
            className="text-base font-medium text-slate-900 hover:text-slate-700"
          >
            Employers
          </Link>
          <Link
            href="/post-a-job"
            className="text-base font-medium text-slate-900 hover:text-slate-700"
          >
            Post a Job
          </Link>
          <Link href="/about" className="text-base font-medium text-slate-900 hover:text-slate-700">
            About
          </Link>
          <Link
            href="/contact"
            className="text-base font-medium text-slate-900 hover:text-slate-700"
          >
            Contact
          </Link>
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <button className="rounded-xl border border-slate-300 px-4 py-2 text-base font-semibold text-slate-900 transition hover:bg-slate-50">
            Sign In
          </button>

          <Link
            href="/post-a-job"
            className="rounded-xl bg-slate-900 px-5 py-2 text-base font-bold text-yellow-400 transition hover:bg-slate-800"
          >
            Post a Job - $49
          </Link>
        </div>
      </div>
    </header>
  );
}