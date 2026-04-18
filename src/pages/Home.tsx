import { useApp } from "@/context/AppContext";
import { useNavigate } from "react-router-dom";
import { problemCategories } from "@/data/deities";
import { useEffect, useMemo } from "react";

export default function Home() {
  const { selectedDeity } = useApp();
  const navigate = useNavigate();

  useEffect(() => {
    if (!selectedDeity) navigate("/", { replace: true });
  }, [selectedDeity, navigate]);

  const dailyQuote = useMemo(() => {
    if (!selectedDeity) return "";
    const idx = new Date().getDate() % selectedDeity.dailyWisdom.length;
    return selectedDeity.dailyWisdom[idx];
  }, [selectedDeity]);

  if (!selectedDeity) return null;

  const handleCategory = (prompt: string) => {
    navigate("/chat", { state: { prefill: prompt } });
  };

  return (
    <div className="min-h-screen bg-background px-4 py-6 flex flex-col items-center">
      <div className="w-full max-w-md">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <button onClick={() => navigate("/")} className="text-muted-foreground text-elder hover:text-foreground transition-colors">
            ← Back
          </button>
          <h1 className="font-display text-xl font-semibold text-foreground">Divine Connect</h1>
          <div className="w-12" />
        </div>

        {/* Deity Card */}
        <div className="flex flex-col items-center mb-6 animate-fade-in">
          <img
            src={selectedDeity.image}
            alt={selectedDeity.name}
            width={120}
            height={120}
            className="w-28 h-28 rounded-full border-4 border-divine-gold-light shadow-divine object-cover mb-3"
          />
          <h2 className="font-display text-2xl font-bold text-foreground">{selectedDeity.name}</h2>
          <p className="text-sm text-divine-gold font-medium">{selectedDeity.title}</p>
        </div>

        {/* Daily Wisdom */}
        <div className="bg-card rounded-lg p-5 shadow-card border border-border mb-6 animate-fade-in" style={{ animationDelay: "100ms", animationFillMode: "backwards" }}>
          <h3 className="font-display text-lg font-semibold text-foreground mb-2">✨ Daily Wisdom</h3>
          <p className="text-elder text-foreground italic leading-relaxed">"{dailyQuote}"</p>
        </div>

        {/* Start Chat Button */}
        <button
          onClick={() => navigate("/chat")}
          className="w-full py-4 rounded-lg gradient-divine text-primary-foreground font-semibold text-elder-lg shadow-divine hover:opacity-90 transition-opacity mb-4 animate-fade-in"
          style={{ animationDelay: "200ms", animationFillMode: "backwards" }}
        >
          💬 Start Conversation
        </button>

        {/* Premium Button */}
        <button
          onClick={() => navigate("/subscription")}
          className="w-full py-3 rounded-lg bg-secondary text-secondary-foreground font-semibold text-elder hover:bg-secondary/80 transition-all mb-6 animate-fade-in"
          style={{ animationDelay: "250ms", animationFillMode: "backwards" }}
        >
          ⭐ Upgrade to Premium
        </button>

        {/* Problem Categories */}
        <div className="animate-fade-in" style={{ animationDelay: "300ms", animationFillMode: "backwards" }}>
          <h3 className="font-display text-lg font-semibold text-foreground mb-3">Seek Guidance On</h3>
          <div className="grid grid-cols-2 gap-3">
            {problemCategories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => handleCategory(cat.prompt)}
                className="flex flex-col items-center gap-1 p-4 rounded-lg bg-card border border-border shadow-card hover:border-divine-gold-light hover:shadow-divine transition-all text-center"
              >
                <span className="text-2xl">{cat.emoji}</span>
                <span className="text-sm font-medium text-foreground">{cat.label}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
