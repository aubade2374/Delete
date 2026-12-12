'use client';

import React from "react";
import Link from "next/link";

export default function TestPage() {
  return (
    <main className="flex-grow flex flex-col min-h-screen bg-gray-50">
      <header className="px-6 py-4 border-b flex justify-between items-center bg-white shadow-sm">
        <div className="text-xl font-bold text-gray-800">Qelvian AI</div>
        <nav>
          <Link href="/" className="text-gray-600 hover:text-blue-600">Home</Link>
        </nav>
      </header>

      <article className="max-w-4xl mx-auto py-12 px-6 bg-white my-8 shadow-sm rounded-lg">
        <h1 className="text-4xl font-bold mb-8">How Online Portals Work</h1>
        
        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-3">1. Centralized Access</h2>
          <p className="text-gray-700">Online portals provide a unified gateway to multiple resources, services, and applications, simplifying user navigation through a single point of entry.</p>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-3">2. Authentication and Security</h2>
          <p className="text-gray-700">Robust authentication mechanisms ensure that users access only the data and features authorized for their specific roles and profiles.</p>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-3">3. Data Aggregation</h2>
          <p className="text-gray-700">Portals pull data from various backend systems and present it in a clean, consistent interface, allowing users to make informed decisions quickly.</p>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-3">4. Customization and Personalization</h2>
          <p className="text-gray-700">Modern portals adapt to user preferences and behaviors, offering personalized dashboards and notifications that increase efficiency and engagement.</p>
        </section>
      </article>

      <footer className="py-8 text-center bg-gray-900 text-white mt-auto">
        <p>&copy; {new Date().getFullYear()} Qelvian AI. All rights reserved.</p>
      </footer>
    </main>
  );
}