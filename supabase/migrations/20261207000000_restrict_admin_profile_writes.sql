drop policy if exists "Admins can manage profiles" on public.admin_profiles;

revoke insert, update, delete on public.admin_profiles from anon, authenticated;
grant select on public.admin_profiles to authenticated;

create policy "Users can read own admin profile"
on public.admin_profiles
for select
to authenticated
using (id = auth.uid());