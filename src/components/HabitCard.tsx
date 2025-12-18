"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Flame, Calendar } from "lucide-react";

interface HabitLog {
  id: string;
  date: string;
  completed: boolean;
}

interface Habit {
  id: string;
  title: string;
  frequency: string;
  logs: HabitLog[];
}

interface HabitCardProps {
  habit: Habit;
  onToggle: (habitId: string, date: string, completed: boolean) => void;
}

export function HabitCard({ habit, onToggle }: HabitCardProps) {
  const today = new Date().toISOString().split("T")[0];
  const todayLog = habit.logs.find(
    (log) => log.date.split("T")[0] === today
  );
  const [isCompleted, setIsCompleted] = useState(todayLog?.completed || false);
  const [isLoading, setIsLoading] = useState(false);

  // Calculate streak
  const streak = calculateStreak(habit.logs);

  async function handleToggle() {
    setIsLoading(true);
    const newCompleted = !isCompleted;
    setIsCompleted(newCompleted);

    try {
      await onToggle(habit.id, today, newCompleted);
    } catch {
      setIsCompleted(!newCompleted); // Revert on error
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <Card className="group hover:shadow-lg transition-all duration-300 border-2 hover:border-emerald-500/50">
      <CardHeader className="pb-2">
        <div className="flex items-center justify-between">
          <CardTitle className="text-lg font-semibold">{habit.title}</CardTitle>
          <div className="flex items-center gap-1 text-orange-500">
            <Flame className="w-4 h-4" />
            <span className="text-sm font-medium">{streak}</span>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 text-muted-foreground">
            <Calendar className="w-4 h-4" />
            <span className="text-sm">{habit.frequency}</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-sm text-muted-foreground">Today</span>
            <Checkbox
              checked={isCompleted}
              onCheckedChange={handleToggle}
              disabled={isLoading}
              className="h-6 w-6 data-[state=checked]:bg-emerald-500 data-[state=checked]:border-emerald-500"
            />
          </div>
        </div>
        {/* Week view */}
        <div className="mt-4 flex gap-1">
          {getWeekDays().map((day) => {
            const log = habit.logs.find(
              (l) => l.date.split("T")[0] === day.date
            );
            const isToday = day.date === today;
            return (
              <div
                key={day.date}
                className={`flex-1 h-8 rounded-md flex items-center justify-center text-xs font-medium transition-colors ${
                  log?.completed
                    ? "bg-emerald-500 text-white"
                    : isToday
                    ? "bg-muted border-2 border-dashed border-emerald-500"
                    : "bg-muted"
                }`}
              >
                {day.label}
              </div>
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
}

function calculateStreak(logs: HabitLog[]): number {
  const sortedLogs = [...logs]
    .filter((log) => log.completed)
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

  if (sortedLogs.length === 0) return 0;

  let streak = 0;
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  for (let i = 0; i < 30; i++) {
    const checkDate = new Date(today);
    checkDate.setDate(today.getDate() - i);
    const dateStr = checkDate.toISOString().split("T")[0];

    const hasLog = sortedLogs.some((log) => log.date.split("T")[0] === dateStr);
    if (hasLog) {
      streak++;
    } else if (i > 0) {
      break;
    }
  }

  return streak;
}

function getWeekDays() {
  const days = ["S", "M", "T", "W", "T", "F", "S"];
  const today = new Date();
  const startOfWeek = new Date(today);
  startOfWeek.setDate(today.getDate() - today.getDay());

  return days.map((label, index) => {
    const date = new Date(startOfWeek);
    date.setDate(startOfWeek.getDate() + index);
    return {
      label,
      date: date.toISOString().split("T")[0],
    };
  });
}

