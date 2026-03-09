import Link from "next/link";
import { MapPin } from "lucide-react";

type Job = {
  id: string;
  slug: string;
  title: string;
  company: string;
  location: string;
  type: string;
  trade: string;
  salary?: string;
};

export default function JobCard({ job }: { job: Job }) {
  return (
    <article className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-200 transition hover:-translate-y-0.5 hover:shadow-md">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h2 className="text-lg font-semibold text-slate-900">{job.title}</h2>
          <p className="mt-2 text-sm text-slate-700">{job.company}</p>
        </div>

        <span className="rounded-full bg-yellow-100 px-3 py-1 text-xs font-semibold text-slate-800">
          {job.trade}
        </span>
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-3 text-sm text-slate-600">
        <div className="flex items-center gap-1.5">
          <MapPin className="h-4 w-4" />
          <span>{job.location}</span>
        </div>

        <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-700">
          {job.type}
        </span>
      </div>

      {job.salary ? (
        <p className="mt-4 text-sm font-medium text-slate-900">{job.salary}</p>
      ) : null}

      <div className="mt-6">
        <Link
          href={`/jobs/${job.slug}`}
          className="inline-flex rounded-xl bg-slate-900 px-4 py-2 text-sm font-semibold text-white transition hover:bg-slate-800"
        >
          View Job
        </Link>
      </div>
    </article>
  );
}