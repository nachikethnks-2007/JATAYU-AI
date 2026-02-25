import { Bird } from "lucide-react";

const TypingIndicator = () => (
  <div className="flex gap-3 px-4 py-3">
    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary glow-gold">
      <Bird className="h-4 w-4 text-primary-foreground" />
    </div>
    <div className="flex items-center gap-1.5 rounded-xl rounded-bl-sm border border-border bg-ai-bubble px-4 py-3">
      <span className="typing-dot h-2 w-2 rounded-full" />
      <span className="typing-dot h-2 w-2 rounded-full" />
      <span className="typing-dot h-2 w-2 rounded-full" />
    </div>
  </div>
);

export default TypingIndicator;
