# EventosIF — decisão sobre gerenciamento de estado

## Classificação dos dados

| Dado | Morada e ferramenta | Justificativa |
|---|---|---|
| `busca` | Local — `useState` | Texto digitado e usado apenas pela tela de eventos. |
| `eventos` | Servidor — `useReducer` em `EventosContexto` | Resultado da consulta, compartilhado com a lista, detalhe e inscrições. Hoje a fonte é um simulador local, não uma API HTTP. |
| `eventosFiltrados` | Derivado — cálculo na renderização | Vem de `eventos` e `busca`; não deve ser estado separado. |
| `inscricoes` | Global de cliente — `InscricoesContexto`, IDs em memória | Eventos, detalhe, lista de inscrições e badge precisam consultar/alterar o mesmo conjunto. |
| `totalInscricoes` | Derivado — `inscricaoIds.length` | É uma contagem do vetor, não uma fonte de verdade. |
| `eventoSelecionado` | Derivado — `eventos.find` pelo ID da rota | Guardar o objeto criaria uma cópia que pode ficar desatualizada; a rota guarda só `id`. |
| `temaEscuro` | Global de cliente — `TemaContexto` | Preferência usada em várias telas; poderia ser persistida em uma etapa futura. |
| `usuario` autenticado | Global de cliente — `SessaoContexto` | Identidade disponível durante a sessão. Se a autenticação real precisar sobreviver ao fechamento, o token deve ser persistido com armazenamento seguro. |

As inscrições são necessárias em `TelaEventos`/`CartaoEvento` (inscrever e contar), `TelaMinhasInscricoes` (listar e cancelar), `TelaDetalheEvento` e na navegação (badge). São dados de ações do cliente, não resposta do servidor. No escopo atual vivem enquanto o app roda; C7 mostra que sobreviver ao fechamento será uma decisão de persistência posterior.

## Diagnóstico dos chamados

| Chamado | Causa no código entregue | Correção aplicada |
|---|---|---|
| C1 | Inscrições locais e duplicadas em telas diferentes: morada errada/estado duplicado. | IDs compartilhados por `InscricoesContexto`. |
| C2 | `push` mutava o vetor e o setter recebia a mesma referência; o total também era sincronizado por efeito. | Atualização imutável funcional; total derivado do tamanho dos IDs. |
| C3 | O objeto inteiro era mantido e passado na navegação: duas fontes de verdade. | A rota passa `{ id }`; o detalhe busca o evento atual. |
| C4 | Quatro estados booleanos/valores independentes permitiam combinações contraditórias; a falha não encerrava o carregamento. | `useReducer` com estados exclusivos `ocioso`, `carregando`, `sucesso` e `falha`. |
| C5 | A consulta não era cancelada ao sair da tela; uma resposta tardia podia atualizar estado antigo. | `AbortController` no cleanup e `AbortError` ignorado. O simulador atual não faz HTTP; `response.ok` deverá ser tratado quando houver `fetch` real. |
| C6 | Um contexto amplo com `value` recriado notificava consumidores sem relação com a mudança. | Contextos separados e valores memorizados. Os cartões ainda renderizam ao trocar tema porque precisam atualizar as cores. A listagem original fornecida não faz `TelaMinhasInscricoes` consumir `AppContexto`; esse sintoma específico não é reproduzível diretamente nela. |
| C7 | Tema e inscrições existem apenas em memória e voltam ao padrão após reiniciar. | Registrado como trabalho futuro; persistência foi explicitamente excluída desta refatoração. |

## Conta de estados e decisão para inscrições

Antes de R4, quatro variáveis binárias (`eventos`, `carregando`, `erro`, `enviado`) admitiam **2⁴ = 16 combinações**. Apenas quatro modos são coerentes: ocioso, carregando, sucesso e falha; portanto, **12 combinações eram inválidas**, incluindo carregamento e erro simultâneos. Depois de R4 há quatro estados nomeados e exclusivos; nenhum deles representa a combinação contraditória.

Árvore de decisão para `inscricoes`: não precisa sobreviver ao fechamento nesta etapa → não veio de API → é dado do cliente → não pertence a um único componente nem a irmãos próximos → várias telas distantes precisam dele → Context API é suficiente para este app e este pequeno conjunto de valores. O custo é que consumidores do mesmo contexto renderizam quando seu valor muda; separar contextos e usar `useMemo` limita esse efeito. Se o app ganhar muitas fatias independentes e atualizadas com alta frequência, Zustand/Redux passa a ser mais adequado.

Guardar IDs mantém uma única fonte de verdade: detalhes e vagas são sempre consultados em `eventos`, resolvendo a cópia obsoleta de C3. Para C7, tema e inscrições poderiam ser persistidos (preferências/armazenamento local; credenciais apenas em armazenamento seguro). Não foi feito porque o enunciado reserva persistência para outro encontro. O resultado de um `fetch` guardado no app é um **cache/cópia local do estado do servidor**, o que exige decidir frescor, invalidação, erro, retry e cancelamento.

## Evidências e verificações

As medições finais do emulador e a limitação do baseline estão em [`evidencias/medicoes.md`](./evidencias/medicoes.md); os logs finais estão em [`evidencias/console-depois.log`](./evidencias/console-depois.log). O código relevante está em [`TelaEventos.js`](./src/telas/TelaEventos.js), [`eventosRedutor.js`](./src/redutores/eventosRedutor.js) e [`InscricoesContexto.js`](./src/contextos/InscricoesContexto.js).

Usei assistente de IA para análise e implementação. Verifiquei por conta própria a sintaxe JavaScript, o comportamento do reducer e do cancelamento, e os fluxos de inscrição, lista, detalhe, tema e cinco trocas rápidas de aba no emulador. O baseline não foi executado: estimativas não são apresentadas como captura ou medição real.
