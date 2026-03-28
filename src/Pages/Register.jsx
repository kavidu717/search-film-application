import { Link } from "react-router-dom";
import { FaUser, FaLock, FaUserCircle } from "react-icons/fa";
import { MdEmail } from "react-icons/md";

export default function Register() {
  return (
    <section className="flex min-h-screen items-center justify-center px-4 py-10">
      <div className="w-full max-w-md rounded-2xl border border-amber-300/20 bg-gradient-to-r from-black via-amber-950/80 to-slate-950 p-8 shadow-lg backdrop-blur-md">
        <h1 className="mb-2 text-center text-3xl font-bold text-white">
          Register Here
        </h1>
        <p className="mb-6 text-center text-sm text-amber-100/70">
          Create your account to continue.
        </p>

        <form className="space-y-4">
          <div>
            <label className="mb-2 block text-sm font-medium text-amber-100">
              Full Name
            </label>
            <div className="flex items-center rounded-lg border border-white/10 bg-white/5 px-4">
              <FaUser className="mr-3 text-amber-300" />
              <input
                type="text"
                placeholder="Full name"
                className="w-full bg-transparent py-3 text-white placeholder:text-amber-100/40 outline-none"
              />
            </div>
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-amber-100">
              Username
            </label>
            <div className="flex items-center rounded-lg border border-white/10 bg-white/5 px-4">
              <FaUserCircle className="mr-3 text-amber-300" />
              <input
                type="text"
                placeholder="Username"
                className="w-full bg-transparent py-3 text-white placeholder:text-amber-100/40 outline-none"
              />
            </div>
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-amber-100">
              Email
            </label>
            <div className="flex items-center rounded-lg border border-white/10 bg-white/5 px-4">
              <MdEmail className="mr-3 text-xl text-amber-300" />
              <input
                type="email"
                placeholder="Email"
                className="w-full bg-transparent py-3 text-white placeholder:text-amber-100/40 outline-none"
              />
            </div>
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-amber-100">
              Password
            </label>
            <div className="flex items-center rounded-lg border border-white/10 bg-white/5 px-4">
              <FaLock className="mr-3 text-amber-300" />
              <input
                type="password"
                placeholder="Password"
                className="w-full bg-transparent py-3 text-white placeholder:text-amber-100/40 outline-none"
              />
            </div>
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-amber-100">
              Confirm Password
            </label>
            <div className="flex items-center rounded-lg border border-white/10 bg-white/5 px-4">
              <FaLock className="mr-3 text-amber-300" />
              <input
                type="password"
                placeholder="Re-enter password"
                className="w-full bg-transparent py-3 text-white placeholder:text-amber-100/40 outline-none"
              />
            </div>
          </div>

          <button
            type="submit"
            className="w-full rounded-lg bg-amber-500 px-4 py-3 font-semibold text-white transition hover:bg-amber-400"
          >
            Register
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-amber-100/70">
          Already have an account?{" "}
          <Link
            to="/login"
            className="font-semibold text-amber-300 transition hover:text-amber-200"
          >
            Log In
          </Link>
        </p>
      </div>
    </section>
  );
}