"use client";

import { useRouter } from "next/navigation";
import { useState, useEffect } from "react";

interface Category {
  id: number;
  name: string;
  color: string | null;
}

export default function CreateHabitForm({ userId }: { userId: number }) {
  const router = useRouter();
  const [taskName, setTaskName] = useState("");
  const [taskDescription, setTaskDescription] = useState("");
  const [startDate, setStartDate] = useState<string>(
    new Date().toLocaleDateString("en-CA"),
  );
  const [frequencyOfTask, setFrequencyOfTask] = useState("1");
  const [routine, setRoutine] = useState("anytime");
  const [displayOrder, setDisplayOrder] = useState<number>(0);
  const [kind, setKind] = useState("binary");
  const [targetValue, setTargetValue] = useState("");
  const [targetUnit, setTargetUnit] = useState("hours");
  const [categoryId, setCategoryId] = useState<string>("");
  const [categories, setCategories] = useState<Category[]>([]);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    async function fetchCategories() {
      try {
        const res = await fetch(`/api/users/${userId}/categories`);
        const data = await res.json();
        setCategories(data);
      } catch (e) {
        console.error(e);
      }
    }
    fetchCategories();
  }, [userId]);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!taskName.trim()) return;
    setSubmitting(true);
    try {
      const res = await fetch(`/api/users/${userId}/habits`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          taskName: taskName.trim(),
          taskDescription: taskDescription.trim() || null,
          startDate,
          frequencyOfTask,
          routine,
          displayOrder,
          kind,
          targetValue: targetValue ? Number(targetValue) : null,
          targetUnit: targetValue ? targetUnit : null,
          categoryId: categoryId ? Number(categoryId) : null,
        }),
      });
      if (!res.ok) {
        const err = await res.json();
        alert(err.error || "Failed to create habit");
        return;
      }
      router.push(`/users/${userId}/habits`);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form className="space-y-4" onSubmit={onSubmit}>
      <div className="glass-card rounded-xl p-6 sm:p-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium mb-1 text-white">
              Name
            </label>
            <input
              className="w-full bg-white/5 border border-white/10 rounded-lg p-2.5 text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
              value={taskName}
              onChange={(e) => setTaskName(e.target.value)}
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1 text-white">
              Frequency (days)
            </label>
            <input
              type="number"
              min={1}
              className="w-full bg-white/5 border border-white/10 rounded-lg p-2.5 text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
              value={frequencyOfTask}
              onChange={(e) => setFrequencyOfTask(e.target.value)}
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1 text-white">
              Start date
            </label>
            <input
              type="date"
              className="w-full bg-white/5 border border-white/10 rounded-lg p-2.5 text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
              value={startDate}
              onChange={(e) => setStartDate(e.target.value)}
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1 text-white">
              Routine
            </label>
            <select
              className="w-full bg-white/5 border border-white/10 rounded-lg p-2.5 text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all appearance-none"
              value={routine}
              onChange={(e) => setRoutine(e.target.value)}
            >
              <option value="anytime">Anytime</option>
              <option value="morning">Morning</option>
              <option value="afternoon">Afternoon</option>
              <option value="evening">Evening</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium mb-1 text-white">
              Kind
            </label>
            <select
              className="w-full bg-white/5 border border-white/10 rounded-lg p-2.5 text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all appearance-none"
              value={kind}
              onChange={(e) => setKind(e.target.value)}
            >
              <option value="binary">Binary</option>
              <option value="quantity">Quantity</option>
              <option value="timer">Timer</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium mb-1 text-white">
              Display order
            </label>
            <input
              type="number"
              className="w-full bg-white/5 border border-white/10 rounded-lg p-2.5 text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
              value={displayOrder}
              onChange={(e) => setDisplayOrder(Number(e.target.value))}
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1 text-white">
              Target Value (optional)
            </label>
            <input
              type="number"
              step="0.01"
              min="0"
              className="w-full bg-white/5 border border-white/10 rounded-lg p-2.5 text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
              value={targetValue}
              onChange={(e) => setTargetValue(e.target.value)}
              placeholder="e.g., 300"
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1 text-white">
              Target Unit
            </label>
            <select
              className="w-full bg-white/5 border border-white/10 rounded-lg p-2.5 text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all appearance-none"
              value={targetUnit}
              onChange={(e) => setTargetUnit(e.target.value)}
            >
              <option value="hours">hours</option>
              <option value="km">km</option>
              <option value="minutes">minutes</option>
              <option value="days">days</option>
              <option value="times">times</option>
              <option value="reps">reps</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium mb-1 text-white">
              Category (optional)
            </label>
            <select
              className="w-full bg-white/5 border border-white/10 rounded-lg p-2.5 text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all appearance-none"
              value={categoryId}
              onChange={(e) => setCategoryId(e.target.value)}
            >
              <option value="">None</option>
              {categories.map((cat) => (
                <option key={cat.id} value={cat.id}>
                  {cat.name}
                </option>
              ))}
            </select>
          </div>
          <div className="sm:col-span-2">
            <label className="block text-sm font-medium mb-1 text-white">
              Description
            </label>
            <textarea
              className="w-full bg-white/5 border border-white/10 rounded-lg p-2.5 text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
              value={taskDescription}
              onChange={(e) => setTaskDescription(e.target.value)}
            />
          </div>
        </div>
      </div>

      <div className="flex flex-col sm:flex-row gap-2 sm:gap-2 mt-2 items-center">
        <button type="submit" className="btn btn-primary" disabled={submitting}>
          Create
        </button>
        <button
          type="button"
          className="btn"
          onClick={() => history.back()}
          disabled={submitting}
        >
          Cancel
        </button>
      </div>
    </form>
  );
}
