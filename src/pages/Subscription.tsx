import { useNavigate } from "react-router-dom";
import { useState } from "react";

const plans = [
  {
    id: "free",
    name: "Free",
    price: "₹0",
    period: "forever",
    features: [
      "3 messages per day",
      "1 deity selection",
      "Daily wisdom quotes",
      "Text chat only",
    ],
    cta: "Current Plan",
    disabled: true,
    popular: false,
  },
  {
    id: "monthly",
    name: "Premium",
    price: "₹199",
    period: "/month",
    features: [
      "Unlimited messages",
      "All 5 deities",
      "Voice interaction",
      "Priority responses",
      "Ad-free experience",
    ],
    cta: "Subscribe Now",
    disabled: false,
    popular: true,
  },
  {
    id: "yearly",
    name: "Premium Yearly",
    price: "₹1,499",
    period: "/year",
    features: [
      "Everything in Premium",
      "Save 37% vs monthly",
      "Exclusive daily rituals",
      "Early access to features",
    ],
    cta: "Best Value",
    disabled: false,
    popular: false,
  },
];

export default function Subscription() {
  const navigate = useNavigate();
  const [selectedPlan, setSelectedPlan] = useState<string | null>(null);

  const handleSubscribe = (planId: string) => {
    setSelectedPlan(planId);
    // Placeholder — no real payment integration
    alert("🙏 Payment integration coming soon! Thank you for your interest.");
  };

  return (
    <div className="min-h-screen bg-background px-4 py-6 flex flex-col items-center">
      <div className="w-full max-w-md">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <button
            onClick={() => navigate(-1)}
            className="text-muted-foreground text-elder hover:text-foreground transition-colors"
          >
            ← Back
          </button>
          <h1 className="font-display text-xl font-semibold text-foreground">
            Choose Your Path
          </h1>
          <div className="w-12" />
        </div>

        {/* Intro */}
        <p className="text-center text-muted-foreground text-elder mb-8">
          Deepen your spiritual journey with unlimited divine guidance
        </p>

        {/* Plan Cards */}
        <div className="space-y-4">
          {plans.map((plan) => (
            <div
              key={plan.id}
              className={`relative rounded-lg border p-5 shadow-card transition-all ${
                plan.popular
                  ? "border-divine-gold bg-card shadow-divine"
                  : "border-border bg-card"
              }`}
            >
              {plan.popular && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 gradient-divine text-primary-foreground text-xs font-bold px-4 py-1 rounded-full">
                  Most Popular
                </span>
              )}

              <div className="flex items-baseline justify-between mb-3">
                <h3 className="font-display text-lg font-bold text-foreground">
                  {plan.name}
                </h3>
                <div className="text-right">
                  <span className="font-display text-2xl font-bold text-foreground">
                    {plan.price}
                  </span>
                  <span className="text-sm text-muted-foreground">
                    {plan.period}
                  </span>
                </div>
              </div>

              <ul className="space-y-2 mb-4">
                {plan.features.map((feat) => (
                  <li
                    key={feat}
                    className="flex items-center gap-2 text-sm text-foreground"
                  >
                    <span className="text-divine-gold">✓</span>
                    {feat}
                  </li>
                ))}
              </ul>

              <button
                onClick={() => !plan.disabled && handleSubscribe(plan.id)}
                disabled={plan.disabled}
                className={`w-full py-3 rounded-lg font-semibold text-elder transition-all ${
                  plan.disabled
                    ? "bg-muted text-muted-foreground cursor-default"
                    : plan.popular
                    ? "gradient-divine text-primary-foreground hover:opacity-90"
                    : "bg-secondary text-secondary-foreground hover:bg-secondary/80"
                }`}
              >
                {plan.cta}
              </button>
            </div>
          ))}
        </div>

        {/* Disclaimer */}
        <p className="text-center text-xs text-muted-foreground mt-6 px-4">
          This app provides spiritual guidance, not professional medical or
          legal advice. Cancel anytime.
        </p>
      </div>
    </div>
  );
}
