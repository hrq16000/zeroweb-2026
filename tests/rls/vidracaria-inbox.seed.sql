insert into auth.users values ('00000000-0000-0000-0000-000000000001'), ('00000000-0000-0000-0000-000000000002');
insert into public.portfolio_request_readers (client_key,user_id) values
 ('vidracaria-california','00000000-0000-0000-0000-000000000001'),
 ('outro-negocio','00000000-0000-0000-0000-000000000002');
insert into public.portfolio_client_settings values ('vidracaria-california','vidracaria-california','managed','published',true);
insert into public.dynamic_forms values
 (1,'portfolio-vidracaria-california','published','{"portfolio_managed":true,"client_key":"vidracaria-california"}'),
 (2,'portfolio-outro-negocio','published','{"portfolio_managed":true,"client_key":"outro-negocio"}');
insert into public.dynamic_form_leads values
 (1,1,'2026-12-03T14:00:00Z','{"client_key":"vidracaria-california","source":"portfolio_client","protocol":"TEST-VIDRA-01"}','{"service":"Box teste","note":"Medida fictícia 120 cm"}','não serializar'),
 (2,2,'2026-12-03T14:01:00Z','{"client_key":"vidracaria-california","source":"portfolio_client","protocol":"TEST-FROM-ANOTHER-FORM"}','{}',null),
 (3,1,'2026-12-03T14:02:00Z','{"client_key":"outro-negocio","source":"portfolio_client","protocol":"TEST-FROM-ANOTHER-CLIENT"}','{}',null),
 (4,1,'2026-12-03T14:03:00Z','{"client_key":"vidracaria-california","source":"portfolio_client"}','{}',null),
 (5,1,'2026-12-03T14:04:00Z','{"client_key":"vidracaria-california","source":"foreign","protocol":"TEST-FOREIGN-SOURCE"}','{}',null);
