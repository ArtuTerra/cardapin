import { useState } from 'react'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { useAparencia } from '../contexts/AparenciaContext.jsx'
import {
  CORES_PADRAO,
  contraste,
  hexValido,
  salvarConfiguracao,
} from '../services/configuracoes.js'
import { apagarFoto, enviarFoto, validarFoto } from '../services/fotos.js'

const TEXTO = CORES_PADRAO.texto_sobre_primaria

export default function AdminAparenciaPage() {
  const consulta = useAparencia()
  const queryClient = useQueryClient()
  const dados = consulta.data
  const [base, setBase] = useState(null)
  const [nome, setNome] = useState('')
  const [primaria, setPrimaria] = useState('')
  const [destaque, setDestaque] = useState('')
  const [fundo, setFundo] = useState('')
  const [logoArquivo, setLogoArquivo] = useState(null)
  const [bannerArquivo, setBannerArquivo] = useState(null)
  const [logoPreview, setLogoPreview] = useState('')
  const [bannerPreview, setBannerPreview] = useState('')
  const [tirarLogo, setTirarLogo] = useState(false)
  const [tirarBanner, setTirarBanner] = useState(false)
  const [erro, setErro] = useState('')
  const [ok, setOk] = useState('')

  if (dados && dados !== base) {
    setBase(dados)
    setNome(dados.nome_restaurante ?? '')
    setPrimaria(dados.cor_primaria ?? '')
    setDestaque(dados.cor_destaque ?? '')
    setFundo(dados.cor_fundo ?? '')
    setLogoPreview(dados.logo_url ?? '')
    setBannerPreview(dados.banner_url ?? '')
    setLogoArquivo(null)
    setBannerArquivo(null)
    setTirarLogo(false)
    setTirarBanner(false)
  }

  const salvar = useMutation({
    mutationFn: salvarConfiguracao,
    onSuccess: (gravado) => {
      queryClient.setQueryData(['configuracoes'], gravado)
      setOk('Aparência salva.')
      setErro('')
    },
    onError: () => setErro('Não foi possível salvar a aparência.'),
  })

  function escolher(arquivo, destino) {
    const aviso = validarFoto(arquivo)
    if (aviso) {
      setErro(aviso)
      return
    }
    setErro('')
    const url = URL.createObjectURL(arquivo)
    if (destino === 'logo') {
      setLogoArquivo(arquivo)
      setLogoPreview(url)
      setTirarLogo(false)
    } else {
      setBannerArquivo(arquivo)
      setBannerPreview(url)
      setTirarBanner(false)
    }
  }

  async function aoSalvar(event) {
    event.preventDefault()
    setOk('')
    for (const cor of [primaria, destaque, fundo]) {
      if (cor && !hexValido(cor)) {
        setErro('Use uma cor no formato #RRGGBB ou volte ao padrão.')
        return
      }
    }
    setErro('')
    let logoUrl = tirarLogo ? null : (dados?.logo_url ?? null)
    let bannerUrl = tirarBanner ? null : (dados?.banner_url ?? null)
    try {
      if (logoArquivo) logoUrl = await enviarFoto(logoArquivo)
      if (bannerArquivo) bannerUrl = await enviarFoto(bannerArquivo)
    } catch {
      setErro('Não foi possível enviar a imagem. Nada foi salvo.')
      return
    }
    salvar.mutate({
      nome_restaurante: nome.trim() || null,
      logo_url: logoUrl,
      banner_url: bannerUrl,
      cor_primaria: primaria || null,
      cor_destaque: destaque || null,
      cor_fundo: fundo || null,
    }, {
      onSuccess: () => {
        if (dados?.logo_url && dados.logo_url !== logoUrl) apagarFoto(dados.logo_url).catch(() => {})
        if (dados?.banner_url && dados.banner_url !== bannerUrl) apagarFoto(dados.banner_url).catch(() => {})
      },
    })
  }

  const corBotao = primaria || CORES_PADRAO.cor_primaria
  const corFaixa = destaque || CORES_PADRAO.cor_destaque
  const corFundo = fundo || CORES_PADRAO.cor_fundo
  const avisoBotao = contraste(TEXTO, corBotao) < 4.5
  const avisoFaixa = contraste(TEXTO, corFaixa) < 4.5

  return (
    <main className="min-h-screen bg-mesa px-4 py-10 text-tinta">
      <form onSubmit={aoSalvar} className="mx-auto flex w-full max-w-xl flex-col gap-6">
        <h1 className="font-display text-3xl leading-tight">Aparência</h1>
        {consulta.isPending ? <p role="status">Carregando aparência…</p> : null}
        {consulta.isError ? (
          <div role="alert" className="rounded-2xl bg-papel p-4">
            <p className="text-terracota">Não foi possível carregar a aparência. Rode a migration no Supabase.</p>
            <button type="button" className="btn-acao mt-3" onClick={() => consulta.refetch()}>Tentar novamente</button>
          </div>
        ) : null}
        {!consulta.isPending && !consulta.isError ? (
          <>
            <label className="flex flex-col gap-2 font-medium">
              Nome do restaurante
              <input value={nome} onChange={(e) => setNome(e.target.value)} className="campo" />
            </label>
            <CampoImagem
              titulo="Logo"
              ajuda="Substitui o nome no topo do cardápio. Sem logo, usamos o nome e, se ele estiver vazio, CardapIn."
              preview={logoPreview}
              onArquivo={(arquivo) => escolher(arquivo, 'logo')}
              onRemover={() => { setLogoArquivo(null); setLogoPreview(''); setTirarLogo(true) }}
            />
            <CampoImagem
              titulo="Imagem da faixa"
              ajuda="Foto larga atrás do título da categoria. Sem imagem, a faixa fica na cor de destaque."
              preview={bannerPreview}
              larga
              onArquivo={(arquivo) => escolher(arquivo, 'banner')}
              onRemover={() => { setBannerArquivo(null); setBannerPreview(''); setTirarBanner(true) }}
            />
            <fieldset className="flex flex-col gap-4 rounded-2xl bg-papel p-4">
              <legend className="px-1 font-medium">Cores</legend>
              <CorCampo id="cor-primaria" rotulo="Cor principal" valor={primaria} padrao={CORES_PADRAO.cor_primaria} onChange={setPrimaria} />
              <CorCampo id="cor-destaque" rotulo="Cor da faixa" valor={destaque} padrao={CORES_PADRAO.cor_destaque} onChange={setDestaque} />
              <CorCampo id="cor-fundo" rotulo="Cor de fundo" valor={fundo} padrao={CORES_PADRAO.cor_fundo} onChange={setFundo} />
              {avisoBotao ? (
                <p role="status" className="text-terracota">O texto claro fica difícil de ler sobre a cor principal.</p>
              ) : null}
              {avisoFaixa ? (
                <p role="status" className="text-terracota">O título claro fica difícil de ler sobre a cor da faixa.</p>
              ) : null}
              <div className="overflow-hidden rounded-2xl" style={{ background: corFundo }}>
                <div className="flex items-center gap-3 px-4 py-3" style={{ background: '#f6eadb' }}>
                  <span className="font-display text-2xl" style={{ color: '#1c1410' }}>{nome.trim() || 'CardapIn'}</span>
                  <span className="ml-auto rounded-xl px-3 py-2 text-sm font-semibold" style={{ background: corBotao, color: TEXTO }}>Pedir</span>
                </div>
                <div className="m-4 flex min-h-24 items-end rounded-2xl p-4" style={{ background: corFaixa }}>
                  <p className="font-display text-3xl" style={{ color: TEXTO }}>Faixa</p>
                </div>
              </div>
            </fieldset>
            {erro ? <p role="alert" className="text-terracota">{erro}</p> : null}
            {ok ? <p role="status">{ok}</p> : null}
            <button type="submit" className="btn-acao w-fit" disabled={salvar.isPending}>
              {salvar.isPending ? 'Salvando…' : 'Salvar aparência'}
            </button>
          </>
        ) : null}
      </form>
    </main>
  )
}

function CampoImagem({ titulo, ajuda, preview, larga, onArquivo, onRemover }) {
  const id = titulo.toLowerCase().replace(/\s+/g, '-')
  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={id} className="font-medium">{titulo}</label>
      <p className="text-tinta/80">{ajuda}</p>
      <div className={`overflow-hidden rounded-xl bg-oliva ${larga ? 'h-32 w-full' : 'h-16 w-16'}`}>
        {preview ? (
          <img src={preview} alt="" className="h-full w-full object-cover" />
        ) : (
          <span className="flex h-full items-center justify-center text-sm font-semibold text-papel">Sem imagem</span>
        )}
      </div>
      <input
        id={id}
        type="file"
        accept="image/jpeg,image/png,image/webp"
        className="sr-only"
        onChange={(event) => {
          const arquivo = event.target.files?.[0]
          event.target.value = ''
          if (arquivo) onArquivo(arquivo)
        }}
      />
      <div className="flex flex-wrap gap-2">
        <label htmlFor={id} className="btn-acao cursor-pointer">Escolher imagem</label>
        {preview ? <button type="button" className="btn-secundario" onClick={onRemover}>Remover</button> : null}
      </div>
      <p>JPG, PNG ou WebP, até 5 MB.</p>
    </div>
  )
}

function CorCampo({ id, rotulo, valor, padrao, onChange }) {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <label htmlFor={id} className="min-w-32 font-medium">{rotulo}</label>
      <input
        id={id}
        type="color"
        value={valor || padrao}
        onChange={(event) => onChange(event.target.value)}
        className="h-11 w-14 cursor-pointer bg-transparent"
      />
      <button type="button" className="btn-secundario" onClick={() => onChange('')}>Usar padrão</button>
    </div>
  )
}
