'use client';

import { useSession, signIn, signOut } from "next-auth/react";
import React, { useState } from "react";
import Link from "next/link";

export default function LandingPage() {
  const { data: session, status } = useSession();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [showLoginModal, setShowLoginModal] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    const res = await signIn("credentials", {
      username,
      password,
      redirect: false,
    });
    if (res?.error) {
      setError("Invalid username or password");
    } else {
      setShowLoginModal(false);
      setUsername("");
      setPassword("");
    }
  };

  return (
    <main className="flex-grow flex flex-col min-h-screen">
      {/* Header / Nav with Auth */}
      <header className="px-6 py-4 border-b flex justify-between items-center bg-white shadow-sm">
        <div className="text-xl font-bold text-gray-800">Qelvian AI</div>
        <div className="flex items-center gap-6">
          <nav>
            <Link href="/" className="text-gray-600 hover:text-blue-600 mr-4">Home</Link>
            <Link href="/cart" className="text-gray-600 hover:text-blue-600 mr-4">Cart</Link>
            <Link href="/about-us" className="text-gray-600 hover:text-blue-600 mr-4">About Us</Link>
            <Link href="/contact" className="text-gray-600 hover:text-blue-600">Contact</Link>
          </nav>
          {status === "loading" ? (
            <span className="text-gray-400 text-sm">Loading...</span>
          ) : session ? (
            <div className="flex items-center gap-4">
              <span className="text-sm text-gray-700 font-medium">
                Welcome, {session.user?.name || session.user?.email || "User"}
              </span>
              <button
                onClick={() => signOut()}
                className="bg-gray-200 hover:bg-gray-300 text-gray-800 px-4 py-2 rounded-lg text-sm font-medium transition"
              >
                Sign Out
              </button>
            </div>
          ) : (
            <button
              onClick={() => setShowLoginModal(true)}
              className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition"
            >
              Sign In
            </button>
          )}
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-20 bg-gray-50 text-center flex-grow flex flex-col justify-center items-center px-4">
        <h1 className="text-5xl font-bold mb-6">Welcome to Qelvian AI</h1>
        <p className="text-xl text-gray-600 mb-8 max-w-2xl">Revolutionizing your workflow with advanced intelligence.</p>
        {session ? (
          <div className="bg-blue-50 border border-blue-200 text-blue-800 p-4 rounded-lg mb-8 max-w-md w-full">
            <p className="font-semibold">Authenticated Session Active</p>
            <p className="text-sm mt-1">You are logged in as {session.user?.email || session.user?.name}.</p>
          </div>
        ) : (
          <button
            onClick={() => setShowLoginModal(true)}
            className="bg-blue-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-700 transition shadow"
          >
            Get Started
          </button>
        )}
      </section>

      {/* Features Section */}
      <section className="py-20 px-4 max-w-6xl mx-auto w-full">
        <h2 className="text-3xl font-bold text-center mb-12">Our Features</h2>
        <div className="grid md:grid-cols-3 gap-8">
          <div className="p-6 border rounded-lg shadow-sm bg-white">
            <h3 className="text-xl font-semibold mb-2">Smart Automation</h3>
            <p className="text-gray-600">Streamline your daily tasks with our cutting-edge AI automation tools.</p>
          </div>
          <div className="p-6 border rounded-lg shadow-sm bg-white">
            <h3 className="text-xl font-semibold mb-2">Data Analytics</h3>
            <p className="text-gray-600">Gain deep insights from your data using our powerful predictive engine.</p>
          </div>
          <div className="p-6 border rounded-lg shadow-sm bg-white">
            <h3 className="text-xl font-semibold mb-2">Seamless Integration</h3>
            <p className="text-gray-600">Connect Qelvian AI with your favorite platforms effortlessly.</p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 text-center bg-gray-900 text-white">
        <p>&copy; {new Date().getFullYear()} Qelvian AI. All rights reserved.</p>
      </footer>

      {/* Login Modal */}
      {showLoginModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-xl max-w-md w-full p-6 shadow-xl relative">
            <button
              onClick={() => setShowLoginModal(false)}
              className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 font-bold"
            >
              ✕
            </button>
            <h3 className="text-2xl font-bold mb-2">Sign In</h3>
            <p className="text-sm text-gray-600 mb-6">Use credentials (user / password) to sign in.</p>

            {error && (
              <div className="bg-red-50 border border-red-200 text-red-600 text-sm p-3 rounded-lg mb-4">
                {error}
              </div>
            )}

            <form onSubmit={handleLogin} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Username</label>
                <input
                  type="text"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  required
                  placeholder="user"
                  className="w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Password</label>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  placeholder="password"
                  className="w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div className="pt-2">
                <button
                  type="submit"
                  className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-lg font-semibold transition"
                >
                  Sign In
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </main>
  );
}
