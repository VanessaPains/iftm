export const ESTADO_INICIAL_EVENTOS = {
  status: 'ocioso',
  eventos: [],
  erro: null,
};

export const ACOES_EVENTOS = {
  CARREGANDO: 'CARREGANDO',
  SUCESSO: 'SUCESSO',
  FALHA: 'FALHA',
};

export function eventosRedutor(estado, acao) {
  switch (acao.tipo) {
    case ACOES_EVENTOS.CARREGANDO:
      return { status: 'carregando', eventos: estado.eventos, erro: null };
    case ACOES_EVENTOS.SUCESSO:
      return { status: 'sucesso', eventos: acao.dados, erro: null };
    case ACOES_EVENTOS.FALHA:
      return {
        status: 'falha',
        eventos: estado.eventos,
        erro: acao.mensagem,
      };
    default:
      return estado;
  }
}
