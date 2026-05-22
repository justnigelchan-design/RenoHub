# Supabase Setup — Run Once

Go to: https://supabase.com/dashboard/project/otshvscxoiaxofxdaxpd/sql/new

## Step 1 — Run schema.sql
Paste the contents of `schema.sql` and click Run.

## Step 2 — Run storage.sql
Paste the contents of `storage.sql` and click Run.

## Step 3 — Enable magic link email
Go to: Authentication → Email Templates
The OTP (magic link) template is already enabled by default.

## Step 4 — Set Site URL
Go to: Authentication → URL Configuration
Set Site URL to: http://localhost:3001 (for dev) or your Vercel URL (for prod)
Add redirect URL: http://localhost:3001/auth/callback

Done. The app is now fully wired.
