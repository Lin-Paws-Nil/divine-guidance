import { deities, Deity } from "@/data/deities";
import { useApp } from "@/context/AppContext";
import { useNavigate } from "react-router-dom";

export default function GodSelection() {
  const { setSelectedDeity } = useApp();
  const navigate = useNavigate();

  const handleSelect = (deity: Deity) => {
    setSelectedDeity(deity);
    navigate("/home");
  };

  return (
    <div className="min-h-screen bg-background px-4 py-8 flex flex-col items-center">
      <div className="w-full max-w-md">
        <h1 className="font-display text-3xl font-bold text-foreground text-center mb-2">
          Divine Connect
        </h1>
        <p className="text-elder text-muted-foreground text-center mb-8">
          Choose your spiritual guide
        </p>

        <div className="space-y-4">
          {deities.map((deity, i) => (
            <button
              key={deity.id}
              onClick={() => handleSelect(deity)}
              className="w-full flex items-center gap-4 p-4 rounded-lg bg-card shadow-card border border-border hover:shadow-divine hover:border-divine-gold-light transition-all duration-300 text-left animate-fade-in"
              style={{ animationDelay: `${i * 80}ms`, animationFillMode: "backwards" }}
            >
              <img
                src={deity.image}
                alt={deity.name}
                width={72}
                height={72}
                className="w-18 h-18 rounded-full object-cover border-2 border-divine-gold-light"
                style={{ width: 72, height: 72 }}
              />
              <div className="flex-1 min-w-0">
                <h2 className="font-display text-xl font-semibold text-foreground">
                  {deity.name}
                </h2>
                <p className="text-sm font-medium text-divine-gold">{deity.title}</p>
                <p className="text-sm text-muted-foreground mt-1 line-clamp-2">{deity.description}</p>
              </div>
            </button>
          ))}
        </div>

        <p className="text-xs text-muted-foreground text-center mt-8 px-4 leading-relaxed">
          This app provides spiritual guidance, not professional medical or legal advice.
        </p>
      </div>
    </div>
  );
}
