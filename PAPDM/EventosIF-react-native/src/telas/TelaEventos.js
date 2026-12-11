import { useContext, useEffect, useState, useCallback } from 'react';
import {
  View,
  Text,
  TextInput,
  FlatList,
  ActivityIndicator,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import { AppContexto } from '../contextos/AppContexto';
import { useEventos } from '../contextos/EventosContexto';
import { buscarEventosCampus } from '../dados/eventosCampus';
import { PALETA_CLARA, PALETA_ESCURA } from '../tema/paleta';
import CartaoEvento from '../componentes/CartaoEvento';

export default function TelaEventos({ navigation }) {
  const { temaEscuro } = useContext(AppContexto);
  const { eventos, setEventos } = useEventos();
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState(null);
  const [enviado, setEnviado] = useState(false);
  const [busca, setBusca] = useState('');
  const [inscricoes, setInscricoes] = useState([]);
  const [eventoSelecionadoId, setEventoSelecionadoId] = useState(null);

  const carregarEventos = useCallback(async () => {
    setCarregando(true);
    setErro(null);
    try {
      setEventos(await buscarEventosCampus());
    } catch (e) {
      setErro(e.message || 'Erro desconhecido ao consultar eventos.');
    } finally {
      setCarregando(false);
    }
  }, []);

  useEffect(() => {
    carregarEventos();
  }, [carregarEventos]);

  const inscrever = (evento) => {
    setInscricoes((atuais) => {
      if (atuais.some((inscrito) => inscrito.id === evento.id)) {
        return atuais;
      }
      return [...atuais, evento];
    });
    setEventoSelecionadoId(evento.id);
    setEnviado(true);
  };

  const consulta = busca.trim().toLowerCase();
  const eventosFiltrados = consulta
    ? eventos.filter((ev) => ev.titulo.toLowerCase().includes(consulta))
    : eventos;
  const totalInscricoes = inscricoes.length;
  const eventoSelecionado = eventos.find(
    (evento) => evento.id === eventoSelecionadoId
  );
  const cores = temaEscuro ? PALETA_ESCURA : PALETA_CLARA;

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
            onPress={carregarEventos}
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

      {enviado && eventoSelecionado && (
        <View
          style={[
            styles.bannerAviso,
            { backgroundColor: cores.primaryContainer },
          ]}
        >
          <Text style={[styles.textoAviso, { color: cores.onPrimaryContainer }]}>
            ✓ Inscrição confirmada em {eventoSelecionado.titulo}
          </Text>
        </View>
      )}

      {carregando && (
        <View style={styles.centralizado}>
          <ActivityIndicator size="large" color={cores.primary} />
          <Text style={{ color: cores.onSurfaceVariant, marginTop: 10 }}>
            Carregando agenda do campus…
          </Text>
        </View>
      )}
      {!carregando && erro && (
        <View style={styles.centralizado}>
          <Text style={{ color: cores.secondary }}>Falha ao carregar: {erro}</Text>
          <TouchableOpacity onPress={carregarEventos}>
            <Text style={{ color: cores.primary, marginTop: 12 }}>
              Tentar novamente
            </Text>
          </TouchableOpacity>
        </View>
      )}
      {!carregando &&
        !erro &&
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
                inscrito={inscricoes.some((ev) => ev.id === item.id)}
                temaEscuro={temaEscuro}
                aoInscrever={() => inscrever(item)}
                aoAbrir={(id) => navigation.navigate('Detalhe', { id })}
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
