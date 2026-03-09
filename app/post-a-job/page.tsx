import { createJob } from "./actions";

export default function PostJobPage() {
  return (
    <main className="min-h-screen bg-[#f5f5f5]">
      <section className="border-b border-slate-200 bg-slate-900">
        <div className="mx-auto max-w-5xl px-6 py-14">
          <h1 className="text-3xl font-bold tracking-tight text-white md:text-4xl">
            Post a Job
          </h1>
          <p className="mt-4 max-w-2xl text-base text-slate-300">
            Reach skilled trades and manufacturing workers across Southwestern
            Ontario.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-6 py-10">
        <div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr]">
          <form
            action={createJob}
            className="rounded-3xl bg-white p-8 shadow-sm ring-1 ring-slate-200"
          >
            <h2 className="text-xl font-semibold text-slate-900">
              Job Details
            </h2>

            <div className="mt-8 grid gap-6 md:grid-cols-2">
              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-slate-900">
                  Job Title
                </label>
                <input
                  name="title"
                  type="text"
                  required
                  className="mt-2 w-full rounded-xl border border-slate-300 px-4 py-3 text-sm"
                  placeholder="Welder, Millwright, CNC Operator..."
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-900">
                  Company Name
                </label>
                <input
                  name="company"
                  type="text"
                  required
                  className="mt-2 w-full rounded-xl border border-slate-300 px-4 py-3 text-sm"
                  placeholder="Company name"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-900">
                  Trade
                </label>
                <input
                  name="trade"
                  type="text"
                  required
                  className="mt-2 w-full rounded-xl border border-slate-300 px-4 py-3 text-sm"
                  placeholder="Welder"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-900">
                  Location
                </label>
                <input
                  name="location"
                  type="text"
                  required
                  className="mt-2 w-full rounded-xl border border-slate-300 px-4 py-3 text-sm"
                  placeholder="Windsor, ON"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-900">
                  City
                </label>
                <input
                  name="city"
                  type="text"
                  required
                  className="mt-2 w-full rounded-xl border border-slate-300 px-4 py-3 text-sm"
                  placeholder="Windsor"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-900">
                  Job Type
                </label>
                <select
                  name="type"
                  required
                  className="mt-2 w-full rounded-xl border border-slate-300 px-4 py-3 text-sm"
                >
                  <option value="">Select job type</option>
                  <option value="Full-Time">Full-Time</option>
                  <option value="Part-Time">Part-Time</option>
                  <option value="Contract">Contract</option>
                  <option value="Day Shift">Day Shift</option>
                  <option value="Night Shift">Night Shift</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-900">
                  Salary
                </label>
                <input
                  name="salary"
                  type="text"
                  className="mt-2 w-full rounded-xl border border-slate-300 px-4 py-3 text-sm"
                  placeholder="$28 - $36/hr"
                />
              </div>

              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-slate-900">
                  Job Description
                </label>
                <textarea
                  name="description"
                  required
                  rows={8}
                  className="mt-2 w-full rounded-xl border border-slate-300 px-4 py-3 text-sm"
                  placeholder="Describe the role..."
                />
              </div>
            </div>

            <button
              type="submit"
              className="mt-8 w-full rounded-xl bg-yellow-400 px-6 py-3 text-sm font-semibold text-slate-900 transition hover:bg-yellow-300"
            >
              Submit Job
            </button>
          </form>

          <aside className="rounded-3xl bg-white p-6 shadow-sm ring-1 ring-slate-200">
            <h3 className="text-lg font-semibold text-slate-900">
              What’s Included
            </h3>

            <ul className="mt-5 space-y-3 text-sm text-slate-600">
              <li>• Skilled trades and manufacturing audience</li>
              <li>• Local Southwestern Ontario reach</li>
              <li>• Pending review before publishing</li>
              <li>• Featured placement available</li>
            </ul>

            <div className="mt-8 rounded-2xl bg-slate-900 p-5 text-white">
              <p className="text-sm text-slate-300">Listing Price</p>
              <p className="mt-2 text-3xl font-bold">$49</p>
              <p className="mt-2 text-sm text-slate-300">
                Featured on homepage for 30 days
              </p>
            </div>
          </aside>
        </div>
      </section>
    </main>
  );
}