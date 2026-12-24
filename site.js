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
      ["Mínimo 12 unidades", "R$84"],
      ["13–24 unidades", "R$79"],
      ["25–47 unidades", "R$74"],
      ["Acima 48 unidades", "R$69"],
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
      ["Mínimo 12 unidades", "R$84"],
      ["13–24 unidades", "R$79"],
      ["25–47 unidades", "R$74"],
      ["Acima 48 unidades", "R$69"],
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
      ["Mínimo 12 unidades", "R$74"],
      ["13–24 unidades", "R$69"],
      ["25–47 unidades", "R$64"],
      ["Acima 48 unidades", "R$59"],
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
      ["Mínimo 12 unidades", "R$74"],
      ["13–24 unidades", "R$69"],
      ["25–47 unidades", "R$64"],
      ["Acima 48 unidades", "R$59"],
    ],
  },
};

function headerMarkup() {
  const backHref = document.body.dataset.backHref;
  const contactHref = document.body.dataset.contactHref;
  const actionLink = backHref
    ? `<a class="header-action-link" href="${backHref}" aria-label="Voltar ao catálogo"><img src="images/voltar.svg" alt="Voltar" /></a>`
    : contactHref
      ? `<a class="header-action-link" href="${contactHref}" aria-label="Ir para contato"><img src="images/contato.svg" alt="Contato" /></a>`
      : "";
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
      <nav class="main-nav${actionLink ? " has-header-action" : ""}" aria-label="Navegação principal">
        <a class="brand placeholder-link" href="#" aria-label="Mini Merch">
          <img src="images/logo-mini-merch-final.svg" alt="Mini Merch" />
        </a>
        <span class="nav-space" aria-hidden="true"></span>
        ${actionLink}
      </nav>
      <div class="tagline">Vestuário premium em quantidades viáveis para seu negócio</div>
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

function standardFooterMarkup() {
  return `
    <footer class="site-footer">
      <div class="footer-grid">
        <div><strong>Solicite seu orçamento</strong><br />Entre em contato</div>
        <div><strong>Frete grátis</strong><br />Para todo estado<br />de São Paulo</div>
      </div>
      <div class="footer-contacts"><span>19 99881 1307</span><span>contato@minimerch.com.br</span></div>
      <div class="copyright">(C) 2027 Mini Merch. Todos os direitos reservados. <span class="made-by-dive">Made by DIVE</span></div>
    </footer>`;
}

function homeFooterMarkup() {
  return `
    <footer class="site-footer home-footer">
      <div class="home-footer-accent" aria-hidden="true"></div>
      <div class="home-footer-spacer footer-spacer" aria-hidden="true"></div>
      <div class="copyright">(C) 2027 Mini Merch. Todos os direitos reservados. <span class="made-by-dive">Made by DIVE</span></div>
    </footer>`;
}

function contactFooterMarkup() {
  return `
    <footer class="site-footer contact-footer">
      <div class="contact-footer-spacer footer-spacer" aria-hidden="true"></div>
      <div class="copyright">(C) 2027 Mini Merch. Todos os direitos reservados. <span class="made-by-dive">Made by DIVE</span></div>
    </footer>`;
}

function productFooterMarkup() {
  return `
    <footer class="site-footer product-footer">
      <div class="product-footer-grid">
        <div class="product-footer-contact">
          <p>Solicite seu orçamento<br /><strong>Entre em contato</strong></p>
          <div><span>19 99881 1307</span><span>contato@minimerch.com.br</span></div>
        </div>
        <span class="product-footer-space" aria-hidden="true"></span>
        <div class="product-footer-shipping">
          <p><strong>Frete grátis</strong><br />Para todo estado de São Paulo</p>
          <span>Prazo de produção de até 15 dias corridos</span>
        </div>
      </div>
      <div class="product-footer-spacer footer-spacer" aria-hidden="true"></div>
      <div class="copyright">(C) 2027 Mini Merch. Todos os direitos reservados. <span class="made-by-dive">Made by DIVE</span></div>
    </footer>`;
}

function footerMarkup() {
  if (document.body.dataset.productKey) return productFooterMarkup();
  if (document.body.dataset.page === "home") return homeFooterMarkup();
  if (document.body.classList.contains("contact-page")) return contactFooterMarkup();
  return standardFooterMarkup();
}

function productDetailMarkup(product) {
  const imageDescriptions = ["produto de frente", "produto de costas", "modelo de frente", "modelo de costas"];
  const images = [1, 2, 3, 4]
    .map((number, index) => `
      <figure>
        <img src="images/${product.imagePrefix}-${number}.jpg" alt="${product.title} — ${imageDescriptions[index]}" />
      </figure>`)
    .join("");

  const specs = product.specs.map((spec) => `<li>${spec}</li>`).join("");
  const sizes = Object.entries(product.sizes)
    .map(([size, measurements]) => `
      <div>
        <dt>Medidas ${size}</dt>
        <dd>${measurements.join("<br />")}</dd>
      </div>`)
    .join("");
  const prices = product.prices
    .map(([quantity, price]) => `
      <div class="product-price-row">
        <span>${quantity}</span>
        <strong><span>${price}<small>/u</small></span><em>3x sem juros</em></strong>
      </div>`)
    .join("");

  return `
    <section class="product-detail-stage" aria-labelledby="product-title">
      <div class="product-detail-gallery">${images}</div>
      <div class="product-detail-panel">
        <div class="product-detail-heading">
          <h1 id="product-title">${product.title}</h1>
          <p>Liberdade para<br />montar sua grade</p>
          <p>Pedidos e<br />orçamentos<br />somente<br />via WhatsApp</p>
        </div>
        <div class="product-detail-specs">
          <ul>${specs}</ul>
          <dl>${sizes}</dl>
        </div>
        <div class="product-detail-order">
          <div class="product-price-rows">${prices}</div>
          <a class="product-whatsapp-tower" data-whatsapp-product="${product.title}" href="https://wa.me/5519998811307" target="_blank" rel="noopener noreferrer" aria-label="Pedir ${product.title} pelo WhatsApp">
            <img src="images/whatsapp-final.svg" alt="" />
          </a>
        </div>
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

document.querySelectorAll("[data-site-footer]").forEach((element) => {
  element.innerHTML = footerMarkup();
});

document.querySelectorAll("[data-whatsapp-product]").forEach((link) => {
  const product = link.dataset.whatsappProduct;
  const message = `Olá! Gostaria de solicitar um orçamento para ${product}.`;
  link.href = `https://wa.me/5519998811307?text=${encodeURIComponent(message)}`;
});

document.addEventListener("click", (event) => {
  const placeholder = event.target.closest(".placeholder-link");
  if (placeholder) event.preventDefault();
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
      to: "contato@minimerch.com.br",
      su: subject,
      body,
    });
    const emailWindow = window.open(gmailUrl, "_blank");

    if (emailWindow) {
      emailWindow.opener = null;
      return;
    }

    window.location.href = `mailto:contato@minimerch.com.br?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  });
});

const slideshowTimers = new WeakMap();

function startProductSlideshow(card) {
  if (slideshowTimers.has(card)) return;
  const media = card.querySelector("[data-slideshow-prefix]");
  const image = media?.querySelector("img");
  const prefix = media?.dataset.slideshowPrefix;
  if (!image || !prefix) return;

  let frame = 2;
  image.src = `images/${prefix}-${frame}.jpg`;
  const timer = window.setInterval(() => {
    frame = (frame % 4) + 1;
    image.src = `images/${prefix}-${frame}.jpg`;
  }, 1000);
  slideshowTimers.set(card, { timer, image, prefix });
}

function stopProductSlideshow(card) {
  const slideshow = slideshowTimers.get(card);
  if (!slideshow) return;
  window.clearInterval(slideshow.timer);
  slideshow.image.src = `images/${slideshow.prefix}-1.jpg`;
  slideshowTimers.delete(card);
}

document.querySelectorAll(".product-card").forEach((card) => {
  card.querySelectorAll("[data-slideshow-prefix]").forEach((media) => {
    for (let frame = 2; frame <= 4; frame += 1) {
      const image = new Image();
      image.src = `images/${media.dataset.slideshowPrefix}-${frame}.jpg`;
    }
  });

  card.addEventListener("pointerenter", () => startProductSlideshow(card));
  card.addEventListener("pointerleave", () => stopProductSlideshow(card));
  card.addEventListener("focusin", () => startProductSlideshow(card));
  card.addEventListener("focusout", (event) => {
    if (!card.contains(event.relatedTarget)) stopProductSlideshow(card);
  });
});
