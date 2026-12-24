-- Usage limits for the AI features, so the project's AI credits can't be drained.
-- Only a hashed visitor key is stored, and rows are removed after two days.
create table if not exists public.ai_usage (
  visitor text not null,
  created_at timestamptz not null default now()
);
create index if not exists ai_usage_visitor_time on public.ai_usage (visitor, created_at);
create index if not exists ai_usage_time on public.ai_usage (created_at);

-- No policies on purpose: browsers can't read or write this table.
alter table public.ai_usage enable row level security;
revoke all on public.ai_usage from anon, authenticated;

create or replace function public.take_ai_quota(
  p_visitor text, p_hourly int, p_daily int, p_total_daily int
) returns text
language plpgsql security definer set search_path = '' as $$
begin
  -- One check at a time, so parallel requests can't slip past the limit
  perform pg_advisory_xact_lock(724001);
  delete from public.ai_usage where created_at < now() - interval '2 days';
  if (select count(*) from public.ai_usage where created_at > now() - interval '1 day') >= p_total_daily then
    return 'total';
  end if;
  if (select count(*) from public.ai_usage where visitor = p_visitor and created_at > now() - interval '1 day') >= p_daily then
    return 'daily';
  end if;
  if (select count(*) from public.ai_usage where visitor = p_visitor and created_at > now() - interval '1 hour') >= p_hourly then
    return 'hourly';
  end if;
  insert into public.ai_usage (visitor) values (p_visitor);
  return 'ok';
end;
$$;

revoke all on function public.take_ai_quota(text, int, int, int) from public, anon, authenticated;
grant execute on function public.take_ai_quota(text, int, int, int) to service_role;
