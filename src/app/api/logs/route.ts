import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export async function PATCH(request: NextRequest) {
  const session = await auth();

  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = await request.json();
  const { habitId, date, completed } = body;

  if (!habitId || date === undefined || completed === undefined) {
    return NextResponse.json(
      { error: "habitId, date, and completed are required" },
      { status: 400 }
    );
  }

  // Verify the habit belongs to the user
  const habit = await prisma.habit.findFirst({
    where: { id: habitId, userId: session.user.id },
  });

  if (!habit) {
    return NextResponse.json({ error: "Habit not found" }, { status: 404 });
  }

  const logDate = new Date(date);
  logDate.setHours(0, 0, 0, 0);

  // Upsert the log
  const log = await prisma.habitLog.upsert({
    where: {
      habitId_date: {
        habitId,
        date: logDate,
      },
    },
    update: { completed },
    create: {
      habitId,
      date: logDate,
      completed,
    },
  });

  return NextResponse.json(log);
}

