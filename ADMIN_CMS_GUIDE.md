# ADMIN CMS GUIDE

## Routes

- `/admin/login`
- `/admin`
- `/admin/inquiries`
- `/admin/articles`
- `/admin/articles/new`

## Authentication

Administrators authenticate through Supabase Auth. The dashboard verifies the authenticated user and matching `admin_profiles` record.

## Content management

The initial article form supports title, slug, excerpt, content, and draft/published/archived status.

Publishing rules require an approved profile and server-side authorization. Public article routes display only published records.

## Provisioning

No administrator account can be provisioned without an approved Supabase project and verified ownership.
