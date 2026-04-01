"use client";

import React, { useMemo, useState } from "react";
import { motion } from "framer-motion";
import {
  MessageSquare,
  Sparkles,
  BookOpen,
  Users,
  ArrowRight,
  Mic,
  Send,
  Bot,
  User,
  PanelLeftOpen,
} from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";

type Role = "user" | "assistant";

type ChatMessage = {
  id: string;
  role: Role;
  content: string;
};

type WorkspaceCard = {
  title: string;
  description: string;
  icon: React.ReactNode;
  status: string;
};

const starterMessages: ChatMessage[] = [
  {
    id: "m1",
    role: "assistant",
    content:
      "Hey — I'm Mike inside the app. Ask me to turn a rough thought into a post, sharpen an idea, or pressure-test a draft.",
  },
];

const workspaceCards: WorkspaceCard[] = [
  {
    title: "Idea Capture",
    description:
      "Drop in a half-formed thought and shape it into something worth saying.",
    icon: <Sparkles className="h-5 w-5" />,
    status: "Live",
  },
  {
    title: "Writing Studio",
    description:
      "Draft essays, posts, chapters, and notes with a cleaner workflow.",
    icon: <BookOpen className="h-5 w-5" />,
    status: "Live",
  },
  {
    title: "Talk to Mike",
    description:
      "A voice-and-chat mentor experience embedded as one part of the product.",
    icon: <MessageSquare className="h-5 w-5" />,
    status: "Featured",
  },
  {
    title: "Team Reflection",
    description:
      "Turn conversations into insights, prompts, and next best questions.",
    icon: <Users className="h-5 w-5" />,
    status: "Beta",
  },
];

function cx(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(" ");
}

function AppShell() {
  const [activeTab, setActiveTab] = useState("home");

  return (
    <div className="min-h-screen bg-neutral-950 text-neutral-50">
      <div className="mx-auto grid min-h-screen max-w-7xl grid-cols-1 lg:grid-cols-[260px_minmax(0,1fr)]">
        <aside className="border-r border-white/10 bg-white/5 p-4 lg:p-6">
          <div className="mb-8 flex items-center gap-3">
            <div className="rounded-2xl bg-white/10 p-2">
              <PanelLeftOpen className="h-5 w-5" />
            </div>
            <div>
              <div className="text-sm text-neutral-400">Workspace</div>
              <div className="text-lg font-semibold">Sideby Studio</div>
            </div>
          </div>

          <nav className="space-y-2">
            {[
              ["home", "Home"],
              ["writing", "Writing"],
              ["mike", "Talk to Mike"],
              ["library", "Library"],
            ].map(([id, label]) => (
              <button
                key={id}
                onClick={() => setActiveTab(id)}
                className={cx(
                  "w-full rounded-2xl px-4 py-3 text-left text-sm transition",
                  activeTab === id
                    ? "bg-white text-neutral-950"
                    : "bg-transparent text-neutral-300 hover:bg-white/10 hover:text-white"
                )}
              >
                {label}
              </button>
            ))}
          </nav>

          <div className="mt-8 rounded-3xl border border-white/10 bg-gradient-to-br from-sky-500/20 to-violet-500/20 p-4">
            <div className="mb-2 text-sm font-medium text-white">
              Embedded mentor
            </div>
            <p className="text-sm leading-6 text-neutral-200">
              The point here is that &quot;Mike&quot; is not the app. He&apos;s
              one powerful feature inside a broader creative system.
            </p>
          </div>
        </aside>

        <main className="p-4 lg:p-8">
          {activeTab === "home" && (
            <HomeScreen onOpenMike={() => setActiveTab("mike")} />
          )}
          {activeTab === "writing" && (
            <WritingScreen onOpenMike={() => setActiveTab("mike")} />
          )}
          {activeTab === "mike" && <MikeScreen />}
          {activeTab === "library" && <LibraryScreen />}
        </main>
      </div>
    </div>
  );
}

function HomeScreen({ onOpenMike }: { onOpenMike: () => void }) {
  return (
    <div className="space-y-6">
      <section className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
        <Card className="rounded-[2rem] border-white/10 bg-white/[0.04] shadow-2xl shadow-black/20">
          <CardHeader className="space-y-4">
            <Badge className="w-fit rounded-full bg-white text-neutral-900 hover:bg-white">
              Creative operating system
            </Badge>
            <CardTitle className="max-w-2xl text-4xl font-semibold leading-tight tracking-tight">
              Build an app where people can work with your thinking — and also
              just talk to you.
            </CardTitle>
            <CardDescription className="max-w-2xl text-base leading-7 text-neutral-300">
              The key product move is not making the whole app a chatbot.
              It&apos;s making conversation one mode inside a richer experience
              for writing, reflection, and idea development.
            </CardDescription>
            <div className="flex flex-wrap gap-3 pt-2">
              <Button
                onClick={onOpenMike}
                className="rounded-2xl bg-white px-5 text-neutral-950 hover:bg-neutral-200"
              >
                Open Talk to Mike
              </Button>
              <Button
                variant="outline"
                className="rounded-2xl border-white/20 bg-transparent text-white hover:bg-white/10"
              >
                View Writing Studio
              </Button>
            </div>
          </CardHeader>
        </Card>

        <Card className="rounded-[2rem] border-white/10 bg-gradient-to-br from-white/[0.06] to-white/[0.02]">
          <CardHeader>
            <CardTitle className="text-xl">What users can do here</CardTitle>
            <CardDescription className="text-neutral-300">
              Make Mike a lane, not the entire highway.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {[
              "Capture a thought",
              "Turn it into a draft",
              "Ask Mike to sharpen it",
              "Save the final version",
            ].map((item, index) => (
              <div
                key={item}
                className="flex items-center justify-between rounded-2xl bg-white/5 p-4"
              >
                <div className="text-sm text-neutral-100">
                  {index + 1}. {item}
                </div>
                <ArrowRight className="h-4 w-4 text-neutral-400" />
              </div>
            ))}
          </CardContent>
        </Card>
      </section>

      <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {workspaceCards.map((card) => (
          <motion.div
            key={card.title}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
          >
            <Card className="h-full rounded-[1.75rem] border-white/10 bg-white/[0.04]">
              <CardHeader>
                <div className="mb-3 flex items-center justify-between">
                  <div className="rounded-2xl bg-white/10 p-2">{card.icon}</div>
                  <Badge
                    variant="secondary"
                    className="rounded-full bg-white/10 text-neutral-200"
                  >
                    {card.status}
                  </Badge>
                </div>
                <CardTitle className="text-lg">{card.title}</CardTitle>
                <CardDescription className="leading-6 text-neutral-300">
                  {card.description}
                </CardDescription>
              </CardHeader>
            </Card>
          </motion.div>
        ))}
      </section>
    </div>
  );
}

function WritingScreen({ onOpenMike }: { onOpenMike: () => void }) {
  const [draft, setDraft] = useState(
    "I keep coming back to the idea that better teaching is really better matching. The right person, the right moment, the right level of challenge..."
  );

  return (
    <div className="grid gap-6 xl:grid-cols-[1.2fr_0.8fr]">
      <Card className="rounded-[2rem] border-white/10 bg-white/[0.04]">
        <CardHeader>
          <CardTitle>Writing Studio</CardTitle>
          <CardDescription className="text-neutral-300">
            Start with a raw paragraph. Then route it into the Mike panel when
            you want tone, structure, or clarity help.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <textarea
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            className="min-h-[420px] w-full rounded-[1.5rem] border border-white/10 bg-neutral-950/70 p-5 text-sm leading-7 text-neutral-100 outline-none ring-0 placeholder:text-neutral-500"
          />
        </CardContent>
      </Card>

      <Card className="rounded-[2rem] border-white/10 bg-white/[0.04]">
        <CardHeader>
          <CardTitle>Fast actions</CardTitle>
          <CardDescription className="text-neutral-300">
            Let chat be part of the workflow, not the whole workflow.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-3">
          {[
            "Ask Mike to make this more human",
            "Ask Mike for a stronger opening",
            "Ask Mike for a joke",
            "Ask Mike to turn this into a LinkedIn post",
          ].map((action) => (
            <button
              key={action}
              onClick={onOpenMike}
              className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-left text-sm text-neutral-100 transition hover:bg-white/10"
            >
              {action}
            </button>
          ))}
        </CardContent>
      </Card>
    </div>
  );
}

function MikeScreen() {
  const [messages, setMessages] = useState<ChatMessage[]>(starterMessages);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);

  const promptIdeas = useMemo(
    () => [
      "Turn this note into a LinkedIn post.",
      "What's the sharpest version of this idea?",
      "Make this more playful without losing the point.",
      "Give me the joke version and the serious version.",
    ],
    []
  );

  async function sendMessage(text?: string) {
    const content = (text ?? input).trim();
    if (!content || loading) return;

    const userMessage: ChatMessage = {
      id: crypto.randomUUID(),
      role: "user",
      content,
    };

    const nextMessages = [...messages, userMessage];
    setMessages(nextMessages);
    setInput("");
    setLoading(true);

    try {
      const response = await fetch("/api/chat/mike", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: content,
          history: nextMessages.map((m) => ({
            role: m.role,
            content: m.content,
          })),
        }),
      });

      if (!response.ok) {
        throw new Error(`Request failed with status ${response.status}`);
      }

      const data = (await response.json()) as { text?: string };

      setMessages((prev) => [
        ...prev,
        {
          id: crypto.randomUUID(),
          role: "assistant",
          content:
            data.text ||
            "I had a thought, but your backend returned an empty response.",
        },
      ]);
    } catch (error) {
      const message = error instanceof Error ? error.message : "Unknown error";
      setMessages((prev) => [
        ...prev,
        {
          id: crypto.randomUUID(),
          role: "assistant",
          content: `I couldn't reach the Mike endpoint. Wire up POST /api/chat/mike and keep the OpenAI key on the server. Error: ${message}`,
        },
      ]);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="grid gap-6 xl:grid-cols-[0.95fr_1.05fr]">
      <Card className="rounded-[2rem] border-white/10 bg-gradient-to-b from-sky-500/10 to-violet-500/10">
        <CardHeader>
          <div className="mb-3 flex items-center gap-3">
            <div className="rounded-2xl bg-white/10 p-2">
              <Bot className="h-5 w-5" />
            </div>
            <div>
              <CardTitle>Talk to Mike</CardTitle>
              <CardDescription className="text-neutral-300">
                Embedded coach, collaborator, and thinking partner.
              </CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="rounded-[1.5rem] border border-white/10 bg-black/20 p-4 text-sm leading-7 text-neutral-200">
            People can come here to interact with &quot;you,&quot; but
            they&apos;re still inside a broader product with drafts, notes,
            workflows, and artifacts.
          </div>

          <div className="space-y-3">
            {promptIdeas.map((idea) => (
              <button
                key={idea}
                onClick={() => sendMessage(idea)}
                className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-left text-sm text-neutral-100 transition hover:bg-white/10"
              >
                {idea}
              </button>
            ))}
          </div>

          <Separator className="bg-white/10" />

          <div className="grid gap-3 md:grid-cols-2">
            <div className="rounded-2xl bg-white/5 p-4">
              <div className="mb-1 text-sm font-medium">Voice mode</div>
              <div className="text-sm leading-6 text-neutral-300">
                Add STT/TTS later and this becomes a genuinely conversational
                feature.
              </div>
            </div>
            <div className="rounded-2xl bg-white/5 p-4">
              <div className="mb-1 text-sm font-medium">Context-aware</div>
              <div className="text-sm leading-6 text-neutral-300">
                Pass in the current draft, workspace, or note so Mike responds
                inside the user&apos;s actual work.
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card className="rounded-[2rem] border-white/10 bg-white/[0.04]">
        <CardHeader>
          <CardTitle>Mike chat</CardTitle>
          <CardDescription className="text-neutral-300">
            This is the one endpoint you wire into your MendelGPT behavior.
          </CardDescription>
        </CardHeader>
        <CardContent className="flex h-[70vh] flex-col gap-4">
          <ScrollArea className="flex-1 rounded-[1.5rem] border border-white/10 bg-neutral-950/60 p-4">
            <div className="space-y-4 pr-4">
              {messages.map((message) => (
                <div
                  key={message.id}
                  className={cx(
                    "flex gap-3",
                    message.role === "user" ? "justify-end" : "justify-start"
                  )}
                >
                  {message.role === "assistant" && (
                    <div className="mt-1 rounded-full bg-white/10 p-2">
                      <Bot className="h-4 w-4" />
                    </div>
                  )}

                  <div
                    className={cx(
                      "max-w-[85%] rounded-[1.25rem] px-4 py-3 text-sm leading-7",
                      message.role === "user"
                        ? "bg-white text-neutral-950"
                        : "bg-white/5 text-neutral-100"
                    )}
                  >
                    {message.content}
                  </div>

                  {message.role === "user" && (
                    <div className="mt-1 rounded-full bg-white/10 p-2">
                      <User className="h-4 w-4" />
                    </div>
                  )}
                </div>
              ))}

              {loading && (
                <div className="flex gap-3">
                  <div className="mt-1 rounded-full bg-white/10 p-2">
                    <Bot className="h-4 w-4" />
                  </div>
                  <div className="rounded-[1.25rem] bg-white/5 px-4 py-3 text-sm text-neutral-300">
                    Mike is thinking...
                  </div>
                </div>
              )}
            </div>
          </ScrollArea>

          <div className="flex gap-2">
            <Button
              variant="outline"
              size="icon"
              className="h-12 w-12 rounded-2xl border-white/20 bg-transparent text-white hover:bg-white/10"
            >
              <Mic className="h-4 w-4" />
            </Button>
            <Input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") sendMessage();
              }}
              placeholder="Ask Mike to help with a draft, idea, post, or chapter..."
              className="h-12 rounded-2xl border-white/10 bg-neutral-950/70 text-white placeholder:text-neutral-500"
            />
            <Button
              onClick={() => sendMessage()}
              disabled={loading}
              className="h-12 rounded-2xl bg-white px-5 text-neutral-950 hover:bg-neutral-200"
            >
              <Send className="mr-2 h-4 w-4" />
              Send
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

function LibraryScreen() {
  return (
    <div className="grid gap-6 lg:grid-cols-3">
      {[
        {
          title: "Saved Conversations",
          body: "Useful Mike exchanges should become reusable assets, not disappear into chat history.",
        },
        {
          title: "Drafts",
          body: "Store in-progress ideas, with one-click routing back into the conversation panel.",
        },
        {
          title: "Voice & Tone Patterns",
          body: "Save the prompts and transformations that consistently sound like you.",
        },
      ].map((item) => (
        <Card
          key={item.title}
          className="rounded-[2rem] border-white/10 bg-white/[0.04]"
        >
          <CardHeader>
            <CardTitle>{item.title}</CardTitle>
            <CardDescription className="leading-6 text-neutral-300">
              {item.body}
            </CardDescription>
          </CardHeader>
        </Card>
      ))}
    </div>
  );
}

export default function MendelIntegratedApp() {
  return <AppShell />;
}
