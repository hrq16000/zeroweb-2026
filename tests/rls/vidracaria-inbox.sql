-- Run against a disposable PostgreSQL fixture, after the migration.
do $$
declare
  owner_id constant uuid := '00000000-0000-0000-0000-000000000001';
  stranger_id constant uuid := '00000000-0000-0000-0000-000000000002';
  result jsonb;
begin
  if has_function_privilege('anon', 'public.read_vidracaria_portfolio_requests(uuid)', 'execute')
     or has_function_privilege('authenticated', 'public.read_vidracaria_portfolio_requests(uuid)', 'execute')
     or has_table_privilege('authenticated', 'public.portfolio_request_readers', 'insert')
     or has_table_privilege('authenticated', 'public.portfolio_request_readers', 'select')
     or not has_function_privilege('service_role', 'public.read_vidracaria_portfolio_requests(uuid)', 'execute')
  then raise exception 'incorrect privileges'; end if;

  result := public.read_vidracaria_portfolio_requests(owner_id);
  if result <> '{"allowed":true,"requests":[{"protocol":"TEST-VIDRA-01","created_at":"2026-12-03T14:00:00+00:00","service":"Box teste","note":"Medida fictícia 120 cm"}]}'::jsonb
  then raise exception 'wrong inbox: %', result; end if;

  result := public.read_vidracaria_portfolio_requests(stranger_id);
  if result <> '{"allowed":false,"requests":[]}'::jsonb then raise exception 'unrelated user saw requests'; end if;
  if public.read_vidracaria_portfolio_requests(null) <> '{"allowed":false,"requests":[]}'::jsonb
  then raise exception 'null user saw requests'; end if;

  update public.dynamic_forms set status = 'draft' where id = 1;
  if public.read_vidracaria_portfolio_requests(owner_id) <> '{"allowed":false,"requests":[]}'::jsonb
  then raise exception 'draft form exposed requests'; end if;
  update public.dynamic_forms set status = 'published' where id = 1;

  update public.portfolio_client_settings set published = false where slug = 'vidracaria-california';
  if public.read_vidracaria_portfolio_requests(owner_id) <> '{"allowed":false,"requests":[]}'::jsonb
  then raise exception 'unpublished portfolio exposed requests'; end if;
  update public.portfolio_client_settings set published = true where slug = 'vidracaria-california';

  delete from public.portfolio_request_readers where user_id = owner_id;
  if public.read_vidracaria_portfolio_requests(owner_id) <> '{"allowed":false,"requests":[]}'::jsonb
  then raise exception 'revoked reader saw requests'; end if;
end
$$;
