import { Button } from "@/components/ui/button";
import { Play, LayoutDashboard } from "lucide-react";

const CTASection = () => {
  return (
    <section className="py-24 relative overflow-hidden">
      <div className="absolute inset-0 opacity-[0.03]" style={{
        backgroundImage: "linear-gradient(hsl(var(--primary)) 1px, transparent 1px), linear-gradient(90deg, hsl(var(--primary)) 1px, transparent 1px)",
        backgroundSize: "40px 40px"
      }} />
      <div className="container mx-auto px-4 text-center relative z-10">
        <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-4">
          Start Monitoring with <span className="text-gradient">AI-Powered</span> Surveillance
        </h2>
        <p className="text-muted-foreground max-w-lg mx-auto mb-8">
          Deploy intelligent real-time detection for your environment. Fast, accurate, and secure.
        </p>
        <div className="flex flex-wrap justify-center gap-3">
          <Button variant="cta" size="lg" className="gap-2">
            <Play size={18} />
            Start Detection
          </Button>
          <Button variant="ctaOutline" size="lg" className="gap-2">
            <LayoutDashboard size={18} />
            View Dashboard
          </Button>
        </div>
      </div>
    </section>
  );
};

export default CTASection;
