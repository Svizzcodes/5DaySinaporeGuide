import { useState, useEffect } from "react";
import { TimelineItem } from "@/data/itinerary";
import { MrtRoute } from "./MrtRoute";
import { cn } from "@/lib/utils";
import {
  Train, Bus, Footprints, Clock, MapPin, Plane, Utensils,
  Trees, ShoppingBag, Sparkles, Hotel, Camera, Star,
  CheckCircle2, ExternalLink, ChevronDown, ChevronUp
} from "lucide-react";

const ICONS = {
  mrt: Train,
  bus: Bus,
  walk: Footprints,
  time: Clock,
  location: MapPin,
  plane: Plane,
  food: Utensils,
  nature: Trees,
  shopping: ShoppingBag,
  show: Sparkles,
  hotel: Hotel,
  camera: Camera,
  star: Star,
} as const;

export function TimelineCard({ item }: { item: TimelineItem }) {
  const [done, setDone] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem(`done-${item.id}`);
    if (saved) setDone(JSON.parse(saved));
  }, [item.id]);

  const toggleDone = (e: React.MouseEvent) => {
    e.stopPropagation();
    const newState = !done;
    setDone(newState);
    localStorage.setItem(`done-${item.id}`, JSON.stringify(newState));
  };

  const Icon = ICONS[item.icon ?? "location"];
  const isShow = item.icon === "show";
  
  const locationName = item.mapsUrl && item.mapsUrl.includes('?q=') 
    ? decodeURIComponent(item.mapsUrl.split('?q=')[1].replace(/\+/g, ' '))
    : null;

  if (item.isReminder) {
    return (
      <div className="relative pl-10 md:pl-14 pb-6 animate-fade-in">
        <div className="absolute left-3 md:left-5 top-2 bottom-0 w-px bg-orange-200/50" />
        <div className="absolute left-0 top-1 w-7 h-7 md:w-10 md:h-10 rounded-full flex items-center justify-center bg-orange-500 text-white shadow-lg z-10">
          <Star className="w-3.5 h-3.5 md:w-5 md:h-5 fill-white" />
        </div>
        <div className="rounded-2xl border border-orange-200 bg-orange-50 p-4 md:p-5 shadow-sm">
          <div className="flex items-center gap-2 text-orange-700 font-bold text-sm uppercase tracking-wider">
            <Icon className="w-4 h-4" />
            {item.title}
          </div>
          {item.description && (
            <p className="mt-1 text-sm text-orange-900 font-medium">{item.description}</p>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className={cn(
      "relative pl-10 md:pl-14 pb-5 group animate-fade-in",
      done && "opacity-60"
    )}>
      {/* timeline rail */}
      <div className="absolute left-3 md:left-5 top-2 bottom-0 w-px bg-border group-last:bg-transparent" />
      
      {/* node */}
      <div
        onClick={toggleDone}
        className={cn(
          "absolute left-0 top-1 w-7 h-7 md:w-10 md:h-10 rounded-full flex items-center justify-center border shadow-sm transition-all cursor-pointer z-10 hover:scale-110",
          done 
            ? "bg-green-500 border-green-600 text-white" 
            : isShow 
              ? "bg-gradient-highlight border-highlight/50 text-white shadow-glow"
              : "bg-card border-border text-primary hover:border-primary"
        )}
      >
        {done ? <CheckCircle2 className="w-4 h-4 md:w-6 md:h-6" /> : <Icon className="w-3.5 h-3.5 md:w-5 md:h-5" />}
      </div>

      <div className={cn(
        "rounded-2xl border bg-card shadow-sm transition-all overflow-hidden",
        done 
          ? "border-green-100 bg-green-50/30" 
          : isShow 
            ? "border-highlight/30 bg-highlight/5 shadow-md"
            : "border-border hover:border-primary/30 hover:shadow-md"
      )}>
        {/* Images at top */}
        {item.images && item.images.length > 0 && (
          <div className={cn("grid gap-1 p-1", item.images.length === 1 ? "grid-cols-1" : "grid-cols-2")}>
            {item.images.map((img, i) => (
              <img 
                key={i} 
                src={img} 
                alt={item.title} 
                className="w-full h-16 md:h-40 object-cover rounded-xl"
              />
            ))}
          </div>
        )}

        <div className="p-3 md:p-5">
          <div className="flex items-start justify-between gap-3">
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-1">
                {item.time && (
                  <span className="flex items-center gap-1 text-xs font-bold text-muted-foreground uppercase tracking-tight">
                    <Clock className="w-3 h-3" /> {item.time}
                  </span>
                )}
                {item.isOptional && (
                  <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-muted text-muted-foreground">
                    Optional
                  </span>
                )}
              </div>
              <h4 className={cn(
                "font-display font-bold text-base md:text-lg tracking-tight",
                done ? "line-through text-muted-foreground" : isShow ? "text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-red-500" : ""
              )}>
                {item.title}
              </h4>
              {locationName && (
                <div className="flex items-start gap-1.5 mt-1.5 text-xs font-semibold text-muted-foreground">
                  <MapPin className="w-3.5 h-3.5 shrink-0 mt-0.5" />
                  <span>{locationName}</span>
                </div>
              )}
              {item.description && (
                <p className="mt-1.5 text-sm text-muted-foreground leading-relaxed whitespace-pre-line">
                  {item.description}
                </p>
              )}
              {item.mapsUrl && (
                <div className="mt-3">
                  <a
                    href={item.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-primary/10 text-primary hover:bg-primary hover:text-white transition-colors text-xs font-semibold w-fit"
                  >
                    <MapPin className="w-3.5 h-3.5" /> Get directions
                  </a>
                </div>
              )}
            </div>
          </div>

          {/* Transit section */}
          {item.isTransit && item.legs && item.legs.length > 0 && (
            <div className="mt-4 border-t pt-4">
              <MrtRoute legs={item.legs} />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

