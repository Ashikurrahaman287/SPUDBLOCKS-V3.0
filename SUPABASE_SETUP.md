# SUPABASE SETUP

## Local configuration

Copy `.env.example` to `.env.local` and provide approved values:

- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`
- `SUPABASE_URL`
- `SUPABASE_SERVICE_ROLE_KEY`

Never expose `SUPABASE_SERVICE_ROLE_KEY` to browser code.

## Migrations

Database migrations are ordered in `supabase/migrations/`. Apply all pending
migrations to an approved development Supabase project first. The admin
profile hardening migration removes client-side profile writes; provision
administrator profiles only through a trusted database or server-side process.
Do not apply migrations to production without explicit owner approval.

## Provisioning

1. Create or select an approved Supabase project.
2. Configure the environment variables.
3. Apply all pending migrations in order.
4. Create an initial authenticated administrator.
5. Insert the matching `admin_profiles` record.
6. Verify RLS with anon and authenticated test users, including that an
	authenticated user cannot insert or change their own admin profile role.

## Status

Supabase client code and migrations exist, but no project credentials or database migration execution were available for this audit.
