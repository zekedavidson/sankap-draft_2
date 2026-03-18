import { Check } from "lucide-react";
import { Button } from "@/components/ui/button";

const plans = [
  {
    name: "HDFC Ergo Optima",
    price: "₹899",
    period: "/month",
    desc: "Comprehensive family health cover",
    popular: false,
    features: [
      "Up to ₹10 Lakh sum insured",
      "10,000+ network hospitals",
      "No room rent capping",
      "Unlimited restore benefit",
      "Day care procedures covered",
    ],
  },
  {
    name: "Care Supreme",
    price: "₹699",
    period: "/month",
    desc: "Best value health insurance",
    popular: true,
    features: [
      "Up to ₹15 Lakh sum insured",
      "Cumulative bonus up to 500%",
      "Unlimited automatic recharge",
      "Annual health check-up",
      "Unlimited e-consultations",
      "60-day pre & 90-day post hospital",
    ],
  },
  {
    name: "ICICI Lombard Complete",
    price: "₹1,299",
    period: "/month",
    desc: "Premium benefits for comprehensive needs",
    popular: false,
    features: [
      "Up to ₹25 Lakh sum insured",
      "Global cover up to sum insured",
      "Maternity & newborn cover",
      "Outpatient (OPD) expenses",
      "Wellness & fitness programs",
      "No claim bonus protection",
    ],
  },
];

const Pricing = () => (
  <section id="pricing" className="section-padding">
    <div className="container">
      <div className="text-center">
        <span className="badge-accent">Featured Plans</span>
        <h2 className="section-title mt-4">Top Plans From Our Partners</h2>
        <p className="section-subtitle">
          Compare popular indicative quotes from leading insurers. Actual prices depend on your details.
        </p>
      </div>

      <div className="mt-14 grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
        {plans.map(({ name, price, period, desc, popular, features }) => (
          <div
            key={name}
            className={`rounded-2xl border p-7 md:p-8 transition-all duration-300 hover:-translate-y-1 relative ${
              popular
                ? "border-primary/30 bg-card shadow-xl ring-2 ring-primary/10 scale-[1.02]"
                : "border-border bg-card shadow-sm hover:shadow-lg"
            }`}
          >
            {popular && (
              <div className="absolute -top-3.5 left-1/2 -translate-x-1/2">
                <span className="inline-flex items-center gap-1 rounded-full bg-accent px-4 py-1.5 text-xs font-bold text-accent-foreground shadow-md">
                  ⭐ Most Popular
                </span>
              </div>
            )}

            <h3 className="font-display text-lg font-bold text-foreground">{name}</h3>
            <p className="mt-1 text-sm text-muted-foreground">{desc}</p>

            <div className="mt-5 flex items-baseline gap-1">
              <span className="font-display text-4xl font-extrabold text-foreground">{price}</span>
              <span className="text-sm text-muted-foreground">{period}</span>
            </div>

            <ul className="mt-6 space-y-3">
              {features.map((f) => (
                <li key={f} className="flex items-start gap-2.5 text-sm text-muted-foreground">
                  <Check className="h-4 w-4 text-primary mt-0.5 shrink-0" />
                  {f}
                </li>
              ))}
            </ul>

            <Button
              variant={popular ? "glow" : "outline-primary"}
              className="w-full mt-7"
              size="lg"
            >
              Check Exact Price
            </Button>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default Pricing;
