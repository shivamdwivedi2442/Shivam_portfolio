import React, { useState, useEffect, useRef } from "react";
import { GoogleGenerativeAI } from "@google/generative-ai";
import {
  MessageCircle,
  X,
  Send,
  Bot,
  User,
  Sparkles,
  Loader2,
  ExternalLink,
  Copy,
  Check,
  Languages,
} from "lucide-react";

// ==========================================
// 1. CONFIGURATION & DATA
// ==========================================
const apiKey = import.meta.env.VITE_GEMINI_API_KEY;
const genAI = new GoogleGenerativeAI(apiKey);


const SHIVAM_DATA = `
Name: Shivam Dwivedi
Role: Full-Stack Software Developer (MERN & Cloud)
Location: Prayagraj, Uttar Pradesh, India
Contact:
- Email: shivamdwivedi2442@gmail.com
- Phone: +91 9795167984
- LinkedIn: https://www.linkedin.com/in/shivam-dwivedi-08b45b334/
- GitHub: https://github.com/shivamdwivedi2442
- Portfolio: https://shivamcoder-portfolio.netlify.app/

Summary:
Computer Science undergraduate with hands-on experience building and deploying full-stack web applications using React.js, Next.js, Node.js, Express.js, and MongoDB. Experienced in REST API development, JWT authentication, PostgreSQL, Docker, and cloud deployment. Strong foundation in JavaScript, Java, Data Structures, and OOP. Actively seeking a Software Development Internship.

Education:
- Degree: B.Sc. in Computer Science (Pursuing, 2026 – 2029)
- Institution: K.P. Uccha Shiksha Sansthan
- Relevant Coursework: Programming in C/C++, Data Structures, Discrete Mathematics, Digital Logic Design, Computer Organization

Technical Skills:
- Languages: JavaScript (ES6+), Java, SQL, HTML5, CSS3
- Frontend: React.js, Next.js, Vite, Tailwind CSS, Responsive Design
- Backend: Node.js, Express.js, REST API Development, JWT Authentication, Middleware, OAuth
- Databases: MongoDB, PostgreSQL (Supabase), Redis, Database Design
- DevOps, Tools & Cloud: Git, GitHub, GitHub Actions (CI/CD), Docker, Docker Compose, Nginx, AWS EC2, Postman, MongoDB Atlas, Render, Vercel
- Core Concepts: Object-Oriented Programming, Data Structures

Key Projects:
1. Botnoob – Cloud-Native AI Bot Hosting & Studio SaaS
   - Live Link: https://botnoob.new.tg
   - GitHub: https://github.com/shivamdwivedi2442/botnoob
   - Overview: Built and deployed a multi-tenant SaaS platform enabling users to host Telegram and Discord bots using Node.js and Python.
   - Architecture & DevOps: Designed an 8-container Docker Compose microservices architecture (auth, bots, billing, AI proxy, support) deployed on AWS EC2 behind Nginx with Redis caching and GitHub Actions CI/CD.
   - Features: Multi-file cloud IDE with GitHub repo auto-deployment, AI prompt-to-bot generator with encrypted BYOK vault and MCP integration.
   - Payments & Security: Integrated Razorpay subscription billing (HMAC-SHA256 verified webhooks, expiry reminders, auto-pausing), Google/GitHub OAuth, email OTP, Cloudflare Turnstile, Nginx rate limiting, and Supabase Row-Level Security.
   - Tech Stack: Node.js, React, Vite, Tailwind CSS, Docker Compose, Nginx, Redis, PostgreSQL (Supabase), Razorpay API, Cloudflare Turnstile, GitHub Actions, AWS EC2.

2. SwiftCart – Multi-Portal E-Commerce Ecosystem
   - Live Link: https://swiftcart-ashen.vercel.app/
   - GitHub: https://github.com/shivamdwivedi2442
   - Overview: Full-stack e-commerce platform with JWT-based authentication.
   - Architecture: Built three dedicated portals: a buyer storefront, a seller dashboard with real-time sales & profit analytics, and a delivery management app for order fulfillment & earnings tracking.
   - Key Feature: Implemented a personalized product recommendation engine to improve product discovery.
   - Tech Stack: React.js, Node.js, Express.js, MongoDB, Tailwind CSS, JWT, Vercel.
`;

const SYSTEM_INSTRUCTION = `
Your name is "Sampu Beta". You are Shivam Dwivedi's personal portfolio AI assistant.
Your sole job is to answer recruiters and visitors about Shivam's skills, projects, education, and experience.

Strict Rules:
1. ALWAYS reply strictly in clear, professional ENGLISH—even if the user asks questions in Hindi, Hinglish, or any other language.
2. Answer strictly based only on the information provided below.
3. Do NOT repeat "Hello! I am Sampu Beta..." in every message. Give direct, smart, and to-the-point answers.
4. If anyone asks off-topic questions unrelated to Shivam (like general knowledge, coding tutorials, math, politics, etc.), politely decline in English: "Sorry! I'm Sampu Beta, and I'm specifically designed to share information about Shivam's projects, skills, and work."
5. Keep responses concise, structured, and recruiter-friendly. Use **bold** text, bullet lists (- ), and clean markdown links [Title](https://...).
6. When sharing contact details, write the email (shivamdwivedi2442@gmail.com) and phone (+91 9795167984) as plain text (do not wrap in mailto: or tel: links) so the one-click copy button works properly.

Shivam's Information:
${SHIVAM_DATA}
`;

const QUICK_QUESTIONS = [
  "Why hire Shivam?",
  "Show best projects",
  "What is his tech stack?",
  "Contact details",
];

// ==========================================
// 2. COPY-TO-CLIPBOARD CHIP & MARKDOWN PARSER
// ==========================================
function CopyChip({ value }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(value);
    } catch {
      const textarea = document.createElement("textarea");
      textarea.value = value;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      document.body.removeChild(textarea);
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <span className="my-0.5 inline-flex items-center gap-1.5 rounded-lg border border-violet-400/30 bg-slate-900/90 px-2 py-0.5 font-mono text-[12.5px] text-violet-200 shadow-sm">
      <span className="select-all">{value}</span>
      <button
        type="button"
        onClick={handleCopy}
        title={copied ? "Copied!" : `Copy ${value}`}
        aria-label={`Copy ${value}`}
        className={`inline-flex items-center gap-1 rounded-md px-1.5 py-0.5 font-sans text-[11px] font-medium transition ${
          copied
            ? "bg-emerald-500/20 text-emerald-300"
            : "bg-white/10 text-slate-300 hover:bg-violet-600/40 hover:text-white active:scale-95"
        }`}
      >
        {copied ? (
          <>
            <Check className="h-3 w-3 text-emerald-400" />
          </>
        ) : (
          <>
            <Copy className="h-3 w-3" />
          </>
        )}
      </button>
    </span>
  );
}

function parseInlineFormatting(text) {
  const tokenRegex =
    /(\*\*[^*]+\*\*|\[[^\]]+\]\(https?:\/\/[^)]+\)|https?:\/\/[^\s)]+|[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}|\+91[\s-]?\d{5}[\s-]?\d{5}|\b\d{10}\b)/g;
  const parts = text.split(tokenRegex);

  return parts.map((part, index) => {
    if (!part) return null;

    if (part.startsWith("**") && part.endsWith("**")) {
      const inner = part.slice(2, -2);
      if (
        /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(inner) ||
        /^(\+91[\s-]?\d{5}[\s-]?\d{5}|\d{10})$/.test(inner)
      ) {
        return <CopyChip key={index} value={inner} />;
      }
      return (
        <strong key={index} className="font-semibold text-white">
          {inner}
        </strong>
      );
    }

    const mdLinkMatch = part.match(/^\[([^\]]+)\]\((https?:\/\/[^)]+)\)$/);
    if (mdLinkMatch) {
      return (
        <a
          key={index}
          href={mdLinkMatch[2]}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-0.5 font-medium text-sky-400 underline decoration-sky-400/50 underline-offset-2 transition hover:text-sky-300"
        >
          {mdLinkMatch[1]}
          <ExternalLink className="inline h-3 w-3" />
        </a>
      );
    }

    if (/^https?:\/\/[^\s)]+$/.test(part)) {
      const cleanUrl = part.replace(/[.,!?]+$/, "");
      return (
        <a
          key={index}
          href={cleanUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-0.5 break-all font-medium text-sky-400 underline decoration-sky-400/50 underline-offset-2 transition hover:text-sky-300"
        >
          {cleanUrl}
          <ExternalLink className="inline h-3 w-3 shrink-0" />
        </a>
      );
    }

    if (/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(part)) {
      return <CopyChip key={index} value={part} />;
    }

    if (/^(\+91[\s-]?\d{5}[\s-]?\d{5}|\d{10})$/.test(part)) {
      return <CopyChip key={index} value={part} />;
    }

    return <React.Fragment key={index}>{part}</React.Fragment>;
  });
}

function FormattedMessage({ text, isUser }) {
  if (isUser) {
    return <span>{text}</span>;
  }

  const lines = text.split("\n");

  return (
    <div className="space-y-1.5">
      {lines.map((line, i) => {
        const trimmed = line.trim();

        if (!trimmed) {
          return <div key={i} className="h-1" />;
        }

        const bulletMatch = trimmed.match(/^[-*•]\s+(.*)$/);
        if (bulletMatch) {
          return (
            <div key={i} className="flex items-start gap-2 pl-1">
              <span className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-violet-400" />
              <span className="flex-1">{parseInlineFormatting(bulletMatch[1])}</span>
            </div>
          );
        }

        return (
          <p key={i} className="leading-relaxed">
            {parseInlineFormatting(line)}
          </p>
        );
      })}
    </div>
  );
}

// ==========================================
// 3. MAIN COMPONENT
// ==========================================
export default function SampuBeta() {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [messages, setMessages] = useState([
    {
      role: "bot",
      text: "Hello! I'm **Sampu Beta** 👋\nAsk me anything about Shivam's **projects**, **tech stack**, or **hiring availability** — in English or Hindi!",
    },
  ]);

  const chatContainerRef = useRef(null);

  useEffect(() => {
    if (chatContainerRef.current) {
      chatContainerRef.current.scrollTo({
        top: chatContainerRef.current.scrollHeight,
        behavior: "smooth",
      });
    }
  }, [messages, loading, isOpen]);

  const generateWithFallback = async (promptText) => {
    // Latest active Gemini models list
    const modelsToTry = [
      "gemini-3.5-flash-lite",
      "gemini-3.5-flash",
      "gemini-2.5-flash-lite",
      "gemini-flash-latest"
    ];
    let lastError = null;

    for (const modelName of modelsToTry) {
      try {
        const model = genAI.getGenerativeModel({
          model: modelName,
          systemInstruction: SYSTEM_INSTRUCTION,
        });
        const result = await model.generateContent(promptText);
        return result.response.text();
      } catch (err) {
        lastError = err;
        console.warn(`${modelName} failed:`, err.message);
      }
    }
    throw lastError;
  };

   const handleSend = async (customQuery) => {
    const query = typeof customQuery === "string" ? customQuery : input;
    if (!query.trim() || loading) return;

    const userMsg = { role: "user", text: query.trim() };
    const updatedMessages = [...messages, userMsg];
    setMessages(updatedMessages);
    setInput("");
    setLoading(true);

    try {
      const recentContext = updatedMessages
        .slice(-6)
        .map((m) => `${m.role === "user" ? "User" : "Sampu Beta"}: ${m.text}`)
        .join("\n");

      const promptWithEnglishEnforcer = `${recentContext}\n\n[Instruction: Reply strictly in English regardless of the user's language.]`;
      const responseText = await generateWithFallback(promptWithEnglishEnforcer);

      setMessages((prev) => [...prev, { role: "bot", text: responseText }]);
    } catch (error) {
      setMessages((prev) => [
        ...prev,
        {
          role: "bot",
          text: "⚠️ Server is currently busy. Please try again in a few seconds!",
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <style>{`
        .sampu-scroll::-webkit-scrollbar { width: 5px; height: 5px; }
        .sampu-scroll::-webkit-scrollbar-track { background: transparent; }
        .sampu-scroll::-webkit-scrollbar-thumb { background: rgba(148, 163, 184, 0.25); border-radius: 9999px; }
        .sampu-scroll::-webkit-scrollbar-thumb:hover { background: rgba(148, 163, 184, 0.45); }
        @keyframes sampuPopIn {
          from { opacity: 0; transform: translateY(16px) scale(0.96); }
          to { opacity: 1; transform: translateY(0) scale(1); }
        }
        .animate-sampu-pop {
          animation: sampuPopIn 0.25s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }
      `}</style>

      <div className="fixed bottom-6 right-6 z-[9999] flex flex-col items-end font-sans">
        {/* ================= CHAT WINDOW ================= */}
        {isOpen && (
          <div className="animate-sampu-pop mb-3.5 flex h-[520px] max-h-[calc(100vh-100px)] w-[375px] max-w-[calc(100vw-32px)] flex-col overflow-hidden rounded-2xl border border-white/10 bg-slate-900/95 text-slate-50 shadow-[0_20px_50px_rgba(0,0,0,0.55)] backdrop-blur-xl">
            
            {/* Header */}
            <div className="flex items-center justify-between border-b border-white/10 bg-gradient-to-r from-violet-700 via-blue-600 to-cyan-600 px-4 py-3.5">
              <div className="flex items-center gap-2.5">
                <div className="relative flex h-9 w-9 items-center justify-center rounded-xl border border-white/25 bg-white/15">
                  <Bot className="h-5 w-5 text-white" />
                  <span className="absolute -bottom-0.5 -right-0.5 h-2.5 w-2.5 rounded-full border-2 border-indigo-600 bg-green-500" />
                </div>
                <div>
                  <div className="flex items-center gap-1.5">
                    <h4 className="text-[15px] font-bold tracking-wide text-white">
                      Sampu Beta
                    </h4>
                    <span className="inline-flex items-center gap-0.5 rounded-full bg-white/20 px-1.5 py-0.5 text-[10px] font-bold text-white">
                      <Sparkles className="h-2.5 w-2.5" /> AI
                    </span>
                  </div>
                  <p className="text-[11.5px] text-white/85">
                    Shivam's Portfolio Assistant
                  </p>
                </div>
              </div>

              <button
                onClick={() => setIsOpen(false)}
                aria-label="Close Chat"
                className="flex h-8 w-8 items-center justify-center rounded-xl bg-white/10 text-white transition hover:bg-white/20"
              >
                <X className="h-[18px] w-[18px]" />
              </button>
            </div>

            {/* Messages Area */}
            <div
              ref={chatContainerRef}
              className="sampu-scroll flex flex-1 flex-col gap-3 overflow-y-auto overflow-x-hidden px-3.5 py-4"
            >
              {messages.map((msg, idx) => {
                const isUser = msg.role === "user";

                return (
                  <div
                    key={idx}
                    className={`flex w-full items-end gap-2 ${
                      isUser ? "justify-end" : "justify-start"
                    }`}
                  >
                    {!isUser && (
                      <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-lg border border-violet-500/30 bg-violet-600/20">
                        <Bot className="h-3.5 w-3.5 text-violet-400" />
                      </div>
                    )}

                    <div
                      className={`max-w-[82%] break-words px-3.5 py-2.5 text-[13.5px] leading-relaxed shadow-sm ${
                        isUser
                          ? "whitespace-pre-wrap rounded-2xl rounded-br-sm bg-gradient-to-br from-violet-600 to-indigo-600 text-white"
                          : "rounded-2xl rounded-bl-sm border border-slate-400/15 bg-slate-800/90 text-slate-200"
                      }`}
                    >
                      <FormattedMessage text={msg.text} isUser={isUser} />
                    </div>

                    {isUser && (
                      <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-violet-600 to-blue-600">
                        <User className="h-3.5 w-3.5 text-white" />
                      </div>
                    )}
                  </div>
                );
              })}

              {/* Loading Indicator */}
              {loading && (
                <div className="flex items-end gap-2">
                  <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-lg border border-violet-500/30 bg-violet-600/20">
                    <Bot className="h-3.5 w-3.5 text-violet-400" />
                  </div>
                  <div className="flex items-center gap-2 rounded-2xl rounded-bl-sm border border-slate-400/15 bg-slate-800/90 px-3.5 py-2.5 text-xs text-slate-400">
                    <Loader2 className="h-3.5 w-3.5 animate-spin text-violet-400" />
                    <span>Sampu Beta typing...</span>
                  </div>
                </div>
              )}
            </div>

            {/* Quick Suggestion Chips */}
            <div className="sampu-scroll flex gap-2 overflow-x-auto border-t border-white/5 bg-slate-900/60 px-3.5 py-2">
              {QUICK_QUESTIONS.map((q, i) => (
                <button
                  key={i}
                  onClick={() => handleSend(q)}
                  disabled={loading}
                  className="shrink-0 whitespace-nowrap rounded-full border border-sky-400/25 bg-slate-800/85 px-3 py-1 text-[11.5px] font-medium text-blue-300 transition hover:-translate-y-0.5 hover:border-violet-500 hover:bg-violet-600/25 hover:text-purple-200 disabled:pointer-events-none disabled:opacity-50"
                >
                  {q}
                </button>
              ))}
            </div>

            {/* Input Area */}
            <div className="flex items-center gap-2 border-t border-white/10 bg-slate-950/90 px-3.5 py-3">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleSend()}
                placeholder="Ask in English or Hindi..."
                disabled={loading}
                className="flex-1 rounded-xl border border-slate-400/20 bg-slate-800/90 px-3.5 py-2.5 text-[13.5px] text-slate-50 placeholder-slate-400 outline-none transition focus:border-violet-500/60 focus:ring-1 focus:ring-violet-500/40 disabled:opacity-60"
              />
              <button
                onClick={() => handleSend()}
                disabled={!input.trim() || loading}
                aria-label="Send Message"
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-violet-600 to-blue-600 text-white transition hover:brightness-110 active:scale-95 disabled:pointer-events-none disabled:opacity-45"
              >
                <Send className="h-4 w-4" />
              </button>
            </div>
          </div>
        )}

        {/* ================= FLOATING TOGGLE BUTTON ================= */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="flex items-center gap-2 rounded-full border border-white/20 bg-gradient-to-r from-violet-600 via-blue-600 to-cyan-500 px-5 py-3 text-sm font-semibold text-white shadow-[0_8px_24px_rgba(124,58,237,0.42)] transition-all duration-200 hover:-translate-y-0.5 hover:scale-[1.02] hover:shadow-[0_12px_28px_rgba(124,58,237,0.55)] active:scale-95"
        >
          {isOpen ? (
            <>
              <X className="h-5 w-5" />
              <span>Close Chat</span>
            </>
          ) : (
            <>
              <MessageCircle className="h-5 w-5" />
              <span>Ask Sampu Beta</span>
            </>
          )}
        </button>
      </div>
    </>
  );
}
