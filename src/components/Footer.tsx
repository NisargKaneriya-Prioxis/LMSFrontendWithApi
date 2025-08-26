"use client";

import { FaFacebookF, FaTwitter, FaInstagram, FaLinkedinIn } from "react-icons/fa";
import { WavyBackground } from "./ui/wavy-background";

export default function Footer() {
  return (
    <footer className="bg-grey-900 text-gray-300 py-10 px-6 w-full">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 w-full">
        <div>
          <h2 className="text-2xl font-bold text-white">📚 MyLibrary</h2>
          <p className="mt-3 text-gray-400">
            Your smart library management system for easy access and management of books.
          </p>
        </div>
        <div>
          <h3 className="text-lg font-semibold text-white">Quick Links</h3>
          <ul className="mt-3 space-y-2">
            <li><a href="/" className="hover:text-white transition">Home</a></li>
            <li><a href="/AboutUs" className="hover:text-white transition">About</a></li>
            <li><a href="/ContactUs" className="hover:text-white transition">Contact</a></li>
          </ul>
        </div>
        <div>
          <h3 className="text-lg font-semibold text-white">Follow Us</h3>
          <div className="flex space-x-4 mt-3">
            <a href="#" className="p-2 bg-gray-800 rounded-full hover:bg-blue-600 transition">
              <FaFacebookF />
            </a>
            <a href="#" className="p-2 bg-gray-800 rounded-full hover:bg-sky-400 transition">
              <FaTwitter />
            </a>
            <a href="#" className="p-2 bg-gray-800 rounded-full hover:bg-pink-600 transition">
              <FaInstagram />
            </a>
            <a href="#" className="p-2 bg-gray-800 rounded-full hover:bg-blue-500 transition">
              <FaLinkedinIn />
            </a>
          </div>
        </div>
      </div>
      
      <div className="border-t border-gray-700 mt-8 pt-4 text-center text-gray-500 text-sm">
        © {new Date().getFullYear()} MyLibrary. All rights reserved.
      </div>
    </footer>
  );
}
