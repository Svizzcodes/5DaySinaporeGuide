import { useState } from "react";
import { DAYS } from "@/data/itinerary";
import { DayView } from "@/components/DayView";
import { ThemeToggle } from "@/components/ThemeToggle";
import { Plane, Calendar, MapPin } from "lucide-react";
import { cn } from "@/lib/utils";

const Index = () => {
  const [active, setActive] = useState(1);
  const day = DAYS.find(d => d.id === active)!;

  return (
    <div className="min-h-screen bg-background">
      {/* Top Header */}
      <header className="sticky top-0 z-40 backdrop-blur-xl bg-background/80 border-b border-border">
        <div className="container py-3 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-primary text-white flex items-center justify-center shadow-lg">
              <Plane className="w-5 h-5" />
            </div>
            <div className="leading-tight">
              <h1 className="font-display font-black tracking-tight text-base">SINGAPORE</h1>
              <p className="text-[10px] text-muted-foreground uppercase font-bold tracking-widest">5 Day Navigator</p>
            </div>
          </div>
          <ThemeToggle />
        </div>
      </header>

      {/* Main Content */}
      <main className="container py-4">
        <DayView day={day} />
      </main>

      {/* Sticky Bottom Nav */}
      <nav className="fixed bottom-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-lg border-t border-border px-4 py-3 safe-bottom">
        <div className="max-w-md mx-auto flex items-center justify-between bg-muted/50 p-1 rounded-2xl border border-border">
          {DAYS.map(d => (
            <button
              key={d.id}
              onClick={() => {
                setActive(d.id);
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className={cn(
                "flex flex-col items-center justify-center flex-1 py-2 rounded-xl transition-all",
                active === d.id
                  ? "bg-primary text-white shadow-lg scale-105"
                  : "text-muted-foreground hover:text-foreground"
              )}
            >
              <span className="text-[10px] font-bold uppercase mb-0.5">Day</span>
              <span className="text-sm font-black">{d.id}</span>
            </button>
          ))}
        </div>
      </nav>

      <footer className="container pt-10 pb-32 text-center text-[10px] text-muted-foreground uppercase font-bold tracking-[0.2em]">
        End of Itinerary · Happy Travels
      </footer>
    </div>
  );
};

export default Index;

