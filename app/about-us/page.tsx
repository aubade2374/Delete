'use client';

import React from "react";
import Link from "next/link";

const AboutUsPage = () => {
  return (
    <main className="flex-grow flex flex-col min-h-screen bg-gray-50">
      {/* Header */}
      <header className="px-6 py-4 border-b flex justify-between items-center bg-white shadow-sm">
        <div className="text-xl font-bold text-gray-800">
          <Link href="/">Qelvian AI</Link>
        </div>
        <nav className="flex items-center gap-4">
          <Link href="/" className="text-gray-600 hover:text-blue-600">Home</Link>
          <Link href="/about-us" className="text-gray-800 font-medium">About Us</Link>
          <Link href="/contact" className="text-gray-600 hover:text-blue-600">Contact</Link>
        </nav>
      </header>

      {/* Content */}
      <section className="py-20 px-4 max-w-4xl mx-auto w-full">
        <h1 className="text-4xl font-bold mb-6 text-gray-900">About Us</h1>
        <p className="text-lg text-gray-600 mb-4">
          Welcome to Qelvian AI, where innovation meets intelligence.
        </p>
        <p className="text-lg text-gray-600 mb-4">
          We are dedicated to providing cutting-edge AI solutions that empower businesses
          to streamline their workflows and unlock their full potential.
        </p>
        <p className="text-lg text-gray-600">
          Our team is composed of passionate engineers and designers who believe in the
          power of technology to change the world.
        </p>
      </section>

      {/* Footer */}
      <footer className="py-8 text-center bg-gray-900 text-white mt-auto">
        <p>&copy; {new Date().getFullYear()} Qelvian AI. All rights reserved.</p>
      </footer>
    </main>
  );
};

export default AboutUsPage;
