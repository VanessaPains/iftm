# Evidências da Etapa 4

## Método

Emulador Pixel_8; leituras de `console.log('[render] ...')` via `adb logcat -s ReactNativeJS:V`. Após a alteração de callback e reload completo, a lista tinha seis IDs. O simulador reduz vagas a cada carregamento, então os IDs foram mantidos, mas a disponibilidade variou.

| Cenário | Baseline do código entregue | Depois (observado) |
|---|---:|---:|
| Digitar 5 letras (`hacka`) — `TelaEventos` | 10 renderizações incrementais estimadas (um render de `busca` e outro do efeito por letra) | 5 |
| Digitar 5 letras — `CartaoEvento` | Até 60 chamadas estimadas (10 atualizações × 6 cartões; a virtualização pode reduzir o total) | 0 |
| Inscrever uma vez — `TelaEventos` | 1 provável; o contador ficava desatualizado pela mutação | 1; contador passou de 0 para 1 |
| Inscrever uma vez — `CartaoEvento` | 6 estimadas; cartões não eram memoizados | 6; `inscrever` muda de identidade quando os IDs mudam |
| Alternar tema — `TelaMinhasInscricoes` | Não mensurável na listagem fornecida: essa tela não consome `AppContexto` | 0 |
| Alternar tema — `CartaoEvento` | 6 estimadas | 6; precisam receber o novo tema para redesenhar as cores |
| C5: entrar/sair 5 vezes | Não executado antes da refatoração | 5 ciclos após a versão final; 0 avisos/erros no log do período |

### Limite do baseline

Os números “estimados” foram deduzidos do código inicial do PDF, não executados no app. O original guarda `eventosFiltrados` em estado e o atualiza por `useEffect`, o que acrescenta um render por letra; os cartões iniciais não são memoizados. O teste C5 antes de R5 não foi capturado. A listagem inicial também não permite confirmar o render de `TelaMinhasInscricoes` por mudança de tema. O arquivo [`console-depois.log`](./console-depois.log) contém somente linhas reais do Android após reload completo.

As capturas de tela do emulador foram exibidas na conversa, mas não ficaram disponíveis como arquivos exportáveis nesta sessão. Assim, esta pasta contém logs e medições, não PNGs; as imagens devem ser salvas manualmente se a entrega exigir arquivos de captura anexados ao repositório.
