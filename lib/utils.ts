import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat("en-SG", {
    style: "currency",
    currency: "SGD",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
}

export function formatDate(dateStr: string): string {
  return new Date(dateStr).toLocaleDateString("en-SG", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

export function timeAgo(dateStr: string): string {
  const date = new Date(dateStr);
  const now = new Date();
  const seconds = Math.floor((now.getTime() - date.getTime()) / 1000);
  if (seconds < 60) return "just now";
  const minutes = Math.floor(seconds / 60);
  if (minutes < 60) return `${minutes}m ago`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours}h ago`;
  const days = Math.floor(hours / 24);
  if (days < 7) return `${days}d ago`;
  return formatDate(dateStr);
}

export function maskContactInfo(text: string): string {
  return text
    .replace(/\b[689]\d{7}\b/g, "[phone removed]")
    .replace(/\b[\w.+-]+@[\w-]+\.[a-z]{2,}\b/gi, "[email removed]")
    .replace(/\bwa\.me\/\S+/gi, "[link removed]")
    .replace(/\bwhatsapp\b/gi, "[WhatsApp removed]")
    .replace(/\btelegram\b/gi, "[Telegram removed]")
    .replace(/\bt\.me\/\S+/gi, "[link removed]")
    .replace(/\binstagram\b/gi, "[Instagram removed]")
    .replace(/\bwechat\b/gi, "[WeChat removed]")
    .replace(/https?:\/\/[^\s]+/gi, "[link removed]");
}

export function detectContactInfo(text: string): boolean {
  const patterns = [
    /\b[689]\d{7}\b/,
    /\b[\w.+-]+@[\w-]+\.[a-z]{2,}\b/i,
    /\bwhatsapp\b/i,
    /\btelegram\b/i,
    /\binstagram\b/i,
    /\bwechat\b/i,
    /wa\.me\//i,
    /t\.me\//i,
    /https?:\/\//i,
  ];
  return patterns.some((p) => p.test(text));
}
