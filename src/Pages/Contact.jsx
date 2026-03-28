export default function Contact() {
  return (
    <section className="px-4 py-16">
      <div className="mx-auto max-w-6xl">
        <div className="mb-10 text-center">
          <h1 className="text-3xl font-bold text-white sm:text-4xl">
            Contact Us
          </h1>
          <p className="mt-3 text-sm text-amber-100/70 sm:text-base">
            Have a question or need help? Send us a message and we’ll get back
            to you soon.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
          <div>
            <img
              src="/contact.jpg"
              alt="Contact"
              className="h-full w-full rounded-2xl object-cover shadow-lg"
            />
          </div>

          <div className="rounded-2xl border border-amber-300/20 bg-gradient-to-r from-black via-amber-950/80 to-slate-950 p-6 shadow-lg backdrop-blur-md sm:p-8">
            <h2 className="mb-2 text-2xl font-bold text-white">
              Get in Touch
            </h2>
            <p className="mb-6 text-sm text-amber-100/70">
              Fill out the form below and our team will contact you.
            </p>

            <form className="flex flex-col gap-4">
              <input
                type="text"
                placeholder="Full Name"
                className="rounded-lg border border-white/10 bg-white/5 p-3 text-white placeholder:text-amber-100/40 outline-none transition focus:border-amber-400"
              />

              <input
                type="email"
                placeholder="Email Address"
                className="rounded-lg border border-white/10 bg-white/5 p-3 text-white placeholder:text-amber-100/40 outline-none transition focus:border-amber-400"
              />

              <input
                type="text"
                placeholder="Subject"
                className="rounded-lg border border-white/10 bg-white/5 p-3 text-white placeholder:text-amber-100/40 outline-none transition focus:border-amber-400"
              />

              <textarea
                rows="5"
                placeholder="Your Message"
                className="rounded-lg border border-white/10 bg-white/5 p-3 text-white placeholder:text-amber-100/40 outline-none transition focus:border-amber-400"
              ></textarea>

              <button
                type="submit"
                className="rounded-lg bg-amber-500 px-4 py-3 font-semibold text-white transition hover:bg-amber-400"
              >
                Send Message
              </button>
            </form>

            <div className="mt-8 grid gap-4 border-t border-amber-300/10 pt-6 text-sm text-amber-100/70 sm:grid-cols-3">
              <div>
                <h3 className="mb-1 font-semibold text-white">Email</h3>
                <p>info@ajna.com</p>
              </div>

              <div>
                <h3 className="mb-1 font-semibold text-white">Phone</h3>
                <p>+94 77 123 4567</p>
              </div>

              <div>
                <h3 className="mb-1 font-semibold text-white">Location</h3>
                <p>Colombo, Sri Lanka</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}