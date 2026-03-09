import Link from "next/link";
import { notFound } from "next/navigation";
import { MapPin } from "lucide-react";
import { supabase } from "@/lib/supabase";

type JobPageProps = {
  params: Promise<{
    slug: string;
  }>;
};

export default async function JobDetailPage({ params }: JobPageProps) {
  const { slug } = await params;

  const { data: job, error } = await supabase
    .from("jobs")
    .select("*")
    .eq("slug", slug)
    .eq("status", "published")
    .single();

  if (error || !job) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-[#f5f5f5]">
      <section className="border-b border-slate-200 bg-slate-900">
        <div className="mx-auto max-w-5xl px-6 py-12">
          <Link
            href="/jobs"
            className="text-sm font-medium text-slate-300 hover:text-white"
          >
            ← Back to jobs
          </Link>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <span className="rounded-full bg-yellow-100 px-3 py-1 text-xs font-semibold text-slate-800">
              {job.trade}
            </span>
            <span className="rounded-full bg-slate-700 px-3 py-1 text-xs font-semibold text-white">
              {job.type}
            </span>
          </div>

          <h1 className="mt-4 text-3xl font-bold tracking-tight text-white md:text-4xl">
            {job.title}
          </h1>

          <p className="mt-3 text-lg text-slate-200">{job.company}</p>

          <div className="mt-4 flex flex-wrap items-center gap-4 text-sm text-slate-300">
            <div className="flex items-center gap-2">
              <MapPin className="h-4 w-4" />
              <span>{job.location}</span>
            </div>

            {job.salary ? <span>{job.salary}</span> : null}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-6 py-10">
        <div className="grid gap-8 lg:grid-cols-[1.6fr_0.8fr]">
          <div className="rounded-3xl bg-white p-8 shadow-sm ring-1 ring-slate-200">
            <h2 className="text-xl font-semibold text-slate-900">
              Job Description
            </h2>
            <p className="mt-4 whitespace-pre-line leading-7 text-slate-600">
              {job.description}
            </p>
          </div>

          <aside className="rounded-3xl bg-white p-6 shadow-sm ring-1 ring-slate-200">
            <h3 className="text-lg font-semibold text-slate-900">
              Quick Overview
            </h3>

            <div className="mt-5 space-y-4 text-sm text-slate-600">
              <div>
                <p className="font-medium text-slate-900">Company</p>
                <p className="mt-1">{job.company}</p>
              </div>

              <div>
                <p className="font-medium text-slate-900">Location</p>
                <p className="mt-1">{job.location}</p>
              </div>

              <div>
                <p className="font-medium text-slate-900">Trade</p>
                <p className="mt-1">{job.trade}</p>
              </div>

              <div>
                <p className="font-medium text-slate-900">Job Type</p>
                <p className="mt-1">{job.type}</p>
              </div>

              {job.salary ? (
                <div>
                  <p className="font-medium text-slate-900">Salary</p>
                  <p className="mt-1">{job.salary}</p>
                </div>
              ) : null}
            </div>

            <button className="mt-8 w-full rounded-xl bg-yellow-400 px-5 py-3 text-sm font-semibold text-slate-900 transition hover:bg-yellow-300">
              Apply Now
            </button>
          </aside>
        </div>
      </section>
    </main>
  );
}