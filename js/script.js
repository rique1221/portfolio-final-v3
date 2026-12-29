/* ==========================================================
   1. CONTEÚDO (edita aqui)
   ========================================================== */
const frases = ["Henrique Valente", "Come and meet me", "Personal Portfolio"];
const piadas = [
  "It works on my machine.",
  "There are 10 types of people: those who understand binary and those who don't.",
  "It's not a bug, it's a feature.",
  "Why do programmers wear glasses? Because they can't C#."
];

/* ==========================================================
   2. TEMAS: codigo (Terra, o normal), marte e lua!!
   ========================================================== */
const raiz = document.documentElement;

function mudarTema(tema) {
  raiz.dataset.tema = tema;
  document.querySelector("#tema").textContent = "theme: " + ({ codigo: "earth", lua: "moon", marte: "mars" }[tema] || tema);
  try { localStorage.setItem("tema", tema); } catch (e) {}
}

let temaGuardado = "codigo";
try { temaGuardado = localStorage.getItem("tema") || "codigo"; } catch (e) {}
mudarTema(temaGuardado);

/* ==========================================================
   3. COMANDOS DO TERMINAL
   ========================================================== */
const ir = pagina => { location.href = pagina; return "Opening..."; };
const abrir = url => { window.open(url, "_blank", "noopener"); return "Opening in a new tab..."; };

// Jogo de adivinhar o número
let segredo = null, tentativas = 0;

function palpite(n) {
  tentativas++;
  if (n < segredo) return "Higher.";
  if (n > segredo) return "Lower.";
  segredo = null;
  return "You got it in " + tentativas + " attempt(s)!";
}

const comandos = {
  ajuda: () => "Pages:  home, projects, about, contact\nThemes: moon, mars, earth\nFun:    joke, coffee, time, hello, game\nOther:  github, linkedin, clear",

  // Páginas
  home: () => ir("index.html"),
  projects: () => ir("projetos.html"),
  about: () => ir("sobre.html"),
  contact: () => ir("contacto.html"),

  // Temas
  moon: () => { mudarTema("lua"); return "🌕 Moon landing complete."; },
  mars: () => { mudarTema("marte"); return "🔴 Welcome to Mars."; },
  earth: () => { mudarTema("codigo"); return "🌍 Back on Earth."; },

  // Diversão
  joke: () => piadas[Math.floor(Math.random() * piadas.length)],
  coffee: () => "   ( (\n    ) )\n  ........\n  |      |]\n  \\      /\n   `----'\nCoffee served. Happy coding!",
  time: () => "It is " + new Date().toLocaleTimeString("en-GB") + ".",
  hello: () => "Hi! Thanks for visiting my portfolio.",
  game: () => {
    segredo = 1 + Math.floor(Math.random() * 20);
    tentativas = 0;
    return "I'm thinking of a number from 1 to 20. Type your guess.";
  },
  sudo: () => "Nice try. You don't have permission.",

  // Ligações
  github: () => abrir("https://github.com/rique1221"),
  linkedin: () => abrir("https://www.linkedin.com/in/henrique-valente-3864031a1/")
};

/* ==========================================================
   4. TERMINAL
   ========================================================== */
const cmd = document.querySelector("#cmd");
const out = document.querySelector("#out");

function executar(c) {
  out.textContent += "$ " + c + "\n" + responder(c) + "\n";
  out.scrollTop = out.scrollHeight;
}

function responder(c) {
  if (segredo !== null && /^\d+$/.test(c)) return palpite(Number(c));
  if (Object.hasOwn(comandos, c)) return comandos[c]();
  return 'Unknown command. Type "help".';
}

cmd.addEventListener("keydown", e => {
  if (e.key !== "Enter") return;
  const c = cmd.value.trim().toLowerCase();
  cmd.value = "";
  if (!c) return;
  if (c === "clear") { out.textContent = ""; return; }
  executar(c);
});

/* ==========================================================
   5. EFEITO DE ESCRITA (página inicial)
   ========================================================== */
// Efeito de escrita (só na página inicial)
const escrita = document.querySelector("#escrita");
if (escrita && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
  let frase = 0, letras = frases[0].length, aApagar = true;
  function escrever() {
    letras += aApagar ? -1 : 1;
    escrita.textContent = frases[frase].slice(0, letras);
    let espera = aApagar ? 45 : 90;
    if (aApagar && letras === 0) {
      aApagar = false;
      frase = (frase + 1) % frases.length;
      espera = 700; // pausa antes de reescrever
    } else if (!aApagar && letras === frases[frase].length) {
      aApagar = true;
      espera = 3000; // tempo que a frase fica no ecrã
    }
    setTimeout(escrever, espera);
  }
  setTimeout(escrever, 3000);
}

/* ==========================================================
   ALTURA DA LINHA DE COMANDOS (arrastar a barra de cima)
   ========================================================== */
const barra = document.createElement("div");
barra.className = "puxador";
barra.tabIndex = 0;
barra.title = "Drag to make it bigger or smaller";
barra.setAttribute("role", "separator");
barra.setAttribute("aria-label", "Command line height");
document.querySelector(".term").prepend(barra);

const MINIMO = 50;                                               // nunca desaparece
const maximo = () => Math.max(MINIMO, Math.min(300, innerHeight * 0.35)); // nunca fica gigante

function mudarAltura(h) {
  h = Math.round(Math.min(maximo(), Math.max(MINIMO, h)));
  out.style.height = h + "px";
  try { localStorage.setItem("altura", h); } catch (e) {}
}

let alturaGuardada = 130;
try { alturaGuardada = Number(localStorage.getItem("altura")) || 130; } catch (e) {}
mudarAltura(alturaGuardada);

barra.addEventListener("pointerdown", e => {
  e.preventDefault();
  barra.setPointerCapture(e.pointerId);
  const inicioY = e.clientY, inicioH = out.offsetHeight;
  barra.onpointermove = m => mudarAltura(inicioH + inicioY - m.clientY);
});
barra.addEventListener("lostpointercapture", () => { barra.onpointermove = null; });
barra.addEventListener("keydown", e => {
  if (e.key !== "ArrowUp" && e.key !== "ArrowDown") return;
  e.preventDefault();
  mudarAltura(out.offsetHeight + (e.key === "ArrowUp" ? 20 : -20));
});
addEventListener("resize", () => mudarAltura(out.offsetHeight));
