import { createContext, useCallback, useContext, useMemo, useState } from 'react';

const SessaoContexto = createContext(null);

const SESSAO_INICIAL = {
  nome: 'Visitante',
  matricula: null,
  campus: 'Uberlândia Centro',
};

export function SessaoProvedor({ children }) {
  const [usuario, setUsuario] = useState(SESSAO_INICIAL);

  const atualizarSessao = useCallback((nome, matricula) => {
    setUsuario((atual) => ({
      ...atual,
      nome: (nome || '').trim() || 'Visitante',
      matricula: (matricula || '').trim() || null,
    }));
  }, []);

  const entrarComoVisitante = useCallback(() => {
    setUsuario(SESSAO_INICIAL);
  }, []);

  const valor = useMemo(
    () => ({ usuario, atualizarSessao, entrarComoVisitante }),
    [usuario, atualizarSessao, entrarComoVisitante]
  );

  return (
    <SessaoContexto.Provider value={valor}>
      {children}
    </SessaoContexto.Provider>
  );
}

export function useSessao() {
  const contexto = useContext(SessaoContexto);
  if (!contexto) {
    throw new Error('useSessao deve ser utilizado dentro de SessaoProvedor.');
  }
  return contexto;
}
