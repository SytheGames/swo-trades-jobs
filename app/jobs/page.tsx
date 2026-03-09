import JobsSearch from "@/components/JobsSearch";
import { supabase } from "@/lib/supabase";

type JobsPageProps = {
  searchParams: Promise<{
    keyword?: string;
    city?: string;
  }>;
};

export default async function JobsPage({ searchParams }: JobsPageProps) {
  const params = await searchParams;

  const { data: jobs, error } = await supabase
    .from("jobs")
    .select("*")
    .eq("status", "published")
    .order("created_at", { ascending: false });

  if (error) {
    return (
      <main className="min-h-screen bg-white">
        <div className="mx-auto max-w-6xl px-6 py-16">
          <h1 className="text-4xl font-bold text-slate-900">Jobs</h1>
          <p className="mt-4 text-red-600">Error loading jobs.</p>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-white">
      <div className="mx-auto max-w-6xl px-6 py-16">
        <h1 className="text-4xl font-bold text-slate-900">
          Skilled Trades Jobs in Southwestern Ontario
        </h1>

        <p className="mt-4 max-w-3xl text-slate-600">
          Browse welding, millwright, CNC, electrician, machinist, forklift,
          and manufacturing jobs across Windsor, Chatham-Kent, London, and
          Sarnia.
        </p>

        <JobsSearch
          jobs={jobs ?? []}
          initialKeyword={params.keyword ?? ""}
          initialCity={params.city ?? "All Cities"}
        />
      </div>
    </main>
  );
}