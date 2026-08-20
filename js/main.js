const header = document.getElementById("header");
const menuBtn = document.getElementById("menuBtn");
const nav = document.getElementById("nav");
const form = document.getElementById("formAgenda");

const WHATSAPP = "5511980150754";

function onScroll() {
  header.classList.toggle("is-scrolled", window.scrollY > 12);
}

menuBtn.addEventListener("click", () => {
  const open = nav.classList.toggle("is-open");
  menuBtn.setAttribute("aria-expanded", String(open));
  menuBtn.setAttribute("aria-label", open ? "Fechar menu" : "Abrir menu");
});

nav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    nav.classList.remove("is-open");
    menuBtn.setAttribute("aria-expanded", "false");
  });
});

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const data = new FormData(form);
  const nome = String(data.get("nome") || "").trim();
  const servico = String(data.get("servico") || "").trim();
  const quando = String(data.get("quando") || "").trim();

  const linhas = [
    `Olá! Quero agendar na Janis Bull Vila Mariana.`,
    `Nome: ${nome}`,
    `Serviço: ${servico}`,
  ];

  if (quando) {
    linhas.push(`Quando: ${quando}`);
  }

  const url = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(linhas.join("\n"))}`;
  window.open(url, "_blank", "noopener");
});

window.addEventListener("scroll", onScroll, { passive: true });
onScroll();
