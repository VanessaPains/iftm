# Baseline — estimativa, não log capturado

Fonte: listagens iniciais do estudo de caso. O app original não foi executado para capturar este baseline.

- Busca de cinco caracteres: aproximadamente 10 renders incrementais de `TelaEventos` (5 atualizações de `busca` + 5 efeitos que atualizam `eventosFiltrados`). Até 60 chamadas de cartão se os seis itens estiverem montados.
- Uma inscrição: o vetor era mutado e reenviado com a mesma identidade; o total derivado por efeito poderia permanecer 0 apesar de um render causado por `eventoSelecionado`/`enviado`.
- Tema: a tela de eventos consumia o contexto amplo e os cartões iniciais não eram memoizados; até seis cartões poderiam renderizar novamente. A listagem de `TelaMinhasInscricoes` não consome o contexto, portanto não comprova o render relatado em C6.
- C5: sem cancelamento no efeito; risco identificado por leitura do código, não reproduzido nem contado antes de R5.
