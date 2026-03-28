import { useEffect, useState } from "react";
import { searchMovies } from "../api/omdb.js";

export default function Movie() {
  const [query, setQuery] = useState("");
  const [movies, setMovies] = useState([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [selectedYear, setSelectedYear] = useState("");

  const years = [
    2026, 2025, 2024,
    2023, 2022, 2021,
    2020, 2019, 2018,
    2017, 2016, 2015,
    2014, 2013, 2012,
    2011, 2010, 2009,
    2008, 2007, 2006,
    2005, 2004, 2003,
    2002, 2001, 2000,
    1999, 1998, 1997,
    1996, 1995, 1994,
    1993, 1992, 1991,
    1990, 1989, 1988,
    1987, 1986, 1985,
    1984, 1983, 1982,
  ];

  useEffect(() => {
    loadDefaultMovies();
  }, []);

  const loadDefaultMovies = async () => {
    try {
      setLoading(true);
      setError("");
      setSelectedYear("");

      const [page1, page2, page3] = await Promise.all([
        searchMovies("avengers", 1),
        searchMovies("batman", 1),
        searchMovies("spider man", 1),
      ]);

      const allResults = [page1, page2, page3]
        .filter((item) => item.Response === "True")
        .flatMap((item) => item.Search);

      const uniqueMovies = allResults.filter(
        (movie, index, self) =>
          index === self.findIndex((m) => m.imdbID === movie.imdbID)
      );

      setMovies(uniqueMovies.slice(0, 30));
    } catch (err) {
      setError("Failed to load movies");
      setMovies([]);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = async (e) => {
    e.preventDefault();

    if (!query.trim()) {
      loadDefaultMovies();
      return;
    }

    try {
      setLoading(true);
      setError("");
      setSelectedYear("");

      const [page1, page2, page3] = await Promise.all([
        searchMovies(query, 1),
        searchMovies(query, 2),
        searchMovies(query, 3),
      ]);

      const allResults = [page1, page2, page3]
        .filter((item) => item.Response === "True")
        .flatMap((item) => item.Search);

      const uniqueMovies = allResults.filter(
        (movie, index, self) =>
          index === self.findIndex((m) => m.imdbID === movie.imdbID)
      );

      if (uniqueMovies.length > 0) {
        setMovies(uniqueMovies.slice(0, 30));
      } else {
        setMovies([]);
        setError("Movies not found");
      }
    } catch (err) {
      setMovies([]);
      setError("Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  const handleYearFilter = async (year) => {
    try {
      setLoading(true);
      setError("");
      setSelectedYear(year);

      const searchTerm = query.trim() || "movie";

      const [page1, page2, page3] = await Promise.all([
        searchMovies(searchTerm, 1, year),
        searchMovies(searchTerm, 2, year),
        searchMovies(searchTerm, 3, year),
      ]);

      const allResults = [page1, page2, page3]
        .filter((item) => item.Response === "True")
        .flatMap((item) => item.Search);

      const uniqueMovies = allResults.filter(
        (movie, index, self) =>
          index === self.findIndex((m) => m.imdbID === movie.imdbID)
      );

      if (uniqueMovies.length > 0) {
        setMovies(uniqueMovies.slice(0, 30));
      } else {
        setMovies([]);
        setError(`No movies found for year ${year}`);
      }
    } catch (err) {
      setMovies([]);
      setError("Failed to filter by year");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="min-h-screen bg-gradient-to-br from-black via-amber-950/20 to-slate-950 px-4 py-8 text-white">
      <div className="mx-auto max-w-7xl">
        <form
          onSubmit={handleSearch}
          className="mb-8 rounded-2xl border border-amber-300/15 bg-gradient-to-r from-black/70 via-amber-950/40 to-slate-950/70 p-4 shadow-lg backdrop-blur-md"
        >
          <div className="flex gap-3">
            <input
              type="search"
              placeholder="Search movies..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="w-full rounded-xl border border-amber-300/10 bg-white/5 px-4 py-3 text-white outline-none placeholder:text-amber-100/40 transition focus:border-amber-400 focus:bg-white/10"
            />
            <button
              type="submit"
              className="rounded-xl bg-amber-500 px-6 py-3 font-semibold text-black transition hover:bg-amber-400"
            >
              {loading ? "Searching..." : "Search"}
            </button>
          </div>
        </form>

        {selectedYear && (
          <div className="mb-6 flex items-center gap-3 rounded-xl border border-amber-300/10 bg-white/5 px-4 py-3 backdrop-blur-sm">
            <p className="text-amber-300">Release year: {selectedYear}</p>
            <button
              onClick={loadDefaultMovies}
              className="rounded-lg border border-amber-300/20 px-3 py-1 text-sm text-white transition hover:bg-amber-500 hover:text-black"
            >
              Clear
            </button>
          </div>
        )}

        {error && (
          <p className="mb-6 rounded-xl border border-red-400/20 bg-red-500/10 px-4 py-3 text-red-300">
            {error}
          </p>
        )}

        <div className="grid gap-8 lg:grid-cols-[1fr_320px]">
          <div>
            <div className="mb-4 text-sm text-amber-100/60">
              {loading ? "Loading movies..." : `${movies.length} films found`}
            </div>

            <div className="grid grid-cols-2 gap-4 md:grid-cols-3 xl:grid-cols-5">
              {movies.map((movie) => (
                <div
                  key={movie.imdbID}
                  className="overflow-hidden rounded-2xl border border-amber-300/10 bg-gradient-to-b from-black/90 to-amber-950/20 shadow-lg backdrop-blur-md transition duration-300 hover:-translate-y-1 hover:border-amber-300/30"
                >
                  <div className="relative">
                    <img
                      src={movie.Poster !== "N/A" ? movie.Poster : "/no-image.jpg"}
                      alt={movie.Title}
                      className="h-72 w-full object-cover"
                    />

                    {movie.imdbRating && movie.imdbRating !== "N/A" && (
                      <div className="absolute right-2 top-2 rounded-md bg-amber-400 px-2 py-1 text-xs font-bold text-black shadow">
                        ★ {movie.imdbRating}
                      </div>
                    )}
                  </div>

                  <div className="p-3">
                    <h2 className="line-clamp-2 text-sm font-semibold text-white">
                      {movie.Title}
                    </h2>
                    <p className="mt-1 text-xs text-amber-100/60">
                      {movie.Year} · {movie.Type}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <aside className="rounded-2xl border border-amber-300/15 bg-gradient-to-b from-black/70 via-amber-950/30 to-slate-950/80 p-5 shadow-lg backdrop-blur-md">
            <h2 className="mb-4 text-2xl font-bold text-white">Release year</h2>
            <div className="mb-5 h-1 w-14 rounded bg-amber-500"></div>

            <div className="grid grid-cols-3 gap-3">
              {years.map((year) => (
                <button
                  key={year}
                  onClick={() => handleYearFilter(year)}
                  className={`rounded-md border px-3 py-3 text-sm font-medium transition ${
                    selectedYear === year
                      ? "border-amber-400 bg-amber-500 text-black shadow"
                      : "border-amber-300/10 bg-black/40 text-white hover:border-amber-300 hover:bg-amber-500/10 hover:text-amber-300"
                  }`}
                >
                  {year}
                </button>
              ))}
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}