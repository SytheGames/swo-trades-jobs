export default function ContactPage() {
  return (
    <main className="min-h-screen bg-white">
      <div className="mx-auto max-w-3xl px-6 py-16">
        <h1 className="text-4xl font-bold">Contact</h1>
        <p className="mt-4 text-slate-600">
          Questions about posting a job or partnering with SWO Jobs? Reach out
          below.
        </p>

        <form className="mt-10 space-y-6 rounded-xl border border-slate-200 p-8 shadow-sm">
          <div>
            <label className="block text-sm font-medium">Name</label>
            <input
              type="text"
              className="mt-2 w-full rounded-lg border border-slate-300 px-4 py-3"
              placeholder="Your name"
            />
          </div>

          <div>
            <label className="block text-sm font-medium">Email</label>
            <input
              type="email"
              className="mt-2 w-full rounded-lg border border-slate-300 px-4 py-3"
              placeholder="you@example.com"
            />
          </div>

          <div>
            <label className="block text-sm font-medium">Message</label>
            <textarea
              rows={6}
              className="mt-2 w-full rounded-lg border border-slate-300 px-4 py-3"
              placeholder="How can we help?"
            />
          </div>

          <button
            type="submit"
            className="rounded-xl bg-slate-900 px-6 py-3 font-semibold text-white hover:bg-slate-800"
          >
            Send Message
          </button>
        </form>
      </div>
    </main>
  );
}