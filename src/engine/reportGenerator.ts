import type {
  InstrumentCatalogEntry,
  PersonalizedReport8Sections,
  PracticalContextItem,
} from '../types/psychometrics.ts';
import type { ScoringOutput } from './scoringEngine.ts';

const VIA_STRENGTH_INSIGHTS: Record<
  string,
  { trait: string; strength: string; caution: string; practice: string; develop: string }
> = {
  'appreciation-of-beauty': {
    trait: 'Sensibilidade estética e admiração genuína por qualidade, arte, natureza e boas entregas.',
    strength: 'Capacidade de perceber detalhes refinados e encontrar inspiração onde outros passam rápido.',
    caution: 'Pode sentir frustração em ambientes desorganizados ou excessivamente utilitários.',
    practice: 'Tende a valorizar projetos bem acabados e ambientes visualmente harmoniosos.',
    develop: 'Use seu olhar estético para elevar a qualidade do seu trabalho sem travar por perfeccionismo.',
  },
  'capacity-for-love': {
    trait: 'Valorização profunda de vínculos próximos, cuidado mútuo e expressão afetiva.',
    strength: 'Facilidade para construir relações de confiança e segurança emocional.',
    caution: 'Pode absorver em excesso as dores de pessoas queridas.',
    practice: 'Investe tempo real em ouvir, apoiar e manter laços duradouros.',
    develop: 'Cultive também limites saudáveis para não descuidar das próprias necessidades.',
  },
  'citizenship-teamwork': {
    trait: 'Senso de pertencimento, lealdade e cooperação com o grupo.',
    strength: 'Confiabilidade em entregas coletivas e disposição para somar esforços.',
    caution: 'Pode ceder às prioridades do grupo mesmo quando sua própria voz precisa aparecer.',
    practice: 'Atua como ponto de união em equipes e projetos compartilhados.',
    develop: 'Pratique expor discordâncias construtivas mantendo o espírito colaborativo.',
  },
  curiosity: {
    trait: 'Interesse ativo por novidades, perguntas abertas e exploração de temas variados.',
    strength: 'Abertura para aprender rápido e enxergar oportunidades em cenários novos.',
    caution: 'Risco de dispersar atenção entre muitos interesses simultâneos sem concluir ciclos.',
    practice: 'Faz perguntas pertinentes e busca entender o funcionamento das coisas na raiz.',
    develop: 'Combine sua curiosidade com um critério simples de priorização para fechar projetos.',
  },
  'equity-fairness': {
    trait: 'Compromisso claro com imparcialidade, regras justas e tratamento respeitoso.',
    strength: 'Decisões equilibradas que transmitem segurança e credibilidade às pessoas.',
    caution: 'Pode se desgastar intensamente diante de favoritismos ou incoerências.',
    practice: 'Costuma mediar conflitos considerando os diferentes lados envolvidos.',
    develop: 'Lembre-se de equilibrar justiça objetiva com empatia pelo contexto individual.',
  },
  'forgiveness-mercy': {
    trait: 'Disposição para deixar mágoas para trás e oferecer segundas chances ponderadas.',
    strength: 'Menor acúmulo de ressentimento e maior leveza na convivência.',
    caution: 'Cuidado para não confundir perdão com tolerância repetida a limites desrespeitados.',
    practice: 'Facilita recomeços em relações pessoais e parcerias de trabalho.',
    develop: 'Associe a capacidade de perdoar a combinados claros sobre o que precisa mudar.',
  },
  gratitude: {
    trait: 'Reconhecimento frequente pelo que funciona e pelas pessoas que contribuem com sua jornada.',
    strength: 'Maior estabilidade emocional e capacidade de construir relacionamentos positivos.',
    caution: 'Evite usar a gratidão para minimizar incômodos reais que merecem solução.',
    practice: 'Costuma agradecer de forma genuína e perceber avanços cotidianos.',
    develop: 'Transforme o reconhecimento em feedbacks específicos para quem trabalha ou convive com você.',
  },
  'hope-optimism': {
    trait: 'Orientação construtiva para o futuro e confiança na capacidade de superar obstáculos.',
    strength: 'Resiliência diante de imprevistos e energia para manter o grupo engajado.',
    caution: 'Pode subestimar riscos operacionais se não checar cenários adversos.',
    practice: 'Enxerga caminhos possíveis mesmo quando um plano inicial falha.',
    develop: 'Una sua visão positiva a um plano B concreto para prazos e recursos.',
  },
  'humor-playfulness': {
    trait: 'Leveza no convívio e habilidade para aliviar tensões sem perder o respeito.',
    strength: 'Facilidade para criar conexão rápida e tornar ambientes difíceis mais respiráveis.',
    caution: 'Em conversas muito sensíveis, o humor rápido pode soar como desvio do assunto.',
    practice: 'Ajuda equipes e familiares a atravessarem dias pesados com mais equilíbrio.',
    develop: 'Observe o tempo certo entre descontrair e sustentar conversas sérias.',
  },
  perseverance: {
    trait: 'Consistência na execução e disposição para concluir o que começou.',
    strength: 'Alta confiabilidade em metas de médio e longo prazo.',
    caution: 'Pode insistir em estratégias que já deram sinais claros de precisar de ajuste.',
    practice: 'Mantém ritmo mesmo quando a novidade inicial da tarefa passa.',
    develop: 'Faça pausas periódicas para avaliar se o esforço ainda está na direção certa.',
  },
  integrity: {
    trait: 'Coerência entre discurso, valores pessoais e atitudes cotidianas.',
    strength: 'Postura transparente que sustenta confiança duradoura.',
    caution: 'Pode se cobrar excessivamente ou ser duro(a) demais consigo ao errar.',
    practice: 'Assume responsabilidades de frente e cumpre combinados.',
    develop: 'Use a mesma honestidade para reconhecer seus limites antes de assumir novas demandas.',
  },
  judgment: {
    trait: 'Hábito de pesar prós e contras, revisar evidências e evitar conclusões apressadas.',
    strength: 'Tomada de decisão sólida e menor vulnerabilidade a impulsos ou modismos.',
    caution: 'Pode demorar para decidir quando busca certeza absoluta.',
    practice: 'Ajuda outras pessoas a enxergarem lacunas lógicas em planos.',
    develop: 'Defina um limite de tempo para análise antes de partir para o teste prático.',
  },
  kindness: {
    trait: 'Atenção genuína ao bem-estar alheio e prontidão para ajudar na prática.',
    strength: 'Generosidade cotidiana que fortalece redes de apoio.',
    caution: 'Risco de dizer "sim" para todos e ficar sem tempo para tarefas próprias.',
    practice: 'Percebe rapidamente quando alguém precisa de suporte concreto.',
    develop: 'Proteja blocos fixos da sua agenda antes de assumir favores extras.',
  },
  leadership: {
    trait: 'Capacidade de organizar pessoas em torno de objetivos comuns com firmeza e justiça.',
    strength: 'Clareza para coordenar esforços e dar direção em cenários confusos.',
    caution: 'Pode assumir responsabilidade excessiva pelos resultados do grupo.',
    practice: 'Naturalmente estrutura papéis, prioridades e próximos passos em grupo.',
    develop: 'Pratique delegar não só tarefas, mas também espaço de decisão.',
  },
  'love-of-learning': {
    trait: 'Satisfação em aprofundar conhecimentos e dominar novas competências.',
    strength: 'Atualização contínua e autonomia intelectual.',
    caution: 'Pode acumular cursos e leituras sem aplicar o conteúdo no dia a dia.',
    practice: 'Mergulha com prazer em manuais, livros e temas complexos.',
    develop: 'Para cada novo tema estudado, defina uma aplicação prática imediata.',
  },
  'modesty-humility': {
    trait: 'Postura discreta que deixa os resultados falarem sem necessidade de autopromoção.',
    strength: 'Facilidade para reconhecer erros, ouvir feedbacks e trabalhar sem vaidade.',
    caution: 'Em ambientes competitivos, suas entregas podem passar despercebidas.',
    practice: 'Colabora sem disputar holofotes e valoriza o mérito dos colegas.',
    develop: 'Pratique registrar e comunicar seus resultados com naturalidade e objetividade.',
  },
  creativity: {
    trait: 'Busca por caminhos originais e combinações inéditas para resolver problemas.',
    strength: 'Capacidade de destravar impasses quando métodos tradicionais não funcionam.',
    caution: 'Rotinas muito repetitivas e rígidas tendem a drenar seu interesse.',
    practice: 'Propõe melhorias, formatos novos e soluções fora do padrão.',
    develop: 'Associe suas ideias novas a critérios simples de viabilidade e prazo.',
  },
  perspective: {
    trait: 'Visão ampla de contexto para distinguir o essencial do acessório.',
    strength: 'Capacidade de oferecer conselhos maduros e manter serenidade em crises.',
    caution: 'Pode parecer distante se focar só no quadro geral e pular detalhes imediatos.',
    practice: 'Pessoas próximas costumam pedir sua opinião antes de decisões importantes.',
    develop: 'Traduza sua visão estratégica em passos simples que outros consigam executar.',
  },
  prudence: {
    trait: 'Cuidado na escolha de caminhos e antecipação de consequências antes de agir.',
    strength: 'Redução de erros evitáveis, desperdícios e arrependimentos.',
    caution: 'Excesso de cautela pode adiar oportunidades que exigem algum risco calculado.',
    practice: 'Planeja margens de segurança financeiras, de tempo e de qualidade.',
    develop: 'Diferencie riscos irreversíveis de experimentos seguros de baixo custo.',
  },
  'self-regulation': {
    trait: 'Disciplina para alinhar impulsos imediatos a objetivos de longo prazo.',
    strength: 'Constância em hábitos saudáveis, foco e gestão emocional.',
    caution: 'Autocontrole rígido demais pode gerar cansaço ou pouca flexibilidade para descanso.',
    practice: 'Mantém rotina organizada mesmo diante de distrações.',
    develop: 'Inclua pausas intencionais e recompensas saudáveis na sua rotina.',
  },
  'social-intelligence': {
    trait: 'Leitura apurada de sinais emocionais, intenções e dinâmicas entre pessoas.',
    strength: 'Tato para adaptar a comunicação ao interlocutor e conduzir conversas delicadas.',
    caution: 'Pode ficar hiperatento(a) às reações alheias em ambientes tensos.',
    practice: 'Identifica rapidamente climas de grupo e necessidades não ditas.',
    develop: 'Confirme suas percepções fazendo perguntas abertas em vez de supor tudo sozinho(a).',
  },
  spirituality: {
    trait: 'Busca por sentido amplo, coerência existencial e valores que orientam a vida.',
    strength: 'Âncora interna de propósito em momentos de transição ou perda.',
    caution: 'Pode sentir desconexão em ambientes que tratam tudo apenas por metas numéricas.',
    practice: 'Conecta decisões cotidianas a um propósito maior.',
    develop: 'Traduza seus valores em escolhas concretas na rotina semanal.',
  },
  valor: {
    trait: 'Disposição para defender convicções e enfrentar situações difíceis sem recuar por medo.',
    strength: 'Firmeza em conversas difíceis e iniciativa diante de desafios.',
    caution: 'Em situações tensas, a franqueza direta pode soar ríspida se faltar tato.',
    practice: 'Posiciona-se com clareza mesmo quando uma opinião não é popular.',
    develop: 'Combine coragem com escuta ativa para ampliar a adesão às suas posições.',
  },
  zest: {
    trait: 'Energia física e mental elevada para encarar o dia com disposição.',
    strength: 'Vitalidade contagiante e prontidão para colocar projetos em movimento.',
    caution: 'Pode sobrecarregar a agenda aceitando estímulos além da capacidade de recuperação.',
    practice: 'Inicia atividades com entusiasmo e anima quem está ao redor.',
    develop: 'Respeite ciclos de sono e desaceleração para sustentar essa energia no longo prazo.',
  },
};

function buildFooter(instrument: InstrumentCatalogEntry): string {
  const parts = [
    `${instrument.dossier.fullName} · Versão: ${instrument.dossier.versionUsed}`,
    `Fonte: ${instrument.dossier.originalAuthor}`,
    `Direitos: ${instrument.dossier.usageRightsStatus}`,
  ];
  if (instrument.dossier.mandatoryAttribution) {
    parts.push(`Crédito obrigatório: ${instrument.dossier.mandatoryAttribution}`);
  }
  return parts.join(' | ');
}

export function generatePersonalizedReport(
  instrument: InstrumentCatalogEntry,
  scoring: ScoringOutput
): PersonalizedReport8Sections {
  const footer = buildFooter(instrument);

  // 1. OEJTS 1.2
  if (instrument.id === 'inst:oejts12:v1') {
    const [ei, sn, tf, jp] = scoring.dimensions;
    const type = scoring.oejtsType ?? 'INTJ';
    const ePct = ei.extra?.rightPct ?? 50;
    const iPct = ei.extra?.leftPct ?? 50;
    const nPct = sn.extra?.rightPct ?? 50;
    const sPct = sn.extra?.leftPct ?? 50;
    const tPct = tf.extra?.rightPct ?? 50;
    const fPct = tf.extra?.leftPct ?? 50;
    const pPct = jp.extra?.rightPct ?? 50;
    const jPct = jp.extra?.leftPct ?? 50;

    const isE = ePct > 50;
    const isN = nPct > 50;
    const isT = tPct > 50;
    const isP = pPct > 50;

    const balancedAxes = scoring.dimensions
      .filter((d) => d.extra?.clarity === 'Equilibrada')
      .map((d) => d.shortName);

    const strongAxes = scoring.dimensions
      .filter((d) => d.extra?.clarity === 'Clara')
      .map((d) => d.bandLabel ?? d.shortName);

    const whatItMeans =
      `Seu resultado indica tendência ao padrão ${type}, que descreve suas preferências mais confortáveis no dia a dia — e não uma caixa rígida de personalidade. ` +
      (balancedAxes.length > 0
        ? `Nos eixos ${balancedAxes.join(' e ')}, suas respostas ficaram próximas do centro, mostrando facilidade para transitar entre os dois estilos conforme o contexto.`
        : `Suas preferências apareceram bem definidas nos quatro eixos avaliados, mostrando um estilo recorrente de energia, foco, decisão e organização.`);

    const mainCharacteristics = [
      isE
        ? `Energia voltada para fora (${ePct}% Extroversão): você tende a pensar melhor conversando, trocando ideias e interagindo com o ambiente.`
        : `Energia voltada para dentro (${iPct}% Introversão): você tende a processar melhor ideias com calma e precisa de momentos individuais para recarregar.`,
      isN
        ? `Atenção voltada para padrões e futuro (${nPct}% Intuição): você costuma buscar significados, conexões amplas e novas possibilidades.`
        : `Atenção voltada para fatos concretos (${sPct}% Sensação): você valoriza informações práticas, experiência direta e detalhes observáveis no presente.`,
      isT
        ? `Decisão guiada por análise lógica (${tPct}% Pensamento): diante de escolhas difíceis, tende a priorizar coerência, critérios objetivos e imparcialidade.`
        : `Decisão guiada por valores e impacto humano (${fPct}% Sentimento): diante de escolhas difíceis, tende a considerar primeiro como as pessoas serão afetadas.`,
      isP
        ? `Rotina flexível e exploratória (${pPct}% Percepção): prefere manter opções abertas, adaptar planos em movimento e reagir ao que surge.`
        : `Rotina estruturada e previsível (${jPct}% Julgamento): sente mais conforto quando prazos, listas e etapas estão definidos com antecedência.`,
    ];

    const strengths = [
      isE ? 'Facilidade para iniciar conversas, mobilizar pessoas e testar ideias em voz alta.' : 'Capacidade de escuta profunda, concentração sustentada e reflexão antes de agir.',
      isN ? 'Visão de conjunto para conectar temas distantes e imaginar soluções originais.' : 'Praticidade e precisão para transformar ideias em rotinas executáveis.',
      isT ? 'Clareza para avaliar problemas sem se perder em pressões emocionais momentâneas.' : 'Sensibilidade relacional para perceber climas de equipe e construir consenso.',
      isP ? 'Jogo de cintura para lidar com mudanças inesperadas sem travar.' : 'Disciplina de fechamento para cumprir combinados e manter prazos sob controle.',
    ];

    const attentionPoints = [
      isE ? 'Evite preencher toda a agenda com interações a ponto de reduzir seu tempo de síntese individual.' : 'Cuidado para não reter boas ideias por tempo demais antes de compartilhá-las com o grupo.',
      isN ? 'Atenção a detalhes operacionais e prazos concretos que sustentam grandes visões.' : 'Reserve espaço para questionar rotinas antigas mesmo quando elas parecem funcionar bem.',
      isT ? 'Ao dar feedbacks diretos, considere como a outra pessoa receberá a mensagem.' : 'Em decisões difíceis, lembre-se de que dizer "não" com clareza também protege relações.',
      isP ? 'Crie marcos mínimos de conclusão para evitar acúmulo de tarefas abertas na reta final.' : 'Pratique tolerar ajustes de rota quando surgirem informações novas relevantes.',
    ];

    const practicalAppearances: PracticalContextItem[] = [
      {
        domain: 'Trabalho',
        text: `${isN ? 'Prefere projetos onde possa enxergar propósito e desenho estratégico' : 'Entrega melhor quando objetivos, recursos e etapas estão claros'}, atuando com ${isP ? 'adaptabilidade a demandas dinâmicas' : 'planejamento sequencial e previsibilidade'}.`,
      },
      {
        domain: 'Tomada de decisões',
        text: `Combina ${isN ? 'leitura de possibilidades futuras' : 'fatos já comprovados'} com ${isT ? 'critérios lógicos e custo-benefício' : 'impacto nos valores e nas pessoas envolvidas'}.`,
      },
      {
        domain: 'Relacionamentos',
        text: `${isE ? 'Tende a demonstrar interesse por meio de presença ativa e diálogo frequente' : 'Valoriza conversas mais profundas em grupos menores'}, buscando equilíbrio com pessoas de estilo ${!isP ? 'mais espontâneo' : 'mais metódico'}.`,
      },
      {
        domain: 'Aprendizagem',
        text: `${isN ? 'Aprende melhor entendendo primeiro o conceito geral antes dos exercícios' : 'Aprende melhor com exemplos concretos e aplicação prática imediata'}.`,
      },
    ];

    const howToDevelop = [
      isE
        ? 'Reserve 20 minutos diários sem notificações para organizar prioridades antes de responder demandas externas.'
        : 'Em reuniões importantes, anote previamente 2 pontos que deseja posicionar logo nos primeiros minutos.',
      isT
        ? 'Antes de encerrar uma análise técnica, pergunte explicitamente como os envolvidos se sentem com a mudança.'
        : 'Em negociações difíceis, liste 3 critérios objetivos em papel para não decidir apenas por desconforto emocional.',
      isP
        ? 'Use entregas intermediárias curtas (check-ins de 48h) em projetos longos para evitar correria de última hora.'
        : 'Separe um bloco semanal livre de compromissos fixos para lidar com imprevistos sem estresse.',
    ];

    return {
      headlineResult: `Perfil ${type}`,
      primaryMetricLabel: 'Clareza das Dimensões',
      primaryMetricValue:
        strongAxes.length > 0
          ? `${strongAxes.length} de 4 eixos com tendência clara`
          : 'Perfil com flexibilidade entre polos',
      whatItMeans,
      mainCharacteristics,
      strengths,
      attentionPoints,
      practicalAppearances,
      howToDevelop,
      finalSummary: `Seu perfil ${type} sintetiza suas preferências atuais entre ${ei.extra?.leftPole}/${ei.extra?.rightPole}, ${sn.extra?.leftPole}/${sn.extra?.rightPole}, ${tf.extra?.leftPole}/${tf.extra?.rightPole} e ${jp.extra?.leftPole}/${jp.extra?.rightPole}. ${scoring.oejtsConsistencyNote ?? ''} Use essas tendências como mapa de autoconhecimento prático, nunca como limite para o que você pode aprender.`,
      sentinelAlerts: scoring.sentinelAlerts,
      methodologyFooter: footer,
    };
  }

  // 2. IPIP-VIA-R (24 Forças)
  if (instrument.id === 'inst:ipip_via_r:v1') {
    const top5 = scoring.dimensions.slice(0, 5);
    const bottom5 = scoring.dimensions.slice(-5);

    const topInsights = top5.map((d) => ({
      dim: d,
      info: VIA_STRENGTH_INSIGHTS[d.dimensionId],
    }));
    const bottomInsights = bottom5.map((d) => ({
      dim: d,
      info: VIA_STRENGTH_INSIGHTS[d.dimensionId],
    }));

    return {
      headlineResult: `Top 5: ${top5.map((d) => d.shortName).join(' · ')}`,
      primaryMetricLabel: 'Força nº 1',
      primaryMetricValue: `${top5[0].shortName} (${top5[0].score}/20)`,
      whatItMeans:
        `O inventário mapeou suas 24 forças de caráter em ordem de predominância. Suas cinco forças no topo (${top5.map((t) => t.shortName).join(', ')}) representam os recursos que aparecem com mais naturalidade no seu comportamento e costumam gerar maior sensação de autenticidade quando colocados em prática. As forças no final do ranking não significam defeitos — apenas recursos menos acionados hoje.`,
      mainCharacteristics: topInsights.map(
        ({ dim, info }) => `${dim.extra?.rank}º · ${dim.shortName} (${dim.score}/20): ${info?.trait ?? 'Força de caráter destacada neste perfil.'}`
      ),
      strengths: topInsights.map(
        ({ dim, info }) => `${dim.shortName}: ${info?.strength ?? 'Recurso pessoal disponível com naturalidade.'}`
      ),
      attentionPoints: [
        ...topInsights.slice(0, 2).map(
          ({ dim, info }) => `Uso excessivo de ${dim.shortName}: ${info?.caution ?? 'Observe quando essa força passa do ponto.'}`
        ),
        ...bottomInsights.slice(-2).map(
          ({ dim }) => `${dim.shortName} (${dim.score}/20 · ${dim.extra?.rank}º lugar): aparece com menor frequência hoje e pode exigir esforço intencional quando a situação pedir.`
        ),
      ],
      practicalAppearances: [
        {
          domain: 'Vida pessoal',
          text: `${topInsights[0].dim.shortName} e ${topInsights[1].dim.shortName} tendem a guiar suas escolhas de lazer e bem-estar: ${topInsights[0].info?.practice ?? ''}`,
        },
        {
          domain: 'Trabalho',
          text: `No ambiente profissional, você entrega seu melhor valor quando consegue combinar ${topInsights[0].dim.shortName} com ${topInsights[2].dim.shortName}.`,
        },
        {
          domain: 'Forma de lidar com desafios',
          text: `Em momentos de pressão, você tende a recorrer primeiro a ${topInsights[0].dim.shortName} e ${topInsights[1].dim.shortName}; apoiar-se também em ${bottomInsights[4].dim.shortName} pode ampliar suas opções de resposta.`,
        },
      ],
      howToDevelop: [
        ...topInsights.slice(0, 2).map(
          ({ dim, info }) => `Potencializar ${dim.shortName}: ${info?.develop ?? 'Escolha uma atividade semanal para aplicar essa força de forma consciente.'}`
        ),
        `Ativar uma força menos evidente (${bottomInsights[4].dim.shortName}): escolha uma pequena situação desta semana para exercitá-la em apoio às suas forças principais, sem tentar mudar quem você é de uma vez.`,
      ],
      finalSummary: `Suas forças predominantes (${top5.map((d) => d.shortName).join(', ')}) formam a base do seu estilo de atuação. Como cada força foi medida por 4 itens balanceados, leia a posição relativa do ranking como um guia prático para alinhar rotina, carreira e desenvolvimento contínuo.`,
      sentinelAlerts: scoring.sentinelAlerts,
      methodologyFooter: footer,
    };
  }

  // 3. IPIP BIS/BAS
  if (instrument.id === 'inst:ipip_bis_bas:v1') {
    const bis = scoring.dimensions.find((d) => d.dimensionId === 'bis-anxiety')!;
    const fun = scoring.dimensions.find((d) => d.dimensionId === 'bas-fun-seeking')!;
    const drive = scoring.dimensions.find((d) => d.dimensionId === 'bas-drive')!;
    const reward = scoring.dimensions.find((d) => d.dimensionId === 'bas-reward-responsiveness')!;

    const highBis = bis.percentage >= 60;
    const highDrive = drive.percentage >= 60;
    const highFun = fun.percentage >= 60;
    const highReward = reward.percentage >= 60;

    let profileName = 'Equilíbrio entre Cautela e Aproximação';
    let profileMeaning =
      'Você apresenta um balanço moderado entre atenção a riscos (sistema BIS) e impulso para agir em direção a metas e experiências (sistema BAS).';

    if (highBis && highDrive) {
      profileName = 'Ambição Cautelosa (Alta Atenção a Riscos + Alto Impulso)';
      profileMeaning =
        'Você sente forte motivação para conquistar metas e assumir liderança (BAS Impulso elevado), ao mesmo tempo em que monitora erros e opiniões externas com bastante rigor (BIS elevado). Esse encontro gera comprometimento alto, mas pode aumentar a autocobrança.';
    } else if (highBis && !highDrive && !highFun) {
      profileName = 'Prudência Elevada e Cautela Protetora';
      profileMeaning =
        'Seu sistema de inibição (BIS — sensibilidade a erros, críticas e riscos) está mais ativado do que sua busca por estímulos imediatos. Você tende a pensar bem antes de agir e evita exposições desnecessárias.';
    } else if (!highBis && (highDrive || highFun)) {
      profileName = 'Alta Ativação e Busca por Movimento';
      profileMeaning =
        'Seu sistema de ativação (BAS) predomina sobre o freio de cautela (BIS). Você tende a se mover rápido diante de oportunidades, metas desafiadoras ou novidades, com menor hesitação diante de riscos.';
    }

    return {
      headlineResult: profileName,
      primaryMetricLabel: 'BIS vs. BAS Predominante',
      primaryMetricValue: `BIS ${bis.score}/50 · Impulso ${drive.score}/50`,
      whatItMeans:
        `${profileMeaning} Em linguagem simples: o sistema BIS funciona como um "radar de cautela" antes de agir, enquanto o BAS funciona como o "acelerador" em direção a conquistas, novidades e recompensas.`,
      mainCharacteristics: [
        `Cautela / Inibição (BIS): ${bis.score}/50 (${bis.percentage}%) — ${highBis ? 'atenção sensível a possíveis erros, críticas e consequências.' : 'menor apreensão diante de incertezas ou julgamentos.'}`,
        `Impulso para Metas (BAS Drive): ${drive.score}/50 (${drive.percentage}%) — ${highDrive ? 'forte determinação para liderar e alcançar objetivos.' : 'ritmo mais tranquilo e menos competitivo na busca por poder ou destaque.'}`,
        `Busca por Novidade (BAS Fun-Seeking): ${fun.score}/50 (${fun.percentage}%) — ${highFun ? 'atração por espontaneidade, aventura e estímulos novos.' : 'preferência por ambientes previsíveis e menor busca por risco físico/social.'}`,
        `Sensibilidade à Recompensa (BAS Reward): ${reward.score}/30 (${reward.percentage}%) — ${highReward ? 'alta resposta positiva ao celebrar vitórias e bons retornos.' : 'reação emocional mais contida diante de estímulos e elogios'} (nota técnica: esta subescala IPIP tem consistência estatística menor que as demais e deve ser lida com cautela).`,
      ],
      strengths: [
        highBis
          ? 'Capacidade de antecipar problemas, revisar detalhes e evitar decisões imprudentes.'
          : 'Menor paralisia por medo de errar, facilitando iniciativa rápida.',
        highDrive
          ? 'Energia firme para assumir responsabilidade e tirar planos do papel.'
          : 'Capacidade de cooperar sem necessidade constante de disputar espaço.',
        highFun
          ? 'Espontaneidade e abertura para experimentar caminhos novos.'
          : 'Consistência e estabilidade diante de rotinas que exigem constância.',
      ],
      attentionPoints: [
        highBis
          ? 'Você pode hesitar mais diante de oportunidades novas ou remoer pequenas falhas depois que elas passam.'
          : 'Cuidado para não minimizar sinais de cansaço ou riscos reais em situações novas.',
        highFun
          ? 'Decisões tomadas no calor da empolgação podem gerar arrependimento se não houver um critério mínimo de checagem.'
          : 'Evite recusar experiências novas saudáveis apenas por hábito de permanecer no conhecido.',
        highDrive && highBis
          ? 'A combinação de alto impulso com alta autocrítica pode gerar tensão constante mesmo após boas entregas.'
          : 'Observe quais recompensas realmente sustentam sua motivação ao longo dos meses.',
      ],
      practicalAppearances: [
        {
          domain: 'Tomada de decisões',
          text: highBis
            ? 'Costuma mapear o que pode dar errado antes de confirmar uma escolha.'
            : 'Decide com agilidade focando no ganho esperado.',
        },
        {
          domain: 'Trabalho',
          text: highDrive
            ? 'Sente-se mais motivado(a) com metas desafiadoras, autonomia e espaço de liderança.'
            : 'Rende melhor em ambientes com ritmo sustentável e expectativas claras.',
        },
        {
          domain: 'Forma de lidar com desafios',
          text: `${highBis ? 'Tende a redobrar o preparo para evitar falhas' : 'Encara desafios como oportunidade de ação'}, buscando ${highReward ? 'reconhecimento e celebração ao concluir etapas' : 'satisfação discreta pelo dever cumprido'}.`,
        },
      ],
      howToDevelop: [
        highBis
          ? 'Em decisões reversíveis, defina um limite de tempo para analisar riscos e teste um passo pequeno em vez de buscar garantia total.'
          : 'Antes de aceitar grandes compromissos por entusiasmo, aplique a regra da pausa de 24 horas para revisar prazos e custos.',
        highDrive
          ? 'Inclua momentos objetivos de encerramento de tarefas para celebrar conquistas antes de pular para a próxima meta.'
          : 'Conecte metas de longo prazo a pequenos avanços semanais visíveis para manter o engajamento.',
      ],
      finalSummary: `Seu perfil mostra BIS em ${bis.percentage}% e ativação BAS variando entre ${drive.percentage}% (Impulso), ${fun.percentage}% (Novidade) e ${reward.percentage}% (Recompensa). Lembramos que estas são as escalas públicas do IPIP para os construtos de inibição e ativação comportamental, funcionando como guia prático de motivação cotidiana.`,
      sentinelAlerts: scoring.sentinelAlerts,
      methodologyFooter: footer,
    };
  }

  // 4. WHO-5
  if (instrument.id === 'inst:who5:v1') {
    const score = scoring.overallScore ?? 0;
    const isGood = score >= 51;
    const isReduced = score >= 29 && score <= 50;

    return {
      headlineResult: `${score}/100 — ${isGood ? 'Bem-Estar Preservado' : isReduced ? 'Bem-Estar Reduzido' : 'Bem-Estar Muito Reduzido'}`,
      primaryMetricLabel: 'Índice WHO-5',
      primaryMetricValue: `${score} / 100`,
      whatItMeans: isGood
        ? 'Nas últimas duas semanas, você relatou níveis preservados de bom humor, calma, energia e interesse pelo seu dia a dia. Esse resultado reflete seu estado subjetivo recente (últimos 14 dias), que é diferente da sua autoestima global ou da avaliação ampla de toda a sua vida.'
        : isReduced
        ? 'Sua pontuação de 50 ou menos indica que, nas últimas duas semanas, sua vitalidade, descanso ou sensação de interesse cotidiano estiveram abaixo do desejado. Isso não é um diagnóstico médico, mas um sinal útil de que vale observar sobrecarga, sono e considerar conversar com um profissional de saúde.'
        : 'Sua pontuação igual ou abaixo de 28 aponta um rebaixamento expressivo do seu bem-estar emocional e físico nas últimas duas semanas. A literatura da OMS recomenda atenção cuidadosa e avaliação clínica complementar (por exemplo, para investigar fadiga intensa ou sintomas depressivos).',
      mainCharacteristics: [
        `Escore transformado: ${score} de 100 (soma bruta ${Math.round(score / 4)} de 25 multiplicada por 4).`,
        isGood
          ? 'Presença consistente de disposição física, tranquilidade e conexão com atividades interessantes.'
          : 'Redução percebida em energia, descanso matinal, calma ou prazer nas atividades recentes.',
        'Janela temporal estritamente recente (últimas 2 semanas), sensível a mudanças de rotina, sono e estresse.',
      ],
      strengths: isGood
        ? [
            'Boa reserva atual de energia e vitalidade cotidiana.',
            'Capacidade preservada de sentir interesse e satisfação nas rotinas.',
          ]
        : [
            'Reconhecer a queda recente de energia cedo permite agir antes que o desgaste se cronifique.',
            'O índice funciona como termômetro claro para acompanhar sua recuperação ao longo das próximas semanas.',
          ],
      attentionPoints: isGood
        ? [
            'Mesmo com bem-estar positivo hoje, cuide para manter os hábitos de sono e descanso que sustentam esse resultado.',
          ]
        : [
            'Evite normalizar exaustão contínua ou acordar cansado(a) todos os dias como "apenas fase".',
            'Se esse resultado persistir por mais de duas semanas, busque avaliação profissional qualificada.',
          ],
      practicalAppearances: [
        {
          domain: 'Vida pessoal',
          text: isGood
            ? 'Tende a acordar com disposição razoável e encontrar atividades prazerosas fora das obrigações.'
            : 'Pode sentir que tarefas simples consomem mais energia do que o habitual e que o descanso não está reparando plenamente.',
        },
        {
          domain: 'Trabalho',
          text: isGood
            ? 'Maior estabilidade para lidar com prazos sem esgotamento imediato.'
            : 'A queda de vigor recente pode reduzir concentração e motivação mesmo em tarefas que antes eram simples.',
        },
      ],
      howToDevelop: isGood
        ? [
            'Identifique quais 2 hábitos das últimas duas semanas (sono, movimento, lazer, pausas) mais sustentaram seu bem-estar e proteja-os na agenda.',
            'Integre este resultado ao mapa PERMA do Assessment COMET para observar se sentido, relações e realizações estão igualmente equilibrados.',
          ]
        : [
            'Revise imediatamente três pilares básicos nesta semana: regularidade de sono, exposição à luz natural e redução de sobrecargas adiáveis.',
            'Compartilhe este resultado em uma consulta psicológica ou médica caso o desânimo ou cansaço venha acompanhado de tristeza persistente.',
          ],
      finalSummary: `Seu WHO-5 atual é ${score}/100 (${isGood ? 'bem-estar preservado' : 'sinal de redução recente do bem-estar'}). Este indicador complementa o modelo PERMA avaliando especificamente como você se sentiu nas últimas duas semanas, sem substituir medidas de autoestima ou satisfação global com a vida.`,
      sentinelAlerts: scoring.sentinelAlerts,
      methodologyFooter: footer,
    };
  }

  // 5. PROFESSIONAL INSTRUMENTS (All 14 active screeners)
  const professionalDisclaimer =
    'AVISO PROFISSIONAL OBRIGATÓRIO: Este instrumento é uma medida padronizada de rastreamento e acompanhamento quantitativo. Seu resultado NÃO constitui diagnóstico clínico, nosológico ou psiquiátrico e deve ser interpretado exclusivamente dentro de avaliação clínica integral por profissional habilitado.';

  if (instrument.id === 'inst:dass21:v1') {
    const dep = scoring.dimensions.find((d) => d.dimensionId === 'depression')!;
    const anx = scoring.dimensions.find((d) => d.dimensionId === 'anxiety')!;
    const str = scoring.dimensions.find((d) => d.dimensionId === 'stress')!;
    const elevated = [dep, anx, str].filter((d) => d.bandTone === 'caution' || d.bandTone === 'alert');

    return {
      headlineResult: `Depressão ${dep.score} · Ansiedade ${anx.score} · Estresse ${str.score}`,
      primaryMetricLabel: 'Dimensões em Atenção',
      primaryMetricValue: elevated.length > 0 ? elevated.map((e) => e.shortName).join(', ') : 'Todas na faixa normal/leve',
      whatItMeans:
        'A DASS-21 avalia três estados emocionais distintos na última semana: Depressão (perda de ânimo e prazer), Ansiedade (reações físicas de medo e tensão aguda) e Estresse (irritabilidade, pressa e dificuldade de relaxar). As pontuações já estão multiplicadas por 2 para seguir os critérios oficiais do manual.',
      mainCharacteristics: [
        `Depressão: ${dep.score}/42 — ${dep.bandLabel}.`,
        `Ansiedade: ${anx.score}/42 — ${anx.bandLabel}.`,
        `Estresse: ${str.score}/42 — ${str.bandLabel}.`,
      ],
      strengths: [
        'Permite distinguir se o desconforto predominante é de esgotamento/tensão (Estresse), ativação ansiosa ou rebaixamento de humor (Depressão).',
        elevated.length === 0
          ? 'Os três eixos mantiveram-se em faixas baixas na última semana, indicando boa estabilidade emocional recente.'
          : 'A diferenciação por subescala orienta intervenções clínicas muito mais direcionadas.',
      ],
      attentionPoints:
        elevated.length > 0
          ? elevated.map((e) => `${e.shortName} (${e.bandLabel}): merece investigação clínica focada nos sintomas correspondentes da última semana.`)
          : ['Nenhuma dimensão atingiu faixa moderada ou severa nesta aplicação.'],
      practicalAppearances: [
        {
          domain: 'Vida pessoal',
          text: 'Permite observar se há maior peso em tensão cotidiana (dificuldade para desligar), sintomas físicos de alarme ou falta de prazer nas rotinas.',
        },
        {
          domain: 'Trabalho',
          text: 'Auxilia na diferenciação entre sobrecarga crônica de demandas (Estresse) e sintomas afetivos que pedem suporte clínico.',
        },
      ],
      howToDevelop: [
        'Utilizar os escores por subescala como linha de base para reavaliação periódica ao longo do acompanhamento.',
        elevated.length > 0
          ? 'Realizar entrevista clínica estruturada focada nas dimensões mais elevadas e avaliar suporte terapêutico ou médico.'
          : 'Manter estratégias preventivas de regulação de estresse e acompanhamento conforme demanda do paciente.',
      ],
      finalSummary: `Perfil DASS-21: Depressão ${dep.score} (${dep.bandLabel}), Ansiedade ${anx.score} (${anx.bandLabel}) e Estresse ${str.score} (${str.bandLabel}). ${elevated.length > 0 ? 'Recomenda-se aprofundamento clínico nas dimensões acima da faixa leve.' : 'Sem elevações expressivas nesta triagem.'}`,
      sentinelAlerts: scoring.sentinelAlerts,
      professionalDisclaimer,
      referralNote: instrument.referralGuidance,
      methodologyFooter: footer,
    };
  }

  if (instrument.id === 'inst:pcl5:v1') {
    const total = scoring.overallScore ?? 0;
    const above31 = total >= 31;
    return {
      headlineResult: `Escore Total ${total}/80`,
      primaryMetricLabel: 'Referência Provisória VA',
      primaryMetricValue: above31 ? 'Dentro/Acima de 31–33' : 'Abaixo de 31',
      whatItMeans:
        'O PCL-5 mede a intensidade de sintomas ligados a uma experiência muito estressante ou traumática no último mês, organizados nos 4 agrupamentos do DSM-5: B (lembranças intrusivas), C (evitação), D (mudanças negativas em pensamentos e humor) e E (estado de alerta e reatividade). Conforme o National Center for PTSD (VA), a faixa entre 31 e 33 pontos é uma referência provisória de pesquisa inicial, devendo o clínico ponderar o contexto.',
      mainCharacteristics: scoring.dimensions.map((d) => `${d.name}: ${d.score}/${d.maxScore} — ${d.bandLabel}`),
      strengths: [
        'Mapeia com precisão quais dos 4 agrupamentos sintomáticos (Intrusão, Evitação, Cognição/Humor ou Hiperexcitabilidade) concentram maior sofrimento atual.',
      ],
      attentionPoints: [
        above31
          ? `A pontuação total (${total}/80) atingiu ou superou o intervalo provisório 31–33 indicado pelo VA, sugerindo investigação clínica estruturada para TEPT.`
          : `Embora o total (${total}/80) esteja abaixo de 31, observe individualmente clusters com múltiplos itens ≥ 2 para não subestimar sofrimento focal.`,
      ],
      practicalAppearances: [
        {
          domain: 'Forma de lidar com desafios',
          text: 'Sintomas nos clusters C e E costumam aparecer no cotidiano como evitação de lugares/conversas, hipervigilância e alteração do sono.',
        },
        {
          domain: 'Relacionamentos',
          text: 'Alterações do cluster D podem gerar afastamento afetivo, culpa excessiva ou dificuldade de sentir emoções positivas.',
        },
      ],
      howToDevelop: [
        'Correlacionar os escores dos clusters B–E com a história clínica do evento índice e entrevista diagnóstica (ex.: CAPS-5).',
        'Acompanhar a evolução longitudinal do escore total para verificar resposta a psicoterapias focadas em trauma.',
      ],
      finalSummary: `PCL-5 total de ${total}/80 (${scoring.overallLabel}). O resultado orienta investigação clínica estruturada por clusters, sem substituir avaliação diagnóstica presencial.`,
      sentinelAlerts: scoring.sentinelAlerts,
      professionalDisclaimer,
      referralNote: instrument.referralGuidance,
      methodologyFooter: footer,
    };
  }

  // Generic tailored builder for single-score / dual-score professional screeners (PHQ-9, PHQ-8, PHQ-4, PHQ-15, GAD-7, CES-D, K10, K6, GDS-15, PC-PTSD-5, ASRS-6, AUDIT)
  const mainDim = scoring.dimensions[0];
  const tone = mainDim?.bandTone ?? 'neutral';
  const scoreDisplay =
    instrument.id === 'inst:phq4:v1'
      ? scoring.overallLabel ?? ''
      : `${scoring.overallScore ?? mainDim.score}/${mainDim.maxScore}`;

  const severityHigh = tone === 'alert' || tone === 'caution';

  const professionalSummaryMap: Record<string, string> = {
    'inst:phq9:v1':
      'O PHQ-9 rastreia a frequência de nove sintomas depressivos nas últimas duas semanas. Pontuações a partir de 10 indicam necessidade de avaliação clínica detalhada.',
    'inst:phq8:v1':
      'O PHQ-8 avalia a gravidade dos sintomas depressivos nas últimas duas semanas com os mesmos cortes do PHQ-9, omitindo a questão sobre autolesão.',
    'inst:phq4:v1':
      'O PHQ-4 combina dois itens de ansiedade (GAD-2) e dois itens de humor deprimido (PHQ-2). Pontuação ≥ 3 em qualquer uma das subescalas orienta aplicação da versão completa.',
    'inst:phq15:v1':
      'O PHQ-15 mensura a carga de sintomas físicos percebidos nas últimas 4 semanas. Sintomas somáticos altos pedem avaliação médica conjunta para descartar causas orgânicas.',
    'inst:gad7:v1':
      'O GAD-7 mensura a frequência de preocupação excessiva, tensão e irritabilidade ansiosa nas últimas duas semanas.',
    'inst:cesd:v1':
      'A CES-D avalia sintomatologia depressiva na semana recente (0–60), considerando 16 ou mais pontos como sinalizador clássico de sintomas elevados.',
    'inst:k10:v1':
      'A K10 mede sofrimento psicológico inespecífico nos últimos 30 dias (10–50), funcionando como indicador global de sobrecarga emocional.',
    'inst:k6:v1':
      'A K6 avalia sofrimento psicológico nos últimos 30 dias em 6 itens (0–24), onde escores ≥ 13 indicam provável sofrimento psicológico grave.',
    'inst:gds15:v1':
      'A GDS-15 rastreia sintomas depressivos na população idosa evitando viés de queixas físicas do envelhecimento. Escores acima de 5 justificam entrevista clínica.',
    'inst:pc_ptsd_5:v1':
      'O PC-PTSD-5 verifica exposição prévia a eventos traumáticos e a presença de cinco reações pós-traumáticas no último mês.',
    'inst:asrs6:v1':
      'A ASRS-6 (Parte A) identifica quantos dos seis sintomas nucleares de desatenção e hiperatividade atingiram frequência relevante nos últimos 6 meses.',
    'inst:audit:v1':
      'O AUDIT da OMS classifica o padrão de consumo de álcool nos últimos 12 meses em quatro zonas progressivas de risco e orientação clínica.',
  };

  return {
    headlineResult: `${instrument.code}: ${scoreDisplay}`,
    primaryMetricLabel: 'Classificação de Rastreamento',
    primaryMetricValue: scoring.overallLabel ?? mainDim.bandLabel ?? scoreDisplay,
    whatItMeans: `${professionalSummaryMap[instrument.id] ?? instrument.purpose} ${
      severityHigh
        ? 'O resultado atual ficou em faixa de atenção ou elevação clínica, justificando aprofundamento profissional.'
        : 'O resultado atual manteve-se abaixo dos limiares principais de risco desta escala.'
    }`,
    mainCharacteristics: scoring.dimensions.map(
      (d) => `${d.name}: ${d.score}/${d.maxScore}${d.bandLabel ? ` — ${d.bandLabel}` : ''}`
    ),
    strengths: severityHigh
      ? [
          'A detecção estruturada por escala validada permite direcionar acolhimento e investigação antes do agravamento do quadro.',
        ]
      : [
          'Pontuação abaixo dos limiares de maior gravidade nesta janela temporal avaliada.',
          'Permite estabelecer linha de base objetiva para futuras reavaliações.',
        ],
    attentionPoints: [
      ...(scoring.sentinelAlerts.map((a) => `${a.title}: ${a.message}`)),
      severityHigh
        ? `Resultado na faixa "${scoring.overallLabel ?? mainDim.bandLabel}" demanda entrevista clínica para investigar duração, impacto funcional e diagnósticos diferenciais.`
        : 'Mesmo em pontuações baixas, queixas subjetivas relevantes relatadas em consulta devem sempre ser consideradas.',
    ],
    practicalAppearances: [
      {
        domain: 'Vida pessoal',
        text: severityHigh
          ? 'Sintomas na faixa observada costumam repercutir em sono, energia diária, concentração ou regulação emocional.'
          : 'Menor interferência atual dos sintomas rastreados na rotina pessoal.',
      },
      {
        domain: 'Trabalho',
        text: severityHigh
          ? 'Pode haver impacto perceptível em ritmo de entregas, atenção sustentada ou tolerância à pressão cotidiana.'
          : 'Impacto funcional reduzido associado ao construto rastreado no período.',
      },
    ],
    howToDevelop: [
      severityHigh
        ? instrument.referralGuidance ?? 'Conduzir entrevista clínica estruturada e definir plano de cuidado ou encaminhamento.'
        : 'Registrar escore no prontuário/histórico e reaplicar apenas se houver mudança clínica ou necessidade de seguimento.',
      'Integrar os achados quantitativos com história clínica, exame do estado mental e contexto psicossocial.',
    ],
    finalSummary: `Resultado ${instrument.code}: ${scoreDisplay} (${scoring.overallLabel ?? mainDim.bandLabel ?? ''}). Trata-se de um indicador padronizado de triagem profissional e não de diagnóstico definitivo.`,
    sentinelAlerts: scoring.sentinelAlerts,
    professionalDisclaimer,
    referralNote: instrument.referralGuidance,
    methodologyFooter: footer,
  };
}
