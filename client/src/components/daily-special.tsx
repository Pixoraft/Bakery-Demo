import { Star } from "lucide-react";

export default function DailySpecial() {
  return (
    <section className="bg-[hsl(var(--accent))] text-white py-4 relative overflow-hidden">
      <div className="container mx-auto px-4">
        <div className="text-center animate-float">
          <p className="font-semibold text-lg" data-testid="daily-special-text">
            <Star className="inline w-5 h-5 mr-2" />
            Today's Special: Fresh Bun Maska & Filter Coffee Combo - ₹150 only!
            <Star className="inline w-5 h-5 ml-2" />
          </p>
        </div>
      </div>
    </section>
  );
}
