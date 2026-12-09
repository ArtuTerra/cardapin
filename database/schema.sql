-- =============================================================================
-- Cardápio Digital — schema completo (Supabase)
-- =============================================================================
-- Como usar (SQL Editor do Supabase):
-- 1. Cole e execute este arquivo inteiro de uma vez, num projeto limpo.
--    public.profiles é criada antes de public.is_admin(): a função é
--    LANGUAGE sql e o Postgres confere se a tabela existe já na criação.
--    O arquivo é idempotente (CREATE ... IF NOT EXISTS, CREATE OR REPLACE,
--    DROP POLICY/TRIGGER IF EXISTS) e pode rodar de novo no banco que já existe.
-- 2. Depois de todas as tabelas e de is_admin(), o arquivo concede aos papéis
--    anon e authenticated: USAGE no schema public, DML nas tabelas e EXECUTE
--    em is_admin(). O GRANT não substitui o RLS. Sem policy, o comando
--    continua negado. Nenhuma policy deste arquivo foi afrouxada.
-- 3. Em Authentication → Providers → Email: desative "Confirm email" (aula).
-- 4. Cadastre-se pelo app (nasce role = 'usuario').
-- 5. Promova o primeiro admin (substitua o e-mail):
--
--    UPDATE public.profiles
--    SET role = 'admin'
--    WHERE id = (
--      SELECT id FROM auth.users WHERE email = 'seu-email@exemplo.com'
--    );
--
-- Conceito: RLS = regra no banco. Front só esconde UI; o Postgres decide.
-- =============================================================================

-- -----------------------------------------------------------------------------
-- 1) profiles — 1:1 com auth.users
-- role: 'admin' | 'usuario' (PROMPT 2). Cadastro sempre nasce 'usuario'.
-- A tabela vem antes de is_admin(): a função SQL lê public.profiles.
-- -----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.profiles (
  id uuid PRIMARY KEY REFERENCES auth.users (id) ON DELETE CASCADE,
  nome text NOT NULL,
  role text NOT NULL DEFAULT 'usuario'
    CHECK (role IN ('admin', 'usuario')),
  created_at timestamptz NOT NULL DEFAULT now()
);

-- -----------------------------------------------------------------------------
-- 2) Função is_admin() — SECURITY DEFINER
-- Por quê: policies RLS precisam ler profiles sem cair em recursão de policy.
-- search_path fixo evita hijack de schema.
-- -----------------------------------------------------------------------------
CREATE OR REPLACE FUNCTION public.is_admin()
RETURNS boolean
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT EXISTS (
    SELECT 1
    FROM public.profiles
    WHERE id = auth.uid()
      AND role = 'admin'
  );
$$;

-- Trigger: ao cadastrar no Auth, cria o profile automaticamente
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  INSERT INTO public.profiles (id, nome, role)
  VALUES (
    NEW.id,
    COALESCE(NEW.raw_user_meta_data->>'nome', split_part(NEW.email, '@', 1)),
    'usuario'
  );
  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW
  EXECUTE FUNCTION public.handle_new_user();

-- Impede o cliente de se auto-promover a admin.
-- No SQL Editor do Supabase auth.uid() é NULL → promoção manual funciona.
CREATE OR REPLACE FUNCTION public.impedir_mudanca_role()
RETURNS trigger
LANGUAGE plpgsql
AS $$
BEGIN
  IF NEW.role IS DISTINCT FROM OLD.role AND auth.uid() IS NOT NULL THEN
    RAISE EXCEPTION 'Você não pode alterar o próprio role. Peça promoção via SQL Editor.';
  END IF;
  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS trg_impedir_mudanca_role ON public.profiles;
CREATE TRIGGER trg_impedir_mudanca_role
  BEFORE UPDATE ON public.profiles
  FOR EACH ROW
  EXECUTE FUNCTION public.impedir_mudanca_role();

ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "profiles_select_own" ON public.profiles;
CREATE POLICY "profiles_select_own"
  ON public.profiles FOR SELECT
  TO authenticated
  USING (id = auth.uid());

DROP POLICY IF EXISTS "profiles_update_own" ON public.profiles;
CREATE POLICY "profiles_update_own"
  ON public.profiles FOR UPDATE
  TO authenticated
  USING (id = auth.uid())
  WITH CHECK (id = auth.uid());

-- Sem policy de INSERT/DELETE no cliente: só o trigger (e o SQL Editor) mexe.

-- -----------------------------------------------------------------------------
-- 3) categorias — grupos do cardápio da mesa
-- -----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.categorias (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  nome text NOT NULL,
  descricao text,
  icone text,
  ordem integer NOT NULL DEFAULT 0,
  ativo boolean NOT NULL DEFAULT true,
  created_at timestamptz NOT NULL DEFAULT now(),
  CONSTRAINT categorias_icone_check CHECK (
    icone IS NULL OR icone IN (
      'prato', 'entrada', 'bebida', 'sobremesa', 'estrela',
      'carne', 'peixe', 'folha', 'pizza', 'cafe'
    )
  )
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

CREATE INDEX IF NOT EXISTS idx_categorias_ordem
  ON public.categorias (ordem);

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

-- -----------------------------------------------------------------------------
-- 4) itens_cardapio — CRUD do admin; cliente só vê ativos
-- -----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.itens_cardapio (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  nome text NOT NULL,
  descricao text,
  preco numeric(10, 2) NOT NULL CHECK (preco >= 0),
  ativo boolean NOT NULL DEFAULT true,
  categoria_id uuid REFERENCES public.categorias (id) ON DELETE SET NULL,
  foto_url text,
  novo boolean NOT NULL DEFAULT false,
  created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE public.itens_cardapio
  ADD COLUMN IF NOT EXISTS categoria_id uuid REFERENCES public.categorias (id) ON DELETE SET NULL;

ALTER TABLE public.itens_cardapio
  ADD COLUMN IF NOT EXISTS foto_url text;

ALTER TABLE public.itens_cardapio
  ADD COLUMN IF NOT EXISTS novo boolean NOT NULL DEFAULT false;

CREATE INDEX IF NOT EXISTS idx_itens_cardapio_categoria
  ON public.itens_cardapio (categoria_id);

ALTER TABLE public.itens_cardapio ENABLE ROW LEVEL SECURITY;

-- Anônimo: só itens ativos (cardápio da mesa)
DROP POLICY IF EXISTS "itens_select_anon_ativos" ON public.itens_cardapio;
CREATE POLICY "itens_select_anon_ativos"
  ON public.itens_cardapio FOR SELECT
  TO anon
  USING (ativo = true);

-- Autenticado: vê todos (admin gerencia inativos também)
DROP POLICY IF EXISTS "itens_select_auth" ON public.itens_cardapio;
CREATE POLICY "itens_select_auth"
  ON public.itens_cardapio FOR SELECT
  TO authenticated
  USING (true);

DROP POLICY IF EXISTS "itens_insert_admin" ON public.itens_cardapio;
CREATE POLICY "itens_insert_admin"
  ON public.itens_cardapio FOR INSERT
  TO authenticated
  WITH CHECK (public.is_admin());

DROP POLICY IF EXISTS "itens_update_admin" ON public.itens_cardapio;
CREATE POLICY "itens_update_admin"
  ON public.itens_cardapio FOR UPDATE
  TO authenticated
  USING (public.is_admin())
  WITH CHECK (public.is_admin());

DROP POLICY IF EXISTS "itens_delete_admin" ON public.itens_cardapio;
CREATE POLICY "itens_delete_admin"
  ON public.itens_cardapio FOR DELETE
  TO authenticated
  USING (public.is_admin());

-- -----------------------------------------------------------------------------
-- 4) pedidos — cliente cria; equipe lê/atualiza
-- -----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.pedidos (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  mesa text NOT NULL,
  status text NOT NULL DEFAULT 'pendente'
    CHECK (status IN ('pendente', 'atendido')),
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_pedidos_status_created
  ON public.pedidos (status, created_at);

ALTER TABLE public.pedidos ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "pedidos_select_auth" ON public.pedidos;
CREATE POLICY "pedidos_select_auth"
  ON public.pedidos FOR SELECT
  TO authenticated
  USING (true);

-- Mesa (anon) e equipe podem criar pedido
DROP POLICY IF EXISTS "pedidos_insert_all" ON public.pedidos;
CREATE POLICY "pedidos_insert_all"
  ON public.pedidos FOR INSERT
  TO anon, authenticated
  WITH CHECK (true);

DROP POLICY IF EXISTS "pedidos_update_auth" ON public.pedidos;
CREATE POLICY "pedidos_update_auth"
  ON public.pedidos FOR UPDATE
  TO authenticated
  USING (true)
  WITH CHECK (true);

-- -----------------------------------------------------------------------------
-- 5) itens_pedido — 1:N com pedidos (histórico de preço)
-- -----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.itens_pedido (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  pedido_id uuid NOT NULL REFERENCES public.pedidos (id) ON DELETE CASCADE,
  item_cardapio_id uuid NOT NULL REFERENCES public.itens_cardapio (id) ON DELETE RESTRICT,
  quantidade integer NOT NULL CHECK (quantidade > 0),
  preco_unitario numeric(10, 2) NOT NULL CHECK (preco_unitario >= 0)
);

CREATE INDEX IF NOT EXISTS idx_itens_pedido_pedido
  ON public.itens_pedido (pedido_id);

ALTER TABLE public.itens_pedido ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "itens_pedido_select_auth" ON public.itens_pedido;
CREATE POLICY "itens_pedido_select_auth"
  ON public.itens_pedido FOR SELECT
  TO authenticated
  USING (true);

DROP POLICY IF EXISTS "itens_pedido_insert_all" ON public.itens_pedido;
CREATE POLICY "itens_pedido_insert_all"
  ON public.itens_pedido FOR INSERT
  TO anon, authenticated
  WITH CHECK (true);

DROP POLICY IF EXISTS "itens_pedido_update_auth" ON public.itens_pedido;
CREATE POLICY "itens_pedido_update_auth"
  ON public.itens_pedido FOR UPDATE
  TO authenticated
  USING (true)
  WITH CHECK (true);

-- -----------------------------------------------------------------------------
-- 6) chamados — "chamar garçom"
-- -----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.chamados (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  mesa text NOT NULL,
  status text NOT NULL DEFAULT 'pendente'
    CHECK (status IN ('pendente', 'atendido')),
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_chamados_status_created
  ON public.chamados (status, created_at);

ALTER TABLE public.chamados ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "chamados_select_auth" ON public.chamados;
CREATE POLICY "chamados_select_auth"
  ON public.chamados FOR SELECT
  TO authenticated
  USING (true);

DROP POLICY IF EXISTS "chamados_insert_all" ON public.chamados;
CREATE POLICY "chamados_insert_all"
  ON public.chamados FOR INSERT
  TO anon, authenticated
  WITH CHECK (true);

DROP POLICY IF EXISTS "chamados_update_auth" ON public.chamados;
CREATE POLICY "chamados_update_auth"
  ON public.chamados FOR UPDATE
  TO authenticated
  USING (true)
  WITH CHECK (true);

-- -----------------------------------------------------------------------------
-- 7) configuracoes — uma linha: nome, logo, banner e cores
-- -----------------------------------------------------------------------------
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

-- -----------------------------------------------------------------------------
-- 8) Privilégios de anon e authenticated
-- Ficam depois de todas as tabelas e de is_admin().
-- O GRANT libera o comando. O RLS acima decide a linha.
-- Repetir estes GRANT não gera erro.
-- -----------------------------------------------------------------------------
GRANT USAGE ON SCHEMA public TO anon, authenticated;
GRANT SELECT, INSERT, UPDATE, DELETE ON ALL TABLES IN SCHEMA public TO anon, authenticated;
GRANT EXECUTE ON FUNCTION public.is_admin() TO anon, authenticated;

-- -----------------------------------------------------------------------------
-- 8) Fotos dos pratos — balde público; gravar só admin
-- -----------------------------------------------------------------------------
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

-- -----------------------------------------------------------------------------
-- 9) Seed opcional de cardápio (útil para testar a mesa antes do CRUD)
-- -----------------------------------------------------------------------------
INSERT INTO public.itens_cardapio (nome, descricao, preco, ativo)
SELECT * FROM (VALUES
  ('X-Burguer', 'Pão, hambúrguer e queijo', 22.90, true),
  ('Batata frita', 'Porção média', 12.00, true),
  ('Refrigerante lata', '350 ml', 6.50, true)
) AS v(nome, descricao, preco, ativo)
WHERE NOT EXISTS (SELECT 1 FROM public.itens_cardapio LIMIT 1);

-- =============================================================================
-- Fim do schema
-- =============================================================================
