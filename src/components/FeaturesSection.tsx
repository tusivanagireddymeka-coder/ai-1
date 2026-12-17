import { Camera, Brain, Upload, Bell, History, Lock } from "lucide-react";

const features = [
  { icon: Camera, title: "Real-Time Webcam Monitoring", desc: "Stream live video from connected cameras with continuous AI-powered frame analysis." },
  { icon: Brain, title: "AI Activity Detection", desc: "Advanced deep learning models classify human activities in real-time with high accuracy." },
  { icon: Upload, title: "Video Upload Analysis", desc: "Upload pre-recorded footage for batch processing and comprehensive activity reports." },
  { icon: Bell, title: "Automatic Unsafe Activity Alerts", desc: "Instant notifications when suspicious or dangerous behaviors are detected." },
  { icon: History, title: "Detection History Tracking", desc: "Complete timeline of all detected events with timestamps and confidence scores." },
  { icon: Lock, title: "Secure Login System", desc: "Role-based authentication ensures only authorized personnel access the system." },
];

const FeaturesSection = () => {
  return (
    <section className="py-24 section-light">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <p className="text-sm font-semibold tracking-widest uppercase text-primary mb-3 font-mono-accent">Features</p>
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-4">Intelligent Monitoring Capabilities</h2>
          <p className="text-muted-foreground">Everything you need to deploy a state-of-the-art AI surveillance system.</p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((f, i) => (
            <div
              key={i}
              className="group p-6 rounded-lg border border-border bg-card hover:shadow-[var(--card-glow)] hover:-translate-y-1 transition-all duration-200 cursor-default"
            >
              <div className="h-10 w-10 rounded-md bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors duration-200">
                <f.icon className="h-5 w-5 text-primary" />
              </div>
              <h3 className="text-base font-semibold mb-2">{f.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;
