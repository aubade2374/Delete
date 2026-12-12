import Link from "next/link";

export default function ContactPage() {
  return (
    <main className="flex-grow flex flex-col min-h-screen">
      <header className="px-6 py-4 border-b flex justify-between items-center bg-white shadow-sm">
        <div className="text-xl font-bold text-gray-800">Qelvian AI</div>
        <nav>
          <Link href="/" className="text-gray-600 hover:text-blue-600 mr-4">Home</Link>
          <Link href="/about-us" className="text-gray-600 hover:text-blue-600 mr-4">About Us</Link>
          <Link href="/contact" className="text-blue-600 font-semibold">Contact</Link>
        </nav>
      </header>

      <section className="py-20 px-4 max-w-4xl mx-auto w-full text-center">
        <h1 className="text-4xl font-bold mb-8">Contact Us</h1>
        <div className="bg-white p-8 rounded-lg shadow-sm border border-gray-200">
          <p className="text-lg text-gray-700 mb-4">If you have any questions, please reach out to us:</p>
          <div className="space-y-4">
            <p className="text-xl">
              <span className="font-semibold text-gray-900">Phone:</span>{" "}
              <a href="tel:+15551234567" className="text-blue-600 hover:underline">+1 (555) 123-4567</a>
            </p>
            <p className="text-xl">
              <span className="font-semibold text-gray-900">Email:</span>{" "}
              <a href="mailto:support@qelvian.ai" className="text-blue-600 hover:underline">support@qelvian.ai</a>
            </p>
          </div>
        </div>
      </section>

      <footer className="py-8 text-center bg-gray-900 text-white mt-auto">
        <p>&copy; {new Date().getFullYear()} Qelvian AI. All rights reserved.</p>
      </footer>
    </main>
  );
}
