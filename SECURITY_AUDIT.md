# SECURITY AUDIT

## Completed

- Service-role credentials remain server-only.
- Public action endpoints validate input server-side.
- Supabase RLS migration protects protected tables.
- Administrator routes verify authenticated Supabase users and profile records.
- API and administrative routes are excluded from public indexation.
- Basic contact submission rate limiting is implemented.
- Public contact endpoint returns generic errors.

## Outstanding

- Supabase project credentials were not available.
- RLS has not been executed or tested against an approved database. Apply all
	pending migrations in development and verify anon/authenticated access before
	release.
- The new admin-profile hardening migration has not been applied; verify that
	authenticated users cannot insert or modify their own admin profile role.
- In-memory rate limiting is process-local and not suitable as the only distributed abuse control.
- No approved notification integration exists.
- Dependency and browser security audit require live runtime and production configuration.
