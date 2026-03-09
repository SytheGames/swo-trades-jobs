import Link from "next/link";
import {
  deleteJob,
  publishJob,
  toggleFeaturedJob,
  unpublishJob,
} from "./actions";
import { supabase } from "@/lib/supabase";

function StatusBadge({ status }: { status: string }) {
  if (status === "published") {
    return (
      <span className="rounded-full bg-green-100 px-3 py-1 text-xs font-semibold text-green-700">
        Published
      </span>
    );
  }

  return (
    <span className="rounded-full bg-yellow-100 px-3 py-1 text-xs font-semibold text-yellow-800">
        Pending
      </span>
    );
}

function FeaturedBadge({ featured }: { featured: boolean }) {
  if (featured) {
    return (
      <span className="rounded-full bg-blue-100 px-3 py-1 text-xs font-semibold text-blue-700">
        Featured
      </span>
    );
  }

  return (
    <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-600">
      Standard
    </span>
  );
}

type AdminJobsPageProps = {
  searchParams: Promise<{
    status?: string;
    featured?: string;
  }>;
};

export default async function AdminJobsPage({
  searchParams,
}: AdminJobsPageProps) {
  const params = await searchParams;
  const statusFilter = params.status ?? "all";
  const featuredFilter = params.featured ?? "all";

  let query = supabase.from("jobs").select("*").order("created_at", {
    ascending: false,
  });

  if (statusFilter === "pending" || statusFilter === "published") {
    query = query.eq("status", statusFilter);
  }

  if (featuredFilter === "true") {
    query = query.eq("featured", true);
  } else if (featuredFilter === "false") {
    query = query.eq("featured", false);
  }

  const { data: jobs, error } = await query;

  if (error) {
    return (
      <main className="min-h-screen bg-[#f5f5f5]">
        <div className="mx-auto max-w-7xl px-6 py-16">
          <h1 className="text-3xl font-bold text-slate-900">Admin Dashboard</h1>
          <p className="mt-4 text-red-600">Error loading jobs.</p>
        </div>
      </main>
    );
  }

  const { data: allJobs } = await supabase.from("jobs").select("*");

  const totalJobs = allJobs?.length ?? 0;
  const publishedJobs =
    allJobs?.filter((job) => job.status === "published").length ?? 0;
  const pendingJobs =
    allJobs?.filter((job) => job.status === "pending").length ?? 0;
  const featuredJobs = allJobs?.filter((job) => job.featured).length ?? 0;

  function filterLink(nextStatus: string, nextFeatured: string) {
    const qs = new URLSearchParams();

    if (nextStatus !== "all") {
      qs.set("status", nextStatus);
    }

    if (nextFeatured !== "all") {
      qs.set("featured", nextFeatured);
    }

    const queryString = qs.toString();
    return queryString ? `/admin/jobs?${queryString}` : "/admin/jobs";
  }

  function tabClass(active: boolean) {
    return active
      ? "rounded-xl bg-slate-900 px-4 py-2 text-sm font-semibold text-white"
      : "rounded-xl border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50";
  }

  return (
    <main className="min-h-screen bg-[#f5f5f5]">
      <section className="border-b border-slate-200 bg-slate-900">
        <div className="mx-auto max-w-7xl px-6 py-14">
          <p className="text-sm font-medium uppercase tracking-wide text-yellow-400">
            SWO Jobs Admin
          </p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight text-white md:text-4xl">
            Job Listings Dashboard
          </h1>
          <p className="mt-4 max-w-2xl text-base text-slate-300">
            Review pending submissions, publish listings, manage featured jobs,
            and keep the board current.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-10">
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          <div className="rounded-2xl bg-white p-5 shadow-sm ring-1 ring-slate-200">
            <p className="text-sm text-slate-500">Total Jobs</p>
            <p className="mt-2 text-3xl font-bold text-slate-900">{totalJobs}</p>
          </div>

          <div className="rounded-2xl bg-white p-5 shadow-sm ring-1 ring-slate-200">
            <p className="text-sm text-slate-500">Published</p>
            <p className="mt-2 text-3xl font-bold text-slate-900">
              {publishedJobs}
            </p>
          </div>

          <div className="rounded-2xl bg-white p-5 shadow-sm ring-1 ring-slate-200">
            <p className="text-sm text-slate-500">Pending</p>
            <p className="mt-2 text-3xl font-bold text-slate-900">
              {pendingJobs}
            </p>
          </div>

          <div className="rounded-2xl bg-white p-5 shadow-sm ring-1 ring-slate-200">
            <p className="text-sm text-slate-500">Featured</p>
            <p className="mt-2 text-3xl font-bold text-slate-900">
              {featuredJobs}
            </p>
          </div>
        </div>

        <div className="mt-8 rounded-3xl bg-white p-5 shadow-sm ring-1 ring-slate-200">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <h2 className="text-xl font-semibold text-slate-900">Filters</h2>
              <p className="mt-1 text-sm text-slate-500">
                Narrow the dashboard to specific listing states.
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              <Link
                href={filterLink("all", featuredFilter)}
                className={tabClass(statusFilter === "all")}
              >
                All
              </Link>
              <Link
                href={filterLink("pending", featuredFilter)}
                className={tabClass(statusFilter === "pending")}
              >
                Pending
              </Link>
              <Link
                href={filterLink("published", featuredFilter)}
                className={tabClass(statusFilter === "published")}
              >
                Published
              </Link>
              <Link
                href={filterLink(statusFilter, "true")}
                className={tabClass(featuredFilter === "true")}
              >
                Featured
              </Link>
              <Link
                href={filterLink(statusFilter, "false")}
                className={tabClass(featuredFilter === "false")}
              >
                Standard
              </Link>
              <Link
                href="/admin/jobs"
                className="rounded-xl border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50"
              >
                Reset
              </Link>
            </div>
          </div>
        </div>

        <div className="mt-8 rounded-3xl bg-white shadow-sm ring-1 ring-slate-200">
          <div className="border-b border-slate-200 px-6 py-5">
            <h2 className="text-xl font-semibold text-slate-900">All Listings</h2>
            <p className="mt-1 text-sm text-slate-500">
              {jobs?.length ?? 0} result{jobs?.length === 1 ? "" : "s"} shown
            </p>
          </div>

          {jobs && jobs.length > 0 ? (
            <div className="overflow-x-auto">
              <table className="min-w-full">
                <thead className="bg-slate-50">
                  <tr className="text-left text-sm text-slate-500">
                    <th className="px-6 py-4 font-medium">Job</th>
                    <th className="px-6 py-4 font-medium">Location</th>
                    <th className="px-6 py-4 font-medium">Status</th>
                    <th className="px-6 py-4 font-medium">Featured</th>
                    <th className="px-6 py-4 font-medium">Created</th>
                    <th className="px-6 py-4 font-medium">Actions</th>
                  </tr>
                </thead>

                <tbody>
                  {jobs.map((job) => (
                    <tr key={job.id} className="border-t border-slate-200">
                      <td className="px-6 py-5 align-top">
                        <div>
                          <p className="text-sm font-semibold text-slate-900">
                            {job.title}
                          </p>
                          <p className="mt-1 text-sm text-slate-600">
                            {job.company}
                          </p>

                          <div className="mt-3 flex flex-wrap gap-2">
                            <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-700">
                              {job.trade}
                            </span>
                            <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-700">
                              {job.type}
                            </span>
                          </div>
                        </div>
                      </td>

                      <td className="px-6 py-5 align-top text-sm text-slate-600">
                        <p>{job.location}</p>
                        <p className="mt-1 text-slate-500">{job.city}</p>
                      </td>

                      <td className="px-6 py-5 align-top">
                        <StatusBadge status={job.status} />
                      </td>

                      <td className="px-6 py-5 align-top">
                        <FeaturedBadge featured={!!job.featured} />
                      </td>

                      <td className="px-6 py-5 align-top text-sm text-slate-600">
                        {job.created_at
                          ? new Date(job.created_at).toLocaleDateString()
                          : "—"}
                      </td>

                      <td className="px-6 py-5 align-top">
                        <div className="flex min-w-[260px] flex-wrap gap-2">
                          {job.status === "pending" ? (
                            <form action={publishJob}>
                              <input type="hidden" name="id" value={job.id} />
                              <button
                                type="submit"
                                className="rounded-xl bg-green-600 px-3 py-2 text-xs font-semibold text-white transition hover:bg-green-700"
                              >
                                Publish
                              </button>
                            </form>
                          ) : (
                            <form action={unpublishJob}>
                              <input type="hidden" name="id" value={job.id} />
                              <button
                                type="submit"
                                className="rounded-xl bg-amber-500 px-3 py-2 text-xs font-semibold text-white transition hover:bg-amber-600"
                              >
                                Unpublish
                              </button>
                            </form>
                          )}

                          <form action={toggleFeaturedJob}>
                            <input type="hidden" name="id" value={job.id} />
                            <input
                              type="hidden"
                              name="featured"
                              value={job.featured ? "true" : "false"}
                            />
                            <button
                              type="submit"
                              className="rounded-xl border border-slate-300 px-3 py-2 text-xs font-semibold text-slate-800 transition hover:bg-slate-50"
                            >
                              {job.featured ? "Remove Feature" : "Feature"}
                            </button>
                          </form>

                          <form action={deleteJob}>
                            <input type="hidden" name="id" value={job.id} />
                            <button
                              type="submit"
                              className="rounded-xl border border-red-200 px-3 py-2 text-xs font-semibold text-red-600 transition hover:bg-red-50"
                            >
                              Delete
                            </button>
                          </form>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <div className="px-6 py-12 text-center">
              <h3 className="text-lg font-semibold text-slate-900">
                No jobs match these filters
              </h3>
              <p className="mt-2 text-sm text-slate-500">
                Try switching the dashboard filters.
              </p>
            </div>
          )}
        </div>
      </section>
    </main>
  );
}