import { Navbar } from "@/components/Navbar";
import { AICoach } from "@/components/AICoach";

export default function AICoachPage() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="container mx-auto px-4 py-8 max-w-2xl">
        <h1 className="text-3xl font-bold mb-2">AI Coach</h1>
        <p className="text-muted-foreground mb-8">
          Get personalized insights and recommendations based on your habit data.
        </p>
        <AICoach />
      </main>
    </div>
  );
}

