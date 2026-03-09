"use client";

import { useMemo, useState } from "react";
import JobCard from "@/components/JobCard";

type Job = {
  id: string;
  slug: string;
  title: string;
  company: string;
  location: string;
  city: string;
  trade: string;
  type: string;
  salary?: string;
  description: string;
  featured?: boolean;
  status?: string;
  created_at?: string;
};

type JobsSearchProps = {
  jobs: Job[];
  initialKeyword?: string;
  initialCity?: string;
};

export default function JobsSearch({
  jobs,
  initialKeyword = "",
  initialCity = "All Cities",
}: JobsSearchProps) {
  const [keyword, setKeyword] = useState(initialKeyword);
  const [city, setCity] = useState(initialCity);
  const [trade, setTrade] = useState("All Trades");
  const [jobType, setJobType] = useState("All Types");

  const cities = useMemo(
    () => ["All Cities", ...Array.from(new Set(jobs.map((job) => job.city)))],
    [jobs]
  );

  const trades = useMemo(
    () => ["All Trades", ...Array.from(new Set(jobs.map((job) => job.trade)))],
    [jobs]
  );

  const jobTypes = useMemo(
    () => ["All Types", ...Array.from(new Set(jobs.map((job) => job.type)))],
    [jobs]
  );

  const filteredJobs = useMemo(() => {
    return jobs.filter((job) => {
      const matchesKeyword =
        keyword.trim() === "" ||
        job.title.toLowerCase().includes(keyword.toLowerCase()) ||
        job.company.toLowerCase().includes(keyword.toLowerCase()) ||
        job.location.toLowerCase().includes(keyword.toLowerCase()) ||
        job.trade.toLowerCase().includes(keyword.toLowerCase()) ||
        job.description.toLowerCase().includes(keyword.toLowerCase());

      const matchesCity = city === "All Cities" || job.city === city;
      const matchesTrade = trade === "All Trades" || job.trade === trade;
      const matchesType = jobType === "All Types" || job.type === jobType;

      return matchesKeyword && matchesCity && matchesTrade && matchesType;
    });
  }, [jobs, keyword, city, trade, jobType]);

  function resetFilters() {
    setKeyword("");
    setCity("All Cities");
    setTrade("All Trades");
    setJobType("All Types");
  }

  return (
    <div className="mt-10">
      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          <div>
            <label className="block text-sm font-medium text-slate-700">
              Search
            </label>
            <input
              type="text"
              value={keyword}
              onChange={(e) => setKeyword(e.target.value)}
              placeholder="Welder, Windsor, night shift..."
              className="mt-2 w-full rounded-xl border border-slate-300 px-4 py-3 outline-none placeholder:text-slate-400 focus:border-slate-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700">
              City
            </label>
            <select
              value={city}
              onChange={(e) => setCity(e.target.value)}
              className="mt-2 w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-slate-500"
            >
              {cities.map((item) => (
                <option key={item}>{item}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700">
              Trade
            </label>
            <select
              value={trade}
              onChange={(e) => setTrade(e.target.value)}
              className="mt-2 w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-slate-500"
            >
              {trades.map((item) => (
                <option key={item}>{item}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700">
              Job Type
            </label>
            <select
              value={jobType}
              onChange={(e) => setJobType(e.target.value)}
              className="mt-2 w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-slate-500"
            >
              {jobTypes.map((item) => (
                <option key={item}>{item}</option>
              ))}
            </select>
          </div>
        </div>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
          <p className="text-sm text-slate-600">
            {filteredJobs.length} job{filteredJobs.length === 1 ? "" : "s"} found
          </p>

          <button
            type="button"
            onClick={resetFilters}
            className="rounded-xl border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-50"
          >
            Reset Filters
          </button>
        </div>
      </div>

      {filteredJobs.length > 0 ? (
        <div className="mt-8 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {filteredJobs.map((job) => (
            <JobCard key={job.id} job={job} />
          ))}
        </div>
      ) : (
        <div className="mt-8 rounded-2xl border border-dashed border-slate-300 bg-slate-50 px-6 py-12 text-center">
          <h2 className="text-xl font-semibold text-slate-900">No jobs found</h2>
          <p className="mt-2 text-slate-600">
            Try changing your search or filters.
          </p>
        </div>
      )}
    </div>
  );
}