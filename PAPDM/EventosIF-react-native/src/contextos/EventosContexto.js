import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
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
  const controladorAtivoRef = useRef(null);

  const carregarEventos = useCallback(
    async (signalExterno, erroOverride) => {
      controladorAtivoRef.current?.abort();
      const controladorInterno = new AbortController();
      controladorAtivoRef.current = controladorInterno;
      const cancelar = () => controladorInterno.abort();

      if (signalExterno?.aborted) {
        cancelar();
      } else {
        signalExterno?.addEventListener('abort', cancelar, { once: true });
      }

      if (controladorInterno.signal.aborted) {
        if (controladorAtivoRef.current === controladorInterno) {
          controladorAtivoRef.current = null;
        }
        return;
      }
      dispatch({ tipo: ACOES_EVENTOS.CARREGANDO });
      try {
        const dados = await buscarEventosCampus({
          signal: controladorInterno.signal,
          simularErro:
            erroOverride !== undefined ? erroOverride : simularErroRef.current,
        });
        if (!controladorInterno.signal.aborted) {
          dispatch({ tipo: ACOES_EVENTOS.SUCESSO, dados });
        }
      } catch (e) {
        if (controladorInterno.signal.aborted || e.name === 'AbortError') {
          return;
        }
        dispatch({
          tipo: ACOES_EVENTOS.FALHA,
          mensagem: e.message || 'Erro desconhecido ao consultar eventos.',
        });
      } finally {
        signalExterno?.removeEventListener('abort', cancelar);
        if (controladorAtivoRef.current === controladorInterno) {
          controladorAtivoRef.current = null;
        }
      }
    },
    []
  );

  const definirSimulacaoErro = useCallback(
    (ativo, signalExterno) => {
      simularErroRef.current = ativo;
      setSimularErroServidor(ativo);
      carregarEventos(signalExterno, ativo);
    },
    [carregarEventos]
  );

  useEffect(
    () => () => controladorAtivoRef.current?.abort(),
    []
  );

  const valor = useMemo(
    () => ({
      status: estado.status,
      eventos: estado.eventos,
      erro: estado.erro,
      simularErroServidor,
      carregarEventos,
      definirSimulacaoErro,
    }),
    [
      estado.status,
      estado.eventos,
      estado.erro,
      simularErroServidor,
      carregarEventos,
      definirSimulacaoErro,
    ]
  );

  return (
    <EventosContexto.Provider value={valor}>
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
