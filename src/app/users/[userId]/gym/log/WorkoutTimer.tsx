"use client";

import { useState, useEffect, useCallback } from "react";
import { Button } from "@/components/ui/Button";

export function WorkoutTimer() {
  const [time, setTime] = useState(60);
  const [isActive, setIsActive] = useState(false);

  useEffect(() => {
    let interval: NodeJS.Timeout | null = null;
    if (isActive && time > 0) {
      interval = setInterval(() => {
        setTime((t) => t - 1);
      }, 1000);
    } else if (time === 0) {
      setIsActive(false);
    }
    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isActive, time]);

  const toggleTimer = useCallback(() => {
    if (time === 0) {
      setTime(60);
    }
    setIsActive(!isActive);
  }, [isActive, time]);

  const resetTimer = useCallback(() => {
    setIsActive(false);
    setTime(60);
  }, []);

  return (
    <div className="sticky top-0 z-40 bg-black/80 backdrop-blur-md border-b border-white/10 p-3 mb-6 -mx-4 sm:-mx-6 px-4 sm:px-6 flex items-center justify-between glass-card rounded-none border-x-0 border-t-0">
      <div className="flex items-center gap-4">
        <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-purple-400 font-mono w-16">
          00:{time.toString().padStart(2, "0")}
        </span>
        <div className="h-6 w-px bg-white/10"></div>
        <span className="text-sm text-gray-400 hidden sm:inline">
          Rest Timer
        </span>
      </div>

      <div className="flex gap-2">
        <Button
          size="sm"
          variant="secondary"
          onClick={resetTimer}
          className="h-8 px-3"
        >
          Reset
        </Button>
        <Button
          size="sm"
          variant={isActive ? "secondary" : "primary"}
          onClick={toggleTimer}
          className={`h-8 px-4 ${isActive ? "bg-yellow-500/20 text-yellow-300 hover:bg-yellow-500/30" : ""}`}
        >
          {isActive ? "Pause" : time === 0 ? "Restart" : "Start"}
        </Button>
      </div>
    </div>
  );
}
