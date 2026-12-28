import "./style.css";
import capa from "./capa.jpg";

const movimentoReduzido = matchMedia("(prefers-reduced-motion: reduce)").matches;

document.body.classList.add("trava-scroll");
const intro = document.querySelector<HTMLElement>(".intro");
window.addEventListener("load", () => {
  window.setTimeout(() => {
    intro?.classList.add("saiu");
    document.body.classList.remove("trava-scroll");
  }, movimentoReduzido ? 100 : 1450);
});

const barraProgresso = document.querySelector<HTMLElement>(".progresso i");
function atualizarProgresso() {
  const altura = document.documentElement.scrollHeight - window.innerHeight;
  const progresso = altura > 0 ? window.scrollY / altura : 0;
  barraProgresso?.style.setProperty("transform", `scaleX(${progresso})`);
}
window.addEventListener("scroll", atualizarProgresso, { passive: true });
atualizarProgresso();

const secoes = ["inicio", "saudade-section", "memorias", "carta"];
const linksMobile = document.querySelectorAll<HTMLAnchorElement>(".nav-mobile a");
if ("IntersectionObserver" in window) {
  const observerSecoes = new IntersectionObserver((entradas) => {
    const ativa = entradas.find((entrada) => entrada.isIntersecting);
    if (!ativa) return;
    linksMobile.forEach((link) => {
      link.classList.toggle("ativo", link.hash === `#${ativa.target.id}`);
    });
  }, { rootMargin: "-35% 0px -55%", threshold: 0 });
  secoes.forEach((id) => {
    const secao = document.getElementById(id);
    if (secao) observerSecoes.observe(secao);
  });
}

const fotoHero = document.querySelector<HTMLElement>(".hero-foto img");
if (!movimentoReduzido && matchMedia("(min-width: 901px)").matches) {
  window.addEventListener("scroll", () => {
    if (!fotoHero) return;
    const limite = window.innerHeight * 0.9;
    const deslocamento = Math.min(window.scrollY, limite) * 0.07;
    fotoHero.style.translate = `0 ${deslocamento}px`;
  }, { passive: true });
}

type DetalhesFoto = {
  data: string;
  ordem: number;
  titulo: string;
  alt: string;
  descricao: string;
};

const detalhesDasFotos: Record<string, DetalhesFoto> = {
  "./fotos/01-nos-dois.jpg": {
    data: "19/12",
    ordem: 1,
    titulo: "Nosso beijo",
    alt: "Marcela e Felipe se beijam em um momento especial.",
    descricao: "Um instante nosso para guardar com carinho.",
  },
  "./fotos/WhatsApp Image 2026-12-24 at 12.27.33 AM.jpeg": {
    data: "19/12",
    ordem: 2,
    titulo: "Nós dois",
    alt: "Marcela e Felipe sorrindo juntos.",
    descricao: "Mais um pedacinho feliz daquele dia.",
  },
  "./fotos/WhatsApp Image 2026-12-24 at 12.27.33 AM (1).jpeg": {
    data: "20/12",
    ordem: 3,
    titulo: "Alvor",
    alt: "Fotografia do poema Alvor, escrito por Felipe Bragança.",
    descricao: "Um poema para guardar o que floresce entre nós.",
  },
  "./fotos/WhatsApp Image 2026-12-28 at 3.13.05 PM.jpeg": {
    data: "28/12",
    ordem: 4,
    titulo: "Nosso jeitinho",
    alt: "Marcela e Felipe fazem careta juntos para a câmera.",
    descricao: "Até as nossas caretas viram lembranças boas.",
  },
  "./fotos/WhatsApp Image 2026-12-28 at 3.13.05 PM (1).jpeg": {
    data: "28/12",
    ordem: 5,
    titulo: "Meu sorriso favorito",
    alt: "Marcela e Felipe sorriem juntos para a câmera.",
    descricao: "Um sorriso seu deixa qualquer dia mais bonito.",
  },
};

const fotos = Object.entries(
  import.meta.glob<string>("./fotos/*.{jpg,jpeg,png,webp,JPG,JPEG,PNG,WEBP}", {
    eager: true,
    query: "?url",
    import: "default",
  }),
).map(([arquivo, url]) => ({
  arquivo,
  url,
  ...(detalhesDasFotos[arquivo] ?? {
    data: "",
    ordem: Number.MAX_SAFE_INTEGER,
    titulo: "Uma lembrança nossa",
    alt: "Uma foto da nossa história.",
    descricao: "Um momento para guardar com carinho.",
  }),
})).sort((a, b) => a.ordem - b.ordem || a.arquivo.localeCompare(b.arquivo, "pt-BR", { numeric: true }));

const $ = <T extends HTMLElement>(selector: string) => document.querySelector<T>(selector)!;

function ler(chave: string): number {
  try {
    const valor = Number(localStorage.getItem(chave));
    return Number.isSafeInteger(valor) && valor >= 0 ? valor : 0;
  } catch {
    return 0;
  }
}

function somar(chave: string): number {
  try {
    const valor = ler(chave) + 1;
    localStorage.setItem(chave, String(valor));
    return valor;
  } catch {
    return 1;
  }
}

$<HTMLImageElement>("#foto-capa").src = capa;

const visitas = somar("visitas");
const visita = $("#visita");
visita.textContent = visitas === 1
  ? "Este é o seu primeiro capítulo aqui."
  : `Você voltou pela ${visitas}ª vez. Obrigado por estar aqui.`;

const recados = [
  "eu também estou sentindo sua falta",
  "queria estar aí agora",
  "guarda um beijo pra mim",
  "você é o meu lugar preferido",
  "me manda mensagem, vai",
  "já já a gente se vê",
  "se eu pudesse, te abraçaria por horas",
  "cada saudade minha encontra você",
  "só de pensar em você, meu dia melhora",
  "você faz até o silêncio ficar bonito",
  "eu escolheria você em todos os caminhos",
  "a distância é pequena perto do que sinto",
  "hoje lembrei de você mais um milhão de vezes",
  "tem lugar pra nós em todos os meus planos",
  "esperando a próxima lembrança contigo",
  "meu coração sabe exatamente onde é sua casa",
  "sua risada é o som que mais quero ouvir",
  "quando você sorri, o mundo fica mais leve",
  "você torna os dias comuns especiais",
  "quero ouvir todas as suas histórias",
  "a saudade prova o quanto você é importante",
  "eu te levaria comigo em todos os lugares",
  "até o tchau fica difícil quando é pra você",
  "nosso amor cabe em todos os pequenos momentos",
  "você é meu pensamento favorito",
  "fico contando os segundos até te ver",
  "seu abraço é o lugar que eu mais gosto",
  "cada mensagem sua ilumina meu dia",
  "o meu melhor plano sempre tem você",
  "amo descobrir a vida ao seu lado",
  "quero guardar um pedido de você em cada estrela",
  "mesmo longe, você está comigo",
  "vocês merece todo o cuidado do mundo",
  "você é a lembrança mais bonita do meu dia",
  "minha vontade é te abraçar sem soltar",
  "te amar é a parte mais fácil da minha vida",
  "quando você voltar, deixei um sorriso esperando",
  "nosso próximo abraço já está sendo sonhado",
  "que saudade dos seus olhos",
  "vem dormir comigo?"
];

const total = $("#total");
const recado = $("#recado");

function mostrarSaudade(valor: number) {
  total.textContent = valor === 0
    ? ""
    : `${valor} ${valor === 1 ? "vez sentida" : "vezes sentidas"}`;
}

mostrarSaudade(ler("saudade"));

function criarPetala(x: number, y: number) {
  if (movimentoReduzido) return;
  const petala = document.createElement("span");
  petala.className = "petala";
  petala.style.left = `${x}px`;
  petala.style.top = `${y}px`;
  petala.style.setProperty("--dx", `${(Math.random() - 0.5) * 220}px`);
  petala.style.setProperty("--dy", `${-100 - Math.random() * 180}px`);
  petala.style.setProperty("--r", `${Math.random() * 360}deg`);
  document.body.append(petala);
  petala.addEventListener("animationend", () => petala.remove());
}

$("#saudade").addEventListener("click", (event) => {
  const valor = somar("saudade");
  mostrarSaudade(valor);
  recado.textContent = recados[(valor - 1) % recados.length];

  const botao = event.currentTarget as HTMLElement;
  botao.classList.remove("pulsando");
  void botao.offsetWidth;
  botao.classList.add("pulsando");
  const retangulo = botao.getBoundingClientRect();
  for (let i = 0; i < 16; i++) {
    criarPetala(retangulo.left + retangulo.width / 2, retangulo.top + retangulo.height / 2);
  }
});

const visor = $<HTMLDialogElement>("#visor");
const fecharVisor = $<HTMLButtonElement>("#fechar-visor");
const imagemVisor = $<HTMLImageElement>("#imagem-visor");
const legendaVisor = $("#visor-titulo");
const dataVisor = $("#visor-data");
const descricaoVisor = $("#visor-descricao");
const contadorVisor = $("#visor-contador");
const botaoAnterior = $<HTMLButtonElement>("#foto-anterior");
const botaoProxima = $<HTMLButtonElement>("#proxima-foto");
let indiceFotoAtual = 0;

function mostrarFoto(indice: number) {
  indiceFotoAtual = (indice + fotos.length) % fotos.length;
  const foto = fotos[indiceFotoAtual];
  imagemVisor.src = foto.url;
  imagemVisor.alt = foto.alt;
  legendaVisor.textContent = foto.titulo;
  dataVisor.textContent = foto.data;
  dataVisor.hidden = !foto.data;
  descricaoVisor.textContent = foto.descricao;
  contadorVisor.textContent = `${indiceFotoAtual + 1} / ${fotos.length}`;
}

function abrirVisor(indice: number) {
  mostrarFoto(indice);
  visor.showModal();
}

const linhaTempo = $<HTMLOListElement>("#linha-tempo");
const continuaLinhaTempo = linhaTempo.querySelector<HTMLElement>(".linha-tempo-continua");
for (const foto of fotos.filter((item) => item.data)) {
  const item = document.createElement("li");
  const botao = document.createElement("button");
  const img = document.createElement("img");
  const ponto = document.createElement("span");
  const data = document.createElement("span");
  const titulo = document.createElement("p");
  const indice = fotos.indexOf(foto);

  item.className = "linha-tempo-item";
  botao.type = "button";
  botao.className = "linha-tempo-foto";
  botao.setAttribute("aria-label", `Abrir ${foto.titulo}, ${foto.data}`);
  img.src = foto.url;
  img.alt = foto.alt;
  img.loading = "lazy";
  botao.append(img);
  botao.addEventListener("click", () => abrirVisor(indice));

  ponto.className = "linha-tempo-ponto";
  ponto.setAttribute("aria-hidden", "true");
  data.className = "linha-tempo-data";
  data.textContent = foto.data;
  titulo.className = "linha-tempo-titulo";
  titulo.textContent = foto.titulo;
  item.append(botao, ponto, data, titulo);
  linhaTempo.insertBefore(item, continuaLinhaTempo);
}

botaoAnterior.addEventListener("click", () => mostrarFoto(indiceFotoAtual - 1));
botaoProxima.addEventListener("click", () => mostrarFoto(indiceFotoAtual + 1));
visor.addEventListener("keydown", (event) => {
  if (event.key === "ArrowLeft") {
    event.preventDefault();
    mostrarFoto(indiceFotoAtual - 1);
  } else if (event.key === "ArrowRight") {
    event.preventDefault();
    mostrarFoto(indiceFotoAtual + 1);
  }
});

let inicioToqueX: number | null = null;
visor.addEventListener("touchstart", (event) => {
  inicioToqueX = event.changedTouches[0]?.clientX ?? null;
}, { passive: true });
visor.addEventListener("touchend", (event) => {
  if (inicioToqueX === null) return;
  const fimToqueX = event.changedTouches[0]?.clientX;
  const deslocamento = fimToqueX === undefined ? 0 : fimToqueX - inicioToqueX;
  inicioToqueX = null;
  if (Math.abs(deslocamento) < 45) return;
  mostrarFoto(indiceFotoAtual + (deslocamento < 0 ? 1 : -1));
}, { passive: true });

fecharVisor.addEventListener("click", () => visor.close());
visor.addEventListener("click", (event) => {
  if (event.target === visor) visor.close();
});

const elementos = document.querySelectorAll<HTMLElement>(".reveal");
if (movimentoReduzido || !("IntersectionObserver" in window)) {
  elementos.forEach((elemento) => elemento.classList.add("visible"));
} else {
  const observer = new IntersectionObserver((entradas) => {
    entradas.forEach((entrada) => {
      if (entrada.isIntersecting) {
        entrada.target.classList.add("visible");
        observer.unobserve(entrada.target);
      }
    });
  }, { threshold: 0.12 });
  elementos.forEach((elemento) => observer.observe(elemento));
}

const ordemRecados = "ordem-recados";

function embaralhar<T>(lista: T[]): T[] {
  const copia = [...lista];
  for (let i = copia.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copia[i], copia[j]] = [copia[j], copia[i]];
  }
  return copia;
}

function lerOrdemRecados(): string[] {
  try {
    const salvo = JSON.parse(localStorage.getItem(ordemRecados) ?? "[]") as unknown;
    if (Array.isArray(salvo)) {
      const valido = salvo.filter((item): item is string => typeof item === "string" && recados.includes(item));
      if (valido.length > 0) return [...new Set(valido)];
    }
  } catch {
    // Se o valor estiver inválido, começa um ciclo novo.
  }
  return embaralhar(recados);
}

let pendentes = lerOrdemRecados();

function proximoRecado(): string {
  if (pendentes.length === 0) pendentes = embaralhar(recados);
  const mensagem = pendentes.shift()!;
  try {
    localStorage.setItem(ordemRecados, JSON.stringify(pendentes));
  } catch {
    // O contador continua funcionando mesmo sem armazenamento persistente.
  }
  return mensagem;
}
