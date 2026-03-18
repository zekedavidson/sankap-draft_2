import { Check, X, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const plansData = [
  {
    feature: "Insurer",
    planA: "LIC of India",
    planB: "HDFC Life",
    planC: "SBI Life"
  },
  {
    feature: "Plan Name",
    planA: "Jeevan Anand",
    planB: "Click 2 Protect Super",
    planC: "Smart Wealth Builder"
  },
  {
    feature: "Plan Type",
    planA: "Endowment",
    planB: "Term Life",
    planC: "ULIP"
  },
  {
    feature: "Min Sum Assured",
    planA: "₹1,00,000",
    planB: "₹50,00,000",
    planC: "₹10,00,000"
  },
  {
    feature: "Policy Term",
    planA: "15–35 years",
    planB: "10–40 years",
    planC: "10–30 years"
  },
  {
    feature: "Indicative Premium",
    planA: "₹1,200/mo",
    planB: "₹650/mo",
    planC: "₹2,500/mo"
  },
  {
    feature: "Claim Settlement Ratio*",
    planA: "98.35%",
    planB: "99.10%",
    planC: "97.60%"
  },
  {
    feature: "Death Benefit",
    planA: true,
    planB: true,
    planC: true
  },
  {
    feature: "Survival / Maturity Benefit",
    planA: true,
    planB: false,
    planBNote: " (without ROP)",
    planC: true
  },
  {
    feature: "Investment / Market-Linked",
    planA: false,
    planB: false,
    planC: true
  },
  {
    feature: "Loan Against Policy",
    planA: true,
    planB: false,
    planC: "After 3 years"
  }
];

const renderCell = (value: string | boolean | undefined, note?: string) => {
  if (value === undefined) return null;
  if (typeof value === "string") {
    return <span className="text-[13px] text-foreground font-medium max-w-[200px] inline-block">{value}</span>;
  }
  
  if (value === true) {
    return (
      <div className="flex items-center justify-center gap-1">
        <div className="bg-primary/20 rounded-[3px] p-0.5 w-4 h-4 flex items-center justify-center">
          <Check className="h-3 w-3 text-primary stroke-[4]" />
        </div>
        {note && <span className="text-[13px] text-muted-foreground">{note}</span>}
      </div>
    );
  } else if (value === false) {
    return (
      <div className="flex items-center justify-center gap-1">
        <X className="h-5 w-5 text-destructive stroke-[3]" />
        {note && <span className="text-[13px] text-muted-foreground">{note}</span>}
      </div>
    );
  }
};

const ComparePlans = () => (
  <div className="min-h-screen flex flex-col bg-white">
    <Navbar />
    <main className="flex-1 container max-w-7xl mx-auto px-4 py-8">
      <Link to="/" className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-primary transition-colors mb-6">
        <ArrowLeft className="h-4 w-4" /> Back to Home
      </Link>

      <div className="mb-4">
        <h1 className="text-xl font-bold text-foreground font-display">
          Life Insurance — Plan Comparison
        </h1>
        <p className="text-xs text-muted-foreground mt-1.5 font-medium tracking-wide">
          3 representative plans shown. Not ranked by any preference.
        </p>
      </div>

      <div className="overflow-x-auto border-t border-border mt-4">
        <table className="w-full min-w-[800px] border-collapse relative">
          <thead>
            <tr className="bg-muted text-foreground">
              <th className="text-left font-bold text-sm py-3 px-4 w-[28%] tracking-wide border-b border-border">Feature</th>
              <th className="text-center font-bold text-sm py-3 px-4 w-[24%] tracking-wide border-b border-border">Plan A</th>
              <th className="text-center font-bold text-sm py-3 px-4 w-[24%] tracking-wide border-b border-border">Plan B</th>
              <th className="text-center font-bold text-sm py-3 px-4 w-[24%] tracking-wide border-b border-border">Plan C</th>
            </tr>
          </thead>
          <tbody>
            {plansData.map((row, idx) => (
              <tr 
                key={row.feature} 
                className={`${idx % 2 === 0 ? "bg-muted/20" : "bg-card"} hover:bg-muted/40 transition-colors border-b border-border/60`}
              >
                <td className="py-4 px-4 text-[13px] font-bold text-foreground">{row.feature}</td>
                <td className="py-4 px-4 text-center">
                  {renderCell(row.planA, (row as any).planANote)}
                </td>
                <td className="py-4 px-4 text-center">
                  {renderCell(row.planB, (row as any).planBNote)}
                </td>
                <td className="py-4 px-4 text-center">
                  {renderCell(row.planC, (row as any).planCNote)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <p className="text-muted-foreground text-xs mt-3 tracking-wide">
        * Claim settlement ratios sourced from IRDAI Annual Report FY 2022-23. Premiums are indicative.
      </p>

      <div className="mt-8">
        <Button variant="glow" size="lg" className="font-bold tracking-wide rounded shadow-md">
          Get Life Insurance Quote
        </Button>
      </div>
    </main>
    <Footer />
  </div>
);

export default ComparePlans;
