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

const fotos = Object.entries(
  import.meta.glob<string>("./fotos/*.{jpg,jpeg,png,webp,JPG,JPEG,PNG,WEBP}", {
    eager: true,
    query: "?url",
    import: "default",
  }),
).sort(([a], [b]) => a.localeCompare(b, "pt-BR", { numeric: true }));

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

for (const [, url] of fotos) {
  const botao = document.createElement("button");
  const img = document.createElement("img");
  botao.type = "button";
  botao.setAttribute("aria-label", "Ampliar foto");
  img.src = url;
  img.loading = "lazy";
  img.alt = "Um momento nosso";
  botao.append(img);
  botao.addEventListener("click", () => {
    visor.querySelector("img")!.src = url;
    visor.showModal();
  });
  $("#galeria").append(botao);
}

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
