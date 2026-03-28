import { Link } from "react-router-dom";
import { MdEmail } from "react-icons/md";
import { FaLock } from "react-icons/fa";

export default function Login() {
  return (
    <section className="flex min-h-screen items-center justify-center px-4 py-10">
      <div className="w-full max-w-md rounded-2xl border border-amber-300/20 bg-gradient-to-r from-black via-amber-950/80 to-slate-950 p-8 shadow-lg backdrop-blur-md">
        <h1 className="mb-2 text-center text-3xl font-bold text-white">
          Log In
        </h1>
        <p className="mb-6 text-center text-sm text-amber-100/70">
          Welcome back. Please enter your details.
        </p>

        <form className="space-y-5">
          <div>
            <label className="mb-2 block text-sm font-medium text-amber-100">
              Email
            </label>
            <div className="flex items-center rounded-lg border border-white/10 bg-white/5 px-4">
              <MdEmail className="mr-3 text-xl text-amber-300" />
              <input
                type="email"
                placeholder="Enter your email"
                className="w-full bg-transparent py-3 text-white placeholder:text-amber-100/40 outline-none"
              />
            </div>
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-amber-100">
              Password
            </label>
            <div className="flex items-center rounded-lg border border-white/10 bg-white/5 px-4">
              <FaLock className="mr-3 text-lg text-amber-300" />
              <input
                type="password"
                placeholder="Enter your password"
                className="w-full bg-transparent py-3 text-white placeholder:text-amber-100/40 outline-none"
              />
            </div>
          </div>

          <div className="text-right">
            <Link
              to="/forgot-password"
              className="text-sm text-amber-300 transition hover:text-amber-200"
            >
              Forgot Password?
            </Link>
          </div>

          <button
            type="submit"
            className="w-full rounded-lg bg-amber-500 px-4 py-3 font-semibold text-white transition hover:bg-amber-400"
          >
            Log In
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-amber-100/70">
          Don’t have an account?{" "}
          <Link
            to="/register"
            className="font-semibold text-amber-300 transition hover:text-amber-200"
          >
            Register
          </Link>
        </p>
      </div>
    </section>
  );
}