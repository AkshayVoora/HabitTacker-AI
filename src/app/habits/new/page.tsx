import { Navbar } from "@/components/Navbar";
import { AddHabitForm } from "@/components/AddHabitForm";

export default function NewHabitPage() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="container mx-auto px-4 py-8">
        <AddHabitForm />
      </main>
    </div>
  );
}

