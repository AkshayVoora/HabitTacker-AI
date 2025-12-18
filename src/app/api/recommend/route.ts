import { NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import OpenAI from "openai";

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

export async function POST() {
  const session = await auth();

  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  // Get last 7 days of habit data
  const today = new Date();
  const sevenDaysAgo = new Date(today);
  sevenDaysAgo.setDate(today.getDate() - 7);

  const habits = await prisma.habit.findMany({
    where: { userId: session.user.id },
    include: {
      logs: {
        where: {
          date: {
            gte: sevenDaysAgo,
            lte: today,
          },
        },
      },
    },
  });

  if (habits.length === 0) {
    return NextResponse.json({
      advice: [
        "Start by adding some habits to track!",
        "Consistency is key - even small habits matter.",
        "Begin with 1-3 habits to avoid overwhelm.",
      ],
      schedule: "Add some habits first, then I can create a personalized schedule for you.",
    });
  }

  // Calculate completion rates
  const habitData = habits.map((habit) => {
    const totalDays = 7;
    const completedDays = habit.logs.filter((log) => log.completed).length;
    const completionRate = Math.round((completedDays / totalDays) * 100);
    return {
      title: habit.title,
      frequency: habit.frequency,
      completionRate,
      completedDays,
    };
  });

  const overallCompletionRate =
    habitData.reduce((sum, h) => sum + h.completionRate, 0) / habitData.length;

  const prompt = `You are a strict but encouraging productivity coach. Analyze these habits from the last 7 days:

${habitData.map((h) => `- ${h.title} (${h.frequency}): ${h.completionRate}% completion (${h.completedDays}/7 days)`).join("\n")}

Overall completion rate: ${Math.round(overallCompletionRate)}%

Provide your response as JSON with this exact structure:
{
  "advice": ["advice point 1", "advice point 2", "advice point 3"],
  "schedule": "A suggested schedule for tomorrow with specific times"
}

Be specific, actionable, and motivating. If completion rate is low, be firm but supportive. If high, celebrate and push for more.`;

  try {
    const completion = await openai.chat.completions.create({
      model: "gpt-3.5-turbo",
      messages: [
        {
          role: "system",
          content:
            "You are a productivity coach. Always respond with valid JSON only, no markdown or extra text.",
        },
        { role: "user", content: prompt },
      ],
      temperature: 0.7,
      max_tokens: 500,
    });

    const content = completion.choices[0]?.message?.content || "";
    const parsed = JSON.parse(content);

    return NextResponse.json(parsed);
  } catch (error) {
    console.error("OpenAI error:", error);
    return NextResponse.json(
      {
        advice: [
          "Keep tracking your habits consistently.",
          "Focus on building one habit at a time.",
          "Celebrate small wins along the way.",
        ],
        schedule:
          "Unable to generate AI schedule. Please check your OpenAI API key.",
      },
      { status: 200 }
    );
  }
}

