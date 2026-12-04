create table if not public.contact_inquiries (
  id uuid primary key default gen_random_uuid(),
  full_name text not null,
  email text not null,
  company_name text,
  project_type text not null,
  budget_range text,
  message text not null,
  status text not null default 'new' check (status in ('new', 'reviewing', 'responded', 'closed')),
  internal_notes text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not public.admin_profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  role text not null default 'editor' check (role in ('admin', 'editor')),
  display_name text,
  created_at timestamptz not null default now()
);

create table if not public.articles (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  slug text not null unique,
  excerpt text,
  content text not null default '',
  category text,
  status text not null default 'draft' check (status in ('draft', 'published', 'archived')),
  publication_date timestamptz,
  author_id uuid references public.admin_profiles(id),
  meta_title text,
  meta_description text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not public.portfolio_projects (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  slug text not null unique,
  summary text,
  challenge text,
  solution text,
  approach text,
  technologies text[],
  verified_outcome text,
  status text not null default 'draft' check (status in ('draft', 'published', 'archived')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.contact_inquiries enable row level security;
alter table public.admin_profiles enable row level security;
alter table public.articles enable row level security;
alter table public.portfolio_projects enable row level security;

create policy "Public can submit project inquiries"
on public.contact_inquiries
for insert
to anon, authenticated
with check (true);

create policy "Admins can manage inquiries"
on public.contact_inquiries
for all
to authenticated
using (
  exists (
    select 1 from public.admin_profiles
    where id = auth.uid() and role in ('admin', 'editor')
  )
)
with check (
  exists (
    select 1 from public.admin_profiles
    where id = auth.uid() and role in ('admin', 'editor')
  )
);

create policy "Admins can manage profiles"
on public.admin_profiles
for all
to authenticated
using (id = auth.uid())
with check (id = auth.uid());

create policy "Public can read published articles"
on public.articles
for select
to anon, authenticated
using (status = 'published');

create policy "Admins can manage articles"
on public.articles
for all
to authenticated
using (
  exists (
    select 1 from public.admin_profiles
    where id = auth.uid() and role in ('admin', 'editor')
  )
)
with check (
  exists (
    select 1 from public.admin_profiles
    where id = auth.uid() and role in ('admin', 'editor')
  )
);

create policy "Public can read published projects"
on public.portfolio_projects
for select
to anon, authenticated
using (status = 'published');

create policy "Admins can manage projects"
on public.portfolio_projects
for all
to authenticated
using (
  exists (
    select 1 from public.admin_profiles
    where id = auth.uid() and role in ('admin', 'editor')
  )
)
with check (
  exists (
    select 1 from public.admin_profiles
    where id = auth.uid() and role in ('admin', 'editor')
  )
);
