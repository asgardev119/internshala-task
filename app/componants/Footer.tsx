export default function Footer() {
  return (
    <footer className="bg-gradient-to-br from-[#0d0d0d] via-[#1a1a1a] to-[#111827] text-white py-12 border-t border-white/10">
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center justify-between">
          <h3 className="text-2xl font-bold tracking-wide bg-blue-400  bg-clip-text text-transparent">
            MyLandingPage
          </h3>

          <div className="flex space-x-8 mt-6 md:mt-0 text-gray-300">
            <a
              href="#"
              className="hover:text-white transition-all duration-300 hover:tracking-wide"
            >
              Home
            </a>
            <a
              href="#"
              className="hover:text-white transition-all duration-300 hover:tracking-wide"
            >
              Features
            </a>
            <a
              href="#"
              className="hover:text-white transition-all duration-300 hover:tracking-wide"
            >
              Pricing
            </a>
            <a
              href="#"
              className="hover:text-white transition-all duration-300 hover:tracking-wide"
            >
              Contact
            </a>
          </div>
        </div>

        <p className="text-center text-gray-400 mt-8 text-sm border-t border-white/10 pt-6">
          © 2025 MyLandingPage. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
