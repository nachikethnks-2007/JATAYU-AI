import { Bird, User } from "lucide-react";

interface ChatMessageProps {
  role: "user" | "ai";
  content: string;
}

const ChatMessage = ({ role, content }: ChatMessageProps) => {
  const isUser = role === "user";

  return (
    <div className={`flex gap-3 px-4 py-3 ${isUser ? "flex-row-reverse" : ""}`}>
      <div
        className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full ${
          isUser ? "bg-accent border border-gold-dim" : "bg-primary glow-gold"
        }`}
      >
        {isUser ? (
          <User className="h-4 w-4 text-accent-foreground" />
        ) : (
          <Bird className="h-4 w-4 text-primary-foreground" />
        )}
      </div>
      <div
        className={`max-w-[75%] rounded-xl px-4 py-2.5 text-[15px] leading-relaxed whitespace-pre-wrap ${
          isUser
            ? "bg-user-bubble text-user-bubble-foreground rounded-br-sm"
            : "bg-ai-bubble text-ai-bubble-foreground rounded-bl-sm border border-border"
        }`}
      >
        {content}
      </div>
    </div>
  );
};

export default ChatMessage;
