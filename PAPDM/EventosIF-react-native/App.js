import {
  NavigationContainer,
  DefaultTheme,
  DarkTheme,
} from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { useTema, TemaProvedor } from './src/contextos/TemaContexto';
import { SessaoProvedor } from './src/contextos/SessaoContexto';
import { EventosProvedor } from './src/contextos/EventosContexto';
import {
  InscricoesProvedor,
  useInscricoes,
} from './src/contextos/InscricoesContexto';
import { PALETA_CLARA, PALETA_ESCURA } from './src/tema/paleta';
import TelaEventos from './src/telas/TelaEventos';
import TelaDetalheEvento from './src/telas/TelaDetalheEvento';
import TelaMinhasInscricoes from './src/telas/TelaMinhasInscricoes';
import TelaPreferencias from './src/telas/TelaPreferencias';

const Abas = createBottomTabNavigator();

function NavegacaoEventosIF() {
  const { temaEscuro } = useTema();
  const { inscricaoIds } = useInscricoes();
  const cores = temaEscuro ? PALETA_ESCURA : PALETA_CLARA;

  const temaNavegacao = {
    ...(temaEscuro ? DarkTheme : DefaultTheme),
    colors: {
      ...(temaEscuro ? DarkTheme.colors : DefaultTheme.colors),
      primary: cores.primary,
      background: cores.background,
      card: cores.surface,
      text: cores.onSurface,
      border: cores.outline,
      notification: cores.secondary,
    },
  };

  return (
    <NavigationContainer theme={temaNavegacao}>
      <Abas.Navigator
        screenOptions={{
          headerShown: false,
          tabBarActiveTintColor: cores.primary,
          tabBarInactiveTintColor: cores.onSurfaceVariant,
          tabBarStyle: {
            backgroundColor: cores.surface,
            borderTopColor: cores.outline,
          },
        }}
      >
        <Abas.Screen
          name="Eventos"
          component={TelaEventos}
          options={{ title: 'Eventos' }}
        />
        <Abas.Screen
          name="Inscricoes"
          component={TelaMinhasInscricoes}
          options={{
            title: 'Minhas inscrições',
            tabBarBadge:
              inscricaoIds.length > 0 ? inscricaoIds.length : undefined,
          }}
        />
        <Abas.Screen
          name="Preferencias"
          component={TelaPreferencias}
          options={{ title: 'Preferências' }}
        />
        <Abas.Screen
          name="Detalhe"
          component={TelaDetalheEvento}
          options={{ tabBarButton: () => null }}
        />
      </Abas.Navigator>
    </NavigationContainer>
  );
}

export default function App() {
  return (
    <TemaProvedor>
      <SessaoProvedor>
        <EventosProvedor>
          <InscricoesProvedor>
            <NavegacaoEventosIF />
          </InscricoesProvedor>
        </EventosProvedor>
      </SessaoProvedor>
    </TemaProvedor>
  );
}
