const techs = [
  { name: "Python", desc: "Core backend language" },
  { name: "Django", desc: "Web framework" },
  { name: "TensorFlow", desc: "Deep learning engine" },
  { name: "OpenCV", desc: "Computer vision library" },
  { name: "Machine Learning", desc: "Activity classification" },
];

const TechStackSection = () => {
  return (
    <section className="py-24 section-light">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <p className="text-sm font-semibold tracking-widest uppercase text-primary mb-3 font-mono-accent">Technology Stack</p>
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-4">Built With Industry-Leading Tools</h2>
        </div>

        <div className="flex flex-wrap justify-center gap-4 max-w-3xl mx-auto">
          {techs.map((t, i) => (
            <div
              key={i}
              className="group px-6 py-4 rounded-lg border border-border bg-card hover:border-primary/40 hover:shadow-[var(--card-glow)] transition-all duration-200"
            >
              <p className="text-base font-semibold font-mono-accent text-primary mb-1">{t.name}</p>
              <p className="text-xs text-muted-foreground">{t.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TechStackSection;
