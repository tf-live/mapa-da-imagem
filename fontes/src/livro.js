const LIVRO = {
  titulo: 'As cinco feridas emocionais',
  autora: 'Lise Bourbeau',
  intro: [
    'Lise Bourbeau é uma autora canadense de desenvolvimento pessoal, fundadora da escola Écoute Ton Corps (Escute o seu corpo). Em As cinco feridas emocionais ela defende que boa parte dos nossos problemas físicos, emocionais e mentais nasce de cinco feridas vividas na infância: rejeição, abandono, humilhação, traição e injustiça.',
    'Para não sentir a dor dessas feridas, criamos máscaras, isto é, jeitos de ser que nos protegem mas nos afastam de quem somos de verdade. A tese central do livro é que reconhecer a ferida, aceitá-la sem culpa e se tratar com compaixão é o caminho para voltar a ser você mesma.',
    'A autora lista as feridas na ordem em que costumam aparecer na vida e mostra como cada uma deixa marcas no comportamento, no vocabulário, nas escolhas e até no corpo. É esse ponto que torna o livro tão útil para a consultoria de imagem: a forma como uma pessoa se veste também é uma das maneiras de usar a máscara.'
  ],
  conceitos: [
    { t: 'Ferida', d: 'Dor emocional vivida na infância quando a criança sente que não pode ser ela mesma. Cada ferida está ligada a uma fase da vida e, em geral, à relação com um dos pais. O que pesa é a forma como a criança interpretou o que viveu, e não só o fato em si.' },
    { t: 'Máscara', d: 'Personalidade de proteção criada pelo ego para não sentir a dor da ferida. Quanto mais intensa a ferida, com mais frequência a máscara é usada. A máscara não é definitiva: ela perde força à medida que a ferida é cuidada.' },
    { t: 'Ego', d: 'Conjunto de crenças que tenta nos poupar da dor. Para isso, esconde as feridas, procura culpados e nos convence de que a máscara é quem somos.' },
    { t: 'As quatro fases', d: 'A autora descreve quatro momentos: a alegria de ser quem se é; a dor de não poder ser; a crise e a revolta; e, por fim, a resignação. É nessa última fase que nasce a máscara, como proteção contra a dor da segunda.' },
    { t: 'O corpo como espelho', d: 'As feridas aparecem na aparência física. Como o corpo muda mais devagar do que as emoções e os pensamentos, ele mostra feridas que a pessoa às vezes ainda não percebeu.' },
    { t: 'Os pais', d: 'A ferida costuma ser vivida com um dos pais, sem que isso signifique culpa: pais e filhos muitas vezes compartilham as mesmas feridas a curar. Culpar os pais mantém a ferida aberta.' },
    { t: 'Várias feridas ao mesmo tempo', d: 'Todos carregamos mais de uma ferida, em intensidades diferentes. As mais fortes aparecem mais no corpo e no comportamento, e a máscara usada pode mudar conforme a situação.' },
    { t: 'Aceitação e perdão', d: 'Curar não é eliminar a ferida, e sim aceitar a experiência e aceitar a si mesma, com compaixão. Culpar (a si ou aos outros) faz a experiência se repetir; perdoar o outro e, principalmente, a si mesma, a transforma.' },
    { t: 'A visão espiritual da autora', d: 'O livro parte da ideia de alma e de vidas sucessivas: experiências não aceitas tenderiam a se repetir até serem acolhidas. É uma crença da autora, e o método pode ser usado sem adotá-la.' }
  ],
  origem: 'No prefácio, a autora reconhece a influência de Freud, de Wilhelm Reich e de Alexander Lowen e John Pierrakos, criadores da bioenergética, e conta que chegou à síntese das feridas e das máscaras depois de anos de estudo, incluindo um curso com Barry Walker, aluno de Pierrakos, em 1992. A leitura dos traços de caráter usada pela Polly vem dessa linhagem: esquizoide (rejeição), oral (abandono), psicopata (traição), masoquista (humilhação) e rígido (injustiça).',
  feridas: {
    R: {
      quando: 'Da concepção até cerca de 1 ano de idade.',
      comQuem: 'Com o pai ou a mãe do mesmo sexo.',
      vive: 'A criança sente que não tem o direito de existir ou de ocupar espaço. Pode nascer de uma situação real, como uma gravidez não planejada ou um bebê do sexo “esperado” ao contrário, ou apenas da forma como ela interpretou o que viveu.',
      mascara: 'Escapista (em outras traduções, Fugitivo)',
      comportamentos: ['Tende a se isolar e a “sumir” em situações de tensão', 'Busca a perfeição para não ser rejeitada', 'Duvida do próprio valor e se desvaloriza', 'Refugia-se no mundo das ideias, do intelecto ou da imaginação', 'Tem pouco apego a bens materiais', 'Prefere passar despercebida'],
      corpo: 'A autora descreve um corpo mais estreito e contraído, que parece querer ocupar pouco espaço, às vezes com partes que não parecem combinar entre si, e um olhar que pode parecer ausente ou assustado.',
      medo: 'O pânico.',
      reabre: ['Sentir-se ignorada ou deixada de lado', 'Críticas e julgamentos', 'Situações em que precisa se expor'],
      cura: ['Ocupa cada vez mais o seu lugar e se afirma', 'Sente menos medo de ser notada', 'Consegue ficar presente em situações de tensão, sem “desaparecer”'],
      imagem: 'Vontade de ser invisível: cores neutras, peças que apagam a silhueta, o “uniforme” seguro e o perfeccionismo silencioso. No método da Polly, a Invisível Perfeita.'
    },
    A: {
      quando: 'Entre 1 e 3 anos.',
      comQuem: 'Com o pai ou a mãe do sexo oposto, pela falta de alimento afetivo: presença, contato e atenção.',
      vive: 'A criança sente que não recebeu o afeto e o apoio de que precisava. Pode surgir quando um dos pais ficou distante, ocupado ou doente, ou com a chegada de um irmão.',
      mascara: 'Dependente',
      comportamentos: ['Precisa da presença, da atenção e do apoio dos outros', 'Tem dificuldade de decidir sozinha e pede opinião', 'Pode assumir o papel de vítima e dramatizar', 'Oscila entre euforia e tristeza', 'Tem dificuldade de aceitar um “não”', 'Busca se fundir com o outro nas relações'],
      corpo: 'A autora descreve um corpo com pouco tônus, que parece caído ou cansado, costas que tendem a se curvar e um olhar que “puxa” o outro, pedindo atenção.',
      medo: 'A solidão.',
      reabre: ['Ficar sozinha', 'Sentir falta de apoio', 'Separações e despedidas'],
      cura: ['Sente-se bem mesmo quando está sozinha', 'Precisa menos chamar atenção e dramatiza menos', 'Leva projetos adiante mesmo sem o apoio dos outros'],
      imagem: 'A roupa vira colo: conforto acima de tudo, tecidos macios, compras para se sentir melhor e dificuldade de escolher sem aprovação. No método da Polly, a Mulher Abrigo.'
    },
    T: {
      quando: 'Entre 2 e 4 anos, na fase do complexo de Édipo.',
      comQuem: 'Com o pai ou a mãe do sexo oposto, quando a criança sentiu sua confiança quebrada: promessas não cumpridas, sensação de ter sido usada ou trocada.',
      vive: 'A criança conclui que não pode confiar e decide controlar para não ser traída de novo.',
      mascara: 'Controlador',
      comportamentos: ['Quer ter tudo sob controle e prever o que vai acontecer', 'Gosta de ser vista como forte, responsável e especial', 'Tem dificuldade de confiar e de delegar', 'É impaciente e reage rápido', 'Pode ser sedutora e persuasiva', 'Tem dificuldade de mostrar vulnerabilidade e de se comprometer'],
      corpo: 'A autora descreve um corpo que exibe força e poder: nos homens, a parte de cima mais desenvolvida; nas mulheres, a força costuma aparecer nos quadris, nas coxas e nos glúteos. O olhar é intenso e sedutor.',
      medo: 'A dissociação, a separação e a renegação.',
      reabre: ['Mentiras e promessas quebradas', 'Perder o controle de uma situação', 'Sentir-se manipulada'],
      cura: ['Desapega quando as coisas não saem como planejou', 'Precisa menos ser o centro das atenções', 'Confia mais e se mostra vulnerável sem se sentir em perigo'],
      imagem: 'A roupa é escudo e poder: peças de impacto, estrutura, sensualidade como força e looks pensados pelo efeito que vão causar. No método da Polly, a Mulher Armadura.'
    },
    H: {
      quando: 'Entre 1 e 3 anos, quando a criança aprende a lidar com o próprio corpo (alimentação, higiene, primeiras descobertas).',
      comQuem: 'Na maioria das vezes, com a mãe ou com quem cuidava do corpo e da educação da criança.',
      vive: 'A criança sentiu vergonha de si, do próprio corpo ou dos próprios desejos, por exemplo ao ser repreendida, ridicularizada ou comparada.',
      mascara: 'Masoquista',
      comportamentos: ['Coloca as necessidades dos outros antes das suas', 'Assume responsabilidades demais e carrega peso', 'Sente vergonha de si e tem medo de envergonhar os outros', 'Tende a se punir e a se privar de prazer', 'Faz-se útil para merecer amor', 'Tem dificuldade de dizer não'],
      corpo: 'A autora descreve um corpo mais arredondado e volumoso, que parece carregar peso.',
      medo: 'A liberdade: sentir-se livre parece perigoso, como se pudesse levar a excessos.',
      reabre: ['Ser criticada na frente dos outros', 'Sentir-se um peso', 'Situações que despertam vergonha'],
      cura: ['Leva em conta as próprias necessidades antes de dizer sim', 'Carrega menos peso pelos outros', 'Permite-se sentir prazer e fazer pedidos sem sentir que incomoda'],
      imagem: 'A roupa precisa “servir”: prática, funcional, escura para disfarçar, e a peça bonita fica guardada para depois. No método da Polly, a Mulher Útil.'
    },
    I: {
      quando: 'Entre 4 e 6 anos.',
      comQuem: 'Com o pai ou a mãe do mesmo sexo, em geral percebido como frio, exigente ou autoritário.',
      vive: 'A criança sentiu que não era valorizada pelo que era, que não podia expressar o que sentia e que precisava ser perfeita.',
      mascara: 'Rígido',
      comportamentos: ['Perfeccionismo e alta exigência consigo', 'Corta o contato com os próprios sentimentos e pode parecer fria', 'Justifica-se muito e faz questão de ser justa', 'Tem dificuldade de pedir ajuda e de receber', 'Tem dificuldade de se dar prazer sem culpa', 'Não respeita os próprios limites'],
      corpo: 'A autora descreve um corpo reto, rígido e bem proporcionado, com postura ereta, cintura marcada e mandíbula tensa, e um olhar vivo e brilhante.',
      medo: 'A frieza.',
      reabre: ['Sentir-se tratada com injustiça', 'Críticas ao próprio desempenho', 'Situações em que pode errar'],
      cura: ['Permite-se não ser perfeita e errar sem se criticar', 'Mostra sensibilidade sem medo de perder o controle', 'Pede e recebe ajuda com mais naturalidade'],
      imagem: 'A roupa precisa estar impecável: tudo combinando, alinhado e sem espaço para erro. No método da Polly, a Mulher Impecável.'
    }
  },
  combinacoes: [
    'Raramente alguém tem uma só ferida. Na prática, as duas mais fortes definem a dinâmica principal, e as outras aparecem em situações específicas.',
    'A autora observa que a ferida mais intensa é a que mais aparece no corpo, e que uma pessoa pode trocar de máscara conforme o ambiente: no trabalho, por exemplo, pode aparecer a controladora; em casa, a dependente.',
    'No método da Polly, essa mistura é lida em porcentagens. O traço Psicopata (traição) só entra na combinação a partir de 15% e pende para o lado de maior peso: as feridas primárias (rejeição e abandono) ou a humilhação e a injustiça.'
  ],
  cura: [
    'O primeiro passo é a consciência: perceber quando a máscara entra em cena, sem se julgar por isso.',
    'O segundo é a aceitação: reconhecer que a ferida existe, que ela tem uma história e que o outro também carrega as dele. Aceitar não é concordar com o que aconteceu, e sim parar de lutar contra.',
    'O terceiro é o perdão: ao outro e, sobretudo, a si mesma, por ter se protegido como pôde. A autora insiste que a compaixão transforma o que a culpa repete.',
    'Por fim, dar-se o direito de ser humana: cada vez que a pessoa age a partir do que precisa, e não do medo, a máscara perde força. Os sinais de cura de cada ferida mostram esse caminho.'
  ],
  critica: 'A própria autora reconhece que não há prova científica do modelo. Ele funciona como ferramenta de autoconhecimento e como linguagem para conversar sobre padrões; não serve para diagnosticar nem para rotular ninguém. Na consultoria, cada leitura é uma hipótese a confirmar em conversa com a cliente, e sinais de sofrimento intenso pedem a indicação de acompanhamento psicológico.',
  aplicacao: [
    'O Mapa da Imagem traduz cada máscara em um estilo: a roupa é uma das formas mais visíveis de usar a máscara. A Invisível Perfeita (rejeição), a Mulher Abrigo (abandono), a Mulher Armadura (traição), a Mulher Útil (humilhação) e a Mulher Impecável (injustiça).',
    'As porcentagens do gráfico mostram a mistura de feridas; os dois estilos mais fortes formam a combinação. As dificuldades nascem dos comportamentos de cada máscara, e Aplicando o equilíbrio usa os sinais de cura do livro para propor escolhas de roupa que expressam a pessoa, em vez de protegê-la.',
    'A colorterapia entra como apoio: para cada ferida, uma cor que ajuda a equilibrar o que a máscara exagera.'
  ]
};
