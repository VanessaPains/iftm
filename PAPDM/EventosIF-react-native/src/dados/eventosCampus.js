let atualizacaoCount = 0;

export function buscarEventosCampus({ signal, simularErro = false } = {}) {
  return new Promise((resolve, reject) => {
    let timer;
    const removerListeners = () => {
      clearTimeout(timer);
      signal?.removeEventListener('abort', cancelar);
    };
    const cancelar = () => {
      removerListeners();
      const erroAbort = new Error('Requisição cancelada');
      erroAbort.name = 'AbortError';
      reject(erroAbort);
    };

    if (signal?.aborted) {
      cancelar();
      return;
    }

    timer = setTimeout(() => {
      if (simularErro) {
        removerListeners();
        reject(
          new Error(
            'Servidor https://api.campus.iftm.edu.br/eventos indisponível no momento.'
          )
        );
        return;
      }

      atualizacaoCount += 1;
      const reducaoVagas = atualizacaoCount > 1 ? 1 : 0;

      removerListeners();
      resolve([
        {
          id: 'evt-01',
          titulo: 'Semana Nacional de Ciência e Tecnologia',
          local: 'Auditório Bloco B',
          data: '21 Out',
          horario: '19:00',
          vagasTotais: 120,
          vagasDisponiveis: Math.max(0, 18 - reducaoVagas * 6),
          categoria: 'Tecnologia',
          palestrante: 'Prof.ª Dra. Camila Ribeiro · IFTM',
          descricao:
            'Abertura oficial da Semana Nacional de Tecnologia no Campus Uberlândia Centro, ' +
            'com painéis sobre inovação regional, projetos de extensão e demonstrações de robótica.',
        },
        {
          id: 'evt-02',
          titulo: 'Oficina de Gerenciamento de Estado Mobile',
          local: 'Lab. Informática 04',
          data: '22 Out',
          horario: '14:00',
          vagasTotais: 36,
          vagasDisponiveis: Math.max(0, 12 - reducaoVagas * 12),
          categoria: 'Oficina',
          palestrante: 'Equipe PAPDM · Sistemas para Internet',
          descricao:
            'Estudo prático sobre arquitetura de estado, eliminação de estados derivados, ' +
            'imutabilidade, máquina de estados e cancelamento seguro de requisições assíncronas.',
        },
        {
          id: 'evt-03',
          titulo: 'Hackathon Campus Uberlândia Centro',
          local: 'Espaço Maker & Sala 202',
          data: '24 Out',
          horario: '08:30',
          vagasTotais: 60,
          vagasDisponiveis: Math.max(0, 9 - reducaoVagas * 2),
          categoria: 'Maratona',
          palestrante: 'Núcleo de Empreendedorismo IFTM',
          descricao:
            'Maratona de 12 horas para prototipar soluções digitais voltadas à vida acadêmica, ' +
            'mobilidade urbana e sustentabilidade no campus.',
        },
        {
          id: 'evt-04',
          titulo: 'Mostra de Projetos de Extensão',
          local: 'Pátio Central',
          data: '25 Out',
          horario: '16:00',
          vagasTotais: 200,
          vagasDisponiveis: 45,
          categoria: 'Extensão',
          palestrante: 'Coordenação de Extensão · Campus UDI Centro',
          descricao:
            'Exposição aberta à comunidade dos projetos desenvolvidos por estudantes e docentes ' +
            'em parceria com instituições e empresas do Triângulo Mineiro.',
        },
        {
          id: 'evt-05',
          titulo: 'Seminário de Inteligência Artificial Aplicada',
          local: 'Anfiteatro Bloco A',
          data: '27 Out',
          horario: '19:30',
          vagasTotais: 90,
          vagasDisponiveis: 6,
          categoria: 'Seminário',
          palestrante: 'Me. Rafael Nogueira · Ciência de Dados',
          descricao:
            'Discussão técnica sobre arquiteturas modernas de IA, ética em sistemas de recomendação ' +
            'e aplicações práticas para pequenos negócios.',
        },
        {
          id: 'evt-06',
          titulo: 'Workshop de Acessibilidade e UX',
          local: 'Lab. Design Digital',
          data: '29 Out',
          horario: '15:00',
          vagasTotais: 30,
          vagasDisponiveis: 0,
          categoria: 'Design',
          palestrante: 'Esp. Juliana Moura · UX Research',
          descricao:
            'Práticas essenciais de acessibilidade para leitores de tela, contraste de cores, ' +
            'alvos de toque e navegação inclusiva em aplicativos móveis.',
        },
      ]);
    }, 450);

    if (signal) {
      signal.addEventListener('abort', cancelar, { once: true });
    }
  });
}
