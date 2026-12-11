import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { PALETA_CLARA, PALETA_ESCURA } from '../tema/paleta';

function CartaoEvento({
  evento,
  inscrito,
  temaEscuro = false,
  aoInscrever,
  aoAbrir,
}) {
  console.log('[render] CartaoEvento', evento.id);

  const cores = temaEscuro ? PALETA_ESCURA : PALETA_CLARA;
  const vagasRestantes = Math.max(
    0,
    evento.vagasDisponiveis - (inscrito ? 1 : 0)
  );
  const lotado = vagasRestantes === 0 && !inscrito;

  const corFaixa = inscrito
    ? cores.primary
    : lotado
      ? cores.outline
      : cores.secondary;

  const fundoBadgeVagas = inscrito
    ? cores.primaryContainer
    : lotado
      ? cores.secondaryContainer
      : cores.tertiaryContainer;

  const textoBadgeVagas = inscrito
    ? cores.onPrimaryContainer
    : lotado
      ? cores.onSecondaryContainer
      : cores.onTertiaryContainer;

  return (
    <View
      style={[
        styles.cartao,
        {
          backgroundColor: cores.surface,
          borderColor: inscrito ? cores.primary : cores.outline,
        },
      ]}
    >
      <View style={[styles.faixaLateral, { backgroundColor: corFaixa }]} />

      <View style={styles.conteudo}>
        <View style={styles.linhaTopo}>
          <View
            style={[
              styles.badgeCategoria,
              { backgroundColor: cores.surfaceVariant },
            ]}
          >
            <Text
              style={[
                styles.textoCategoria,
                { color: cores.onSurfaceVariant },
              ]}
            >
              {evento.categoria.toUpperCase()}
            </Text>
          </View>

          <View
            style={[
              styles.badgeVagas,
              { backgroundColor: fundoBadgeVagas },
            ]}
          >
            <Text style={[styles.textoVagas, { color: textoBadgeVagas }]}>
              {lotado ? 'Evento lotado' : `${vagasRestantes} vagas`}
            </Text>
          </View>
        </View>

        <TouchableOpacity
          onPress={() => aoAbrir(evento.id)}
          activeOpacity={0.7}
        >
          <Text
            style={[styles.titulo, { color: cores.onSurface }]}
            numberOfLines={2}
          >
            {evento.titulo}
          </Text>
        </TouchableOpacity>

        <View style={styles.metadados}>
          <Text
            style={[styles.local, { color: cores.onSurfaceVariant }]}
            numberOfLines={1}
          >
            📍 {evento.local}
          </Text>
          <Text style={[styles.dataHora, { color: cores.onSurfaceVariant }]}>
            📅 {evento.data}  ·  🕒 {evento.horario}
          </Text>
        </View>

        <View style={styles.linhaAcoes}>
          <TouchableOpacity
            onPress={() => aoAbrir(evento.id)}
            style={styles.botaoDetalhes}
            activeOpacity={0.7}
          >
            <Text style={[styles.textoDetalhes, { color: cores.primary }]}>
              Ver detalhes
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            disabled={inscrito || lotado}
            onPress={() => aoInscrever(evento.id, evento.vagasDisponiveis)}
            activeOpacity={0.8}
            style={[
              styles.botaoInscrever,
              {
                backgroundColor: inscrito
                  ? cores.surfaceVariant
                  : lotado
                    ? cores.outline
                    : cores.primary,
              },
            ]}
          >
            <Text
              style={[
                styles.textoBotaoInscrever,
                {
                  color: inscrito
                    ? cores.onSurfaceVariant
                    : lotado
                      ? cores.onSurfaceVariant
                      : cores.onPrimary,
                },
              ]}
            >
              {inscrito ? '✓ Inscrito' : lotado ? 'Evento lotado' : 'Inscrever'}
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}

export default React.memo(CartaoEvento);

const styles = StyleSheet.create({
  cartao: {
    flexDirection: 'row',
    borderWidth: 1,
    borderRadius: 16,
    marginBottom: 12,
    overflow: 'hidden',
  },
  faixaLateral: {
    width: 5,
  },
  conteudo: {
    flex: 1,
    padding: 16,
    gap: 10,
  },
  linhaTopo: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  badgeCategoria: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
  },
  textoCategoria: {
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 0.4,
  },
  badgeVagas: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
  },
  textoVagas: {
    fontSize: 12,
    fontWeight: '600',
  },
  titulo: {
    fontSize: 17,
    fontWeight: '700',
    lineHeight: 23,
  },
  metadados: {
    gap: 4,
  },
  local: {
    fontSize: 14,
  },
  dataHora: {
    fontSize: 12,
    fontWeight: '500',
  },
  linhaAcoes: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 2,
  },
  botaoDetalhes: {
    minHeight: 44,
    justifyContent: 'center',
    paddingHorizontal: 6,
  },
  textoDetalhes: {
    fontSize: 14,
    fontWeight: '600',
  },
  botaoInscrever: {
    minHeight: 44,
    paddingHorizontal: 18,
    borderRadius: 22,
    justifyContent: 'center',
    alignItems: 'center',
  },
  textoBotaoInscrever: {
    fontSize: 14,
    fontWeight: '700',
  },
});
