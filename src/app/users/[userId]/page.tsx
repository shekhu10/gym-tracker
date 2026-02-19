import Link from "next/link";
import { notFound } from "next/navigation";
import { userDb } from "@/lib/db";

interface Props {
  params: { userId: string };
}

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: Props) {
  const { userId } = await params;
  const user = await userDb.findUnique(Number(userId));
  return { title: user ? `${user.name} – User` : "User not found" };
}

export default async function UserDetailPage({ params }: Props) {
  const { userId } = await params;
  const user = await userDb.findUnique(Number(userId));
  if (!user) notFound();

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header Profile Section */}
      <div className="glass-card rounded-2xl p-8 mb-8 flex flex-col sm:flex-row items-center sm:items-start text-center sm:text-left animate-fade-in">
        <div className="h-24 w-24 rounded-full bg-gradient-to-r from-blue-500 to-purple-600 flex items-center justify-center text-white text-4xl font-bold shadow-lg mb-4 sm:mb-0 sm:mr-6">
          {user.name.charAt(0).toUpperCase()}
        </div>
        <div>
          <h1 className="text-3xl sm:text-4xl font-bold text-white mb-2">
            {user.name}
          </h1>
          <p className="text-gray-400 text-lg mb-4">{user.email}</p>
          <div className="flex gap-3 justify-center sm:justify-start">
            <span className="px-3 py-1 rounded-full bg-blue-500/10 text-blue-400 text-xs font-medium border border-blue-500/20">
              Member
            </span>
            <span className="px-3 py-1 rounded-full bg-gray-500/10 text-gray-400 text-xs font-medium border border-gray-500/20">
              ID: {user.id}
            </span>
          </div>
        </div>
      </div>

      <h2 className="text-xl font-semibold text-white mb-6 pl-1 border-l-4 border-blue-500 ml-1">
        Dashboard
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Gym Card */}
        <Link
          href={`/users/${user.id}/gym`}
          className="group glass-card p-1 items-center rounded-2xl hover:bg-white/5 transition-all"
        >
          <div className="h-full p-8 flex flex-col">
            <div className="h-12 w-12 rounded-lg bg-blue-500/20 flex items-center justify-center text-blue-400 mb-6 group-hover:scale-110 transition-transform">
              {/* Dumbbell Icon */}
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"
                />
              </svg>
            </div>
            <h3 className="text-2xl font-bold text-white mb-2 group-hover:text-blue-400 transition-colors">
              Gym Tracker
            </h3>
            <p className="text-gray-400 mb-6 flex-grow">
              Manage your workout plans, log daily exercises, and track your
              fitness history.
            </p>
            <div className="flex items-center text-sm text-blue-400 font-medium group-hover:translate-x-2 transition-transform">
              Access Gym Dashboard
              <svg
                className="w-4 h-4 ml-1"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M14 5l7 7m0 0l-7 7m7-7H3"
                />
              </svg>
            </div>
          </div>
        </Link>

        {/* Habits Card */}
        <Link
          href={`/users/${user.id}/habits`}
          className="group glass-card p-1 items-center rounded-2xl hover:bg-white/5 transition-all"
        >
          <div className="h-full p-8 flex flex-col">
            <div className="h-12 w-12 rounded-lg bg-purple-500/20 flex items-center justify-center text-purple-400 mb-6 group-hover:scale-110 transition-transform">
              {/* Check/Habit Icon */}
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4"
                />
              </svg>
            </div>
            <h3 className="text-2xl font-bold text-white mb-2 group-hover:text-purple-400 transition-colors">
              Habit Tracker
            </h3>
            <p className="text-gray-400 mb-6 flex-grow">
              Build better habits, track your daily progress, and analyze your
              consistency over time.
            </p>
            <div className="flex items-center text-sm text-purple-400 font-medium group-hover:translate-x-2 transition-transform">
              Access Habits Dashboard
              <svg
                className="w-4 h-4 ml-1"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M14 5l7 7m0 0l-7 7m7-7H3"
                />
              </svg>
            </div>
          </div>
        </Link>
      </div>
    </div>
  );
}
