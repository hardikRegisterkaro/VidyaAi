import { BarChart3, Search, Zap } from "lucide-react";

const steps = [
  {
    Icon: Search,
    number: "01",
    title: "Discover",
    description:
      "Browse our curated catalog of enterprise AI solutions across agents, models, and platforms.",
  },
  {
    Icon: BarChart3,
    number: "02",
    title: "Compare",
    description:
      "Side-by-side benchmarks, specs, and certifications to find the perfect fit.",
  },
  {
    Icon: Zap,
    number: "03",
    title: "Deploy",
    description:
      "Request demos, training, and installation support — go from evaluation to production.",
  },
];

export function HowItWorks() {
  return (
    <section className="bg-muted/40 border-y">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center mb-14">
          <p className="text-sm font-semibold text-accent uppercase tracking-widest mb-2">
            Process
          </p>
          <h2 className="text-2xl sm:text-3xl font-bold text-foreground mb-3">
            How It Works
          </h2>
          <p className="text-muted-foreground max-w-lg mx-auto">
            From discovery to deployment in three simple steps.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {steps.map((step, index) => (
            <div key={step.number} className="relative text-center group">
              {/* Dashed connector, omitted after the final step. */}
              {index < steps.length - 1 && (
                <div
                  className="hidden md:block absolute top-12 left-[60%] w-[80%] border-t-2 border-dashed border-border"
                  aria-hidden
                />
              )}
              <div className="relative mx-auto w-24 h-24 rounded-2xl bg-card border-2 border-border flex items-center justify-center mb-6 group-hover:border-accent/50 group-hover:shadow-lg transition-all">
                <step.Icon className="w-10 h-10 text-primary" />
                <span className="absolute -top-3 -right-3 w-8 h-8 rounded-full bg-accent text-accent-foreground text-xs font-bold flex items-center justify-center shadow-md">
                  {step.number}
                </span>
              </div>
              <h3 className="text-lg font-bold text-foreground mb-2">
                {step.title}
              </h3>
              <p className="text-muted-foreground text-sm leading-relaxed max-w-xs mx-auto">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
