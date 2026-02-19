import { notFound } from "next/navigation";
import { userDb, tasksDb } from "@/lib/db";
import LogsHistoryClient from "./LogsHistoryClient";

interface Props {
  params: { userId: string };
}

export const dynamic = "force-dynamic";

export default async function HabitLogsHistoryPage({ params }: Props) {
  const { userId } = await params;
  const user = await userDb.findUnique(Number(userId));
  if (!user) notFound();
  const rawTasks = await tasksDb.findMany(Number(userId));
  const tasks = rawTasks.map((t) => ({
    id: t.id,
    taskName: t.taskName,
  }));
  return (
    <div className="container-page pb-20">
      <h1 className="text-2xl font-bold mb-4">Habit Log History</h1>
      <div className="glass-card rounded-xl p-6 mb-8 animate-fade-in">
        <p className="text-gray-300 text-lg">
          View all logs. Filter by habit if needed.
        </p>
      </div>
      <LogsHistoryClient userId={Number(userId)} tasks={tasks} />
    </div>
  );
}
