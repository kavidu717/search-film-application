import { FaFilm, FaStar, FaSearch, FaHeart } from "react-icons/fa";

export default function About() {
  return (
    <section className="min-h-screen bg-gradient-to-br from-black via-amber-950/20 to-slate-950 px-4 py-16 text-white">
      <div className="mx-auto max-w-6xl">
        <div className="mb-10 text-center">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-amber-300/20 bg-white/10 px-4 py-2 text-sm text-amber-200 backdrop-blur-md">
            <FaFilm className="text-amber-400" />
            About Our Movie Platform
          </div>

          <h1 className="text-4xl font-bold text-white sm:text-5xl">
            Discover Films, Explore Stories, Enjoy Cinema
          </h1>

          <p className="mx-auto mt-4 max-w-3xl text-base leading-8 text-amber-100/70 sm:text-lg">
            Our platform is built for movie lovers who want a simple and modern
            place to search films, discover new favorites, explore release years,
            and enjoy a stylish cinema-inspired experience.
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-2">
          <div className="rounded-2xl border border-amber-300/15 bg-gradient-to-b from-black/70 via-amber-950/30 to-slate-950/80 p-8 shadow-lg backdrop-blur-md">
            <h2 className="mb-4 text-2xl font-bold text-white">
              What This Website Offers
            </h2>

            <p className="mb-6 leading-8 text-amber-100/70">
              This web application is designed to help users discover movies in
              an easy and enjoyable way. You can search movies by title, browse
              results visually, filter by release year, and explore film content
              with a modern and user-friendly interface.
            </p>

            <div className="space-y-4">
              <div className="flex items-start gap-3 rounded-xl border border-amber-300/10 bg-white/5 p-4">
                <FaSearch className="mt-1 text-amber-400" />
                <div>
                  <h3 className="font-semibold text-white">Smart Search</h3>
                  <p className="text-sm leading-6 text-amber-100/70">
                    Search movies quickly and view titles with posters, release
                    year, and category information.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3 rounded-xl border border-amber-300/10 bg-white/5 p-4">
                <FaStar className="mt-1 text-amber-400" />
                <div>
                  <h3 className="font-semibold text-white">Movie Discovery</h3>
                  <p className="text-sm leading-6 text-amber-100/70">
                    Explore popular films, trending titles, and timeless
                    classics in one place.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3 rounded-xl border border-amber-300/10 bg-white/5 p-4">
                <FaHeart className="mt-1 text-amber-400" />
                <div>
                  <h3 className="font-semibold text-white">Built for Film Fans</h3>
                  <p className="text-sm leading-6 text-amber-100/70">
                    Designed for cinema lovers who want a more personal and
                    enjoyable movie browsing experience.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-amber-300/15 bg-gradient-to-b from-black/70 via-amber-950/30 to-slate-950/80 p-8 shadow-lg backdrop-blur-md">
            <h2 className="mb-4 text-2xl font-bold text-white">
              Why Choose Our Platform
            </h2>

            <p className="mb-4 leading-8 text-amber-100/70">
              Our goal is to create a modern movie web application that feels
              simple, elegant, and useful. The platform focuses on easy movie
              discovery, smooth navigation, and a cinema-inspired user
              interface.
            </p>

            <p className="mb-6 leading-8 text-amber-100/70">
              We aim to make movie searching more enjoyable by combining
              beautiful design with practical features such as search, release
              year filtering, and future-ready tools like watchlists, favorites,
              and personalized recommendations.
            </p>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="rounded-xl border border-amber-300/10 bg-white/5 p-4">
                <h3 className="mb-2 font-semibold text-amber-300">Easy to Use</h3>
                <p className="text-sm leading-6 text-amber-100/70">
                  Clean layout and simple navigation for a better experience.
                </p>
              </div>

              <div className="rounded-xl border border-amber-300/10 bg-white/5 p-4">
                <h3 className="mb-2 font-semibold text-amber-300">
                  Modern Design
                </h3>
                <p className="text-sm leading-6 text-amber-100/70">
                  An amber blur theme that gives your site a premium cinema look.
                </p>
              </div>

              <div className="rounded-xl border border-amber-300/10 bg-white/5 p-4">
                <h3 className="mb-2 font-semibold text-amber-300">
                  Movie Focused
                </h3>
                <p className="text-sm leading-6 text-amber-100/70">
                  Built especially for film search, exploration, and discovery.
                </p>
              </div>

              <div className="rounded-xl border border-amber-300/10 bg-white/5 p-4">
                <h3 className="mb-2 font-semibold text-amber-300">
                  Future Ready
                </h3>
                <p className="text-sm leading-6 text-amber-100/70">
                  Easy to expand later with watchlists, ratings, and user
                  accounts.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}