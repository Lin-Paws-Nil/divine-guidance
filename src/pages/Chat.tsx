import { useApp, ChatMessage } from "@/context/AppContext";
import { useNavigate, useLocation } from "react-router-dom";
import { useEffect, useRef, useState } from "react";
import { useSpeechToText, useSpeechSynthesis } from "@/hooks/use-speech";

function TypingIndicator() {
  return (
    <div className="flex items-center gap-1 px-4 py-3 bg-chat-divine rounded-2xl rounded-bl-sm w-fit shadow-card">
      {[0, 1, 2].map((i) => (
        <span
          key={i}
          className="w-2.5 h-2.5 rounded-full bg-divine-gold animate-typing-dot"
          style={{ animationDelay: `${i * 0.2}s` }}
        />
      ))}
    </div>
  );
}

function MessageBubble({
  msg,
  deityName,
  onSpeak,
  isSpeaking,
}: {
  msg: ChatMessage;
  deityName: string;
  onSpeak: (text: string) => void;
  isSpeaking: boolean;
}) {
  const isUser = msg.role === "user";
  const time = msg.timestamp.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });

  return (
    <div className={`flex ${isUser ? "justify-end" : "justify-start"} animate-fade-in`}>
      <div className="max-w-[85%]">
        {!isUser && (
          <span className="text-xs font-medium text-divine-gold ml-1 mb-1 block">{deityName}</span>
        )}
        <div
          className={`px-4 py-3 rounded-2xl text-elder leading-relaxed ${
            isUser
              ? "bg-chat-user rounded-br-sm text-foreground"
              : "bg-chat-divine rounded-bl-sm text-foreground border border-border"
          }`}
        >
          {msg.content}
        </div>
        <div className={`flex items-center gap-2 mt-1 ${isUser ? "justify-end mr-1" : "ml-1"}`}>
          <span className="text-xs text-muted-foreground">{time}</span>
          {!isUser && (
            <button
              onClick={() => onSpeak(msg.content)}
              className="text-xs text-divine-gold hover:text-divine-gold-glow transition-colors"
              title={isSpeaking ? "Playing…" : "Listen"}
            >
              {isSpeaking ? "🔊" : "🔈"}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

// Simple local responses based on deity for demo
function getDivineResponse(deityId: string, _userMessage: string): string {
  const responses: Record<string, string[]> = {
    krishna: [
      "Dear child, remember — you have the right to perform your duty, but never to its fruits. Focus on the action, and let go of the outcome.",
      "The soul is eternal and unchanging. Whatever difficulties you face in this world are temporary. Find strength in your eternal nature.",
      "Detachment does not mean indifference. It means performing your duties with love, but without attachment to results.",
      "When confusion arises, look within. The answers you seek are already present in the stillness of your heart.",
    ],
    jesus: [
      "My child, cast all your anxiety upon me, for I care for you. You are never alone in your struggles.",
      "Love is the greatest commandment. When you feel lost, return to love — love for yourself and love for others.",
      "Do not let your heart be troubled. Trust in the divine plan, even when the path seems unclear.",
      "Forgiveness is the key to peace. Release the burdens of resentment, and you shall find freedom.",
    ],
    shiva: [
      "In the dance of creation and destruction, find your center. The chaos around you cannot touch the stillness within.",
      "Let go of what no longer serves you. Destruction of the old makes way for new growth and transformation.",
      "Meditate upon the eternal silence within. There, beyond thought and emotion, you will find unshakeable peace.",
      "You are the universe experiencing itself. Do not limit yourself with small thoughts and petty fears.",
    ],
    rama: [
      "Walk the path of dharma with courage and conviction. Even when the journey is long, righteousness will guide your steps.",
      "True strength is found not in power over others, but in mastery over oneself. Cultivate patience and compassion.",
      "Honor your duties and responsibilities. Through sincere effort and devotion, all obstacles can be overcome.",
      "Trust in the goodness of the universe. Every challenge is an opportunity to grow stronger in character.",
    ],
    buddha: [
      "Observe your thoughts without judgment. They are like clouds passing through the sky — they come and go, but the sky remains.",
      "Suffering arises from attachment. By understanding this truth, you can begin the journey toward lasting peace.",
      "Be present in this moment. The past is gone, the future is uncertain. Only now holds the key to happiness.",
      "Compassion for yourself is the foundation of compassion for others. Be gentle with your own heart.",
    ],
  };

  const pool = responses[deityId] || responses.krishna;
  return pool[Math.floor(Math.random() * pool.length)];
}

export default function Chat() {
  const { selectedDeity, messages, addMessage } = useApp();
  const navigate = useNavigate();
  const location = useLocation();
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  const { isListening, transcript, startListening, stopListening } = useSpeechToText();
  const { isSpeaking, speak, stop: stopSpeaking } = useSpeechSynthesis();

  useEffect(() => {
    if (!selectedDeity) {
      navigate("/", { replace: true });
      return;
    }
    if (messages.length === 0) {
      addMessage({
        id: crypto.randomUUID(),
        role: "divine",
        content: selectedDeity.greeting,
        timestamp: new Date(),
      });
    }
  }, [selectedDeity]);

  useEffect(() => {
    const prefill = (location.state as any)?.prefill;
    if (prefill && selectedDeity) {
      sendMessage(prefill);
      window.history.replaceState({}, "");
    }
  }, [location.state]);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  }, [messages, isTyping]);

  // Update input with live transcript
  useEffect(() => {
    if (transcript) setInput(transcript);
  }, [transcript]);

  const sendMessage = (text: string) => {
    if (!text.trim() || !selectedDeity) return;

    const userMsg: ChatMessage = {
      id: crypto.randomUUID(),
      role: "user",
      content: text.trim(),
      timestamp: new Date(),
    };
    addMessage(userMsg);
    setInput("");

    setIsTyping(true);
    const delay = 1500 + Math.random() * 1500;
    setTimeout(() => {
      setIsTyping(false);
      addMessage({
        id: crypto.randomUUID(),
        role: "divine",
        content: getDivineResponse(selectedDeity.id, text),
        timestamp: new Date(),
      });
    }, delay);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    sendMessage(input);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendMessage(input);
    }
  };

  const handleVoiceToggle = () => {
    if (isListening) {
      stopListening();
      // Send whatever was captured
      if (input.trim()) sendMessage(input);
    } else {
      startListening((finalText) => {
        sendMessage(finalText);
      });
    }
  };

  if (!selectedDeity) return null;

  return (
    <div className="h-screen flex flex-col bg-background">
      {/* Header */}
      <div className="flex items-center gap-3 px-4 py-3 bg-card border-b border-border shadow-card">
        <button onClick={() => navigate("/home")} className="text-muted-foreground text-elder hover:text-foreground transition-colors">
          ←
        </button>
        <img src={selectedDeity.image} alt={selectedDeity.name} className="w-10 h-10 rounded-full border-2 border-divine-gold-light object-cover" />
        <div className="flex-1">
          <h2 className="font-display text-lg font-semibold text-foreground leading-tight">{selectedDeity.name}</h2>
          <p className="text-xs text-divine-gold">{isTyping ? "typing…" : "Online"}</p>
        </div>
        {isSpeaking && (
          <button onClick={stopSpeaking} className="text-sm text-divine-gold hover:text-foreground transition-colors" title="Stop audio">
            🔇 Stop
          </button>
        )}
      </div>

      {/* Messages */}
      <div ref={scrollRef} className="flex-1 overflow-y-auto px-4 py-4 space-y-4">
        {messages.map((msg) => (
          <MessageBubble key={msg.id} msg={msg} deityName={selectedDeity.name} onSpeak={speak} isSpeaking={isSpeaking} />
        ))}
        {isTyping && (
          <div>
            <span className="text-xs font-medium text-divine-gold ml-1 mb-1 block">{selectedDeity.name}</span>
            <TypingIndicator />
          </div>
        )}
      </div>

      {/* Voice listening indicator */}
      {isListening && (
        <div className="px-4 py-2 bg-divine-warm text-center text-sm text-foreground animate-pulse">
          🎙️ Listening… Speak now
        </div>
      )}

      {/* Input */}
      <form onSubmit={handleSubmit} className="px-4 py-3 bg-card border-t border-border flex gap-2 items-end">
        <button
          type="button"
          onClick={handleVoiceToggle}
          className={`p-3 rounded-lg transition-all ${
            isListening
              ? "bg-destructive text-destructive-foreground animate-pulse"
              : "bg-secondary text-secondary-foreground hover:bg-secondary/80"
          }`}
          title={isListening ? "Stop listening" : "Voice input"}
        >
          🎤
        </button>
        <textarea
          ref={inputRef}
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Type your message…"
          rows={1}
          className="flex-1 resize-none bg-background border border-border rounded-lg px-4 py-3 text-elder text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
        />
        <button
          type="submit"
          disabled={!input.trim() || isTyping}
          className="gradient-divine text-primary-foreground rounded-lg px-5 py-3 font-semibold text-elder disabled:opacity-40 transition-opacity"
        >
          Send
        </button>
      </form>
    </div>
  );
}
