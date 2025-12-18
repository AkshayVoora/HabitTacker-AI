"use client";

import { useEffect, useState } from "react";
import { Navbar } from "@/components/Navbar";
import { HabitCard } from "@/components/HabitCard";
import { Button } from "@/components/ui/button";
import { Plus, Loader2, Target } from "lucide-react";
import Link from "next/link";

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

export default function DashboardPage() {
  const [habits, setHabits] = useState<Habit[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    fetchHabits();
  }, []);

  async function fetchHabits() {
    try {
      const response = await fetch("/api/habits");
      if (response.ok) {
        const data = await response.json();
        setHabits(data);
      }
    } catch (error) {
      console.error("Failed to fetch habits:", error);
    } finally {
      setIsLoading(false);
    }
  }

  async function handleToggle(habitId: string, date: string, completed: boolean) {
    const response = await fetch("/api/logs", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ habitId, date, completed }),
    });

    if (response.ok) {
      // Refresh habits to get updated logs
      fetchHabits();
    }
  }

  // Calculate stats
  const totalHabits = habits.length;
  const today = new Date().toISOString().split("T")[0];
  const completedToday = habits.filter((h) =>
    h.logs.some((l) => l.date.split("T")[0] === today && l.completed)
  ).length;

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="container mx-auto px-4 py-8">
        {/* Stats Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">Dashboard</h1>
          <p className="text-muted-foreground">
            {completedToday} of {totalHabits} habits completed today
          </p>
        </div>

        {/* Progress Bar */}
        {totalHabits > 0 && (
          <div className="mb-8 p-4 rounded-xl bg-muted/50">
            <div className="flex justify-between text-sm mb-2">
              <span>Today&apos;s Progress</span>
              <span className="font-medium">
                {Math.round((completedToday / totalHabits) * 100)}%
              </span>
            </div>
            <div className="h-3 bg-muted rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-emerald-500 to-teal-500 transition-all duration-500"
                style={{ width: `${(completedToday / totalHabits) * 100}%` }}
              />
            </div>
          </div>
        )}

        {isLoading ? (
          <div className="flex items-center justify-center py-20">
            <Loader2 className="w-8 h-8 animate-spin text-muted-foreground" />
          </div>
        ) : habits.length === 0 ? (
          <div className="text-center py-20">
            <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center mx-auto mb-4">
              <Target className="w-8 h-8 text-muted-foreground" />
            </div>
            <h2 className="text-xl font-semibold mb-2">No habits yet</h2>
            <p className="text-muted-foreground mb-6">
              Start building better habits by creating your first one.
            </p>
            <Link href="/habits/new">
              <Button className="bg-emerald-500 hover:bg-emerald-600">
                <Plus className="w-4 h-4 mr-2" />
                Create Your First Habit
              </Button>
            </Link>
          </div>
        ) : (
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {habits.map((habit) => (
              <HabitCard key={habit.id} habit={habit} onToggle={handleToggle} />
            ))}
            <Link href="/habits/new" className="block">
              <div className="h-full min-h-[180px] rounded-xl border-2 border-dashed border-muted-foreground/25 hover:border-emerald-500/50 transition-colors flex items-center justify-center cursor-pointer group">
                <div className="text-center">
                  <div className="w-12 h-12 rounded-full bg-muted group-hover:bg-emerald-500/10 flex items-center justify-center mx-auto mb-2 transition-colors">
                    <Plus className="w-6 h-6 text-muted-foreground group-hover:text-emerald-500 transition-colors" />
                  </div>
                  <span className="text-sm text-muted-foreground group-hover:text-foreground transition-colors">
                    Add New Habit
                  </span>
                </div>
              </div>
            </Link>
          </div>
        )}
      </main>
    </div>
  );
}

