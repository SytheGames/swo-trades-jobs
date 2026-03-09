"use client";

import { useRouter } from "next/navigation";
import { FormEvent, useState } from "react";
import { ChevronDown, MapPin, Search } from "lucide-react";

const cities = [
  "All Cities",
  "Windsor",
  "Chatham-Kent",
  "London",
  "Sarnia",
  "Leamington",
  "St. Thomas",
];

export default function HomeSearch() {
  const router = useRouter();
  const [keyword, setKeyword] = useState("");
  const [city, setCity] = useState("All Cities");

  function handleSubmit(e: FormEvent) {
    e.preventDefault();

    const params = new URLSearchParams();

    if (keyword.trim()) {
      params.set("keyword", keyword.trim());
    }

    if (city !== "All Cities") {
      params.set("city", city);
    }

    router.push(`/jobs?${params.toString()}`);
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="grid gap-3 md:grid-cols-[1.15fr_1fr_260px]"
    >
      <div className="flex items-center gap-3 rounded-2xl border border-transparent px-5 py-4">
        <Search className="h-7 w-7 text-slate-700" />
        <input
          type="text"
          value={keyword}
          onChange={(e) => setKeyword(e.target.value)}
          placeholder="Job title, trade, or keyword"
          className="w-full border-0 bg-transparent text-base text-slate-900 outline-none placeholder:text-slate-500"
        />
      </div>

      <div className="flex items-center gap-3 border-l border-slate-200 px-5 py-4">
        <MapPin className="h-7 w-7 text-slate-700" />
        <select
          value={city}
          onChange={(e) => setCity(e.target.value)}
          className="w-full appearance-none bg-transparent text-base text-slate-900 outline-none"
        >
          {cities.map((cityOption) => (
            <option key={cityOption}>{cityOption}</option>
          ))}
        </select>
        <ChevronDown className="h-6 w-6 text-slate-700" />
      </div>

      <button
        type="submit"
        className="rounded-2xl bg-yellow-400 px-8 py-4 text-base font-bold text-slate-900 transition hover:bg-yellow-300"
      >
        Search Jobs
      </button>
    </form>
  );
}