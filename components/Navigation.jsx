import Link from 'next/link';

export default function Navigation() {
  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-white h-16">
      <div className="h-full flex items-center justify-between px-4">
        <div className="flex items-center">
          {/* Hamburger Button */}
          <button
            className="p-2 rounded-lg transition transition transform duration-700 hover:scale-110"
            aria-label="Menu"
          >
            <svg
              className="w-6 h-6"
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

          <Link href="/" className="text-2xl font-bold text-black tracking-tight">
            BOO
          </Link>
        </div>

        <div className="flex-1 mx-4 max-w-10xl">
          <div className="relative">
            <svg 
              className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400"
              fill="none" 
              stroke="currentColor" 
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
            <input
              type="text"
              placeholder="Search"
              className="w-full pl-10 pr-4 py-2 bg-white rounded-full focus:outline-none focus:ring-2 focus:ring-boo-cyan text-sm shadow-[0_4px_6px_-1px_rgba(0,0,0,0.1),0_-4px_6px_-1px_rgba(0,0,0,0.05)]"
            />
          </div>
        </div>

        <div>
          <button className="hidden md:block px-6 py-2 bg-boo-cyan text-black rounded-full font-semibold">
            SIGN IN
          </button>
        </div>
      </div>
    </nav>
  );
}
