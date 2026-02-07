import React from "react";
import { Link, NavLink } from "react-router";
import { HiOutlineCode, HiOutlineLogin } from "react-icons/hi";

const Navbar = () => {
  const menuItems = (
    <>
      <li>
        <NavLink
          to="/"
          className={({ isActive }) =>
            `hover:text-primary transition-all duration-300 ${isActive ? "text-primary bg-primary/10" : ""}`
          }
        >
          Home
        </NavLink>
      </li>
      <li>
        <NavLink
          to="/about"
          className={({ isActive }) =>
            `hover:text-primary transition-all duration-300 ${isActive ? "text-primary bg-primary/10" : ""}`
          }
        >
          About
        </NavLink>
      </li>
      <li>
        <NavLink
          to="/services"
          className={({ isActive }) =>
            `hover:text-primary transition-all duration-300 ${isActive ? "text-primary bg-primary/10" : ""}`
          }
        >
          Services
        </NavLink>
      </li>
      <li>
        <NavLink
          to="/contact"
          className={({ isActive }) =>
            `hover:text-primary transition-all duration-300 ${isActive ? "text-primary bg-primary/10" : ""}`
          }
        >
          Contact
        </NavLink>
      </li>
    </>
  );

  return (
    <div className="sticky top-0 z-50 w-full bg-base-100/60 backdrop-blur-xl border-b border-white/5">
      <div className="navbar max-w-7xl mx-auto px-2">
        <div className="navbar-start">
          <div className="dropdown">
            <div
              tabIndex={0}
              role="button"
              className="btn btn-ghost lg:hidden ring-1 ring-white/10 mr-2"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-5 w-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M4 6h16M4 12h8m-8 6h16"
                />
              </svg>
            </div>
            <ul
              tabIndex={0}
              className="menu menu-sm dropdown-content bg-base-100/95 backdrop-blur-2xl rounded-2xl z-1 mt-4 w-60 p-4 shadow-2xl border border-white/10 gap-2 font-medium"
            >
              {menuItems}
            </ul>
          </div>

          <Link to="/" className="flex items-center gap-2 group cursor-pointer">
            <div className="relative flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-tr from-primary to-secondary text-white shadow-lg shadow-primary/20 group-hover:rotate-12 transition-transform duration-500">
              <HiOutlineCode className="text-2xl" />
              <div className="absolute inset-0 rounded-xl bg-white/20 blur-sm scale-0 group-hover:scale-110 transition-transform"></div>
            </div>
            <span className="text-2xl font-black tracking-tighter bg-gradient-to-r from-base-content to-base-content/60 bg-clip-text text-transparent">
              Code<span className="text-primary">Squad</span>
            </span>
          </Link>
        </div>

        <div className="navbar-center hidden lg:flex">
          <ul className="menu menu-horizontal px-1 gap-2 font-semibold">
            {menuItems}
          </ul>
        </div>

        <div className="navbar-end gap-3">
          <Link
            to="/login"
            className="btn btn-primary btn-sm md:btn-md rounded-full px-6 shadow-lg shadow-primary/25 border-none hover:scale-105 transition-all active:scale-95"
          >
            <HiOutlineLogin className="text-lg" />
            <span className="hidden sm:inline">Login</span>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
