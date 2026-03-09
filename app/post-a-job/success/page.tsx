import Link from "next/link";

export default function PostJobSuccessPage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-white px-6">
      <div className="max-w-xl rounded-2xl border border-slate-200 p-8 text-center shadow-sm">
        <h1 className="text-3xl font-bold text-slate-900">
          Job submitted successfully
        </h1>

        <p className="mt-4 text-slate-600">
          Your listing has been submitted and is currently pending review.
        </p>

        <div className="mt-6 flex justify-center gap-4">
          <Link
            href="/"
            className="rounded-xl bg-slate-900 px-5 py-3 font-semibold text-white hover:bg-slate-800"
          >
            Back Home
          </Link>

          <Link
            href="/jobs"
            className="rounded-xl border border-slate-300 px-5 py-3 font-semibold text-slate-900 hover:bg-slate-50"
          >
            Browse Jobs
          </Link>
        </div>
      </div>
    </main>
  );
}