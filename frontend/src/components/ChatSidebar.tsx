import { MessageSquare, Plus, Feather } from "lucide-react";

interface ChatSession {
  id: string;
  title: string;
  active: boolean;
}

interface ChatSidebarProps {
  sessions: ChatSession[];
  onSelect: (id: string) => void;
  onNew: () => void;
}

const ChatSidebar = ({ sessions, onSelect, onNew }: ChatSidebarProps) => {
  return (
    <aside className="flex h-full w-64 shrink-0 flex-col border-r border-border bg-temple-dark">
      {/* Brand */}
      <div className="flex items-center gap-2 px-4 py-4">
        <Feather className="h-5 w-5 text-primary shimmer" />
        <span className="font-display text-sm font-semibold tracking-widest text-primary">
          J.A.T.A.Y.U
        </span>
      </div>

      <div className="ornament-divider mx-3" />

      <div className="p-3">
        <button
          onClick={onNew}
          className="flex w-full items-center gap-2 rounded-lg border border-border px-3 py-2.5 font-body text-sm text-foreground transition-colors hover:border-glow hover:bg-accent"
        >
          <Plus className="h-4 w-4 text-primary" />
          New conversation
        </button>
      </div>

      <div className="flex-1 overflow-y-auto px-2 pb-4">
        {sessions.length === 0 && (
          <p className="px-3 pt-4 font-body text-xs text-muted-foreground">No conversations yet</p>
        )}
        {sessions.map((s) => (
          <button
            key={s.id}
            onClick={() => onSelect(s.id)}
            className={`mt-0.5 flex w-full items-center gap-2 truncate rounded-lg px-3 py-2 text-left font-body text-sm transition-colors ${
              s.active
                ? "bg-accent text-accent-foreground border-glow border"
                : "text-muted-foreground hover:bg-accent/50 hover:text-foreground"
            }`}
          >
            <MessageSquare className="h-3.5 w-3.5 shrink-0 text-gold-dim" />
            <span className="truncate">{s.title}</span>
          </button>
        ))}
      </div>
    </aside>
  );
};

export default ChatSidebar;
