// ============================================================
// CONFIGURAÇÃO DO SITE — edite estes dados com os do MEI
// ============================================================
const CONFIG = {
  // WhatsApp com DDI + DDD, só números. Ex.: "5547999999999"
  whatsapp: "5547989211550",
  // Como o telefone aparece na tela
  phoneDisplay: "(47) 98921-1550",
  // Mensagem inicial ao clicar nos botões de WhatsApp
  defaultMessage: "Olá! Vi o site da Marmitas da Praça e gostaria de pedir uma marmita.",
};

function whatsappLink(message) {
  return `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(message)}`;
}

// Botões de WhatsApp
document.querySelectorAll("[data-whatsapp]").forEach((link) => {
  link.href = whatsappLink(CONFIG.defaultMessage);
});

// Telefone exibido na seção de contato
document.querySelectorAll("[data-phone-display]").forEach((el) => {
  el.textContent = CONFIG.phoneDisplay;
});

// Formulário: monta a mensagem e abre no WhatsApp
const form = document.getElementById("contact-form");
if (form) {
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const data = new FormData(form);
    const message =
      `Olá! Meu nome é ${data.get("nome")}.\n` +
      `Preciso de: ${data.get("servico")}.\n` +
      `${data.get("mensagem") || ""}`.trim();
    window.open(whatsappLink(message), "_blank", "noopener");
  });
}

// Menu mobile
const menuButton = document.querySelector(".menu-button");
const nav = document.querySelector(".main-nav");
if (menuButton && nav) {
  menuButton.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    menuButton.setAttribute("aria-expanded", String(open));
  });
  nav.querySelectorAll("a").forEach((link) =>
    link.addEventListener("click", () => nav.classList.remove("open"))
  );
}

// Ano automático no rodapé
document.getElementById("year").textContent = new Date().getFullYear();
