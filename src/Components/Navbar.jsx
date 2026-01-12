"use client";

import Link from "next/link";
import { useState } from "react";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="w-full h-15 bg-white shadow-md px-6 flex items-center justify-between">
      {/* Logo */}
      <div className="text-sky-600 font-bold text-2xl">🌍 Travel Guide</div>

      {/* Desktop Menu */}
      <ul className="hidden md:flex items-center gap-8 text-gray-700 font-medium">
        <li>
          <Link href="/" className="hover:text-sky-600 transition">
            Home
          </Link>
        </li>
        <li>
          <Link href="/destinations" className="hover:text-sky-600 transition">
            Destinations
          </Link>
        </li>
        <li>
          <Link href="/contact" className="hover:text-sky-600 transition">
            Contact
          </Link>
        </li>
      </ul>

      {/* Mobile Menu Button */}
      <button className="md:hidden text-2xl" onClick={() => setIsOpen(!isOpen)}>
        ☰
      </button>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="absolute top-[60px] left-0 w-full bg-white shadow-lg md:hidden">
          <ul className="flex flex-col items-center gap-6 py-6 text-gray-700 font-medium">
            <li>
              <Link href="/" onClick={() => setIsOpen(false)}>
                Home
              </Link>
            </li>
            <li>
              <Link href="/destinations" onClick={() => setIsOpen(false)}>
                Destinations
              </Link>
            </li>
            <li>
              <Link href="/contact" onClick={() => setIsOpen(false)}>
                Contact
              </Link>
            </li>
          </ul>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
