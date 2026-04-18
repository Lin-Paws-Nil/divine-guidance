import React, { createContext, useContext, useState, ReactNode } from "react";
import { Deity } from "@/data/deities";

interface AppContextType {
  selectedDeity: Deity | null;
  setSelectedDeity: (deity: Deity) => void;
  messages: ChatMessage[];
  addMessage: (msg: ChatMessage) => void;
  clearMessages: () => void;
}

export interface ChatMessage {
  id: string;
  role: "user" | "divine";
  content: string;
  timestamp: Date;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: ReactNode }) {
  const [selectedDeity, setSelectedDeity] = useState<Deity | null>(null);
  const [messages, setMessages] = useState<ChatMessage[]>([]);

  const addMessage = (msg: ChatMessage) => {
    setMessages((prev) => [...prev, msg]);
  };

  const clearMessages = () => setMessages([]);

  return (
    <AppContext.Provider value={{ selectedDeity, setSelectedDeity, messages, addMessage, clearMessages }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useApp must be used within AppProvider");
  return ctx;
}
