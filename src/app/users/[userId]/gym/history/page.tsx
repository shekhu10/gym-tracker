"use client";
import { useEffect, useState } from "react";
import { useParams } from "next/navigation";

interface WorkoutLog {
  id: number;
  date: string;
  dayName: string;
  planName: string;
  entries: {
    exercises: any[];
    startTime?: string;
    endTime?: string;
    notes?: string;
  };
}

export default function HistoryPage() {
  const params = useParams<{ userId: string }>();
  const userId = params.userId;
  const [logs, setLogs] = useState<WorkoutLog[]>([]);
  const [error, setError] = useState("");
  const [deleting, setDeleting] = useState<number | null>(null);

  useEffect(() => {
    (async () => {
      const res = await fetch(`/api/users/${userId}/gym/logs`);
      if (res.ok) {
        const data = await res.json();
        setLogs(data);
      } else {
        const e = await res.json();
        setError(e.error || "Error loading logs");
      }
    })();
  }, [userId]);

  const handleDelete = async (logId: number) => {
    if (!confirm("Are you sure you want to delete this workout log?")) {
      return;
    }

    setDeleting(logId);
    try {
      const res = await fetch(`/api/users/${userId}/gym/logs/${logId}`, {
        method: "DELETE",
      });

      if (res.ok) {
        // Remove the deleted log from the state
        setLogs(logs.filter((log) => log.id !== logId));
      } else {
        const errorData = await res.json();
        setError(errorData.error || "Failed to delete workout log");
      }
    } catch (err) {
      setError("Failed to delete workout log");
    } finally {
      setDeleting(null);
    }
  };

  // group logs by YYYY-MM-DD (date is already normalized by API)
  const grouped = logs.reduce<Record<string, WorkoutLog[]>>((acc, log) => {
    const key = log.date;
    (acc[key] = acc[key] || []).push(log);
    return acc;
  }, {});

  return (
    <div className="container-page pb-20">
      <h1 className="text-2xl font-bold mb-4 text-white">Workout History</h1>
      {error && <p className="text-red-400 mb-4">{error}</p>}
      {Object.keys(grouped).length === 0 && (
        <p className="text-gray-300">No logs yet.</p>
      )}
      {Object.entries(grouped)
        .sort(([a], [b]) => (a > b ? -1 : 1))
        .map(([date, logs]) => (
          <div key={date} className="mb-8 animate-fade-in">
            <h2 className="text-lg font-medium mb-3 text-gray-400 ml-1">
              {formatDate(date)}
            </h2>
            <div className="space-y-3">
              {logs.map((log) => (
                <div
                  key={log.id}
                  className="glass-card p-4 rounded-xl flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:bg-white/5 transition-all group"
                >
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-1">
                      <a
                        href={`/users/${userId}/gym/history/${log.id}`}
                        className="text-lg font-semibold text-white hover:text-blue-400 transition-colors"
                      >
                        {log.planName}
                      </a>
                      <span className="text-xs px-2 py-0.5 rounded-full bg-white/10 text-gray-300">
                        {log.dayName}
                      </span>
                    </div>
                    <div className="text-sm text-gray-400">
                      {totalSets(log.entries)} sets completed
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <button
                      onClick={() => handleDelete(log.id)}
                      disabled={deleting === log.id}
                      className="px-3 py-1.5 text-sm text-red-400 hover:text-red-300 hover:bg-red-400/10 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed opacity-0 group-hover:opacity-100 focus:opacity-100"
                    >
                      {deleting === log.id ? "Deleting..." : "Delete"}
                    </button>
                    <a
                      href={`/users/${userId}/gym/history/${log.id}`}
                      className="px-4 py-2 text-sm bg-white/5 hover:bg-white/10 text-white rounded-lg transition-colors"
                    >
                      View Details
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
    </div>
  );
}

function formatDate(iso: string): string {
  // Build a local Date from components to avoid UTC parsing shifting the day
  const [y, m, d] = iso.split("-").map(Number);
  const local = new Date(y, (m || 1) - 1, d || 1);
  const weekday = local.toLocaleDateString("en-US", { weekday: "long" });
  return `${weekday}, ${iso}`; // e.g. Monday, 2025-08-03
}

function totalSets(entries: any): number {
  // Handle new structure where entries is an object with exercises array
  const exercises = entries?.exercises || entries;
  if (!Array.isArray(exercises)) return 0;

  let total = 0;
  for (const ex of exercises) {
    if (ex.type === "circuit" && Array.isArray(ex.exercises)) {
      // Count sets in circuit exercises
      for (const circuitEx of ex.exercises) {
        if (Array.isArray(circuitEx.sets)) total += circuitEx.sets.length;
      }
    } else if (Array.isArray(ex.sets)) {
      // Count sets in single exercises
      total += ex.sets.length;
    }
  }
  return total;
}
