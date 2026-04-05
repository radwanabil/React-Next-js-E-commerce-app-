interface PaginationProps {
  prevUrl: string | null;
  nextUrl: string | null;
  currentPage: number;
}

export default function Pagination({ prevUrl, nextUrl, currentPage }: PaginationProps) {
  return (
    <div className="flex items-center justify-center gap-4 mt-12 mb-8">
      {/* Previous Button */}
      {prevUrl ? (
        <a
          href={prevUrl}
          className="px-6 py-3 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-xl font-semibold hover:from-indigo-700 hover:to-purple-700 transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl"
        >
          ← Previous
        </a>
      ) : (
        <button 
          disabled 
          className="px-6 py-3 bg-gray-300 text-gray-500 rounded-xl font-semibold cursor-not-allowed shadow-md"
        >
          ← Previous
        </button>
      )}

      {/* Page Indicator */}
      <div className="flex items-center justify-center min-w-[100px]">
        <span className="text-lg font-bold text-gray-900">
          Page <span className="text-indigo-600">{currentPage}</span>
        </span>
      </div>

      {/* Next Button */}
      {nextUrl ? (
        <a
          href={nextUrl}
          className="px-6 py-3 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-xl font-semibold hover:from-indigo-700 hover:to-purple-700 transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl"
        >
          Next →
        </a>
      ) : (
        <button 
          disabled 
          className="px-6 py-3 bg-gray-300 text-gray-500 rounded-xl font-semibold cursor-not-allowed shadow-md"
        >
          Next →
        </button>
      )}
    </div>
  );
}
