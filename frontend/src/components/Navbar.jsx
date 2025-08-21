import React from "react";
import { Link, NavLink } from "react-router-dom";
import { HeartIcon, ShoppingCartIcon, UserIcon } from "@heroicons/react/24/solid";

const linkBase =
  "text-slate-700 hover:text-[#7A1D1D] transition-colors text-lg";

const Navbar = () => {
  return (
    <nav className="bg-white shadow-sm sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-6 py-3 flex items-center justify-between">
        {/* Brand */}
        <Link to="/" className="flex items-center gap-2">
          {/* Optional tiny logo from /public/images */}
          <img
            src="/images/gift-icon.png"
            alt="PictoGifts logo"
            className="w-8 h-8"
            onError={(e) => (e.currentTarget.style.display = "none")}
          />
          <span className="text-2xl font-extrabold tracking-tight text-[#660e02]">
            PictoGifts
          </span>
        </Link>

        {/* Nav links */}
        <div className="flex-1">
          <ul className="flex items-center gap-10 pl-24 md:pl-28">
            <li>
              <NavLink
                to="/"
                end
                className={({ isActive }) =>
                  `${linkBase} ${
                    isActive ? "font-semibold text-[#660e02]" : ""
                  }`
                }
              >
                Home
              </NavLink>
            </li>
            <li>
              <NavLink
                to="/products"
                className={({ isActive }) =>
                  `${linkBase} ${
                    isActive ? "font-semibold text-[#660e02]" : ""
                  }`
                }
              >
                Products
              </NavLink>
            </li>
          </ul>
        </div>

        {/* Right icons */}
        <div className="flex items-center gap-5">
          <Link to="/wishlist" className="group" aria-label="Wishlist">
            <HeartIcon className="w-6 h-6 text-slate-600 group-hover:text-[#7A1D1D]" />
          </Link>
          <Link to="/cart" className="group" aria-label="Cart">
            <ShoppingCartIcon className="w-6 h-6 text-slate-600 group-hover:text-[#7A1D1D]" />
          </Link>
          <Link to="/profile" className="group" aria-label="Profile">
            <UserIcon className="w-6 h-6 text-slate-600 group-hover:text-[#7A1D1D]" />
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
