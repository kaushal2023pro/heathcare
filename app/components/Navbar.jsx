"use client";
import Image from "next/image";
import Link from "next/link";

const Navbar = () => {
  return (
    <nav className="w-full bg-white py-4 px-8 flex items-center justify-between border-b border-gray-100">
      {/* Logo */}
      <div className="flex-shrink-0">
        <Link href="/">
          <Image
            src="/assets/logo.png"
            alt="ewa logo"
            width={100}
            height={50}
            className="object-contain h-12 w-auto"
            priority
          />
        </Link>
      </div>

      {/* Navigation Links */}
      <div className="hidden md:flex items-center space-x-8 text-sm font-medium text-gray-700">
        <Link href="/" className="hover:text-teal-600 transition-colors">
          Home
        </Link>
        <Link href="#" className="hover:text-teal-600 transition-colors">
          Our Services
        </Link>
        <Link href="#" className="hover:text-teal-600 transition-colors">
          Our Blog
        </Link>
        <Link href="#" className="hover:text-teal-600 transition-colors">
          Events
        </Link>
        <Link href="#" className="hover:text-teal-600 transition-colors">
          About Us
        </Link>
      </div>

      {/* Action Button */}
      <div className="hidden md:block">
        <button className="bg-[#009ca6] hover:bg-[#00858e] text-white px-6 py-2.5 rounded-full text-sm font-bold transition-colors cursor-pointer shadow-md">
          Schedule a Demo
        </button>
      </div>
      
      {/* Mobile Menu Button (Placeholder) */}
      <div className="md:hidden">
         <button className="text-gray-700">
             Menu
         </button>
      </div>
    </nav>
  );
};

export default Navbar;
