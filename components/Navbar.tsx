"use client";
import Link from "next/link";
import { useState } from "react";
import {
  Bell,
  ChevronDown,
  Home,
  LayoutDashboard,
  LogOut,
  Menu,
  MessageSquare,
  Settings,
  Shield,
  X,
} from "lucide-react";
import { cn } from "@/lib/utils";

type NavRole = "guest" | "homeowner" | "id" | "admin";

interface NavbarProps {
  role?: NavRole;
  notificationCount?: number;
}

export default function Navbar({ role = "guest", notificationCount = 0 }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 border-b border-stone-100 bg-white/90 backdrop-blur-md">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-amber-600">
              <Home className="h-4 w-4 text-white" strokeWidth={2.5} />
            </div>
            <span className="text-lg font-bold text-stone-900">
              Reno<span className="text-amber-600">Hub</span>
            </span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden items-center gap-1 md:flex">
            {role === "guest" && (
              <>
                <Link href="/#how-it-works" className="btn-ghost text-sm">How it works</Link>
                <Link href="/#for-ids" className="btn-ghost text-sm">For Designers</Link>
                <Link href="/auth/login" className="btn-secondary ml-2">Log in</Link>
                <Link href="/auth/login?register=true" className="btn-primary ml-1">
                  Get started
                </Link>
              </>
            )}

            {role === "homeowner" && (
              <>
                <Link href="/homeowner/dashboard" className="btn-ghost text-sm flex items-center gap-1.5">
                  <LayoutDashboard className="h-4 w-4" /> Dashboard
                </Link>
                <Link href="/homeowner/chat/req_001" className="btn-ghost text-sm flex items-center gap-1.5">
                  <MessageSquare className="h-4 w-4" /> Messages
                </Link>
                <button className="relative btn-ghost">
                  <Bell className="h-4 w-4" />
                  {notificationCount > 0 && (
                    <span className="absolute -right-0.5 -top-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-amber-600 text-[10px] font-bold text-white">
                      {notificationCount}
                    </span>
                  )}
                </button>
                <div className="relative ml-1">
                  <button
                    onClick={() => setProfileOpen(!profileOpen)}
                    className="flex items-center gap-2 rounded-xl border border-stone-200 bg-white px-3 py-2 text-sm font-medium text-stone-700 hover:bg-stone-50"
                  >
                    <div className="h-6 w-6 rounded-full bg-amber-100 flex items-center justify-center">
                      <span className="text-xs font-bold text-amber-700">H</span>
                    </div>
                    <span className="hidden sm:block">My Account</span>
                    <ChevronDown className="h-3.5 w-3.5 text-stone-400" />
                  </button>
                  {profileOpen && (
                    <div className="absolute right-0 top-full mt-2 w-48 rounded-xl border border-stone-100 bg-white py-1 shadow-lg">
                      <Link href="/homeowner/dashboard" className="flex items-center gap-2 px-4 py-2.5 text-sm text-stone-700 hover:bg-stone-50">
                        <LayoutDashboard className="h-4 w-4 text-stone-400" /> Dashboard
                      </Link>
                      <Link href="#" className="flex items-center gap-2 px-4 py-2.5 text-sm text-stone-700 hover:bg-stone-50">
                        <Settings className="h-4 w-4 text-stone-400" /> Settings
                      </Link>
                      <hr className="my-1 border-stone-100" />
                      <Link href="/auth/login" className="flex items-center gap-2 px-4 py-2.5 text-sm text-rose-600 hover:bg-rose-50">
                        <LogOut className="h-4 w-4" /> Sign out
                      </Link>
                    </div>
                  )}
                </div>
              </>
            )}

            {role === "id" && (
              <>
                <Link href="/id/dashboard" className="btn-ghost text-sm flex items-center gap-1.5">
                  <LayoutDashboard className="h-4 w-4" /> Dashboard
                </Link>
                <Link href="/homeowner/chat/req_001" className="btn-ghost text-sm flex items-center gap-1.5">
                  <MessageSquare className="h-4 w-4" /> Messages
                </Link>
                <button className="relative btn-ghost">
                  <Bell className="h-4 w-4" />
                  {notificationCount > 0 && (
                    <span className="absolute -right-0.5 -top-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-amber-600 text-[10px] font-bold text-white">
                      {notificationCount}
                    </span>
                  )}
                </button>
                <div className="relative ml-1">
                  <button
                    onClick={() => setProfileOpen(!profileOpen)}
                    className="flex items-center gap-2 rounded-xl border border-stone-200 bg-white px-3 py-2 text-sm font-medium text-stone-700 hover:bg-stone-50"
                  >
                    <div className="h-6 w-6 rounded-full bg-sky-100 flex items-center justify-center">
                      <span className="text-xs font-bold text-sky-700">D</span>
                    </div>
                    <span className="hidden sm:block">Studio Account</span>
                    <ChevronDown className="h-3.5 w-3.5 text-stone-400" />
                  </button>
                  {profileOpen && (
                    <div className="absolute right-0 top-full mt-2 w-48 rounded-xl border border-stone-100 bg-white py-1 shadow-lg">
                      <Link href="/id/dashboard" className="flex items-center gap-2 px-4 py-2.5 text-sm text-stone-700 hover:bg-stone-50">
                        <LayoutDashboard className="h-4 w-4 text-stone-400" /> Dashboard
                      </Link>
                      <Link href="#" className="flex items-center gap-2 px-4 py-2.5 text-sm text-stone-700 hover:bg-stone-50">
                        <Settings className="h-4 w-4 text-stone-400" /> Settings
                      </Link>
                      <hr className="my-1 border-stone-100" />
                      <Link href="/auth/login" className="flex items-center gap-2 px-4 py-2.5 text-sm text-rose-600 hover:bg-rose-50">
                        <LogOut className="h-4 w-4" /> Sign out
                      </Link>
                    </div>
                  )}
                </div>
              </>
            )}

            {role === "admin" && (
              <>
                <Link href="/admin/dashboard" className="btn-ghost text-sm flex items-center gap-1.5">
                  <Shield className="h-4 w-4" /> Admin Portal
                </Link>
                <button className="relative btn-ghost">
                  <Bell className="h-4 w-4" />
                  {notificationCount > 0 && (
                    <span className="absolute -right-0.5 -top-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-rose-500 text-[10px] font-bold text-white">
                      {notificationCount}
                    </span>
                  )}
                </button>
                <Link href="/auth/login" className="btn-secondary ml-2 flex items-center gap-1.5">
                  <LogOut className="h-4 w-4" /> Sign out
                </Link>
              </>
            )}
          </div>

          {/* Mobile menu toggle */}
          <button
            className="rounded-lg p-2 text-stone-600 hover:bg-stone-100 md:hidden"
            onClick={() => setMobileOpen(!mobileOpen)}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="border-t border-stone-100 bg-white px-4 py-3 md:hidden">
          {role === "guest" && (
            <div className="flex flex-col gap-1">
              <Link href="/#how-it-works" className="rounded-lg px-3 py-2 text-sm text-stone-700 hover:bg-stone-50">How it works</Link>
              <Link href="/#for-ids" className="rounded-lg px-3 py-2 text-sm text-stone-700 hover:bg-stone-50">For Designers</Link>
              <Link href="/auth/login" className="btn-secondary mt-2">Log in</Link>
              <Link href="/auth/login?register=true" className="btn-primary mt-1">Get started</Link>
            </div>
          )}
          {(role === "homeowner" || role === "id") && (
            <div className="flex flex-col gap-1">
              <Link href={role === "homeowner" ? "/homeowner/dashboard" : "/id/dashboard"} className="rounded-lg px-3 py-2 text-sm text-stone-700 hover:bg-stone-50">Dashboard</Link>
              <Link href="/homeowner/chat/req_001" className="rounded-lg px-3 py-2 text-sm text-stone-700 hover:bg-stone-50">Messages</Link>
              <Link href="/auth/login" className="rounded-lg px-3 py-2 text-sm text-rose-600 hover:bg-rose-50">Sign out</Link>
            </div>
          )}
        </div>
      )}
    </nav>
  );
}
