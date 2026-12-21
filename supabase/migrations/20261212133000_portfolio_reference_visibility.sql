-- Separate public reference visibility from publication and archival.
ALTER TABLE public.portfolio_client_settings
  ADD COLUMN IF NOT EXISTS reference_visible boolean NOT NULL DEFAULT true;

COMMENT ON COLUMN public.portfolio_client_settings.reference_visible IS
  'Controls discovery in public portfolio references independently from publication and lifecycle.';

UPDATE public.portfolio_client_settings
SET reference_visible = false
WHERE slug = 'ecommerce-on';
