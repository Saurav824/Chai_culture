import { Link } from "react-router-dom";

export default function Header() {
  return (
    <header className="bg-white border-b border-amber-200 sticky top-0 z-50 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo and Brand */}
          <Link to="/" className="flex items-center gap-3 hover:opacity-80 transition-opacity">
            <img
              src="https://cdn.builder.io/api/v1/image/assets%2F020fa3aed4364d7fa6ada044f8e6bc49%2F49f10aac093848ceaa246cf1f221595d?format=webp&width=800&height=1200"
              alt="Chai Culture Logo"
              className="w-14 h-14 flex-shrink-0"
            />
            <div>
              <h1 className="text-2xl font-bold text-amber-900">CHAI CULTURE</h1>
              <p className="text-xs text-amber-700 font-medium">Brew the Royal Tradition</p>
            </div>
          </Link>

          {/* Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            <Link
              to="/"
              className="text-amber-900 hover:text-amber-700 font-medium transition-colors relative group"
            >
              Home
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-amber-600 group-hover:w-full transition-all" />
            </Link>
            <Link
              to="/shop"
              className="text-amber-900 hover:text-amber-700 font-medium transition-colors relative group"
            >
              Shop
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-amber-600 group-hover:w-full transition-all" />
            </Link>
            <Link
              to="/about"
              className="text-amber-900 hover:text-amber-700 font-medium transition-colors relative group"
            >
              About
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-amber-600 group-hover:w-full transition-all" />
            </Link>
            <Link
              to="/contact"
              className="text-amber-900 hover:text-amber-700 font-medium transition-colors relative group"
            >
              Contact
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-amber-600 group-hover:w-full transition-all" />
            </Link>
          </nav>

          {/* Mobile Menu Button */}
          <button className="md:hidden w-10 h-10 flex items-center justify-center">
            <svg
              className="w-6 h-6 text-amber-900"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 6h16M4 12h16M4 18h16"
              />
            </svg>
          </button>
        </div>
      </div>
    </header>
  );
}
