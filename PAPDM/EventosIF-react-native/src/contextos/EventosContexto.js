import {
  createContext,
  useCallback,
  useContext,
  useReducer,
  useRef,
  useState,
} from 'react';
import { buscarEventosCampus } from '../dados/eventosCampus';
import {
  ACOES_EVENTOS,
  ESTADO_INICIAL_EVENTOS,
  eventosRedutor,
} from '../redutores/eventosRedutor';

const EventosContexto = createContext(null);

export function EventosProvedor({ children }) {
  const [estado, dispatch] = useReducer(
    eventosRedutor,
    ESTADO_INICIAL_EVENTOS
  );
  const [simularErroServidor, setSimularErroServidor] = useState(false);
  const simularErroRef = useRef(false);

  const carregarEventos = useCallback(async (erroOverride) => {
    dispatch({ tipo: ACOES_EVENTOS.CARREGANDO });
    try {
      const dados = await buscarEventosCampus({
        simularErro:
          erroOverride !== undefined ? erroOverride : simularErroRef.current,
      });
      dispatch({ tipo: ACOES_EVENTOS.SUCESSO, dados });
    } catch (e) {
      dispatch({
        tipo: ACOES_EVENTOS.FALHA,
        mensagem: e.message || 'Erro desconhecido ao consultar eventos.',
      });
    }
  }, []);

  const definirSimulacaoErro = useCallback(
    (ativo) => {
      simularErroRef.current = ativo;
      setSimularErroServidor(ativo);
      carregarEventos(ativo);
    },
    [carregarEventos]
  );

  return (
    <EventosContexto.Provider
      value={{
        status: estado.status,
        eventos: estado.eventos,
        erro: estado.erro,
        simularErroServidor,
        carregarEventos,
        definirSimulacaoErro,
      }}
    >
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
