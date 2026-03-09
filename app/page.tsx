import Link from "next/link";
import {
  Briefcase,
  CircleDollarSign,
  GraduationCap,
  MapPin,
} from "lucide-react";
import HomeSearch from "@/components/HomeSearch";
import { supabase } from "@/lib/supabase";

const popularSearches = [
  "Welders",
  "Millwrights",
  "CNC Operators",
  "Electricians",
  "Maintenance",
  "Forklift Operators",
];

export default async function HomePage() {
  const { data: featuredJobs, error } = await supabase
    .from("jobs")
    .select("*")
    .eq("status", "published")
    .eq("featured", true)
    .order("created_at", { ascending: false })
    .limit(4);

  return (
    <main className="min-h-screen bg-[#f5f5f5] text-slate-900">
      <section className="relative overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1645651964715-d200ce0939cc')",
          }}
        />
        <div className="absolute inset-0 bg-slate-950/65" />

        <div className="relative mx-auto max-w-7xl px-6 py-14 md:py-20">
          <div className="max-w-4xl">
            <h1 className="max-w-4xl text-3xl font-bold leading-tight tracking-tight text-white md:text-5xl">
              Find Skilled Trades & Manufacturing Jobs{" "}
              <span className="text-yellow-400">in Southwestern Ontario</span>
            </h1>

            <p className="mt-6 max-w-3xl text-base text-white/90 md:text-lg">
              Local employers hiring welders, millwrights, CNC operators,
              electricians & more.
            </p>
          </div>

          <div className="mt-10 rounded-2xl border border-white/15 bg-white p-3 shadow-2xl">
            <HomeSearch />
          </div>

          <div className="mt-7 flex flex-wrap items-center gap-3 text-white">
            <span className="text-lg font-semibold">Popular Searches:</span>

            {popularSearches.map((item) => (
              <Link
                key={item}
                href={`/jobs?keyword=${encodeURIComponent(item)}`}
                className="rounded-xl bg-slate-700/90 px-4 py-2 text-sm font-semibold text-white transition hover:bg-slate-600"
              >
                {item}
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-10">
        <div className="flex items-center justify-between gap-4">
          <h2 className="text-4xl font-bold tracking-tight text-slate-900">
            Featured Jobs
          </h2>

          <Link
            href="/jobs"
            className="text-xl font-semibold text-slate-900 underline decoration-yellow-400 underline-offset-8"
          >
            View All Jobs
          </Link>
        </div>

        {error ? (
          <div className="mt-8 rounded-2xl border border-red-200 bg-red-50 px-6 py-5 text-red-700">
            Could not load featured jobs.
          </div>
        ) : featuredJobs && featuredJobs.length > 0 ? (
          <div className="mt-8 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
            {featuredJobs.map((job) => (
              <article
                key={job.id}
                className="rounded-2xl bg-white p-7 shadow-sm ring-1 ring-slate-200"
              >
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h3 className="text-2xl font-bold text-slate-900">
                      {job.title}
                    </h3>
                    <p className="mt-3 text-xl text-slate-700">{job.company}</p>
                  </div>

                  <button
                    type="button"
                    className="text-slate-700"
                    aria-label="Save job"
                  >
                    ☆
                  </button>
                </div>

                <div className="mt-6 flex flex-wrap items-center gap-3 text-slate-700">
                  <div className="flex items-center gap-2 text-lg">
                    <MapPin className="h-5 w-5" />
                    <span>{job.location}</span>
                  </div>

                  <span className="rounded-xl bg-slate-100 px-4 py-2 text-base font-semibold text-slate-800">
                    {job.type}
                  </span>
                </div>

                <div className="mt-6">
                  <Link
                    href={`/jobs/${job.slug}`}
                    className="inline-flex text-base font-semibold text-slate-900 hover:underline"
                  >
                    View Job
                  </Link>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="mt-8 rounded-2xl border border-dashed border-slate-300 bg-slate-50 px-6 py-12 text-center">
            <h3 className="text-xl font-semibold text-slate-900">
              No featured jobs yet
            </h3>
            <p className="mt-2 text-slate-600">
              Featured listings will appear here once they are approved and marked
              as featured.
            </p>
          </div>
        )}

        <div className="mt-10 rounded-[28px] bg-white px-8 py-10 shadow-sm ring-1 ring-slate-200">
          <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-4">
            <div className="flex flex-col items-center text-center">
              <MapPin className="h-9 w-9 text-yellow-500" />
              <h3 className="mt-4 text-2xl font-bold text-slate-900">
                Local Jobs
              </h3>
              <p className="mt-2 text-xl text-slate-600">Across SW Ontario</p>
            </div>

            <div className="flex flex-col items-center border-slate-200 text-center xl:border-l">
              <Briefcase className="h-9 w-9 text-yellow-500" />
              <h3 className="mt-4 text-2xl font-bold text-slate-900">
                Top Employers
              </h3>
              <p className="mt-2 text-xl text-slate-600">Hiring Now</p>
            </div>

            <div className="flex flex-col items-center border-slate-200 text-center xl:border-l">
              <CircleDollarSign className="h-9 w-9 text-yellow-500" />
              <h3 className="mt-4 text-2xl font-bold text-slate-900">
                Competitive Pay
              </h3>
              <p className="mt-2 text-xl text-slate-600">Great Benefits</p>
            </div>

            <div className="flex flex-col items-center border-slate-200 text-center xl:border-l">
              <GraduationCap className="h-9 w-9 text-yellow-500" />
              <h3 className="mt-4 text-2xl font-bold text-slate-900">
                Apprenticeships
              </h3>
              <p className="mt-2 text-xl text-slate-600">Apply Today</p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}