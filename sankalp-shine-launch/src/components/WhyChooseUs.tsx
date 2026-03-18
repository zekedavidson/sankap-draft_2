import { Zap, Eye, ShieldCheck, Headphones } from "lucide-react";

const features = [
  {
    icon: Zap,
    title: "Dedicated Claims Assistance",
    desc: "We stand by you during claims, coordinating directly with insurers so you don't have to.",
    color: "blue" as const,
  },
  {
    icon: Eye,
    title: "100% Free Unbiased Advice",
    desc: "We compare plans objectively across insurers to find you the best rate with no hidden markup.",
    color: "yellow" as const,
  },
  {
    icon: ShieldCheck,
    title: "35+ Insurance Partners",
    desc: "Access the widest selection of policies from India's most trusted insurance companies.",
    color: "blue" as const,
  },
  {
    icon: Headphones,
    title: "Expert Guidance",
    desc: "Our advisors help you decode complex policies and pick what actually works for your needs.",
    color: "yellow" as const,
  },
];

const colorMap = {
  blue: "icon-wrapper-blue",
  yellow: "icon-wrapper-yellow",
};

const WhyChooseUs = () => (
  <section id="why-us" className="section-padding gradient-section">
    <div className="container">
      <div className="text-center">
        <span className="badge-accent">Why Sankalp?</span>
        <h2 className="section-title mt-4">Your Expert Insurance Advocate</h2>
        <p className="section-subtitle">
          We work for you, not the insurance companies. Get the best rates and unbiased advice.
        </p>
      </div>

      <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {features.map(({ icon: Icon, title, desc, color }, i) => (
          <div
            key={title}
            className={`card-elevated animate-fade-in-up animation-delay-${(i + 1) * 100}`}
          >
            <div className={colorMap[color]}>
              <Icon className="h-6 w-6" />
            </div>
            <h3 className="mt-5 font-display text-base font-bold text-foreground">{title}</h3>
            <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{desc}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default WhyChooseUs;
