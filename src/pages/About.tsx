import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Shield, Target, Users, Globe } from "lucide-react";

const values = [
  { icon: Shield, title: "Security First", desc: "We prioritize the safety and privacy of all monitored environments." },
  { icon: Target, title: "Precision AI", desc: "Our models are trained on diverse datasets for maximum detection accuracy." },
  { icon: Users, title: "Human-Centered", desc: "Technology that serves people, enhancing safety without compromising privacy." },
  { icon: Globe, title: "Scalable Solution", desc: "Designed to deploy from a single camera to enterprise-wide installations." },
];

const team = [
  { name: "AI Research Lead", role: "Deep Learning & Computer Vision" },
  { name: "Backend Engineer", role: "Django & System Architecture" },
  { name: "Frontend Developer", role: "Dashboard & UI/UX" },
  { name: "Data Scientist", role: "Model Training & Evaluation" },
];

const About = () => {
  return (
    <div className="min-h-screen">
      <Navbar />
      <main className="pt-24 pb-16">
        {/* Mission */}
        <section className="container mx-auto px-4 mb-20">
          <div className="max-w-3xl mx-auto text-center">
            <p className="text-sm font-semibold tracking-widest uppercase text-primary mb-3 font-mono-accent">Our Mission</p>
            <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight mb-6">
              Making Environments <span className="text-gradient">Safer with AI</span>
            </h1>
            <p className="text-muted-foreground text-lg leading-relaxed">
              The AI Surveillance System is an academic project that demonstrates how artificial intelligence
              can be leveraged for real-time human activity recognition and anomaly detection, creating
              safer environments through intelligent monitoring.
            </p>
          </div>
        </section>

        {/* Values */}
        <section className="section-light py-20">
          <div className="container mx-auto px-4">
            <h2 className="text-2xl md:text-3xl font-bold text-center mb-12">Core Values</h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-5xl mx-auto">
              {values.map((v, i) => (
                <div key={i} className="p-6 rounded-lg border border-border bg-card hover:shadow-[var(--card-glow)] hover:-translate-y-1 transition-all duration-200">
                  <div className="h-10 w-10 rounded-md bg-primary/10 flex items-center justify-center mb-4">
                    <v.icon className="h-5 w-5 text-primary" />
                  </div>
                  <h3 className="text-base font-semibold mb-2">{v.title}</h3>
                  <p className="text-sm text-muted-foreground">{v.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Team */}
        <section className="py-20">
          <div className="container mx-auto px-4">
            <h2 className="text-2xl md:text-3xl font-bold text-center mb-12">Development Team</h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-4xl mx-auto">
              {team.map((t, i) => (
                <div key={i} className="text-center p-6 rounded-lg border border-border bg-card">
                  <div className="h-16 w-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4 text-primary font-bold text-lg">
                    {t.name.charAt(0)}
                  </div>
                  <h3 className="text-sm font-semibold">{t.name}</h3>
                  <p className="text-xs text-muted-foreground mt-1">{t.role}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default About;
