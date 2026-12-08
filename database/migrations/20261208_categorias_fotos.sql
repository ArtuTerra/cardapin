-- Categorias, foto e novidade do cardápio.
-- Rode este arquivo no SQL Editor do projeto que já está no ar.
-- Não apaga item, pedido nem chamado. categoria_id fica nulo nos pratos que já existem.
-- A gravação segue o cardápio: só admin (is_admin()). O cliente lê o que está ativo.

CREATE TABLE IF NOT EXISTS public.categorias (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  nome text NOT NULL,
  descricao text,
  icone text,
  ordem integer NOT NULL DEFAULT 0,
  ativo boolean NOT NULL DEFAULT true,
  created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE public.categorias ADD COLUMN IF NOT EXISTS descricao text;
ALTER TABLE public.categorias ADD COLUMN IF NOT EXISTS icone text;

ALTER TABLE public.categorias DROP CONSTRAINT IF EXISTS categorias_icone_check;
ALTER TABLE public.categorias ADD CONSTRAINT categorias_icone_check CHECK (
  icone IS NULL OR icone IN (
    'prato', 'entrada', 'bebida', 'sobremesa', 'estrela',
    'carne', 'peixe', 'folha', 'pizza', 'cafe'
  )
);

ALTER TABLE public.itens_cardapio
  ADD COLUMN IF NOT EXISTS categoria_id uuid REFERENCES public.categorias (id) ON DELETE SET NULL;

ALTER TABLE public.itens_cardapio
  ADD COLUMN IF NOT EXISTS foto_url text;

ALTER TABLE public.itens_cardapio
  ADD COLUMN IF NOT EXISTS novo boolean NOT NULL DEFAULT false;

CREATE INDEX IF NOT EXISTS idx_categorias_ordem
  ON public.categorias (ordem);

CREATE INDEX IF NOT EXISTS idx_itens_cardapio_categoria
  ON public.itens_cardapio (categoria_id);

ALTER TABLE public.categorias ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "categorias_select_anon_ativas" ON public.categorias;
CREATE POLICY "categorias_select_anon_ativas"
  ON public.categorias FOR SELECT
  TO anon
  USING (ativo = true);

DROP POLICY IF EXISTS "categorias_select_auth" ON public.categorias;
CREATE POLICY "categorias_select_auth"
  ON public.categorias FOR SELECT
  TO authenticated
  USING (true);

DROP POLICY IF EXISTS "categorias_insert_admin" ON public.categorias;
CREATE POLICY "categorias_insert_admin"
  ON public.categorias FOR INSERT
  TO authenticated
  WITH CHECK (public.is_admin());

DROP POLICY IF EXISTS "categorias_update_admin" ON public.categorias;
CREATE POLICY "categorias_update_admin"
  ON public.categorias FOR UPDATE
  TO authenticated
  USING (public.is_admin())
  WITH CHECK (public.is_admin());

DROP POLICY IF EXISTS "categorias_delete_admin" ON public.categorias;
CREATE POLICY "categorias_delete_admin"
  ON public.categorias FOR DELETE
  TO authenticated
  USING (public.is_admin());

GRANT SELECT, INSERT, UPDATE, DELETE ON public.categorias TO anon, authenticated;

-- Balde público de fotos. Leitura aberta; gravar e apagar só o admin.
INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
VALUES (
  'fotos-cardapio',
  'fotos-cardapio',
  true,
  5242880,
  ARRAY['image/jpeg', 'image/png', 'image/webp']
)
ON CONFLICT (id) DO UPDATE
SET
  public = EXCLUDED.public,
  file_size_limit = EXCLUDED.file_size_limit,
  allowed_mime_types = EXCLUDED.allowed_mime_types;

DROP POLICY IF EXISTS "fotos_cardapio_select" ON storage.objects;
CREATE POLICY "fotos_cardapio_select"
  ON storage.objects FOR SELECT
  TO anon, authenticated
  USING (bucket_id = 'fotos-cardapio');

DROP POLICY IF EXISTS "fotos_cardapio_insert_admin" ON storage.objects;
CREATE POLICY "fotos_cardapio_insert_admin"
  ON storage.objects FOR INSERT
  TO authenticated
  WITH CHECK (bucket_id = 'fotos-cardapio' AND public.is_admin());

DROP POLICY IF EXISTS "fotos_cardapio_update_admin" ON storage.objects;
CREATE POLICY "fotos_cardapio_update_admin"
  ON storage.objects FOR UPDATE
  TO authenticated
  USING (bucket_id = 'fotos-cardapio' AND public.is_admin())
  WITH CHECK (bucket_id = 'fotos-cardapio' AND public.is_admin());

DROP POLICY IF EXISTS "fotos_cardapio_delete_admin" ON storage.objects;
CREATE POLICY "fotos_cardapio_delete_admin"
  ON storage.objects FOR DELETE
  TO authenticated
  USING (bucket_id = 'fotos-cardapio' AND public.is_admin());
