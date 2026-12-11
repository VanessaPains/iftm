import { View, Text, FlatList, TouchableOpacity, StyleSheet } from 'react-native';
import { useEventos } from '../contextos/EventosContexto';
import { useInscricoes } from '../contextos/InscricoesContexto';

export default function TelaMinhasInscricoes() {
  const { eventos } = useEventos();
  const { inscricaoIds, cancelar } = useInscricoes();
  const inscricoes = eventos.filter((evento) => inscricaoIds.includes(evento.id));

  console.log('[render] TelaMinhasInscricoes');

  return (
    <View style={styles.container}>
      <View style={styles.cabecalho}>
        <Text style={styles.titulo}>
          Minhas inscrições ({inscricaoIds.length})
        </Text>
        <Text style={styles.subtitulo}>
          Vagas reservadas na sua agenda do campus
        </Text>
      </View>
      {inscricoes.length === 0 ? (
        <View style={styles.estadoVazio}>
          <Text style={styles.vazioTitulo}>Nenhuma inscrição ainda</Text>
          <Text style={styles.vazioSubtitulo}>
            Explore a programação do campus na aba Eventos e garanta sua vaga.
          </Text>
        </View>
      ) : (
        <FlatList
          data={inscricoes}
          keyExtractor={(item) => String(item.id)}
          contentContainerStyle={styles.lista}
          renderItem={({ item }) => (
            <View style={styles.cartao}>
              <View style={styles.infoCol}>
                <Text style={styles.nomeEvento}>{item.titulo}</Text>
                <Text style={styles.meta}>📍 {item.local}</Text>
                <Text style={styles.meta}>
                  📅 {item.data} · {item.horario}
                </Text>
              </View>
              <TouchableOpacity
                onPress={() => cancelar(item.id)}
                style={styles.botaoCancelar}
              >
                <Text style={styles.textoCancelar}>Cancelar</Text>
              </TouchableOpacity>
            </View>
          )}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, paddingHorizontal: 16, paddingTop: 14, gap: 14 },
  cabecalho: { gap: 4 },
  titulo: { fontSize: 24, fontWeight: '800', color: '#279B58' },
  subtitulo: { fontSize: 14, color: '#7D9185' },
  estadoVazio: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 24,
    gap: 10,
  },
  vazioTitulo: {
    fontSize: 20,
    fontWeight: '700',
    textAlign: 'center',
    color: '#279B58',
  },
  vazioSubtitulo: { fontSize: 14, textAlign: 'center', color: '#7D9185' },
  lista: { paddingBottom: 20 },
  cartao: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderWidth: 1,
    borderColor: '#C5D4CA',
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
    backgroundColor: 'rgba(255,255,255,0.92)',
  },
  infoCol: { flex: 1, paddingRight: 12, gap: 4 },
  nomeEvento: { fontSize: 16, fontWeight: '700', color: '#141D17' },
  meta: { fontSize: 13, color: '#44544A' },
  botaoCancelar: {
    minHeight: 44,
    paddingHorizontal: 14,
    borderRadius: 22,
    borderWidth: 1,
    borderColor: '#C62828',
    justifyContent: 'center',
    alignItems: 'center',
  },
  textoCancelar: { color: '#C62828', fontWeight: '700', fontSize: 13 },
});
