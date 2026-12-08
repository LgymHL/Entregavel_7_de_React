// Camada de serviço: toda a comunicação com a API pública TVMaze fica aqui.
// Documentação: https://www.tvmaze.com/api
const BASE_URL = 'https://api.tvmaze.com'

export class ApiError extends Error {
  constructor(mensagem, status) {
    super(mensagem)
    this.name = 'ApiError'
    this.status = status
  }
}

// Função de fetch genérica: trata erro de rede (try/catch) e erro HTTP (response.ok)
async function request(caminho, { signal } = {}) {
  let resposta
  try {
    resposta = await fetch(`${BASE_URL}${caminho}`, { signal })
  } catch (erro) {
    if (erro.name === 'AbortError') throw erro
    throw new ApiError('Falha na conexão. Verifique sua internet e tente novamente.', 0)
  }

  if (!resposta.ok) {
    const mensagens = {
      404: 'Conteúdo não encontrado.',
      429: 'Muitas requisições em pouco tempo. Aguarde alguns segundos.',
    }
    throw new ApiError(mensagens[resposta.status] ?? `Erro HTTP ${resposta.status}.`, resposta.status)
  }

  return resposta.json()
}

const removerHtml = (texto) => (texto ? texto.replace(/<[^>]+>/g, '') : '')

// Converte o formato da API para o formato usado pelos componentes
export function mapearSerie(dados) {
  return {
    id: dados.id,
    nome: dados.name,
    imagem: dados.image?.medium ?? null,
    imagemGrande: dados.image?.original ?? dados.image?.medium ?? null,
    generos: dados.genres ?? [],
    nota: dados.rating?.average ?? null,
    estreia: dados.premiered,
    ano: dados.premiered ? dados.premiered.slice(0, 4) : '—',
    status: dados.status,
    idioma: dados.language,
    emissora: dados.network?.name ?? dados.webChannel?.name ?? '—',
    duracao: dados.averageRuntime ?? dados.runtime,
    site: dados.officialSite,
    resumo: removerHtml(dados.summary),
  }
}

export async function listarSeries(pagina = 0, opcoes) {
  const dados = await request(`/shows?page=${pagina}`, opcoes)
  return dados.map(mapearSerie)
}

export async function obterSerie(id, opcoes) {
  const dados = await request(`/shows/${id}`, opcoes)
  return mapearSerie(dados)
}
