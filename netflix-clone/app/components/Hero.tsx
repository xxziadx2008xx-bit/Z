export default function Hero() {
  return (
    <div className="relative h-[80vh] w-full">
      <div className="absolute inset-0 bg-gradient-to-r from-purple-900 via-red-900 to-orange-900">
        <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent"></div>
      </div>
      
      <div className="relative flex h-full flex-col justify-center px-4 md:px-16">
        <div className="max-w-2xl space-y-4">
          <h1 className="text-4xl font-bold text-white md:text-6xl lg:text-7xl">
            Stranger Things
          </h1>
          <p className="text-lg text-gray-200 md:text-xl">
            When a young boy vanishes, a small town uncovers a mystery involving
            secret experiments, terrifying supernatural forces and one strange little girl.
          </p>
          <div className="flex space-x-4">
            <button className="flex items-center space-x-2 rounded bg-white px-8 py-3 font-semibold text-black transition hover:bg-gray-200">
              <svg
                className="h-6 w-6"
                fill="currentColor"
                viewBox="0 0 24 24"
              >
                <path d="M8 5v14l11-7z" />
              </svg>
              <span>Play</span>
            </button>
            <button className="flex items-center space-x-2 rounded bg-gray-500/70 px-8 py-3 font-semibold text-white transition hover:bg-gray-500/50">
              <svg
                className="h-6 w-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
              <span>More Info</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
