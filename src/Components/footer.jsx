export default function Footer() {
  return (
    <footer className="border-t border-amber-300/20 bg-gradient-to-r from-black via-amber-950/80 to-slate-950 text-white backdrop-blur-md">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-6 py-10 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <h1 className="mb-3 text-3xl font-bold tracking-wide text-amber-300">
            AJNA
          </h1>
          <p className="leading-7 text-amber-100/80">
            sound healing therapy elementor
            <br />
            template kit
          </p>
        </div>

        <div>
          <h2 className="mb-3 text-xl font-semibold text-amber-200">Shop</h2>
          <p className="leading-7 text-amber-100/80">
            south bathes <br />
            anuradhapura <br />
            colombo
          </p>
        </div>

        <div>
          <h2 className="mb-3 text-xl font-semibold text-amber-200">
            Quick Links
          </h2>
          <div className="space-y-2 text-amber-100/80">
            <p className="transition hover:text-amber-300">Service</p>
            <p className="transition hover:text-amber-300">Retreat</p>
            <p className="transition hover:text-amber-300">Events</p>
            <p className="transition hover:text-amber-300">Contact</p>
          </div>
        </div>

        <div>
          <h2 className="mb-3 text-xl font-semibold text-amber-200">
            Stay in Touch
          </h2>
          <div className="space-y-2 text-amber-100/80">
            <p className="transition hover:text-amber-300">Facebook</p>
            <p className="transition hover:text-amber-300">Instagram</p>
            <p className="transition hover:text-amber-300">YouTube</p>
            <p className="transition hover:text-amber-300">Spotify</p>
          </div>
        </div>
      </div>

      <div className="border-t border-amber-300/10 px-6 py-4 text-center text-sm text-amber-100/60">
        © 2026 AJNA. All rights reserved.
      </div>
    </footer>
  );
}