import { createContext, useCallback, useContext, useMemo, useState } from 'react';

const TemaContexto = createContext(null);

export function TemaProvedor({ children }) {
  const [temaEscuro, setTemaEscuro] = useState(false);

  const alternarTema = useCallback(() => {
    setTemaEscuro((atual) => !atual);
  }, []);

  const valor = useMemo(
    () => ({ temaEscuro, setTemaEscuro, alternarTema }),
    [temaEscuro, alternarTema]
  );

  return (
    <TemaContexto.Provider value={valor}>
      {children}
    </TemaContexto.Provider>
  );
}

export function useTema() {
  const contexto = useContext(TemaContexto);
  if (!contexto) {
    throw new Error('useTema deve ser utilizado dentro de TemaProvedor.');
  }
  return contexto;
}
