import { Link } from "react-router-dom";
import {
  FaPlay,
  FaStar,
  FaFilm,
  FaHeart,
  FaSearch,
  FaListUl,
} from "react-icons/fa";
import { MdOutlineLocalMovies } from "react-icons/md";

export default function Home() {
  const genres = [
    "Action",
    "Drama",
    "Comedy",
    "Sci-Fi",
    "Thriller",
    "Adventure",
    "Crime",
    "Animation",
  ];

  const collections = [
    {
      title: "Trending Now",
      text: "Explore the movies people are discovering and talking about right now.",
    },
    {
      title: "Top Rated Picks",
      text: "Browse highly loved films across different genres and decades.",
    },
    {
      title: "Classics Collection",
      text: "Rediscover timeless cinema that shaped the history of film.",
    },
  ];

  return (
    <section className="bg-gradient-to-br from-black via-amber-950/20 to-slate-950 text-white">
      {/* Hero */}
      <div
        className="relative min-h-screen bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: "url('/cinema.jpg')" }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/70 to-black/80"></div>

        <div className="relative z-10 flex min-h-screen items-center px-6 py-16">
          <div className="mx-auto w-full max-w-7xl">
            <div className="max-w-4xl">
              <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-amber-300/20 bg-white/10 px-4 py-2 text-sm text-amber-200 backdrop-blur-md">
                <FaFilm className="text-amber-400" />
                Your ultimate movie discovery platform
              </div>

              <h1 className="text-5xl font-light uppercase leading-tight text-white sm:text-6xl md:text-7xl lg:text-8xl">
                Discover Your
                <br />
                <span className="text-amber-500">Next Favorite</span> Film
              </h1>

              <p className="mt-6 max-w-2xl text-base leading-8 text-slate-300 sm:text-lg">
                Search movies, explore detailed information, discover trending
                and classic titles, and build your own watchlist with a modern
                cinema-inspired experience.
              </p>

              <div className="mt-8 flex flex-wrap gap-4">
                <Link
                  to="/movie"
                  className="rounded-md bg-amber-500 px-6 py-3 font-semibold text-white transition hover:bg-amber-600"
                >
                  Explore Movies
                </Link>

                <Link
                  to="/watchlist"
                  className="flex items-center gap-2 rounded-md border border-white/20 bg-white/10 px-6 py-3 font-semibold text-white backdrop-blur-sm transition hover:bg-white/20"
                >
                  <FaPlay className="text-sm" />
                  View Watchlist
                </Link>
              </div>

              <div className="mt-10 grid max-w-3xl grid-cols-1 gap-4 sm:grid-cols-3">
                <div className="rounded-2xl border border-amber-300/10 bg-white/10 p-4 backdrop-blur-md">
                  <div className="mb-2 flex items-center gap-2 text-amber-400">
                    <FaStar />
                    <span className="text-sm font-semibold">Top Rated</span>
                  </div>
                  <p className="text-sm leading-6 text-slate-300">
                    Discover highly rated films from different genres and years.
                  </p>
                </div>

                <div className="rounded-2xl border border-amber-300/10 bg-white/10 p-4 backdrop-blur-md">
                  <div className="mb-2 flex items-center gap-2 text-amber-400">
                    <MdOutlineLocalMovies />
                    <span className="text-sm font-semibold">Huge Collection</span>
                  </div>
                  <p className="text-sm leading-6 text-slate-300">
                    Explore a wide range of films from action and drama to
                    sci-fi and thrillers.
                  </p>
                </div>

                <div className="rounded-2xl border border-amber-300/10 bg-white/10 p-4 backdrop-blur-md">
                  <div className="mb-2 flex items-center gap-2 text-amber-400">
                    <FaSearch />
                    <span className="text-sm font-semibold">Easy Search</span>
                  </div>
                  <p className="text-sm leading-6 text-slate-300">
                    Quickly find movies by title, year, and category with ease.
                  </p>
                </div>
              </div>

              <div className="mt-10 flex flex-wrap gap-8 text-white">
                <div>
                  <h2 className="text-3xl font-bold text-amber-400">10K+</h2>
                  <p className="text-sm text-slate-300">Movies to explore</p>
                </div>

                <div>
                  <h2 className="text-3xl font-bold text-amber-400">500+</h2>
                  <p className="text-sm text-slate-300">Top rated titles</p>
                </div>

                <div>
                  <h2 className="text-3xl font-bold text-amber-400">24/7</h2>
                  <p className="text-sm text-slate-300">Access anytime</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* What users can do */}
      <div className="px-6 py-20">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 text-center">
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-amber-300">
              Explore the experience
            </p>
            <h2 className="text-3xl font-bold sm:text-4xl">
              Everything a real movie platform needs
            </h2>
            <p className="mx-auto mt-4 max-w-3xl text-slate-300">
              Built for movie discovery, browsing, personal watchlists, and a
              smooth cinema-inspired experience.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            <div className="rounded-2xl border border-amber-300/10 bg-white/5 p-6 backdrop-blur-md">
              <FaSearch className="mb-4 text-2xl text-amber-400" />
              <h3 className="mb-2 text-xl font-semibold">Search Movies</h3>
              <p className="text-sm leading-7 text-slate-300">
                Find films quickly by title and explore movie information in a
                clean and simple layout.
              </p>
            </div>

            <div className="rounded-2xl border border-amber-300/10 bg-white/5 p-6 backdrop-blur-md">
              <FaHeart className="mb-4 text-2xl text-amber-400" />
              <h3 className="mb-2 text-xl font-semibold">Save Watchlists</h3>
              <p className="text-sm leading-7 text-slate-300">
                Keep track of what you want to watch and build your own personal
                cinema journey.
              </p>
            </div>

            <div className="rounded-2xl border border-amber-300/10 bg-white/5 p-6 backdrop-blur-md">
              <FaListUl className="mb-4 text-2xl text-amber-400" />
              <h3 className="mb-2 text-xl font-semibold">Browse Collections</h3>
              <p className="text-sm leading-7 text-slate-300">
                Group films by mood, category, or popularity for a more useful
                homepage experience.
              </p>
            </div>

            <div className="rounded-2xl border border-amber-300/10 bg-white/5 p-6 backdrop-blur-md">
              <FaStar className="mb-4 text-2xl text-amber-400" />
              <h3 className="mb-2 text-xl font-semibold">Discover Favorites</h3>
              <p className="text-sm leading-7 text-slate-300">
                Explore highly loved films, classics, and popular picks in one
                place.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Trending genres */}
      <div className="px-6 pb-20">
        <div className="mx-auto max-w-7xl rounded-3xl border border-amber-300/10 bg-white/5 p-8 backdrop-blur-md">
          <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="mb-2 text-sm font-semibold uppercase tracking-[0.2em] text-amber-300">
                Browse by genre
              </p>
              <h2 className="text-3xl font-bold">Find your mood in film</h2>
            </div>

            <Link
              to="/movie"
              className="text-sm font-semibold text-amber-300 transition hover:text-amber-200"
            >
              View all movies
            </Link>
          </div>

          <div className="flex flex-wrap gap-3">
            {genres.map((genre) => (
              <button
                key={genre}
                className="rounded-full border border-amber-300/15 bg-black/40 px-5 py-3 text-sm font-medium text-white transition hover:border-amber-300 hover:bg-amber-500/10 hover:text-amber-300"
              >
                {genre}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Featured collections */}
      <div className="px-6 pb-20">
        <div className="mx-auto max-w-7xl">
          <div className="mb-10">
            <p className="mb-2 text-sm font-semibold uppercase tracking-[0.2em] text-amber-300">
              Featured sections
            </p>
            <h2 className="text-3xl font-bold">Designed like a real movie homepage</h2>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {collections.map((item) => (
              <div
                key={item.title}
                className="rounded-2xl border border-amber-300/10 bg-gradient-to-b from-black/80 to-amber-950/20 p-6 backdrop-blur-md"
              >
                <div className="mb-4 h-40 rounded-xl bg-white/5"></div>
                <h3 className="mb-3 text-xl font-semibold">{item.title}</h3>
                <p className="text-sm leading-7 text-slate-300">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* CTA */}
      <div className="px-6 pb-20">
        <div className="mx-auto max-w-7xl rounded-3xl border border-amber-300/10 bg-gradient-to-r from-black/80 via-amber-950/30 to-slate-950/80 p-8 shadow-lg backdrop-blur-md sm:p-12">
          <div className="max-w-3xl">
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-amber-300">
              Start your movie journey
            </p>
            <h2 className="text-3xl font-bold sm:text-4xl">
              Build a more complete movie experience
            </h2>
            <p className="mt-4 leading-8 text-slate-300">
              Search movies, explore categories, save titles to your watchlist,
              and create a film experience inspired by the best movie platforms.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                to="/register"
                className="rounded-md bg-amber-500 px-6 py-3 font-semibold text-white transition hover:bg-amber-600"
              >
                Create Account
              </Link>

              <Link
                to="/about"
                className="rounded-md border border-white/20 bg-white/10 px-6 py-3 font-semibold text-white transition hover:bg-white/20"
              >
                Learn More
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}