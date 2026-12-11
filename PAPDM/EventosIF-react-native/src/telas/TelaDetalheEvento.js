import { useContext } from 'react';
import { View, Text, ScrollView, TouchableOpacity, StyleSheet } from 'react-native';
import { AppContexto } from '../contextos/AppContexto';
import { useEventos } from '../contextos/EventosContexto';
import { useInscricoes } from '../contextos/InscricoesContexto';
import { PALETA_CLARA, PALETA_ESCURA } from '../tema/paleta';

export default function TelaDetalheEvento({ route, navigation }) {
  const { temaEscuro } = useContext(AppContexto);
  const { eventos } = useEventos();
  const { inscricaoIds, inscrever, cancelar } = useInscricoes();
  const evento = eventos.find((item) => item.id === route?.params?.id);
  const cores = temaEscuro ? PALETA_ESCURA : PALETA_CLARA;

  if (!evento) {
    return (
      <View style={[styles.tela, styles.naoEncontrado, { backgroundColor: cores.background }]}>
        <Text style={[styles.titulo, { color: cores.onBackground }]}>
          Evento não encontrado na lista atual.
        </Text>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text style={[styles.textoTopo, { color: cores.primary }]}>Voltar</Text>
        </TouchableOpacity>
      </View>
    );
  }

  const inscrito = inscricaoIds.includes(evento.id);
  const vagasRestantes = Math.max(
    0,
    evento.vagasDisponiveis - (inscrito ? 1 : 0)
  );

  return (
    <View style={[styles.tela, { backgroundColor: cores.background }]}>
      <View style={styles.barraSuperior}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text style={[styles.textoTopo, { color: cores.primary }]}>
            ← Voltar
          </Text>
        </TouchableOpacity>
        <Text style={[styles.tituloTopo, { color: cores.onBackground }]}>
          Detalhe do evento
        </Text>
        <View />
      </View>
      <ScrollView contentContainerStyle={styles.conteudo}>
        <Text style={[styles.categoria, { color: cores.primary }]}>
          {evento.categoria.toUpperCase()}
        </Text>
        <Text style={[styles.titulo, { color: cores.onBackground }]}>
          {evento.titulo}
        </Text>
        <View
          style={[
            styles.cartaoInfo,
            { backgroundColor: cores.surface, borderColor: cores.outline },
          ]}
        >
          <Text style={{ color: cores.onSurface }}>👤 {evento.palestrante}</Text>
          <Text style={{ color: cores.onSurface }}>📍 {evento.local}</Text>
          <Text style={{ color: cores.onSurface }}>
            📅 {evento.data} · 🕒 {evento.horario}
          </Text>
          <Text style={{ color: cores.onSurface }}>
            Vagas restantes: {vagasRestantes}
          </Text>
        </View>
        <Text style={[styles.subtitulo, { color: cores.onBackground }]}>
          Sobre o evento
        </Text>
        <Text style={[styles.descricao, { color: cores.onSurfaceVariant }]}>
          {evento.descricao}
        </Text>
        {inscrito ? (
          <TouchableOpacity
            onPress={() => cancelar(evento.id)}
            style={[styles.botao, { borderColor: cores.secondary }]}
          >
            <Text style={{ color: cores.secondary, fontWeight: '700' }}>
              Cancelar inscrição
            </Text>
          </TouchableOpacity>
        ) : (
          <TouchableOpacity
            disabled={vagasRestantes <= 0}
            onPress={() => inscrever(evento.id, evento.vagasDisponiveis)}
            style={[styles.botao, { backgroundColor: cores.primary }]}
          >
            <Text style={{ color: cores.onPrimary, fontWeight: '700' }}>
              {vagasRestantes > 0 ? 'Inscrever' : 'Evento lotado'}
            </Text>
          </TouchableOpacity>
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  tela: { flex: 1 },
  naoEncontrado: { justifyContent: 'center', alignItems: 'center', gap: 14, padding: 24 },
  barraSuperior: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  textoTopo: { fontSize: 14, fontWeight: '700', minWidth: 64 },
  tituloTopo: { fontSize: 17, fontWeight: '700' },
  conteudo: { padding: 16, gap: 16, paddingBottom: 28 },
  categoria: { fontSize: 12, fontWeight: '700' },
  titulo: { fontSize: 24, fontWeight: '800', lineHeight: 30 },
  cartaoInfo: {
    borderWidth: 1,
    borderRadius: 16,
    padding: 16,
    gap: 10,
  },
  subtitulo: { fontSize: 17, fontWeight: '700' },
  descricao: { fontSize: 15, lineHeight: 22 },
  botao: {
    minHeight: 48,
    borderRadius: 24,
    borderWidth: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
});
