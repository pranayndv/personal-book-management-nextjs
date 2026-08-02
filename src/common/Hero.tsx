import {
  ArrowRight,
  BookOpen,
  Edit2,
  Hash,
  Shield,
  Target,
  TrendingUp,
  Zap,
} from "lucide-react";
import Link from "next/link";
type BookStatus = "want-to-read" | "reading" | "completed";
interface Book {
  id: string;
  title: string;
  author: string;
  tags: string[];
  status: BookStatus;
  createdAt: string;
  notes?: string;
}

const PALETTES = [
  { from: "#4F46E5", to: "#818CF8" },
  { from: "#22C55E", to: "#86EFAC" },
  { from: "#F59E0B", to: "#FCD34D" },
  { from: "#EF4444", to: "#FCA5A5" },
  { from: "#8B5CF6", to: "#C4B5FD" },
  { from: "#06B6D4", to: "#67E8F9" },
  { from: "#EC4899", to: "#F9A8D4" },
  { from: "#14B8A6", to: "#5EEAD4" },
];

const SEED_BOOKS: Book[] = [
  {
    id: "1",
    title: "Atomic Habits",
    author: "James Clear",
    tags: ["self-help", "productivity"],
    status: "completed",
    createdAt: "2024-01-15",
    notes:
      "The 1% rule changed how I think about improvement. One of the most practical books I've read.",
  },
  {
    id: "2",
    title: "The Pragmatic Programmer",
    author: "David Thomas",
    tags: ["programming", "career"],
    status: "reading",
    createdAt: "2024-02-20",
  },
  {
    id: "3",
    title: "Deep Work",
    author: "Cal Newport",
    tags: ["productivity", "focus"],
    status: "want-to-read",
    createdAt: "2024-03-05",
  },
  {
    id: "4",
    title: "Project Hail Mary",
    author: "Andy Weir",
    tags: ["sci-fi", "fiction"],
    status: "completed",
    createdAt: "2024-01-28",
    notes:
      "Rocky is one of the greatest fictional characters ever written. Couldn't put it down.",
  },
  {
    id: "5",
    title: "The Mountain Is You",
    author: "Brianna Wiest",
    tags: ["self-help", "psychology"],
    status: "reading",
    createdAt: "2024-03-12",
  },
  {
    id: "6",
    title: "Thinking, Fast and Slow",
    author: "Daniel Kahneman",
    tags: ["psychology", "science"],
    status: "want-to-read",
    createdAt: "2024-02-10",
  },
  {
    id: "7",
    title: "Sapiens",
    author: "Yuval Noah Harari",
    tags: ["history", "science"],
    status: "completed",
    createdAt: "2023-11-20",
    notes:
      "Completely reframed my understanding of human civilization and where we might be headed.",
  },
  {
    id: "8",
    title: "The Design of Everyday Things",
    author: "Don Norman",
    tags: ["design", "ux"],
    status: "want-to-read",
    createdAt: "2024-03-18",
  },
];

const features = [
  {
    Icon: BookOpen,
    title: "Track Every Book",
    desc: "Organize your reading list by status — want to read, currently reading, or completed.",
    color: "#4F46E5",
  },
  {
    Icon: TrendingUp,
    title: "Reading Analytics",
    desc: "Visualize your reading habits with charts, streaks, and weekly activity summaries.",
    color: "#22C55E",
  },
  {
    Icon: Target,
    title: "Annual Goals",
    desc: "Set a yearly reading target and watch your progress grow one book at a time.",
    color: "#F59E0B",
  },
  {
    Icon: Hash,
    title: "Smart Tagging",
    desc: "Label books by genre, mood, or theme. Filter your library in seconds.",
    color: "#8B5CF6",
  },
  {
    Icon: Edit2,
    title: "Personal Notes",
    desc: "Capture key ideas, highlights, and thoughts for every book you read.",
    color: "#06B6D4",
  },
  {
    Icon: Shield,
    title: "Private & Secure",
    desc: "JWT-authenticated, personal and private. Your reading life stays yours.",
    color: "#EC4899",
  },
];

const statusLabel = (s: BookStatus) =>
  ({
    "want-to-read": "Want to Read",
    reading: "Reading",
    completed: "Completed",
  })[s];
const pal = (id: string) =>
  PALETTES[Number.parseInt(id, 10) % PALETTES.length] ?? PALETTES[0];

// ─── StatusBadge ─────────────────────────────────────────────────────────────
function StatusBadge({ status }: Readonly<{ status: BookStatus }>) {
  const cfg = {
    "want-to-read": "bg-gray-100 text-gray-600 border-gray-200",
    reading: "bg-blue-50 text-blue-600 border-blue-200",
    completed: "bg-green-50 text-green-600 border-green-200",
  };
  return (
    <span
      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${cfg[status]}`}
    >
      {statusLabel(status)}
    </span>
  );
}

export default function Hero() {
  return (
    <>
      {/* Hero */}
      <section className="px-6 md:px-12 pt-20 pb-16 max-w-6xl mx-auto">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          <div className="flex-1 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-indigo-50 border border-indigo-100 text-indigo-600 text-sm font-medium mb-6">
              <Zap className="w-3.5 h-3.5" />
              Your personal reading companion
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-gray-900 leading-[1.1] tracking-tight mb-6">
              A home for every{" "}
              <span
                className="text-transparent bg-clip-text"
                style={{
                  backgroundImage:
                    "linear-gradient(135deg, #4F46E5 0%, #818CF8 100%)",
                }}
              >
                book you love
              </span>
            </h1>
            <p className="text-lg text-gray-500 max-w-xl mx-auto lg:mx-0 mb-8 leading-relaxed">
              Track what you read, discover patterns in your habits, and build a
              library that reflects your intellectual journey.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center lg:justify-start">
              <Link
                href="/register"
                className="flex items-center justify-center gap-2 px-7 py-3.5 bg-indigo-600 text-white text-sm font-bold rounded-xl hover:bg-indigo-700 transition-all shadow-sm hover:shadow-lg hover:-translate-y-0.5"
              >
                Start for free <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/login"
                className="flex items-center justify-center gap-2 px-7 py-3.5 border border-gray-200 text-gray-700 text-sm font-semibold rounded-xl hover:bg-gray-50 transition-all"
              >
                Sign in
              </Link>
            </div>
            <p className="text-xs text-gray-400 mt-4">
              Free forever · No credit card needed
            </p>
          </div>

          {/* Dashboard preview */}
          <div className="flex-1 w-full max-w-sm lg:max-w-none">
            <div
              className="relative rounded-3xl overflow-hidden"
              style={{
                background: "linear-gradient(135deg, #EEF2FF 0%, #F5F3FF 100%)",
              }}
            >
              <div className="p-6">
                <div className="bg-white rounded-2xl shadow-xl border border-gray-100 p-5">
                  <div className="flex items-center gap-2 mb-4">
                    <div className="w-2.5 h-2.5 rounded-full bg-red-300" />
                    <div className="w-2.5 h-2.5 rounded-full bg-yellow-300" />
                    <div className="w-2.5 h-2.5 rounded-full bg-green-300" />
                    <div className="flex-1 bg-gray-100 rounded-full h-3.5 ml-1" />
                  </div>
                  <div className="grid grid-cols-3 gap-2 mb-4">
                    {[
                      ["8", "Total", "#4F46E5"],
                      ["3", "Done", "#22C55E"],
                      ["2", "Reading", "#3B82F6"],
                    ].map(([n, l, c]) => (
                      <div
                        key={l}
                        className="rounded-xl p-3 text-center"
                        style={{ backgroundColor: `${c}10` }}
                      >
                        <div className="text-xl font-bold" style={{ color: c }}>
                          {n}
                        </div>
                        <div className="text-xs text-gray-400 mt-0.5">{l}</div>
                      </div>
                    ))}
                  </div>
                  <div className="space-y-2.5">
                    {SEED_BOOKS.slice(0, 4).map((b) => {
                      const pp = pal(b.id);
                      return (
                        <div
                          key={b.id}
                          className="flex items-center gap-3 px-2 py-1.5 rounded-lg hover:bg-gray-50"
                        >
                          <div
                            className="w-6 h-8 rounded flex items-center justify-center text-white text-xs font-bold shrink-0"
                            style={{
                              background: `linear-gradient(135deg, ${pp.from}, ${pp.to})`,
                            }}
                          >
                            {b.title[0]}
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="text-xs font-semibold text-gray-800 truncate">
                              {b.title}
                            </div>
                            <div className="text-[10px] text-gray-400 truncate">
                              {b.author}
                            </div>
                          </div>
                          <StatusBadge status={b.status} />
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="px-6 md:px-12 py-20 bg-[#F8FAFC]">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-14">
            <h2 className="text-3xl font-bold text-gray-900 tracking-tight mb-4">
              Everything you need to read more intentionally
            </h2>
            <p className="text-gray-500 max-w-lg mx-auto">
              Built for curious minds who want reading to be a meaningful,
              trackable part of their life.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {features.map(({ Icon, title, desc, color }) => (
              <div
                key={title}
                className="bg-white rounded-2xl border border-gray-100 p-6 hover:shadow-md transition-all duration-200 hover:-translate-y-0.5"
              >
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center mb-4"
                  style={{ backgroundColor: `${color}15` }}
                >
                  <Icon className="w-5 h-5" style={{ color }} />
                </div>
                <h3 className="font-semibold text-gray-900 mb-2">{title}</h3>
                <p className="text-sm text-gray-500 leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-6 md:px-12 py-20">
        <div className="max-w-3xl mx-auto">
          <div
            className="rounded-3xl p-12 text-center"
            style={{ background: "linear-gradient(135deg, #4F46E5, #6366F1)" }}
          >
            <h2 className="text-3xl font-bold text-white mb-4 tracking-tight">
              Ready to build your library?
            </h2>
            <p className="text-indigo-200 mb-8 max-w-md mx-auto">
              Join thousands of readers who organize and track their books with
              BookNest.
            </p>
            <Link
              href="/register"
              className="px-8 py-3.5 bg-white text-indigo-600 text-sm font-bold rounded-xl hover:bg-indigo-50 transition-all shadow-lg"
            >
              Create your free account →
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="px-6 md:px-12 py-8 border-t border-gray-100">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded-md bg-indigo-600 flex items-center justify-center">
              <BookOpen className="w-3 h-3 text-white" />
            </div>
            <span className="text-sm font-bold text-gray-900">BookNest</span>
          </div>
          <p className="text-sm text-gray-400">
            © 2024 BookNest. Built for readers, by readers.
          </p>
          <div className="flex items-center gap-5">
            {["Privacy", "Terms", "Support"].map((l) => (
              <button
                key={l}
                className="text-sm text-gray-400 hover:text-gray-600 transition-colors"
              >
                {l}
              </button>
            ))}
          </div>
        </div>
      </footer>
    </>
  );
}
