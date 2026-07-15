import { useState } from "react";
import { Link } from "react-router-dom";
import {
  FaSearch,
  FaBell,
  FaUserCircle,
} from "react-icons/fa";

import MobileNavbar from "./MobileNavbar";
import Sidebar from "./Sidebar";

const Navbar = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <>
      {/* Mobile Navbar */}
      <MobileNavbar
        onMenuClick={() => setSidebarOpen(true)}
      />

      {/* Mobile Sidebar */}
      <Sidebar
        open={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />

      {/* Desktop Navbar */}
      <header className="sticky top-0 z-50 hidden bg-black/90 shadow-lg backdrop-blur-md md:block">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-8 py-4">

          {/* Logo */}
          <Link to="/">
            <h1 className="text-3xl font-bold tracking-wider text-red-600">
              NETFLIX
            </h1>
          </Link>

          {/* Navigation */}
          <nav className="flex items-center gap-8 font-medium text-white">

            <Link
              to="/"
              className="transition hover:text-red-500"
            >
              Home
            </Link>

            <Link
              to="/movies"
              className="transition hover:text-red-500"
            >
              Movies
            </Link>

            <Link
              to="/search"
              className="transition hover:text-red-500"
            >
              Search
            </Link>

            <Link
              to="/favorites"
              className="transition hover:text-red-500"
            >
              Favorites
            </Link>

            <Link
              to="/watchlist"
              className="transition hover:text-red-500"
            >
              Watchlist
            </Link>

            <Link
              to="/profile"
              className="transition hover:text-red-500"
            >
              Profile
            </Link>

          </nav>

          {/* Right Side */}
          <div className="flex items-center gap-5 text-white">

            <Link to="/search">
              <FaSearch
                size={20}
                className="cursor-pointer transition hover:text-red-500"
              />
            </Link>

            <FaBell
              size={20}
              className="cursor-pointer transition hover:text-red-500"
            />

            <Link to="/profile">
              <FaUserCircle
                size={28}
                className="cursor-pointer transition hover:text-red-500"
              />
            </Link>

            <Link
              to="/login"
              className="rounded-md border border-red-600 px-4 py-2 text-sm font-semibold transition hover:bg-red-600"
            >
              Login
            </Link>

            <Link
              to="/register"
              className="rounded-md bg-red-600 px-4 py-2 text-sm font-semibold transition hover:bg-red-700"
            >
              Sign Up
            </Link>

          </div>

        </div>
      </header>
    </>
  );
};

export default Navbar;
