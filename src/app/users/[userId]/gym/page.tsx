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
  return { title: user ? `${user.name} – Gym` : "User not found" };
}

export default async function UserGymPage({ params }: Props) {
  const { userId } = await params;
  const user = await userDb.findUnique(Number(userId));
  if (!user) notFound();

  return (
    <main className="p-4 sm:p-6 max-w-3xl mx-auto space-y-6">
      <div className="glass-card rounded-2xl p-8 mb-8 flex flex-col items-center text-center animate-fade-in">
        <h1 className="text-3xl sm:text-4xl font-bold text-white mb-2">
          {user.name}&apos;s Gym
        </h1>
        <p className="text-gray-400 text-lg">Access plans, logs, and history</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <Link
          href={`/users/${user.id}/gym/plan`}
          className="group glass-card p-6 hover:bg-white/5 transition-all rounded-xl"
        >
          <h2 className="card-title mb-2 text-white group-hover:text-blue-400 transition-colors">
            Weekly Plan
          </h2>
          <p className="text-gray-400">
            View & edit {user.name}&apos;s weekly workout plan
          </p>
        </Link>

        <Link
          href={`/users/${user.id}/gym/log`}
          className="group glass-card p-6 hover:bg-white/5 transition-all rounded-xl"
        >
          <h2 className="card-title mb-2 text-white group-hover:text-blue-400 transition-colors">
            Log Workout
          </h2>
          <p className="text-gray-400">Log workouts for {user.name}</p>
        </Link>

        <Link
          href={`/users/${user.id}/gym/history`}
          className="group glass-card p-6 hover:bg-white/5 transition-all rounded-xl"
        >
          <h2 className="card-title mb-2 text-white group-hover:text-blue-400 transition-colors">
            History
          </h2>
          <p className="text-gray-400">View workout history</p>
        </Link>
      </div>
    </main>
  );
}
