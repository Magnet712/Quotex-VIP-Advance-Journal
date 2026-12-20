-- ============================================================
-- Migration: 024_trial_14days.sql
-- Purpose  : Add admin-only 14-day trial plan_id to pricing_settings
--            to satisfy foreign key constraints on subscriptions
--            and subscription_logs. Disabled (enabled = FALSE) so it
--            never appears for public purchase on /pricing.
-- ============================================================

INSERT INTO public.pricing_settings (id, name, price, currency, discount, enabled)
VALUES ('trial_14days', '14-Day Trial', 0, 'USD', 0, FALSE)
ON CONFLICT (id) DO NOTHING;
