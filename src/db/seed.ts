import Database from "better-sqlite3";
import { drizzle } from "drizzle-orm/better-sqlite3";
import * as schema from "./schema";
import path from "path";
import fs from "fs";

const dataDir = path.join(process.cwd(), "data");
if (!fs.existsSync(dataDir)) fs.mkdirSync(dataDir, { recursive: true });

const dbPath = path.join(dataDir, "glossario.db");
const sqlite = new Database(dbPath);
sqlite.pragma("journal_mode = WAL");
sqlite.pragma("foreign_keys = ON");

const db = drizzle(sqlite, { schema });

const TERMS_DATA = [
  // ====== FILOSOFIA (10) ======
  {
    term: "Metafisica",
    slug: "metafisica",
    definition:
      "Ramo da filosofia que investiga a natureza fundamental da realidade, incluindo questoes sobre existencia, ser, tempo, espaco e causalidade. Vai alem do que e fisicamente observavel para examinar os principios primeiros que fundamentam toda a realidade.",
    etymology:
      "Do grego meta (alem de, depois de) + physika (fisica, coisas naturais). Originalmente referia-se aos escritos de Aristoteles que vinham 'depois da Fisica' na organizacao de suas obras.",
    category: "filosofia",
    examples: [
      "Quando perguntamos 'O que e a realidade?' ou 'Existe algo alem do mundo material?' estamos fazendo perguntas metafisicas.",
      "A discussao sobre se os numeros existem independentemente da mente humana (realismo matematico) e um problema metafisico.",
      "O debate entre livre-arbitrio e determinismo - somos livres para escolher ou tudo ja esta predeterminado? - e uma das questoes centrais da metafisica.",
    ],
    imageUrl: "https://images.unsplash.com/photo-1507413245164-6160d8298b31?w=800",
    difficultyLevel: 3,
  },
  {
    term: "Ontologia",
    slug: "ontologia",
    definition:
      "Estudo filosofico do ser, da existencia e da realidade. Investiga quais entidades existem, como podem ser agrupadas e quais relacoes fundamentais existem entre elas. E uma subdivisao da metafisica.",
    etymology:
      "Do grego ontos (ser, ente) + logos (estudo, discurso). Literalmente, 'estudo do ser'. Termo cunhado no seculo XVII.",
    category: "filosofia",
    examples: [
      "Quando um cientista diz 'eletrons existem' e um matematico diz 'o numero 7 existe', a ontologia pergunta: essas duas formas de 'existir' sao iguais?",
      "A pergunta 'O que e uma cadeira?' parece simples, mas ontologicamente e complexa: e materia organizada? Uma funcao? Um conceito?",
      "No dia a dia, quando discutimos se 'a justica existe de verdade ou e so uma convencao humana', estamos fazendo ontologia.",
    ],
    imageUrl: "https://images.unsplash.com/photo-1509228627152-72ae9ae6848d?w=800",
    difficultyLevel: 3,
  },
  {
    term: "Epistemologia",
    slug: "epistemologia",
    definition:
      "Teoria do conhecimento. Investiga a natureza, as fontes, os limites e a validade do conhecimento humano. Pergunta: o que podemos saber? Como sabemos o que sabemos? O que diferencia crenca de conhecimento?",
    etymology:
      "Do grego episteme (conhecimento, ciencia) + logos (estudo, discurso). Literalmente, 'estudo do conhecimento'.",
    category: "filosofia",
    examples: [
      "Quando voce diz 'eu sei que a Terra gira ao redor do Sol', a epistemologia pergunta: como voce sabe? Voce viu? Leu? Confia na ciencia? O que justifica essa crenca?",
      "Fake news sao um problema epistemologico: como distinguimos informacao verdadeira de falsa? Quais criterios usamos?",
      "O ceticismo epistemologico questiona se podemos ter certeza de qualquer coisa - como saber que nao estamos sonhando agora?",
    ],
    imageUrl: "https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?w=800",
    difficultyLevel: 2,
  },
  {
    term: "Fenomenologia",
    slug: "fenomenologia",
    definition:
      "Corrente filosofica fundada por Edmund Husserl que estuda as estruturas da experiencia consciente tal como se apresentam a consciencia, sem pressupostos sobre o mundo exterior. Foca em descrever os fenomenos como sao vivenciados.",
    etymology:
      "Do grego phainomenon (aquilo que aparece, que se mostra) + logos (estudo). Literalmente, 'estudo daquilo que aparece a consciencia'.",
    category: "filosofia",
    examples: [
      "Ao morder uma maca, a fenomenologia nao se interessa pela composicao quimica da fruta, mas pela experiencia vivida: o sabor, a textura, a lembranca que evoca.",
      "Na psicologia, a abordagem fenomenologica busca entender como o paciente vivencia sua depressao, nao apenas classificar seus sintomas.",
      "Quando dois turistas visitam o mesmo museu e tem experiencias completamente diferentes, a fenomenologia explica que cada consciencia constitui seu proprio fenomeno.",
    ],
    imageUrl: "https://images.unsplash.com/photo-1513364776144-60967b0f800f?w=800",
    difficultyLevel: 4,
  },
  {
    term: "Hermeneutica",
    slug: "hermeneutica",
    definition:
      "Arte e ciencia da interpretacao, originalmente de textos sagrados, expandida para toda compreensao humana. Estuda como atribuimos sentido a textos, acoes, eventos e culturas, considerando o contexto historico e os preconceitos do interprete.",
    etymology:
      "Do grego hermeneutike (arte de interpretar), derivado de Hermes, o deus mensageiro que interpretava a vontade dos deuses para os mortais.",
    category: "filosofia",
    examples: [
      "Ao ler a Constituicao de 1988, a hermeneutica juridica pergunta: devemos interpretar o texto com o significado da epoca ou adapta-lo ao contexto atual?",
      "Quando voce le uma mensagem de texto e nao sabe se a pessoa esta sendo ironica ou seria, voce esta enfrentando um problema hermeneutico.",
      "Um historiador que estuda diarios da epoca colonial precisa da hermeneutica para nao projetar valores atuais sobre pessoas do passado.",
    ],
    imageUrl: "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=800",
    difficultyLevel: 3,
  },
  {
    term: "Dialetica",
    slug: "dialetica",
    definition:
      "Metodo de investigacao que avanca por meio da contradicao: uma tese gera sua antitese, e do confronto entre ambas surge uma sintese que as supera. Em Hegel e Marx, e o motor do pensamento e da historia.",
    etymology:
      "Do grego dialektike (arte de dialogar, de argumentar), derivado de dialegesthai (conversar, discutir). Originalmente, a arte do dialogo.",
    category: "filosofia",
    examples: [
      "Em um debate, quando duas posicoes opostas se confrontam e chega-se a uma conclusao que incorpora elementos de ambas, isso e um processo dialetico.",
      "Marx usou a dialetica para explicar a historia: a burguesia (tese) gera o proletariado (antitese), e do conflito entre eles surgiria uma nova sociedade (sintese).",
      "Ate em relacoes pessoais: um casal discorda sobre onde morar (cidade vs. campo) e encontra uma solucao que transforma ambas as posicoes iniciais.",
    ],
    imageUrl: "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=800",
    difficultyLevel: 3,
  },
  {
    term: "Teleologia",
    slug: "teleologia",
    definition:
      "Estudo das finalidades, propositos e objetivos. Explica fenomenos nao por suas causas anteriores, mas pelo fim ou proposito a que se dirigem. Pergunta 'para que?' em vez de 'por que?'.",
    etymology:
      "Do grego telos (fim, objetivo, proposito) + logos (estudo). Literalmente, 'estudo dos fins'.",
    category: "filosofia",
    examples: [
      "Dizer 'o coracao existe para bombear sangue' e uma explicacao teleologica - explica o orgao pela sua funcao/finalidade.",
      "Aristoteles era teleologico: acreditava que tudo na natureza tem um proposito - a semente 'quer' virar arvore.",
      "Quando perguntamos 'qual o sentido da vida?', estamos fazendo uma pergunta teleologica - buscando uma finalidade ultima.",
    ],
    imageUrl: "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=800",
    difficultyLevel: 2,
  },
  {
    term: "Axiologia",
    slug: "axiologia",
    definition:
      "Ramo da filosofia que estuda os valores em geral: o que e valioso, o que e bom, belo, justo. Abarca tanto a etica (valores morais) quanto a estetica (valores do belo). Investiga a natureza, os tipos e os criterios dos valores.",
    etymology:
      "Do grego axios (valor, merecimento, dignidade) + logos (estudo). Literalmente, 'estudo dos valores'.",
    category: "filosofia",
    examples: [
      "Quando uma sociedade debate se a liberdade e mais importante que a igualdade, esta fazendo uma reflexao axiologica - comparando e hierarquizando valores.",
      "Um juiz que precisa decidir entre proteger a privacidade ou a liberdade de imprensa enfrenta um dilema axiologico.",
      "A pergunta 'a arte deve ser bonita ou provocadora?' e axiologica - questiona quais valores a arte deve encarnar.",
    ],
    imageUrl: "https://images.unsplash.com/photo-1589578228447-e1a4e481c6c8?w=800",
    difficultyLevel: 2,
  },
  {
    term: "Estetica",
    slug: "estetica",
    definition:
      "Ramo da filosofia que estuda a natureza da beleza, da arte e do gosto. Investiga o que faz algo ser belo, sublime ou artistico, e como percebemos e julgamos essas qualidades.",
    etymology:
      "Do grego aisthesis (percepcao, sensacao). Originalmente referia-se a percepcao sensorial em geral. Baumgarten (seculo XVIII) restringiu o termo ao estudo do belo.",
    category: "filosofia",
    examples: [
      "Quando alguem olha para um quadro de Picasso e diz 'isso nao e arte', a estetica pergunta: quem define o que e arte? Existem criterios objetivos de beleza?",
      "O debate sobre se memes da internet podem ser considerados arte e uma questao estetica contemporanea.",
      "Kant argumentava que o julgamento estetico e diferente do julgamento logico: dizemos 'isso e belo' como se fosse um fato, mas na verdade e um sentimento.",
    ],
    imageUrl: "https://images.unsplash.com/photo-1547891654-e66ed7ebb968?w=800",
    difficultyLevel: 2,
  },
  {
    term: "Etica",
    slug: "etica",
    definition:
      "Ramo da filosofia que investiga os principios da conduta humana, o que e certo e errado, o bem e o mal. Nao se limita a descrever como as pessoas agem, mas pergunta como deveriam agir e por que.",
    etymology:
      "Do grego ethos (costume, carater, modo de ser). Aristoteles usava o termo para designar o estudo do carater e das virtudes que levam a uma vida boa.",
    category: "filosofia",
    examples: [
      "O dilema do bonde: desviar o trem para matar uma pessoa em vez de cinco e a acao correta? A etica oferece diferentes respostas conforme a corrente.",
      "Questoes como 'e etico testar cosmeticos em animais?' ou 'inteligencia artificial deve ter direitos?' sao problemas eticos contemporaneos.",
      "A etica profissional do medico, advogado ou jornalista define os limites do que e aceitavel em cada profissao.",
    ],
    imageUrl: "https://images.unsplash.com/photo-1436397543931-01c4a5162bdb?w=800",
    difficultyLevel: 1,
  },
  // ====== LINGUISTICA / FILOLOGIA (5) ======
  {
    term: "Filologia",
    slug: "filologia",
    definition:
      "Estudo historico e critico de textos, linguas e literaturas. Busca estabelecer a versao autentica de textos antigos, compreender sua linguagem no contexto original e tracar a evolucao das linguas ao longo do tempo.",
    etymology:
      "Do grego philos (amante, amigo) + logos (palavra, discurso). Literalmente, 'amor pelas palavras'. Os filologos sao 'amantes das palavras'.",
    category: "linguistica",
    examples: [
      "Um filologo que estuda Os Lusiadas compara diferentes manuscritos para determinar o que Camoes realmente escreveu e o que foram erros de copistas.",
      "A filologia romanica rastreia como o latim vulgar se transformou em portugues, espanhol, frances e italiano.",
      "Quando encontramos um documento medieval danificado, e o filologo que reconstroi as partes legiveis e interpreta o texto.",
    ],
    imageUrl: "https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?w=800",
    difficultyLevel: 2,
  },
  {
    term: "Semiotica",
    slug: "semiotica",
    definition:
      "Ciencia que estuda os signos, ou seja, tudo que representa outra coisa: palavras, imagens, gestos, sons, objetos. Investiga como produzimos e interpretamos significados em qualquer sistema de comunicacao.",
    etymology:
      "Do grego semeion (signo, sinal, marca). Semeiotike era a 'arte dos sinais'. Peirce e Saussure sao os fundadores modernos.",
    category: "linguistica",
    examples: [
      "Um semaforo e pura semiotica: vermelho = pare, verde = siga. Nao ha nada 'natural' nessa relacao - e pura convencao.",
      "Quando uma marca usa a cor verde para parecer 'sustentavel', esta manipulando signos - a semiotica decodifica essa estrategia.",
      "Emojis sao um fascinante objeto semiotico: como um simples desenho transmite emocoes complexas entre culturas diferentes?",
    ],
    imageUrl: "https://images.unsplash.com/photo-1457369804613-52c61a468e7d?w=800",
    difficultyLevel: 2,
  },
  {
    term: "Pragmatica",
    slug: "pragmatica",
    definition:
      "Area da linguistica que estuda como o contexto influencia a interpretacao do significado. Nao analisa so o que as palavras dizem (semantica), mas o que o falante quer dizer com elas em uma situacao especifica.",
    etymology:
      "Do grego pragmatikos (relativo a acao, pratico), de pragma (ato, feito, coisa feita). Enfatiza a linguagem como acao no mundo.",
    category: "linguistica",
    examples: [
      "Quando alguem diz 'esta frio aqui' e na verdade quer dizer 'feche a janela', a pragmatica explica como entendemos o pedido implicito.",
      "A frase 'Voce pode me passar o sal?' nao e uma pergunta sobre capacidade fisica - pragmaticamente, e um pedido educado.",
      "Ironia e sarcasmo so funcionam pela pragmatica: as palavras dizem uma coisa, mas o contexto faz entender o oposto.",
    ],
    imageUrl: "https://images.unsplash.com/photo-1516414447565-b14be0adf13e?w=800",
    difficultyLevel: 2,
  },
  {
    term: "Morfologia",
    slug: "morfologia",
    definition:
      "Estudo da estrutura interna das palavras: como elas sao formadas por unidades menores de significado (morfemas). Analisa prefixos, sufixos, radicais, flexoes e os processos de formacao de palavras.",
    etymology:
      "Do grego morphe (forma) + logos (estudo). Literalmente, 'estudo da forma'. Originalmente usado na biologia, foi emprestado pela linguistica.",
    category: "linguistica",
    examples: [
      "A palavra 'infelizmente' tem tres morfemas: in- (negacao) + feliz (radical) + -mente (modo). A morfologia desmonta essa estrutura.",
      "Por que dizemos 'cafezinho' e nao 'cafepequeno'? A morfologia explica as regras de formacao de diminutivos em portugues.",
      "Verbos irregulares como 'eu faco' (em vez de 'eu fazo') sao explicados pela morfologia historica da lingua.",
    ],
    imageUrl: "https://images.unsplash.com/photo-1455390582262-044cdead277a?w=800",
    difficultyLevel: 1,
  },
  {
    term: "Sintaxe",
    slug: "sintaxe",
    definition:
      "Parte da gramatica que estuda as regras de combinacao das palavras em frases e oracoes. Define como as palavras se organizam para produzir sentido e quais combinacoes sao gramaticalmente aceitas.",
    etymology:
      "Do grego syntaxis (disposicao, arranjo, organizacao), de syn (junto) + taxis (ordem, arranjo). Literalmente, 'colocar em ordem junto'.",
    category: "linguistica",
    examples: [
      "'O gato comeu o rato' e diferente de 'O rato comeu o gato' - a sintaxe (ordem das palavras) muda quem come quem.",
      "Em portugues dizemos 'a casa bonita' (substantivo + adjetivo), mas em ingles e 'the beautiful house' (adjetivo + substantivo). Sintaxes diferentes.",
      "Quando uma IA gera texto sem sentido como 'coloridas ideias verdes dormem furiosamente', a frase e sintaticamente correta mas semanticamente absurda.",
    ],
    imageUrl: "https://images.unsplash.com/photo-1471107340929-a87cd0f5b5f3?w=800",
    difficultyLevel: 1,
  },
  // ====== SOCIOLOGIA (5) ======
  {
    term: "Praxis",
    slug: "praxis",
    definition:
      "Atividade humana transformadora que une teoria e pratica. Nao e mera acao sem reflexao nem teoria sem acao: e a pratica informada pela teoria e a teoria que nasce da pratica. Conceito central em Marx.",
    etymology:
      "Do grego praxis (acao, atividade, pratica). Em Aristoteles, distinguia-se de theoria (contemplacao) e poiesis (producao/criacao).",
    category: "sociologia",
    examples: [
      "Paulo Freire defendia a praxis educativa: o professor nao apenas ensina teoria, mas transforma a realidade junto com os alunos.",
      "Um ativista que estuda sociologia e usa esse conhecimento para organizar movimentos sociais esta exercendo praxis.",
      "Na medicina, a praxis e quando o medico aplica conhecimento teorico para tratar cada paciente como caso unico, adaptando a teoria a realidade.",
    ],
    imageUrl: "https://images.unsplash.com/photo-1529390079861-591de354faf5?w=800",
    difficultyLevel: 3,
  },
  {
    term: "Alienacao",
    slug: "alienacao",
    definition:
      "Processo pelo qual o ser humano se torna estranho a si mesmo, ao seu trabalho, aos outros e a natureza. Em Marx, o trabalhador e alienado quando nao se reconhece no produto do seu trabalho, que pertence a outro.",
    etymology:
      "Do latim alienatio (transferencia de propriedade, afastamento), de alienus (de outro, estranho, alheio). Tornar-se 'outro' de si mesmo.",
    category: "sociologia",
    examples: [
      "Um operario que aperta parafusos o dia todo sem saber o que esta construindo esta alienado do produto do seu trabalho.",
      "Consumismo como alienacao: comprar compulsivamente para preencher um vazio existencial, sem perceber que o vazio e gerado pelo proprio sistema.",
      "Redes sociais podem alienar: a pessoa constroi uma imagem online tao diferente de si que ja nao sabe quem realmente e.",
    ],
    imageUrl: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=800",
    difficultyLevel: 2,
  },
  {
    term: "Habitus",
    slug: "habitus",
    definition:
      "Conceito de Pierre Bourdieu: conjunto de disposicoes duradouras que as pessoas adquirem pela socializacao (familia, escola, classe social). Sao esquemas de percepcao, pensamento e acao que guiam nosso comportamento sem que percebamos.",
    etymology:
      "Do latim habitus (modo de ser, disposicao, aparencia), de habere (ter, possuir). E algo que se 'tem' incorporado no corpo e na mente.",
    category: "sociologia",
    examples: [
      "Uma pessoa criada em familia rica desenvolve um habitus que a faz sentir-se 'naturalmente' confortavel em restaurantes finos, galerias de arte e reunioes de negocios.",
      "O jeito como voce fala, senta, come e se veste nao e pura escolha individual - e largamente moldado pelo habitus da sua classe social.",
      "Quando um estudante de periferia entra na universidade de elite e sente que 'nao pertence', esta experimentando o choque entre habitus diferentes.",
    ],
    imageUrl: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=800",
    difficultyLevel: 3,
  },
  {
    term: "Hegemonia",
    slug: "hegemonia",
    definition:
      "Conceito de Antonio Gramsci: dominacao que nao se impoe pela forca, mas pelo consentimento. O grupo dominante faz seus valores, crencas e visao de mundo parecerem 'naturais' e 'universais', de modo que os dominados os aceitam como seus.",
    etymology:
      "Do grego hegemonia (lideranca, supremacia, comando), de hegemon (lider, guia). Na Grecia antiga, referia-se a cidade-estado que liderava uma alianca.",
    category: "sociologia",
    examples: [
      "Quando aceitamos que 'vencer na vida' significa ficar rico, estamos reproduzindo uma visao hegemonica que naturaliza o capitalismo.",
      "Hollywood exerce hegemonia cultural global: seus filmes definem padroes de beleza, sucesso e 'normalidade' que o mundo inteiro absorve.",
      "A hegemonia funciona quando o dominado defende o sistema que o oprime - como o trabalhador pobre que defende cortes de impostos para bilionarios.",
    ],
    imageUrl: "https://images.unsplash.com/photo-1529107386315-e1a2ed48a620?w=800",
    difficultyLevel: 3,
  },
  {
    term: "Alteridade",
    slug: "alteridade",
    definition:
      "Capacidade de reconhecer o outro como diferente de si e valorizar essa diferenca. E o oposto de reduzir o outro ao mesmo, de tratar o diferente como inferior. Conceito central em Levinas e nos estudos pos-coloniais.",
    etymology:
      "Do latim alteritas (estado de ser outro), de alter (outro). E o 'ser outro', a qualidade essencial de ser diferente.",
    category: "sociologia",
    examples: [
      "Quando um europeu chegou a America e viu os indigenas como 'selvagens' em vez de reconhecer uma cultura diferente, houve falha de alteridade.",
      "O exercicio de alteridade no cotidiano: tentar entender por que alguem pensa diferente de voce antes de julga-lo.",
      "Na saude mental, a alteridade e crucial: o terapeuta precisa reconhecer que a experiencia do paciente e radicalmente diferente da sua.",
    ],
    imageUrl: "https://images.unsplash.com/photo-1531206715517-5c0ba140b2b8?w=800",
    difficultyLevel: 2,
  },
  // ====== METODOLOGIA (10) ======
  {
    term: "Heuristica",
    slug: "heuristica",
    definition:
      "Metodo de descoberta ou resolucao de problemas baseado em atalhos mentais, experiencia e intuicao, em vez de analise exaustiva. Nao garante a solucao perfeita, mas encontra solucoes boas o suficiente de forma rapida.",
    etymology:
      "Do grego heuriskein (encontrar, descobrir). A mesma raiz de 'eureka!' - a exclamacao de Arquimedes ao descobrir o principio do empuxo.",
    category: "metodologia",
    examples: [
      "Quando voce chega a um supermercado desconhecido e vai direto ao fundo procurando laticinios (porque 'geralmente ficam no fundo'), esta usando uma heuristica.",
      "O GPS nem sempre calcula a melhor rota possivel - usa heuristicas para encontrar uma rota boa o suficiente rapidamente.",
      "Na medicina, quando um medico ouve 'galope de cavalos' e pensa primeiro em cavalo (e nao em zebra), esta aplicando a heuristica diagnostica.",
    ],
    imageUrl: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=800",
    difficultyLevel: 2,
  },
  {
    term: "Paradigma",
    slug: "paradigma",
    definition:
      "Modelo ou padrao aceito por uma comunidade cientifica ou intelectual em determinada epoca. Define quais perguntas sao legitimas, quais metodos sao validos e como interpretar resultados. Conceito popularizado por Thomas Kuhn.",
    etymology:
      "Do grego paradeigma (modelo, exemplo, padrao), de para (ao lado) + deiknynai (mostrar). Um 'modelo que se mostra ao lado' para servir de referencia.",
    category: "metodologia",
    examples: [
      "A Terra no centro do universo era o paradigma astronomico ate Copernico. A mudanca para o heliocentrismo foi uma 'revolucao paradigmatica'.",
      "Na medicina, o paradigma biomedico (doenca = problema no corpo) esta sendo desafiado pelo paradigma biopsicossocial (doenca envolve corpo, mente e sociedade).",
      "No cotidiano, quando dizemos 'isso e um novo paradigma', geralmente queremos dizer que a forma de pensar sobre algo mudou radicalmente.",
    ],
    imageUrl: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=800",
    difficultyLevel: 2,
  },
  {
    term: "Empirismo",
    slug: "empirismo",
    definition:
      "Corrente filosofica que defende que todo conhecimento se origina da experiencia sensorial. Nao ha ideias inatas: a mente nasce como uma 'tabula rasa' e tudo que sabemos vem do que vimos, ouvimos, tocamos.",
    etymology:
      "Do grego empeiria (experiencia), de en (em) + peira (prova, tentativa). Conhecimento 'pela prova', pela experiencia direta.",
    category: "metodologia",
    examples: [
      "Quando uma crianca aprende que fogo queima tocando a chama (e nao lendo sobre fogo), isso ilustra a tese empirista: o conhecimento vem da experiencia.",
      "O metodo cientifico e profundamente empirista: uma teoria so e aceita apos ser testada e confirmada por experimentos.",
      "Locke, um empirista classico, argumentava que se nascemos com conhecimento inato, por que culturas diferentes acreditam em coisas tao diferentes?",
    ],
    imageUrl: "https://images.unsplash.com/photo-1532094349884-543bc11b234d?w=800",
    difficultyLevel: 2,
  },
  {
    term: "Racionalismo",
    slug: "racionalismo",
    definition:
      "Corrente filosofica que defende a razao como fonte principal do conhecimento, acima da experiencia sensorial. Acredita que certas verdades podem ser conhecidas pela pura reflexao logica, sem precisar de experimentos.",
    etymology:
      "Do latim ratio (razao, calculo, conta) + -ismo. Privilegia a razao como instrumento supremo de conhecimento.",
    category: "metodologia",
    examples: [
      "Descartes, racionalista, descobriu 'Penso, logo existo' sem precisar de nenhum experimento - foi pura deducao logica.",
      "A matematica e o caso mais forte do racionalismo: sabemos que 2+2=4 sem precisar contar objetos fisicos.",
      "Quando alguem resolve um problema 'pensando logicamente' sem precisar testar na pratica, esta adotando uma postura racionalista.",
    ],
    imageUrl: "https://images.unsplash.com/photo-1509228468518-180dd4864904?w=800",
    difficultyLevel: 2,
  },
  {
    term: "Positivismo",
    slug: "positivismo",
    definition:
      "Corrente fundada por Auguste Comte que defende que o unico conhecimento valido e o cientifico, baseado em fatos observaveis e leis verificaveis. Rejeita a metafisica e a teologia como formas validas de conhecimento.",
    etymology:
      "Do latim positivus (posto, estabelecido, certo) + -ismo. Conhecimento 'positivo' = baseado no que e dado, verificavel, concreto.",
    category: "metodologia",
    examples: [
      "O lema 'Ordem e Progresso' na bandeira do Brasil e positivista - vem diretamente da filosofia de Auguste Comte.",
      "Quando alguem diz 'so acredito no que a ciencia prova', esta expressando uma visao positivista do conhecimento.",
      "O positivismo juridico defende que o direito e a lei escrita, nao importa se e justa ou injusta - a lei 'posta' pelo Estado e o que vale.",
    ],
    imageUrl: "https://images.unsplash.com/photo-1507668077129-56e32842fceb?w=800",
    difficultyLevel: 2,
  },
  {
    term: "Estruturalismo",
    slug: "estruturalismo",
    definition:
      "Abordagem que analisa os fenomenos culturais, linguisticos e sociais como sistemas de relacoes estruturais. O importante nao sao os elementos isolados, mas as relacoes entre eles. Cada parte so tem sentido dentro da estrutura total.",
    etymology:
      "Do latim structura (construcao, arranjo, disposicao) + -ismo. Foco na 'estrutura' subjacente que organiza os elementos.",
    category: "metodologia",
    examples: [
      "Na linguistica de Saussure: a palavra 'gato' nao tem significado isoladamente - ela significa porque se opoe a 'rato', 'pato', 'mato'.",
      "Levi-Strauss analisou mitos de culturas diferentes e encontrou estruturas identicas subjacentes: o heroi, a jornada, o retorno. A estrutura e universal.",
      "Na moda, o estruturalismo explica que 'roupa formal' so faz sentido em oposicao a 'roupa casual' - e o sistema de diferencas que cria significado.",
    ],
    imageUrl: "https://images.unsplash.com/photo-1494438639946-1ebd1d20bf85?w=800",
    difficultyLevel: 3,
  },
  {
    term: "Pos-estruturalismo",
    slug: "pos-estruturalismo",
    definition:
      "Movimento que critica e supera o estruturalismo, rejeitando a ideia de estruturas fixas e universais. Defende que os significados sao instaveis, multiplos e sempre em transformacao. Derrida, Foucault e Deleuze sao figuras centrais.",
    etymology:
      "Do latim post (depois de, alem de) + estruturalismo. Literalmente, 'o que vem depois do estruturalismo', ultrapassando-o.",
    category: "metodologia",
    examples: [
      "O pos-estruturalismo questiona: quem decide o que uma palavra significa? O significado muda conforme quem fala, quando e onde.",
      "Foucault mostrou que categorias como 'loucura' e 'normalidade' nao sao naturais - foram construidas historicamente por relacoes de poder.",
      "Quando um texto literario e interpretado de formas radicalmente diferentes por leitores diversos, o pos-estruturalismo celebra essa pluralidade.",
    ],
    imageUrl: "https://images.unsplash.com/photo-1509023464722-18d996393ca8?w=800",
    difficultyLevel: 4,
  },
  {
    term: "Desconstrucao",
    slug: "desconstrucao",
    definition:
      "Estrategia de leitura critica criada por Jacques Derrida que revela as contradicoes internas, hierarquias ocultas e pressupostos nao questionados em textos e discursos. Nao e destruir, mas desmontar para mostrar como o sentido e construido.",
    etymology:
      "Do latim de- (desfazer, reverter) + constructio (construcao). 'Desfazer a construcao' para revelar o que esta por baixo.",
    category: "metodologia",
    examples: [
      "Desconstruir a oposicao homem/mulher: Derrida mostraria que essa divisao nao e natural, mas culturalmente construida, e que um termo sempre domina o outro.",
      "Desconstruir uma propaganda politica: revelar quais pressupostos ela assume como 'obvios' e como manipula o significado das palavras.",
      "Quando voce percebe que 'liberdade' em um discurso politico significa coisas opostas para grupos diferentes, voce esta desconstruindo o discurso.",
    ],
    imageUrl: "https://images.unsplash.com/photo-1494059980473-813e73ee784b?w=800",
    difficultyLevel: 4,
  },
  {
    term: "Materialismo Historico",
    slug: "materialismo-historico",
    definition:
      "Metodo de analise da historia desenvolvido por Marx e Engels. Defende que as condicoes materiais de producao (economia, trabalho, tecnologia) sao a base que determina as ideias, leis, politica e cultura de uma sociedade.",
    etymology:
      "Do latim materialis (relativo a materia) + historicus (relativo a historia). A historia explicada pela materia (economia), nao pelas ideias.",
    category: "metodologia",
    examples: [
      "O materialismo historico explica a Revolucao Francesa nao por ideais de liberdade, mas pelas contradicoes economicas: a burguesia tinha poder economico mas nao politico.",
      "Por que a escravidao acabou? O materialismo historico diria: nao foi por bondade moral, mas porque o capitalismo industrial precisava de trabalhadores assalariados consumidores.",
      "A popularizacao do home office nao surgiu da vontade dos trabalhadores, mas de mudancas nas forcas produtivas (internet, computadores) que tornaram isso possivel e lucrativo.",
    ],
    imageUrl: "https://images.unsplash.com/photo-1532601224476-15c79f2f7a51?w=800",
    difficultyLevel: 3,
  },
  {
    term: "Relativismo",
    slug: "relativismo",
    definition:
      "Posicao filosofica que defende que verdades, valores e normas nao sao absolutos, mas relativos a um contexto cultural, historico ou individual. O que e 'verdadeiro' ou 'certo' depende de quem, quando e onde.",
    etymology:
      "Do latim relativus (que se refere a, que depende de) + -ismo. Tudo e 'relativo a' algo - nao ha absolutos.",
    category: "metodologia",
    examples: [
      "Comer carne de cachorro e aceitavel na Coreia do Sul mas horrivel no Brasil. O relativismo cultural explica que nenhum dos dois esta 'certo' ou 'errado' em absoluto.",
      "Para os gregos antigos, a democracia significava assembleia de cidadaos (homens, livres). Para nos, inclui todos. O significado de 'democracia' e relativo a epoca.",
      "O problema do relativismo extremo: se tudo e relativo, como condenar praticas como a escravidao? Esse e o desafio que o relativismo precisa enfrentar.",
    ],
    imageUrl: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=800",
    difficultyLevel: 2,
  },
];

async function seed() {
  console.log("Seeding database...");

  // Create tables
  sqlite.exec(`
    CREATE TABLE IF NOT EXISTS terms (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      term TEXT NOT NULL,
      slug TEXT NOT NULL UNIQUE,
      definition TEXT NOT NULL,
      etymology TEXT NOT NULL,
      category TEXT NOT NULL,
      examples TEXT NOT NULL,
      image_url TEXT,
      difficulty_level INTEGER NOT NULL DEFAULT 1,
      created_at TEXT NOT NULL DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS flashcards (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      term_id INTEGER NOT NULL REFERENCES terms(id),
      ease_factor REAL NOT NULL DEFAULT 2.5,
      interval INTEGER NOT NULL DEFAULT 0,
      repetitions INTEGER NOT NULL DEFAULT 0,
      next_review TEXT NOT NULL,
      last_review TEXT
    );

    CREATE TABLE IF NOT EXISTS user_progress (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      terms_learned INTEGER NOT NULL DEFAULT 0,
      total_reviews INTEGER NOT NULL DEFAULT 0,
      streak_days INTEGER NOT NULL DEFAULT 0,
      last_study_date TEXT,
      xp INTEGER NOT NULL DEFAULT 0,
      level INTEGER NOT NULL DEFAULT 1
    );

    CREATE TABLE IF NOT EXISTS achievements (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      description TEXT NOT NULL,
      icon TEXT NOT NULL,
      condition_type TEXT NOT NULL,
      condition_value INTEGER NOT NULL,
      unlocked_at TEXT
    );

    CREATE TABLE IF NOT EXISTS study_sessions (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      started_at TEXT NOT NULL DEFAULT (datetime('now')),
      ended_at TEXT,
      terms_reviewed INTEGER NOT NULL DEFAULT 0,
      correct_count INTEGER NOT NULL DEFAULT 0
    );

    CREATE TABLE IF NOT EXISTS feynman_explanations (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      term_id INTEGER NOT NULL REFERENCES terms(id),
      explanation TEXT NOT NULL,
      self_rating INTEGER,
      created_at TEXT NOT NULL DEFAULT (datetime('now'))
    );
  `);

  // Check if already seeded
  const existing = sqlite.prepare("SELECT COUNT(*) as count FROM terms").get() as { count: number };
  if (existing.count > 0) {
    console.log("Database already seeded. Skipping.");
    return;
  }

  const now = new Date().toISOString();

  const insertTerm = sqlite.prepare(`
    INSERT INTO terms (term, slug, definition, etymology, category, examples, image_url, difficulty_level)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?)
  `);

  const insertFlashcard = sqlite.prepare(`
    INSERT INTO flashcards (term_id, next_review)
    VALUES (?, ?)
  `);

  const transaction = sqlite.transaction(() => {
    for (const t of TERMS_DATA) {
      const result = insertTerm.run(
        t.term,
        t.slug,
        t.definition,
        t.etymology,
        t.category,
        JSON.stringify(t.examples),
        t.imageUrl,
        t.difficultyLevel
      );
      insertFlashcard.run(result.lastInsertRowid, now);
    }

    // Insert initial user progress
    sqlite.prepare(
      "INSERT INTO user_progress (terms_learned, total_reviews, streak_days, xp, level) VALUES (0, 0, 0, 0, 1)"
    ).run();

    // Insert achievements
    const achievements = [
      ["Primeiro Passo", "Complete sua primeira revisao", "footprints", "reviews", 1],
      ["Estudante Dedicado", "Mantenha uma sequencia de 7 dias", "flame", "streak", 7],
      ["Maratonista", "Mantenha uma sequencia de 30 dias", "trophy", "streak", 30],
      ["Filosofo Iniciante", "Aprenda 10 termos", "book-open", "terms_learned", 10],
      ["Mestre do Glossario", "Aprenda todos os termos", "graduation-cap", "terms_learned", 30],
      ["Revisao Centenaria", "Complete 100 revisoes", "repeat", "reviews", 100],
      ["Aprendiz Feynman", "Escreva 5 explicacoes Feynman", "pen-tool", "feynman", 5],
      ["Mestre Feynman", "Escreva explicacoes para todos os termos", "brain", "feynman", 30],
      ["Velocista", "Complete uma sessao em menos de 5 minutos", "zap", "speed_session", 1],
      ["Cacador de XP", "Alcance 1000 XP", "star", "xp", 1000],
      ["Nivel 5", "Alcance o nivel 5", "award", "level", 5],
      ["Nivel 10", "Alcance o nivel 10", "crown", "level", 10],
    ];

    const insertAchievement = sqlite.prepare(
      "INSERT INTO achievements (name, description, icon, condition_type, condition_value) VALUES (?, ?, ?, ?, ?)"
    );
    for (const a of achievements) {
      insertAchievement.run(...a);
    }
  });

  transaction();
  console.log(`Seeded ${TERMS_DATA.length} terms, ${TERMS_DATA.length} flashcards, 12 achievements.`);
}

seed();
