import { notFound } from "next/navigation";
import { userDb, tasksDb } from "@/lib/db";
import LogsClient from "./LogsClient";

interface Props {
  params: { userId: string };
}

export const dynamic = "force-dynamic";

export default async function HabitLogsPage({ params }: Props) {
  const { userId } = await params;
  const user = await userDb.findUnique(Number(userId));
  if (!user) notFound();
  const rawTasks = await tasksDb.findDue(Number(userId));
  const tasks = rawTasks.map((t) => ({
    id: t.id,
    taskName: t.taskName,
    targetValue: t.targetValue,
    targetUnit: t.targetUnit,
    currentProgress: t.currentProgress,
    targetAchieved: t.targetAchieved,
    categoryId: t.categoryId,
    frequencyOfTask: t.frequencyOfTask,
    routine: t.routine,
  }));
  return (
    <div className="container-page pb-20">
      <h1 className="text-2xl font-bold mb-4">Habit Logs</h1>
      <div className="glass-card rounded-xl p-6 mb-8 animate-fade-in">
        <p className="text-gray-300 text-lg">
          Create and view logs for your habits.
        </p>
      </div>
      <LogsClient userId={Number(userId)} tasks={tasks} />
    </div>
  );
}
