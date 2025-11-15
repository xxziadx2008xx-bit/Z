"use client";

import { useState, useEffect } from "react";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 0) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <nav
      className={`fixed top-0 z-50 w-full transition-all duration-500 ${
        isScrolled ? "bg-black" : "bg-gradient-to-b from-black/80 to-transparent"
      }`}
    >
      <div className="flex items-center justify-between px-4 py-4 md:px-16">
        <div className="flex items-center space-x-8">
          <h1 className="text-2xl font-bold text-red-600 md:text-3xl">NETFLIX</h1>
          <ul className="hidden space-x-6 md:flex">
            <li className="cursor-pointer text-sm font-medium text-white transition hover:text-gray-300">
              Home
            </li>
            <li className="cursor-pointer text-sm font-medium text-gray-300 transition hover:text-white">
              TV Shows
            </li>
            <li className="cursor-pointer text-sm font-medium text-gray-300 transition hover:text-white">
              Movies
            </li>
            <li className="cursor-pointer text-sm font-medium text-gray-300 transition hover:text-white">
              New & Popular
            </li>
            <li className="cursor-pointer text-sm font-medium text-gray-300 transition hover:text-white">
              My List
            </li>
          </ul>
        </div>
        <div className="flex items-center space-x-4">
          <button className="text-white hover:text-gray-300">
            <svg
              className="h-6 w-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
              />
            </svg>
          </button>
          <div className="h-8 w-8 cursor-pointer rounded bg-red-600"></div>
        </div>
      </div>
    </nav>
  );
}
