import { createContext, useContext, useState } from 'react';

const EventosContexto = createContext(null);

export function EventosProvedor({ children }) {
  const [eventos, setEventos] = useState([]);

  return (
    <EventosContexto.Provider value={{ eventos, setEventos }}>
      {children}
    </EventosContexto.Provider>
  );
}

export function useEventos() {
  const contexto = useContext(EventosContexto);
  if (!contexto) {
    throw new Error('useEventos deve ser utilizado dentro de EventosProvedor.');
  }
  return contexto;
}
