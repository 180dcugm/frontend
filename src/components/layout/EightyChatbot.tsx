"use client";

import { useState, useRef, useEffect } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { motion, AnimatePresence } from "motion/react";
import {
  ArrowRight,
  X,
  Send,
  Loader2,
  ChevronLeft,
  ChevronRight,
  RotateCcw,
} from "lucide-react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { CONSULTING_QUESTIONS, EIGHTY_TOPICS } from "@/config/Eighty";
import { useEightyChat } from "@/hooks/useEightyChat";
import { ConsultingWelcome } from "./eighty/ConsultingPanel";

// Starter menu shown when the chat has no messages yet.
const topicImages = {
  client: "/img/ai-eighty/card-client.webp",
  registration: "/img/ai-eighty/card-registration.webp",
  store: "/img/ai-eighty/card-store.webp",
} as const;

const TOPICS = [
  ...EIGHTY_TOPICS.map((topic) => ({ ...topic, image: topicImages[topic.id] })),
  {
    id: "consulting",
    label: "Consulting",
    description: "Case-solving, research & BCC preparation",
    image: "/img/ai-eighty/card-consulting.webp",
    questions: CONSULTING_QUESTIONS,
  },
];

export default function EightyChatbot() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const [activeTopic, setActiveTopic] = useState<string | null>(null);
  const [showTopics, setShowTopics] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLElement>(null);
  const launcherRef = useRef<HTMLButtonElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const restoreFocusRef = useRef(false);

  // Check excluded routes (but do NOT return early before hooks)
  const excludedRoutes = ["/login", "/form", "/oprec"];
  const isExcluded = excludedRoutes.some((route) => pathname?.startsWith(route));
  const chat = useEightyChat(!isExcluded);
  const { mode, messages, input, setInput, isLoading, isReady } = chat;

  useEffect(() => {
    if (!isOpen) {
      if (restoreFocusRef.current) launcherRef.current?.focus();
      restoreFocusRef.current = false;
      return;
    }
    if (isExcluded) return;
    restoreFocusRef.current = true;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIsOpen(false);
      if (event.key !== "Tab") return;
      const elements = panelRef.current?.querySelectorAll<HTMLElement>(
        "button:not([disabled]), a[href], input:not([disabled])"
      );
      if (!elements?.length) return;
      const first = elements[0];
      const last = elements[elements.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [isOpen, isExcluded]);

  useEffect(() => {
    if (!isOpen) return;
    if (showTopics || messages.length === 0) {
      scrollRef.current?.scrollTo({ top: 0, behavior: "auto" });
      return;
    }
    scrollRef.current?.scrollTo({
      top: scrollRef.current.scrollHeight,
      behavior: isLoading ? "auto" : "smooth",
    });
  }, [messages, isOpen, isLoading, showTopics, mode, activeTopic]);

  // Now safe to do conditional return AFTER all hooks
  if (isExcluded) return null;

  const resetChat = () => {
    chat.resetChat();
    setActiveTopic(null);
    setShowTopics(false);
  };

  const sendMessage = (text: string) => {
    if (!text.trim() || isLoading || !isReady) return;
    setActiveTopic(null);
    setShowTopics(false);
    void chat.sendMessage(text);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    sendMessage(input);
  };

  return (
    <>
      {/* Floating Action Button */}
      <AnimatePresence>
        {!isOpen && (
          <motion.button
            ref={launcherRef}
            type="button"
            aria-label="Ask Eighty"
            aria-haspopup="dialog"
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0, opacity: 0 }}
            onClick={() => setIsOpen(true)}
            className="fixed bottom-6 right-6 z-50 flex items-center gap-2.5 h-[56px] sm:h-[64px] pl-3 pr-5 bg-[#202020] rounded-[25px] shadow-[1px_4px_4px_3px_rgba(88,185,209,0.25)] hover:brightness-110 transition-all focus:outline-none"
          >
            <img
              src="/img/mascot/mascot-happy.webp"
              alt="Eighty"
              className="w-[48px] h-[32px] sm:w-[53px] sm:h-[35px] object-contain pointer-events-none select-none"
            />
            <span className="font-avenir-regular text-[16px] sm:text-[18px] text-[#5fbc2e] whitespace-nowrap leading-none">
              Ask Eighty
            </span>
          </motion.button>
        )}
      </AnimatePresence>

      {/* Sidebar Chat */}
      <AnimatePresence>
        {isOpen && (
          <>
            {/* Backdrop and focus containment keep the assistant usable with a keyboard. */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
              aria-hidden="true"
              className="fixed inset-0 z-[60] bg-black/40 backdrop-blur-sm md:bg-black/20 md:backdrop-blur-none"
            />

            <motion.aside
              ref={panelRef}
              role="dialog"
              aria-modal="true"
              aria-labelledby="eighty-title"
              initial={{ x: "100%", opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: "100%", opacity: 0 }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="fixed top-0 right-0 z-[70] flex h-dvh w-full flex-col overflow-hidden border-l border-[#4d4d4d] bg-[#202020] text-[#f4f4f4] shadow-2xl md:w-[480px]"
            >
              {/* Header */}
              <div className="relative z-10 flex h-[84px] items-center justify-between border-b border-[#4d4d4d] bg-[#202020] pl-4 pr-5">
                <div className="flex items-center gap-2">
                  <img
                    src="/img/mascot/mascot-work.webp"
                    alt="Eighty Mascot"
                    className="w-[87px] h-[55px] object-contain shrink-0 pointer-events-none select-none"
                  />
                  <div>
                    <h2
                      id="eighty-title"
                      className="font-avenir-black text-[25px] leading-[0.95] tracking-[-0.02em] text-[#77ba47]"
                    >
                      Eighty
                    </h2>
                    <p className="font-avenir-regular mt-2 text-[11.5px] leading-[0.95] tracking-[-0.02em] text-[#c2c2c2]">
                      {mode === "consulting"
                        ? "Your 180DC UGM consulting peer"
                        : "Your 180DC UGM Assistant"}
                    </p>
                  </div>
                </div>
                <div className="flex items-center">
                  {messages.length > 0 && (
                    <button
                      type="button"
                      onClick={resetChat}
                      aria-label="Start a new chat"
                      title="Start a new chat"
                      className="rounded-full p-2 text-[#c2c2c2] transition-colors hover:bg-white/10 hover:text-white"
                    >
                      <RotateCcw className="h-4 w-4" />
                    </button>
                  )}
                  <button
                    ref={closeRef}
                    type="button"
                    aria-label="Close Eighty"
                    onClick={() => setIsOpen(false)}
                    className="rounded-full p-2 text-[#c2c2c2] transition-colors hover:bg-white/10 hover:text-white"
                  >
                    <X className="h-5 w-5" />
                  </button>
                </div>
              </div>

              {(mode === "consulting" || (messages.length > 0 && !showTopics)) && (
                <div className="relative z-10 flex items-center justify-between gap-3 border-b border-[#4d4d4d]/60 bg-[#202020] px-5 py-3">
                  <button
                    type="button"
                    onClick={() => {
                      chat.changeMode("general");
                      setActiveTopic(null);
                      setShowTopics(true);
                    }}
                    className="font-avenir-regular flex items-center gap-1.5 text-xs text-[#c2c2c2] transition-colors hover:text-[#77BA47]"
                  >
                    <ChevronLeft aria-hidden="true" className="size-4" /> All topics
                  </button>
                  <span className="font-avenir-regular text-xs text-[#77ba47]">
                    {mode === "consulting" ? "Consulting · Preview" : "180DC UGM"}
                  </span>
                </div>
              )}

              {/* Chat Messages & Watermark Background */}
              <div className="relative min-h-0 flex-1 overflow-hidden bg-[#202020]">
                <img
                  src="/img/ai-eighty/chat-bg.webp"
                  alt=""
                  aria-hidden="true"
                  className="pointer-events-none select-none absolute -left-[120px] top-[18%] w-[280px] opacity-[0.04] blur-[3px] rotate-[17.55deg]"
                />
                <img
                  src="/img/ai-eighty/chat-bg.webp"
                  alt=""
                  aria-hidden="true"
                  className="pointer-events-none select-none absolute -right-[90px] bottom-[10%] w-[320px] opacity-[0.04] blur-[3px] rotate-[-20.27deg]"
                />

                <div
                  ref={scrollRef}
                  className={`relative z-10 h-full space-y-6 overflow-y-auto overscroll-contain py-6 ${
                    !showTopics && messages.length > 0 ? "px-3.5" : "px-6"
                  }`}
                  data-lenis-prevent
                >
                  {mode === "consulting" && messages.length === 0 && (
                    <ConsultingWelcome onQuestion={sendMessage} />
                  )}

                  {mode === "general" && (messages.length === 0 || showTopics) && (
                    <div className="space-y-6">
                      <div className="flex flex-col items-center text-center pt-2 pb-1">
                        <img
                          src="/img/mascot/mascot-waving.webp"
                          alt="Eighty Waving"
                          className="w-[126px] h-[84px] object-contain pointer-events-none select-none mb-3"
                        />
                        <h4 className="text-[26px] leading-[0.95] tracking-[-0.02em] text-[#f4f4f4] mb-3">
                          <span className="font-avenir-book">Hi, I&apos;m</span>
                          <span className="font-avenir-black"> Eighty!</span>
                        </h4>
                        <p className="font-avenir-book text-[14px] leading-[1.2] tracking-[-0.02em] text-[#f4f4f4] max-w-[315px]">
                          Find your way around 180DC UGM, or explore your next consulting case with me
                        </p>
                      </div>

                      {/* Starter menu: topics, then example questions */}
                      {showTopics && messages.length > 0 && (
                        <button
                          type="button"
                          onClick={() => {
                            setActiveTopic(null);
                            setShowTopics(false);
                          }}
                          className="font-avenir-regular flex w-full items-center justify-between gap-2 rounded-full border border-[#77BA47]/40 px-5 py-3 text-sm text-[#77BA47] transition-colors hover:border-[#77BA47]"
                        >
                          Continue your conversation{" "}
                          <ChevronRight aria-hidden="true" className="size-4" />
                        </button>
                      )}

                      <AnimatePresence mode="wait">
                        {activeTopic === null ? (
                          <motion.div
                            key="topics"
                            initial={{ opacity: 0, y: 8 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -8 }}
                            transition={{ duration: 0.15 }}
                            className="grid grid-cols-2 gap-3.5 pt-2"
                          >
                            {TOPICS.map((topic) => (
                              <button
                                type="button"
                                key={topic.id}
                                disabled={!isReady}
                                onClick={() => {
                                  if (topic.id === "consulting") {
                                    chat.changeMode("consulting");
                                    setActiveTopic(null);
                                    setShowTopics(false);
                                  } else {
                                    setActiveTopic(topic.id);
                                  }
                                }}
                                className="group flex flex-col overflow-hidden rounded-[18px] bg-[#c2c2c2] text-left transition-all hover:bg-[#d2d2d2] focus:outline-none focus:ring-2 focus:ring-[#77ba47] disabled:opacity-50"
                              >
                                <div className="relative w-full aspect-[538/264] overflow-hidden bg-[#080808]">
                                  <img
                                    src={topic.image}
                                    alt={topic.label}
                                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                                  />
                                </div>
                                <div className="flex flex-1 flex-col justify-between px-3.5 pt-2.5 pb-3">
                                  <span className="block font-avenir-heavy text-[14px] leading-[1.05] tracking-[-0.02em] text-[#080808]">
                                    {topic.label}
                                  </span>
                                  <div className="mt-1.5 flex items-end justify-between gap-2">
                                    <span className="block font-avenir-book text-[11px] leading-[1.15] tracking-[-0.02em] text-[#202020]">
                                      {topic.description}
                                    </span>
                                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#080808] text-white transition-colors group-hover:bg-[#77ba47] group-hover:text-[#080808]">
                                      <ArrowRight className="h-3.5 w-3.5" />
                                    </span>
                                  </div>
                                </div>
                              </button>
                            ))}
                          </motion.div>
                        ) : (
                          <motion.div
                            key={activeTopic}
                            initial={{ opacity: 0, y: 8 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -8 }}
                            transition={{ duration: 0.15 }}
                            className="space-y-3.5 pt-2"
                          >
                            <button
                              type="button"
                              onClick={() => setActiveTopic(null)}
                              className="flex items-center gap-2 font-avenir-regular text-[14px] tracking-[-0.02em] text-[#f4f4f4] hover:text-[#77BA47] active:text-[#77BA47] transition-colors mb-1"
                            >
                              <ChevronLeft className="w-4 h-4 shrink-0" /> All topics
                            </button>
                            {TOPICS.find((topic) => topic.id === activeTopic)?.questions.map(
                              (question) => (
                                <button
                                  type="button"
                                  key={question}
                                  onClick={() => sendMessage(question)}
                                  disabled={isLoading || !isReady}
                                  className="w-full flex items-center justify-between gap-3 text-left font-avenir-regular text-[13px] leading-[1.2] tracking-[-0.02em] bg-transparent border border-[#4d4d4d] text-[#f4f4f4] hover:border-[#77BA47] hover:text-[#77BA47] active:border-[#77BA47] active:text-[#77BA47] rounded-full px-5 py-3.5 transition-colors disabled:opacity-50"
                                >
                                  <span>{question}</span>
                                  <ChevronRight className="w-4 h-4 shrink-0" />
                                </button>
                              )
                            )}
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  )}

                  {!showTopics && messages.length > 0 && (
                    <div
                      role="log"
                      aria-label="Conversation"
                      aria-live="polite"
                      className="space-y-6"
                    >
                      {messages.map((msg, idx) =>
                        msg.role === "user" ? (
                          <div key={idx} className="flex justify-end pr-3">
                            <div className="relative max-w-[min(258px,78%)] rounded-[10px] rounded-br-none bg-[#77ba47] px-5 py-2.5 text-black shadow-md">
                              <svg
                                viewBox="0 0 12 14"
                                aria-hidden="true"
                                className="pointer-events-none absolute -right-[11px] bottom-0 h-[14px] w-[12px] text-[#77ba47]"
                              >
                                <path d="M0 0 L0 14 L12 14 Z" fill="currentColor" />
                              </svg>
                              <p className="whitespace-pre-wrap text-[12px] m-0 leading-[1.35] tracking-[-0.02em] font-avenir-black">
                                {msg.content}
                              </p>
                            </div>
                          </div>
                        ) : (
                          <div key={idx} className="flex items-end gap-2 pb-[18px]">
                            <img
                              src="/img/mascot/mascot-wink.webp"
                              alt="Eighty"
                              className="w-[114px] h-[76px] -mb-[30px] object-contain shrink-0 pointer-events-none select-none"
                            />
                            <div className="relative max-w-[min(258px,calc(100%-128px))] rounded-[10px] rounded-bl-none bg-[#4d4d4d] px-4 py-2.5 text-gray-100 shadow-md">
                              <svg
                                viewBox="0 0 12 14"
                                aria-hidden="true"
                                className="pointer-events-none absolute -left-[11px] bottom-0 h-[14px] w-[12px] text-[#4d4d4d]"
                              >
                                <path d="M12 0 L12 14 L0 14 Z" fill="currentColor" />
                              </svg>
                              {msg.content ? (
                                <div className="prose prose-invert prose-sm max-w-none text-gray-100 text-[12px] leading-[1.35] tracking-[-0.02em] prose-p:my-1 first:prose-p:mt-0 last:prose-p:mb-0 prose-p:font-avenir-black prose-li:font-avenir-heavy prose-strong:font-avenir-black prose-a:text-green-300 prose-a:underline">
                                  <ReactMarkdown
                                    remarkPlugins={[remarkGfm]}
                                    components={{
                                      a: ({ href, children }) =>
                                        href?.startsWith("/") ? (
                                          <Link href={href} onClick={() => setIsOpen(false)}>
                                            {children}
                                          </Link>
                                        ) : (
                                          <a href={href} target="_blank" rel="noopener noreferrer">
                                            {children}
                                          </a>
                                        ),
                                    }}
                                  >
                                    {msg.content}
                                  </ReactMarkdown>
                                </div>
                              ) : (
                                <span role="status">
                                  <Loader2
                                    aria-hidden="true"
                                    className="h-5 w-5 animate-spin text-[#77ba47]"
                                  />
                                  <span className="sr-only">Eighty is responding…</span>
                                </span>
                              )}
                            </div>
                          </div>
                        )
                      )}
                    </div>
                  )}
                </div>
              </div>

              {/* Input Area */}
              <div className="relative z-10 border-t border-[#4d4d4d] bg-[#202020] px-5 py-5">
                <form onSubmit={handleSubmit} className="relative flex items-center">
                  <input
                    type="text"
                    aria-label="Message Eighty"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    placeholder={
                      mode === "consulting"
                        ? "Ask about consulting or case-solving..."
                        : "Ask about 180DC UGM..."
                    }
                    disabled={isLoading || !isReady}
                    className="w-full font-avenir-book bg-[#202020] border border-[#5a5a5a] text-[#f4f4f4] rounded-full pl-5 pr-14 py-3 focus:outline-none focus:ring-1 focus:ring-[#77ba47] focus:border-[#77ba47] transition-colors disabled:opacity-50 text-[14px] placeholder:text-[#8f8f8f]"
                  />
                  <button
                    type="submit"
                    aria-label="Send message"
                    disabled={!input.trim() || isLoading || !isReady}
                    className="absolute right-2 w-9 h-9 flex items-center justify-center p-0 bg-[#77ba47] text-[#202020] rounded-full hover:bg-[#5e9438] disabled:bg-[#476f2a]/70 disabled:text-[#202020]/70 transition-colors"
                  >
                    <Send className="w-4 h-4 -ml-0.5 mt-0.5" />
                  </button>
                </form>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
