-- Minimal isolated schema for the Vidraçaria inbox integration check.
set timezone = 'UTC';
create role anon;
create role authenticated;
create role service_role bypassrls;
create schema auth;
create table auth.users (id uuid primary key);
create table public.portfolio_client_settings (
  slug text primary key, client_key text not null, project_kind text, lifecycle_status text, published boolean
);
create table public.dynamic_forms (id integer primary key, slug text, status text, config_json jsonb);
create table public.dynamic_form_leads (
  id integer primary key, form_id integer, created_at timestamptz, metadata_json jsonb, answers_json jsonb, contact_phone text
);
grant select on public.portfolio_client_settings, public.dynamic_forms, public.dynamic_form_leads to service_role;
