-- Stop giving every new Supabase account a growtick.in role.
--
-- auth.users is shared with academy.growtick.in and hr.growtick.in, both of which
-- let people create accounts. handle_new_user() gave each of them a 'viewer'
-- profile, and a viewer who enrols 2FA (any signed-in user can, via the public
-- auth API) passes has_role('owner','editor','viewer') and can read leads,
-- events and content.
--
-- Invites (/api/admin/users) already upsert the profile with an explicit role,
-- so the trigger is not needed. Accounts without a profile row have no access
-- (has_role() is false; the admin UI shows its "no profile" screen).

drop trigger if exists on_auth_user_created on auth.users;
drop function if exists public.handle_new_user();

-- Remove viewer profiles that were auto-created for academy learners / HR
-- employees and never deliberately invited. (Guarded: those tables only exist
-- in the shared production project.)
do $$
declare
  others text := '';
begin
  if to_regclass('public.academy_profiles') is not null then
    others := others || ' or exists (select 1 from public.academy_profiles a where a.id = p.id)';
  end if;
  if to_regclass('public.hr_employees') is not null then
    others := others || ' or exists (select 1 from public.hr_employees h where h.id = p.id)';
  end if;
  if others = '' then
    return;  -- fresh/local database: nothing to clean up
  end if;
  execute 'delete from public.profiles p
           where p.role = ''viewer''
             and not exists (select 1 from public.activity_log l
                             where l.action = ''invite'' and l.row_id = p.id::text)
             and (false' || others || ')';
end $$;
