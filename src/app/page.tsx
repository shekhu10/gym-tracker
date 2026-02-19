import Link from "next/link";

export default function Home() {
  return (
    <div className="relative min-h-[calc(100vh-4rem)] flex flex-col items-center justify-center p-8 sm:p-20 overflow-hidden">
      {/* Background gradients */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden -z-10">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-blue-500/20 rounded-full blur-[100px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-purple-500/20 rounded-full blur-[100px]" />
      </div>

      <div className="z-10 flex flex-col items-center text-center max-w-4xl animate-fade-in">
        <h1 className="text-5xl sm:text-7xl font-bold tracking-tight mb-6 bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-400">
          Track Your Progress, <br />
          <span className="text-blue-500">Transform Your Life</span>
        </h1>

        <p className="text-lg sm:text-xl text-gray-400 mb-10 max-w-2xl">
          The ultimate gym companion for tracking workouts, monitoring habits,
          and achieving your fitness goals with precision and style.
        </p>

        <div className="flex gap-4 flex-col sm:flex-row">
          <Link
            href="/users"
            className="px-8 py-4 rounded-full bg-blue-600 hover:bg-blue-700 text-white font-medium text-lg transition-all shadow-lg shadow-blue-500/25 hover:shadow-blue-500/40 transform hover:-translate-y-1"
          >
            Start Tracking
          </Link>
          <button className="px-8 py-4 rounded-full glass hover:bg-white/10 text-white font-medium text-lg transition-all">
            Learn More
          </button>
        </div>
      </div>
    </div>
  );
}
