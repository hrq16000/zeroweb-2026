-- The store's read-only inbox is separate from the platform-wide admin inbox.
-- Applying this migration grants no user access. Provision only a verified auth user.
create table public.portfolio_request_readers (
  client_key text not null,
  user_id uuid not null references auth.users(id) on delete cascade,
  granted_at timestamptz not null default now(),
  primary key (client_key, user_id)
);

alter table public.portfolio_request_readers enable row level security;
revoke all on public.portfolio_request_readers from public, anon, authenticated;
grant select, insert, delete on public.portfolio_request_readers to service_role;

-- The server supplies the authenticated user ID. No arbitrary portfolio input.
-- Membership, publication, and row scope are evaluated in one database snapshot.
create function public.read_vidracaria_portfolio_requests(p_user_id uuid)
returns jsonb
language sql
stable
security invoker
set search_path = ''
as $$
  with scope as (
    select f.id
    from public.portfolio_request_readers as reader
    join public.portfolio_client_settings as project
      on project.client_key = reader.client_key
    join public.dynamic_forms as f
      on f.slug = 'portfolio-vidracaria-california'
      and f.status = 'published'
      and f.config_json @> '{"portfolio_managed": true, "client_key": "vidracaria-california"}'::jsonb
    where reader.user_id = p_user_id
      and reader.client_key = 'vidracaria-california'
      and project.slug = 'vidracaria-california'
      and project.project_kind = 'managed'
      and project.lifecycle_status = 'published'
      and project.published is true
  ), requests as (
    select
      lead.created_at,
      lead.metadata_json ->> 'protocol' as protocol,
      left(lead.answers_json ->> 'service', 240) as service,
      left(lead.answers_json ->> 'note', 2000) as note
    from public.dynamic_form_leads as lead
    where lead.form_id in (select id from scope)
      and lead.metadata_json ->> 'client_key' = 'vidracaria-california'
      and lead.metadata_json ->> 'source' = 'portfolio_client'
      and nullif(btrim(lead.metadata_json ->> 'protocol'), '') is not null
    order by lead.created_at desc, lead.id desc
    limit 100
  )
  select jsonb_build_object(
    'allowed', exists (select 1 from scope),
    'requests', coalesce(
      (select jsonb_agg(to_jsonb(requests) order by requests.created_at desc) from requests),
      '[]'::jsonb
    )
  );
$$;

revoke all on function public.read_vidracaria_portfolio_requests(uuid) from public, anon, authenticated;
grant execute on function public.read_vidracaria_portfolio_requests(uuid) to service_role;
