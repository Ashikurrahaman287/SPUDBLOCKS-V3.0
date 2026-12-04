# SUPABASE SETUP

## Local configuration

Copy `.env.example` to `.env.local` and provide approved values:

- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`
- `SUPABASE_URL`
- `SUPABASE_SERVICE_ROLE_KEY`

Never expose `SUPABASE_SERVICE_ROLE_KEY` to browser code.

## Migration

The initial schema migration is located at:

`supabase/migrations/20261204000000_initial_spudblocks.sql`

Run it in a development Supabase project only after owner approval.

## Provisioning

1. Create or select an approved Supabase project.
2. Configure the environment variables.
3. Apply the migration.
4. Create an initial authenticated administrator.
5. Insert the matching `admin_profiles` record.
6. Verify RLS with anon and authenticated test users.

## Status

Supabase client code and migrations exist, but no project credentials or database migration execution were available for this audit.
