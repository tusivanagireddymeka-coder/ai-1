import { Button } from "@/components/ui/button";
import { Play, Upload, Radio } from "lucide-react";

const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden" style={{ background: "var(--hero-gradient)" }}>
      {/* Grid pattern overlay */}
      <div className="absolute inset-0 opacity-[0.03]" style={{
        backgroundImage: "linear-gradient(hsl(var(--primary)) 1px, transparent 1px), linear-gradient(90deg, hsl(var(--primary)) 1px, transparent 1px)",
        backgroundSize: "60px 60px"
      }} />

      <div className="container mx-auto px-4 pt-24 pb-16 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left */}
          <div className="space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-md bg-primary/10 border border-primary/20 text-primary text-xs font-medium font-mono-accent">
              <span className="relative flex h-2 w-2">
                <span className="animate-pulse-ring absolute inline-flex h-full w-full rounded-full bg-success opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-success" />
              </span>
              SYSTEM ACTIVE
            </div>

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold leading-tight tracking-tight">
              AI Surveillance<br />
              <span className="text-gradient">System</span>
            </h1>

            <p className="text-lg text-muted-foreground max-w-lg leading-relaxed">
              Real-Time Intelligent Activity Detection using Artificial Intelligence. Monitor environments with AI-powered video analysis to automatically detect unsafe or suspicious human activities.
            </p>

            <div className="flex flex-wrap gap-3 pt-2">
              <Button variant="hero" size="lg" className="gap-2">
                <Play size={18} />
                Start Live Detection
              </Button>
              <Button variant="heroOutline" size="lg" className="gap-2">
                <Upload size={18} />
                Upload Video
              </Button>
            </div>
          </div>

          {/* Right - Dashboard Preview */}
          <div className="relative animate-float">
            <div className="rounded-lg border border-border bg-card/80 p-4 shadow-2xl">
              {/* Fake camera feed */}
              <div className="relative bg-muted rounded-md overflow-hidden aspect-video">
                <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent" />
                {/* Scan line */}
                <div className="absolute left-0 right-0 h-px bg-primary/60 animate-scan" />
                {/* Corner brackets */}
                <div className="absolute top-3 left-3 w-6 h-6 border-l-2 border-t-2 border-primary/60" />
                <div className="absolute top-3 right-3 w-6 h-6 border-r-2 border-t-2 border-primary/60" />
                <div className="absolute bottom-3 left-3 w-6 h-6 border-l-2 border-b-2 border-primary/60" />
                <div className="absolute bottom-3 right-3 w-6 h-6 border-r-2 border-b-2 border-primary/60" />
                {/* Live badge */}
                <div className="absolute top-3 left-1/2 -translate-x-1/2 flex items-center gap-1.5 px-2 py-0.5 rounded bg-alert/90 text-xs font-semibold font-mono-accent">
                  <Radio size={10} /> LIVE
                </div>
                {/* Detection box */}
                <div className="absolute bottom-12 left-1/4 w-20 h-28 border border-success/70 rounded-sm">
                  <span className="absolute -top-5 left-0 text-[10px] font-mono-accent text-success bg-success/20 px-1 rounded">Person 94%</span>
                </div>
                {/* Timestamp */}
                <div className="absolute bottom-3 right-3 text-[10px] font-mono-accent text-muted-foreground">
                  CAM-01 | 2026-03-16 14:32:07
                </div>
              </div>

              {/* Activity feed preview */}
              <div className="mt-3 space-y-2">
                {[
                  { status: "safe", text: "Walking detected", time: "14:32:05", confidence: "96%" },
                  { status: "alert", text: "Suspicious activity", time: "14:31:58", confidence: "87%" },
                  { status: "safe", text: "Normal activity", time: "14:31:42", confidence: "99%" },
                ].map((item, i) => (
                  <div key={i} className="flex items-center justify-between px-3 py-2 rounded-md bg-muted/60 text-xs">
                    <div className="flex items-center gap-2">
                      <span className={`h-1.5 w-1.5 rounded-full ${item.status === "safe" ? "bg-success" : "bg-alert"}`} />
                      <span className="text-foreground">{item.text}</span>
                    </div>
                    <div className="flex items-center gap-3 text-muted-foreground font-mono-accent">
                      <span>{item.confidence}</span>
                      <span>{item.time}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
