import { createContext, useState } from 'react';

export const AppContexto = createContext();

export function AppProvedor({ children }) {
  const [temaEscuro, setTemaEscuro] = useState(false);
  const [usuario, setUsuario] = useState({
    nome: 'Visitante',
    matricula: null,
    campus: 'Uberlândia Centro',
  });

  return (
    <AppContexto.Provider
      value={{ temaEscuro, setTemaEscuro, usuario, setUsuario }}
    >
      {children}
    </AppContexto.Provider>
  );
}
