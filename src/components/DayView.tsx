import { useState, useEffect } from "react";
import { Day } from "@/data/itinerary";
import { TimelineCard } from "./TimelineCard";
import { Camera, MapPin, Map as MapIcon, CheckCircle2 } from "lucide-react";
import { Progress } from "./ui/progress";
import { cn } from "@/lib/utils";

export function DayView({ day }: { day: Day }) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const calculateProgress = () => {
      const items = day.items;
      const doneCount = items.filter(item => {
        const saved = localStorage.getItem(`done-${item.id}`);
        return saved ? JSON.parse(saved) : false;
      }).length;
      setProgress((doneCount / items.length) * 100);
    };

    calculateProgress();
    // Listen for storage changes to update progress
    window.addEventListener('storage', calculateProgress);
    // Custom event for same-window updates
    window.addEventListener('itemDoneUpdate', calculateProgress);
    
    return () => {
      window.removeEventListener('storage', calculateProgress);
      window.removeEventListener('itemDoneUpdate', calculateProgress);
    };
  }, [day]);

  return (
    <div className="animate-fade-in pb-20">
      {/* Progress Bar */}
      <div className="sticky top-[72px] z-30 bg-background/80 backdrop-blur-md py-2 -mx-4 px-4 border-b border-border mb-6">
        <div className="flex items-center justify-between mb-1.5">
          <span className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">Day Progress</span>
          <span className="text-[10px] font-bold text-primary">{Math.round(progress)}% Complete</span>
        </div>
        <Progress value={progress} className="h-1.5" />
      </div>

      {/* Hero */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-slate-900 to-slate-800 text-white p-6 md:p-10 shadow-xl mb-8">
        <div className="absolute inset-0 opacity-30"
             style={{ background: "radial-gradient(circle at 80% 0%, rgba(255,255,255,0.2), transparent 50%)" }} />
        <div className="relative">
          <div className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.2em] bg-white/10 backdrop-blur px-3 py-1 rounded-full border border-white/10">
            {day.title}
          </div>
          <h1 className="mt-3 font-display font-black text-3xl md:text-5xl tracking-tight leading-none uppercase">
            {day.theme}
          </h1>
        </div>
      </div>

      {/* Hero Images */}
      <div className="grid grid-cols-2 gap-3 mb-8">
        {day.images.map((img, idx) => (
          <div key={idx} className="aspect-[16/10] rounded-2xl overflow-hidden shadow-md">
            <img src={img} alt={day.title} className="w-full h-full object-cover" />
          </div>
        ))}
      </div>

      {/* Timeline */}
      <div className="space-y-2">
        {day.items.map((item) => (
          <TimelineCard key={item.id} item={item} />
        ))}
      </div>

      {/* Floating Map Button */}
      <a
        href={`https://www.google.com/maps/search/${encodeURIComponent(day.theme + " Singapore")}`}
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-24 right-6 w-14 h-14 rounded-full bg-primary text-white shadow-2xl flex items-center justify-center z-50 hover:scale-110 active:scale-95 transition-all animate-bounce-subtle"
      >
        <MapIcon className="w-6 h-6" />
      </a>
    </div>
  );
}

