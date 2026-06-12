export type Profissional = {
  id: string;
  nome: string;
  categoria: string;
  categoriaSlug: string;
  descricao: string;
  avaliacao: number;
  trabalhos: number;
  localizacao: string;
  preco: string;
  disponibilidade: string;
  verificado: boolean;
  iniciais: string;
  cor: string;
  telefone: string;
  email: string;
  whatsapp: string;
  servicos: string[];
  certificacoes: string[];
};

export const categorias = [
  { slug: "canalizador", nome: "Canalizador", icone: "Wrench", descricao: "Canalizações, torneiras, fugas de água" },
  { slug: "eletricista", nome: "Eletricista", icone: "Zap", descricao: "Instalações elétricas, quadros, iluminação" },
  { slug: "tecnico-informatica", nome: "Técnico de Informática", icone: "Laptop", descricao: "Computadores, redes, software" },
  { slug: "carpinteiro", nome: "Carpinteiro", icone: "Hammer", descricao: "Móveis, portas, estruturas em madeira" },
  { slug: "mecanico", nome: "Mecânico", icone: "Car", descricao: "Reparação automóvel, manutenção" },
  { slug: "designer", nome: "Designer", icone: "Palette", descricao: "Identidade visual, branding, UI" },
  { slug: "programador", nome: "Programador", icone: "Code", descricao: "Sites, apps, automação" },
  { slug: "advogado", nome: "Advogado", icone: "Scale", descricao: "Consultoria jurídica, contratos" },
  { slug: "tecnico-eletrodomesticos", nome: "Técnico de Eletrodomésticos", icone: "Refrigerator", descricao: "Máquinas de lavar, frigoríficos" },
  { slug: "serralheiro", nome: "Serralheiro", icone: "DoorClosed", descricao: "Portões, grades, estruturas metálicas" },
  { slug: "pintor", nome: "Pintor", icone: "Paintbrush", descricao: "Pintura interior e exterior" },
  { slug: "consultor", nome: "Consultor", icone: "Briefcase", descricao: "Negócios, marketing, vendas" },
];

export const profissionais: Profissional[] = [
  {
    id: "1", nome: "André Martins", categoria: "Técnico de Informática", categoriaSlug: "tecnico-informatica",
    descricao: "Mais de 10 anos a resolver problemas em computadores, redes e servidores. Atendimento ao domicílio em Lisboa.",
    avaliacao: 4.9, trabalhos: 347, localizacao: "Lisboa", preco: "25€/h", disponibilidade: "Hoje",
    verificado: true, iniciais: "AM", cor: "from-blue-500 to-indigo-600",
    telefone: "+351 912 345 678", email: "andre@exemplo.pt", whatsapp: "+351 912 345 678",
    servicos: ["Reparação de PCs", "Recuperação de dados", "Instalação de redes", "Remoção de vírus"],
    certificacoes: ["CompTIA A+", "Microsoft Certified"],
  },
  {
    id: "2", nome: "Sofia Pereira", categoria: "Canalizador", categoriaSlug: "canalizador",
    descricao: "Especialista em fugas de água, desentupimentos e instalação de canalizações. Serviço 24h em situações de emergência.",
    avaliacao: 4.8, trabalhos: 521, localizacao: "Porto", preco: "30€/h", disponibilidade: "Amanhã",
    verificado: true, iniciais: "SP", cor: "from-cyan-500 to-blue-600",
    telefone: "+351 925 111 222", email: "sofia@exemplo.pt", whatsapp: "+351 925 111 222",
    servicos: ["Deteção de fugas", "Desentupimentos", "Instalação de torneiras", "Esquentadores"],
    certificacoes: ["Certificação APCMC"],
  },
  {
    id: "3", nome: "Ricardo Lopes", categoria: "Eletricista", categoriaSlug: "eletricista",
    descricao: "Eletricista certificado. Instalações novas, manutenção e inspeções. Trabalho com garantia.",
    avaliacao: 5.0, trabalhos: 289, localizacao: "Coimbra", preco: "28€/h", disponibilidade: "Hoje",
    verificado: true, iniciais: "RL", cor: "from-amber-500 to-orange-600",
    telefone: "+351 936 444 555", email: "ricardo@exemplo.pt", whatsapp: "+351 936 444 555",
    servicos: ["Instalações elétricas", "Quadros elétricos", "Iluminação LED", "Inspeções"],
    certificacoes: ["CAP Eletricista", "ANQEP"],
  },
  {
    id: "4", nome: "Marta Costa", categoria: "Técnico de Eletrodomésticos", categoriaSlug: "tecnico-eletrodomesticos",
    descricao: "Reparação de máquinas de lavar, frigoríficos, máquinas de loiça e fornos de todas as marcas.",
    avaliacao: 4.7, trabalhos: 412, localizacao: "Braga", preco: "35€/visita", disponibilidade: "2 dias",
    verificado: true, iniciais: "MC", cor: "from-rose-500 to-pink-600",
    telefone: "+351 911 222 333", email: "marta@exemplo.pt", whatsapp: "+351 911 222 333",
    servicos: ["Máquinas de lavar", "Frigoríficos", "Máquinas de loiça", "Fornos e placas"],
    certificacoes: ["Bosch Service", "Whirlpool Certified"],
  },
  {
    id: "5", nome: "Hugo Ramos", categoria: "Carpinteiro", categoriaSlug: "carpinteiro",
    descricao: "Móveis por medida, restauro e reparação de portas, janelas e estruturas em madeira.",
    avaliacao: 4.9, trabalhos: 198, localizacao: "Lisboa", preco: "Orçamento", disponibilidade: "3 dias",
    verificado: true, iniciais: "HR", cor: "from-amber-700 to-yellow-800",
    telefone: "+351 962 555 666", email: "hugo@exemplo.pt", whatsapp: "+351 962 555 666",
    servicos: ["Móveis por medida", "Portas e janelas", "Restauro", "Soalhos"],
    certificacoes: ["CAP Carpintaria"],
  },
  {
    id: "6", nome: "Inês Tavares", categoria: "Designer", categoriaSlug: "designer",
    descricao: "Branding, identidade visual e design de produto para PMEs. Portfólio com mais de 80 marcas.",
    avaliacao: 5.0, trabalhos: 156, localizacao: "Remoto", preco: "450€/projeto", disponibilidade: "1 semana",
    verificado: true, iniciais: "IT", cor: "from-purple-500 to-pink-600",
    telefone: "+351 913 777 888", email: "ines@exemplo.pt", whatsapp: "+351 913 777 888",
    servicos: ["Branding", "Logótipos", "UI/UX", "Material gráfico"],
    certificacoes: ["IADE Lisboa"],
  },
];

export function profissionaisPorCategoria(slug: string) {
  return profissionais.filter((p) => p.categoriaSlug === slug);
}

export function profissionalPorId(id: string) {
  return profissionais.find((p) => p.id === id);
}

// Simple "AI" intent classifier — keyword based mock
export type IntentResult = {
  resumo: string;
  categoriasSugeridas: { slug: string; nome: string; razao: string }[];
  urgencia: "baixa" | "média" | "alta";
  passos: string[];
};

const intencoes: { palavras: string[]; categorias: string[]; urgencia: IntentResult["urgencia"]; resumo: string; passos: string[] }[] = [
  {
    palavras: ["computador", "pc", "portátil", "laptop", "lento", "vírus", "windows", "internet", "wifi", "rede"],
    categorias: ["tecnico-informatica"], urgencia: "média",
    resumo: "Parece um problema informático — possivelmente hardware, software ou rede.",
    passos: ["Tente reiniciar o equipamento", "Verifique cabos e ligações", "Anote mensagens de erro para o técnico"],
  },
  {
    palavras: ["máquina de lavar", "frigorifico", "frigorífico", "forno", "loiça", "eletrodoméstico", "secador"],
    categorias: ["tecnico-eletrodomesticos"], urgencia: "média",
    resumo: "Avaria num eletrodoméstico — necessita de técnico especializado.",
    passos: ["Desligue o aparelho da corrente", "Verifique o filtro ou a tubagem", "Tenha o modelo do aparelho à mão"],
  },
  {
    palavras: ["torneira", "água", "fuga", "cano", "canalização", "esgoto", "entupido", "sanita", "autoclismo"],
    categorias: ["canalizador"], urgencia: "alta",
    resumo: "Problema de canalização — pode envolver fugas ou entupimentos. Recomenda-se ação rápida.",
    passos: ["Feche a torneira de segurança da água", "Coloque um recipiente para conter a água", "Não use produtos químicos no esgoto"],
  },
  {
    palavras: ["luz", "tomada", "disjuntor", "elétrica", "elétrico", "quadro", "lâmpada", "curto-circuito", "energia"],
    categorias: ["eletricista"], urgencia: "alta",
    resumo: "Problema elétrico — risco potencial. Necessita eletricista certificado.",
    passos: ["Desligue o disjuntor principal", "Não toque em fios descobertos", "Mantenha crianças e animais afastados"],
  },
  {
    palavras: ["porta", "janela", "móvel", "madeira", "armário", "soalho", "cozinha"],
    categorias: ["carpinteiro", "serralheiro"], urgencia: "baixa",
    resumo: "Trabalho em estruturas — pode ser carpinteiro ou serralheiro consoante o material.",
    passos: ["Tire fotos do problema", "Meça a área afetada", "Verifique se a estrutura é em madeira ou metal"],
  },
  {
    palavras: ["carro", "viatura", "motor", "travões", "óleo", "automóvel", "mecânico"],
    categorias: ["mecanico"], urgencia: "média",
    resumo: "Avaria automóvel — recomenda-se diagnóstico por mecânico.",
    passos: ["Não force o veículo se houver ruídos estranhos", "Verifique os níveis de óleo e água", "Anote luzes de aviso no painel"],
  },
  {
    palavras: ["vendas", "marketing", "negócio", "site", "loja online", "clientes", "crescer"],
    categorias: ["consultor", "designer", "programador"], urgencia: "baixa",
    resumo: "Necessidade de consultoria de negócio ou presença digital.",
    passos: ["Defina objetivos claros (vendas, leads, awareness)", "Reúna dados atuais do negócio", "Prepare o orçamento disponível"],
  },
  {
    palavras: ["app", "aplicação", "website", "site", "software", "programa", "automação"],
    categorias: ["programador", "designer"], urgencia: "baixa",
    resumo: "Projeto de desenvolvimento — precisará de programador e possivelmente designer.",
    passos: ["Descreva a ideia em 3 frases", "Identifique o público-alvo", "Defina prazo e orçamento"],
  },
  {
    palavras: ["contrato", "advogado", "jurídico", "divórcio", "processo", "lei", "tribunal"],
    categorias: ["advogado"], urgencia: "média",
    resumo: "Questão jurídica — recomenda-se consultoria legal.",
    passos: ["Organize todos os documentos relevantes", "Anote datas importantes", "Não assine nada sem aconselhamento"],
  },
  {
    palavras: ["pintar", "pintura", "parede", "tinta"],
    categorias: ["pintor"], urgencia: "baixa",
    resumo: "Serviço de pintura — interior ou exterior.",
    passos: ["Meça a área a pintar", "Decida cor e acabamento", "Proteja mobília e chão"],
  },
];

export function analisarProblema(texto: string): IntentResult {
  const t = texto.toLowerCase();
  const match = intencoes.find((i) => i.palavras.some((p) => t.includes(p)));
  if (match) {
    const cats = match.categorias
      .map((slug) => categorias.find((c) => c.slug === slug))
      .filter((c): c is (typeof categorias)[number] => Boolean(c))
      .map((c) => ({ slug: c.slug, nome: c.nome, razao: c.descricao }));
    return { resumo: match.resumo, categoriasSugeridas: cats, urgencia: match.urgencia, passos: match.passos };
  }
  return {
    resumo: "Não consegui identificar com certeza o tipo de profissional. Pode descrever com mais detalhe ou enviar uma foto?",
    categoriasSugeridas: [
      { slug: "consultor", nome: "Consultor", razao: "Pode orientá-lo na direção certa" },
    ],
    urgencia: "baixa",
    passos: ["Reformule o problema com mais detalhe", "Descreva o que aconteceu e quando", "Indique a sua localização"],
  };
}
