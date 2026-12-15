-- Run once in Supabase SQL editor. Set owner UUID after first login.
create table public.owners (id uuid primary key references auth.users on delete cascade);
create table public.personal (id uuid primary key references auth.users on delete cascade, data jsonb not null, revision bigint not null default 0);
create table public.catalog (id boolean primary key default true check(id), films jsonb not null check(jsonb_typeof(films)='array'));
create table public.events (id bigint generated always as identity primary key, created_at timestamptz default now(), browser uuid not null, kind text not null check(kind in ('visit','roll','saved','watched')), film text check(length(film)<=300), device text check(device in ('mobile','desktop')), member boolean not null default false);
alter table public.owners enable row level security;
alter table public.personal enable row level security;
alter table public.catalog enable row level security;
alter table public.events enable row level security;
create policy owner_self on public.owners for select to authenticated using(id=auth.uid());
create policy personal_self on public.personal for all to authenticated using(id=auth.uid()) with check(id=auth.uid());
create policy catalog_read on public.catalog for select to anon,authenticated using(true);
create policy catalog_owner on public.catalog for all to authenticated using(exists(select 1 from public.owners where id=auth.uid())) with check(exists(select 1 from public.owners where id=auth.uid()));
create policy event_insert on public.events for insert to anon,authenticated with check(true);
revoke all on public.owners,public.personal,public.catalog,public.events from anon,authenticated;
grant select on public.owners to authenticated;
grant select,insert,update,delete on public.personal to authenticated;
grant select on public.catalog to anon,authenticated;
grant insert,update on public.catalog to authenticated;
grant insert on public.events to anon,authenticated;
grant usage on sequence public.events_id_seq to anon,authenticated;
create function public.analytics() returns jsonb language plpgsql security definer set search_path='' as $$
begin
if not exists(select 1 from public.owners where id=auth.uid()) then raise exception 'Forbidden'; end if;
return (select jsonb_build_object('events',count(*),'browsers',count(distinct browser),'rolls',count(*) filter(where kind='roll'),'visits',count(*) filter(where kind='visit'),'saved',count(*) filter(where kind='saved'),'watched',count(*) filter(where kind='watched'),'mobile',count(*) filter(where kind='visit' and device='mobile'),'daily',(select coalesce(jsonb_agg(x),'[]') from (select created_at::date as day,count(*) filter(where kind='roll') as rolls,count(*) filter(where kind='visit') as visits from public.events where created_at>now()-interval '30 days' group by 1 order by 1)x),'films',(select coalesce(jsonb_agg(x),'[]') from (select film,count(*) as rolls from public.events where kind='roll' and created_at>now()-interval '30 days' group by film order by rolls desc limit 10)x)) from public.events where created_at>now()-interval '30 days');
end $$;
revoke all on function public.analytics() from public;
grant execute on function public.analytics() to authenticated;
-- Optional scheduled retention: delete from public.events where created_at < now()-interval '90 days';
create function public.list_accounts() returns table(email text,role text,created_at timestamptz) language plpgsql security definer set search_path='' as $$
begin
if not exists(select 1 from public.owners where id=auth.uid()) then raise exception 'Forbidden'; end if;
return query select u.email::text,case when o.id is null then 'Member' else 'Owner' end,u.created_at from auth.users u left join public.owners o on o.id=u.id order by u.created_at desc;
end $$;
revoke all on function public.list_accounts() from public;
grant execute on function public.list_accounts() to authenticated;
create function public.delete_my_account() returns void language plpgsql security definer set search_path='' as $$
begin
if auth.uid() is null or exists(select 1 from public.owners where id=auth.uid()) then raise exception 'Forbidden'; end if;
delete from auth.users where id=auth.uid();
end $$;
revoke all on function public.delete_my_account() from public;
grant execute on function public.delete_my_account() to authenticated;
