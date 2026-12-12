'use client';

import React, { useState } from "react";
import Link from "next/link";
import { useSession, signOut } from "next-auth/react";

const initialCartItems = [
  { id: 1, name: "Premium AI Plan", price: 49.99, quantity: 1 },
  { id: 2, name: "Data Analytics Pro", price: 29.99, quantity: 2 },
];

export default function CartPage() {
  const { data: session, status } = useSession();
  const [cart, setCart] = useState(initialCartItems);

  const removeItem = (id: number) => {
    setCart(cart.filter((item) => item.id !== id));
  };

  const subtotal = cart.reduce((acc, item) => acc + item.price * item.quantity, 0);

  return (
    <main className="min-h-screen bg-gray-50 flex flex-col">
      <header className="px-6 py-4 border-b flex justify-between items-center bg-white shadow-sm">
        <div className="text-xl font-bold text-gray-800">Qelvian AI</div>
        <div className="flex items-center gap-6">
          <nav>
            <Link href="/" className="text-gray-600 hover:text-blue-600 mr-4">Home</Link>
            <Link href="/cart" className="text-blue-600 font-semibold mr-4">Cart</Link>
          </nav>
          {session ? (
            <button onClick={() => signOut()} className="text-gray-600 hover:text-red-600 text-sm">Sign Out</button>
          ) : (
            <Link href="/" className="text-blue-600 text-sm">Sign In</Link>
          )}
        </div>
      </header>

      <section className="flex-grow py-12 px-4 max-w-4xl mx-auto w-full">
        <h1 className="text-3xl font-bold mb-8">Your Cart</h1>
        
        {cart.length === 0 ? (
          <div className="bg-white p-8 rounded-xl shadow-sm text-center">
            <p className="text-gray-600 mb-4">Your cart is empty.</p>
            <Link href="/" className="text-blue-600 hover:underline">Go back to explore</Link>
          </div>
        ) : (
          <div className="grid md:grid-cols-3 gap-8">
            <div className="md:col-span-2 space-y-4">
              {cart.map((item) => (
                <div 
                  key={item.id} 
                  className="bg-white p-4 rounded-xl shadow-sm flex justify-between items-center transition-all hover:shadow-md animate-in fade-in duration-500"
                >
                  <div>
                    <h3 className="font-semibold">{item.name}</h3>
                    <p className="text-sm text-gray-500">${item.price.toFixed(2)} x {item.quantity}</p>
                  </div>
                  <button 
                    onClick={() => removeItem(item.id)}
                    className="text-red-500 hover:text-red-700 font-medium text-sm transition"
                  >
                    Remove
                  </button>
                </div>
              ))}
            </div>

            <div className="bg-white p-6 rounded-xl shadow-sm h-fit">
              <h2 className="text-lg font-bold mb-4">Order Summary</h2>
              <div className="flex justify-between mb-2">
                <span>Subtotal</span>
                <span>${subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between font-bold text-xl mt-4 pt-4 border-t">
                <span>Total</span>
                <span>${subtotal.toFixed(2)}</span>
              </div>
              <button className="w-full mt-6 bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition">
                Checkout
              </button>
            </div>
          </div>
        )}
      </section>

      <footer className="py-8 text-center bg-gray-900 text-white">
        <p>&copy; {new Date().getFullYear()} Qelvian AI. All rights reserved.</p>
      </footer>
    </main>
  );
}
