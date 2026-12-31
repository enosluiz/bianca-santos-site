import { j as jsxRuntimeExports, M as MotionConfig, A as AnimatePresence, r as reactExports, u as useScroll, a as useSpring, m as motion, P as Play, b as Pause, c as MicVocal, D as Disc3, C as CalendarCheck, G as GraduationCap, d as Presentation, e as useTransform, Y as Youtube, I as Instagram, L as LayoutGrid, f as GalleryHorizontal, g as ArrowLeft, h as ArrowRight, E as ExternalLink, S as Send, i as MessageCircle, k as useMotionValue, X, l as useInView, n as animate, o as createRoot } from "./vendor.js";
const CONTATO = {
  whatsapp: "5512982065946",
  // só números, com 55 e DDD
  whatsappVisivel: "+55 12 98206-5946",
  // como aparece na tela
  youtube: "https://www.youtube.com/@biancasantostrompete",
  instagram: "https://www.instagram.com/biancasantos.trompete"
};
const ABERTURA = {
  nome: ["Bianca", "Santos"],
  papeis: ["Trompetista", "Performer", "Educadora", "Palestrante"],
  frase: "Trompetista da Orquestra Sinfônica do Theatro Municipal do Rio, formada pela Academia da Osesp e solista na Sala São Paulo. Agora no seu palco, estúdio ou sala de aula."
};
const VELOCIDADE_LETREIRO = [95, 75];
const PARTNERS_AND_EVENTS = [
  { nome: "Theatro Municipal do Rio de Janeiro", faixa: 1 },
  { nome: "Osesp", faixa: 1 },
  { nome: "Quinteto Olympéa", faixa: 1 },
  { nome: "Despirocadas", faixa: 1 },
  { nome: "Jovem Sinfônica do Estado de São Paulo", faixa: 1 },
  { nome: "Sinfônica de São José dos Campos", faixa: 1 },
  { nome: "OCAM, ECA/USP", faixa: 1 },
  { nome: "Banda Sinfônica de Taubaté", faixa: 1 },
  { nome: "Sinfônica Jovem de Taubaté", faixa: 1 },
  { nome: "Sinfônica do Guri de São José dos Campos", faixa: 1 },
  { nome: "Sala São Paulo", faixa: 2 },
  { nome: "Festival de Inverno de Campos do Jordão", faixa: 2 },
  { nome: "Sesc São Paulo", faixa: 2 },
  { nome: "Sopra Metais Brazilian Brass Festival", faixa: 2 },
  { nome: "Conversa de Metais, Petrobras Sinfônica", faixa: 2 },
  { nome: "Jazz Trumpet Festival", faixa: 2 },
  { nome: "Festival de Música de Penedo", faixa: 2 },
  { nome: "OSUSP Fest", faixa: 2 },
  { nome: "Gramado in Concert", faixa: 2 },
  { nome: "Festival Música nas Montanhas", faixa: 2 },
  { nome: "FIMUCA", faixa: 2 },
  { nome: "O feminino em Pessoa, de Patrícia Lopes", faixa: 2 }
  // Para acrescentar: { nome: "Nome da banda, evento ou empresa", faixa: 1 },
];
const FOTO_SERVICOS = { src: "./fotos/trompete-e-piano.jpg", alt: "Bianca Santos toca trompete no palco, com um piano ao fundo" };
const SERVICOS = [
  {
    icone: MicVocal,
    titulo: "Apresentações & Shows",
    texto: "Eventos sociais e corporativos, festivais, casamentos e participação em bandas.",
    prova: "Já tocou do Theatro Municipal do Rio ao Sesc e ao Carnaval de São Luiz do Paraitinga.",
    botao: "Pedir uma data",
    mensagem: "Olá, Bianca! Vi seu site e quero saber sobre uma apresentação. O evento é: "
  },
  {
    icone: Disc3,
    titulo: "Parcerias & Gravações",
    texto: "Colaborações musicais, gravação em estúdio, arranjos de sopro e campanhas de marcas.",
    prova: "Gravou o disco DespirOquê? e obras de cinco compositoras brasileiras.",
    botao: "Propor uma parceria",
    mensagem: "Olá, Bianca! Vi seu site e tenho uma proposta de parceria ou gravação: "
  },
  {
    icone: CalendarCheck,
    titulo: "Contratação Direta",
    texto: "Solo, duo, trio ou banda completa, montados sob medida para o espaço e o público.",
    prova: "Experiência como solista, em duo com piano e em quinteto de metais.",
    botao: "Montar a formação",
    mensagem: "Olá, Bianca! Quero contratar você. Formação que imagino (solo, duo, trio ou banda): "
  },
  {
    icone: GraduationCap,
    titulo: "Aulas & Mentorias",
    texto: "Técnica de sopro, embocadura, improvisação, performance e carreira musical.",
    prova: "Professora convidada no Sopra Metais, Jazz Trumpet Festival e Festival de Penedo.",
    botao: "Falar sobre aulas",
    mensagem: "Olá, Bianca! Tenho interesse em aulas ou mentoria de trompete. Meu nível hoje é: "
  },
  {
    icone: Presentation,
    titulo: "Palestras & Workshops",
    texto: "Música, protagonismo, disciplina, alta performance e a arte como transformação.",
    prova: "Convidada da Petrobras Sinfônica para a roda Mulheres Trompetistas na Música de Concerto.",
    botao: "Levar para minha equipe",
    mensagem: "Olá, Bianca! Quero levar uma palestra ou workshop seu para: "
  }
];
const VIDEOS_DATA = [
  { tipo: "youtube", id: "1MW5sO1Hodw", destaque: true, duracao: "5:31", titulo: "Concerto para Trompete e Orquestra de Cordas", autor: "César Pimenta", nota: "Trechos da estreia da obra na Sala São Paulo, em 2021, com Bianca como solista.", corte: 0, capa: "./fotos/sala-sao-paulo.jpg", foco: "50% 26%" },
  { tipo: "youtube", id: "fD-VUlNKjv0", duracao: "5:05", titulo: "Begônia", autor: "Patrícia Lopes", nota: "Obra de 2021 nascida do contato entre a compositora e Bianca. Piano de Maria Luísa Lundberg.", corte: 1 },
  { tipo: "youtube", id: "b0DSRDmA0Sw", duracao: "2:51", titulo: "Coreográfica", autor: "Marcia Ogando", nota: "Obra de 2021.", corte: 2 },
  { tipo: "youtube", id: "ZxEBOKXCGMo", duracao: "3:22", titulo: "Fantasias com Barrozo Neto", autor: "Claudia Caldeira", nota: "Obra de 2018.", corte: 3, cena: ["estante", "0 62 400 225"] },
  { tipo: "youtube", id: "c0hM1xxInq4", duracao: "2:07", titulo: "Solitude", autor: "Lycia de Biase Bidart", nota: "Obra de 1977.", corte: 4, cena: ["montanha", "0 40 400 225"] },
  { tipo: "youtube", id: "aNr-9YbCRDI", duracao: "2:09", titulo: "Berceuse", autor: "Maria Luísa Priolli", nota: "Obra de 1978.", corte: 5 },
  { tipo: "youtube", id: "13v4mu9rgoA", duracao: "4:14", titulo: "Intrada", autor: "Arthur Honegger", nota: "Repertório de concerto para trompete.", corte: 6 },
  { tipo: "youtube", id: "mw3GTuhLTVs", duracao: "5:43", titulo: "Pezzo Pazzo", autor: "Astrid Spitznagel", nota: "Trompete e piano, ao vivo no palco.", corte: 3 },
  { tipo: "youtube", id: "EhKoHp797rM", duracao: "6:13", titulo: "Concerto em Mi bemol, 1º movimento", autor: "Joseph Haydn", nota: "Bianca como solista, com orquestra.", corte: 1, cena: ["municipal", "0 90 400 225"] },
  { tipo: "youtube", id: "w4g7XaOxM08", duracao: "9:04", titulo: "Entrevista a Leopoldo Artuzo", autor: "Parte 1 de 3", nota: "Conversa de 2023 sobre estudo e carreira.", corte: 2, cena: ["aula", "0 40 400 225"] },
  { tipo: "instagram", url: null, vertical: true, titulo: "Reels e bastidores", corte: 1, capa: "./fotos/de-pertinho.jpg", foco: "62% 50%" },
  { tipo: "youtube", id: "9RrIWgm5yOk", vertical: true, titulo: "Don Quixote, nº 17", autor: "L. Minkus", nota: "Trecho de balé em vídeo curto.", corte: 5 },
  { tipo: "youtube", id: "a_HORwmP998", vertical: true, titulo: "Chocolate, O Quebra-Nozes", autor: "Dança espanhola", nota: "Trecho de balé em vídeo curto.", corte: 3 },
  { tipo: "youtube", id: "TzKko9jiQV0", vertical: true, titulo: "Don Quixote, nº 19", autor: "L. Minkus", nota: "Trecho de balé em vídeo curto.", corte: 6 }
];
const PHOTOS_DATA = [
  { src: "./fotos/retrato.jpg", prop: 1.76, foco: "50% 4%", titulo: "Fora da partitura", ano: null, legenda: "Bianca e o trompete, às gargalhadas." },
  { src: "./fotos/sala-sao-paulo.jpg", prop: 1.08, foco: "50% 24%", titulo: "Sala São Paulo", ano: "2021", legenda: "No palco da estreia do Concerto para Trompete e Orquestra de Cordas, de César Pimenta." },
  { src: "./fotos/sala-cheia.jpg", prop: 0.67, titulo: "Sala cheia", ano: null, legenda: "Partitura na estante e plateia a poucos passos." },
  { src: "./fotos/trompete-e-piano.jpg", prop: 1, foco: "100% 42%", titulo: "Trompete e piano", ano: null, legenda: "No palco, com o piano ao fundo." },
  { src: "./fotos/de-pertinho.jpg", prop: 1, foco: "60% 8%", titulo: "De pertinho", ano: null, legenda: "Selfie com o parceiro de sempre." }
];
const TRAJETORIA = [
  { arte: "estojo", quando: "Começo", titulo: "Fanfarra em Taubaté", texto: "O primeiro contato com o trompete." },
  { arte: "montanha", quando: "2016 a 2019", titulo: "Campos do Jordão", texto: "Quatro edições seguidas do Festival de Inverno. Em 2017 e 2018, tocou com a Osesp." },
  { arte: "estante", quando: "2019", titulo: "Academia da Osesp", texto: "Formatura na Academia de Música, com mentoria de Gilberto Siqueira." },
  { arte: "quinteto", quando: "2019", titulo: "Quinteto Olympéa", texto: "Ajuda a fundar o primeiro quinteto de metais do Brasil formado só por mulheres." },
  { arte: "sala", quando: "2021", titulo: "Sala São Paulo", texto: "Solista na estreia do concerto para trompete de César Pimenta." },
  { arte: "fanfarra", quando: "2022", titulo: "Despirocadas", texto: "Grava DespirOquê?, disco de estreia da banda de marchinhas de São Luiz do Paraitinga." },
  { arte: "estudio", quando: "2023", titulo: "Mestrado na UNIRIO", texto: "Pesquisa sobre o trompete e o feminino no Brasil, com gravações próprias." },
  { arte: "camarim", quando: "2024", titulo: "Sesc São Paulo", texto: "Com o Quinteto Olympéa na programação de agosto." },
  { arte: "aula", quando: "2025", titulo: "Conversa de Metais", texto: "Convidada da Petrobras Sinfônica para a roda Mulheres Trompetistas na Música de Concerto." },
  { arte: "municipal", quando: "Hoje", titulo: "Theatro Municipal do Rio", texto: "Nos trompetes da Orquestra Sinfônica da casa." }
];
const SOBRE = {
  foto: "./fotos/retrato.jpg",
  // aparece dentro da campana; a parte de cima da imagem fica visível
  titulo: "Da fanfarra de Taubaté ao Theatro Municipal do Rio",
  paragrafos: [
    "Bianca conheceu o trompete em uma fanfarra de Taubaté, no interior de São Paulo. Formou-se na Escola Municipal de Artes Maestro Fêgo Camargo, fez extensão em trompete na USP e concluiu, em 2019, a Academia de Música da Osesp, com mentoria de Gilberto Siqueira.",
    "Integra a Orquestra Sinfônica do Theatro Municipal do Rio de Janeiro. Em 2021, estreou como solista, na Sala São Paulo, o concerto para trompete de César Pimenta. Foi uma das fundadoras do Quinteto Olympéa, primeiro quinteto de metais do Brasil formado só por mulheres, e levou o trompete ao Carnaval com a banda Despirocadas.",
    "É mestre em Música pela UNIRIO, com pesquisa sobre o trompete e o feminino no Brasil. Do estudo saíram gravações de compositoras brasileiras e uma peça nova: Begônia, de Patrícia Lopes."
  ]
};
const NUMEROS = [
  { valor: (/* @__PURE__ */ new Date()).getFullYear() - 2015, sufixo: "", rotulo: "anos de palco, desde a Banda Sinfônica de Taubaté" },
  { valor: 8, sufixo: "", rotulo: "orquestras e bandas sinfônicas em que tocou" },
  { valor: 5, sufixo: "", rotulo: "festivais e encontros como professora convidada" },
  { valor: 2, sufixo: "", rotulo: "concursos de trompete vencidos" },
  { valor: null, sufixo: "+", rotulo: "alunos impactados" }
  // preencha "valor" para mostrar
];
const IMPRENSA = [
  { veiculo: "Theatro Municipal do Rio", texto: "Programa com a formação da orquestra", url: "http://theatromunicipal.rj.gov.br/wp-content/uploads/2026/09/programa_POPPEA-1-1.pdf" },
  { veiculo: "CartaCapital", texto: "O disco de estreia da Despirocadas", url: "https://www.cartacapital.com.br/blogs/augusto-diniz/projetos-lancados-em-sao-luiz-do-paraitinga-reiteram-musicalidade-local1/" },
  { veiculo: "Arte de Toda Gente", texto: "Vencedora do Sinos Jovens Solistas", url: "https://artedetodagente.com.br/jovem-sopro-feminino/" },
  { veiculo: "Revista CONCERTO", texto: "Solista com a Sinfônica do Guri", url: "https://www.concerto.com.br/roteiros/2024-11-20" },
  { veiculo: "Festival de Penedo", texto: "Oficina de trompete em Alagoas", url: "https://www.femupe.com/noticia/abertas-as-inscri%C3%A7%C3%B5es-de-oficinas-e-workshops-2022" },
  { veiculo: "Petrobras Sinfônica", texto: "Roda Mulheres Trompetistas, 2025", url: "https://petrobrasinfonica.com.br/evento/conversa-de-metais/" },
  { veiculo: "Podcast Papo Metal", texto: "Conversa com o Quinteto Olympéa, 2021", url: "https://brassuka.com.br/2021/07/05/ep-10-quinteto-olympea/" },
  { veiculo: "Leopoldo Artuzo Trompete", texto: "Entrevista em três partes, 2023", url: "https://www.youtube.com/watch?v=w4g7XaOxM08" },
  { veiculo: "UNIRIO, SIMPOM", texto: "Artigo sobre compositoras brasileiras", url: "https://seer.unirio.br/simpom/article/view/12496" }
];
const MENU = [
  { id: "servicos", rotulo: "Serviços" },
  { id: "videos", rotulo: "Vídeos" },
  { id: "fotos", rotulo: "Álbum" },
  { id: "sobre", rotulo: "Sobre" },
  { id: "contato", rotulo: "Contato" }
];
const INTERESSES = ["Show", "Parceria", "Aula", "Palestra"];
const MOLA = { type: "spring", stiffness: 500, damping: 25 };
const linkZap = (texto) => `https://wa.me/${CONTATO.whatsapp}?text=${encodeURIComponent(texto)}`;
const linkVideo = (v) => v.tipo === "instagram" ? v.url || CONTATO.instagram : v.vertical ? `https://www.youtube.com/shorts/${v.id}` : `https://www.youtube.com/watch?v=${v.id}`;
const irPara = (id) => (e) => {
  var _a;
  e.preventDefault();
  (_a = document.getElementById(id)) == null ? void 0 : _a.scrollIntoView({ block: "start" });
};
const externo = { target: "_blank", rel: "noopener noreferrer" };
function useMedida() {
  const ref = reactExports.useRef(null);
  const [t, setT] = reactExports.useState({ w: 0, h: 0 });
  reactExports.useEffect(() => {
    const ro = new ResizeObserver(([e]) => setT({ w: e.contentRect.width, h: e.contentRect.height }));
    ro.observe(ref.current);
    return () => ro.disconnect();
  }, []);
  return [ref, t];
}
const mistura = (a, b, t) => {
  const n = (h, i) => parseInt(h.slice(i, i + 2), 16);
  return "#" + [1, 3, 5].map((i) => Math.round(n(a, i) + (n(b, i) - n(a, i)) * t).toString(16).padStart(2, "0")).join("");
};
const RAMPA = [[-1, "#5a3b08"], [-0.8, "#b0821a"], [-0.56, "#f3cf65"], [-0.42, "#fff6d2"], [-0.28, "#f3cf65"], [0, "#cfa32f"], [0.26, "#8a620f"], [0.5, "#553707"], [0.74, "#8f5a22"], [0.9, "#c98544"], [1, "#3b2706"]];
const corEm = (f) => {
  const i = Math.max(1, RAMPA.findIndex(([p]) => p >= f));
  const [[p0, c0], [p1, c1]] = [RAMPA[i - 1], RAMPA[i]];
  return mistura(c0, c1, (f - p0) / (p1 - p0));
};
const EIXO = 184;
const meia = (x) => {
  const t = (x - 740) / 364;
  return 13 + 16 * t + 24 * t ** 3 + 109 * t ** 9;
};
const XS = Array.from({ length: 46 }, (_, i) => 740 + 364 * i / 45);
const linha = (f) => XS.map((x) => `${x.toFixed(1)} ${(EIXO + f * meia(x)).toFixed(1)}`);
const N_FAIXAS = 30;
const CAMPANA = Array.from({ length: N_FAIXAS }, (_, i) => {
  const a = -1 + 2 * i / N_FAIXAS, b = -1 + 2 * (i + 1) / N_FAIXAS;
  return { d: `M${linha(a).join("L")}L${linha(b).reverse().join("L")}Z`, cor: corEm((a + b) / 2) };
});
const SILHUETA = `M${linha(-1).join("L")}L${linha(1).reverse().join("L")}Z`;
const Tubo = ({ d, w = 24 }) => /* @__PURE__ */ jsxRuntimeExports.jsxs("g", { fill: "none", children: [
  /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d, stroke: "#2e1e04", strokeWidth: w + 2 }),
  /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d, stroke: "#8a620f", strokeWidth: w }),
  /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d, stroke: "#d4af37", strokeWidth: w * 0.66, transform: `translate(0 ${-w * 0.08})` }),
  /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d, stroke: "#f3cf65", strokeWidth: w * 0.34, transform: `translate(0 ${-w * 0.16})` }),
  /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d, stroke: "#fff6d6", strokeWidth: w * 0.11, transform: `translate(0 ${-w * 0.24})` })
] });
const Virola = ({ x, y, w = 14, h = 32 }) => /* @__PURE__ */ jsxRuntimeExports.jsx("rect", { x, y: y - h / 2, width: w, height: h, rx: "2.5", fill: "url(#tuboV)", stroke: "#2e1e04" });
function Trompete({ aoTocar }) {
  const pistoes = [500, 562, 624];
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("g", { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(Tubo, { d: "M500 330H330A73 73 0 0 1 330 184H760", w: 26 }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Tubo, { d: "M490 252H412A17 17 0 0 0 412 286H490", w: 14 }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Tubo, { d: "M636 252H776A17 17 0 0 1 776 286H636", w: 14 }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("circle", { cx: "748", cy: "309", r: "14", fill: "none", stroke: "#d4af37", strokeWidth: "5" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("rect", { x: "397", y: "196", width: "7", height: "122", fill: "url(#cilindro)" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Virola, { x: 318, y: 184, h: 34 }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Virola, { x: 318, y: 330, h: 34 }),
    CAMPANA.map((f, i) => /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: f.d, fill: f.cor, stroke: f.cor, strokeWidth: ".7" }, i)),
    /* @__PURE__ */ jsxRuntimeExports.jsx("ellipse", { cx: "1104", cy: EIXO, rx: "27", ry: "163", fill: "url(#bocaSino)", stroke: "url(#aro)", strokeWidth: "7" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M1096 32C1082 70 1077 130 1077 184", fill: "none", stroke: "#fff6d6", strokeWidth: "2.5", opacity: ".85" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Tubo, { d: "M790 214H800A58 58 0 0 1 800 330H640", w: 21 }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Virola, { x: 712, y: 330, w: 78, h: 28 }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("rect", { x: "846", y: "288", width: "16", height: "7", rx: "3", fill: "#d4af37" }),
    pistoes.map((x, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs("g", { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        motion.g,
        {
          whileTap: aoTocar ? { y: 34 } : void 0,
          transition: MOLA,
          onTapStart: aoTocar ? () => aoTocar(i) : void 0,
          style: { cursor: aoTocar ? "pointer" : "inherit" },
          children: [
            aoTocar && /* @__PURE__ */ jsxRuntimeExports.jsx("rect", { x: x - 31, y: "70", width: "62", height: "100", fill: "transparent" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("rect", { x: x - 5, y: "108", width: "10", height: "90", fill: "url(#cilindro)" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("rect", { x: x - 21, y: "97", width: "42", height: "13", rx: "6.5", fill: "url(#tuboV)", stroke: "#2e1e04" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("ellipse", { cx: x, cy: "97.5", rx: "16", ry: "4.4", fill: "#f5f2eb", stroke: "#aa7c11" })
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx("rect", { x: x - 27, y: "166", width: "54", height: "192", rx: "3", fill: "url(#cilindro)", stroke: "#2e1e04" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("rect", { x: x - 30, y: "154", width: "60", height: "18", rx: "5", fill: "url(#cilindro)", stroke: "#2e1e04" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("rect", { x: x - 30, y: "354", width: "60", height: "18", rx: "5", fill: "url(#cilindro)", stroke: "#2e1e04" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("rect", { x: x - 9, y: "372", width: "18", height: "8", rx: "3", fill: "url(#cilindro)" })
    ] }, x)),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Tubo, { d: "M186 214H796", w: 20 }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Virola, { x: 722, y: 214, w: 70, h: 27 }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Virola, { x: 186, y: 214, w: 44, h: 27 }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M676 203C676 178 712 176 712 198", fill: "none", stroke: "#d4af37", strokeWidth: "7", strokeLinecap: "round" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M196 206L104 202C90 199 82 184 68 182H50V246H68C82 244 90 229 104 226L196 222Z", fill: "url(#prata)", stroke: "#2a2a2e" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("rect", { x: "43", y: "178", width: "12", height: "72", rx: "6", fill: "url(#prata)", stroke: "#2a2a2e" })
  ] });
}
const Definicoes = () => /* @__PURE__ */ jsxRuntimeExports.jsx("svg", { width: "0", height: "0", style: { position: "absolute" }, "aria-hidden": "true", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("defs", { children: [
  /* @__PURE__ */ jsxRuntimeExports.jsxs("linearGradient", { id: "cilindro", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("stop", { offset: "0", stopColor: "#5a3b08" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("stop", { offset: ".2", stopColor: "#d4af37" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("stop", { offset: ".34", stopColor: "#fff3c4" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("stop", { offset: ".5", stopColor: "#f3cf65" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("stop", { offset: ".74", stopColor: "#b0821a" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("stop", { offset: "1", stopColor: "#4a3006" })
  ] }),
  /* @__PURE__ */ jsxRuntimeExports.jsxs("linearGradient", { id: "tuboV", x2: "0", y2: "1", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("stop", { offset: "0", stopColor: "#aa7c11" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("stop", { offset: ".28", stopColor: "#fff3c4" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("stop", { offset: ".5", stopColor: "#d4af37" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("stop", { offset: "1", stopColor: "#553707" })
  ] }),
  /* @__PURE__ */ jsxRuntimeExports.jsxs("linearGradient", { id: "aro", x2: "0", y2: "1", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("stop", { offset: "0", stopColor: "#fff3c4" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("stop", { offset: ".4", stopColor: "#f3cf65" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("stop", { offset: ".7", stopColor: "#8a620f" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("stop", { offset: "1", stopColor: "#c98544" })
  ] }),
  /* @__PURE__ */ jsxRuntimeExports.jsxs("linearGradient", { id: "prata", x2: "0", y2: "1", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("stop", { offset: "0", stopColor: "#8d8f96" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("stop", { offset: ".3", stopColor: "#fff" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("stop", { offset: ".55", stopColor: "#c3c5cc" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("stop", { offset: "1", stopColor: "#4c4e55" })
  ] }),
  /* @__PURE__ */ jsxRuntimeExports.jsxs("linearGradient", { id: "feixe", x2: "0", y2: "1", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("stop", { offset: "0", stopColor: "#ffe9a8", stopOpacity: ".6" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("stop", { offset: ".55", stopColor: "#f3cf65", stopOpacity: ".14" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("stop", { offset: "1", stopColor: "#f3cf65", stopOpacity: "0" })
  ] }),
  /* @__PURE__ */ jsxRuntimeExports.jsxs("linearGradient", { id: "madeira", x2: "0", y2: "1", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("stop", { offset: "0", stopColor: "#6e3d1c" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("stop", { offset: "1", stopColor: "#2b1509" })
  ] }),
  /* @__PURE__ */ jsxRuntimeExports.jsxs("linearGradient", { id: "noite", x2: "0", y2: "1", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("stop", { offset: "0", stopColor: "#0d0b0c" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("stop", { offset: "1", stopColor: "#5a2e14" })
  ] }),
  /* @__PURE__ */ jsxRuntimeExports.jsxs("radialGradient", { id: "bocaSino", cx: ".62", cy: ".42", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("stop", { offset: "0", stopColor: "#120a02" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("stop", { offset: ".55", stopColor: "#3d2807" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("stop", { offset: "1", stopColor: "#b0821a" })
  ] }),
  /* @__PURE__ */ jsxRuntimeExports.jsxs("radialGradient", { id: "sinoFrente", cx: ".42", cy: ".36", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("stop", { offset: "0", stopColor: "#120a02" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("stop", { offset: ".22", stopColor: "#1f1404" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("stop", { offset: ".45", stopColor: "#8a620f" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("stop", { offset: ".66", stopColor: "#f3cf65" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("stop", { offset: ".78", stopColor: "#fff3c4" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("stop", { offset: ".88", stopColor: "#d4af37" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("stop", { offset: "1", stopColor: "#7d5710" })
  ] }),
  /* @__PURE__ */ jsxRuntimeExports.jsxs("radialGradient", { id: "luz", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("stop", { offset: "0", stopColor: "#f3cf65", stopOpacity: ".5" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("stop", { offset: "1", stopColor: "#f3cf65", stopOpacity: "0" })
  ] }),
  /* @__PURE__ */ jsxRuntimeExports.jsx("clipPath", { id: "recorteSino", children: /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: SILHUETA }) }),
  /* @__PURE__ */ jsxRuntimeExports.jsx("symbol", { id: "trompete", viewBox: "0 0 1180 400", overflow: "visible", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Trompete, {}) })
] }) });
const Feixe = ({ x, ang = 0, abre = 120, alt = 460, o = 1 }) => /* @__PURE__ */ jsxRuntimeExports.jsx("g", { opacity: o, transform: `rotate(${ang} ${x} -20)`, children: [1, 0.86, 0.72, 0.58, 0.44].map((k) => /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: `M${x - 8 * k} -20H${x + 8 * k}L${x + abre * k} ${alt}H${x - abre * k}Z`, fill: "url(#feixe)", opacity: ".34" }, k)) });
const Sino = ({ x, y, r }) => /* @__PURE__ */ jsxRuntimeExports.jsxs("g", { children: [
  /* @__PURE__ */ jsxRuntimeExports.jsx("ellipse", { cx: x + r * 0.08, cy: y + r * 0.12, rx: r, ry: r, fill: "#000", opacity: ".4" }),
  /* @__PURE__ */ jsxRuntimeExports.jsx("circle", { cx: x, cy: y, r, fill: "url(#sinoFrente)", stroke: "#fff3c4", strokeWidth: r * 0.03 })
] });
const Notas = ({ pts, cor = "#1a1206", e = 1 }) => pts.map(([x, y], i) => /* @__PURE__ */ jsxRuntimeExports.jsxs("g", { fill: cor, transform: `translate(${x} ${y}) scale(${e})`, children: [
  /* @__PURE__ */ jsxRuntimeExports.jsx("ellipse", { rx: "6", ry: "4.4", transform: "rotate(-20)" }),
  /* @__PURE__ */ jsxRuntimeExports.jsx("rect", { x: "4.6", y: "-26", width: "1.8", height: "25" })
] }, i));
const CENAS = {
  municipal: /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("rect", { width: "400", height: "400", fill: "#1a0d07" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("rect", { x: "70", y: "70", width: "260", height: "220", fill: "#0d0806" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("ellipse", { cx: "200", cy: "270", rx: "130", ry: "150", fill: "url(#luz)" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Feixe, { x: 150, ang: -8, abre: 80, alt: 330 }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Feixe, { x: 250, ang: 8, abre: 80, alt: 330 }),
    [0, 1, 2, 3].map((i) => /* @__PURE__ */ jsxRuntimeExports.jsxs("g", { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: `M${64 + i * 16} 60Q${70 + i * 14} 190 ${58 + i * 9} 296H${76 + i * 9}Q${92 + i * 14} 180 ${80 + i * 16} 60Z`, fill: i % 2 ? "#7a3a1a" : "#5a2611" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: `M${336 - i * 16} 60Q${330 - i * 14} 190 ${342 - i * 9} 296H${324 - i * 9}Q${308 - i * 14} 180 ${320 - i * 16} 60Z`, fill: i % 2 ? "#7a3a1a" : "#5a2611" })
    ] }, i)),
    [0, 1, 2, 3, 4].map((i) => /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: `M${62 + i * 55} 56H${120 + i * 55}Q${118 + i * 55} 108 ${91 + i * 55} 112Q${64 + i * 55} 108 ${62 + i * 55} 56Z`, fill: "#8f4720", stroke: "#d4af37", strokeWidth: "2" }, i)),
    /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M30 400V96Q30 14 200 14Q370 14 370 96V400H338V104Q338 48 200 48Q62 48 62 104V400Z", fill: "url(#cilindro)", stroke: "#2e1e04" }),
    [0, 1, 2, 3, 4, 5, 6].map((i) => {
      const a = Math.PI * (1 + i / 6);
      return /* @__PURE__ */ jsxRuntimeExports.jsx("circle", { cx: 200 + 152 * Math.cos(a), cy: 92 + 62 * Math.sin(a), r: "6", fill: "#fff3c4", stroke: "#8a620f" }, i);
    }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("circle", { cx: "200", cy: "30", r: "17", fill: "url(#sinoFrente)", stroke: "#fff3c4" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M62 290H338V400H62Z", fill: "#6e3d1c" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M62 290H338V297H62Z", fill: "#f3cf65" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("ellipse", { cx: "200", cy: "318", rx: "104", ry: "13", fill: "#ffe9a8", opacity: ".5" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("use", { href: "#trompete", x: "104", y: "254", width: "196", height: "66" }),
    Array.from({ length: 9 }, (_, i) => /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: `M${46 + i * 34} 400V378Q${46 + i * 34} 360 ${63 + i * 34} 360T${80 + i * 34} 378V400Z`, fill: "#0d0806" }, i))
  ] }),
  aula: /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("rect", { width: "400", height: "400", fill: "#2b1a10" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("circle", { cx: "200", cy: "120", r: "240", fill: "url(#luz)" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("rect", { x: "34", y: "50", width: "332", height: "196", rx: "6", fill: "url(#madeira)", stroke: "#d4af37", strokeWidth: "3" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("rect", { x: "48", y: "64", width: "304", height: "168", fill: "#17201d" }),
    [104, 118, 132, 146, 160].map((y) => /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: `M66 ${y}H334`, stroke: "#f5f2eb", strokeWidth: "1.6", opacity: ".8" }, y)),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Notas, { pts: [[112, 146], [152, 132], [192, 139], [232, 118], [272, 125], [310, 111]], cor: "#f5f2eb", e: 1.35 }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M72 194H176M72 208H142", stroke: "#f3cf65", strokeWidth: "3", strokeLinecap: "round" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M200 200Q230 180 260 200T320 200", fill: "none", stroke: "#c98544", strokeWidth: "3", strokeLinecap: "round" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("rect", { y: "306", width: "400", height: "94", fill: "url(#madeira)" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("rect", { y: "303", width: "400", height: "6", fill: "#c98544" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("use", { href: "#trompete", x: "96", y: "240", width: "208", height: "71" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M22 300L62 292L64 302L24 310ZM330 302H384V310H330Z", fill: "#f5f2eb" })
  ] }),
  sala: /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("rect", { width: "400", height: "400", fill: "#23120a" }),
    [20, 116, 212, 308].map((x) => /* @__PURE__ */ jsxRuntimeExports.jsxs("g", { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("rect", { x, y: "40", width: "72", height: "190", rx: "36", fill: "#0f0805" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("rect", { x: x + 76, y: "0", width: "20", height: "240", fill: "url(#cilindro)", opacity: ".55" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("rect", { x: x + 71, y: "22", width: "30", height: "10", fill: "#d4af37", opacity: ".7" })
    ] }, x)),
    /* @__PURE__ */ jsxRuntimeExports.jsx("rect", { y: "196", width: "400", height: "46", fill: "url(#madeira)" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("rect", { y: "194", width: "400", height: "4", fill: "#f3cf65", opacity: ".8" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M0 292H400V400H0Z", fill: "#7a4520" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M0 292H400L400 304H0Z", fill: "#c98544" }),
    [40, 92, 144, 256, 308, 360].map((x) => /* @__PURE__ */ jsxRuntimeExports.jsxs("g", { fill: "#0a0a0c", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("rect", { x: x - 1.5, y: "262", width: "3", height: "60" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: `M${x - 17} 246H${x + 17}L${x + 13} 268H${x - 13}Z` })
    ] }, x)),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Feixe, { x: 200, abre: 92, alt: 400 }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("ellipse", { cx: "200", cy: "350", rx: "92", ry: "18", fill: "#ffe9a8", opacity: ".5" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("use", { href: "#trompete", x: "112", y: "296", width: "180", height: "61" })
  ] }),
  quinteto: /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("rect", { width: "400", height: "400", fill: "url(#noite)" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Feixe, { x: 90, ang: -14, o: 0.8 }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Feixe, { x: 310, ang: 14, o: 0.8 }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Sino, { x: 200, y: 128, r: 82 }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Sino, { x: 78, y: 196, r: 50 }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Sino, { x: 322, y: 196, r: 50 }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Sino, { x: 136, y: 290, r: 66 }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Sino, { x: 272, y: 296, r: 76 })
  ] }),
  estante: /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("rect", { width: "400", height: "400", fill: "#141012" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Feixe, { x: 200, abre: 170 }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("ellipse", { cx: "200", cy: "372", rx: "130", ry: "16", fill: "#f3cf65", opacity: ".28" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M196 250H204V368H196Z", fill: "url(#cilindro)" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M200 356L150 380M200 356L250 380", stroke: "#d4af37", strokeWidth: "5", strokeLinecap: "round" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M72 96H328L340 262H60Z", fill: "#1d1a1e", stroke: "#d4af37", strokeWidth: "2" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M92 80L198 88V246L84 238Z", fill: "#f5f2eb" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M308 80L202 88V246L316 238Z", fill: "#e6dcc4" }),
    [112, 156, 200].map((y) => [0, 6, 12, 18, 24].map((k) => /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: `M102 ${y + k}H190M210 ${y + k}H300`, stroke: "#6b4a0c", strokeWidth: ".9" }, `${y}${k}`))),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Notas, { pts: [[116, 130], [140, 124], [166, 132], [224, 126], [252, 132], [280, 122], [120, 172], [150, 166], [178, 176], [230, 174], [262, 166], [118, 214], [148, 220], [226, 212], [256, 218], [284, 210]], e: 0.85 }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("rect", { x: "56", y: "256", width: "288", height: "12", rx: "4", fill: "url(#tuboV)" })
  ] }),
  montanha: /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("rect", { width: "400", height: "400", fill: "url(#noite)" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("circle", { cx: "292", cy: "88", r: "34", fill: "#f5e6b8" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M0 226L76 150L138 206L220 118L300 200L356 160L400 196V400H0Z", fill: "#4a2812" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M0 282L90 214L176 268L268 206L400 280V400H0Z", fill: "#2b170b" }),
    [[52, 300, 1], [100, 316, 0.8], [330, 306, 1.1], [376, 318, 0.8]].map(([x, y, s], i) => /* @__PURE__ */ jsxRuntimeExports.jsxs("g", { transform: `translate(${x} ${y}) scale(${s})`, fill: "#0d0806", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("rect", { x: "-3", y: "-100", width: "6", height: "110" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M-40 -104Q0 -78 40 -104Q24 -88 0 -86Q-24 -88 -40 -104ZM-32 -82Q0 -60 32 -82Q18 -68 0 -66Q-18 -68 -32 -82ZM-20 -122Q0 -104 20 -122Q10 -110 0 -108Q-10 -110 -20 -122Z" })
    ] }, i)),
    /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M0 326Q200 296 400 326V400H0Z", fill: "#120b07" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M140 352Q200 270 260 352Z", fill: "#d4af37" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M154 352Q200 288 246 352Z", fill: "#fff0b8" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("rect", { x: "128", y: "350", width: "144", height: "8", fill: "#aa7c11" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("use", { href: "#trompete", x: "166", y: "324", width: "70", height: "24" })
  ] }),
  fanfarra: /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("rect", { width: "400", height: "400", fill: "#2b1509" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("circle", { cx: "200", cy: "230", r: "230", fill: "url(#luz)" }),
    [40, 104].map((y, k) => /* @__PURE__ */ jsxRuntimeExports.jsxs("g", { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: `M-10 ${y}Q200 ${y + 60} 410 ${y}`, fill: "none", stroke: "#f5f2eb", strokeWidth: "1.5", opacity: ".6" }),
      Array.from({ length: 11 }, (_, i) => {
        const x = 10 + i * 38, yy = y + 30 * (1 - ((x - 200) / 210) ** 2);
        return /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: `M${x - 12} ${yy}H${x + 12}L${x} ${yy + 26}Z`, fill: ["#d4af37", "#b87333", "#f5f2eb"][(i + k) % 3] }, i);
      })
    ] }, y)),
    /* @__PURE__ */ jsxRuntimeExports.jsx("circle", { cx: "200", cy: "276", r: "98", fill: "#1a0d06" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("circle", { cx: "200", cy: "270", r: "96", fill: "#b87333" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("circle", { cx: "200", cy: "270", r: "82", fill: "#f5f2eb" }),
    Array.from({ length: 8 }, (_, i) => /* @__PURE__ */ jsxRuntimeExports.jsx("rect", { x: "195", y: "168", width: "10", height: "22", rx: "3", fill: "url(#cilindro)", transform: `rotate(${i * 45} 200 270)` }, i)),
    /* @__PURE__ */ jsxRuntimeExports.jsx("use", { href: "#trompete", x: "128", y: "246", width: "146", height: "50" })
  ] }),
  estudio: /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("rect", { width: "400", height: "400", fill: "#121014" }),
    Array.from({ length: 34 }, (_, i) => {
      const h = 14 + 120 * Math.abs(Math.sin(i * 0.72) * Math.cos(i * 0.23));
      return /* @__PURE__ */ jsxRuntimeExports.jsx("rect", { x: 6 + i * 11.6, y: 200 - h / 2, width: "5", height: h, rx: "2.5", fill: "#aa7c11", opacity: ".55" }, i);
    }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Feixe, { x: 200, abre: 130, o: 0.8 }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("rect", { x: "194", y: "286", width: "12", height: "130", fill: "url(#cilindro)" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("ellipse", { cx: "200", cy: "186", rx: "92", ry: "112", fill: "none", stroke: "#d4af37", strokeWidth: "6" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M118 134L160 160M282 134L240 160M118 238L160 214M282 238L240 214", stroke: "#f3cf65", strokeWidth: "2.5" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("rect", { x: "152", y: "92", width: "96", height: "190", rx: "40", fill: "url(#cilindro)", stroke: "#2e1e04", strokeWidth: "2" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M160 132A40 40 0 0 1 240 132V190H160Z", fill: "#1b1611" }),
    Array.from({ length: 8 }, (_, i) => /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: `M162 ${110 + i * 11}H238M${168 + i * 9.4} 96V190`, stroke: "#c9a24a", strokeWidth: "1", opacity: ".7" }, i)),
    /* @__PURE__ */ jsxRuntimeExports.jsx("rect", { x: "152", y: "188", width: "96", height: "9", fill: "#f3cf65" })
  ] }),
  estojo: /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("rect", { width: "400", height: "400", fill: "#171316" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("circle", { cx: "200", cy: "170", r: "210", fill: "url(#luz)" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M40 60H360V186H40Z", fill: "#1f1a1d", stroke: "#aa7c11", strokeWidth: "3" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M56 76H344V178H56Z", fill: "#5a2e14" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M22 190H378V338Q378 350 366 350H34Q22 350 22 338Z", fill: "#26201f", stroke: "#d4af37", strokeWidth: "3" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M40 204H360V328H40Z", fill: "#7a4520" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("use", { href: "#trompete", x: "46", y: "214", width: "306", height: "104" }),
    [80, 296].map((x) => /* @__PURE__ */ jsxRuntimeExports.jsx("rect", { x, y: "180", width: "26", height: "22", rx: "3", fill: "url(#tuboV)" }, x))
  ] }),
  camarim: /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("rect", { width: "400", height: "400", fill: "#2b1509" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("rect", { x: "58", y: "34", width: "284", height: "262", rx: "10", fill: "#120b07", stroke: "#aa7c11", strokeWidth: "4" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("rect", { x: "88", y: "64", width: "224", height: "202", rx: "4", fill: "#3a3436" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M88 64H200L130 266H88Z", fill: "#fff", opacity: ".08" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("circle", { cx: "200", cy: "160", r: "110", fill: "url(#luz)" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("use", { href: "#trompete", x: "110", y: "130", width: "184", height: "62" }),
    Array.from({ length: 7 }, (_, i) => [[73, 50 + i * 38.5], [327, 50 + i * 38.5]]).flat().concat(Array.from({ length: 5 }, (_, i) => [115.5 + i * 42.3, 50])).map(([x, y], i) => /* @__PURE__ */ jsxRuntimeExports.jsxs("g", { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("circle", { cx: x, cy: y, r: "17", fill: "#f3cf65", opacity: ".22" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("circle", { cx: x, cy: y, r: "9", fill: "#fff0b8" })
    ] }, i)),
    /* @__PURE__ */ jsxRuntimeExports.jsx("rect", { y: "312", width: "400", height: "88", fill: "url(#madeira)" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("rect", { y: "310", width: "400", height: "6", fill: "#c98544" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("use", { href: "#trompete", x: "60", y: "318", width: "170", height: "58" })
  ] })
};
const Foto = ({ foto, inteira }) => /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: foto.src, alt: `${foto.titulo}. ${foto.legenda}`, loading: "lazy", draggable: "false", className: `block h-full w-full ${inteira ? "object-contain" : "object-cover"}`, style: { objectPosition: inteira ? void 0 : foto.foco } });
const Cena = ({ arte, titulo }) => /* @__PURE__ */ jsxRuntimeExports.jsx("svg", { viewBox: "0 0 400 400", preserveAspectRatio: "xMidYMid slice", role: "img", "aria-label": `Ilustração: ${titulo}`, className: "block h-full w-full", children: CENAS[arte] });
function emColunas(fotos, n) {
  const cols = Array.from({ length: n }, () => ({ alt: 0, itens: [] }));
  fotos.forEach((f, k) => {
    const c = cols.reduce((a, b) => b.alt < a.alt ? b : a);
    c.itens.push([f, k]);
    c.alt += f.prop + 0.3;
  });
  return cols.map((c) => c.itens);
}
function Pauta({ className = "" }) {
  const ref = reactExports.useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const suave = useSpring(scrollYProgress, { stiffness: 60, damping: 20 });
  const x = useTransform(suave, [0, 1], ["0%", "-25%"]);
  const onda = (dy, amp) => {
    let d = `M0 ${70 + dy}`;
    for (let i = 0; i < 8; i++) d += ` q75 ${i % 2 ? amp : -amp} 150 0`;
    return d;
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsx(motion.div, { ref, "aria-hidden": "true", className: `pointer-events-auto relative h-[120px] overflow-hidden ${className}`, initial: "calmo", whileHover: "forte", animate: "calmo", children: /* @__PURE__ */ jsxRuntimeExports.jsx(motion.div, { style: { x }, className: "absolute inset-y-0 left-0 w-[200%]", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(motion.svg, { viewBox: "0 0 1200 140", preserveAspectRatio: "none", className: "h-full w-full", variants: { calmo: { scaleY: 0.75 }, forte: { scaleY: 1.15 } }, transition: { type: "spring", stiffness: 90, damping: 9 }, children: [
    [-24, -12, 0, 12, 24].map((dy) => /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: onda(dy, 38), fill: "none", stroke: "#d4af37", strokeOpacity: ".5", strokeWidth: "1", vectorEffect: "non-scaling-stroke" }, dy)),
    /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: onda(0, 62), fill: "none", stroke: "#b87333", strokeOpacity: ".55", strokeWidth: "1.5", vectorEffect: "non-scaling-stroke" })
  ] }) }) });
}
function Folego() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 28, restDelta: 1e-3 });
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "fixed inset-x-0 top-0 z-50 h-[5px] bg-onix", "aria-hidden": "true", children: /* @__PURE__ */ jsxRuntimeExports.jsx(motion.div, { style: { scaleX }, className: "h-full origin-left bg-gradient-to-r from-ouro-escuro via-ouro to-[#fff0b8]" }) });
}
const CURSO = { solto: { y: 0 }, meio: { y: 6 }, fundo: { y: 13 } };
function Pistao({ item, ativo }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    motion.a,
    {
      href: `#${item.id}`,
      onClick: irPara(item.id),
      "aria-current": ativo ? "true" : void 0,
      initial: false,
      animate: ativo ? "fundo" : "solto",
      whileHover: ativo ? "fundo" : "meio",
      whileTap: "fundo",
      className: "relative block min-w-0 flex-1 pt-[22px] md:flex-none",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(motion.span, { variants: CURSO, transition: MOLA, className: "absolute left-1/2 top-0 -ml-[17px] block h-[34px] w-[34px]", "aria-hidden": "true", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "absolute left-[14px] top-1 h-[30px] w-[6px] cilindro" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "latao absolute left-0 top-0 h-[9px] w-full rounded-full" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "absolute left-[4px] top-0 h-[5px] w-[26px] rounded-full bg-marfim" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: `cilindro relative flex h-[38px] items-center justify-center rounded-md px-1 text-[13px] font-bold text-onix md:px-4 md:text-[15px] ${ativo ? "ring-2 ring-marfim/80" : ""}`, style: { boxShadow: "inset 0 5px 0 -1px rgba(74,48,6,.45), inset 0 -5px 0 -1px rgba(74,48,6,.45)" }, children: item.rotulo })
      ]
    }
  );
}
function useSecaoAtiva() {
  const [ativo, setAtivo] = reactExports.useState(null);
  reactExports.useEffect(() => {
    const io = new IntersectionObserver((es) => es.forEach((e) => {
      if (e.isIntersecting) setAtivo(e.target.id);
    }), { rootMargin: "-45% 0px -50% 0px" });
    ["inicio", ...MENU.map((m) => m.id)].forEach((id) => io.observe(document.getElementById(id)));
    return () => io.disconnect();
  }, []);
  return ativo;
}
function Menu({ ativo }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("header", { children: /* @__PURE__ */ jsxRuntimeExports.jsx("nav", { "aria-label": "Seções", className: "fixed inset-x-0 bottom-0 z-40 border-t border-ouro/25 bg-onix/95 px-2 pb-2 pt-1.5 md:bottom-auto md:top-0 md:border-0 md:bg-transparent md:bg-gradient-to-b md:from-onix md:from-35% md:to-transparent md:px-0 md:pb-6 md:pt-3", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mx-auto flex max-w-[1240px] items-end gap-1.5 md:gap-3 md:px-8", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("a", { href: "#inicio", onClick: irPara("inicio"), className: "mr-auto hidden py-1 font-titulo text-2xl md:block", children: "Bianca Santos" }),
    MENU.map((m) => /* @__PURE__ */ jsxRuntimeExports.jsx(Pistao, { item: m, ativo: ativo === m.id }, m.id))
  ] }) }) });
}
const Equalizador = () => /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex h-12 items-end gap-[4px]", "aria-hidden": "true", children: Array.from({ length: 16 }, (_, i) => /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "h-full w-[4px] origin-bottom rounded-full bg-gradient-to-t from-ouro-escuro to-ouro-claro", style: { transform: "scaleY(.3)", animation: `solo ${0.9 + i * 37 % 11 / 10}s ease-in-out ${-(i * 53 % 17) / 10}s infinite` } }, i)) });
function Abertura() {
  const [rajada, setRajada] = reactExports.useState(0);
  const particulas = reactExports.useMemo(() => Array.from({ length: 26 }, (_, i) => {
    const r = (n) => (Math.sin(i * 12.9898 + n * 78.233) * 43758.5453 % 1 + 1) % 1;
    return { left: `${88 + r(1) * 5}%`, top: `${18 + r(2) * 46}%`, s: 2 + r(3) * 5, dx: `${40 + r(4) * 260}px`, dy: `${-150 + r(5) * 230}px`, t: 4 + r(6) * 6, d: -r(7) * 10 };
  }), []);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { id: "inicio", className: "relative isolate flex min-h-[100svh] flex-col justify-center overflow-hidden pb-28 pt-12 md:pb-16 md:pt-28", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("svg", { viewBox: "0 0 1200 800", preserveAspectRatio: "xMidYMin slice", className: "absolute inset-0 -z-10 h-full w-full", "aria-hidden": "true", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("rect", { width: "1200", height: "800", fill: "#0a0a0c" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("ellipse", { cx: "800", cy: "470", rx: "620", ry: "380", fill: "url(#luz)", opacity: ".55" }),
      [[330, -16, 11], [760, 6, 13], [1090, 24, 9]].map(([x, a, t], i) => /* @__PURE__ */ jsxRuntimeExports.jsx(motion.g, { style: { originX: `${x}px`, originY: "-20px", transformBox: "view-box" }, animate: { rotate: [-4, 5, -4] }, transition: { duration: t, repeat: Infinity, ease: "easeInOut", delay: -i * 3 }, children: /* @__PURE__ */ jsxRuntimeExports.jsx(Feixe, { x, ang: a, abre: 190, alt: 900, o: 0.62 }) }, x)),
      /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M0 720Q600 660 1200 720V800H0Z", fill: "#1c1208" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M0 720Q600 660 1200 720V724Q600 664 0 724Z", fill: "#aa7c11", opacity: ".7" })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "faixa relative", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(motion.h1, { className: "relative z-10 text-[21.5vw] sm:text-[18vw] md:text-[clamp(7rem,14vw,11.2rem)] leading-[.86] tracking-[-.02em] text-marfim", initial: { opacity: 0, y: 30 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.9, ease: [0.2, 0.8, 0.2, 1] }, children: ABERTURA.nome.map((n) => /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "block", children: n }, n)) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(motion.div, { className: "relative -mr-[7vw] ml-[-5vw] mt-[-1vw] md:absolute md:left-[41%] md:right-[-2.5%] md:top-[3.2vw] md:m-0", initial: { opacity: 0, x: 120 }, animate: { opacity: 1, x: 0 }, transition: { type: "spring", stiffness: 60, damping: 16, delay: 0.25 }, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(motion.div, { animate: { y: [0, -9, 0], rotate: [-9, -8, -9] }, transition: { duration: 7, repeat: Infinity, ease: "easeInOut" }, children: /* @__PURE__ */ jsxRuntimeExports.jsx(motion.div, { animate: { x: rajada ? [0, 3, -3, 2, -1, 0] : 0 }, transition: { duration: 0.35 }, children: /* @__PURE__ */ jsxRuntimeExports.jsxs("svg", { viewBox: "0 0 1180 400", className: "block w-full overflow-visible", role: "img", "aria-label": "Ilustração de um trompete dourado. Toque nos pistões.", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("g", { "aria-hidden": "true", children: [0, 1, 2].map((i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
            "path",
            {
              d: `M1150 ${EIXO - 120}Q1215 ${EIXO} 1150 ${EIXO + 120}`,
              fill: "none",
              stroke: "#f3cf65",
              strokeWidth: "5",
              strokeLinecap: "round",
              opacity: "0",
              style: { transformBox: "view-box", transformOrigin: `1090px ${EIXO}px`, animation: `onda ${rajada ? 1.5 : 3.6}s ease-out ${i * (rajada ? 0.22 : 1.2)}s ${rajada ? 2 : "infinite"}` }
            },
            i
          )) }, `o${rajada}`),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Trompete, { aoTocar: () => setRajada((n) => n + 1) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("g", { clipPath: "url(#recorteSino)", children: /* @__PURE__ */ jsxRuntimeExports.jsx("rect", { x: "780", y: "0", width: "70", height: "380", fill: "#fffbe6", opacity: ".55", style: { transformBox: "view-box", animation: "reflexo 6s ease-in-out infinite" } }) })
        ] }) }, rajada) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { "aria-hidden": "true", children: particulas.map((p, i) => /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "absolute rounded-full bg-ouro-claro", style: { left: p.left, top: p.top, width: p.s, height: p.s, opacity: 0, "--dx": p.dx, "--dy": p.dy, animation: `sopro ${p.t}s linear ${p.d}s infinite` } }, i)) })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(motion.div, { className: "relative z-10 mt-6 max-w-[34rem] md:mt-[clamp(1.5rem,4vw,3.5rem)]", initial: { opacity: 0, y: 24 }, animate: { opacity: 1, y: 0 }, transition: { delay: 0.45, duration: 0.7 }, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("ul", { className: "grid w-fit grid-cols-[auto_auto] gap-y-1 text-base font-semibold text-ouro-claro sm:flex sm:text-lg", children: ABERTURA.papeis.map((p, i) => /* @__PURE__ */ jsxRuntimeExports.jsx("li", { className: `border-ouro/50 sm:border-l sm:pl-3 sm:first:border-0 sm:first:pl-0 sm:[&:not(:last-child)]:pr-3 ${i % 2 ? "border-l pl-3" : "pr-3"}`, children: p }, p)) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-3 text-marfim/85 sm:text-lg", children: ABERTURA.frase }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-6 flex flex-col gap-3 sm:flex-row", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(motion.a, { href: "#contato", onClick: irPara("contato"), whileHover: { y: -2 }, whileTap: { y: 5 }, transition: MOLA, className: "botao botao-ouro brilho", children: "Contratar para Eventos" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(motion.a, { href: "#videos", onClick: irPara("videos"), whileHover: { y: -2 }, whileTap: { y: 5 }, transition: MOLA, className: "botao botao-linha brilho", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Play, { size: 18, "aria-hidden": "true" }),
            " Assistir Performances"
          ] })
        ] })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute bottom-9 right-28 hidden md:block", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Equalizador, {}) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute right-5 top-8 md:hidden", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Equalizador, {}) })
  ] });
}
function Lampadas({ largura, altura }) {
  const h = Math.max(6, Math.floor(largura / 28)), v = Math.max(2, Math.floor(altura / 28));
  const fileira = (n) => Array.from({ length: n }, (_, i) => /* @__PURE__ */ jsxRuntimeExports.jsx("i", { className: "lampada" }, i));
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { "aria-hidden": "true", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-x-3 top-[7px] flex justify-between", children: fileira(h) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-x-3 bottom-[7px] flex justify-between", children: fileira(h) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-y-9 left-[7px] flex flex-col justify-between", children: fileira(v) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-y-9 right-[7px] flex flex-col justify-between", children: fileira(v) })
  ] });
}
function Esteira({ itens, velocidade, andando }) {
  const [ref, { w }] = useMedida();
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "overflow-hidden", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: `esteira ${andando ? "anda" : "para"}`, style: { "--tempo": `${w ? (w / velocidade).toFixed(1) : 40}s` }, children: [0, 1].map((c) => /* @__PURE__ */ jsxRuntimeExports.jsx("ul", { ref: c === 0 ? ref : void 0, "aria-hidden": c === 1 || void 0, className: "flex flex-none items-center", children: itens.map((p) => /* @__PURE__ */ jsxRuntimeExports.jsxs("li", { className: "flex items-center whitespace-nowrap font-letreiro text-[clamp(1.6rem,3.4vw,2.6rem)] leading-none text-onix", children: [
    p.nome,
    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "mx-5 inline-block h-3 w-3 rotate-45 bg-cobre sm:mx-8" })
  ] }, p.nome)) }, c)) }) });
}
function Letreiro() {
  const [ref, { w, h }] = useMedida();
  const [andando, setAndando] = reactExports.useState(true);
  return /* @__PURE__ */ jsxRuntimeExports.jsx("section", { "aria-labelledby": "t-letreiro", className: "relative z-10 -mt-10 pb-6 md:-mt-6", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "faixa !max-w-[1360px] !px-3 sm:!px-6", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(motion.div, { initial: { opacity: 0, y: 40 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true, amount: 0.2 }, transition: { type: "spring", stiffness: 90, damping: 16 }, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative mx-auto -mb-px w-fit flex items-center gap-1 rounded-t-[2rem] sm:gap-3 border-2 border-b-0 border-ouro bg-grafite pb-1 pl-5 pr-1 pt-2 sm:pl-12 sm:pr-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { id: "t-letreiro", className: "text-center font-letreiro !font-normal whitespace-nowrap text-[clamp(1rem,4.9vw,2rem)] leading-tight text-ouro-claro", children: "Palcos e parceiros de cena" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => setAndando((a) => !a), "aria-label": andando ? "Pausar o letreiro" : "Mover o letreiro", className: "grid h-11 w-11 flex-none place-items-center rounded-full text-ouro-claro", children: andando ? /* @__PURE__ */ jsxRuntimeExports.jsx(Pause, { size: 18, fill: "currentColor", "aria-hidden": "true" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Play, { size: 18, fill: "currentColor", "aria-hidden": "true" }) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { ref, className: "letreiro relative rounded-2xl border-2 border-ouro bg-grafite p-[26px]", style: { boxShadow: "0 0 0 5px #0a0a0c, 0 0 0 6px rgba(170,124,17,.8), 0 40px 90px -30px rgba(212,175,55,.45)" }, children: [
      w > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx(Lampadas, { largura: w, altura: h }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4 rounded-md py-6 sm:space-y-6 sm:py-8", style: { background: "radial-gradient(ellipse at 50% 45%, #fffaf0 0%, #f5ecd6 55%, #e6cf98 100%)", boxShadow: "inset 0 0 30px rgba(170,124,17,.55)" }, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Esteira, { itens: PARTNERS_AND_EVENTS.filter((p) => p.faixa === 1), velocidade: VELOCIDADE_LETREIRO[0], andando }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mx-4 h-px bg-ouro-escuro/50" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Esteira, { itens: PARTNERS_AND_EVENTS.filter((p) => p.faixa === 2), velocidade: VELOCIDADE_LETREIRO[1], andando })
      ] })
    ] })
  ] }) }) });
}
function CartaoServico({ s, i }) {
  const mx = useMotionValue(0.5), my = useMotionValue(0.5);
  const rotateX = useSpring(useTransform(my, [0, 1], [8, -8]), { stiffness: 200, damping: 18 });
  const rotateY = useSpring(useTransform(mx, [0, 1], [-8, 8]), { stiffness: 200, damping: 18 });
  const Icone = s.icone;
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    motion.li,
    {
      className: `${i < 2 ? "lg:col-span-3" : "lg:col-span-2"} ${i === 4 ? "sm:col-span-2" : ""}`,
      style: { perspective: 900 },
      initial: { opacity: 0, y: 90, rotate: i % 2 ? 3 : -3 },
      whileInView: { opacity: 1, y: 0, rotate: 0 },
      viewport: { once: true, amount: 0.15 },
      transition: { type: "spring", stiffness: 110, damping: 15, delay: i * 0.09 },
      children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
        motion.article,
        {
          style: { rotateX, rotateY },
          onPointerMove: (e) => {
            if (e.pointerType !== "mouse") return;
            const r = e.currentTarget.getBoundingClientRect();
            mx.set((e.clientX - r.left) / r.width);
            my.set((e.clientY - r.top) / r.height);
          },
          onPointerLeave: () => {
            mx.set(0.5);
            my.set(0.5);
          },
          className: "flex h-full flex-col rounded-3xl border border-ouro/35 p-6 sm:p-7",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "mb-5 grid h-14 w-14 place-items-center rounded-full text-onix latao", style: { boxShadow: "inset 0 0 0 4px rgba(90,58,8,.35)" }, children: /* @__PURE__ */ jsxRuntimeExports.jsx(Icone, { size: 26, strokeWidth: 1.9, "aria-hidden": "true" }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: `${i < 2 ? "text-[1.9rem]" : "text-[1.6rem]"} leading-tight`, children: s.titulo }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-2 text-marfim/75", children: s.texto }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mb-6 mt-3 text-[15px] font-semibold leading-snug text-ouro-claro", children: s.prova }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(motion.a, { href: linkZap(s.mensagem), ...externo, whileTap: { y: 5 }, transition: MOLA, className: "botao botao-linha mt-auto !min-h-[46px] self-start !px-5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(MessageCircle, { size: 18, "aria-hidden": "true", className: "text-ouro-claro" }),
              " ",
              s.botao
            ] })
          ]
        }
      )
    }
  );
}
const Servicos = () => /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { id: "servicos", className: "relative overflow-hidden pb-20 pt-6", children: [
  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute -left-40 top-40 h-[620px] w-[620px]", style: { background: "radial-gradient(circle, rgba(184,115,51,.32), transparent 65%)" }, "aria-hidden": "true" }),
  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute -right-52 bottom-0 h-[760px] w-[760px]", style: { background: "radial-gradient(circle, rgba(212,175,55,.22), transparent 65%)" }, "aria-hidden": "true" }),
  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: FOTO_SERVICOS.src, alt: FOTO_SERVICOS.alt, loading: "lazy", className: "absolute inset-0 h-full w-full object-cover object-[86%_30%] sm:object-[50%_38%]" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 bg-gradient-to-t from-onix via-onix/45 to-transparent sm:via-onix/25", "aria-hidden": "true" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 hidden bg-gradient-to-r from-onix/80 via-onix/30 to-transparent sm:block", "aria-hidden": "true" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-onix to-transparent", "aria-hidden": "true" }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "faixa relative flex min-h-[560px] flex-col justify-end pb-10 sm:min-h-[min(46vw,680px)] sm:pb-16", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "titulo max-w-[14ch]", children: "Cinco jeitos de trabalhar com a Bianca" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "apoio mt-4 max-w-[34ch] text-marfim/90", children: "Escolha um e a conversa já abre no WhatsApp com o assunto escrito." })
    ] })
  ] }),
  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "faixa relative", children: /* @__PURE__ */ jsxRuntimeExports.jsx("ul", { className: "grid gap-5 sm:grid-cols-2 lg:grid-cols-6 [&_article]:bg-[linear-gradient(145deg,rgba(243,207,101,.14),rgba(20,20,24,.72)_45%,rgba(184,115,51,.12))] [&_article]:shadow-[inset_0_1px_0_rgba(255,240,184,.35)]", children: SERVICOS.map((s, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(CartaoServico, { s, i }, s.titulo)) }) })
] });
const CORTES = [
  { t: "translate(60 70) rotate(-8) scale(.62)", f: ["#3a1f0c", "#0a0a0c"] },
  { t: "translate(-560 -60) rotate(6) scale(1.05)", f: ["#6e3d1c", "#1a0e07"] },
  { t: "translate(-250 40) rotate(-20) scale(.9)", f: ["#2a2118", "#0a0a0c"] },
  { t: "translate(-360 90) rotate(-4) scale(1.1)", f: ["#8a620f", "#1c1204"] },
  { t: "translate(-760 60) rotate(-14) scale(1.35)", f: ["#4a2812", "#0d0806"] },
  { t: "translate(180 420) rotate(-52) scale(.95)", f: ["#aa7c11", "#2b1805"] },
  { t: "translate(-40 -30) rotate(12) scale(.85)", f: ["#33251a", "#0a0a0c"] }
];
function Capa({ v }) {
  const [ok, setOk] = reactExports.useState(false);
  const c = CORTES[v.corte % CORTES.length], id = reactExports.useId().replace(/:/g, "");
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    v.capa ? /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: v.capa, alt: "", loading: "lazy", className: "absolute inset-0 h-full w-full object-cover", style: { objectPosition: v.foco } }) : /* @__PURE__ */ jsxRuntimeExports.jsxs("svg", { viewBox: "0 0 800 450", preserveAspectRatio: "xMidYMid slice", className: "absolute inset-0 h-full w-full", "aria-hidden": "true", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("defs", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("linearGradient", { id, x2: "1", y2: "1", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("stop", { stopColor: c.f[0] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("stop", { offset: "1", stopColor: c.f[1] })
      ] }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("rect", { width: "800", height: "450", fill: `url(#${id})` }),
      v.cena ? /* @__PURE__ */ jsxRuntimeExports.jsx("svg", { x: "0", y: "0", width: "800", height: "450", viewBox: v.vertical ? "0 0 400 400" : v.cena[1], preserveAspectRatio: "xMidYMid slice", children: CENAS[v.cena[0]] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Feixe, { x: 520, ang: 18, abre: 210, alt: 620 }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("g", { transform: c.t, children: /* @__PURE__ */ jsxRuntimeExports.jsx("use", { href: "#trompete", width: "1180", height: "400" }) })
      ] })
    ] }),
    v.tipo === "youtube" && !v.capa && /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: `https://i.ytimg.com/vi/${v.id}/hqdefault.jpg`, alt: "", loading: "lazy", onLoad: () => setOk(true), className: `absolute inset-0 h-full w-full object-cover ${ok ? "" : "opacity-0"}` }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "absolute inset-0 bg-gradient-to-t from-onix/85 via-onix/10 to-transparent" })
  ] });
}
const BotaoPlay = ({ g, canto }) => /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: `latao absolute grid place-items-center ${canto ? "bottom-4 left-4 sm:bottom-6 sm:left-6" : "left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"} rounded-full text-onix transition-transform duration-200 group-hover:scale-110 ${g ? "h-20 w-20" : "h-12 w-12 sm:h-14 sm:w-14"}`, children: /* @__PURE__ */ jsxRuntimeExports.jsx(Play, { size: g ? 34 : 24, fill: "currentColor", className: "ml-1", "aria-hidden": "true" }) });
function CartaoVideo({ v, abrir }) {
  const insta = v.tipo === "instagram";
  const rotulo = insta ? v.url ? "Ver no Instagram" : "@biancasantos.trompete" : v.autor;
  const Selo = insta ? Instagram : Youtube;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    motion.a,
    {
      layout: "position",
      href: linkVideo(v),
      ...externo,
      onClick: insta ? void 0 : (e) => {
        e.preventDefault();
        abrir(v);
      },
      initial: { opacity: 0 },
      animate: { opacity: 1 },
      exit: { opacity: 0 },
      transition: { duration: 0.3 },
      className: `group block overflow-hidden rounded-2xl border border-ouro/25 bg-grafite ${v.destaque ? "md:grid md:grid-cols-[1.7fr_1fr]" : ""} ${v.vertical ? "w-[212px] flex-none sm:w-[230px]" : ""} ${!v.vertical && !v.destaque ? "grid grid-cols-[42%_1fr] sm:block" : ""}`,
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: `relative block overflow-hidden ${v.vertical ? "aspect-[9/15]" : v.destaque ? "aspect-video" : "min-h-[128px] sm:aspect-video"}`, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Capa, { v }),
          insta ? null : /* @__PURE__ */ jsxRuntimeExports.jsx(BotaoPlay, { g: v.destaque, canto: !!v.capa }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: `absolute left-3 top-3 h-9 w-9 ${v.vertical || v.destaque ? "grid" : "hidden sm:grid"} place-items-center rounded-full bg-onix/80 text-ouro-claro`, children: /* @__PURE__ */ jsxRuntimeExports.jsx(Selo, { size: 18, "aria-hidden": "true" }) }),
          v.duracao && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "absolute bottom-2 right-2 rounded-md bg-onix/85 px-2 text-sm font-semibold tabular-nums", children: v.duracao }),
          v.vertical && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "absolute inset-x-4 bottom-4", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("b", { className: "block font-titulo text-xl font-medium leading-tight", children: v.titulo }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "mt-1 block text-sm text-marfim/80", children: rotulo })
          ] })
        ] }),
        !v.vertical && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: `block ${v.destaque ? "self-center p-6 md:p-9" : "self-center p-4 sm:p-5"}`, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("b", { className: `block font-titulo font-medium leading-tight ${v.destaque ? "text-[clamp(1.6rem,3vw,2.4rem)]" : "text-xl"}`, children: v.titulo }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "mt-1 block font-semibold text-ouro-claro", children: v.autor }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: `mt-2 text-[15px] leading-snug text-marfim/75 ${v.destaque ? "block" : "hidden sm:block"}`, children: v.nota })
        ] })
      ]
    }
  );
}
function Janela({ rotulo, fechar, teclas, children }) {
  const ref = reactExports.useRef(null);
  const acao = reactExports.useRef();
  acao.current = { fechar, teclas };
  reactExports.useEffect(() => {
    const antes = document.activeElement;
    ref.current.focus();
    document.documentElement.style.overflow = "hidden";
    const tecla = (e) => {
      var _a, _b, _c;
      if (e.key === "Escape") acao.current.fechar();
      (_b = (_a = acao.current.teclas) == null ? void 0 : _a[e.key]) == null ? void 0 : _b.call(_a);
      if (e.key === "Tab") {
        const f = [...ref.current.querySelectorAll("a[href],button,iframe")];
        const [a, z] = [f[0], f[f.length - 1]];
        if (e.shiftKey ? document.activeElement === a || document.activeElement === ref.current : document.activeElement === z) {
          e.preventDefault();
          (_c = e.shiftKey ? z : a) == null ? void 0 : _c.focus();
        }
      }
    };
    addEventListener("keydown", tecla);
    return () => {
      var _a;
      removeEventListener("keydown", tecla);
      document.documentElement.style.overflow = "";
      (_a = antes == null ? void 0 : antes.focus) == null ? void 0 : _a.call(antes, { preventScroll: true });
    };
  }, []);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(motion.div, { ref, tabIndex: -1, role: "dialog", "aria-modal": "true", "aria-label": rotulo, className: "fixed inset-0 z-[70] flex flex-col bg-onix/[.98] !outline-none", initial: { opacity: 0 }, animate: { opacity: 1 }, exit: { opacity: 0 }, onClick: (e) => e.target === e.currentTarget && fechar(), children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: fechar, "aria-label": "Fechar", className: "absolute right-4 top-4 z-10 grid h-12 w-12 place-items-center rounded-full latao text-onix", children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { size: 24 }) }),
    children
  ] });
}
function JanelaVideo({ v, fechar }) {
  const [bloqueado, setBloqueado] = reactExports.useState(false);
  reactExports.useEffect(() => {
    const f = (e) => /frame-src|child-src/.test(e.effectiveDirective) && setBloqueado(true);
    document.addEventListener("securitypolicyviolation", f);
    return () => document.removeEventListener("securitypolicyviolation", f);
  }, []);
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Janela, { rotulo: `Vídeo: ${v.titulo}`, fechar, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(motion.div, { className: "pointer-events-none m-auto w-full px-4 py-20", style: { maxWidth: v.vertical ? 400 : 1040 }, initial: { scale: 0.92, y: 30 }, animate: { scale: 1, y: 0 }, exit: { scale: 0.95 }, transition: { type: "spring", stiffness: 220, damping: 24 }, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: `pointer-events-auto relative overflow-hidden rounded-2xl border-2 border-ouro bg-grafite ${v.vertical ? "mx-auto aspect-[9/16] max-h-[62vh]" : "aspect-video"}`, children: bloqueado ? /* @__PURE__ */ jsxRuntimeExports.jsxs("a", { href: linkVideo(v), ...externo, className: "group absolute inset-0 block", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Capa, { v }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(BotaoPlay, { g: true, canto: !!v.capa }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: `absolute bottom-5 font-semibold ${v.capa ? "bottom-10 left-28 sm:left-32" : "inset-x-0 text-center"}`, children: "Assistir no YouTube" })
    ] }) : /* @__PURE__ */ jsxRuntimeExports.jsx("iframe", { className: "absolute inset-0 h-full w-full", src: `https://www.youtube-nocookie.com/embed/${v.id}?autoplay=1&rel=0`, title: v.titulo, allow: "autoplay; encrypted-media; picture-in-picture; fullscreen", allowFullScreen: true }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "pointer-events-auto mt-5 flex flex-wrap items-center justify-between gap-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-titulo text-2xl leading-tight", children: v.titulo }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-ouro-claro", children: v.autor })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("a", { href: linkVideo(v), ...externo, className: "botao botao-linha !min-h-[46px] !px-5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(ExternalLink, { size: 18, "aria-hidden": "true" }),
        " Abrir no YouTube"
      ] })
    ] })
  ] }) });
}
function Videos() {
  const [aba, setAba] = reactExports.useState("Todos");
  const [aberto, setAberto] = reactExports.useState(null);
  const lista = VIDEOS_DATA.filter((v) => aba === "Todos" || aba === "YouTube" === (v.tipo === "youtube"));
  const destaque = lista.filter((v) => v.destaque), largos = lista.filter((v) => !v.destaque && !v.vertical), verticais = lista.filter((v) => v.vertical);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { id: "videos", className: "bg-grafite pb-20 pt-6", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "faixa", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-8 flex flex-wrap items-end justify-between gap-6", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "titulo", children: "No Palco & Em Estúdio" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { role: "group", "aria-label": "Filtrar vídeos", className: "flex rounded-full border border-ouro/40 bg-onix p-1", children: ["Todos", "YouTube", "Instagram Reels"].map((a) => /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { onClick: () => setAba(a), "aria-pressed": aba === a, className: `relative min-h-[44px] rounded-full px-4 text-[15px] font-semibold sm:px-5 ${aba === a ? "text-onix" : "text-marfim/80"}`, children: [
          aba === a && /* @__PURE__ */ jsxRuntimeExports.jsx(motion.span, { layoutId: "aba", transition: MOLA, className: "latao absolute inset-0 rounded-full" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "relative", children: a })
        ] }, a)) })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatePresence, { mode: "popLayout", initial: false, children: destaque.map((v) => /* @__PURE__ */ jsxRuntimeExports.jsx(CartaoVideo, { v, abrir: setAberto }, v.titulo)) }),
        largos.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid gap-5 sm:grid-cols-2 lg:grid-cols-3", children: /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatePresence, { mode: "popLayout", initial: false, children: largos.map((v) => /* @__PURE__ */ jsxRuntimeExports.jsx(CartaoVideo, { v, abrir: setAberto }, v.titulo)) }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "trilho -mx-5 !mt-8 px-5 [scroll-padding-inline:20px] sm:mx-0 sm:px-0", tabIndex: 0, role: "group", "aria-label": "Vídeos curtos", children: /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatePresence, { mode: "popLayout", initial: false, children: verticais.map((v) => /* @__PURE__ */ jsxRuntimeExports.jsx(CartaoVideo, { v, abrir: setAberto }, v.titulo)) }) })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-8 flex flex-wrap gap-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("a", { href: CONTATO.youtube, ...externo, className: "botao botao-linha", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Youtube, { size: 20, "aria-hidden": "true", className: "text-ouro-claro" }),
          " Canal no YouTube"
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("a", { href: CONTATO.instagram, ...externo, className: "botao botao-linha", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Instagram, { size: 20, "aria-hidden": "true", className: "text-ouro-claro" }),
          " Perfil no Instagram"
        ] })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatePresence, { children: aberto && /* @__PURE__ */ jsxRuntimeExports.jsx(JanelaVideo, { v: aberto, fechar: () => setAberto(null) }) })
  ] });
}
const ANGULOS = [-3, 2, -1.5, 3, -2.5, 4, -4];
function Fotos() {
  const [modo, setModo] = reactExports.useState("mosaico");
  const [i, setI] = reactExports.useState(null);
  const [dir, setDir] = reactExports.useState(1);
  const trilho = reactExports.useRef(null);
  const n = PHOTOS_DATA.length;
  const passo = (d) => {
    setDir(d);
    setI((a) => (a + d + n) % n);
  };
  const rolar = (d) => {
    var _a;
    return (_a = trilho.current) == null ? void 0 : _a.scrollBy({ left: d * trilho.current.clientWidth * 0.8, behavior: "smooth" });
  };
  const abrir = (k) => {
    setDir(1);
    setI(k);
  };
  const [grade, { w }] = useMedida();
  const colunas = emColunas(PHOTOS_DATA, w >= 860 ? 3 : 2);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { id: "fotos", className: "relative overflow-hidden pb-20 pt-6", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "faixa relative", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { ref: grade, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-4 flex flex-wrap items-end justify-between gap-6", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "titulo", children: "Momentos & Encontros" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { role: "group", "aria-label": "Modo de ver as fotos", className: "flex rounded-full border border-ouro/40 bg-grafite p-1", children: [["mosaico", "Mosaico", LayoutGrid], ["carrossel", "Carrossel", GalleryHorizontal]].map(([k, r, Ic]) => /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { onClick: () => setModo(k), "aria-pressed": modo === k, className: `relative min-h-[44px] rounded-full px-5 text-[15px] font-semibold ${modo === k ? "text-onix" : "text-marfim/80"}`, children: [
          modo === k && /* @__PURE__ */ jsxRuntimeExports.jsx(motion.span, { layoutId: "modo", transition: MOLA, className: "latao absolute inset-0 rounded-full" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "relative flex items-center gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Ic, { size: 18, "aria-hidden": "true" }),
            r
          ] })
        ] }, k)) })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "apoio mb-10", children: "Toque em uma foto para ver inteira." }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatePresence, { mode: "wait", initial: false, children: modo === "mosaico" ? /* @__PURE__ */ jsxRuntimeExports.jsx(motion.div, { initial: { opacity: 0 }, animate: { opacity: 1 }, exit: { opacity: 0 }, className: "flex items-start gap-4 sm:gap-9", children: colunas.map((col, c) => /* @__PURE__ */ jsxRuntimeExports.jsx("ul", { className: "grid min-w-0 flex-1 gap-6 sm:gap-9", children: col.map(([f, k]) => /* @__PURE__ */ jsxRuntimeExports.jsx(motion.li, { initial: { opacity: 0, y: 60 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true, amount: 0.1 }, transition: { type: "spring", stiffness: 90, damping: 15, delay: c * 0.08 }, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
        motion.button,
        {
          onClick: () => abrir(k),
          initial: false,
          animate: { rotate: ANGULOS[k % ANGULOS.length] },
          whileHover: { rotate: 0, scale: 1.05, zIndex: 5 },
          whileFocus: { rotate: 0 },
          whileTap: { scale: 0.97 },
          transition: { type: "spring", stiffness: 260, damping: 20 },
          className: "relative block w-full rounded-[3px] bg-marfim p-2 pb-4 text-left text-onix shadow-[0_24px_44px_-18px_rgba(0,0,0,.9)] sm:p-3.5 sm:pb-5",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "block overflow-hidden", style: { aspectRatio: 1 / f.prop }, children: /* @__PURE__ */ jsxRuntimeExports.jsx(Foto, { foto: f }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "mt-3 block font-titulo text-[1.05rem] font-semibold lining-nums leading-tight sm:text-xl", children: [
              f.titulo,
              f.ano ? `, ${f.ano}` : ""
            ] })
          ]
        }
      ) }, f.titulo)) }, c)) }, "m") : /* @__PURE__ */ jsxRuntimeExports.jsxs(motion.div, { initial: { opacity: 0 }, animate: { opacity: 1 }, exit: { opacity: 0 }, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { ref: trilho, className: "trilho", tabIndex: 0, role: "group", "aria-label": "Carrossel de fotos", onKeyDown: (e) => {
          if (e.key === "ArrowRight") {
            e.preventDefault();
            rolar(1);
          }
          if (e.key === "ArrowLeft") {
            e.preventDefault();
            rolar(-1);
          }
        }, children: PHOTOS_DATA.map((f, k) => /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { onClick: () => abrir(k), className: "relative aspect-[4/5] w-[82vw] max-w-[860px] flex-none overflow-hidden rounded-2xl border border-ouro/40 text-left sm:aspect-[16/9]", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Foto, { foto: f }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "absolute inset-x-0 bottom-0 bg-gradient-to-t from-onix via-onix/85 to-transparent p-5 pt-20 sm:p-8 sm:pt-24", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("b", { className: "block font-titulo text-2xl font-medium leading-tight sm:text-4xl", children: f.titulo }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "mt-1 block text-marfim/80", children: [
              f.ano ? `${f.ano}. ` : "",
              f.legenda
            ] })
          ] })
        ] }, f.titulo)) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-3 flex gap-3", children: [[-1, ArrowLeft, "Fotos anteriores"], [1, ArrowRight, "Próximas fotos"]].map(([d, Ic, r]) => /* @__PURE__ */ jsxRuntimeExports.jsx(motion.button, { whileTap: { y: 5 }, transition: MOLA, onClick: () => rolar(d), "aria-label": r, className: "latao grid h-12 w-12 place-items-center rounded-full text-onix", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Ic, { size: 22 }) }, d)) })
      ] }, "c") })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatePresence, { children: i !== null && /* @__PURE__ */ jsxRuntimeExports.jsxs(Janela, { rotulo: "Foto ampliada", fechar: () => setI(null), teclas: { ArrowRight: () => passo(1), ArrowLeft: () => passo(-1) }, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "relative min-h-0 flex-1 overflow-hidden", children: /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatePresence, { custom: dir, initial: false, children: /* @__PURE__ */ jsxRuntimeExports.jsx(
        motion.div,
        {
          custom: dir,
          variants: { entra: (d) => ({ x: d * 260, opacity: 0 }), centro: { x: 0, opacity: 1 }, sai: (d) => ({ x: d * -260, opacity: 0 }) },
          initial: "entra",
          animate: "centro",
          exit: "sai",
          transition: { type: "spring", stiffness: 220, damping: 28 },
          drag: "x",
          dragConstraints: { left: 0, right: 0 },
          dragElastic: 0.5,
          onDragEnd: (_, { offset }) => {
            if (Math.abs(offset.x) > 70) passo(offset.x < 0 ? 1 : -1);
          },
          className: "absolute inset-x-4 bottom-2 top-20 grid cursor-grab place-items-center active:cursor-grabbing [&_img]:pointer-events-none",
          children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-full max-h-[1000px] w-full max-w-[1000px] overflow-hidden rounded-xl", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Foto, { foto: PHOTOS_DATA[i], inteira: true }) })
        },
        i
      ) }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "faixa flex items-center justify-between gap-4 py-5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => passo(-1), "aria-label": "Foto anterior", className: "latao grid h-12 w-12 flex-none place-items-center rounded-full text-onix", children: /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowLeft, { size: 22 }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0 text-center", "aria-live": "polite", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "font-titulo text-xl lining-nums leading-tight sm:text-2xl", children: [
            PHOTOS_DATA[i].titulo,
            PHOTOS_DATA[i].ano ? `, ${PHOTOS_DATA[i].ano}` : ""
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-1 text-[15px] text-marfim/80", children: PHOTOS_DATA[i].legenda })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => passo(1), "aria-label": "Próxima foto", className: "latao grid h-12 w-12 flex-none place-items-center rounded-full text-onix", children: /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { size: 22 }) })
      ] })
    ] }) })
  ] });
}
function Numero({ valor, sufixo, rotulo }) {
  const ref = reactExports.useRef(null);
  const visto = useInView(ref, { once: true, amount: 0.4 });
  const [n, setN] = reactExports.useState(valor);
  reactExports.useEffect(() => {
    if (!visto || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const c = animate(0, valor, { duration: 1.4, ease: "easeOut", onUpdate: (x) => setN(Math.round(x)) });
    return () => c.stop();
  }, [visto, valor]);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { ref, className: "flex flex-row-reverse items-center justify-end gap-5 border-t border-ouro/50 pt-4 md:flex-col-reverse md:items-start md:gap-0", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("dt", { className: "text-base md:mt-3 leading-snug text-marfim/75", children: rotulo }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("dd", { className: "min-w-[1.2ch] font-titulo text-[clamp(3.4rem,8vw,5.5rem)] lining-nums leading-[.85] text-ouro-claro", children: [
      n.toLocaleString("pt-BR"),
      sufixo
    ] })
  ] });
}
function Sobre() {
  const numeros = NUMEROS.filter((x) => x.valor != null);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { id: "sobre", className: "relative overflow-hidden bg-grafite pb-20 pt-6", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "faixa grid items-center gap-12 lg:grid-cols-[1fr_1.15fr] lg:gap-20", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(motion.div, { className: "mx-auto w-full max-w-[500px]", initial: { opacity: 0, scale: 0.8, rotate: -14 }, whileInView: { opacity: 1, scale: 1, rotate: 0 }, viewport: { once: true, amount: 0.3 }, transition: { type: "spring", stiffness: 70, damping: 14 }, children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "relative aspect-square rounded-full p-[9%]", style: { background: "conic-gradient(from 210deg, #7d5710, #f3cf65, #fff6d6, #d4af37, #8a620f, #c98544, #f3cf65, #fff0b8, #aa7c11, #553707, #7d5710)", boxShadow: "0 40px 90px -30px rgba(212,175,55,.5), inset 0 0 0 3px #fff0b8" }, children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-full w-full rounded-full p-[4.5%]", style: { background: "conic-gradient(from 30deg, #553707, #d4af37, #fff0b8, #aa7c11, #553707, #b87333, #f3cf65, #553707)" }, children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "relative h-full w-full overflow-hidden rounded-full bg-onix", style: { boxShadow: "inset 0 0 40px 10px #000" }, children: /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: SOBRE.foto, alt: "Bianca Santos com seu trompete", className: "h-full w-full object-cover object-[50%_3%]" }) }) }) }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "titulo", children: SOBRE.titulo }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-6 max-w-[62ch] space-y-4 text-marfim/85 sm:text-[17px]", children: SOBRE.paragrafos.map((p) => /* @__PURE__ */ jsxRuntimeExports.jsx("p", { children: p }, p)) })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "faixa mt-14", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("dl", { className: "grid gap-x-6 gap-y-5 md:grid-cols-4 md:gap-y-9", children: numeros.map((x) => /* @__PURE__ */ jsxRuntimeExports.jsx(Numero, { ...x }, x.rotulo)) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "mb-5 mt-16 text-[1.7rem]", children: "Trajetória" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("ol", { className: "trilho -mx-5 px-5 [scroll-padding-inline:20px] sm:mx-0 sm:px-0", tabIndex: 0, "aria-label": "Trajetória, do começo até hoje", children: TRAJETORIA.map((x) => /* @__PURE__ */ jsxRuntimeExports.jsxs("li", { className: "w-[204px] flex-none !snap-start", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "block aspect-square overflow-hidden rounded-2xl border border-ouro/30", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Cena, { arte: x.arte, titulo: x.titulo }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "relative mt-4 block border-t border-ouro/50 pt-3 font-semibold text-ouro-claro before:absolute before:-top-[5px] before:left-0 before:h-[9px] before:w-[9px] before:rounded-full before:bg-ouro-claro", children: x.quando }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("b", { className: "mt-1 block font-titulo text-xl font-medium leading-tight", children: x.titulo }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "mt-1.5 block text-[15px] leading-snug text-marfim/75", children: x.texto })
      ] }, x.titulo)) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "mb-5 mt-14 text-[1.7rem] leading-tight", children: "Na imprensa e nos programas" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("ul", { className: "grid gap-3 sm:grid-cols-2 lg:grid-cols-3", children: IMPRENSA.map((x) => /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("a", { href: x.url, ...externo, className: "group flex h-full min-h-[76px] items-center justify-between gap-4 rounded-2xl border border-ouro/25 bg-onix px-5 py-4 transition-colors hover:border-ouro", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("b", { className: "block font-titulo text-lg font-medium leading-tight", children: x.veiculo }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "mt-1 block text-[15px] leading-snug text-marfim/75", children: x.texto })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(ExternalLink, { size: 18, className: "flex-none text-ouro-claro", "aria-hidden": "true" })
      ] }) }, x.veiculo)) })
    ] })
  ] });
}
const RASCUNHO = "bianca-contato";
const VAZIO = { nome: "", interesse: "Show", data: "", cidade: "", mensagem: "" };
function montarMensagem({ nome, interesse, data, cidade, mensagem }) {
  const dia = data ? data.split("-").reverse().join("/") : "";
  return [
    `Olá, Bianca!${nome.trim() ? ` Meu nome é ${nome.trim()}.` : ""}`,
    `Interesse: ${interesse}`,
    dia && `Data: ${dia}`,
    cidade.trim() && `Cidade: ${cidade.trim()}`,
    mensagem.trim() && `
${mensagem.trim()}`
  ].filter(Boolean).join("\n");
}
function Contato() {
  const [f, setF] = reactExports.useState(() => {
    try {
      return { ...VAZIO, ...JSON.parse(sessionStorage.getItem(RASCUNHO)) };
    } catch {
      return VAZIO;
    }
  });
  const [erro, setErro] = reactExports.useState(false);
  const link = reactExports.useRef(null), campoNome = reactExports.useRef(null);
  reactExports.useEffect(() => {
    try {
      sessionStorage.setItem(RASCUNHO, JSON.stringify(f));
    } catch {
    }
  }, [f]);
  const muda = (k) => (e) => {
    setF((a) => ({ ...a, [k]: e.target.value }));
    if (k === "nome") setErro(false);
  };
  const texto = montarMensagem(f);
  const valida = (e) => {
    if (!f.nome.trim()) {
      e.preventDefault();
      setErro(true);
      campoNome.current.focus();
    }
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { id: "contato", className: "relative overflow-hidden pb-16 pt-6", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-x-0 top-0 h-[700px]", style: { background: "radial-gradient(ellipse 60% 70% at 70% 20%, rgba(212,175,55,.24), transparent)" }, "aria-hidden": "true" }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "faixa relative grid gap-10 lg:grid-cols-[1.15fr_1fr] lg:gap-16", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "titulo", children: "Coloque um trompete no seu próximo evento" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "apoio mt-4", children: "Preencha o básico. O botão abre o WhatsApp com a mensagem pronta, e você só confere e envia." }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { className: "mt-8 grid gap-5 sm:grid-cols-2", noValidate: true, onSubmit: (e) => {
          e.preventDefault();
          link.current.click();
        }, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "block sm:col-span-2", htmlFor: "c-nome", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "mb-1.5 block font-semibold", children: "Nome" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("input", { id: "c-nome", ref: campoNome, className: `campo ${erro ? "erro" : ""}`, autoComplete: "name", value: f.nome, onChange: muda("nome"), "aria-invalid": erro, "aria-describedby": erro ? "c-erro" : void 0 }),
            erro && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { id: "c-erro", className: "mt-1.5 block text-[15px] text-[#f0a47c]", children: "Escreva seu nome para a Bianca saber com quem fala." })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("fieldset", { className: "sm:col-span-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("legend", { className: "mb-1.5 font-semibold", children: "Interesse" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 gap-2 sm:grid-cols-4", children: INTERESSES.map((o) => /* @__PURE__ */ jsxRuntimeExports.jsxs(motion.label, { whileTap: { y: 5 }, transition: MOLA, className: `grid min-h-[48px] cursor-pointer place-items-center rounded-xl border font-semibold has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-ouro-claro ${f.interesse === o ? "latao border-ouro text-onix" : "border-ouro/30 bg-onix"}`, children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("input", { id: `c-int-${o}`, type: "radio", name: "interesse", value: o, checked: f.interesse === o, onChange: muda("interesse"), className: "sr-only" }),
              o
            ] }, o)) })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "block min-w-0", htmlFor: "c-data", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "mb-1.5 block font-semibold", children: [
              "Data ",
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-normal text-marfim/65", children: "(se já tiver)" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("input", { id: "c-data", type: "date", className: "campo", value: f.data, onChange: muda("data") })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "block min-w-0", htmlFor: "c-cidade", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "mb-1.5 block font-semibold", children: "Cidade" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("input", { id: "c-cidade", className: "campo", autoComplete: "address-level2", value: f.cidade, onChange: muda("cidade") })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "block sm:col-span-2", htmlFor: "c-msg", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "mb-1.5 block font-semibold", children: "Mensagem" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("textarea", { id: "c-msg", rows: 4, className: "campo resize-y", placeholder: "Conte sobre o evento, o público e o que imagina ouvir.", value: f.mensagem, onChange: muda("mensagem") })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(motion.a, { ref: link, href: linkZap(texto), ...externo, onClick: valida, whileTap: { y: 5 }, transition: MOLA, className: "botao botao-ouro brilho sm:col-span-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Send, { size: 19, "aria-hidden": "true" }),
            " Abrir no WhatsApp"
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "submit", className: "sr-only", tabIndex: -1, "aria-hidden": "true", children: "Enviar" })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-8 lg:pt-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-3xl border border-ouro/30 bg-grafite p-5 sm:p-6", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mb-4 font-semibold", children: "Como a mensagem vai chegar" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "ml-auto w-fit max-w-full whitespace-pre-line rounded-2xl rounded-tr-sm bg-[#1d4a3a] px-4 py-3 [overflow-wrap:anywhere]", "aria-live": "off", children: texto })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-marfim/75", children: "Prefere chamar direto?" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("a", { href: `https://wa.me/${CONTATO.whatsapp}`, ...externo, className: "mt-1 inline-block font-titulo lining-nums text-[clamp(1.7rem,5vw,2.6rem)] leading-tight text-ouro-claro underline decoration-ouro/40 underline-offset-8 hover:decoration-ouro-claro", children: CONTATO.whatsappVisivel }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Redes, { className: "mt-7" })
        ] })
      ] })
    ] })
  ] });
}
const Redes = ({ className = "" }) => /* @__PURE__ */ jsxRuntimeExports.jsx("ul", { className: `flex gap-3 ${className}`, children: [[Youtube, "YouTube", CONTATO.youtube], [Instagram, "Instagram", CONTATO.instagram], [MessageCircle, "WhatsApp", `https://wa.me/${CONTATO.whatsapp}`]].map(([Ic, r, u]) => /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: /* @__PURE__ */ jsxRuntimeExports.jsx(motion.a, { href: u, ...externo, "aria-label": r, title: r, whileHover: { y: -3 }, whileTap: { y: 5 }, transition: MOLA, className: "latao grid h-12 w-12 place-items-center rounded-full text-onix", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Ic, { size: 22, "aria-hidden": "true" }) }) }, r)) });
const Rodape = () => /* @__PURE__ */ jsxRuntimeExports.jsx("footer", { className: "border-t border-ouro/25 bg-grafite pb-32 pt-12 md:pb-12", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "faixa flex flex-wrap items-center justify-between gap-8", children: [
  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-titulo text-3xl", children: "Bianca Santos" }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "mt-1 text-marfim/75", children: [
      ABERTURA.papeis[0],
      ". Shows, gravações, aulas e palestras."
    ] })
  ] }),
  /* @__PURE__ */ jsxRuntimeExports.jsx(Redes, {})
] }) });
const ZapFlutuante = () => /* @__PURE__ */ jsxRuntimeExports.jsxs(motion.a, { href: linkZap("Olá, Bianca! Vim pelo seu site e quero conversar."), ...externo, "aria-label": "Conversar no WhatsApp", initial: { scale: 0 }, animate: { scale: 1 }, exit: { scale: 0 }, whileHover: { scale: 1.08 }, whileTap: { y: 5 }, transition: { ...MOLA, delay: 0 }, className: "fixed bottom-[92px] right-3 z-40 grid h-14 w-14 place-items-center rounded-full bg-[#1f8f5f] text-white ring-2 ring-ouro-claro md:bottom-7 md:right-7", children: [
  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "absolute inset-0 rounded-full bg-[#1f8f5f]", style: { animation: "pulso 2.4s ease-out infinite" }, "aria-hidden": "true" }),
  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "absolute inset-0 rounded-full border-2 border-ouro-claro", style: { animation: "pulso 2.4s ease-out 1.2s infinite" }, "aria-hidden": "true" }),
  /* @__PURE__ */ jsxRuntimeExports.jsx(MessageCircle, { size: 28, className: "relative", "aria-hidden": "true" })
] });
function App() {
  const ativo = useSecaoAtiva();
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(MotionConfig, { reducedMotion: "user", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(Definicoes, {}),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Folego, {}),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Menu, { ativo }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("main", { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Abertura, {}),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Letreiro, {}),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Servicos, {}),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Pauta, { className: "bg-gradient-to-b from-onix to-grafite" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Videos, {}),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Pauta, { className: "bg-gradient-to-b from-grafite to-onix" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Fotos, {}),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Pauta, { className: "bg-gradient-to-b from-onix to-grafite" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Sobre, {}),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Pauta, { className: "bg-gradient-to-b from-grafite to-onix" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Contato, {})
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Rodape, {}),
    /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatePresence, { children: ativo !== "contato" && /* @__PURE__ */ jsxRuntimeExports.jsx(ZapFlutuante, {}) })
  ] });
}
createRoot(document.getElementById("root")).render(/* @__PURE__ */ jsxRuntimeExports.jsx(App, {}));
