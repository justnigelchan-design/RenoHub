import { createServerClient } from "@supabase/ssr";
import { cookies } from "next/headers";
import { NextRequest, NextResponse } from "next/server";

export async function GET(request: NextRequest) {
  const { searchParams, origin } = new URL(request.url);
  const code = searchParams.get("code");
  const next = searchParams.get("next") ?? "/homeowner/dashboard";
  const type = searchParams.get("type") ?? "homeowner";

  if (code) {
    const cookieStore = cookies();
    const supabase = createServerClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
      {
        cookies: {
          get(name: string) { return cookieStore.get(name)?.value; },
          set(name: string, value: string, options: object) { cookieStore.set({ name, value, ...options }); },
          remove(name: string, options: object) { cookieStore.set({ name, value: "", ...options }); },
        },
      }
    );

    const { data, error } = await supabase.auth.exchangeCodeForSession(code);

    if (!error && data.user) {
      // Ensure profile exists with correct role
      const role = type === "id" ? "id" : "homeowner";
      await supabase.from("profiles").upsert({
        id: data.user.id,
        email: data.user.email!,
        role,
      }, { onConflict: "id", ignoreDuplicates: true });

      const redirect = type === "id" ? "/id/dashboard" : "/homeowner/dashboard";
      return NextResponse.redirect(new URL(redirect, origin));
    }
  }

  return NextResponse.redirect(new URL("/auth/login?error=auth_failed", origin));
}
