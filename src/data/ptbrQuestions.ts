import type { ActiveQuestionnaireConfig, OptionDefinition } from '../types/psychometrics.ts';

const ipipOptionsPt: OptionDefinition[] = [
  { value: 1, label: 'Totalmente impreciso' },
  { value: 2, label: 'Moderadamente impreciso' },
  { value: 3, label: 'Nem preciso nem impreciso' },
  { value: 4, label: 'Moderadamente preciso' },
  { value: 5, label: 'Totalmente preciso' },
];

const twoWeekOptionsPt: OptionDefinition[] = [
  { value: 0, label: 'Nenhuma vez' },
  { value: 1, label: 'Vários dias' },
  { value: 2, label: 'Mais da metade dos dias' },
  { value: 3, label: 'Quase todos os dias' },
];

const kesslerLabelsPt = [
  'Nenhuma vez',
  'Um pouco do tempo',
  'Alguma parte do tempo',
  'A maior parte do tempo',
  'Todo o tempo',
];

const yesNoOptionsPt: OptionDefinition[] = [
  { value: 1, label: 'Sim' },
  { value: 0, label: 'Não' },
];

const oejtsScaleOptions: OptionDefinition[] = [
  { value: 1, label: '1 · Totalmente à esquerda' },
  { value: 2, label: '2 · Mais à esquerda' },
  { value: 3, label: '3 · Neutro' },
  { value: 4, label: '4 · Mais à direita' },
  { value: 5, label: '5 · Totalmente à direita' },
];

export const oejts12Config: ActiveQuestionnaireConfig = {
  instructions:
    'Para cada par abaixo, escolha o número de 1 a 5 que melhor representa onde você se situa naturalmente entre os dois estilos descritos.',
  timeframe: 'Preferências pessoais habituais',
  defaultOptions: oejtsScaleOptions,
  scoringMode: 'oejts12',
  missingPolicy: { strategy: 'require-complete' },
  questions: [
    { id: 'oejts-1', order: 1, text: 'Organização de tarefas', leftTrait: 'Faz listas', rightTrait: 'Confia na memória', oejtsDimension: 'JP' },
    { id: 'oejts-2', order: 2, text: 'Postura diante de ideias', leftTrait: 'Cético(a)', rightTrait: 'Prefere acreditar', oejtsDimension: 'FT' },
    { id: 'oejts-3', order: 3, text: 'Tempo sozinho(a)', leftTrait: 'Entedia-se ao ficar só', rightTrait: 'Precisa de tempo só', oejtsDimension: 'EI' },
    { id: 'oejts-4', order: 4, text: 'Visão da realidade', leftTrait: 'Aceita as coisas como são', rightTrait: 'Insatisfeito(a) com como as coisas são', oejtsDimension: 'SN' },
    { id: 'oejts-5', order: 5, text: 'Cuidado com o espaço', leftTrait: 'Mantém o ambiente arrumado', rightTrait: 'Deixa as coisas onde calhar', oejtsDimension: 'JP' },
    { id: 'oejts-6', order: 6, text: 'Lógica e emoção', leftTrait: 'Acha "robótico" um insulto', rightTrait: 'Busca ter uma mente lógica e precisa', oejtsDimension: 'FT' },
    { id: 'oejts-7', order: 7, text: 'Ritmo pessoal', leftTrait: 'Energético(a) e expansivo(a)', rightTrait: 'Calmo(a) e contido(a)', oejtsDimension: 'EI' },
    { id: 'oejts-8', order: 8, text: 'Formato de avaliação', leftTrait: 'Prefere testes de múltipla escolha', rightTrait: 'Prefere respostas dissertativas', oejtsDimension: 'SN' },
    { id: 'oejts-9', order: 9, text: 'Rotina diária', leftTrait: 'Espontâneo(a) / desordenado(a)', rightTrait: 'Organizado(a)', oejtsDimension: 'JP' },
    { id: 'oejts-10', order: 10, text: 'Sensibilidade a críticas', leftTrait: 'Magoada(o) com facilidade', rightTrait: 'Pouco abalado(a) por críticas', oejtsDimension: 'FT' },
    { id: 'oejts-11', order: 11, text: 'Ambiente de trabalho', leftTrait: 'Rende melhor em grupo', rightTrait: 'Rende melhor sozinho(a)', oejtsDimension: 'EI' },
    { id: 'oejts-12', order: 12, text: 'Foco temporal', leftTrait: 'Focado(a) no presente', rightTrait: 'Focado(a) no futuro', oejtsDimension: 'SN' },
    { id: 'oejts-13', order: 13, text: 'Antecipação de planos', leftTrait: 'Planeja com muita antecedência', rightTrait: 'Planeja na última hora', oejtsDimension: 'JP' },
    { id: 'oejts-14', order: 14, text: 'Reconhecimento esperado', leftTrait: 'Quer o respeito das pessoas', rightTrait: 'Quer o afeto das pessoas', oejtsDimension: 'FT' },
    { id: 'oejts-15', order: 15, text: 'Reuniões sociais', leftTrait: 'Cansa-se em festas', rightTrait: 'Recarrega-se em festas', oejtsDimension: 'EI' },
    { id: 'oejts-16', order: 16, text: 'Convívio social', leftTrait: 'Busca se adaptar ao grupo', rightTrait: 'Destaca-se pela diferença', oejtsDimension: 'SN' },
    { id: 'oejts-17', order: 17, text: 'Tomada de compromisso', leftTrait: 'Mantém opções em aberto', rightTrait: 'Decide e fecha compromisso', oejtsDimension: 'JP' },
    { id: 'oejts-18', order: 18, text: 'Habilidade valorizada', leftTrait: 'Quer ser bom(a) em consertar coisas', rightTrait: 'Quer ser bom(a) em ajudar pessoas', oejtsDimension: 'FT' },
    { id: 'oejts-19', order: 19, text: 'Estilo de conversa', leftTrait: 'Fala mais', rightTrait: 'Ouve mais', oejtsDimension: 'EI' },
    { id: 'oejts-20', order: 20, text: 'Ao relatar um evento', leftTrait: 'Conta o que aconteceu de fato', rightTrait: 'Conta o que aquilo significou', oejtsDimension: 'SN' },
    { id: 'oejts-21', order: 21, text: 'Início de tarefas', leftTrait: 'Faz o trabalho logo de imediato', rightTrait: 'Adia até perto do prazo', oejtsDimension: 'JP' },
    { id: 'oejts-22', order: 22, text: 'Critério de escolha', leftTrait: 'Segue o coração', rightTrait: 'Segue a razão', oejtsDimension: 'FT' },
    { id: 'oejts-23', order: 23, text: 'Lazer preferido', leftTrait: 'Prefere ficar em casa', rightTrait: 'Prefere sair e circular', oejtsDimension: 'EI' },
    { id: 'oejts-24', order: 24, text: 'Atenção à informação', leftTrait: 'Quer o panorama geral', rightTrait: 'Quer os detalhes concretos', oejtsDimension: 'SN' },
    { id: 'oejts-25', order: 25, text: 'Preparação', leftTrait: 'Improvisa na hora', rightTrait: 'Prepara-se antes', oejtsDimension: 'JP' },
    { id: 'oejts-26', order: 26, text: 'Base moral', leftTrait: 'Baseia decisões em justiça e regras', rightTrait: 'Baseia decisões em compaixão', oejtsDimension: 'FT' },
    { id: 'oejts-27', order: 27, text: 'Expressão vocal', leftTrait: 'Acha difícil falar muito alto', rightTrait: 'Fala alto naturalmente à distância', oejtsDimension: 'EI' },
    { id: 'oejts-28', order: 28, text: 'Modo de pensar', leftTrait: 'Teórico(a) e conceitual', rightTrait: 'Empírico(a) e prático(a)', oejtsDimension: 'SN' },
    { id: 'oejts-29', order: 29, text: 'Equilíbrio esforço/lazer', leftTrait: 'Trabalha duro primeiro', rightTrait: 'Prioriza aproveitar o momento', oejtsDimension: 'JP' },
    { id: 'oejts-30', order: 30, text: 'Relação com emoções', leftTrait: 'Desconfortável com emoções', rightTrait: 'Valoriza muito as emoções', oejtsDimension: 'FT' },
    { id: 'oejts-31', order: 31, text: 'Exposição ao público', leftTrait: 'Gosta de se apresentar em público', rightTrait: 'Evita falar em público', oejtsDimension: 'EI' },
    { id: 'oejts-32', order: 32, text: 'Curiosidade central', leftTrait: 'Gosta de saber "quem?", "o quê?", "quando?"', rightTrait: 'Gosta de saber "por quê?"', oejtsDimension: 'SN' },
  ],
  dimensions: [
    { id: 'ei', name: 'Extroversão (E) vs. Introversão (I)', shortName: 'E / I', minScore: 8, maxScore: 40, questionIds: [], description: 'Onde você direciona e recupera sua energia mental.' },
    { id: 'sn', name: 'Sensação (S) vs. Intuição (N)', shortName: 'S / N', minScore: 8, maxScore: 40, questionIds: [], description: 'Como você percebe informações: fatos concretos ou padrões e possibilidades.' },
    { id: 'tf', name: 'Pensamento (T) vs. Sentimento (F)', shortName: 'T / F', minScore: 8, maxScore: 40, questionIds: [], description: 'Como você pesa critérios na hora de decidir: análise objetiva ou impacto humano.' },
    { id: 'jp', name: 'Julgamento (J) vs. Percepção (P)', shortName: 'J / P', minScore: 8, maxScore: 40, questionIds: [], description: 'Como você organiza rotina, prazos e abertura a mudanças.' },
  ],
};

const viaStrengthDefs: Array<{
  id: string;
  name: string;
  shortName: string;
  items: [string, string, string, string];
}> = [
  {
    id: 'appreciation-of-beauty',
    name: 'Apreciação da Beleza e Excelência',
    shortName: 'Apreciação da Beleza',
    items: [
      'Sinto que é importante viver em um mundo com beleza.',
      'Experimento emoções profundas quando vejo coisas belas.',
      'Raramente percebo a beleza natural ao meu redor.',
      'Não costumo notar a beleza até que outras pessoas comentem.',
    ],
  },
  {
    id: 'capacity-for-love',
    name: 'Capacidade de Amar e Ser Amado',
    shortName: 'Amor e Vínculo',
    items: [
      'Sei que existem pessoas na minha vida que se importam tanto comigo quanto consigo mesmas.',
      'Consigo expressar afeto e amor por outra pessoa.',
      'Não compartilho meus sentimentos facilmente com os outros.',
      'Tenho dificuldade em aceitar afeto ou amor de alguém.',
    ],
  },
  {
    id: 'citizenship-teamwork',
    name: 'Trabalho em Equipe e Cidadania',
    shortName: 'Trabalho em Equipe',
    items: [
      'Sou uma pessoa extremamente leal.',
      'Apoio meus colegas de equipe ou membros do meu grupo.',
      'Não sou bom(a) em trabalhar em grupo.',
      'Prefiro fazer tudo sozinho(a).',
    ],
  },
  {
    id: 'curiosity',
    name: 'Curiosidade e Interesse pelo Mundo',
    shortName: 'Curiosidade',
    items: [
      'Fico entusiasmado(a) com muitas atividades diferentes.',
      'Consigo encontrar algo interessante em praticamente qualquer situação.',
      'Não sou muito curioso(a) sobre o mundo.',
      'Tenho poucos interesses.',
    ],
  },
  {
    id: 'equity-fairness',
    name: 'Senso de Justiça e Equidade',
    shortName: 'Justiça',
    items: [
      'Trato todas as pessoas de forma igual.',
      'Acredito que os direitos de todos têm o mesmo valor.',
      'Tiro vantagem de outras pessoas.',
      'Trato os outros de forma diferente quando não gosto deles.',
    ],
  },
  {
    id: 'forgiveness-mercy',
    name: 'Perdão e Compaixão',
    shortName: 'Perdão',
    items: [
      'Tento responder com compreensão quando alguém me trata mal.',
      'Dou às pessoas a oportunidade de recomeçar.',
      'Guardo rancor.',
      'Acho difícil perdoar os outros.',
    ],
  },
  {
    id: 'gratitude',
    name: 'Gratidão',
    shortName: 'Gratidão',
    items: [
      'Expresso minha gratidão às pessoas que se importam comigo.',
      'Sou uma pessoa extremamente grata.',
      'Não sinto gratidão pelos outros.',
      'Encontro poucas coisas na minha vida pelas quais ser grato(a).',
    ],
  },
  {
    id: 'hope-optimism',
    name: 'Esperança e Otimismo',
    shortName: 'Esperança',
    items: [
      'Consigo encontrar o lado positivo no que parece negativo para os outros.',
      'Mantenho a esperança mesmo diante de desafios.',
      'Costumo esperar o pior.',
      'Penso com frequência na possibilidade de resultados negativos improváveis.',
    ],
  },
  {
    id: 'humor-playfulness',
    name: 'Humor e Leveza',
    shortName: 'Humor',
    items: [
      'Uso o riso para alegrar o dia das outras pessoas.',
      'Mantenho o senso de humor mesmo em situações difíceis.',
      'Não sou conhecido(a) pelo meu senso de humor.',
      'Não sou uma companhia muito divertida.',
    ],
  },
  {
    id: 'perseverance',
    name: 'Perseverança e Persistência',
    shortName: 'Perseverança',
    items: [
      'Não abandono uma tarefa antes de terminá-la.',
      'Concluo o que começo apesar dos obstáculos no caminho.',
      'Não termino o que começo.',
      'Desisto com facilidade.',
    ],
  },
  {
    id: 'integrity',
    name: 'Integridade e Autenticidade',
    shortName: 'Integridade',
    items: [
      'As pessoas confiam em mim para guardar segredos.',
      'Cumpro minhas promessas.',
      'Minto para me livrar de problemas.',
      'Engano pessoas que confiaram em mim.',
    ],
  },
  {
    id: 'judgment',
    name: 'Julgamento Crítico e Mente Aberta',
    shortName: 'Pensamento Crítico',
    items: [
      'Analiso os prós e os contras antes de decidir.',
      'Sou valorizado(a) pelos amigos pelo meu bom senso.',
      'Não costumo analisar as coisas de maneira crítica.',
      'Não penso em diferentes possibilidades ao tomar decisões.',
    ],
  },
  {
    id: 'kindness',
    name: 'Bondade e Generosidade',
    shortName: 'Bondade',
    items: [
      'Nunca estou ocupado(a) demais para ajudar um amigo.',
      'Faço o possível para animar pessoas que parecem abatidas.',
      'Fico impaciente quando os outros falam sobre seus problemas.',
      'Só sou gentil com os outros se eles forem gentis comigo.',
    ],
  },
  {
    id: 'leadership',
    name: 'Liderança',
    shortName: 'Liderança',
    items: [
      'Sou bom(a) em ajudar pessoas a trabalharem bem juntas.',
      'Costumam dizer que sou um(a) líder firme e justo(a).',
      'Tenho dificuldade em fazer os outros trabalharem juntos.',
      'Não sou bom(a) em assumir a coordenação de um grupo.',
    ],
  },
  {
    id: 'love-of-learning',
    name: 'Amor ao Aprendizado',
    shortName: 'Amor ao Aprendizado',
    items: [
      'Sou um(a) verdadeiro(a) aprendiz por toda a vida.',
      'Fico empolgado(a) quando aprendo algo novo.',
      'Não gosto de aprender coisas novas.',
      'Não leio livros de não ficção por interesse próprio.',
    ],
  },
  {
    id: 'modesty-humility',
    name: 'Humildade e Modéstia',
    shortName: 'Humildade',
    items: [
      'Não fico me gabando das minhas conquistas.',
      'Nunca seria descrito(a) como alguém arrogante.',
      'Gosto de me destacar e chamar atenção na multidão.',
      'Gosto de ficar falando sobre mim mesmo(a).',
    ],
  },
  {
    id: 'creativity',
    name: 'Criatividade e Originalidade',
    shortName: 'Criatividade',
    items: [
      'Crio novas maneiras de fazer as coisas.',
      'Tenho um pensamento original.',
      'Não sou visto(a) como alguém com ideias novas e diferentes.',
      'Não sinto necessidade especial de fazer algo original.',
    ],
  },
  {
    id: 'perspective',
    name: 'Perspectiva e Sabedoria',
    shortName: 'Perspectiva',
    items: [
      'Tenho uma visão madura sobre a vida.',
      'Sou considerado(a) uma pessoa sábia e ponderada.',
      'Não sou bom(a) em identificar o que realmente importa.',
      'Raramente sou procurado(a) para dar conselhos.',
    ],
  },
  {
    id: 'prudence',
    name: 'Prudência e Cautela',
    shortName: 'Prudência',
    items: [
      'Acredito que é sempre melhor prevenir do que remediar.',
      'Faço escolhas cuidadosas.',
      'Ajo antes de pensar nas consequências.',
      'Gosto de correr riscos desnecessários.',
    ],
  },
  {
    id: 'self-regulation',
    name: 'Autorregulação e Autocontrole',
    shortName: 'Autorregulação',
    items: [
      'Sou uma pessoa altamente disciplinada.',
      'Abro mão do que me faz mal no longo prazo, mesmo que dê prazer imediato.',
      'Deixo-me levar por impulsos de gastar ou comer demais.',
      'Cedo facilmente aos meus impulsos.',
    ],
  },
  {
    id: 'social-intelligence',
    name: 'Inteligência Social e Emocional',
    shortName: 'Inteligência Social',
    items: [
      'Percebo bem o que as outras pessoas estão sentindo.',
      'Sei o que dizer para fazer as pessoas se sentirem bem.',
      'Não sei como me comportar em uma situação social nova.',
      'Tenho dificuldade em prever como os outros vão reagir.',
    ],
  },
  {
    id: 'spirituality',
    name: 'Espiritualidade e Propósito',
    shortName: 'Espiritualidade',
    items: [
      'Sou uma pessoa espiritualizada.',
      'Acredito que cada pessoa tem um propósito na vida.',
      'Sinto que a vida não tem sentido.',
      'Não acredito em uma força superior ou dimensão espiritual.',
    ],
  },
  {
    id: 'valor',
    name: 'Bravura e Coragem',
    shortName: 'Coragem',
    items: [
      'Tomo posição firme mesmo diante de forte oposição.',
      'Não hesito em expressar uma opinião impopular quando necessária.',
      'Não defendo minhas próprias convicções.',
      'Evito falar o que penso quando pode haver consequências negativas.',
    ],
  },
  {
    id: 'zest',
    name: 'Vitalidade e Entusiasmo',
    shortName: 'Vitalidade',
    items: [
      'Acordo com entusiasmo pelas possibilidades do dia.',
      'Aguardo cada novo dia com expectativa positiva.',
      'Sou descrito(a) como alguém rabugento(a) ou sem ânimo.',
      'Não tenho muita energia.',
    ],
  },
];

export const ipipViaRConfig: ActiveQuestionnaireConfig = {
  instructions:
    'Descreva como você é geralmente no momento atual, e não como gostaria de ser no futuro. Indique o quanto cada frase descreve você com precisão.',
  timeframe: 'Características pessoais habituais',
  defaultOptions: ipipOptionsPt,
  scoringMode: 'via24',
  missingPolicy: { strategy: 'prorate', minAnswered: 3 },
  questions: viaStrengthDefs.flatMap((strength, sIdx) =>
    strength.items.map((text, itemIdx) => {
      const globalNum = sIdx * 4 + itemIdx + 1;
      return {
        id: `ipip-via-r-${globalNum}`,
        order: globalNum,
        text,
        dimensionId: strength.id,
        reverseScored: itemIdx >= 2,
      };
    })
  ),
  dimensions: viaStrengthDefs.map((s, sIdx) => ({
    id: s.id,
    name: s.name,
    shortName: s.shortName,
    minScore: 4,
    maxScore: 20,
    questionIds: [1, 2, 3, 4].map((offset) => `ipip-via-r-${sIdx * 4 + offset}`),
    description: `Força pessoal avaliada por 4 itens balanceados (2 diretos e 2 invertidos) na escala IPIP-VIA-R.`,
  })),
};

const bisBasQuestionsPt: Array<{ id: string; text: string; reverseScored?: boolean; dimensionId: string }> = [
  { id: 'bis-bas-1', text: 'Preocupo-me com o que as pessoas pensam de mim.', dimensionId: 'bis-anxiety' },
  { id: 'bis-bas-2', text: 'Estou sempre preocupado(a) com alguma coisa.', dimensionId: 'bis-anxiety' },
  { id: 'bis-bas-3', text: 'Preocupo-me com frequência por coisas que acabam não sendo importantes.', dimensionId: 'bis-anxiety' },
  { id: 'bis-bas-4', text: 'Tenho medo de fazer a coisa errada.', dimensionId: 'bis-anxiety' },
  { id: 'bis-bas-5', text: 'Fico magoado(a) com facilidade.', dimensionId: 'bis-anxiety' },
  { id: 'bis-bas-6', text: 'Entro em pânico quando há perigo.', dimensionId: 'bis-anxiety' },
  { id: 'bis-bas-7', text: 'Fico sobrecarregado(a) pelos acontecimentos.', dimensionId: 'bis-anxiety' },
  { id: 'bis-bas-8', text: 'Estresso-me com facilidade.', dimensionId: 'bis-anxiety' },
  { id: 'bis-bas-9', text: 'Raramente me preocupo.', reverseScored: true, dimensionId: 'bis-anxiety' },
  { id: 'bis-bas-10', text: 'Não fico constrangido(a) com facilidade.', reverseScored: true, dimensionId: 'bis-anxiety' },
  { id: 'bis-bas-11', text: 'Gosto de agir de forma espontânea.', dimensionId: 'bas-fun-seeking' },
  { id: 'bis-bas-12', text: 'Já convenci outras pessoas a fazerem algo muito aventureiro ou ousado.', dimensionId: 'bas-fun-seeking' },
  { id: 'bis-bas-13', text: 'Estou disposto(a) a experimentar quase tudo ao menos uma vez.', dimensionId: 'bas-fun-seeking' },
  { id: 'bis-bas-14', text: 'Gosto de agir por impulso do momento.', dimensionId: 'bas-fun-seeking' },
  { id: 'bis-bas-15', text: 'Prefiro amigos que sejam empolgantemente imprevisíveis.', dimensionId: 'bas-fun-seeking' },
  { id: 'bis-bas-16', text: 'Faço coisas fora do comum por pura emoção.', dimensionId: 'bas-fun-seeking' },
  { id: 'bis-bas-17', text: 'Gosto de correr riscos sem tanta cautela.', dimensionId: 'bas-fun-seeking' },
  { id: 'bis-bas-18', text: 'Eu nunca saltaria de asa-delta ou bungee jump.', reverseScored: true, dimensionId: 'bas-fun-seeking' },
  { id: 'bis-bas-19', text: 'Raramente gosto de agir de maneira brincalhona ou boba.', reverseScored: true, dimensionId: 'bas-fun-seeking' },
  { id: 'bis-bas-20', text: 'Evito situações perigosas.', reverseScored: true, dimensionId: 'bas-fun-seeking' },
  { id: 'bis-bas-21', text: 'Quero estar no comando.', dimensionId: 'bas-drive' },
  { id: 'bis-bas-22', text: 'Tento superar as realizações dos outros.', dimensionId: 'bas-drive' },
  { id: 'bis-bas-23', text: 'Gosto de exibir meu corpo ou aparência.', dimensionId: 'bas-drive' },
  { id: 'bis-bas-24', text: 'Sei como contornar regras quando preciso.', dimensionId: 'bas-drive' },
  { id: 'bis-bas-25', text: 'Tenho uma forte necessidade de poder e influência.', dimensionId: 'bas-drive' },
  { id: 'bis-bas-26', text: 'Assumo a liderança das situações.', dimensionId: 'bas-drive' },
  { id: 'bis-bas-27', text: 'Esforço-me muito para ter sucesso.', dimensionId: 'bas-drive' },
  { id: 'bis-bas-28', text: 'Não sou altamente motivado(a) para vencer.', reverseScored: true, dimensionId: 'bas-drive' },
  { id: 'bis-bas-29', text: 'Não me considero uma pessoa extraordinária.', reverseScored: true, dimensionId: 'bas-drive' },
  { id: 'bis-bas-30', text: 'Detesto ser o centro das atenções.', reverseScored: true, dimensionId: 'bas-drive' },
  { id: 'bis-bas-31', text: 'Sinto-me animado(a) ou feliz sem nenhum motivo aparente.', dimensionId: 'bas-reward-responsiveness' },
  { id: 'bis-bas-32', text: 'Contagio-me pela empolgação quando os outros estão comemorando.', dimensionId: 'bas-reward-responsiveness' },
  { id: 'bis-bas-33', text: 'Tenho muita disposição para confortar sentimentos feridos.', dimensionId: 'bas-reward-responsiveness' },
  { id: 'bis-bas-34', text: 'Fico tão feliz ou cheio(a) de energia que quase transbordo.', dimensionId: 'bas-reward-responsiveness' },
  { id: 'bis-bas-35', text: 'Raramente me deixo contagiar pela empolgação.', reverseScored: true, dimensionId: 'bas-reward-responsiveness' },
  { id: 'bis-bas-36', text: 'Não fico muito empolgado(a) com as coisas.', reverseScored: true, dimensionId: 'bas-reward-responsiveness' },
];

export const ipipBisBasConfig: ActiveQuestionnaireConfig = {
  instructions:
    'Indique o quanto cada afirmação descreve com precisão como você tende a reagir diante de riscos, metas, novidades e recompensas.',
  timeframe: 'Padrões motivacionais habituais',
  defaultOptions: ipipOptionsPt,
  scoringMode: 'subscales',
  missingPolicy: { strategy: 'prorate', minAnswered: 5 },
  questions: bisBasQuestionsPt.map((q, idx) => ({ ...q, order: idx + 1 })),
  dimensions: [
    {
      id: 'bis-anxiety',
      name: 'BIS — Inibição Comportamental e Cautela',
      shortName: 'BIS · Cautela',
      minScore: 10,
      maxScore: 50,
      questionIds: Array.from({ length: 10 }, (_, i) => `bis-bas-${i + 1}`),
      description: 'Sensibilidade a sinais de risco, erro, crítica ou possível punição.',
    },
    {
      id: 'bas-drive',
      name: 'BAS — Impulso e Persistência (Drive)',
      shortName: 'BAS · Impulso',
      minScore: 10,
      maxScore: 50,
      questionIds: Array.from({ length: 10 }, (_, i) => `bis-bas-${i + 21}`),
      description: 'Força de persistência e protagonismo na busca por objetivos.',
    },
    {
      id: 'bas-fun-seeking',
      name: 'BAS — Busca por Novidade e Diversão',
      shortName: 'BAS · Novidade',
      minScore: 10,
      maxScore: 50,
      questionIds: Array.from({ length: 10 }, (_, i) => `bis-bas-${i + 11}`),
      description: 'Atração por experiências espontâneas, estímulos novos e aventura.',
    },
    {
      id: 'bas-reward-responsiveness',
      name: 'BAS — Sensibilidade à Recompensa',
      shortName: 'BAS · Recompensa',
      minScore: 6,
      maxScore: 30,
      questionIds: Array.from({ length: 6 }, (_, i) => `bis-bas-${i + 31}`),
      description: 'Resposta emocional positiva ao receber elogios, vitórias ou boas notícias.',
    },
  ],
};

export const who5Config: ActiveQuestionnaireConfig = {
  instructions:
    'Por favor, indique para cada uma das cinco afirmações a opção que melhor descreve como você tem se sentido nas últimas duas semanas.',
  timeframe: 'Últimas 2 semanas',
  defaultOptions: [
    { value: 5, label: 'Todo o tempo' },
    { value: 4, label: 'A maior parte do tempo' },
    { value: 3, label: 'Mais da metade do tempo' },
    { value: 2, label: 'Menos da metade do tempo' },
    { value: 1, label: 'Algumas vezes' },
    { value: 0, label: 'Nunca' },
  ],
  scoringMode: 'sum',
  missingPolicy: { strategy: 'require-complete' },
  questions: [
    { id: 'who5-1', order: 1, text: 'Tenho me sentido alegre e de bom humor.' },
    { id: 'who5-2', order: 2, text: 'Tenho me sentido calmo(a) e relaxado(a).' },
    { id: 'who5-3', order: 3, text: 'Tenho me sentido ativo(a) e vigoroso(a).' },
    { id: 'who5-4', order: 4, text: 'Tenho acordado me sentindo renovado(a) e descansado(a).' },
    { id: 'who5-5', order: 5, text: 'Meu dia a dia tem sido preenchido com coisas que me interessam.' },
  ],
  dimensions: [
    {
      id: 'wellbeing',
      name: 'Índice de Bem-Estar Subjetivo (WHO-5)',
      shortName: 'Bem-Estar WHO-5',
      minScore: 0,
      maxScore: 100,
      multiplier: 4,
      questionIds: ['who5-1', 'who5-2', 'who5-3', 'who5-4', 'who5-5'],
      bands: [
        { id: 'low', min: 0, max: 28, label: 'Bem-estar muito reduzido (alerta para investigação)', tone: 'alert' },
        { id: 'reduced', min: 29, max: 50, label: 'Bem-estar reduzido (atenção recomendada)', tone: 'caution' },
        { id: 'good', min: 51, max: 100, label: 'Bem-estar preservado', tone: 'positive' },
      ],
      description: 'Escala de 0 a 100 resultante da soma bruta (0–25) multiplicada por 4.',
    },
  ],
};

export const phq9Config: ActiveQuestionnaireConfig = {
  instructions:
    'Durante as últimas 2 semanas, com que frequência você foi incomodado(a) por qualquer um dos problemas abaixo?',
  timeframe: 'Últimas 2 semanas',
  defaultOptions: twoWeekOptionsPt,
  scoringMode: 'sum',
  missingPolicy: { strategy: 'prorate', minAnswered: 7 },
  sentinelItem: {
    questionId: 'phq9-9',
    minValue: 1,
    warningTitle: 'Sinalizador Clínico no Item 9 (Pensamentos de Morte ou Autolesão)',
    warningBody:
      'Houve pontuação acima de zero no item 9. Em contexto profissional, recomenda-se acolhimento imediato, avaliação estruturada de segurança e encaminhamento clínico prioritário.',
  },
  questions: [
    { id: 'phq9-1', order: 1, text: 'Pouco interesse ou pouco prazer em fazer as coisas.' },
    { id: 'phq9-2', order: 2, text: 'Se sentir para baixo, deprimido(a) ou sem perspectiva.' },
    { id: 'phq9-3', order: 3, text: 'Dificuldade para pegar no sono ou permanecer dormindo, ou dormir mais do que de costume.' },
    { id: 'phq9-4', order: 4, text: 'Se sentir cansado(a) ou com pouca energia.' },
    { id: 'phq9-5', order: 5, text: 'Falta de apetite ou comendo demais.' },
    { id: 'phq9-6', order: 6, text: 'Se sentir mal consigo mesmo(a) — ou achar que você é um fracasso ou que decepcionou sua família ou você mesmo(a).' },
    { id: 'phq9-7', order: 7, text: 'Dificuldade para se concentrar nas coisas, como ler o jornal ou ver televisão.' },
    { id: 'phq9-8', order: 8, text: 'Lentidão para se movimentar ou falar, a ponto das outras pessoas perceberem? Ou o oposto — estar tão agitado(a) ou irrequieto(a) que você fica andando de um lado para o outro muito mais do que de costume.' },
    { id: 'phq9-9', order: 9, text: 'Pensar em se ferir de alguma maneira ou que seria melhor estar morto(a).' },
  ],
  dimensions: [
    {
      id: 'phq9-total',
      name: 'Rastreamento de Sintomas Depressivos (PHQ-9)',
      shortName: 'Escore PHQ-9',
      minScore: 0,
      maxScore: 27,
      questionIds: Array.from({ length: 9 }, (_, i) => `phq9-${i + 1}`),
      bands: [
        { id: 'minimal', min: 0, max: 4, label: 'Mínimo (0–4)', tone: 'positive' },
        { id: 'mild', min: 5, max: 9, label: 'Leve (5–9)', tone: 'neutral' },
        { id: 'moderate', min: 10, max: 14, label: 'Moderado (10–14)', tone: 'caution' },
        { id: 'moderately-severe', min: 15, max: 19, label: 'Moderadamente grave (15–19)', tone: 'alert' },
        { id: 'severe', min: 20, max: 27, label: 'Grave (20–27)', tone: 'alert' },
      ],
      description: 'Soma de 0 a 27 segundo faixas de Kroenke et al. (2001).',
    },
  ],
};

export const phq8Config: ActiveQuestionnaireConfig = {
  instructions:
    'Durante as últimas 2 semanas, com que frequência você foi incomodado(a) por qualquer um dos problemas abaixo?',
  timeframe: 'Últimas 2 semanas',
  defaultOptions: twoWeekOptionsPt,
  scoringMode: 'sum',
  missingPolicy: { strategy: 'prorate', minAnswered: 6 },
  questions: phq9Config.questions.slice(0, 8).map((q, i) => ({ ...q, id: `phq8-${i + 1}` })),
  dimensions: [
    {
      id: 'phq8-total',
      name: 'Rastreamento de Sintomas Depressivos (PHQ-8)',
      shortName: 'Escore PHQ-8',
      minScore: 0,
      maxScore: 24,
      questionIds: Array.from({ length: 8 }, (_, i) => `phq8-${i + 1}`),
      bands: [
        { id: 'minimal', min: 0, max: 4, label: 'Mínimo (0–4)', tone: 'positive' },
        { id: 'mild', min: 5, max: 9, label: 'Leve (5–9)', tone: 'neutral' },
        { id: 'moderate', min: 10, max: 14, label: 'Moderado (10–14)', tone: 'caution' },
        { id: 'moderately-severe', min: 15, max: 19, label: 'Moderadamente grave (15–19)', tone: 'alert' },
        { id: 'severe', min: 20, max: 24, label: 'Grave (20–24)', tone: 'alert' },
      ],
      description: 'Soma de 0 a 24 utilizando os mesmos pontos de corte do PHQ-9 (sem o item 9).',
    },
  ],
};

export const phq4Config: ActiveQuestionnaireConfig = {
  instructions:
    'Durante as últimas 2 semanas, com que frequência você foi incomodado(a) pelos problemas abaixo?',
  timeframe: 'Últimas 2 semanas',
  defaultOptions: twoWeekOptionsPt,
  scoringMode: 'subscales',
  missingPolicy: { strategy: 'require-complete' },
  questions: [
    { id: 'phq4-1', order: 1, text: 'Sentir-se nervoso(a), ansioso(a) ou muito tenso(a).' },
    { id: 'phq4-2', order: 2, text: 'Não conseguir impedir ou controlar as preocupações.' },
    { id: 'phq4-3', order: 3, text: 'Pouco interesse ou pouco prazer em fazer as coisas.' },
    { id: 'phq4-4', order: 4, text: 'Se sentir para baixo, deprimido(a) ou sem perspectiva.' },
  ],
  dimensions: [
    {
      id: 'anxiety',
      name: 'Subescala Ansiedade (GAD-2)',
      shortName: 'GAD-2 (Ansiedade)',
      minScore: 0,
      maxScore: 6,
      questionIds: ['phq4-1', 'phq4-2'],
      bands: [
        { id: 'below', min: 0, max: 2, label: 'Abaixo do ponto de corte (<3)', tone: 'positive' },
        { id: 'positive', min: 3, max: 6, label: 'Triagem positiva (≥3 · aprofundar com GAD-7)', tone: 'caution' },
      ],
      description: 'Itens 1 e 2. Ponto de corte ≥3 sugere aplicação do GAD-7.',
    },
    {
      id: 'depression',
      name: 'Subescala Depressão (PHQ-2)',
      shortName: 'PHQ-2 (Depressão)',
      minScore: 0,
      maxScore: 6,
      questionIds: ['phq4-3', 'phq4-4'],
      bands: [
        { id: 'below', min: 0, max: 2, label: 'Abaixo do ponto de corte (<3)', tone: 'positive' },
        { id: 'positive', min: 3, max: 6, label: 'Triagem positiva (≥3 · aprofundar com PHQ-9)', tone: 'caution' },
      ],
      description: 'Itens 3 e 4. Ponto de corte ≥3 sugere aplicação do PHQ-9.',
    },
    {
      id: 'total',
      name: 'Soma Total PHQ-4',
      shortName: 'Total PHQ-4',
      minScore: 0,
      maxScore: 12,
      questionIds: ['phq4-1', 'phq4-2', 'phq4-3', 'phq4-4'],
      description: 'Soma combinada de 0 a 12 (sem faixas fixas adicionais no manual oficial Pfizer).',
    },
  ],
};

export const phq15Config: ActiveQuestionnaireConfig = {
  instructions:
    'Durante as últimas 4 semanas, o quanto você se sentiu incomodado(a) por qualquer um dos problemas abaixo?',
  timeframe: 'Últimas 4 semanas',
  defaultOptions: [
    { value: 0, label: 'Não me incomodou' },
    { value: 1, label: 'Incomodou um pouco' },
    { value: 2, label: 'Incomodou muito' },
  ],
  scoringMode: 'sum',
  missingPolicy: { strategy: 'ignore' },
  questions: [
    { id: 'phq15-1', order: 1, text: 'Dor de estômago.' },
    { id: 'phq15-2', order: 2, text: 'Dor nas costas.' },
    { id: 'phq15-3', order: 3, text: 'Dor nos braços, pernas ou articulações (joelhos, quadris etc.).' },
    { id: 'phq15-4', order: 4, text: 'Cólicas menstruais ou outros problemas com a menstruação [somente mulheres].', optional: true },
    { id: 'phq15-5', order: 5, text: 'Dores de cabeça.' },
    { id: 'phq15-6', order: 6, text: 'Dor no peito.' },
    { id: 'phq15-7', order: 7, text: 'Tontura.' },
    { id: 'phq15-8', order: 8, text: 'Desmaios.' },
    { id: 'phq15-9', order: 9, text: 'Sentir o coração bater forte ou acelerado.' },
    { id: 'phq15-10', order: 10, text: 'Falta de ar.' },
    { id: 'phq15-11', order: 11, text: 'Dor ou problemas durante as relações sexuais.' },
    { id: 'phq15-12', order: 12, text: 'Prisão de ventre, intestino solto ou diarreia.' },
    { id: 'phq15-13', order: 13, text: 'Náusea, gases ou má digestão.' },
    { id: 'phq15-14', order: 14, text: 'Sentir-se cansado(a) ou com pouca energia.' },
    { id: 'phq15-15', order: 15, text: 'Dificuldade para dormir.' },
  ],
  dimensions: [
    {
      id: 'phq15-total',
      name: 'Intensidade de Sintomas Somáticos (PHQ-15)',
      shortName: 'Escore PHQ-15',
      minScore: 0,
      maxScore: 30,
      questionIds: Array.from({ length: 15 }, (_, i) => `phq15-${i + 1}`),
      bands: [
        { id: 'minimal', min: 0, max: 4, label: 'Mínima (0–4)', tone: 'positive' },
        { id: 'low', min: 5, max: 9, label: 'Baixa (5–9)', tone: 'neutral' },
        { id: 'medium', min: 10, max: 14, label: 'Média (10–14)', tone: 'caution' },
        { id: 'high', min: 15, max: 30, label: 'Alta (15–30)', tone: 'alert' },
      ],
      description: 'Soma de 0 a 30. Item 4 é opcional e não recebe prorating quando omitido.',
    },
  ],
};

export const gad7Config: ActiveQuestionnaireConfig = {
  instructions:
    'Nas últimas 2 semanas, com que frequência você foi incomodado(a) por algum dos problemas abaixo?',
  timeframe: 'Últimas 2 semanas',
  defaultOptions: twoWeekOptionsPt,
  scoringMode: 'sum',
  missingPolicy: { strategy: 'prorate', minAnswered: 6 },
  questions: [
    { id: 'gad7-1', order: 1, text: 'Sentir-se nervoso(a), ansioso(a) ou muito tenso(a).' },
    { id: 'gad7-2', order: 2, text: 'Não ser capaz de impedir ou de controlar as preocupações.' },
    { id: 'gad7-3', order: 3, text: 'Preocupar-se muito com diversas coisas.' },
    { id: 'gad7-4', order: 4, text: 'Dificuldade para relaxar.' },
    { id: 'gad7-5', order: 5, text: 'Ficar tão agitado(a) que se torna difícil permanecer sentado(a).' },
    { id: 'gad7-6', order: 6, text: 'Ficar facilmente aborrecido(a) ou irritado(a).' },
    { id: 'gad7-7', order: 7, text: 'Sentir medo como se algo horrível fosse acontecer.' },
  ],
  dimensions: [
    {
      id: 'gad7-total',
      name: 'Rastreamento de Ansiedade Generalizada (GAD-7)',
      shortName: 'Escore GAD-7',
      minScore: 0,
      maxScore: 21,
      questionIds: Array.from({ length: 7 }, (_, i) => `gad7-${i + 1}`),
      bands: [
        { id: 'minimal', min: 0, max: 4, label: 'Mínima (0–4)', tone: 'positive' },
        { id: 'mild', min: 5, max: 9, label: 'Leve (5–9)', tone: 'neutral' },
        { id: 'moderate', min: 10, max: 14, label: 'Moderada (10–14)', tone: 'caution' },
        { id: 'severe', min: 15, max: 21, label: 'Grave (15–21)', tone: 'alert' },
      ],
      description: 'Soma de 0 a 21 conforme faixas de Spitzer et al. (2006).',
    },
  ],
};

export const dass21Config: ActiveQuestionnaireConfig = {
  instructions:
    'Por favor, leia cuidadosamente cada uma das afirmações abaixo e selecione a opção que melhor indica o quanto ela se aplicou a você durante a última semana.',
  timeframe: 'Última semana',
  defaultOptions: [
    { value: 0, label: 'Não se aplicou de maneira alguma' },
    { value: 1, label: 'Aplicou-se em algum grau, ou por pouco tempo' },
    { value: 2, label: 'Aplicou-se em um grau considerável, ou por boa parte do tempo' },
    { value: 3, label: 'Aplicou-se muito, ou na maioria do tempo' },
  ],
  scoringMode: 'subscales',
  missingPolicy: { strategy: 'prorate', minAnswered: 6 },
  questions: [
    { id: 'dass21-1', order: 1, text: 'Achei difícil me acalmar.' },
    { id: 'dass21-2', order: 2, text: 'Senti minha boca seca.' },
    { id: 'dass21-3', order: 3, text: 'Não consegui vivenciar nenhum sentimento positivo.' },
    { id: 'dass21-4', order: 4, text: 'Tive dificuldade em respirar em alguns momentos (ex.: respiração ofegante, falta de ar, sem ter feito nenhum esforço físico).' },
    { id: 'dass21-5', order: 5, text: 'Achei difícil ter iniciativa para fazer as coisas.' },
    { id: 'dass21-6', order: 6, text: 'Tive a tendência de reagir de forma exagerada às situações.' },
    { id: 'dass21-7', order: 7, text: 'Senti tremores (ex.: nas mãos).' },
    { id: 'dass21-8', order: 8, text: 'Senti que estava sempre nervoso(a).' },
    { id: 'dass21-9', order: 9, text: 'Preocupei-me com situações em que eu pudesse entrar em pânico e parecer ridículo(a).' },
    { id: 'dass21-10', order: 10, text: 'Senti que não tinha nada a desejar.' },
    { id: 'dass21-11', order: 11, text: 'Senti-me agitado(a).' },
    { id: 'dass21-12', order: 12, text: 'Achei difícil relaxar.' },
    { id: 'dass21-13', order: 13, text: 'Senti-me depressivo(a) e sem ânimo.' },
    { id: 'dass21-14', order: 14, text: 'Fui intolerante com as coisas que me impediam de continuar o que eu estava fazendo.' },
    { id: 'dass21-15', order: 15, text: 'Senti que ia entrar em pânico.' },
    { id: 'dass21-16', order: 16, text: 'Não consegui me entusiasmar com nada.' },
    { id: 'dass21-17', order: 17, text: 'Senti que não tinha valor como pessoa.' },
    { id: 'dass21-18', order: 18, text: 'Senti que estava um pouco emotivo(a) / sensível demais.' },
    { id: 'dass21-19', order: 19, text: 'Sabia que meu coração estava alterado mesmo não tendo feito esforço físico (ex.: aumento da frequência cardíaca, disritmia cardíaca).' },
    { id: 'dass21-20', order: 20, text: 'Senti medo sem motivo.' },
    { id: 'dass21-21', order: 21, text: 'Senti que a vida não tinha sentido.' },
  ],
  dimensions: [
    {
      id: 'depression',
      name: 'Depressão (DASS-21 × 2)',
      shortName: 'Depressão',
      minScore: 0,
      maxScore: 42,
      multiplier: 2,
      questionIds: ['dass21-3', 'dass21-5', 'dass21-10', 'dass21-13', 'dass21-16', 'dass21-17', 'dass21-21'],
      bands: [
        { id: 'normal', min: 0, max: 9, label: 'Normal (0–9)', tone: 'positive' },
        { id: 'mild', min: 10, max: 13, label: 'Leve (10–13)', tone: 'neutral' },
        { id: 'moderate', min: 14, max: 20, label: 'Moderado (14–20)', tone: 'caution' },
        { id: 'severe', min: 21, max: 27, label: 'Severo (21–27)', tone: 'alert' },
        { id: 'extremely-severe', min: 28, max: 42, label: 'Extremamente severo (28+)', tone: 'alert' },
      ],
      description: 'Soma dos 7 itens de depressão multiplicada por 2.',
    },
    {
      id: 'anxiety',
      name: 'Ansiedade (DASS-21 × 2)',
      shortName: 'Ansiedade',
      minScore: 0,
      maxScore: 42,
      multiplier: 2,
      questionIds: ['dass21-2', 'dass21-4', 'dass21-7', 'dass21-9', 'dass21-15', 'dass21-19', 'dass21-20'],
      bands: [
        { id: 'normal', min: 0, max: 7, label: 'Normal (0–7)', tone: 'positive' },
        { id: 'mild', min: 8, max: 9, label: 'Leve (8–9)', tone: 'neutral' },
        { id: 'moderate', min: 10, max: 14, label: 'Moderado (10–14)', tone: 'caution' },
        { id: 'severe', min: 15, max: 19, label: 'Severo (15–19)', tone: 'alert' },
        { id: 'extremely-severe', min: 20, max: 42, label: 'Extremamente severo (20+)', tone: 'alert' },
      ],
      description: 'Soma dos 7 itens de ansiedade multiplicada por 2.',
    },
    {
      id: 'stress',
      name: 'Estresse (DASS-21 × 2)',
      shortName: 'Estresse',
      minScore: 0,
      maxScore: 42,
      multiplier: 2,
      questionIds: ['dass21-1', 'dass21-6', 'dass21-8', 'dass21-11', 'dass21-12', 'dass21-14', 'dass21-18'],
      bands: [
        { id: 'normal', min: 0, max: 14, label: 'Normal (0–14)', tone: 'positive' },
        { id: 'mild', min: 15, max: 18, label: 'Leve (15–18)', tone: 'neutral' },
        { id: 'moderate', min: 19, max: 25, label: 'Moderado (19–25)', tone: 'caution' },
        { id: 'severe', min: 26, max: 33, label: 'Severo (26–33)', tone: 'alert' },
        { id: 'extremely-severe', min: 34, max: 42, label: 'Extremamente severo (34+)', tone: 'alert' },
      ],
      description: 'Soma dos 7 itens de estresse multiplicada por 2.',
    },
  ],
};

export const cesdConfig: ActiveQuestionnaireConfig = {
  instructions:
    'Leia cada afirmação com atenção e indique com que frequência você se sentiu ou se comportou dessa maneira durante a última semana, incluindo hoje.',
  timeframe: 'Última semana',
  defaultOptions: [
    { value: 0, label: 'Raramente ou nenhuma vez (< 1 dia)' },
    { value: 1, label: 'Algumas vezes (1–2 dias)' },
    { value: 2, label: 'Ocasionalmente (3–4 dias)' },
    { value: 3, label: 'Na maioria ou todo o tempo (5–7 dias)' },
  ],
  scoringMode: 'sum',
  missingPolicy: { strategy: 'prorate', minAnswered: 16 },
  questions: [
    { id: 'cesd-1', order: 1, text: 'Senti-me incomodado(a) com coisas que normalmente não me incomodam.' },
    { id: 'cesd-2', order: 2, text: 'Não tive vontade de comer; meu apetite estava fraco.' },
    { id: 'cesd-3', order: 3, text: 'Senti que não conseguia me livrar do desânimo nem com ajuda da família e amigos.' },
    { id: 'cesd-4', order: 4, text: 'Senti que tinha tanto valor quanto as outras pessoas.', reverseScored: true },
    { id: 'cesd-5', order: 5, text: 'Tive dificuldade de manter a concentração no que estava fazendo.' },
    { id: 'cesd-6', order: 6, text: 'Senti-me deprimido(a).' },
    { id: 'cesd-7', order: 7, text: 'Senti que tudo o que eu fazia exigia um grande esforço.' },
    { id: 'cesd-8', order: 8, text: 'Senti-me esperançoso(a) em relação ao futuro.', reverseScored: true },
    { id: 'cesd-9', order: 9, text: 'Achei que minha vida tinha sido um fracasso.' },
    { id: 'cesd-10', order: 10, text: 'Senti-me amedrontado(a).' },
    { id: 'cesd-11', order: 11, text: 'Meu sono foi agitado.' },
    { id: 'cesd-12', order: 12, text: 'Senti-me feliz.', reverseScored: true },
    { id: 'cesd-13', order: 13, text: 'Falei menos do que de costume.' },
    { id: 'cesd-14', order: 14, text: 'Senti-me sozinho(a).' },
    { id: 'cesd-15', order: 15, text: 'As pessoas foram pouco amigáveis comigo.' },
    { id: 'cesd-16', order: 16, text: 'Aproveitei a vida.', reverseScored: true },
    { id: 'cesd-17', order: 17, text: 'Tive crises de choro.' },
    { id: 'cesd-18', order: 18, text: 'Senti-me triste.' },
    { id: 'cesd-19', order: 19, text: 'Senti que as pessoas não gostavam de mim.' },
    { id: 'cesd-20', order: 20, text: 'Não consegui levar as coisas adiante / "engrenar".' },
  ],
  dimensions: [
    {
      id: 'cesd-total',
      name: 'Sintomatologia Depressiva (CES-D)',
      shortName: 'Escore CES-D',
      minScore: 0,
      maxScore: 60,
      questionIds: Array.from({ length: 20 }, (_, i) => `cesd-${i + 1}`),
      bands: [
        { id: 'below', min: 0, max: 15, label: 'Abaixo do ponto de corte (0–15)', tone: 'positive' },
        { id: 'elevated', min: 16, max: 60, label: 'Sintomas depressivos elevados (≥16)', tone: 'caution' },
      ],
      description: 'Soma de 0 a 60 (itens 4, 8, 12 e 16 invertidos). Ponto de corte clássico ≥16 (Radloff, 1977).',
    },
  ],
};

export const k10Config: ActiveQuestionnaireConfig = {
  instructions:
    'As perguntas a seguir tratam de como você tem se sentido durante os últimos 30 dias.',
  timeframe: 'Últimos 30 dias',
  defaultOptions: kesslerLabelsPt.map((label, i) => ({ value: i + 1, label })),
  scoringMode: 'sum',
  missingPolicy: { strategy: 'require-complete' },
  questions: [
    { id: 'k10-1', order: 1, text: 'Com que frequência você se sentiu cansado(a) sem nenhum motivo aparente?' },
    { id: 'k10-2', order: 2, text: 'Com que frequência você se sentiu nervoso(a)?' },
    { id: 'k10-3', order: 3, text: 'Com que frequência você se sentiu tão nervoso(a) que nada conseguia acalmá-lo(a)?' },
    { id: 'k10-4', order: 4, text: 'Com que frequência você se sentiu sem esperança?' },
    { id: 'k10-5', order: 5, text: 'Com que frequência você se sentiu inquieto(a) ou agitado(a)?' },
    { id: 'k10-6', order: 6, text: 'Com que frequência você se sentiu tão agitado(a) que não conseguia ficar parado(a)?' },
    { id: 'k10-7', order: 7, text: 'Com que frequência você se sentiu deprimido(a)?' },
    { id: 'k10-8', order: 8, text: 'Com que frequência você sentiu que tudo exigia um grande esforço?' },
    { id: 'k10-9', order: 9, text: 'Com que frequência você se sentiu tão triste que nada conseguia animá-lo(a)?' },
    { id: 'k10-10', order: 10, text: 'Com que frequência você se sentiu sem valor?' },
  ],
  dimensions: [
    {
      id: 'k10-total',
      name: 'Sofrimento Psicológico Inespecífico (K10)',
      shortName: 'Escore K10',
      minScore: 10,
      maxScore: 50,
      questionIds: Array.from({ length: 10 }, (_, i) => `k10-${i + 1}`),
      bands: [
        { id: 'low', min: 10, max: 19, label: 'Baixo sofrimento / provável bem-estar (10–19)', tone: 'positive' },
        { id: 'mild', min: 20, max: 24, label: 'Sofrimento psicológico leve (20–24)', tone: 'neutral' },
        { id: 'moderate', min: 25, max: 29, label: 'Sofrimento psicológico moderado (25–29)', tone: 'caution' },
        { id: 'severe', min: 30, max: 50, label: 'Sofrimento psicológico grave (30–50)', tone: 'alert' },
      ],
      description: 'Soma de 10 a 50 com faixas clássicas da convenção australiana.',
    },
  ],
};

export const k6Config: ActiveQuestionnaireConfig = {
  instructions:
    'As perguntas a seguir referem-se a como você tem se sentido durante os últimos 30 dias.',
  timeframe: 'Últimos 30 dias',
  defaultOptions: kesslerLabelsPt.map((label, i) => ({ value: i, label })),
  scoringMode: 'sum',
  missingPolicy: { strategy: 'require-complete' },
  questions: [
    { id: 'k6-1', order: 1, text: 'Nos últimos 30 dias, com que frequência você se sentiu nervoso(a)?' },
    { id: 'k6-2', order: 2, text: 'Nos últimos 30 dias, com que frequência você se sentiu sem esperança?' },
    { id: 'k6-3', order: 3, text: 'Nos últimos 30 dias, com que frequência você se sentiu inquieto(a) ou agitado(a)?' },
    { id: 'k6-4', order: 4, text: 'Nos últimos 30 dias, com que frequência você se sentiu tão deprimido(a) que nada conseguia animá-lo(a)?' },
    { id: 'k6-5', order: 5, text: 'Nos últimos 30 dias, com que frequência você sentiu que tudo exigia um grande esforço?' },
    { id: 'k6-6', order: 6, text: 'Nos últimos 30 dias, com que frequência você se sentiu sem valor?' },
  ],
  dimensions: [
    {
      id: 'k6-total',
      name: 'Sofrimento Psicológico Breve (K6)',
      shortName: 'Escore K6',
      minScore: 0,
      maxScore: 24,
      questionIds: Array.from({ length: 6 }, (_, i) => `k6-${i + 1}`),
      bands: [
        { id: 'low', min: 0, max: 4, label: 'Baixo sofrimento (0–4)', tone: 'positive' },
        { id: 'moderate', min: 5, max: 12, label: 'Sofrimento moderado (5–12)', tone: 'caution' },
        { id: 'serious', min: 13, max: 24, label: 'Sofrimento psicológico grave (≥13)', tone: 'alert' },
      ],
      description: 'Codificação 0–4 (total 0–24). Pontuação ≥13 indica sofrimento psicológico significativo.',
    },
  ],
};

export const gds15Config: ActiveQuestionnaireConfig = {
  instructions:
    'Escolha a melhor resposta para como você tem se sentido na última semana:',
  timeframe: 'Última semana',
  defaultOptions: yesNoOptionsPt,
  scoringMode: 'sum',
  missingPolicy: { strategy: 'prorate', minAnswered: 10 },
  questions: [
    { id: 'gds15-1', order: 1, text: 'Você está basicamente satisfeito(a) com sua vida?', reverseScored: true },
    { id: 'gds15-2', order: 2, text: 'Você deixou muitos de seus interesses e atividades?' },
    { id: 'gds15-3', order: 3, text: 'Você sente que sua vida está vazia?' },
    { id: 'gds15-4', order: 4, text: 'Você se aborrece com frequência?' },
    { id: 'gds15-5', order: 5, text: 'Você se sente de bom humor a maior parte do tempo?', reverseScored: true },
    { id: 'gds15-6', order: 6, text: 'Você tem medo que algum mal vá lhe acontecer?' },
    { id: 'gds15-7', order: 7, text: 'Você se sente feliz a maior parte do tempo?', reverseScored: true },
    { id: 'gds15-8', order: 8, text: 'Você sente que sua situação não tem saída / sente-se desamparado(a)?' },
    { id: 'gds15-9', order: 9, text: 'Você prefere ficar em casa a sair e fazer coisas novas?' },
    { id: 'gds15-10', order: 10, text: 'Você sente que tem mais problemas de memória do que a maioria das pessoas?' },
    { id: 'gds15-11', order: 11, text: 'Você acha maravilhoso estar vivo(a) agora?', reverseScored: true },
    { id: 'gds15-12', order: 12, text: 'Você se sente bastante inútil nas suas atuais circunstâncias?' },
    { id: 'gds15-13', order: 13, text: 'Você se sente cheio(a) de energia?', reverseScored: true },
    { id: 'gds15-14', order: 14, text: 'Você acha que sua situação é sem esperança?' },
    { id: 'gds15-15', order: 15, text: 'Você sente que a maioria das pessoas está melhor que você?' },
  ],
  dimensions: [
    {
      id: 'gds15-total',
      name: 'Rastreamento Geriátrico (GDS-15)',
      shortName: 'Escore GDS-15',
      minScore: 0,
      maxScore: 15,
      questionIds: Array.from({ length: 15 }, (_, i) => `gds15-${i + 1}`),
      bands: [
        { id: 'below', min: 0, max: 5, label: 'Normal / Abaixo do corte (0–5)', tone: 'positive' },
        { id: 'suggestive', min: 6, max: 10, label: 'Sugestivo de depressão (6–10 · entrevista indicada)', tone: 'caution' },
        { id: 'likely', min: 11, max: 15, label: 'Forte indicativo de depressão (11–15)', tone: 'alert' },
      ],
      description: 'Soma de 0 a 15 ("Não" pontua nos itens 1, 5, 7, 11 e 13; "Sim" nos demais).',
    },
  ],
};

export const pcPtsd5Config: ActiveQuestionnaireConfig = {
  instructions:
    'Às vezes acontecem às pessoas coisas incomumente assustadoras, horríveis ou traumáticas (por exemplo: acidente grave ou incêndio; agressão física ou sexual; desastre natural; guerra; presenciar morte ou ferimento grave; perder alguém próximo por homicídio ou suicídio).',
  timeframe: 'Exposição ao longo da vida; sintomas no último mês',
  defaultOptions: yesNoOptionsPt,
  scoringMode: 'pc_ptsd_5',
  missingPolicy: { strategy: 'ignore' },
  questions: [
    {
      id: 'pc-ptsd-5-trauma',
      order: 1,
      isGate: true,
      text: 'Você já passou por algum acontecimento desse tipo? (Se responder "Não", a triagem é encerrada com pontuação 0).',
    },
    {
      id: 'pc-ptsd-5-1',
      order: 2,
      optional: true,
      text: 'No último mês, você teve pesadelos sobre o(s) evento(s) ou pensou sobre ele(s) quando não queria?',
    },
    {
      id: 'pc-ptsd-5-2',
      order: 3,
      optional: true,
      text: 'No último mês, você fez grande esforço para não pensar sobre o(s) evento(s) ou evitou situações que o(s) lembrassem?',
    },
    {
      id: 'pc-ptsd-5-3',
      order: 4,
      optional: true,
      text: 'No último mês, você esteve constantemente em guarda, alerta ou se assustando com facilidade?',
    },
    {
      id: 'pc-ptsd-5-4',
      order: 5,
      optional: true,
      text: 'No último mês, você se sentiu anestesiado(a) ou distante de pessoas, atividades ou do ambiente ao redor?',
    },
    {
      id: 'pc-ptsd-5-5',
      order: 6,
      optional: true,
      text: 'No último mês, você se sentiu culpado(a) ou incapaz de parar de culpar a si ou a outros pelo(s) evento(s) ou problemas decorrentes?',
    },
  ],
  dimensions: [
    {
      id: 'pc-ptsd-5-total',
      name: 'Itens Positivos (PC-PTSD-5)',
      shortName: 'Triagem PC-PTSD-5',
      minScore: 0,
      maxScore: 5,
      questionIds: ['pc-ptsd-5-1', 'pc-ptsd-5-2', 'pc-ptsd-5-3', 'pc-ptsd-5-4', 'pc-ptsd-5-5'],
      description: 'Contagem de respostas "Sim" de 0 a 5. Conforme o VA, cortes 3 ou 4 variam conforme sensibilidade/especificidade da população.',
    },
  ],
};

export const pcl5Config: ActiveQuestionnaireConfig = {
  instructions:
    'Abaixo há uma lista de problemas que algumas pessoas apresentam após uma experiência muito estressante. Tendo em mente o pior evento vivido, indique o quanto cada problema o(a) incomodou no último mês.',
  timeframe: 'Último mês',
  defaultOptions: [
    { value: 0, label: 'Nada' },
    { value: 1, label: 'Um pouco' },
    { value: 2, label: 'Moderadamente' },
    { value: 3, label: 'Bastante' },
    { value: 4, label: 'Extremamente' },
  ],
  scoringMode: 'pcl5',
  missingPolicy: { strategy: 'prorate', minAnswered: 16 },
  questions: [
    { id: 'pcl5-1', order: 1, text: 'Lembranças repetitivas, perturbadoras e indesejadas da experiência estressante?', dimensionId: 'cluster-b' },
    { id: 'pcl5-2', order: 2, text: 'Sonhos repetitivos e perturbadores sobre a experiência estressante?', dimensionId: 'cluster-b' },
    { id: 'pcl5-3', order: 3, text: 'Sentir ou agir de repente como se a experiência estressante estivesse acontecendo de novo (como se estivesse lá revivendo)?', dimensionId: 'cluster-b' },
    { id: 'pcl5-4', order: 4, text: 'Sentir-se muito chateado(a) ou perturbado(a) quando algo o(a) lembrou da experiência estressante?', dimensionId: 'cluster-b' },
    { id: 'pcl5-5', order: 5, text: 'Ter reações físicas fortes quando algo lembrou a experiência (ex.: coração acelerado, falta de ar, suor)?', dimensionId: 'cluster-b' },
    { id: 'pcl5-6', order: 6, text: 'Evitar lembranças, pensamentos ou sentimentos relacionados à experiência estressante?', dimensionId: 'cluster-c' },
    { id: 'pcl5-7', order: 7, text: 'Evitar lembranças externas da experiência (pessoas, lugares, conversas, atividades, objetos ou situações)?', dimensionId: 'cluster-c' },
    { id: 'pcl5-8', order: 8, text: 'Dificuldade de lembrar partes importantes da experiência estressante?', dimensionId: 'cluster-d' },
    { id: 'pcl5-9', order: 9, text: 'Ter crenças muito negativas sobre si, sobre outras pessoas ou sobre o mundo?', dimensionId: 'cluster-d' },
    { id: 'pcl5-10', order: 10, text: 'Culpar a si mesmo(a) ou outra pessoa pela experiência estressante ou pelo que aconteceu depois?', dimensionId: 'cluster-d' },
    { id: 'pcl5-11', order: 11, text: 'Ter sentimentos negativos intensos como medo, horror, raiva, culpa ou vergonha?', dimensionId: 'cluster-d' },
    { id: 'pcl5-12', order: 12, text: 'Perda de interesse por atividades de que costumava gostar?', dimensionId: 'cluster-d' },
    { id: 'pcl5-13', order: 13, text: 'Sentir-se distante ou desconectado(a) de outras pessoas?', dimensionId: 'cluster-d' },
    { id: 'pcl5-14', order: 14, text: 'Dificuldade de sentir emoções positivas (ex.: incapacidade de sentir felicidade ou carinho por pessoas próximas)?', dimensionId: 'cluster-d' },
    { id: 'pcl5-15', order: 15, text: 'Comportamento irritadiço, explosões de raiva ou atitudes agressivas?', dimensionId: 'cluster-e' },
    { id: 'pcl5-16', order: 16, text: 'Correr riscos excessivos ou fazer coisas que possam causar dano a si?', dimensionId: 'cluster-e' },
    { id: 'pcl5-17', order: 17, text: 'Estar "superalerta", vigilante ou em guarda?', dimensionId: 'cluster-e' },
    { id: 'pcl5-18', order: 18, text: 'Sentir-se tenso(a) ou assustar-se com facilidade?', dimensionId: 'cluster-e' },
    { id: 'pcl5-19', order: 19, text: 'Ter dificuldade de concentração?', dimensionId: 'cluster-e' },
    { id: 'pcl5-20', order: 20, text: 'Dificuldade para pegar no sono ou permanecer dormindo?', dimensionId: 'cluster-e' },
  ],
  dimensions: [
    { id: 'cluster-b', name: 'Critério B · Intrusão (Itens 1–5)', shortName: 'B · Intrusão', minScore: 0, maxScore: 20, questionIds: ['pcl5-1', 'pcl5-2', 'pcl5-3', 'pcl5-4', 'pcl5-5'], description: 'Reexperiência e reações intrusivas (mínimo DSM-5: 1 item ≥ 2).' },
    { id: 'cluster-c', name: 'Critério C · Evitação (Itens 6–7)', shortName: 'C · Evitação', minScore: 0, maxScore: 8, questionIds: ['pcl5-6', 'pcl5-7'], description: 'Evitação de gatilhos internos ou externos (mínimo DSM-5: 1 item ≥ 2).' },
    { id: 'cluster-d', name: 'Critério D · Cognição e Humor (Itens 8–14)', shortName: 'D · Cognição/Humor', minScore: 0, maxScore: 28, questionIds: ['pcl5-8', 'pcl5-9', 'pcl5-10', 'pcl5-11', 'pcl5-12', 'pcl5-13', 'pcl5-14'], description: 'Alterações negativas em crenças, afeto e interesse (mínimo DSM-5: 2 itens ≥ 2).' },
    { id: 'cluster-e', name: 'Critério E · Hiperexcitabilidade (Itens 15–20)', shortName: 'E · Alerta/Reatividade', minScore: 0, maxScore: 24, questionIds: ['pcl5-15', 'pcl5-16', 'pcl5-17', 'pcl5-18', 'pcl5-19', 'pcl5-20'], description: 'Hipervigilância, sobressalto, sono e irritabilidade (mínimo DSM-5: 2 itens ≥ 2).' },
  ],
};

export const asrs6Config: ActiveQuestionnaireConfig = {
  instructions:
    'Ao responder cada questão, selecione a opção que melhor descreve como você tem se sentido e se comportado nos últimos 6 meses.',
  timeframe: 'Últimos 6 meses',
  defaultOptions: [
    { value: 0, label: 'Nunca' },
    { value: 1, label: 'Raramente' },
    { value: 2, label: 'Algumas vezes' },
    { value: 3, label: 'Frequentemente' },
    { value: 4, label: 'Muito frequentemente' },
  ],
  scoringMode: 'asrs6',
  missingPolicy: { strategy: 'require-complete' },
  questions: [
    { id: 'asrs6-1', order: 1, text: 'Com que frequência você comete erros por falta de atenção ou tem dificuldade de concluir detalhes finais de um projeto após terminar as partes mais difíceis?' },
    { id: 'asrs6-2', order: 2, text: 'Com que frequência você tem dificuldade de colocar as coisas em ordem quando precisa fazer um trabalho que exige organização?' },
    { id: 'asrs6-3', order: 3, text: 'Com que frequência você tem problemas para lembrar compromissos ou obrigações?' },
    { id: 'asrs6-4', order: 4, text: 'Quando você precisa fazer algo que exige muita concentração, com que frequência você evita ou adia o início?' },
    { id: 'asrs6-5', order: 5, text: 'Com que frequência você fica se mexendo na cadeira ou balançando as mãos ou os pés quando precisa ficar sentado(a) por muito tempo?' },
    { id: 'asrs6-6', order: 6, text: 'Com que frequência você se sente ativo(a) demais e compelido(a) a fazer coisas, como se fosse movido(a) por um motor?' },
  ],
  dimensions: [
    {
      id: 'asrs6-total',
      name: 'Itens na Faixa Sombreada (ASRS-6 Parte A)',
      shortName: 'Itens Positivos',
      minScore: 0,
      maxScore: 6,
      questionIds: ['asrs6-1', 'asrs6-2', 'asrs6-3', 'asrs6-4', 'asrs6-5', 'asrs6-6'],
      bands: [
        { id: 'negative', min: 0, max: 3, label: 'Abaixo do limiar de triagem (0–3 itens)', tone: 'positive' },
        { id: 'positive', min: 4, max: 6, label: 'Sintomas compatíveis com TDAH adulto (4–6 itens · investigação clínica indicada)', tone: 'caution' },
      ],
      description: 'Itens 1–3 pontuam a partir de "Algumas vezes" (≥2); itens 4–6 a partir de "Frequentemente" (≥3).',
    },
  ],
};

const auditYearlyOptions: OptionDefinition[] = [
  { value: 0, label: 'Nunca' },
  { value: 1, label: 'Menos que mensalmente' },
  { value: 2, label: 'Mensalmente' },
  { value: 3, label: 'Semanalmente' },
  { value: 4, label: 'Todos ou quase todos os dias' },
];

const auditInjuryOptions: OptionDefinition[] = [
  { value: 0, label: 'Não' },
  { value: 2, label: 'Sim, mas não nos últimos 12 meses' },
  { value: 4, label: 'Sim, durante os últimos 12 meses' },
];

export const auditConfig: ActiveQuestionnaireConfig = {
  instructions:
    'Responda às perguntas abaixo sobre o seu consumo de bebidas alcoólicas nos últimos 12 meses. Uma dose padrão equivale a cerca de 1 lata de cerveja (350 ml), 1 taça de vinho (150 ml) ou 1 dose de destilado (45 ml).',
  timeframe: 'Últimos 12 meses',
  defaultOptions: auditYearlyOptions,
  scoringMode: 'sum',
  missingPolicy: { strategy: 'ignore' },
  questions: [
    {
      id: 'audit-1',
      order: 1,
      text: 'Com que frequência você consome bebidas que contêm álcool?',
      options: [
        { value: 0, label: 'Nunca' },
        { value: 1, label: 'Mensalmente ou menos' },
        { value: 2, label: 'De 2 a 4 vezes por mês' },
        { value: 3, label: 'De 2 a 3 vezes por semana' },
        { value: 4, label: '4 ou mais vezes por semana' },
      ],
    },
    {
      id: 'audit-2',
      order: 2,
      text: 'Quantas doses contendo álcool você consome num dia típico quando está bebendo?',
      options: [
        { value: 0, label: '1 ou 2 doses' },
        { value: 1, label: '3 ou 4 doses' },
        { value: 2, label: '5 ou 6 doses' },
        { value: 3, label: '7 a 9 doses' },
        { value: 4, label: '10 ou mais doses' },
      ],
    },
    { id: 'audit-3', order: 3, text: 'Com que frequência você consome seis ou mais doses em uma única ocasião?' },
    { id: 'audit-4', order: 4, text: 'Nos últimos 12 meses, com que frequência você percebeu que não conseguia parar de beber depois de ter começado?' },
    { id: 'audit-5', order: 5, text: 'Nos últimos 12 meses, com que frequência você deixou de fazer algo que era esperado de você por causa da bebida?' },
    { id: 'audit-6', order: 6, text: 'Nos últimos 12 meses, com que frequência você precisou beber logo pela manhã para se recuperar após ter bebido muito no dia anterior?' },
    { id: 'audit-7', order: 7, text: 'Nos últimos 12 meses, com que frequência você sentiu culpa ou remorso depois de beber?' },
    { id: 'audit-8', order: 8, text: 'Nos últimos 12 meses, com que frequência você não conseguiu se lembrar do que aconteceu na noite anterior porque havia bebido?' },
    { id: 'audit-9', order: 9, text: 'Você ou outra pessoa já se machucou ou ficou ferida porque você bebeu?', options: auditInjuryOptions },
    { id: 'audit-10', order: 10, text: 'Algum familiar, amigo, médico ou outro profissional de saúde já demonstrou preocupação com o seu consumo ou sugeriu que você diminuísse?', options: auditInjuryOptions },
  ],
  dimensions: [
    {
      id: 'audit-total',
      name: 'Zonas de Risco OMS (AUDIT)',
      shortName: 'Escore AUDIT',
      minScore: 0,
      maxScore: 40,
      questionIds: Array.from({ length: 10 }, (_, i) => `audit-${i + 1}`),
      bands: [
        { id: 'zone-1', min: 0, max: 7, label: 'Zona I · Baixo risco (0–7)', tone: 'positive' },
        { id: 'zone-2', min: 8, max: 15, label: 'Zona II · Uso de risco (8–15)', tone: 'caution' },
        { id: 'zone-3', min: 16, max: 19, label: 'Zona III · Uso nocivo (16–19)', tone: 'alert' },
        { id: 'zone-4', min: 20, max: 40, label: 'Zona IV · Possível dependência (20–40)', tone: 'alert' },
      ],
      description: 'Soma de 0 a 40 nas 4 zonas do manual da Organização Mundial da Saúde.',
    },
  ],
};
