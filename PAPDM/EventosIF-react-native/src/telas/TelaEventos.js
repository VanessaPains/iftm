import {
  useCallback,
  useEffect,
  useRef,
  useState,
} from 'react';
import {
  View,
  Text,
  TextInput,
  FlatList,
  ActivityIndicator,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import { useIsFocused } from '@react-navigation/native';
import { useEventos } from '../contextos/EventosContexto';
import {
  useInscricoes,
} from '../contextos/InscricoesContexto';
import { useTema } from '../contextos/TemaContexto';
import { PALETA_CLARA, PALETA_ESCURA } from '../tema/paleta';
import CartaoEvento from '../componentes/CartaoEvento';

export default function TelaEventos({ navigation }) {
  const { temaEscuro } = useTema();
  const emFoco = useIsFocused();
  const controladorTelaRef = useRef(null);
  const {
    status,
    eventos,
    erro,
    carregarEventos,
    definirSimulacaoErro,
  } = useEventos();
  const {
    inscricaoIds,
    ultimoEventoConfirmadoId,
    inscrever,
    limparConfirmacao,
  } = useInscricoes();
  const [busca, setBusca] = useState('');

  useEffect(() => {
    if (!emFoco) return undefined;
    const controlador = new AbortController();
    controladorTelaRef.current = controlador;
    carregarEventos(controlador.signal);
    return () => {
      controlador.abort();
      if (controladorTelaRef.current === controlador) {
        controladorTelaRef.current = null;
      }
    };
  }, [emFoco, carregarEventos]);

  const recarregarEventos = () =>
    carregarEventos(controladorTelaRef.current?.signal);

  const consulta = busca.trim().toLowerCase();
  const eventosFiltrados = consulta
    ? eventos.filter((ev) => ev.titulo.toLowerCase().includes(consulta))
    : eventos;
  const totalInscricoes = inscricaoIds.length;
  const eventoSelecionado = eventos.find(
    (evento) => evento.id === ultimoEventoConfirmadoId
  );
  const cores = temaEscuro ? PALETA_ESCURA : PALETA_CLARA;
  const aoInscrever = useCallback(
    (id, vagas) => inscrever(id, vagas),
    [inscrever]
  );
  const aoAbrir = useCallback(
    (id) => navigation.navigate('Detalhe', { id }),
    [navigation]
  );

  console.log('[render] TelaEventos');

  return (
    <View style={[styles.container, { backgroundColor: cores.background }]}>
      <View style={[styles.banner, { backgroundColor: '#0E4D2B' }]}>
        <View style={styles.bannerTextoCol}>
          <Text style={styles.bannerTitulo}>EventosIF</Text>
          <Text style={styles.bannerSubtitulo}>
            IFTM · Campus Uberlândia Centro
          </Text>
        </View>
        <View style={styles.bannerAcoes}>
          <View
            style={[
              styles.pilulaContador,
              { backgroundColor: cores.primaryContainer },
            ]}
          >
            <Text
              style={[
                styles.textoContador,
                { color: cores.onPrimaryContainer },
              ]}
            >
              Inscrições: {totalInscricoes}
            </Text>
          </View>
          <TouchableOpacity
            onPress={recarregarEventos}
            style={styles.botaoRecarregar}
            accessibilityLabel="Recarregar eventos"
            activeOpacity={0.75}
          >
            <Text style={styles.textoRecarregar}>↻</Text>
          </TouchableOpacity>
        </View>
      </View>

      <View
        style={[
          styles.campoBuscaBox,
          { backgroundColor: cores.surface, borderColor: cores.outline },
        ]}
      >
        <TextInput
          style={[styles.campoBusca, { color: cores.onSurface }]}
          value={busca}
          onChangeText={setBusca}
          placeholder="Buscar evento por título…"
          placeholderTextColor={cores.onSurfaceVariant}
        />
        {busca.length > 0 && (
          <TouchableOpacity
            onPress={() => setBusca('')}
            style={styles.botaoLimpar}
            accessibilityLabel="Limpar busca"
          >
            <Text style={{ color: cores.onSurfaceVariant, fontWeight: '700' }}>
              ✕
            </Text>
          </TouchableOpacity>
        )}
      </View>

      {eventoSelecionado && (
        <View
          style={[
            styles.bannerAviso,
            { backgroundColor: cores.primaryContainer },
          ]}
        >
          <Text style={[styles.textoAviso, { color: cores.onPrimaryContainer }]}>
            ✓ Inscrição confirmada em {eventoSelecionado.titulo}
          </Text>
          <TouchableOpacity onPress={limparConfirmacao}>
            <Text style={{ color: cores.onPrimaryContainer, paddingLeft: 8 }}>
              ✕
            </Text>
          </TouchableOpacity>
        </View>
      )}

      {status === 'carregando' && (
        <View style={styles.centralizado}>
          <ActivityIndicator size="large" color={cores.primary} />
          <Text style={{ color: cores.onSurfaceVariant, marginTop: 10 }}>
            Carregando agenda do campus…
          </Text>
        </View>
      )}
      {status === 'falha' && (
        <View style={styles.centralizado}>
          <Text style={{ color: cores.secondary }}>Falha ao carregar: {erro}</Text>
          <TouchableOpacity
            onPress={() =>
              definirSimulacaoErro(
                false,
                controladorTelaRef.current?.signal
              )
            }
          >
            <Text style={{ color: cores.primary, marginTop: 12 }}>
              Tentar novamente
            </Text>
          </TouchableOpacity>
        </View>
      )}
      {status === 'sucesso' &&
        (eventosFiltrados.length === 0 ? (
          <View style={styles.centralizado}>
            <Text style={[styles.textoVazio, { color: cores.onSurfaceVariant }]}>
              Nenhum evento encontrado para &quot;{busca}&quot;.
            </Text>
          </View>
        ) : (
          <FlatList
            data={eventosFiltrados}
            keyExtractor={(item) => String(item.id)}
            contentContainerStyle={styles.lista}
            renderItem={({ item }) => (
              <CartaoEvento
                evento={item}
                inscrito={inscricaoIds.includes(item.id)}
                temaEscuro={temaEscuro}
                aoInscrever={aoInscrever}
                aoAbrir={aoAbrir}
              />
            )}
          />
        ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, paddingHorizontal: 16, paddingTop: 12, gap: 12 },
  banner: {
    borderRadius: 20,
    padding: 16,
    minHeight: 112,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
  },
  bannerTextoCol: { flex: 1, paddingRight: 8 },
  bannerTitulo: { fontSize: 24, fontWeight: '800', color: '#FFFFFF' },
  bannerSubtitulo: { fontSize: 13, color: '#DCEFE3', marginTop: 2 },
  bannerAcoes: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  pilulaContador: { paddingHorizontal: 12, paddingVertical: 7, borderRadius: 20 },
  textoContador: { fontSize: 12, fontWeight: '700' },
  botaoRecarregar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(0,0,0,0.32)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  textoRecarregar: { color: '#FFFFFF', fontSize: 18, fontWeight: '700' },
  campoBuscaBox: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderRadius: 14,
    paddingHorizontal: 12,
  },
  campoBusca: { flex: 1, height: 46, fontSize: 15 },
  botaoLimpar: { padding: 8 },
  bannerAviso: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 10,
  },
  textoAviso: { flex: 1, fontSize: 14, fontWeight: '500' },
  centralizado: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 16,
  },
  textoVazio: { fontSize: 15, textAlign: 'center' },
  lista: { paddingBottom: 20 },
});
