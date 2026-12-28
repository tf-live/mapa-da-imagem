{
  versao: 'v1',
  etapas: [
    { id: 'voce', titulo: 'Sobre você', intro: 'Para a Polly te conhecer melhor.', campos: [
      { k: 'nome', label: 'Nome', q: 'Nome completo', tipo: 'text', obrig: true, auto: 'name' },
      { k: 'nascimento', label: 'Nascimento', q: 'Data de nascimento', tipo: 'data', auto: 'bday' },
      { k: 'whats', label: 'WhatsApp', q: 'WhatsApp com DDD', tipo: 'tel', obrig: true, auto: 'tel' },
      { k: 'email', label: 'E-mail', q: 'E-mail', tipo: 'email', obrig: true, auto: 'email' },
      { k: 'insta', label: 'Instagram', q: 'Instagram', tipo: 'text', ph: '@seuperfil' },
      { k: 'cidade', label: 'Cidade', q: 'Cidade onde mora', tipo: 'text', auto: 'address-level2' },
      { k: 'profissao', label: 'Profissão', q: 'Profissão ou ocupação', tipo: 'text', auto: 'organization-title' }
    ]},
    { id: 'rotina', titulo: 'Sua rotina', intro: 'A roupa certa começa pela vida que você leva.', campos: [
      { k: 'rotina', label: 'Rotina', q: 'Como é a sua rotina hoje?', tipo: 'multi', ops: ['Trabalho fora, ambiente formal', 'Trabalho fora, ambiente casual', 'Trabalho em casa', 'Empreendo ou trabalho por conta', 'Cuido da casa e da família', 'Estudo', 'Rotina bem variada'] },
      { k: 'ambientes', label: 'Ambientes', q: 'Quais ambientes você mais frequenta?', tipo: 'multi', ops: ['Em casa', 'Reuniões e escritório', 'Atendimento ao público', 'Eventos e festas', 'Igreja', 'Academia', 'Viagens', 'Encontros e vida social', 'Redes sociais e gravações'] },
      { k: 'tempo', label: 'Tempo para se arrumar', q: 'Quanto tempo você costuma levar para se arrumar?', tipo: 'one', ops: ['Até 10 minutos', 'De 10 a 30 minutos', 'De 30 minutos a 1 hora', 'Mais de 1 hora', 'Não sei ao certo'] }
    ]},
    { id: 'imagem', titulo: 'Você e sua imagem', intro: 'Não existe resposta certa: responda pelo que você sente hoje.', campos: [
      { k: 'satisfacao', label: 'Satisfação com a imagem', q: 'Como você se sente com a sua própria imagem?', tipo: 'one', ops: ['Muito insatisfeita', 'Insatisfeita', 'Neutra', 'Satisfeita', 'Muito satisfeita'] },
      { k: 'armario', label: 'Ao abrir o guarda-roupa', q: 'Quando você abre o guarda-roupa, o que acontece?', tipo: 'multi', ops: ['Sinto que não tenho nada para vestir', 'Tenho muita coisa, mas uso pouco', 'Fico perdida para combinar', 'Repito sempre os mesmos looks', 'As roupas não têm a minha cara', 'Me sinto bem e segura'] },
      { k: 'dificuldade', label: 'Maior dificuldade ao se vestir', q: 'Qual é a sua maior dificuldade na hora de se vestir?', tipo: 'area', obrig: true, ph: 'Conte com as suas palavras' },
      { k: 'percebida', label: 'Como quer ser percebida', q: 'Como você gostaria de ser percebida pelos outros? Escolha até 3.', tipo: 'multi', max: 3, ops: ['Elegante', 'Confiante', 'Acessível', 'Sofisticada', 'Criativa', 'Delicada', 'Poderosa', 'Natural', 'Moderna', 'Sensual', 'Profissional', 'Alegre', 'Animada', 'Idônea', 'Discreta'] },
      { k: 'estilo', label: 'Estilo hoje', q: 'Como você descreveria o seu modo de vestir hoje, em três palavras ou uma frase?', tipo: 'area' }
    ]},
    { id: 'guarda', titulo: 'Seu guarda-roupa', intro: 'Agora, um pouco sobre as suas escolhas.', campos: [
      { k: 'coresUsa', label: 'Cores que mais usa', q: 'Cores que você mais usa', tipo: 'text' },
      { k: 'coresEvita', label: 'Cores que evita', q: 'Cores que você evita', tipo: 'text' },
      { k: 'maquiagem', label: 'Maquiagem no dia a dia', q: 'Você costuma usar maquiagem no seu dia a dia?', tipo: 'area' },
      { k: 'pecasAma', label: 'Peças que ama', q: 'Peças que você ama usar', tipo: 'text' },
      { k: 'pecasNao', label: 'Peças que não usa', q: 'Peças que você não usa de jeito nenhum', tipo: 'text' },
      { k: 'valorizar', label: 'Gosta de valorizar', q: 'O que você gosta de valorizar em você?', tipo: 'text' },
      { k: 'disfarcar', label: 'Prefere disfarçar', q: 'E o que prefere disfarçar?', tipo: 'text' },
      { k: 'comprasOnde', label: 'Onde compra', q: 'Onde você costuma comprar suas roupas?', tipo: 'multi', ops: ['Loja física', 'Loja online', 'Loja de departamento', 'Não gosto de comprar roupas'] },
      { k: 'compras', label: 'Como compra', q: 'Como você costuma comprar roupas?', tipo: 'multi', ops: ['Por impulso, quando bate vontade', 'Só quando preciso', 'Com planejamento', 'Penso primeiro nos outros', 'Evito comprar'] },
      { k: 'influencia', label: 'Quem influencia', q: 'Quem mais influencia as suas escolhas de roupa?', tipo: 'multi', ops: ['Decido sozinha', 'Parceiro ou parceira', 'Família', 'Amigas', 'Redes sociais', 'Vendedoras e lojas'] }
    ]},
    { id: 'percepcoes', titulo: 'Percepções', intro: 'Marque o quanto cada frase tem a ver com você. Vá pela primeira impressão.', campos: [
      { k: 'percepcoes', label: 'Percepções (v1)', tipo: 'escala', obrig: true }
    ]},
    { id: 'objetivos', titulo: 'Seus objetivos', intro: 'O que você quer conquistar com a consultoria.', campos: [
      { k: 'objetivo', label: 'Expectativa', q: 'O que você espera do seu Mapa da Imagem?', tipo: 'area' },
      { k: 'momento', label: 'Momento de vida', q: 'Existe algum momento especial que te motiva a fazer uma mudança no seu estilo?', tipo: 'area' },
      { k: 'extra', label: 'Algo mais', q: 'Tem mais alguma coisa que você gostaria de me contar sobre como você se veste?', tipo: 'area' },
      { k: 'emocoes', label: 'Emoções e vestir', q: 'Você sente que suas emoções influenciam no modo como você se veste?', tipo: 'area' },
      { k: 'tracos', label: 'Mapa dos traços de caráter', q: 'Você tem o mapa dos seus traços de caráter?', tipo: 'one', ops: ['Enviei o arquivo', 'Tenho e vou enviar depois', 'Ainda não tenho'] },
      { k: 'tracosPerc', label: 'Percentuais do mapa', q: 'Percentuais do mapa dos traços de caráter', tipo: 'perc' }
    ]},
    { id: 'envio', titulo: 'Para finalizar', intro: 'Só falta a sua autorização para a Polly usar as respostas.', campos: [
      { k: 'lgpd', label: 'Consentimento LGPD', tipo: 'check', obrig: true, q: 'Autorizo a Polly Itacaramby a guardar e usar as minhas respostas e o arquivo que eu enviar, inclusive com o apoio de ferramentas digitais e de inteligência artificial, exclusivamente para preparar o meu Mapa da Imagem, de forma confidencial e conforme a LGPD (Lei nº 13.709/2018).' }
    ]}
  ],
  frases: [
    { k: 'R1', f: 'R', t: 'Prefiro roupas que não chamem atenção.' },
    { k: 'H1', f: 'H', t: 'Costumo deixar o meu cuidado pessoal para depois.' },
    { k: 'A1', f: 'A', t: 'Gosto de pedir a opinião de alguém antes de decidir o que vestir.' },
    { k: 'I1', f: 'I', t: 'Fico incomodada quando algo no meu look está fora do lugar.' },
    { k: 'T1', f: 'T', t: 'Gosto de causar impacto com a minha imagem.' },
    { k: 'A2', f: 'A', t: 'Na hora de escolher uma roupa, o conforto vem antes de tudo.' },
    { k: 'R2', f: 'R', t: 'Fico desconfortável quando reparam no que estou vestindo.' },
    { k: 'T2', f: 'T', t: 'Me visto para transmitir força e autoridade.' },
    { k: 'I2', f: 'I', t: 'Sigo regras do que combina e do que não combina.' },
    { k: 'H2', f: 'H', t: 'Guardo minhas roupas mais bonitas para ocasiões especiais.' },
    { k: 'I3', f: 'I', t: 'Tenho dificuldade de me sentir bem em looks muito casuais.' },
    { k: 'T3', f: 'T', t: 'Não gosto de parecer frágil ou vulnerável.' },
    { k: 'H3', f: 'H', t: 'Na hora de comprar, penso primeiro nos outros (filhos, casa, família).' },
    { k: 'R3', f: 'R', t: 'Uso quase sempre as mesmas peças neutras, por segurança.' },
    { k: 'A3', f: 'A', t: 'Tenho dificuldade de me desfazer de roupas, mesmo das que não uso.' }
  ],
  escala: ['Nada a ver comigo', 'Pouco', 'Às vezes', 'Bastante', 'Totalmente eu'],
  capitulos: [
    { t: 'Você', cor: 'Rosa-quartzo', sentido: 'acolhimento e amor-próprio', escuro: '#6B2440', acento: '#C9677F', claro: '#F9E8ED', noite: '#22101A' },
    { t: 'Sua rotina', cor: 'Pêssego', sentido: 'vitalidade e movimento', escuro: '#7A3A18', acento: '#D9855A', claro: '#FCEEE5', noite: '#24150D' },
    { t: 'Sua imagem', cor: 'Lilás', sentido: 'autoconhecimento e transformação', escuro: '#4A2E5E', acento: '#9273AE', claro: '#F2ECF6', noite: '#1C1424' },
    { t: 'Seu guarda-roupa', cor: 'Azul sereno', sentido: 'calma e clareza para escolher', escuro: '#1F3F5B', acento: '#5B88AC', claro: '#E9F0F6', noite: '#0F1A24' },
    { t: 'Suas percepções', cor: 'Índigo', sentido: 'intuição e percepção de si', escuro: '#262F5C', acento: '#6170B0', claro: '#ECEEF7', noite: '#12152A' },
    { t: 'Seus desejos', cor: 'Dourado', sentido: 'valor, brilho e realização', escuro: '#5E4510', acento: '#C49A3C', claro: '#FAF2DF', noite: '#211A0B' }
  ]
}
