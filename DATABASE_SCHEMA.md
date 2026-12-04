# DATABASE SCHEMA

## Initial tables

- `contact_inquiries`
- `admin_profiles`
- `articles`
- `portfolio_projects`

## Contact inquiries

Stores public project inquiries and administrative status.

Public users may insert inquiries only through the protected server endpoint or an approved RLS policy. Inquiry reads are restricted to administrator profiles.

## Articles

Supports draft, published, and archived content. Public users may select published articles.

## Portfolio projects

Supports draft, published, and archived case studies. Public users may select published projects.

## Security

All tables use RLS. Administrative access requires an `admin_profiles` record and an authenticated Supabase user.

The migration has not been executed because no approved Supabase project credentials were available.
