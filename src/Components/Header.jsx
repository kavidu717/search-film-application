import React from "react";
import { Link } from "react-router-dom";

export default function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-amber-300/20 bg-gradient-to-r from-black via-amber-950/80 to-slate-950 backdrop-blur-md">
      <div className="mx-auto flex w-full max-w-7xl items-center justify-between px-6 py-4">
        <Link to="/" className="flex items-center">
          <img
            src="/harbor.svg"
            alt="Logo"
            className="h-14 w-auto object-contain"
          />
        </Link>

        <nav className="flex items-center gap-8 text-sm font-semibold text-white">
          <Link
            to="/"
            className="border-b-2 border-transparent transition duration-200 hover:border-amber-400 hover:text-amber-300"
          >
            HOME
          </Link>

          <Link
            to="/about"
            className="border-b-2 border-transparent transition duration-200 hover:border-amber-400 hover:text-amber-300"
          >
            ABOUT
          </Link>

          <Link
            to="/contact"
            className="border-b-2 border-transparent transition duration-200 hover:border-amber-400 hover:text-amber-300"
          >
            CONTACT
          </Link>

          <Link
            to="/login"
            className="rounded-lg bg-amber-500 px-4 py-2 text-base font-semibold text-white transition duration-200 hover:bg-amber-400"
          >
            Login
          </Link>
        </nav>
      </div>
    </header>
  );
}