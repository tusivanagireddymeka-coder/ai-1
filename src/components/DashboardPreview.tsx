import { Radio } from "lucide-react";

const activities = [
  { time: "14:32:07", label: "Person walking", confidence: 96, status: "safe" },
  { time: "14:31:58", label: "Suspicious behavior", confidence: 87, status: "alert" },
  { time: "14:31:42", label: "Normal activity", confidence: 99, status: "safe" },
  { time: "14:31:30", label: "Running detected", confidence: 91, status: "safe" },
  { time: "14:31:15", label: "Fighting detected", confidence: 82, status: "alert" },
];

const chartData = [40, 25, 60, 80, 55, 70, 45, 90, 35, 65, 50, 75];

const DashboardPreview = () => {
  return (
    <section className="py-24">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <p className="text-sm font-semibold tracking-widest uppercase text-primary mb-3 font-mono-accent">
            <span className="inline-flex items-center gap-1.5">
              <span className="relative flex h-2 w-2">
                <span className="animate-pulse-ring absolute inline-flex h-full w-full rounded-full bg-alert opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-alert" />
              </span>
              Live Dashboard
            </span>
          </p>
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-4">Real-Time Detection Interface</h2>
        </div>

        <div className="grid lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {/* Camera Feed */}
          <div className="lg:col-span-2 rounded-lg border border-border bg-card p-4">
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-mono-accent text-muted-foreground">CAM-01 — Main Entrance</span>
              <div className="flex items-center gap-1.5 text-xs font-mono-accent text-alert">
                <Radio size={10} /> LIVE
              </div>
            </div>
            <div className="relative bg-muted rounded-md aspect-video overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent" />
              <div className="absolute left-0 right-0 h-px bg-primary/50 animate-scan" />
              <div className="absolute top-4 left-4 w-8 h-8 border-l-2 border-t-2 border-primary/50" />
              <div className="absolute top-4 right-4 w-8 h-8 border-r-2 border-t-2 border-primary/50" />
              <div className="absolute bottom-4 left-4 w-8 h-8 border-l-2 border-b-2 border-primary/50" />
              <div className="absolute bottom-4 right-4 w-8 h-8 border-r-2 border-b-2 border-primary/50" />
              {/* Detections */}
              <div className="absolute top-[25%] left-[20%] w-16 h-24 border border-success/60 rounded-sm">
                <span className="absolute -top-4 left-0 text-[9px] font-mono-accent text-success bg-success/20 px-1 rounded">Person 96%</span>
              </div>
              <div className="absolute top-[30%] right-[25%] w-14 h-20 border border-alert/60 rounded-sm">
                <span className="absolute -top-4 left-0 text-[9px] font-mono-accent text-alert bg-alert/20 px-1 rounded">Suspicious 87%</span>
              </div>
              <div className="absolute bottom-4 left-1/2 -translate-x-1/2 text-[10px] font-mono-accent text-muted-foreground">
                2026-03-16 14:32:07 | FPS: 30 | Resolution: 1920x1080
              </div>
            </div>
          </div>

          {/* Activity Feed */}
          <div className="rounded-lg border border-border bg-card p-4">
            <h3 className="text-sm font-semibold mb-4">Activity Feed</h3>
            <div className="space-y-2">
              {activities.map((a, i) => (
                <div key={i} className="flex items-start gap-2 px-3 py-2 rounded-md bg-muted/50 text-xs">
                  <span className={`mt-1 h-1.5 w-1.5 rounded-full shrink-0 ${a.status === "safe" ? "bg-success" : "bg-alert"}`} />
                  <div className="flex-1 min-w-0">
                    <p className="font-medium truncate">{a.label}</p>
                    <p className="text-muted-foreground font-mono-accent">{a.time} · {a.confidence}%</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Mini chart */}
            <div className="mt-6">
              <h4 className="text-xs font-semibold text-muted-foreground mb-3">Activity (Last 12h)</h4>
              <div className="flex items-end gap-1 h-16">
                {chartData.map((v, i) => (
                  <div
                    key={i}
                    className="flex-1 rounded-sm bg-primary/30 hover:bg-primary/60 transition-colors duration-200"
                    style={{ height: `${v}%` }}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default DashboardPreview;
