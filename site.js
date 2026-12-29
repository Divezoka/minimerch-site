/*
 * --u em px, medido na página. O Safari aplica o zoom duas vezes em font-size
 * quando a unidade vem de vw ou cqw, e o texto estoura a caixa. Em px não.
 * O CSS mantém a versão em cqw para quando este arquivo não carrega.
 */
function syncUnit() {
  const shell = document.querySelector(".page-shell");
  if (!shell) return;

  const ruler = document.createElement("div");
  ruler.style.cssText = "position:absolute;top:0;left:0;width:100%;height:0;visibility:hidden";
  ruler.setAttribute("aria-hidden", "true");
  shell.prepend(ruler);

  const update = () => {
    const width = ruler.getBoundingClientRect().width;
    if (!width) return;
    const root = document.documentElement;
    const artboard = parseFloat(getComputedStyle(root).getPropertyValue("--artboard")) || 1920;
    const unit = `${width / artboard}px`;
    if (root.style.getPropertyValue("--u") !== unit) root.style.setProperty("--u", unit);
  };

  update();
  window.addEventListener("resize", update);
  if ("ResizeObserver" in window) new ResizeObserver(update).observe(ruler);
}

syncUnit();

const products = {
  "oversized-preto": {
    title: "Camiseta oversized preto",
    imagePrefix: "oversized-preto",
    specs: [
      "Malhão rugby 240g",
      "Estampas em silk screen",
      "Costuras rebatidas",
      "Gola com 3 cm",
      "Ribana 2/1 canelada",
      "Etiqueta na gola",
    ],
    sizes: {
      P: ["Comprimento 74 cm", "Tórax 55 cm", "Mangas 24 cm"],
      M: ["Comprimento 76 cm", "Tórax 57 cm", "Mangas 25 cm"],
      G: ["Comprimento 78 cm", "Tórax 58 cm", "Mangas 26 cm"],
      GG: ["Comprimento 80 cm", "Tórax 61 cm", "Mangas 27 cm"],
    },
    prices: [
      ["Mínimo 12 unidades", "R$99"],
      ["13-24 unidades", "R$94"],
      ["25-47 unidades", "R$89"],
      ["Acima 48 unidades", "R$84"],
    ],
  },
  "oversized-off": {
    title: "Camiseta oversized off-white",
    imagePrefix: "oversized-off",
    specs: [
      "Malhão rugby 240g",
      "Estampas em silk screen",
      "Costuras rebatidas",
      "Gola com 3 cm",
      "Ribana 2/1 canelada",
      "Etiqueta na gola",
    ],
    sizes: {
      P: ["Comprimento 74 cm", "Tórax 55 cm", "Mangas 24 cm"],
      M: ["Comprimento 76 cm", "Tórax 57 cm", "Mangas 25 cm"],
      G: ["Comprimento 78 cm", "Tórax 58 cm", "Mangas 26 cm"],
      GG: ["Comprimento 80 cm", "Tórax 61 cm", "Mangas 27 cm"],
    },
    prices: [
      ["Mínimo 12 unidades", "R$99"],
      ["13-24 unidades", "R$94"],
      ["25-47 unidades", "R$89"],
      ["Acima 48 unidades", "R$84"],
    ],
  },
  "regular-preto": {
    title: "Camiseta regular preto",
    imagePrefix: "regular-preto",
    specs: [
      "Meia malha 30.1 165g",
      "Estampas em silk screen",
      "Costuras rebatidas",
      "Gola com 2 cm",
      "Ribana 2/1 canelada",
      "Etiqueta na gola",
    ],
    sizes: {
      P: ["Comprimento 72 cm", "Tórax 53 cm", "Mangas 22 cm"],
      M: ["Comprimento 74 cm", "Tórax 55 cm", "Mangas 23 cm"],
      G: ["Comprimento 76 cm", "Tórax 57 cm", "Mangas 24 cm"],
      GG: ["Comprimento 78 cm", "Tórax 59 cm", "Mangas 25 cm"],
    },
    prices: [
      ["Mínimo 12 unidades", "R$84"],
      ["13-24 unidades", "R$79"],
      ["25-47 unidades", "R$74"],
      ["Acima 48 unidades", "R$69"],
    ],
  },
  "regular-off": {
    title: "Camiseta regular off-white",
    imagePrefix: "regular-off",
    specs: [
      "Meia malha 30.1 165g",
      "Estampas em silk screen",
      "Costuras rebatidas",
      "Gola com 2 cm",
      "Ribana 2/1 canelada",
      "Etiqueta na gola",
    ],
    sizes: {
      P: ["Comprimento 72 cm", "Tórax 53 cm", "Mangas 22 cm"],
      M: ["Comprimento 74 cm", "Tórax 55 cm", "Mangas 23 cm"],
      G: ["Comprimento 76 cm", "Tórax 57 cm", "Mangas 24 cm"],
      GG: ["Comprimento 78 cm", "Tórax 59 cm", "Mangas 25 cm"],
    },
    prices: [
      ["Mínimo 12 unidades", "R$84"],
      ["13-24 unidades", "R$79"],
      ["25-47 unidades", "R$74"],
      ["Acima 48 unidades", "R$69"],
    ],
  },
};

// [arquivo, nome, x, y, largura] dentro da célula de 120 × 120 do Figma
const brands = [
  ["stussy", "Stussy", 15, 30, 90],
  ["carhartt", "Carhartt WIP", 25, 20, 70],
  ["reebok", "Reebok", 15, 37, 90],
  ["diadora", "Diadora", 15, 46, 90],
  ["ellesse", "Ellesse", 25, 33, 75],
  ["olympikus", "Olympikus", 17, 39, 85],
  ["coca-cola", "Coca-Cola", 15, 46, 90],
  ["ballantines", "Ballantine\u2019s", 15, 45, 90],
  ["disney", "Disney", 15, 41, 90],
  ["mtv", "MTV", 25, 38, 70],
  ["hello-kitty", "Hello Kitty", 22, 28, 75],
  ["smiley", "Smiley", 10, 43, 100],
  ["cea", "C&amp;A", 20, 30, 80],
  ["renner", "Renner", 30, 23, 60],
  ["baw", "BAW", 10, 52, 100],
  ["high", "High Company", 15, 44, 90],
  ["cabana", "Cabana Burger", 15, 49, 90],
  ["growth", "Growth", 13, 48, 95],
];

function brandStripMarkup() {
  const cells = brands
    .map(([slug, name, x, y, width]) => `<li class="brand-cell" data-brand="${slug}"><img src="images/logos/${slug}.svg" alt="${name}" style="--x: ${x}; --y: ${y}; --w: ${width}" /></li>`)
    .join("");

  return `<ul class="brand-strip" aria-label="Marcas com que Caiê Perez já colaborou">${cells}</ul>`;
}

function shotMarkup(prefix, frame, alt) {
  const print = prefix.endsWith("-off") ? "estampa-escura" : "estampa-clara";

  return `
    <span class="shot" data-shot="${prefix}-${frame}">
      <picture>
        <source media="(width > 900px)" srcset="${catalogPhotoUrl(prefix, frame, true)}" />
        <img class="shot-photo" src="${catalogPhotoUrl(prefix, frame, false)}" alt="${alt}" />
      </picture>
      <img class="shot-print" src="images/${print}.svg" alt="" />
    </span>`;
}

function headerMarkup() {
  const isContact = document.body.classList.contains("contact-page");
  const isHome = document.body.dataset.page === "home";
  const action = (href, icon, label, className = "") =>
    `<a class="header-action-link ${className}" href="${href}" aria-label="${label}"><img src="images/${icon}.svg" alt="" /></a>`;
  // No Figma, o web tem "Voltar" fora da home e o mobile tem "Contato" em todas as telas.
  const actionLink = isHome
    ? action("/contato", "contato", "Ir para contato")
    : action("/", "voltar", "Voltar ao catálogo", "only-web") +
      (isContact
        ? action("#contato", "contato", "Ir para o formulário de contato", "only-mobile")
        : action("/contato", "contato", "Ir para contato", "only-mobile"));
  const announcementGroup = Array.from(
    { length: 12 },
    () => `<span>Pedidos e orçamentos apenas via WhatsApp</span><b aria-hidden="true">•</b>`,
  ).join("");

  return `
    <header class="site-header">
      <div class="announcement" aria-label="Pedidos e orçamentos apenas via WhatsApp">
        <div class="announcement-track" aria-hidden="true">
          <div class="announcement-group">${announcementGroup}</div>
          <div class="announcement-group">${announcementGroup}</div>
        </div>
      </div>
      <nav class="main-nav" aria-label="Navegação principal">
        <a class="brand" href="/" aria-label="Mini Merch — início">
          <img src="images/logo-mini-merch-final.svg" alt="Mini Merch" />
        </a>
        <span class="nav-space" aria-hidden="true"></span>
        ${actionLink}
      </nav>
      <div class="tagline">Camisetas premium em quantidades viáveis para seu negócio</div>
    </header>`;
}

function syncAnnouncementMarquee(header) {
  const track = header.querySelector(".announcement-track");
  if (!track) return;

  const duration = 60000;
  const storageKey = "mini-merch-announcement-started-at";
  let startedAt = Date.now();

  try {
    const savedStart = Number(sessionStorage.getItem(storageKey));
    if (Number.isFinite(savedStart) && savedStart > 0 && savedStart <= startedAt) {
      startedAt = savedStart;
    } else {
      sessionStorage.setItem(storageKey, String(startedAt));
    }
  } catch {
    // The marquee still works normally if storage is unavailable.
  }

  const elapsed = (Date.now() - startedAt) % duration;
  track.style.animationDelay = `-${elapsed}ms`;
}

function footerMarkup() {
  const kind = document.body.dataset.productKey
    ? "product"
    : document.body.dataset.page === "home"
      ? "home"
      : "contact";
  const accent = kind === "home" ? `<div class="home-footer-accent" aria-hidden="true"></div>` : "";

  return `
    <footer class="site-footer ${kind}-footer">
      ${accent}
      <div class="footer-spacer" aria-hidden="true"></div>
      <div class="product-footer-grid ${kind}-footer-grid">
        <div class="product-footer-contact">
          <p>Solicite seu orçamento<br /><strong>Entre em contato</strong></p>
          <div><span>19 99881 1307</span><span>minimerch@icloud.com</span></div>
        </div>
        <div class="product-footer-space" aria-hidden="true"></div>
        <div class="product-footer-shipping">
          <p><strong>Frete grátis</strong><br />Para todo estado de São Paulo</p>
          <span>Prazo de produção de até 15 dias corridos</span>
        </div>
      </div>
      <div class="copyright"><span class="copyright-text">(C) 2027 Mini Merch. Todos os direitos reservados.<span class="made-by-dive">MADE BY DIVE!</span></span></div>
    </footer>`;
}

function productDetailMarkup(product) {
  const imageDescriptions = ["produto de frente", "produto de costas", "modelo de frente", "modelo de costas"];
  const images = [1, 2, 3, 4]
    .map((frame, index) => `<figure>${shotMarkup(product.imagePrefix, frame, `${product.title} — ${imageDescriptions[index]}`)}</figure>`)
    .join("");
  const spec = (text) => `<li>${text.replace("Estampas em silk", `Estampas <span class="only-web">em </span>silk`)}</li>`;
  const specs = [product.specs.slice(0, 3), product.specs.slice(3)]
    .map((group) => `<ul>${group.map(spec).join("")}</ul>`)
    .join("");
  const sizes = Object.entries(product.sizes)
    .map(([size, measurements]) => `<div><dt>Medidas ${size}</dt><dd>${measurements.join("<br />")}</dd></div>`)
    .join("");
  // No mobile a faixa quebra em duas linhas: "Mínimo / 12 unidades", "13-24 / unidades".
  const quantityMarkup = (quantity) => {
    const cut = quantity.startsWith("Mínimo") ? quantity.indexOf(" ") : quantity.lastIndexOf(" ");
    return `${quantity.slice(0, cut)} <br class="only-mobile" />${quantity.slice(cut + 1)}`;
  };
  const prices = product.prices
    .map(([quantity, price]) => `
      <div class="product-price-row">
        <span>${quantityMarkup(quantity)}</span>
        <strong>${price}/u<br />3x sem juros</strong>
      </div>`)
    .join("");

  return `
    <section class="hero detail-hero" aria-hidden="true">
      <div class="hero-copy"><img src="images/eleve-4-linhas.svg" alt="" /></div>
    </section>
    <section class="product-detail-stage" aria-labelledby="product-title">
      <div class="product-detail-gallery">${images}</div>
      <div class="product-detail-panel">
        <h1 class="pd-title" id="product-title">${product.title}</h1>
        <div class="pd-fabric">${specs}</div>
        <a class="pd-whatsapp" data-whatsapp-product="${product.title}" href="https://wa.me/5519998811307" target="_blank" rel="noopener noreferrer" aria-label="Pedir ${product.title} pelo WhatsApp">
          <img src="images/whatsapp-final.svg" alt="" />
        </a>
        <p class="pd-whatsapp-note only-mobile">Pedidos e<br />orçamentos<br />somente<br />via WhatsApp</p>
        <p class="pd-grade">Liberdade para <br class="only-web" /><strong>montar sua grade</strong></p>
        <div class="pd-prices">${prices}</div>
        <div class="pd-artwrap">
          <p class="pd-art"><strong>Elaboramos estampas <br class="only-web" />com seu branding</strong></p>
          <p class="pd-art-note">O design da estampa já <br class="only-web" />está incluso <br class="only-mobile" />no valor</p>
        </div>
        <div class="pd-sizes"><dl>${sizes}</dl></div>
      </div>
    </section>
    <section class="product-detail-spacer" aria-hidden="true"></section>`;
}

document.querySelectorAll("[data-site-header]").forEach((element) => {
  element.innerHTML = headerMarkup();
  syncAnnouncementMarquee(element);
});

document.querySelectorAll("[data-product-detail]").forEach((element) => {
  const product = products[document.body.dataset.productKey];
  if (product) element.innerHTML = productDetailMarkup(product);
});

document.querySelectorAll("[data-brand-strip]").forEach((element) => {
  element.innerHTML = brandStripMarkup();
});

document.querySelectorAll("[data-site-footer]").forEach((element) => {
  element.innerHTML = footerMarkup();
});

document.querySelectorAll("[data-whatsapp-product]").forEach((link) => {
  const product = link.dataset.whatsappProduct;
  const message = `Olá! Gostaria de solicitar um orçamento para ${product}.`;
  link.href = `https://wa.me/5519998811307?text=${encodeURIComponent(message)}`;
});

document.querySelectorAll("[data-contact-form]").forEach((form) => {
  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const data = new FormData(form);
    const name = data.get("name").trim();
    const email = data.get("email").trim();
    const phone = data.get("phone").trim();
    const message = data.get("message").trim();
    const subject = `Orçamento Mini Merch — ${name}`;
    const body = [
      "Olá, Mini Merch!",
      "",
      "Gostaria de solicitar um orçamento.",
      "",
      `Nome: ${name}`,
      `Email para retorno: ${email}`,
      `Telefone: ${phone}`,
      "",
      "Mensagem:",
      message,
    ].join("\n");
    const gmailUrl = new URL("https://mail.google.com/mail/");
    gmailUrl.search = new URLSearchParams({
      view: "cm",
      fs: "1",
      to: "minimerch@icloud.com",
      su: subject,
      body,
    });
    const emailWindow = window.open(gmailUrl, "_blank");

    if (emailWindow) {
      emailWindow.opener = null;
      return;
    }

    window.location.href = `mailto:minimerch@icloud.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  });
});

// Os exemplos dos campos são diferentes no web e no mobile do Figma.
const mobileLayout = window.matchMedia("(max-width: 900px)");
function syncPlaceholders() {
  document.querySelectorAll("[data-placeholder-mobile]").forEach((field) => {
    field.dataset.placeholderWeb ??= field.placeholder;
    field.placeholder = mobileLayout.matches ? field.dataset.placeholderMobile : field.dataset.placeholderWeb;
  });
}
mobileLayout.addEventListener("change", syncPlaceholders);
syncPlaceholders();

const slideshowTimers = new WeakMap();

function catalogPhotoUrl(prefix, frame, desktop) {
  return `images/${desktop ? "catalog-desktop/" : ""}${prefix}-${frame}.webp`;
}

function showFrame(shot, prefix, frame) {
  const desktopSource = shot.querySelector("picture source");
  if (desktopSource) desktopSource.srcset = catalogPhotoUrl(prefix, frame, true);
  shot.querySelector(".shot-photo").src = catalogPhotoUrl(prefix, frame, false);
  shot.dataset.shot = `${prefix}-${frame}`;
}

function startProductSlideshow(card) {
  if (slideshowTimers.has(card)) return;
  const media = card.querySelector("[data-slideshow-prefix]");
  const shot = media?.querySelector(".shot");
  const prefix = media?.dataset.slideshowPrefix;
  if (!shot || !prefix) return;

  let frame = 2;
  showFrame(shot, prefix, frame);
  const timer = window.setInterval(() => {
    frame = (frame % 4) + 1;
    showFrame(shot, prefix, frame);
  }, 1000);
  slideshowTimers.set(card, { timer, shot, prefix });
}

function stopProductSlideshow(card) {
  const slideshow = slideshowTimers.get(card);
  if (!slideshow) return;
  window.clearInterval(slideshow.timer);
  showFrame(slideshow.shot, slideshow.prefix, 1);
  slideshowTimers.delete(card);
}

document.querySelectorAll(".product-card").forEach((card) => {
  card.querySelectorAll("[data-slideshow-prefix]").forEach((media) => {
    const desktop = !mobileLayout.matches && media.querySelector("picture source");
    for (let frame = 2; frame <= 4; frame += 1) {
      const image = new Image();
      image.src = catalogPhotoUrl(media.dataset.slideshowPrefix, frame, desktop);
    }
  });

  card.addEventListener("pointerenter", () => startProductSlideshow(card));
  card.addEventListener("pointerleave", () => stopProductSlideshow(card));
  card.addEventListener("focusin", () => startProductSlideshow(card));
  card.addEventListener("focusout", (event) => {
    if (!card.contains(event.relatedTarget)) stopProductSlideshow(card);
  });
});
