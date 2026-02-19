import Link from "next/link";
import { notFound } from "next/navigation";
import { userDb } from "@/lib/db";
import HabitsClient from "./HabitsClient";

interface Props {
  params: { userId: string };
}

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: Props) {
  const { userId } = await params;
  const user = await userDb.findUnique(Number(userId));
  return { title: user ? `${user.name} – Habits` : "User not found" };
}

export default async function HabitsPage({ params }: Props) {
  const { userId } = await params;
  const user = await userDb.findUnique(Number(userId));
  if (!user) notFound();

  return (
    <main className="p-4 sm:p-6 max-w-3xl mx-auto space-y-6">
      <div className="glass-card rounded-2xl p-8 mb-8 flex flex-col sm:flex-row items-center sm:items-start text-center sm:text-left animate-fade-in">
        <div>
          <h1 className="text-3xl sm:text-4xl font-bold text-white mb-2">
            {user.name}&apos;s Habits
          </h1>
          <p className="text-gray-400 text-lg">
            Create, log, and view habit history
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <Link
          href={`/users/${user.id}/habits/create`}
          className="group glass-card p-6 hover:bg-white/5 transition-all rounded-xl"
        >
          <h2 className="card-title mb-2 text-white group-hover:text-blue-400 transition-colors">
            Create Habit
          </h2>
          <p className="text-gray-400">Add a new habit</p>
        </Link>

        <Link
          href={`/users/${user.id}/habits/logs`}
          className="group glass-card p-6 hover:bg-white/5 transition-all rounded-xl"
        >
          <h2 className="card-title mb-2 text-white group-hover:text-green-400 transition-colors">
            Log Habit
          </h2>
          <p className="text-gray-400">Record a habit entry</p>
        </Link>

        <Link
          href={`/users/${user.id}/habits/history`}
          className="group glass-card p-6 hover:bg-white/5 transition-all rounded-xl"
        >
          <h2 className="card-title mb-2 text-white group-hover:text-purple-400 transition-colors">
            History
          </h2>
          <p className="text-gray-400">View habit logs</p>
        </Link>

        <Link
          href={`/users/${user.id}/categories`}
          className="group glass-card p-6 hover:bg-white/5 transition-all rounded-xl border-purple-500/30"
        >
          <h2 className="card-title mb-2 text-white group-hover:text-pink-400 transition-colors">
            Categories
          </h2>
          <p className="text-gray-400">Manage categories</p>
        </Link>
      </div>

      <div className="space-y-4">
        <h2 className="text-xl font-semibold text-white">All Habits</h2>
        <HabitsClient userId={user.id} />
      </div>
    </main>
  );
}
