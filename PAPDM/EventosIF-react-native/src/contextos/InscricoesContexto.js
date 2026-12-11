import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
} from 'react';

const InscricoesContexto = createContext(null);

export function InscricoesProvedor({ children }) {
  const [inscricaoIds, setInscricaoIds] = useState([]);
  const [ultimoEventoConfirmadoId, setUltimoEventoConfirmadoId] =
    useState(null);

  const inscrever = useCallback(
    (eventoId, vagasDisponiveis = 1) => {
      if (vagasDisponiveis <= 0 || inscricaoIds.includes(eventoId)) {
        return false;
      }
      setInscricaoIds((atuais) =>
        atuais.includes(eventoId) ? atuais : [...atuais, eventoId]
      );
      setUltimoEventoConfirmadoId(eventoId);
      return true;
    },
    [inscricaoIds]
  );

  const cancelar = useCallback((eventoId) => {
    setInscricaoIds((atuais) => atuais.filter((id) => id !== eventoId));
    setUltimoEventoConfirmadoId((atualId) =>
      atualId === eventoId ? null : atualId
    );
  }, []);

  const limparConfirmacao = useCallback(() => {
    setUltimoEventoConfirmadoId(null);
  }, []);

  const valor = useMemo(
    () => ({
      inscricaoIds,
      ultimoEventoConfirmadoId,
      inscrever,
      cancelar,
      limparConfirmacao,
    }),
    [
      inscricaoIds,
      ultimoEventoConfirmadoId,
      inscrever,
      cancelar,
      limparConfirmacao,
    ]
  );

  return (
    <InscricoesContexto.Provider value={valor}>
      {children}
    </InscricoesContexto.Provider>
  );
}

export function useInscricoes() {
  const contexto = useContext(InscricoesContexto);
  if (!contexto) {
    throw new Error(
      'useInscricoes deve ser utilizado dentro de InscricoesProvedor.'
    );
  }
  return contexto;
}
