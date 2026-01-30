import Link from 'next/link';
import { mockUniverses } from '@/data/mockData';

export default function UniversesSidebar() {
  return (
    <aside className="w-64 bg-white rounded-3xl shadow-lg fixed top-24 left-[16rem] bottom-6 p-6 border border-gray-200 flex flex-col">
      {/* Section Title */}
      <h3 className="text-lg font-semibold mb-4 text-gray-900">
        Universes
      </h3>

      {/* Scrollable list */}
      <div className="flex-1 overflow-y-auto space-y-2 scrollbar-hide pr-2">
        {mockUniverses.map((universe) => (
          <Link
            key={universe.slug}
            href={`/u/${universe.slug}`}
            className="block"
          >
            <div className="flex justify-between items-center px-2 py-1">
              
              <span
                className="
                  inline-block
                  bg-white
                  text-gray-900
                  text-sm
                  px-4 py-1.5
                  rounded-full
                  transition-all
                  transition duration-300 
                  ease-out 
                  shadow-[0_4px_6px_-1px_rgba(0,0,0,0.1),0_-4px_6px_-1px_rgba(0,0,0,0.05)] 
                  hover:shadow-[0_4px_6px_-1px_rgba(78,220,216,1),0_-4px_6px_-1px_rgba(78,220,216,1)] 
                  hover:scale-[1.02]
                "
              >
                {universe.name}
              </span>

              <span className="text-xs text-gray-500 whitespace-nowrap">
                {universe.souls}
              </span>
            </div>
          </Link>
        ))}
      </div>
    </aside>
  );
}
