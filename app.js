const CATEGORIES = [
  {name:"Tecnologia",color:"#e9e5ff",desc:"Ideias, ferramentas e o mundo digital."},
  {name:"Ciência",color:"#dff4ef",desc:"Descobertas para entender o mundo."},
  {name:"História",color:"#ffecd9",desc:"Fatos e histórias que nos trouxeram até aqui."},
  {name:"Idiomas",color:"#e1edff",desc:"Novas palavras e formas de se comunicar."},
  {name:"Saúde",color:"#ffe5eb",desc:"Bem-estar, corpo e mente."},
  {name:"Desenvolvimento pessoal",color:"#f8e6ff",desc:"Hábitos, criatividade e autoconhecimento."},
  {"name":"Jogos","color":"#e0e6ff","desc":"Videogames, RPG, estratégias e curiosidades."},
  {"name":"Anime e mangá","color":"#ffe5ee","desc":"Animação japonesa, mangás e seus universos."},
  {"name":"Arte e cultura","color":"#f1e5ff","desc":"Música, cinema, literatura e criatividade."},
  {"name":"Esportes","color":"#e4f3d8","desc":"Regras, modalidades e histórias do esporte."},
  {"name":"Hobbies e cotidiano","color":"#ffecd9","desc":"Culinária, fotografia e habilidades práticas."},
  {"name":"Internet e memes","color":"#e2f3fa","desc":"Memes, tendências e as coisas estranhas da internet."}
];
const COURSES = [
 {"id":"c10","title":"O mundo depois de Persona 3","category":"História","duration":180,"level":"Iniciante","color":"#ffecd9","description":"O jogo saiu em 2006. O que a humanidade fez desde então?","lesson":"13 de julho de 2006: Persona 3 chega ao Japão. Depois disso: em 2007, surgem o primeiro iPhone e Hatsune Miku; em 2008, uma crise financeira global; em 2012, a descoberta do bóson de Higgs; em 2019, a primeira imagem de um buraco negro; em 2020, a pandemia de COVID-19. Em 2024, Persona 3 Reload chega às lojas. A história continua.","takeaway":"Uma referência que você conhece pode servir como ponto de partida para explorar acontecimentos reais.","tags":["persona 3","atlus","2006","timeline","cronologia","história contemporânea","jogos","miku"]},
 {"id":"c11","title":"Python do zero","category":"Tecnologia","duration":480,"level":"Iniciante","color":"#e9e5ff","description":"Aprenda a escrever seus primeiros programas, mesmo sem experiência.","lesson":"Em Python, print() exibe informações na tela. Variáveis armazenam valores, como um número ou um texto. Experimente escrever print(2 + 3): o resultado será 5. Em seguida, experimente nome = 'Orbi' e print(nome).","takeaway":"Um programa é uma sequência de instruções. Comece pequeno e experimente.","tags":["python","programação","código","coding","algoritmos"]},
 {"id":"c14","title":"Como forjaram o pouso na Lua","category":"Ciência","duration":40,"level":"Iniciante","color":"#dff4ef","description":"Spoiler: tiveram que ir na Lua gravar.","lesson":"A Apollo 11 pousou na Lua em 20 de julho de 1969. As missões trouxeram amostras lunares e deixaram equipamentos, incluindo refletores que permitem medir a distância até a Lua com lasers. A missão foi acompanhada por observadores independentes. A suposta fraude não explica esse conjunto de evidências. O título é uma piada: o pouso aconteceu.","takeaway":"Uma alegação extraordinária precisa de evidências; o pouso lunar é sustentado por diversas linhas de evidência.","tags":["lua","apollo 11","nasa","conspiração","astronomia","espaço","pouso lunar"]},
 {id:"c4",title:"Uma viagem pelo Egito Antigo",category:"História",duration:120,level:"Iniciante",color:"#ffecd9",description:"Conheça aspectos da sociedade, da escrita e da arquitetura egípcia.",lesson:"A civilização egípcia se desenvolveu às margens do rio Nilo. As cheias periódicas favoreciam a agricultura e ajudaram a sustentar uma sociedade complexa, com administração centralizada, produção artística e conhecimentos arquitetônicos.",takeaway:"O rio Nilo foi fundamental para a organização econômica, social e política do Egito Antigo.",tags:["egito","nilo","antiguidade"]},
 {"id":"c16","title":"Como transformar o Claude na sua namorada","category":"Tecnologia","duration":25,"level":"Iniciante","color":"#e9e5ff","description":"Um tutorial de romance totalmente fictício e engenharia de prompts.","lesson":"Uma IA pode interpretar um personagem fictício quando recebe instruções sobre personalidade, contexto e estilo de diálogo. Por exemplo, peça que escreva uma cena de comédia romântica entre personagens inventados. Isso demonstra como prompts orientam uma resposta. O chatbot não tem sentimentos nem estabelece um relacionamento real com você.","takeaway":"É ficção interativa, não um relacionamento. E prompts mudam respostas, não sentimentos.","tags":["claude","ia","inteligência artificial","chatbot","prompts","roleplay","humor"]},
 {"id":"c18","title":"Como surgiram os diferentes estilos de rock?","category":"Arte e cultura","duration":120,"level":"Iniciante","color":"#f1e5ff","description":"Das raízes do rock and roll ao punk e ao metal.","lesson":"O rock and roll dos anos 1950 recebeu fortes influências do blues e do rhythm and blues. Nas décadas seguintes, diferentes grupos exploraram distorção, experimentação e novas formas de composição. O punk enfatizou simplicidade e atitude, enquanto o metal desenvolveu sonoridades mais pesadas.","takeaway":"Os gêneros musicais se transformam quando artistas combinam influências e experimentam novas ideias.","tags":["rock","música","punk","metal","blues","guitarra"]},
 {id:"c3",title:"Por que o céu é azul?",category:"Ciência",duration:10,level:"Iniciante",color:"#dff4ef",description:"Uma explicação rápida sobre luz, atmosfera e dispersão.",lesson:"A luz do Sol parece branca, mas é composta por várias cores. Ao atravessar a atmosfera, a luz azul se espalha mais do que as cores de maior comprimento de onda. Esse fenômeno é chamado de dispersão de Rayleigh.",takeaway:"O céu parece azul porque moléculas do ar espalham a luz azul com mais intensidade.",tags:["luz","atmosfera","física"]},
 {"id":"c20","title":"Como jogar RPG de mesa?","category":"Jogos","duration":90,"level":"Iniciante","color":"#e0e6ff","description":"Dados, personagens e a possibilidade de arruinar completamente o plano do mestre.","lesson":"Em muitos RPGs de mesa, uma pessoa apresenta o mundo e interpreta seus personagens, enquanto os demais jogadores decidem o que seus próprios personagens fazem. Regras e dados ajudam a resolver situações incertas. O objetivo é construir uma história em conjunto.","takeaway":"Não existe um único jeito de jogar RPG: cada grupo define o estilo que funciona para ele.","tags":["rpg","dungeons and dragons","d&d","dados","mestre","mesa"]},
 {id:"c2",title:"O que é inteligência artificial?",category:"Tecnologia",duration:90,level:"Iniciante",color:"#e9e5ff",description:"Conheça os conceitos básicos de IA e exemplos presentes no cotidiano.",lesson:"Inteligência artificial é uma área da computação dedicada a criar sistemas capazes de executar tarefas que normalmente exigiriam capacidades humanas, como reconhecer padrões, compreender linguagem e apoiar decisões. Muitos sistemas atuais aprendem padrões a partir de exemplos.",takeaway:"IA é um conjunto de técnicas; seus resultados dependem dos dados, do objetivo e da avaliação humana.",tags:["ia","machine learning","inteligência artificial"]},
 {"id":"c22","title":"O universo do café","category":"Hobbies e cotidiano","duration":60,"level":"Iniciante","color":"#ffecd9","description":"Grãos, torras e métodos de preparo para sair do café de sempre.","lesson":"A variedade do grão, a torra, a moagem e o método de preparo influenciam o sabor. Uma moagem fina tende a favorecer extração mais rápida, enquanto métodos com contato prolongado podem usar moagem mais grossa. Alterar uma variável por vez ajuda a descobrir suas preferências.","takeaway":"Não existe um único café perfeito; experimente diferentes métodos.","tags":["café","coffee","espresso","barista","moagem"]},
 {"id":"c19","title":"Por que sonhamos?","category":"Ciência","duration":25,"level":"Iniciante","color":"#dff4ef","description":"O que a ciência sabe sobre os sonhos e o que ainda não conseguiu explicar.","lesson":"Sonhos podem acontecer em diferentes fases do sono. Pesquisadores investigam possíveis relações com a memória, o processamento emocional e a atividade cerebral. Não existe uma única teoria comprovada que explique a função de todos os sonhos.","takeaway":"Sonhar é um fenômeno complexo, e algumas de suas funções continuam em estudo.","tags":["sonhos","sono","cérebro","neurociência"]},
 {"id":"c12","title":"Falando em brainrot","category":"Internet e memes","duration":15,"level":"Iniciante","color":"#e2f3fa","description":"quem é tung tung sahur?","lesson":"Brainrot é uma gíria para conteúdos ou expressões absurdas e repetitivas da internet. Rizz costuma significar carisma; aura é usada ironicamente como uma espécie de reputação; skibidi pode aparecer sem significado definido. O contexto e a ironia fazem parte da graça, e os sentidos mudam conforme a comunidade.","takeaway":"Não tente encaixar todas as gírias em uma frase. Ou tente, por sua conta e risco.","tags":["brainrot","memes","gírias","skibidi","rizz","aura","internet"]},
 {id:"c1",title:"Como a internet funciona?",category:"Tecnologia",duration:45,level:"Iniciante",color:"#e9e5ff",description:"Entenda de forma simples como dispositivos se conectam e como os dados viajam pela rede.",lesson:"A internet é uma rede mundial de computadores conectados. Quando você acessa um site, seu dispositivo envia uma solicitação a um servidor. Essa comunicação acontece por meio de protocolos, como o HTTP, e os dados são divididos em pequenos pacotes que encontram caminhos até o destino.",takeaway:"A internet não é um lugar único: é uma infraestrutura de redes que conversam seguindo regras comuns.",tags:["internet","redes","http","servidor"]},
 {"id":"c23","title":"Como era realmente a vida de um samurai?","category":"História","duration":90,"level":"Iniciante","color":"#ffecd9","description":"Nem tudo era duelo dramático ao pôr do sol.","lesson":"Os samurais formavam uma classe guerreira no Japão histórico. Seu papel variou ao longo dos séculos: além da guerra, muitos exerceram funções administrativas, especialmente durante o período Edo. As representações modernas frequentemente romantizam suas vidas.","takeaway":"É importante distinguir personagens da ficção de grupos históricos reais.","tags":["samurai","japão","história","edo","japonesa","anime"]},
 {"id":"c21","title":"O que é impedimento, afinal?","category":"Esportes","duration":15,"level":"Iniciante","color":"#e4f3d8","description":"Para não depender do narrador toda vez que sai um gol.","lesson":"No futebol, estar em posição de impedimento não é por si só uma infração. A regra considera a posição do jogador em relação à bola e ao penúltimo adversário no momento em que um companheiro toca ou joga a bola, além da participação na jogada. Existem exceções, como receber a bola diretamente de um tiro de meta.","takeaway":"O instante do passe e a participação na jogada importam.","tags":["futebol","impedimento","offside","regras","var"]},
 {"id":"c17","title":"Por que todo mundo grita antes de atacar em anime?","category":"Anime e mangá","duration":15,"level":"Iniciante","color":"#ffe5ee","description":"Um guia nada definitivo sobre nomes de golpes, energia e drama.","lesson":"Em muitos animes de ação, anunciar um golpe torna a cena reconhecível, cria expectativa e ajuda o público a acompanhar técnicas especiais. Também é uma convenção narrativa herdada de mangás e outros gêneros de ação. Nem toda obra utiliza esse recurso da mesma maneira.","takeaway":"Convenções narrativas ajudam a construir identidade, ritmo e expectativa.","tags":["anime","mangá","shonen","shounen","naruto","dragon ball","golpes"]},
 {id:"c8",title:"O que são dados e informação?",category:"Tecnologia",duration:20,level:"Iniciante",color:"#e9e5ff",description:"Diferencie dados, informação e conhecimento com exemplos práticos.",lesson:"Dados são registros brutos, como números ou palavras. Quando organizados e contextualizados, podem se transformar em informação. A interpretação e a aplicação dessa informação contribuem para construir conhecimento.",takeaway:"Contexto transforma dados em informação útil.",tags:["dados","informação","computação"]},
 {"id":"c24","title":"Como as cores contam histórias no cinema?","category":"Arte e cultura","duration":60,"level":"Iniciante","color":"#f1e5ff","description":"Explore como a fotografia e a direção de arte influenciam a narrativa.","lesson":"Uma paleta de cores pode ajudar a estabelecer o clima de uma cena, distinguir ambientes e indicar mudanças emocionais. Cores quentes e frias produzem efeitos diferentes dependendo do contexto. Não há uma regra universal que determine o significado de cada cor.","takeaway":"O significado visual nasce da combinação entre cor, luz, enquadramento e narrativa.","tags":["cinema","filmes","cores","fotografia","design"]},
 {"id":"c15","title":"Desaprendendo a falar inglês","category":"Idiomas","duration":60,"level":"Iniciante","color":"#e1edff","description":"O inglês que você realmente encontra na internet, para o bem ou para o mal.","lesson":"Gonna é a forma informal de going to; kinda corresponde a kind of; no cap indica que alguém está falando sério; my bad é uma forma casual de assumir um erro. Essas expressões funcionam em conversas informais, mas nem sempre combinam com situações profissionais.","takeaway":"Conhecer registros informais é útil; saber quando usá-los é ainda melhor.","tags":["inglês","english","slang","gírias","conversação","informal"]},
 {id:"c6",title:"Pequenas pausas, mais foco",category:"Saúde",duration:7,level:"Iniciante",color:"#ffe5eb",description:"Entenda por que pausas curtas podem ajudar na concentração.",lesson:"A atenção varia ao longo do tempo. Pequenas pausas entre atividades podem reduzir a sensação de fadiga e ajudar a retomar o foco. Levantar, alongar-se e descansar os olhos são opções simples para intervalos.",takeaway:"Pausas planejadas podem apoiar uma rotina mais sustentável; observe o que funciona para você.",tags:["foco","pausas","concentração"]},
 {"id":"c26","title":"Fotografias melhores usando apenas o celular","category":"Hobbies e cotidiano","duration":45,"level":"Iniciante","color":"#ffecd9","description":"Pequenos ajustes de luz e composição que fazem diferença.","lesson":"Limpe a lente e observe de onde vem a luz antes de fotografar. Experimente mudar a posição do objeto no enquadramento e evite ampliar digitalmente quando puder se aproximar. Compare os resultados para entender o que funciona em cada cena.","takeaway":"Boa fotografia depende de observar a luz e escolher o enquadramento.","tags":["fotografia","celular","câmera","composição"]},
 {id:"c9",title:"O método científico em 6 passos",category:"Ciência",duration:45,level:"Iniciante",color:"#dff4ef",description:"Veja como perguntas, hipóteses e evidências ajudam a investigar o mundo.",lesson:"Uma investigação científica pode envolver observação, pergunta, hipótese, planejamento, coleta de dados e análise dos resultados. Na prática, o processo é iterativo: novas evidências podem levar a revisar explicações.",takeaway:"Ciência é um processo de investigação baseado em evidências e revisão.",tags:["método científico","hipótese","evidência"]},
 {"id":"c27","title":"Por onde começar a ler mangá?","category":"Anime e mangá","duration":10,"level":"Iniciante","color":"#ffe5ee","description":"Sim, é do outro lado da página.","lesson":"Muitos mangás japoneses preservam a ordem original de leitura: da direita para a esquerda. Comece pelo quadro superior direito e acompanhe a disposição dos quadros e balões. Edições adaptadas podem adotar outra orientação; observe as instruções da edição.","takeaway":"A ordem de leitura faz parte do ritmo da história.","tags":["mangá","manga","anime","quadrinhos","leitura"]},
 {id:"c5",title:"5 expressões úteis em inglês",category:"Idiomas",duration:5,level:"Iniciante",color:"#e1edff",description:"Aprenda expressões simples para situações comuns do dia a dia.",lesson:"Algumas expressões úteis: “How are you?” (Como você está?), “Could you help me?” (Você poderia me ajudar?), “I’m looking for…” (Estou procurando…), “That sounds great!” (Isso parece ótimo!) e “See you later!” (Até mais!).",takeaway:"Aprender expressões completas ajuda a usar o idioma em situações reais.",tags:["inglês","english","expressões"]},
 {"id":"c28","title":"Por que a gente procrastina?","category":"Desenvolvimento pessoal","duration":25,"level":"Iniciante","color":"#f8e6ff","description":"Para ler agora, ou deixar para amanhã.","lesson":"Procrastinar pode estar ligado a evitar emoções desagradáveis, dificuldades de planejamento ou tarefas que parecem grandes demais. Dividir uma tarefa em uma primeira ação pequena e concreta pode facilitar o começo. Pausas e expectativas realistas também ajudam.","takeaway":"Começar por uma ação pequena costuma ser mais viável do que esperar pela motivação ideal.","tags":["procrastinação","hábitos","estudo","produtividade"]},
 {"id":"c13","title":"MHT — Multiple Horse Theory","category":"Internet e memes","duration":3,"level":"Iniciante","color":"#e2f3fa","description":"Talvez exista mais de um cavalo...","lesson":"Imagine que todo cavalo observado fosse, na verdade, o mesmo cavalo. Agora compare essa hipótese absurda com a possibilidade revolucionária de existirem vários cavalos. Uma fotografia confiável de dois cavalos distintos ao mesmo tempo já seria suficiente para refutar a primeira hipótese. Este é um exercício de humor e raciocínio, não uma teoria científica real.","takeaway":"Até uma hipótese ridícula pode ilustrar como uma evidência ajuda a refutar uma afirmação.","tags":["mht","multiple horse theory","cavalo","horse","meme","hipótese","absurdo"]},
 {"id":"c25","title":"Por que os gatos ronronam?","category":"Ciência","duration":8,"level":"Iniciante","color":"#dff4ef","description":"Não, nem sempre é porque estão felizes.","lesson":"Gatos podem ronronar em situações de conforto, interação social e também quando estão estressados ou sentem dor. Por isso, o comportamento deve ser interpretado junto a outros sinais, como postura e apetite.","takeaway":"O ronronar sozinho não basta para identificar o estado de um gato.","tags":["gato","cat","animais","ronronar","natureza"]},
 {id:"c7",title:"Como criar um hábito possível",category:"Desenvolvimento pessoal",duration:30,level:"Iniciante",color:"#f8e6ff",description:"Descubra como começar pequeno e construir consistência sem perfeccionismo.",lesson:"Um hábito tende a ser mais fácil de manter quando está associado a um contexto claro e começa com uma ação pequena. Em vez de planejar estudar por uma hora todos os dias, experimente reservar cinco minutos em um horário específico.",takeaway:"Consistência não exige grandes sessões: comece com uma ação pequena, clara e repetível.",tags:["hábitos","rotina","consistência"]}
];
const CATEGORY_ICONS = {
  "Tecnologia": "<path d=\"m8 6-6 6 6 6m8-12 6 6-6 6m-3-15-2 18\"/>",
  "Ciência": "<ellipse cx=\"12\" cy=\"12\" rx=\"10\" ry=\"4.5\" transform=\"rotate(60 12 12)\"/><ellipse cx=\"12\" cy=\"12\" rx=\"10\" ry=\"4.5\" transform=\"rotate(-60 12 12)\"/><ellipse cx=\"12\" cy=\"12\" rx=\"10\" ry=\"4.5\"/><circle cx=\"12\" cy=\"12\" r=\"1\" fill=\"currentColor\" stroke=\"none\"/>",
  "História": "<path d=\"M6 3h12M6 21h12M7 3v3a5 5 0 0 0 3 4.6L12 12l2-1.4A5 5 0 0 0 17 6V3M7 21v-3a5 5 0 0 1 3-4.6L12 12l2 1.4A5 5 0 0 1 17 18v3\"/>",
  "Idiomas": "<path d=\"M2 5h12M8 2v3M5 5c0 6 4 9 8 11M11 5c0 6-4 9-8 11m10 5 4-10 4 10m-6.5-4h5\"/>",
  "Saúde": "<path d=\"M20.8 8.6a5 5 0 0 0-8.8-3.2 5 5 0 0 0-8.8 3.2c0 5 8.8 11.4 8.8 11.4s8.8-6.4 8.8-11.4Z\"/><path d=\"M3 12h5l2-4 3 7 2-3h6\"/>",
  "Desenvolvimento pessoal": "<path d=\"M12 22V10M12 14C5 14 3 10 3 5c6 0 9 3 9 9ZM12 10c0-5 3-8 9-8 0 5-3 8-9 8ZM7 22h10\"/>",
  "Jogos": "<path d=\"M7 6h10a4 4 0 0 1 4 3.5l1 7a3 3 0 0 1-5 2.5l-3-3h-4l-3 3a3 3 0 0 1-5-2.5l1-7A4 4 0 0 1 7 6Z\"/><path d=\"M7 9v6m-3-3h6\"/><circle cx=\"17\" cy=\"10\" r=\".8\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"19\" cy=\"13\" r=\".8\" fill=\"currentColor\" stroke=\"none\"/>",
  "Anime e mangá": "<path d=\"M12 6c-3-3-7-3-10-2v15c4-1 7-1 10 2 3-3 6-3 10-2V4c-3-1-7-1-10 2Zm0 0v15\"/>",
  "Arte e cultura": "<path d=\"M12 3a9 9 0 1 0 0 18h1a2 2 0 0 0 1.5-3.3 1.6 1.6 0 0 1 1.2-2.7H18a3 3 0 0 0 3-3c0-5-4-9-9-9Z\"/><g fill=\"currentColor\" stroke=\"none\"><circle cx=\"7\" cy=\"11\" r=\"1.3\"/><circle cx=\"10\" cy=\"7\" r=\"1.3\"/><circle cx=\"15\" cy=\"7\" r=\"1.3\"/><circle cx=\"18\" cy=\"11\" r=\"1.3\"/></g>",
  "Esportes": "<path d=\"M7 3h10v6a5 5 0 0 1-10 0ZM7 5H3v3a4 4 0 0 0 4 4m10-7h4v3a4 4 0 0 1-4 4m-5 2v6m-5 1h10\"/>",
  "Hobbies e cotidiano": "<path d=\"M3 8h14v6a5 5 0 0 1-5 5H8a5 5 0 0 1-5-5Zm14 1h2a3 3 0 0 1 0 6h-2M2 22h20M7 2v3m4-3v3m4-3v3\"/>",
  "Internet e memes": "<circle cx=\"12\" cy=\"12\" r=\"9.5\"/><path d=\"M8 14a4.5 4.5 0 0 0 8 0\"/><circle cx=\"8.5\" cy=\"9\" r=\".8\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"15.5\" cy=\"9\" r=\".8\" fill=\"currentColor\" stroke=\"none\"/>"
};
function categoryIcon(category){return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${CATEGORY_ICONS[category]||CATEGORY_ICONS["Tecnologia"]}</svg>`}

// Integração com a API ASP.NET Core.
// Para usar uma API publicada, substitua a URL abaixo por seu endereço HTTPS.
const API_BASE_URL = window.ORBI_API_URL || "http://127.0.0.1:8080";
let catalogCourses = [...COURSES];

const $ = s => document.querySelector(s);
const state = {user:null,view:"home",category:"Todos",selectedCourse:null,register:true,apiAvailable:false,progressData:{}};
const read = (key, fallback) => {try{return JSON.parse(localStorage.getItem(key)) ?? fallback}catch{return fallback}};
const save = (key,val) => localStorage.setItem(key,JSON.stringify(val));

const progress = () => state.apiAvailable ? state.progressData : read(`orbi-progress-${state.user?.email}`,{});

async function apiRequest(path, options = {}) {
  const response = await fetch(`${API_BASE_URL}${path}`, {
    ...options,
    headers: { "Content-Type": "application/json", ...(options.headers || {}) }
  });
  if (!response.ok) {
    const body = await response.json().catch(() => ({}));
    throw new Error(body.message || `Erro na API (${response.status}).`);
  }
  if (response.status === 204) return null;
  return response.json();
}

function categoryColor(category) {
  return CATEGORIES.find(item => item.name === category)?.color || "#e9e5ff";
}

function enrichApiCourse(apiCourse) {
  const existing = COURSES.find(course =>
    course.title.trim().toLocaleLowerCase() === apiCourse.title.trim().toLocaleLowerCase()
  );
  return {
    ...(existing || {}),
    id: apiCourse.id,
    apiId: apiCourse.id,
    title: apiCourse.title,
    description: apiCourse.description || existing?.description || "Conteúdo cadastrado no Orbi.",
    category: apiCourse.category || existing?.category || "Tecnologia",
    duration: apiCourse.durationMinutes || existing?.duration || 15,
    level: existing?.level || "Iniciante",
    color: existing?.color || categoryColor(apiCourse.category),
    lesson: existing?.lesson || "Este conteúdo foi cadastrado pela API do Orbi. Em breve, novas lições estarão disponíveis.",
    takeaway: existing?.takeaway || "Explore o conteúdo e registre seu progresso.",
    tags: existing?.tags || []
  };
}

async function loadCoursesFromApi() {
  let apiCourses = await apiRequest("/api/courses");
  const knownTitles = new Set(apiCourses.map(course => course.title.trim().toLocaleLowerCase()));
  // Publica no banco os conteúdos demonstrativos que já existiam no catálogo estático.
  for (const course of COURSES) {
    if (knownTitles.has(course.title.trim().toLocaleLowerCase())) continue;
    const created = await apiRequest("/api/courses", {
      method: "POST",
      body: JSON.stringify({
        title: course.title,
        description: course.description,
        category: course.category,
        durationMinutes: course.duration,
        isPublished: true
      })
    });
    apiCourses.push(created);
    knownTitles.add(course.title.trim().toLocaleLowerCase());
  }

  const byTitle = new Map(apiCourses.map(course => [
    course.title.trim().toLocaleLowerCase(), course
  ]));
  const ordered = COURSES
    .map(course => byTitle.get(course.title.trim().toLocaleLowerCase()))
    .filter(Boolean)
    .map(enrichApiCourse);
  const defaultTitles = new Set(COURSES.map(c => c.title.trim().toLocaleLowerCase()));
  const custom = apiCourses
    .filter(course => !defaultTitles.has(course.title.trim().toLocaleLowerCase()))
    .map(enrichApiCourse);
  catalogCourses = [...ordered, ...custom];
}

async function loadProgressFromApi() {
  const records = await apiRequest("/api/progress");
  const next = {};
  for (const record of records) {
    const course = catalogCourses.find(item =>
      item.apiId?.toLowerCase() === record.courseId?.toLowerCase()
    );
    if (!course) continue;
    // A API armazena três estados: NotStarted (0), InProgress (1) e Completed (2).
    next[course.id] = record.status === 2 || record.status === "Completed" ? 100
      : record.status === 1 || record.status === "InProgress" ? 50 : 0;
  }
  state.progressData = next;
}

async function initializeApiData() {
  try {
    await loadCoursesFromApi();
    await loadProgressFromApi();
    state.apiAvailable = true;
  } catch (error) {
    state.apiAvailable = false;
    console.warn("API do Orbi indisponível; usando os dados locais da demonstração.", error);
    toast("API indisponível. Confira se o Docker está em execução.");
  }
}

const interests = () => read(`orbi-interests-${state.user?.email}`,[]);
function toast(msg){const el=$("#toast");el.textContent=msg;el.classList.add("show");setTimeout(()=>el.classList.remove("show"),2300)}
function showView(view){state.view=view;["home","catalog","detail","progress","auth","onboarding"].forEach(v=>{const el=$(`#${v}View`);if(el)el.classList.toggle("hidden",v!==view)});const titles={home:"Início",catalog:"Explorar conteúdos",detail:"Conteúdo",progress:"Meu progresso",auth:"Acesse sua conta",onboarding:"Seus interesses"};$("#pageTitle").textContent=titles[view]||"Orbi";document.querySelectorAll(".nav-link").forEach(b=>b.classList.toggle("active",b.dataset.view===view));if(view==="home")renderHome();if(view==="catalog")renderCatalog();if(view==="progress")renderProgress();window.scrollTo(0,0)}
function formatDuration(minutes){const hours=Math.floor(minutes/60),rest=minutes%60;return hours?hours+" h"+(rest?" "+rest+" min":""):rest+" min"}
function courseCard(c){const p=progress()[c.id]||0;return `<article class="course-card"><div class="course-top"><div class="course-icon" style="background:${c.color}">${categoryIcon(c.category)}</div><span class="tag">${escapeHtml(c.category)}</span></div><h3>${escapeHtml(c.title)}</h3><p>${escapeHtml(c.description)}</p><div class="course-meta"><span>◷ ${formatDuration(c.duration)}</span><span>${p===100?"Concluído":p?`${p}% concluído`:c.level}</span></div><div class="progress-track"><div class="progress-fill" style="width:${p}%"></div></div><button class="card-action" data-course="${c.id}">${p===100?"Revisar conteúdo":p?"Continuar aprendendo":"Começar a aprender"} →</button></article>`}
function bindCourseButtons(){document.querySelectorAll("[data-course]").forEach(b=>b.addEventListener("click",()=>openCourse(b.dataset.course)))}
function renderHome(){if(!state.user)return;$("#greeting").innerHTML=`Olá, ${escapeHtml(state.user.name.split(" ")[0])}!<br>O que vamos descobrir hoje?`;const p=progress();const ongoing=catalogCourses.filter(c=>(p[c.id]||0)>0&&(p[c.id]||0)<100);const rec=catalogCourses.filter(c=>interests().length===0||interests().includes(c.category)).filter(c=>(p[c.id]||0)<100).slice(0,3);$("#continueList").innerHTML=ongoing.length?ongoing.slice(0,3).map(courseCard).join(""):`<div class="course-card"><h3>Sua jornada começa aqui</h3><p>Escolha um conteúdo que desperte sua curiosidade e dê o primeiro passo.</p><button class="card-action" data-go="catalog">Explorar conteúdos →</button></div>`;$("#recommendedList").innerHTML=rec.length?rec.map(courseCard).join(""):catalogCourses.slice(0,3).map(courseCard).join("");bindCourseButtons();bindGo()}
function normalizeSearch(value){return String(value).normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase()}
function renderCatalog(){const q=normalizeSearch($("#searchInput").value).trim().split(/\s+/).filter(Boolean);const list=catalogCourses.filter(c=>{const haystack=normalizeSearch([c.title,c.description,c.category,...(c.tags||[])].join(" "));return (state.category==="Todos"||c.category===state.category)&&q.every(term=>haystack.includes(term))});$("#categoryFilters").innerHTML=["Todos",...CATEGORIES.map(c=>c.name)].map(cat=>`<button class="filter ${state.category===cat?"active":""}" data-category="${cat}">${cat}</button>`).join("");document.querySelectorAll("[data-category]").forEach(b=>b.addEventListener("click",()=>{state.category=b.dataset.category;renderCatalog()}));$("#catalogList").innerHTML=list.length?list.map(courseCard).join(""):`<p class="muted">Nenhum conteúdo encontrado. Tente outra busca.</p>`;bindCourseButtons()}
function openCourse(id){state.selectedCourse=catalogCourses.find(c=>c.id===id);const c=state.selectedCourse;if(!c)return;const p=progress()[id]||0;$("#detailContent").innerHTML=`<div class="detail-panel"><div class="detail-hero" style="background:${c.color}">${categoryIcon(c.category)}</div><span class="eyebrow">${escapeHtml(c.category.toUpperCase())} · ${formatDuration(c.duration).toUpperCase()} ESTIMADOS</span><h2>${escapeHtml(c.title)}</h2><p class="description">${escapeHtml(c.description)}</p><div class="lesson-box"><h3>Vamos aprender</h3><p>${escapeHtml(c.lesson)}</p><p class="muted">Este texto é uma amostra do conteúdo. A duração indica o tempo estimado do curso completo na visão do produto.</p><b>Para guardar:</b><br>${escapeHtml(c.takeaway)}</div><div class="detail-actions"><button class="primary" id="completeBtn">${p===100?"Concluído ✓":"Marcar como concluído"}</button><button class="secondary" id="progressBtn">${p>0&&p<100?"Atualizar progresso":"Marcar como iniciado"}</button></div><p class="muted">O progresso é salvo no banco do Orbi e, nesta versão demonstrativa, é compartilhado entre as contas.</p></div>`;showView("detail");$("#completeBtn").addEventListener("click",()=>setProgress(id,100));$("#progressBtn").addEventListener("click",()=>setProgress(id,p===0?50:state.apiAvailable?50:Math.min(90,p+25)))}
async function setProgress(id,value){
  const course = catalogCourses.find(item => item.id === id);
  if (!course) return;
  if (state.apiAvailable && course.apiId) {
    try {
      const status = value === 100 ? 2 : 1;
      await apiRequest("/api/progress", {
        method: "PUT",
        body: JSON.stringify({ courseId: course.apiId, status })
      });
      state.progressData[id] = value;
    } catch (error) {
      toast(`Não foi possível salvar o progresso: ${error.message}`);
      return;
    }
  } else {
    const p = progress();
    p[id] = value;
    save(`orbi-progress-${state.user.email}`,p);
  }
  toast(value===100?"Conteúdo concluído. Muito bem!":"Progresso atualizado.");
  openCourse(id);
}
function renderProgress(){const p=progress(),values=catalogCourses.map(c=>p[c.id]||0).filter(v=>v>0),done=values.filter(v=>v===100).length,started=values.filter(v=>v<100).length;$("#stats").innerHTML=`<div class="stat"><strong>${started}</strong><span>Em andamento</span></div><div class="stat"><strong>${done}</strong><span>Concluídos</span></div><div class="stat"><strong>${values.length}</strong><span>Total iniciado</span></div>`;const items=catalogCourses.filter(c=>(p[c.id]||0)>0);$("#progressList").innerHTML=items.length?items.map(courseCard).join(""):`<div class="course-card"><h3>Você ainda não começou nenhum conteúdo</h3><p>Quando iniciar um curso, ele aparecerá aqui com seu progresso.</p><button class="card-action" data-go="catalog">Encontrar um conteúdo →</button></div>`;bindCourseButtons();bindGo()}
function renderInterests(){const chosen=interests();$("#interestOptions").innerHTML=CATEGORIES.map(c=>`<button class="interest-option ${chosen.includes(c.name)?"selected":""}" data-interest="${c.name}"><span class="interest-icon">${categoryIcon(c.name)}</span><b>${c.name}</b><p class="muted">${c.desc}</p></button>`).join("");document.querySelectorAll("[data-interest]").forEach(b=>b.addEventListener("click",()=>{const a=interests(),v=b.dataset.interest;save(`orbi-interests-${state.user.email}`,a.includes(v)?a.filter(x=>x!==v):[...a,v]);renderInterests()}))}
function bindGo(){document.querySelectorAll("[data-go]").forEach(b=>b.addEventListener("click",()=>showView(b.dataset.go)))}
function escapeHtml(s){return String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}
async function enter(user){state.user=user;await initializeApiData();$("#userName").textContent=user.name;$("#avatar").textContent=user.name[0].toUpperCase();$("#logoutBtn").classList.remove("hidden");const known=read(`orbi-interests-${user.email}`,null);if(!known){renderInterests();showView("onboarding")}else showView("home")}
$("#authForm").addEventListener("submit",e=>{e.preventDefault();const email=$("#emailInput").value.trim().toLowerCase(),password=$("#passwordInput").value,name=$("#nameInput").value.trim();const users=read("orbi-users",{});if(state.register){if(!name){toast("Informe seu nome para continuar.");return}if(users[email]){toast("Este e-mail já possui cadastro. Faça login.");return}users[email]={name,password};save("orbi-users",users);enter({name,email})}else{if(!users[email]||users[email].password!==password){toast("E-mail ou senha incorretos.");return}enter({name:users[email].name,email})}});
function setAuthMode(register){state.register=register;$("#nameInput").parentElement.classList.toggle("hidden",!register);$("#authTitle").textContent=register?"Boas-vindas ao Orbi":"Que bom ter você de volta";$("#authSubmit").textContent=register?"Começar minha jornada":"Entrar";$("#toggleAuth").textContent=register?"Já tenho uma conta. Entrar":"Ainda não tenho conta. Criar cadastro"};
$("#toggleAuth").addEventListener("click",()=>setAuthMode(!state.register));
$("#saveInterests").addEventListener("click",()=>{if(!interests().length){toast("Escolha pelo menos um tema.");return}showView("home");toast("Interesses salvos!")});
$("#logoutBtn").addEventListener("click",()=>{state.user=null;$("#userName").textContent="Visitante";$("#avatar").innerHTML="<svg width=\"19\" height=\"19\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><circle cx=\"12\" cy=\"8\" r=\"3.5\"/><path d=\"M5 20v-1.5a7 7 0 0 1 14 0V20\"/></svg>";$("#logoutBtn").classList.add("hidden");localStorage.removeItem("orbi-session");showView("auth");setAuthMode(false);$("#passwordInput").value=""});

$("#toggleCourseForm").addEventListener("click",()=>{
  if (!state.apiAvailable) {
    toast("Inicie a API e o banco para cadastrar conteúdos.");
    return;
  }
  $("#courseFormSection").classList.toggle("hidden");
});
$("#cancelCourseForm").addEventListener("click",()=>{
  $("#courseFormSection").classList.add("hidden");
  $("#newCourseForm").reset();
});
$("#newCourseForm").addEventListener("submit",async event=>{
  event.preventDefault();
  if (!state.apiAvailable) {
    toast("API indisponível. Não foi possível cadastrar.");
    return;
  }
  const title=$("#newCourseTitle").value.trim();
  const description=$("#newCourseDescription").value.trim();
  const category=$("#newCourseCategory").value;
  const durationMinutes=Number($("#newCourseDuration").value);
  if (catalogCourses.some(course=>course.title.toLocaleLowerCase()===title.toLocaleLowerCase())) {
    toast("Já existe um conteúdo com esse título.");
    return;
  }
  try {
    const created=await apiRequest("/api/courses",{
      method:"POST",
      body:JSON.stringify({title,description,category,durationMinutes,isPublished:true})
    });
    catalogCourses.push(enrichApiCourse(created));
    $("#newCourseForm").reset();
    $("#courseFormSection").classList.add("hidden");
    renderCatalog();
    toast("Conteúdo cadastrado com sucesso!");
  } catch(error) {
    toast(`Erro ao cadastrar conteúdo: ${error.message}`);
  }
});

document.querySelectorAll(".nav-link").forEach(b=>b.addEventListener("click",()=>showView(b.dataset.view)));
$("#searchInput").addEventListener("input",renderCatalog);
setAuthMode(true);
const session=read("orbi-session",null);
if(session){const users=read("orbi-users",{});if(users[session.email])enter({name:users[session.email].name,email:session.email});else showView("auth")}else showView("auth");
window.addEventListener("beforeunload",()=>{if(state.user)save("orbi-session",{email:state.user.email})});
