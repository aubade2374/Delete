'use client';

import React, { useState } from 'react';

export default function FormFillPage() {
  // State for 10 input fields
  const [input1, setInput1] = useState('');
  const [input2, setInput2] = useState('');
  const [input3, setInput3] = useState('');
  const [input4, setInput4] = useState('');
  const [input5, setInput5] = useState('');
  const [input6, setInput6] = useState('');
  const [input7, setInput7] = useState('');
  const [input8, setInput8] = useState('');
  const [input9, setInput9] = useState('');
  const [input10, setInput10] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Clear all form fields
    setInput1('');
    setInput2('');
    setInput3('');
    setInput4('');
    setInput5('');
    setInput6('');
    setInput7('');
    setInput8('');
    setInput9('');
    setInput10('');
    console.log('Form submitted and cleared.');
  };

  return (
    <main className="flex-grow flex flex-col items-center justify-center p-6 bg-gray-50 min-h-screen">
      <div className="w-full max-w-xl bg-white p-8 rounded-lg shadow-lg">
        <h1 className="text-3xl font-bold mb-6 text-center text-gray-800">Fill the Form</h1>
        <p className="text-sm text-gray-600 mb-6 text-center">Please enter your details below.</p>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="input1" className="block text-sm font-medium text-gray-700 mb-1">Input 1</label>
            <input
              type="text"
              id="input1"
              value={input1}
              onChange={(e) => setInput1(e.target.value)}
              placeholder="Enter value for Input 1"
              className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <div>
            <label htmlFor="input2" className="block text-sm font-medium text-gray-700 mb-1">Input 2</label>
            <input
              type="text"
              id="input2"
              value={input2}
              onChange={(e) => setInput2(e.target.value)}
              placeholder="Enter value for Input 2"
              className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <div>
            <label htmlFor="input3" className="block text-sm font-medium text-gray-700 mb-1">Input 3</label>
            <input
              type="text"
              id="input3"
              value={input3}
              onChange={(e) => setInput3(e.target.value)}
              placeholder="Enter value for Input 3"
              className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <div>
            <label htmlFor="input4" className="block text-sm font-medium text-gray-700 mb-1">Input 4</label>
            <input
              type="text"
              id="input4"
              value={input4}
              onChange={(e) => setInput4(e.target.value)}
              placeholder="Enter value for Input 4"
              className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <div>
            <label htmlFor="input5" className="block text-sm font-medium text-gray-700 mb-1">Input 5</label>
            <input
              type="text"
              id="input5"
              value={input5}
              onChange={(e) => setInput5(e.target.value)}
              placeholder="Enter value for Input 5"
              className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <div>
            <label htmlFor="input6" className="block text-sm font-medium text-gray-700 mb-1">Input 6</label>
            <input
              type="text"
              id="input6"
              value={input6}
              onChange={(e) => setInput6(e.target.value)}
              placeholder="Enter value for Input 6"
              className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <div>
            <label htmlFor="input7" className="block text-sm font-medium text-gray-700 mb-1">Input 7</label>
            <input
              type="text"
              id="input7"
              value={input7}
              onChange={(e) => setInput7(e.target.value)}
              placeholder="Enter value for Input 7"
              className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <div>
            <label htmlFor="input8" className="block text-sm font-medium text-gray-700 mb-1">Input 8</label>
            <input
              type="text"
              id="input8"
              value={input8}
              onChange={(e) => setInput8(e.target.value)}
              placeholder="Enter value for Input 8"
              className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <div>
            <label htmlFor="input9" className="block text-sm font-medium text-gray-700 mb-1">Input 9</label>
            <input
              type="text"
              id="input9"
              value={input9}
              onChange={(e) => setInput9(e.target.value)}
              placeholder="Enter value for Input 9"
              className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <div>
            <label htmlFor="input10" className="block text-sm font-medium text-gray-700 mb-1">Input 10</label>
            <input
              type="text"
              id="input10"
              value={input10}
              onChange={(e) => setInput10(e.target.value)}
              placeholder="Enter value for Input 10"
              className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div className="pt-4">
            <button
              type="submit"
              className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-lg font-semibold transition duration-300 ease-in-out"
            >
              Submit and Clear
            </button>
          </div>
        </form>
      </div>
    </main>
  );
}
