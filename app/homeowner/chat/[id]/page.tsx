"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { useParams } from "next/navigation";
import {
  AlertTriangle,
  ArrowLeft,
  CheckCircle2,
  EyeOff,
  Info,
  Paperclip,
  Send,
  Shield,
  Users,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import { mockMessages, mockIDProfiles } from "@/lib/mock-data";
import { detectContactInfo, maskContactInfo, timeAgo } from "@/lib/utils";
import { createClient } from "@/lib/supabase";
import type { ChatMessage } from "@/lib/types";

const SENDER_STYLES = {
  homeowner: "bg-amber-600 text-white self-end",
  partner: "bg-violet-500 text-white self-end",
  id: "bg-white border border-stone-200 text-stone-800 self-start",
};

const LABEL_STYLES = {
  homeowner: "text-right text-amber-600",
  partner: "text-right text-violet-600",
  id: "text-left text-stone-500",
};

const shortlisted = mockIDProfiles.filter((p) => ["id_001", "id_003"].includes(p.userId));

export default function ChatPage() {
  const params = useParams();
  const requestId = params.id as string;

  const [messages, setMessages] = useState<ChatMessage[]>(mockMessages);
  const [text, setText] = useState("");
  const [flagged, setFlagged] = useState(false);
  const [activeThread, setActiveThread] = useState("id_001");
  const [userId, setUserId] = useState<string | null>(null);
  const bottomRef = useRef<HTMLDivElement>(null);

  // Load real messages and subscribe to realtime updates
  useEffect(() => {
    const supabase = createClient();

    supabase.auth.getUser().then(({ data: { user } }) => {
      if (user) setUserId(user.id);
    });

    supabase
      .from("chat_messages")
      .select("*")
      .eq("request_id", requestId)
      .order("sent_at", { ascending: true })
      .then(({ data }) => {
        if (data?.length) setMessages(data as unknown as ChatMessage[]);
      });

    // Real-time subscription
    const channel = supabase
      .channel(`chat:${requestId}`)
      .on("postgres_changes", {
        event: "INSERT",
        schema: "public",
        table: "chat_messages",
        filter: `request_id=eq.${requestId}`,
      }, (payload) => {
        setMessages((prev) => [...prev, payload.new as unknown as ChatMessage]);
      })
      .subscribe();

    return () => { supabase.removeChannel(channel); };
  }, [requestId]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, activeThread]);

  const threadMessages = messages.filter(
    (m) =>
      m.isSystem ||
      m.senderType === "homeowner" ||
      m.senderType === "partner" ||
      (m.senderType === "id" && m.senderId === activeThread)
  );

  const handleSend = async () => {
    const raw = text.trim();
    if (!raw) return;

    const hasContact = detectContactInfo(raw);
    const masked = maskContactInfo(raw);

    if (hasContact) {
      setFlagged(true);
      setTimeout(() => setFlagged(false), 4000);
    }

    setText("");

    const supabase = createClient();
    const { data: { user } } = await supabase.auth.getUser();

    if (user) {
      // Insert into Supabase — realtime subscription will add it to state
      await supabase.from("chat_messages").insert({
        request_id: requestId,
        sender_id: user.id,
        sender_type: "homeowner",
        sender_alias: "Homeowner",
        content: hasContact ? masked : raw,
        flagged: hasContact,
        flag_reason: hasContact ? "Contact information detected and removed" : null,
      });
    } else {
      // Fallback for prototype (no auth)
      setMessages((m) => [...m, {
        id: `msg_${Date.now()}`,
        requestId,
        senderId: "user_ho_001",
        senderType: "homeowner",
        senderAlias: "Homeowner",
        content: hasContact ? masked : raw,
        flagged: hasContact,
        sentAt: new Date().toISOString(),
      }]);
    }
  };

  const activeID = mockIDProfiles.find((p) => p.userId === activeThread);

  return (
    <div className="flex h-screen flex-col bg-stone-50">
      <Navbar role="homeowner" />

      <div className="flex flex-1 overflow-hidden">
        {/* Sidebar — shortlisted IDs */}
        <div className="hidden w-72 flex-col border-r border-stone-200 bg-white lg:flex">
          <div className="border-b border-stone-100 p-4">
            <h2 className="text-sm font-bold text-stone-900">Shortlisted Designers</h2>
            <p className="text-xs text-stone-400 mt-0.5">RQ-2024-0042</p>
          </div>
          <div className="flex-1 overflow-y-auto p-2">
            {shortlisted.map((id) => (
              <button
                key={id.userId}
                onClick={() => setActiveThread(id.userId)}
                className={`w-full flex items-start gap-3 rounded-xl p-3 text-left transition-all ${
                  activeThread === id.userId
                    ? "bg-amber-50 border border-amber-200"
                    : "hover:bg-stone-50"
                }`}
              >
                <div className="h-10 w-10 shrink-0 rounded-full bg-sky-100 flex items-center justify-center text-sm font-bold text-sky-700">
                  {id.companyName.slice(0, 2).toUpperCase()}
                </div>
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-stone-900 truncate">{id.companyName}</p>
                  <p className="text-xs text-stone-400">★ {id.rating} · {id.yearsExperience}y exp</p>
                  <span className="inline-block mt-1 rounded-full bg-emerald-50 px-2 py-0.5 text-[10px] font-medium text-emerald-700">
                    Shortlisted
                  </span>
                </div>
              </button>
            ))}

            <div className="mt-4 rounded-xl border border-dashed border-stone-200 p-4 text-center">
              <Users className="mx-auto mb-1 h-5 w-5 text-stone-300" />
              <p className="text-xs text-stone-400">Shortlist more designers to chat</p>
              <Link href="/homeowner/quotes/req_001" className="mt-2 block text-xs font-semibold text-amber-600 hover:underline">
                View all quotes →
              </Link>
            </div>
          </div>

          {/* Privacy reminder */}
          <div className="border-t border-stone-100 p-4">
            <div className="flex items-start gap-2 text-xs text-stone-400">
              <Shield className="h-3.5 w-3.5 shrink-0 mt-0.5 text-emerald-500" />
              <span>Your name and contact details are hidden from all designers.</span>
            </div>
          </div>
        </div>

        {/* Chat area */}
        <div className="flex flex-1 flex-col overflow-hidden">
          {/* Chat header */}
          <div className="flex items-center justify-between border-b border-stone-200 bg-white px-4 py-3">
            <div className="flex items-center gap-3">
              <Link href="/homeowner/dashboard" className="btn-ghost p-1.5 lg:hidden">
                <ArrowLeft className="h-4 w-4" />
              </Link>
              <div className="h-9 w-9 rounded-full bg-sky-100 flex items-center justify-center text-sm font-bold text-sky-700">
                {activeID?.companyName.slice(0, 2).toUpperCase()}
              </div>
              <div>
                <p className="text-sm font-bold text-stone-900">{activeID?.companyName}</p>
                <p className="text-xs text-stone-400">RQ-2024-0042 · Shortlisted</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Link href="/homeowner/quotes/req_001" className="btn-ghost text-xs py-1.5">
                View quote
              </Link>
            </div>
          </div>

          {/* Privacy banner */}
          <div className="flex items-center gap-2 border-b border-emerald-100 bg-emerald-50 px-4 py-2 text-xs text-emerald-700">
            <EyeOff className="h-3.5 w-3.5 shrink-0" />
            <span>Your identity is protected. Phone numbers, emails, and external links are automatically removed.</span>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            {threadMessages.map((msg) => {
              if (msg.isSystem) {
                return (
                  <div key={msg.id} className="flex justify-center">
                    <div className="flex items-center gap-1.5 rounded-full bg-stone-100 px-3 py-1.5 text-xs text-stone-500">
                      <Info className="h-3 w-3" />
                      {msg.content}
                    </div>
                  </div>
                );
              }

              const isMine = msg.senderType === "homeowner" || msg.senderType === "partner";

              return (
                <div key={msg.id} className={`flex flex-col gap-1 ${isMine ? "items-end" : "items-start"}`}>
                  <span className={`text-xs ${LABEL_STYLES[msg.senderType]}`}>
                    {msg.senderAlias} · {timeAgo(msg.sentAt)}
                  </span>
                  <div className="max-w-sm sm:max-w-md">
                    <div className={`rounded-2xl px-4 py-2.5 text-sm leading-relaxed ${SENDER_STYLES[msg.senderType]}`}>
                      {msg.content}
                    </div>
                    {msg.flagged && (
                      <div className="mt-1 flex items-center gap-1.5 text-xs text-amber-600">
                        <AlertTriangle className="h-3 w-3" />
                        Contact info detected and removed
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
            <div ref={bottomRef} />
          </div>

          {/* Contact info warning */}
          {flagged && (
            <div className="mx-4 mb-2 flex items-start gap-2 rounded-xl border border-amber-200 bg-amber-50 p-3 text-xs text-amber-700">
              <AlertTriangle className="h-4 w-4 shrink-0 mt-0.5" />
              <div>
                <strong>Contact info removed.</strong> To protect both parties, phone numbers, emails,
                WhatsApp, Telegram, and external links are automatically removed from all messages.
                Please keep all communication on RenoHub.
              </div>
            </div>
          )}

          {/* Input area */}
          <div className="border-t border-stone-200 bg-white p-4">
            <div className="flex items-end gap-2">
              <button className="btn-ghost p-2.5 rounded-xl text-stone-400 hover:text-stone-600">
                <Paperclip className="h-4 w-4" />
              </button>
              <div className="flex-1">
                <textarea
                  rows={1}
                  value={text}
                  onChange={(e) => setText(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" && !e.shiftKey) {
                      e.preventDefault();
                      handleSend();
                    }
                  }}
                  placeholder="Type a message… (phone numbers and emails will be removed)"
                  className="input-field resize-none max-h-32"
                  style={{ height: "auto" }}
                />
              </div>
              <button
                onClick={handleSend}
                disabled={!text.trim()}
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-amber-600 text-white hover:bg-amber-700 disabled:opacity-40 transition-all"
              >
                <Send className="h-4 w-4" />
              </button>
            </div>
            <p className="mt-2 text-center text-[10px] text-stone-300">
              Messages are monitored for contact info. Keep all communication on RenoHub until you formally accept a quote.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
