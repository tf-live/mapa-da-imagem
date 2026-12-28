// Mapa da Imagem · método autoral de Polly Itacaramby.
// Os textos marcados "Polly" vêm do briefing do método. Os marcados "rascunho" foram escritos para a Polly revisar.
const METODO = {
  conceito: "A ferida não determina a imagem. Ela pode influenciar a função que a imagem assume.",
  funcoes: ["Forma de proteção", "Busca por aceitação", "Necessidade de pertencimento", "Demonstração de competência", "Busca por reconhecimento", "Controle da própria exposição", "Expressão de identidade e personalidade"],
  pergunta: "O que está me impedindo de vestir aquilo que desejo: uma limitação real, uma preferência pessoal ou uma necessidade de me proteger?",
  guia: "Como posso ajudar essa mulher a compreender sua relação com a imagem e ampliar sua liberdade para vestir aquilo que realmente deseja?",
  publico: "Mulheres, principalmente acima de 35 anos.",
  objetivo: "Promover autoconhecimento e ampliar a liberdade de expressão através da imagem pessoal. Não é rotular, diagnosticar ou determinar a personalidade de alguém através do corpo.",
  principios: [
    "Não diagnosticar feridas emocionais.",
    "Não afirmar que o corpo determina a personalidade.",
    "Não afirmar que uma roupa revela necessariamente uma ferida.",
    "Não transformar os estilos em rótulos fixos.",
    "Não considerar o maior percentual como identidade absoluta.",
    "Não ignorar os estilos secundários.",
    "Respeitar a regra de participação do Psicopata: entre as maiores pontuações, ele conta como estilo; fora delas, só participa a partir de 15%, como modificador.",
    "Não criar informações que não estejam presentes no gráfico.",
    "Apresentar as interpretações como possibilidades de reflexão.",
    "Transformar a análise em orientações práticas para o vestir.",
    "Preservar a individualidade de cada mulher.",
    "Valorizar a liberdade de escolha, e não impor um estilo ideal."
  ],
  linguagem: ["Você pode perceber…", "Existe a possibilidade de…", "Uma situação que merece atenção…", "Talvez você reconheça esse comportamento…"]
};

// Cores: "graf" é a cor do gráfico (testada para leitura e daltonismo no fundo escuro);
// "hex" é a amostra clara da cor de equilíbrio (colorterapia) mostrada no relatório.
const E = {
  R: { k: "R", rotulo: "Rejeitado", ferida: "Rejeição", art: "da", traco: "Esquizoide", estilo: "Invisível Perfeita", curto: "Invisível Perfeita",
    mascara: "Escapista", medo: "o pânico", necessidade: "proteção e discrição",
    cor: "#A04728", tinta: "#2a1914",
    visao: "Pode existir uma necessidade de proteção, discrição e receio de exposição.",
    frase: "Quero ser vista, mas tenho medo de ser vista.",
    expressoes: ["Roupas mais amplas ou com pouco volume visual.", "Modelagens que escondem ou protegem o corpo.", "Sobreposições.", "Cores discretas e baixo contraste.", "Poucos pontos de destaque.", "Preferência por não chamar muita atenção.", "Em outra polaridade, busca pela perfeição como forma de evitar críticas."],
    dificuldade: "Permitir-se aparecer e ocupar espaço sem sentir que está excessivamente exposta.",
    pergunta: "Você se veste para se expressar ou para não errar?",
    foco: "Permitir-se ser vista, no seu ritmo.",
    acrescenta: "discrição, delicadeza e cuidado com os detalhes",
    praticas: ["Comece por um ponto de destaque perto do rosto: um brinco, um batom ou uma cor de que você goste.", "Prefira modelagens que acompanhem o corpo, sem esconder nem apertar.", "Experimente um pouco mais de contraste entre as peças, em pequenas doses."],
    exercicios: ["Escolha uma peça de que você gosta mas evita usar e vista-a por algumas horas num ambiente em que se sinta segura. Depois, anote o que sentiu.", "Antes de se vestir, pergunte-se: estou escolhendo isto para me expressar ou para não ser notada?"],
    liberdade: "ser vista no seu ritmo",
    corEq: { nome: "Coral", hex: "#E0785F", sentido: "vitalidade e presença: ajuda a ocupar o próprio espaço", uso: "Perto do rosto (blusa, batom, brinco), em pequenas doses no começo." } },
  A: { k: "A", rotulo: "Abandonado", ferida: "Abandono", art: "do", traco: "Oral", estilo: "Mulher Abrigo", curto: "Abrigo",
    mascara: "Dependente", medo: "a solidão", necessidade: "conexão e pertencimento",
    cor: "#C39021", tinta: "#2a2312",
    visao: "Pode existir uma necessidade de conexão, acolhimento, proximidade e pertencimento.",
    frase: "Quero sentir que pertenço.",
    expressoes: ["Tecidos macios e confortáveis.", "Malhas, cardigãs, lenços e peças acolhedoras.", "Formas arredondadas.", "Roupas que proporcionam sensação de abraço.", "Acessórios próximos ao rosto e ao corpo.", "Preferência por peças que transmitam proximidade e feminilidade.", "Busca de aprovação das pessoas próximas."],
    dificuldade: "Confiar no próprio gosto e não depender da aprovação dos outros para fazer escolhas.",
    pergunta: "Como você se vestiria se não precisasse usar sua imagem para garantir que alguém ficasse?",
    foco: "Confiar nas próprias escolhas e depender menos da aprovação externa.",
    acrescenta: "acolhimento, suavidade e proximidade",
    praticas: ["Monte um look sozinha, sem pedir opinião, e observe como você se sente nele.", "Mantenha o conforto que você ama, mas inclua uma peça com estrutura, como um blazer leve ou uma bolsa firme.", "Guarde uma lista das peças que você escolheu porque gostou, e não porque alguém aprovou."],
    exercicios: ["Durante uma semana, escolha as suas roupas sem perguntar a ninguém e anote como foi cada dia.", "Liste três peças que você usa para agradar alguém e três que usa porque gosta. O que muda entre elas?"],
    liberdade: "confiar no próprio gosto",
    corEq: { nome: "Amarelo-ouro", hex: "#E2B13C", sentido: "autoconfiança e brilho próprio: fortalece a autonomia", uso: "Acessórios dourados, uma peça de destaque ou estampas com amarelo." } },
  T: { k: "T", rotulo: "Traído", ferida: "Traição", art: "da", traco: "Psicopata", estilo: "Mulher Armadura", curto: "Armadura",
    mascara: "Controlador", medo: "a dissociação, a separação e a renegação", necessidade: "controle e segurança",
    cor: "#BA5A72", tinta: "#2a1820",
    visao: "Pode existir uma necessidade de controle, força, segurança e proteção contra vulnerabilidades.",
    frase: "Se eu estiver no controle, ninguém poderá me trair.",
    expressoes: ["Blazers e peças estruturadas.", "Ombros marcados.", "Alfaiataria.", "Tecidos encorpados.", "Linhas retas.", "Bolsas estruturadas.", "Sapatos de presença.", "Imagem bem planejada.", "Sensualidade e exposição controladas."],
    dificuldade: "Permitir experimentações e mudanças sem sentir que está perdendo o controle da própria imagem.",
    pergunta: "Como você se vestiria se não precisasse usar sua imagem para provar que é forte e está no controle?",
    foco: "Permitir-se experimentar e soltar um pouco o controle, sem perder a força.",
    acrescenta: "força, presença e estratégia",
    praticas: ["Inclua um elemento fluido num look estruturado: um tecido leve, uma cor suave, um detalhe macio.", "Experimente uma peça fora do seu planejamento num dia sem compromissos importantes."],
    exercicios: ["Escolha um dia para se vestir sem planejar na véspera e observe o que acontece.", "Pergunte-se: de quem ou do que eu estou me protegendo com esta roupa hoje?"],
    liberdade: "soltar o controle sem perder a força",
    corEq: { nome: "Rosa-quartzo", hex: "#E8A3B5", sentido: "suavidade e confiança: abre espaço para a delicadeza sem perder a força", uso: "Em tecidos fluidos, lenços ou uma camisa sob o blazer." } },
  H: { k: "H", rotulo: "Humilhado", ferida: "Humilhação", art: "da", traco: "Masoquista", estilo: "Mulher Útil", curto: "Útil",
    mascara: "Masoquista", medo: "a liberdade", necessidade: "ser útil e não decepcionar",
    cor: "#09B1B3", tinta: "#0f2626",
    visao: "Pode existir uma necessidade de ser útil, adequada, prática e não decepcionar os outros.",
    frase: "Se eu for útil, ninguém poderá me diminuir.",
    expressoes: ["Roupas práticas e funcionais.", "Peças versáteis.", "Conforto como prioridade.", "Bolsas grandes e funcionais.", "Sapatos práticos.", "Pouca disposição para escolhas feitas exclusivamente pelo prazer.", "Dificuldade com roupas que possam gerar julgamento ou constrangimento."],
    dificuldade: "Permitir-se desejar, experimentar e priorizar o próprio prazer.",
    pergunta: "O que você escolheria vestir se não precisasse ser útil, adequada ou agradável para ninguém?",
    foco: "Incluir prazer e desejo nas escolhas, e não só a utilidade.",
    acrescenta: "praticidade, versatilidade e generosidade",
    praticas: ["Escolha uma peça só porque ela é bonita para você, mesmo que não seja a mais prática.", "Troque um item funcional por uma versão que também lhe dê prazer: a bolsa, o sapato, o tecido."],
    exercicios: ["Anote uma roupa que você deseja, mas acha que “não precisa”. O que impede você de usá-la?", "Uma vez por semana, vista-se pensando primeiro em como quer se sentir e só depois na utilidade."],
    liberdade: "escolher também pelo prazer",
    corEq: { nome: "Turquesa", hex: "#3AA6A6", sentido: "leveza e liberdade de expressão: ajuda a colocar o próprio desejo em cena", uso: "Em blusas, lenços ou acessórios que tragam frescor ao look." } },
  I: { k: "I", rotulo: "Injustiçado", ferida: "Injustiça", art: "da", traco: "Rígido", estilo: "Mulher Impecável", curto: "Impecável",
    mascara: "Rígido", medo: "a frieza", necessidade: "correção e reconhecimento",
    cor: "#9275C7", tinta: "#1e1a2a",
    visao: "Pode existir uma necessidade de correção, qualidade, organização e reconhecimento através do próprio desempenho.",
    frase: "Eu preciso estar correta, impecável e coerente.",
    expressoes: ["Alfaiataria.", "Peças bem acabadas.", "Roupas coordenadas.", "Valorização da qualidade.", "Atenção aos detalhes.", "Silhuetas organizadas.", "Imagem polida.", "Busca por harmonia e proporção.", "Preferência por composições que transmitam competência."],
    dificuldade: "Aceitar que uma composição pode estar boa sem precisar ser perfeita.",
    pergunta: "Se você não precisasse estar correta, adequada ou perfeita, como gostaria de se apresentar ao mundo?",
    foco: "Reduzir a exigência de perfeição e aceitar o “bom o suficiente”.",
    acrescenta: "qualidade, cuidado e harmonia",
    praticas: ["Deixe um detalhe “imperfeito” de propósito: uma manga dobrada, uma combinação menos óbvia.", "Inclua uma peça mais solta ou um tecido com movimento num look coordenado."],
    exercicios: ["Saia de casa com um look que você considera “bom o suficiente” e observe se alguém nota a diferença.", "Diante do espelho, pergunte-se: isto está bom para mim ou estou buscando aprovação pela perfeição?"],
    liberdade: "estar bem sem precisar ser perfeita",
    corEq: { nome: "Lavanda", hex: "#B8A6E6", sentido: "leveza e flexibilidade: suaviza a exigência e abre espaço para o prazer", uso: "Em peças fluidas, lenços ou acessórios que tragam leveza ao look." } }
};

// Dificuldades da Parte 3 (exemplos do briefing). "estilos": a que estilos cada uma se liga (rascunho para a Polly validar).
const DIFS = [
  { id: "atencao", nome: "Medo de chamar atenção", estilos: ["R"], texto: "Você pode perceber um receio de chamar atenção, mesmo quando deseja ser notada." },
  { id: "expor", nome: "Dificuldade de se expor", estilos: ["R", "T"], texto: "Existe a possibilidade de que se expor, mostrando o corpo ou a personalidade, traga desconforto." },
  { id: "aprovacao", nome: "Necessidade de aprovação", estilos: ["A", "H"], texto: "Talvez você reconheça a necessidade de que alguém aprove a roupa antes de se sentir segura com ela." },
  { id: "gosto", nome: "Dificuldade em confiar no próprio gosto", estilos: ["A"], texto: "Uma situação que merece atenção: confiar no próprio gosto na hora de escolher, sem depender da opinião de outras pessoas." },
  { id: "exigencia", nome: "Exigência excessiva na escolha das roupas", estilos: ["I", "R"], texto: "Você pode perceber uma exigência grande na hora de escolher, como se a roupa precisasse estar perfeita." },
  { id: "errar", nome: "Medo de errar", estilos: ["R", "I"], texto: "Existe a possibilidade de que o medo de errar pese mais do que a vontade de experimentar." },
  { id: "experimentar", nome: "Dificuldade de experimentar", estilos: ["T", "H"], texto: "Talvez você reconheça uma resistência a experimentar peças, cores ou combinações novas." },
  { id: "conforto", nome: "Priorizar o conforto e a praticidade em detrimento do desejo", estilos: ["H", "A"], texto: "Você pode perceber que o conforto e a praticidade costumam vencer o desejo na hora de escolher." },
  { id: "competencia", nome: "Usar roupas para demonstrar competência", estilos: ["I", "T"], texto: "Existe a possibilidade de que a roupa seja usada principalmente para demonstrar competência e controle." },
  { id: "sensualidade", nome: "Dificuldade de expressar sensualidade", estilos: ["T", "H"], texto: "Uma situação que merece atenção: a expressão da sensualidade, que pode ficar controlada ou guardada." },
  { id: "opiniao", nome: "Preocupação excessiva com a opinião dos outros", estilos: ["A", "H", "I"], texto: "Talvez você reconheça uma preocupação grande com o que os outros vão pensar da sua imagem." }
];

// Como os estilos interagem. "polly": texto do briefing; os demais são rascunhos para a Polly revisar.
const PARES = {
  RI: { polly: true, texto: "Pode haver uma combinação de discrição e exigência. A mulher pode querer estar bem apresentada, mas sem chamar atenção ou correr riscos." },
  AI: { polly: true, texto: "Pode haver uma busca por acolhimento e aprovação, associada à necessidade de estar adequada e bem apresentada." },
  AT: { polly: true, texto: "Pode haver uma negociação entre desejo de conexão e necessidade de controle e proteção." },
  HI: { polly: true, texto: "Pode haver uma imagem muito funcional e organizada, mas com pouco espaço para o prazer e a experimentação." },
  RT: { polly: true, texto: "Pode haver uma tensão entre querer se proteger e querer demonstrar força e controle." },
  RA: { polly: false, texto: "Pode haver uma busca por conforto e proteção ao mesmo tempo: o desejo de pertencer convive com o receio de se expor, e a roupa pode acolher e esconder." },
  RH: { polly: false, texto: "Pode haver uma imagem discreta e prática, em que a roupa cumpre a sua função sem chamar atenção e o desejo pessoal fica em segundo plano." },
  AH: { polly: false, texto: "Pode haver uma imagem confortável e voltada para os outros: a vontade de agradar e de ser útil pode deixar pouco espaço para o próprio gosto." },
  TH: { polly: false, texto: "Pode haver uma imagem funcional, com controle e exigência: a roupa precisa servir e também transmitir segurança, com pouco espaço para o imprevisto." },
  TI: { polly: false, texto: "Pode haver uma imagem impecável e estratégica, que transmite competência e controle, mas que pode deixar pouco espaço para a leveza." }
};

// Para onde o traço Psicopata pende quando participa. Textos do briefing.
const DIRECOES = {
  A: { titulo: "Direção A · Rejeitado e Abandonado", curto: "Direção A", texto: "Pode acrescentar elementos de controle, estratégia e proteção à combinação da Invisível Perfeita e da Mulher Abrigo.", grupo: ["R", "A"] },
  B: { titulo: "Direção B · Humilhado e Injustiçado", curto: "Direção B", texto: "Pode acrescentar elementos de controle, exigência e direcionamento à combinação da Mulher Útil e da Mulher Impecável.", grupo: ["H", "I"] }
};

const REGRAS = [
  "Os cinco percentuais vêm da análise corporal (o mapa dos traços de caráter que a cliente envia) e precisam somar 100%, aceitando 99% ou 101% por arredondamento. No fim do formulário, a cliente confirma os números do arquivo dela, e a Polly confere aqui. O sistema nunca altera esses números.",
  "Entram na combinação as 2 maiores pontuações. Se a 3ª for igual à 2ª, ela entra também. A Polly pode incluir ou tirar um estilo manualmente. Quando o primeiro lugar empata, as percepções da cliente definem quem vem primeiro.",
  "Entre os estilos que entram, o maior percentual é o predominante e os outros são secundários. O maior percentual não determina sozinho a identidade da mulher.",
  "O Psicopata pode ser o estilo principal ou um secundário quando está entre as maiores pontuações; nesse caso, a direção A ou B ajusta o texto. Fora delas, com 15% ou mais, ele entra só como modificador na direção A ou B.",
  "A direção sugerida compara Rejeitado + Abandonado com Humilhado + Injustiçado. A Polly confirma ou troca. Quando a diferença é de até 5 pontos, ela escolhe.",
  "As 15 frases de Suas percepções são contadas por estilo: cada uma vale de 0 (nada a ver comigo) a 4 pontos (totalmente eu), até 12 pontos por estilo. A contagem mostra como a cliente se percebe, ao lado do gráfico, e não muda os percentuais.",
  "Quando a cliente ainda não tem o mapa dos traços, a Polly pode usar a contagem das percepções como gráfico inicial.",
  "As dificuldades da Parte 3 são escolhidas pelo peso dos estilos da combinação real. A Polly pode marcar ou desmarcar cada uma.",
  "O relatório pode ser revisado e editado antes do PDF. Cada versão salva fica em Mapas anteriores.",
  "A cliente que envia o mapa dos traços e confirma os cinco percentuais baixa o Mapa da Imagem em PDF no fim do formulário. Sem o mapa, o PDF não é gerado para ela, e a Polly pode gerar o mesmo arquivo aqui, com o texto da capa revisado e uma foto."
];
