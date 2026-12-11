import { useEffect, useState } from 'react';
import {
  View,
  Text,
  TextInput,
  Switch,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
} from 'react-native';
import { useEventos } from '../contextos/EventosContexto';
import { useSessao } from '../contextos/SessaoContexto';
import { useTema } from '../contextos/TemaContexto';
import { PALETA_CLARA, PALETA_ESCURA } from '../tema/paleta';

export default function TelaPreferencias() {
  const { temaEscuro, setTemaEscuro } = useTema();
  const { usuario, atualizarSessao, entrarComoVisitante } = useSessao();
  const { simularErroServidor, definirSimulacaoErro } = useEventos();
  const [nomeInput, setNomeInput] = useState(usuario.nome);
  const [matriculaInput, setMatriculaInput] = useState(usuario.matricula || '');
  const cores = temaEscuro ? PALETA_ESCURA : PALETA_CLARA;

  useEffect(() => {
    setNomeInput(usuario.nome);
    setMatriculaInput(usuario.matricula || '');
  }, [usuario.nome, usuario.matricula]);

  const salvar = () => {
    atualizarSessao(nomeInput, matriculaInput);
  };

  return (
    <ScrollView
      style={[styles.tela, { backgroundColor: cores.background }]}
      contentContainerStyle={styles.conteudo}
    >
      <Text style={[styles.titulo, { color: cores.onBackground }]}>
        Preferências
      </Text>
      <View
        style={[
          styles.cartao,
          { backgroundColor: cores.surface, borderColor: cores.outline },
        ]}
      >
        <Text style={[styles.secaoTitulo, { color: cores.primary }]}>
          Aparência
        </Text>
        <View style={styles.linhaSwitch}>
          <View style={styles.textoCol}>
            <Text style={[styles.itemTitulo, { color: cores.onSurface }]}>
              Tema escuro
            </Text>
            <Text style={[styles.itemDesc, { color: cores.onSurfaceVariant }]}>
              Alterna entre o modo claro e o modo escuro do EventosIF.
            </Text>
          </View>
          <Switch value={temaEscuro} onValueChange={setTemaEscuro} />
        </View>
      </View>
      <View
        style={[
          styles.cartao,
          { backgroundColor: cores.surface, borderColor: cores.outline },
        ]}
      >
        <Text style={[styles.secaoTitulo, { color: cores.primary }]}>
          Sessão do participante
        </Text>
        <Text style={[styles.itemDesc, { color: cores.onSurfaceVariant }]}>
          {usuario.campus}
        </Text>
        <TextInput
          style={[styles.input, { color: cores.onSurface, borderColor: cores.outline }]}
          value={nomeInput}
          onChangeText={setNomeInput}
          placeholder="Nome completo"
          placeholderTextColor={cores.onSurfaceVariant}
        />
        <TextInput
          style={[styles.input, { color: cores.onSurface, borderColor: cores.outline }]}
          value={matriculaInput}
          onChangeText={setMatriculaInput}
          placeholder="Matrícula IFTM (opcional)"
          placeholderTextColor={cores.onSurfaceVariant}
        />
        <TouchableOpacity
          onPress={salvar}
          style={[styles.botaoSalvar, { backgroundColor: cores.primary }]}
        >
          <Text style={{ color: cores.onPrimary, fontWeight: '700' }}>
            Salvar sessão
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          onPress={() => {
            entrarComoVisitante();
            setNomeInput('Visitante');
            setMatriculaInput('');
          }}
          style={[styles.botaoVisitante, { borderColor: cores.outline }]}
        >
          <Text style={{ color: cores.primary, fontWeight: '700' }}>
            Visitante
          </Text>
        </TouchableOpacity>
      </View>
      <View
        style={[
          styles.cartao,
          { backgroundColor: cores.surfaceVariant, borderColor: cores.outline },
        ]}
      >
        <View style={styles.linhaSwitch}>
          <View style={styles.textoCol}>
            <Text style={[styles.itemTitulo, { color: cores.onSurfaceVariant }]}>
              Simular falha do servidor
            </Text>
            <Text style={[styles.itemDesc, { color: cores.onSurfaceVariant }]}>
              Testa os estados de carregamento e falha da agenda.
            </Text>
          </View>
          <Switch
            value={simularErroServidor}
            onValueChange={definirSimulacaoErro}
          />
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  tela: { flex: 1 },
  conteudo: { padding: 16, gap: 16, paddingBottom: 28 },
  titulo: { fontSize: 24, fontWeight: '800' },
  cartao: { borderWidth: 1, borderRadius: 16, padding: 16, gap: 12 },
  secaoTitulo: { fontSize: 16, fontWeight: '700' },
  linhaSwitch: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  textoCol: { flex: 1, paddingRight: 12, gap: 2 },
  itemTitulo: { fontSize: 15, fontWeight: '600' },
  itemDesc: { fontSize: 13 },
  input: {
    borderWidth: 1,
    borderRadius: 12,
    paddingHorizontal: 12,
    height: 46,
    fontSize: 15,
  },
  botaoSalvar: {
    minHeight: 46,
    borderRadius: 23,
    justifyContent: 'center',
    alignItems: 'center',
  },
  botaoVisitante: {
    minHeight: 46,
    borderRadius: 23,
    borderWidth: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
});
