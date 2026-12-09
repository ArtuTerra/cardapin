-- Aparência do restaurante: uma linha só.
-- Rode no SQL Editor. Pode rodar de novo. Não apaga cardápio, pedido nem chamado.
-- O cliente lê. Só o admin grava. Logo e banner usam o balde fotos-cardapio.

CREATE TABLE IF NOT EXISTS public.configuracoes (
  id smallint PRIMARY KEY DEFAULT 1,
  nome_restaurante text,
  logo_url text,
  banner_url text,
  cor_primaria text,
  cor_destaque text,
  cor_fundo text,
  updated_at timestamptz NOT NULL DEFAULT now(),
  CONSTRAINT configuracoes_uma_linha CHECK (id = 1)
);

ALTER TABLE public.configuracoes ADD COLUMN IF NOT EXISTS nome_restaurante text;
ALTER TABLE public.configuracoes ADD COLUMN IF NOT EXISTS logo_url text;
ALTER TABLE public.configuracoes ADD COLUMN IF NOT EXISTS banner_url text;
ALTER TABLE public.configuracoes ADD COLUMN IF NOT EXISTS cor_primaria text;
ALTER TABLE public.configuracoes ADD COLUMN IF NOT EXISTS cor_destaque text;
ALTER TABLE public.configuracoes ADD COLUMN IF NOT EXISTS cor_fundo text;
ALTER TABLE public.configuracoes ADD COLUMN IF NOT EXISTS updated_at timestamptz NOT NULL DEFAULT now();

ALTER TABLE public.configuracoes DROP CONSTRAINT IF EXISTS configuracoes_cor_primaria_hex;
ALTER TABLE public.configuracoes ADD CONSTRAINT configuracoes_cor_primaria_hex
  CHECK (cor_primaria IS NULL OR cor_primaria ~ '^#[0-9A-Fa-f]{6}$');

ALTER TABLE public.configuracoes DROP CONSTRAINT IF EXISTS configuracoes_cor_destaque_hex;
ALTER TABLE public.configuracoes ADD CONSTRAINT configuracoes_cor_destaque_hex
  CHECK (cor_destaque IS NULL OR cor_destaque ~ '^#[0-9A-Fa-f]{6}$');

ALTER TABLE public.configuracoes DROP CONSTRAINT IF EXISTS configuracoes_cor_fundo_hex;
ALTER TABLE public.configuracoes ADD CONSTRAINT configuracoes_cor_fundo_hex
  CHECK (cor_fundo IS NULL OR cor_fundo ~ '^#[0-9A-Fa-f]{6}$');

INSERT INTO public.configuracoes (id)
VALUES (1)
ON CONFLICT (id) DO NOTHING;

ALTER TABLE public.configuracoes ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "configuracoes_select_public" ON public.configuracoes;
CREATE POLICY "configuracoes_select_public"
  ON public.configuracoes FOR SELECT
  TO anon, authenticated
  USING (true);

DROP POLICY IF EXISTS "configuracoes_insert_admin" ON public.configuracoes;
CREATE POLICY "configuracoes_insert_admin"
  ON public.configuracoes FOR INSERT
  TO authenticated
  WITH CHECK (id = 1 AND public.is_admin());

DROP POLICY IF EXISTS "configuracoes_update_admin" ON public.configuracoes;
CREATE POLICY "configuracoes_update_admin"
  ON public.configuracoes FOR UPDATE
  TO authenticated
  USING (public.is_admin())
  WITH CHECK (id = 1 AND public.is_admin());

GRANT SELECT, INSERT, UPDATE ON public.configuracoes TO anon, authenticated;
