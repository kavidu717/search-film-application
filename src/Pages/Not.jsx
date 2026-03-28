import { Link } from "react-router-dom";
import { FaHome, FaSearch, FaArrowLeft } from "react-icons/fa";

export default function Not() {
  return (
    <section className="flex min-h-screen items-center justify-center bg-gradient-to-br from-black via-amber-950/20 to-slate-950 px-4 py-10 text-white">
      <div className="w-full max-w-3xl rounded-3xl border border-amber-300/15 bg-gradient-to-b from-black/80 via-amber-950/30 to-slate-950/80 p-8 text-center shadow-2xl backdrop-blur-md sm:p-12">
        <p className="mb-3 text-sm font-semibold uppercase tracking-[0.3em] text-amber-300">
          Error 404
        </p>

        <h1 className="text-5xl font-bold text-white sm:text-6xl">Page Not Found</h1>

        <p className="mx-auto mt-5 max-w-2xl text-base leading-8 text-amber-100/70 sm:text-lg">
          Sorry, the page you are looking for does not exist, has been moved,
          or the link may be broken. Try going back to the homepage or continue
          exploring movies from the main page.
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
          <Link
            to="/"
            className="inline-flex items-center gap-2 rounded-xl bg-amber-500 px-6 py-3 font-semibold text-white transition hover:bg-amber-600"
          >
            <FaHome />
            Back to Home
          </Link>

          <Link
            to="/movie"
            className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/10 px-6 py-3 font-semibold text-white transition hover:bg-white/20"
          >
            <FaSearch />
            Browse Movies
          </Link>
        </div>

        <div className="mt-10 grid gap-4 sm:grid-cols-3">
          <div className="rounded-2xl border border-amber-300/10 bg-white/5 p-4 backdrop-blur-md">
            <h2 className="mb-2 text-lg font-semibold text-amber-300">Go Home</h2>
            <p className="text-sm leading-6 text-slate-300">
              Return to the homepage and continue exploring the platform.
            </p>
          </div>

          <div className="rounded-2xl border border-amber-300/10 bg-white/5 p-4 backdrop-blur-md">
            <h2 className="mb-2 text-lg font-semibold text-amber-300">
              Search Movies
            </h2>
            <p className="text-sm leading-6 text-slate-300">
              Find movies by title, year, and category from the movie page.
            </p>
          </div>

          <div className="rounded-2xl border border-amber-300/10 bg-white/5 p-4 backdrop-blur-md">
            <h2 className="mb-2 text-lg font-semibold text-amber-300">
              Check URL
            </h2>
            <p className="text-sm leading-6 text-slate-300">
              Make sure the page link is correct and try again.
            </p>
          </div>
        </div>

        <button
          onClick={() => window.history.back()}
          className="mt-8 inline-flex items-center gap-2 text-sm font-medium text-amber-300 transition hover:text-amber-200"
        >
          <FaArrowLeft />
          Go back to previous page
        </button>
      </div>
    </section>
  );
}