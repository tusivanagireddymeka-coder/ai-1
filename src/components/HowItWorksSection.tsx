import { Video, Cpu, Search, BarChart3 } from "lucide-react";

const steps = [
  { icon: Video, title: "Capture", desc: "Capture video from webcam or upload a recorded video file." },
  { icon: Cpu, title: "Process", desc: "AI model processes video frames using deep learning algorithms." },
  { icon: Search, title: "Detect", desc: "Detect activities like walking, running, fighting, and suspicious behavior." },
  { icon: BarChart3, title: "Results", desc: "Show detection results instantly on the dashboard with confidence scores." },
];

const HowItWorksSection = () => {
  return (
    <section className="py-24">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <p className="text-sm font-semibold tracking-widest uppercase text-primary mb-3 font-mono-accent">How It Works</p>
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-4">Four Steps to Intelligent Detection</h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((s, i) => (
            <div key={i} className="relative text-center">
              {/* Connector line */}
              {i < steps.length - 1 && (
                <div className="hidden lg:block absolute top-8 left-[60%] w-[80%] h-px bg-border" />
              )}
              <div className="relative z-10 mx-auto h-16 w-16 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center mb-5">
                <s.icon className="h-7 w-7 text-primary" />
                <span className="absolute -top-2 -right-2 h-6 w-6 rounded-full bg-primary text-primary-foreground text-xs font-bold flex items-center justify-center">
                  {i + 1}
                </span>
              </div>
              <h3 className="text-base font-semibold mb-2">{s.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorksSection;
