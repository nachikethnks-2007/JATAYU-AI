import { useRef, useEffect, useState, useCallback } from "react";
import { Bird, PanelLeftClose, PanelLeft } from "lucide-react";
import ChatMessage from "@/components/ChatMessage";
import ChatInput from "@/components/ChatInput";
import TypingIndicator from "@/components/TypingIndicator";
import ChatSidebar from "@/components/ChatSidebar";
import jatayuHero from "@/assets/jatayu-hero.jpg";

interface Message {
  role: "user" | "ai";
  content: string;
}

interface ChatSession {
  id: string;
  title: string;
  messages: Message[];
  sessionId: string | null;
}

const Index = () => {
  const [sessions, setSessions] = useState<ChatSession[]>([]);
  const [activeId, setActiveId] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [isRealtime, setIsRealtime] = useState(false); // 🔥 NEW TOGGLE STATE
  const scrollRef = useRef<HTMLDivElement>(null);

  const active = sessions.find((s) => s.id === activeId);
  const messages = active?.messages ?? [];

  const scrollToBottom = useCallback(() => {
    scrollRef.current?.scrollTo({
      top: scrollRef.current.scrollHeight,
      behavior: "smooth",
    });
  }, []);

  useEffect(() => {
    scrollToBottom();
  }, [messages, loading, scrollToBottom]);

  const createSession = (firstMessage?: string): ChatSession => {
    const id = crypto.randomUUID();
    return {
      id,
      title: firstMessage ? firstMessage.slice(0, 40) : "New conversation",
      messages: [],
      sessionId: null,
    };
  };

  const handleNewChat = () => {
    const s = createSession();
    setSessions((prev) => [s, ...prev]);
    setActiveId(s.id);
  };

  const handleSelectSession = (id: string) => setActiveId(id);

  const handleSend = async (message: string) => {
    let currentId = activeId;

    if (!currentId) {
      const s = createSession(message);
      setSessions((prev) => [s, ...prev]);
      currentId = s.id;
      setActiveId(s.id);
    }

    const targetId = currentId;

    setSessions((prev) =>
      prev.map((s) =>
        s.id === targetId
          ? {
              ...s,
              title:
                s.messages.length === 0
                  ? message.slice(0, 40)
                  : s.title,
              messages: [
                ...s.messages,
                { role: "user", content: message },
              ],
            }
          : s
      )
    );

    setLoading(true);

    const currentSession = sessions.find((s) => s.id === targetId);

    try {
      // 🔥 Dynamic endpoint switching
      const endpoint = isRealtime
        ? "http://localhost:8000/chat/realtime"
        : "http://localhost:8000/chat";

      const res = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message,
          session_id: currentSession?.sessionId ?? null,
        }),
      });

      if (!res.ok) throw new Error("Request failed");

      const data = await res.json();

      setSessions((prev) =>
        prev.map((s) =>
          s.id === targetId
            ? {
                ...s,
                sessionId: data.session_id,
                messages: [
                  ...s.messages,
                  { role: "ai", content: data.response },
                ],
              }
            : s
        )
      );
    } catch {
      setSessions((prev) =>
        prev.map((s) =>
          s.id === targetId
            ? {
                ...s,
                messages: [
                  ...s.messages,
                  {
                    role: "ai",
                    content:
                      "The divine winds are troubled. Please try again.",
                  },
                ],
              }
            : s
        )
      );
    } finally {
      setLoading(false);
    }
  };

  const sidebarSessions = sessions.map((s) => ({
    id: s.id,
    title: s.title,
    active: s.id === activeId,
  }));

  return (
    <div className="flex h-screen bg-background">
      {sidebarOpen && (
        <ChatSidebar
          sessions={sidebarSessions}
          onSelect={handleSelectSession}
          onNew={handleNewChat}
        />
      )}

      <div className="flex flex-1 flex-col">
        {/* Header */}
        <header className="flex items-center gap-3 border-b border-border bg-card px-4 py-3">
          <button
            onClick={() => setSidebarOpen((v) => !v)}
            className="flex h-8 w-8 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
          >
            {sidebarOpen ? (
              <PanelLeftClose className="h-4 w-4" />
            ) : (
              <PanelLeft className="h-4 w-4" />
            )}
          </button>

          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary glow-gold">
            <Bird className="h-4 w-4 text-primary-foreground" />
          </div>

          <h1 className="font-display text-sm font-semibold tracking-wide text-foreground">
            J.A.T.A.Y.U
          </h1>
        </header>

        {/* Messages */}
        <div ref={scrollRef} className="flex-1 overflow-y-auto">
          <div className="mx-auto max-w-3xl py-6">
            {messages.length === 0 && (
              <div className="flex flex-col items-center justify-center px-4 py-16 text-center">
                <div className="mb-6 h-48 w-48 overflow-hidden rounded-full glow-gold-strong">
                  <img
                    src={jatayuHero}
                    alt="Jatayu"
                    className="h-full w-full object-cover"
                  />
                </div>

                <h2 className="font-display text-2xl font-bold tracking-wide text-primary shimmer">
                  J.A.T.A.Y.U
                </h2>

                <p className="mt-2 text-muted-foreground text-sm">
                  The Divine Eagle Warrior awaits your words
                </p>
              </div>
            )}

            {messages.map((msg, i) => (
              <ChatMessage key={i} role={msg.role} content={msg.content} />
            ))}

            {loading && <TypingIndicator />}
          </div>
        </div>

        {/* 🔥 Toggle + Input */}
        <div className="border-t border-border p-4">
          <div className="mb-3 flex justify-center">
            <button
              onClick={() => setIsRealtime(!isRealtime)}
              className={`px-4 py-1 rounded-md text-sm font-medium transition-all ${
                isRealtime
                  ? "bg-yellow-400 text-black glow-gold"
                  : "bg-muted text-foreground"
              }`}
            >
              {isRealtime
                ? "Realtime Mode 🌐"
                : "General Mode 🧠"}
            </button>
          </div>

          <ChatInput onSend={handleSend} disabled={loading} />
        </div>
      </div>
    </div>
  );
};

export default Index;