"use client";
import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { Button } from "@/components/ui/Button";
import { WeeklyPlanForm, Plan } from "./WeeklyPlanForm";

type DayKey = "mon" | "tue" | "wed" | "thu" | "fri" | "sat" | "sun";
const dayKeys: DayKey[] = ["mon", "tue", "wed", "thu", "fri", "sat", "sun"];
const dayLabels: Record<DayKey, string> = {
  mon: "Monday",
  tue: "Tuesday",
  wed: "Wednesday",
  thu: "Thursday",
  fri: "Friday",
  sat: "Saturday",
  sun: "Sunday",
};

const emptyPlan: Plan = { workoutDay: "", exercises: [] };

export default function WeeklyPlanPage() {
  const { userId } = useParams<{ userId: string }>();
  const [plans, setPlans] = useState<Record<string, Plan | null>>({});
  const [selected, setSelected] = useState<DayKey>("mon");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<string | null>(null);

  useEffect(() => {
    if (!userId) return;
    (async () => {
      setLoading(true);
      const obj: Record<string, Plan | null> = {} as any;
      await Promise.all(
        dayKeys.map(async (d) => {
          const res = await fetch(`/api/users/${userId}/gym/plans/${d}`);
          obj[d] = res.ok ? await res.json() : null;
        }),
      );
      setPlans(obj);
      setLoading(false);
    })();
  }, [userId]);

  const currentPlan: Plan = plans[selected] ?? emptyPlan;
  const updateCurrent = (p: Plan) =>
    setPlans((prev) => ({ ...prev, [selected]: p }));

  const saveCurrent = async () => {
    setLoading(true);
    setMessage(null);
    const body = plans[selected] ?? emptyPlan;
    const res = await fetch(`/api/users/${userId}/gym/plans/${selected}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });
    setMessage(res.ok ? "Saved!" : "Error");
    setLoading(false);
  };

  const clearCurrent = async () => {
    if (!confirm("Clear this day's plan?")) return;
    setLoading(true);
    await fetch(`/api/users/${userId}/gym/plans/${selected}`, {
      method: "DELETE",
    });
    setPlans((prev) => ({ ...prev, [selected]: null }));
    setLoading(false);
  };

  return (
    <div className="container-page pb-20">
      <h1 className="text-2xl font-bold mb-4">Weekly Plan</h1>

      {/* Day Selection */}
      <div className="glass-card rounded-xl p-6 sm:p-8 mb-8 animate-fade-in">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium mb-2 text-gray-300">
              Selected Day
            </label>
            <select
              value={selected}
              onChange={(e) => setSelected(e.target.value as DayKey)}
              className="w-full bg-white/5 border border-white/10 rounded-lg p-3 text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all appearance-none"
            >
              {dayKeys.map((day) => (
                <option
                  key={day}
                  value={day}
                  className="bg-gray-900 text-white"
                >
                  {dayLabels[day]}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium mb-2 text-gray-300">
              Current Plan
            </label>
            <div className="w-full bg-white/5 border border-white/10 rounded-lg p-3 text-white min-h-[46px] flex items-center">
              {currentPlan.workoutDay || (
                <span className="text-gray-500 italic">
                  No workout day specified
                </span>
              )}
            </div>
          </div>
        </div>
      </div>

      {loading ? (
        <p className="text-white">Loading plan...</p>
      ) : (
        <>
          <WeeklyPlanForm plan={currentPlan} onChange={updateCurrent} />

          <div className="flex flex-col sm:flex-row gap-2 sm:gap-2 mt-6 items-center">
            <Button variant="primary" onClick={saveCurrent}>
              Save Plan
            </Button>
            <Button
              variant="secondary"
              className="bg-red-600 text-white hover:bg-red-700"
              onClick={clearCurrent}
            >
              Clear Plan
            </Button>
            {message && (
              <span
                className={`text-sm text-center sm:text-left ${
                  message.includes("Error") ? "text-red-600" : "text-green-600"
                }`}
              >
                {message}
              </span>
            )}
          </div>
        </>
      )}
    </div>
  );
}
