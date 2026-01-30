// ======================================================
// WEBMIC STUDIO – HOME (Portfolio + Modal + Contact Form)
// ======================================================

const WHATSAPP_NUMBER = "5491127887082"; // <-- CAMBIAR
const IG_URL = "https://www.instagram.com/webmic/";

// Mensaje base para el FAB
const WHATSAPP_MSG =
  "Hola WebMic! Quiero info.\n\n" +
  "Tipo: {tipo}\n" +
  "Fecha: {fecha}\n" +
  "Referencia: {estilo}\n" +
  "Mensaje: {msg}";

const $ = (s) => document.querySelector(s);
const $$ = (s) => Array.from(document.querySelectorAll(s));

function waLink(text) {
  return `https://api.whatsapp.com/send?phone=${WHATSAPP_NUMBER}&text=${encodeURIComponent(
    text
  )}`;
}

function badge(label) {
  return `<span class="badge">${label}</span>`;
}

function norm(str) {
  return (str || "")
    .toString()
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
}

// ======================================================
// DATA
// - categoria define en qué solapa aparece
// - isService true => estilo distinto (community/web)
// ======================================================
const ITEMS = [
  // ===================== 15 AÑOS =====================
  {
    id: "15-glitter-silver",
    titulo: "15 • Glitter Silver",
    categoria: "quince",
    tags: ["glitter", "plateado", "música"],
    descripcion: "Brillos + cuenta regresiva + mapa + confirmación por WhatsApp.",
    url: "https://micaelarombola.github.io/webmic-demos/15-Glitter/",
    image: "assets/covers/Cover-glitter2.jpg",
  },
  {
    id: "15-glitter-lila",
    titulo: "15 • Glitter Lila",
    categoria: "quince",
    tags: ["glitter", "lila", "brillos"],
    descripcion: "Glitter suave lila + galería + RSVP por WhatsApp.",
    url: "https://micaelarombola.github.io/webmic-demos/15-glitter-lila/",
    image: "assets/covers/Glitter-lila.png",
  },
  {
    id: "15-glitter-rose",
    titulo: "15 • Glitter Rose",
    categoria: "quince",
    tags: ["glitter", "rose", "romántico"],
    descripcion: "Rosa viejo con brillos + secciones delicadas.",
    url: "https://micaelarombola.github.io/webmic-demos/15-Glitter-Rose/",
    image: "assets/covers/Glitter-Rose.png",
  },
  {
    id: "15-black-gold",
    titulo: "15 • Black & Gold",
    categoria: "quince",
    tags: ["black", "gold", "premium"],
    descripcion: "Negro elegante + detalles dorados + look moderno.",
    url: "https://micaelarombola.github.io/webmic-demos/15-black-gold/",
    image: "assets/covers/15-Black&Gold.png",
  },
  {
    id: "15-minimal-white",
    titulo: "15 • Minimal White",
    categoria: "quince",
    tags: ["minimal", "blanco", "limpio"],
    descripcion: "Diseño limpio, minimal, con foco en la info.",
    url: "https://micaelarombola.github.io/webmic-demos/15-Minimal-White/",
    image: "assets/covers/cover-white.png",
  },
  {
    id: "15-floral-pastel",
    titulo: "15 • Floral Pastel",
    categoria: "quince",
    tags: ["flores", "pastel", "delicado"],
    descripcion: "Flores acuarela + paleta pastel + secciones suaves.",
    url: "https://micaelarombola.github.io/webmic-demos/15-Floral-pastel/",
    image: "assets/covers/cover-floral.png",
  },
  {
    id: "15-boho-nude",
    titulo: "15 • Boho Nude",
    categoria: "quince",
    tags: ["boho", "nude", "tierra"],
    descripcion: "Boho cálido con tonos nude + mapa destacado.",
    url: "https://micaelarombola.github.io/webmic-demos/Boho-nude/",
    image: "assets/covers/cover-boho.png",
  },
  {
    id: "15-neon-night",
    titulo: "15 • Neon Night",
    categoria: "quince",
    tags: ["neon", "fiesta", "noche"],
    descripcion: "Estilo nocturno vibrante, ideal para fiesta.",
    url: "https://micaelarombola.github.io/webmic-demos/15-Neon-night/",
    image: "assets/covers/cover-neon.png",
  },
  {
    id: "15-princess-glam",
    titulo: "15 • Princess Glam",
    categoria: "quince",
    tags: ["glam", "princess", "brillos"],
    descripcion: "Glam romántico con botones grandes y galería.",
    url: "https://micaelarombola.github.io/webmic-demos/15-Princess-Glam/",
    image: "assets/covers/cover-princess.png",
  },
  {
    id: "15-blue-ice",
    titulo: "15 • Blue Ice",
    categoria: "quince",
    tags: ["celeste", "hielo", "elegante"],
    descripcion: "Celeste hielo + detalles sutiles + muy fino.",
    url: "https://micaelarombola.github.io/webmic-demos/15-Blue-ice/",
    image: "assets/covers/cover-blue.png",
  },
  {
    id: "15-red-gala",
    titulo: "15 • Red Gala",
    categoria: "quince",
    tags: ["rojo", "gala", "impacto"],
    descripcion: "Rojo gala con secciones marcadas y alto impacto.",
    url: "https://micaelarombola.github.io/webmic-demos/15-Red-gala/",
    image: "assets/covers/cover-red.png",
  },
  {
    id: "15-sage-green",
    titulo: "15 • Sage Green",
    categoria: "quince",
    tags: ["verde", "sage", "natural"],
    descripcion: "Verde sage natural con estética moderna.",
    url: "https://micaelarombola.github.io/webmic-demos/15-Sagre-green/",
    image: "assets/covers/cover-sage.png",
  },

  // ===================== BODAS =====================
  {
    id: "boda-minimal",
    titulo: "Boda • Minimal Chic",
    categoria: "boda",
    tags: ["minimal", "elegante", "blanco"],
    descripcion: "Limpio y premium. Ideal para bodas íntimas.",
    url: "https://micaelarombola.github.io/webmic-demos/Boda-minimal-chick/",
    image: "assets/covers/boda-minimal-chick.png",
  },
  {
    id: "boda-olivo",
    titulo: "Boda • Olivo & Lino",
    categoria: "boda",
    tags: ["olivo", "verde", "natural"],
    descripcion:
      "Estilo botánico, delicado y moderno. Perfecta para bodas al aire libre.",
    url: "https://micaelarombola.github.io/webmic-demos/Boda-Olivo-lino/",
    image: "assets/covers/cover-olivo.png",
  },
  {
    id: "boda-black-tie",
    titulo: "Boda • Black Tie",
    categoria: "boda",
    tags: ["black", "gold", "lujo"],
    descripcion: "Negro + dorado, muy elegante y con look de evento premium.",
    url: "https://micaelarombola.github.io/webmic-demos/Boda-Black-time/",
    image: "assets/covers/cover-blacktime.png",
  },
  {
    id: "boda-boho",
    titulo: "Boda • Boho Terracota",
    categoria: "boda",
    tags: ["boho", "terracota", "tierra"],
    descripcion: "Tonos cálidos, estética boho y secciones suaves.",
    url: "https://micaelarombola.github.io/webmic-demos/Boda-Boho-terracota/",
    image: "assets/covers/cover-bohoterracota.png",
  },
  {
    id: "boda-floral",
    titulo: "Boda • Floral Romántica",
    categoria: "boda",
    tags: ["flores", "romántico", "pastel"],
    descripcion: "Flores, paleta pastel y vibe romántica.",
    url: "https://micaelarombola.github.io/webmic-demos/Boda-Floral-romantica/",
    image: "assets/covers/cover-floral-romant.png",
  },
  {
    id: "boda-playa",
    titulo: "Boda • Beach Sunset",
    categoria: "boda",
    tags: ["playa", "sunset", "relax"],
    descripcion: "Ideal para casamientos en playa o destino. Súper fresca.",
    url: "https://micaelarombola.github.io/webmic-demos/Boda-Beach-sunset/",
    image: "assets/covers/cover-beach.png",
  },
  {
    id: "boda-civil",
    titulo: "Boda • Civil + Fiesta",
    categoria: "boda",
    tags: ["civil", "fiesta", "itinerario"],
    descripcion:
      "Pensada para dos eventos: civil + fiesta, con cronograma claro.",
    url: "https://micaelarombola.github.io/webmic-demos/Boda-civil-fiesta/",
    image: "assets/covers/cover-civil-fiesta.png",
  },
  {
    id: "boda-vintage",
    titulo: "Boda • Vintage Carta",
    categoria: "boda",
    tags: ["vintage", "carta", "clásico"],
    descripcion: "Tipografía elegante + estética de carta antigua.",
    url: "https://micaelarombola.github.io/webmic-demos/Boda-Vintage-carta/",
    image: "assets/covers/cover-vintage.png",
  },

  // ===================== CUMPLEAÑOS =====================
  {
    id: "cumple-minimal",
    titulo: "Cumple • Minimal",
    categoria: "cumple",
    tags: ["minimal", "moderno", "limpio"],
    descripcion: "Cumple para adultos con estilo sobrio.",
    url: "https://micaelarombola.github.io/webmic-demos/Cumplea%C3%B1os/",
    image: "assets/covers/cover-cumple21.png",
  },
  {
    id: "cumple-infantil",
    titulo: "Cumple • Infantil",
    categoria: "cumple",
    tags: ["infantil", "color", "divertido"],
    descripcion: "Cumple infantil con diseño alegre y secciones claras.",
    url: "https://micaelarombola.github.io/webmic-demos/Cumple-infantil/",
    image: "assets/covers/cover-cumpleinfan.png",
  },

  // ===================== OTROS =====================
  {
    id: "bautismo",
    titulo: "Bautismo",
    categoria: "otros",
    tags: ["delicado", "religioso", "familia"],
    descripcion:
      "Invitación de bautismo con animaciones, secciones y RSVP por WhatsApp.",
    url: "https://micaelarombola.github.io/webmic-demos/Bautismo/",
    image: "assets/covers/cover-bautismo.png",
  },
  {
    id: "comunion",
    titulo: "Comunión",
    categoria: "otros",
    tags: ["gold", "elegante", "religioso"],
    descripcion:
      "Comunión estilo dorado premium, cuenta regresiva, alias y confirmación.",
    url: "https://micaelarombola.github.io/webmic-demos/Comunion/",
    image: "assets/covers/cover-comunion.png",
  },

  // ===================== ✅ COMMUNITY (TUS CUENTAS) =====================
  {
    id: "cm-lookea",
    titulo: "@lookeaoficial",
    categoria: "community",
    tags: ["diseño", "toldos", "rollers", "marca"],
    descripcion:
      "Gestión de contenido y estética para marca de diseño/instalación. Feed + stories + estrategia.",
    url: "https://www.instagram.com/lookeaoficial/",
    image: "assets/covers/lookea.png",
    isService: true,
  },
  {
    id: "cm-tranqui",
    titulo: "@tranquiporelmundo",
    categoria: "community",
    tags: ["viajes", "seguros", "contenido", "comunidad"],
    descripcion:
      "Plan de contenidos + copies + piezas para comunicar viajes y asistencia al viajero.",
    url: "https://www.instagram.com/tranquiporelmundo/",
    image: "assets/covers/tranquiporelmundo.png",
    isService: true,
  },
  {
    id: "cm-jm",
    titulo: "@jmdulzuras.19",
    categoria: "community",
    tags: ["comida", "emprendimiento", "ventas", "contenido"],
    descripcion:
      "Contenido para emprendimiento gastronómico: piezas promocionales, stories y orden visual.",
    url: "https://www.instagram.com/jmdulzuras.19/",
    image: "assets/covers/jmdulzuras.png",
    isService: true,
  },

  // ===================== ✅ DESARROLLO WEB (TUS PROYECTOS) =====================
  {
    id: "web-proyecto-final-rombola",
    titulo: "Proyecto Final • Rombola",
    categoria: "web",
    tags: ["landing", "proyecto", "web"],
    descripcion: "Sitio/landing completa. Diseño y estructura general.",
    url: "https://micaelarombola.github.io/Proyectofinal-Rombola/",
    image: "assets/covers/Lauraferro.png",
    isService: true,
  },
  {
    id: "web-ncfotos",
    titulo: "NC Fotos",
    categoria: "web",
    tags: ["portfolio", "fotografía", "galería"],
    descripcion: "Portfolio de fotografía con secciones y estética visual.",
    url: "https://micaelarombola.github.io/NCfotos/",
    image: "assets/covers/Nc.png",
    isService: true,
  },
  {
    id: "web-beautycenter",
    titulo: "Beauty Center MR",
    categoria: "web",
    tags: ["beauty", "landing", "turnos"],
    descripcion: "Landing para centro de estética. Presentación de servicios y contacto.",
    url: "https://micaelarombola.github.io/Beautycenter.mr/",
    image: "assets/covers/Beauty.png",
    isService: true,
  },
  {
    id: "web-proyecto-final-romboll",
    titulo: "Proyecto Final • Rombol (Alt)",
    categoria: "web",
    tags: ["proyecto", "web", "versión"],
    descripcion: "Versión alternativa del proyecto final.",
    url: "https://micaelarombola.github.io/proyectofinal-Rombol-/",
    image: "assets/covers/materias.png",
    isService: true,
  },
];

// ======================================================
// Elements
// ======================================================
const grid = $("#grid");
const empty = $("#empty");
const q = $("#q");

const modal = $("#modal");
const modalTitle = $("#modalTitle");
const modalDesc = $("#modalDesc");
const modalLink = $("#modalLink");
const modalTags = $("#modalTags");
const modalCat = $("#modalCat");
const copyBtn = $("#copyBtn");

const modelBtns = $$(".modelbtn");
const fabWa = $("#fabWa");

// ======================================================
// State
// ======================================================
let state = {
  model: "quince",
  query: "",
};

// ======================================================
// Filter
// ======================================================
function matches(item) {
  const byModel = item.categoria === state.model;

  const text = norm(
    `${item.titulo} ${(item.tags || []).join(" ")} ${item.descripcion || ""}`
  );

  const byQuery = !state.query || text.includes(norm(state.query));
  return byModel && byQuery;
}

// ======================================================
// Card template
// ======================================================
function card(item) {
  const tags = (item.tags || []).slice(0, 3).map(badge).join("");
  const bg = item.image
    ? `style="background-image:url('${item.image.replace(/\\/g, "/")}')"`
    : "";
  const isServiceClass = item.isService ? "is-service" : "";

  const primaryText =
    item.categoria === "community" || item.categoria === "web" ? "Abrir" : "Ver demo";

  return `
    <article class="card ${isServiceClass}">
      <div class="thumb" ${bg}></div>

      <div class="card__body">
        <h3>${item.titulo}</h3>
        <div class="meta">
          ${badge(item.categoria.toUpperCase())}
          ${tags}
        </div>
        <p class="muted" style="margin:0; line-height:1.6">${item.descripcion || ""}</p>
      </div>

      <div class="card__actions">
        <a class="btn btn--primary" href="${item.url}" target="_blank" rel="noreferrer">${primaryText}</a>
        <button class="btn btn--ghost" data-open="${item.id}" type="button">Ver más</button>
      </div>
    </article>
  `;
}

// ======================================================
// Render
// ======================================================
function render() {
  if (!grid) return;

  const items = ITEMS.filter(matches);
  grid.innerHTML = items.map(card).join("");

  if (empty) empty.hidden = items.length !== 0;

  $$("[data-open]").forEach((btn) => {
    btn.addEventListener("click", () => openModal(btn.getAttribute("data-open")));
  });
}

// ======================================================
// Model buttons
// ======================================================
modelBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    modelBtns.forEach((b) => b.classList.remove("is-active"));
    btn.classList.add("is-active");

    state.model = btn.dataset.model;
    state.query = "";
    if (q) q.value = "";
    render();
  });
});

// ======================================================
// Search
// ======================================================
q?.addEventListener("input", () => {
  state.query = q.value.trim();
  render();
});

// ======================================================
// Modal
// ======================================================
function openModal(id) {
  const item = ITEMS.find((x) => x.id === id);
  if (!item) return;

  modalTitle.textContent = item.titulo;
  modalDesc.textContent = item.descripcion || "";
  modalLink.href = item.url;

  modalTags.innerHTML = (item.tags || []).map(badge).join("");
  modalCat.textContent = item.categoria.toUpperCase();

  copyBtn.onclick = async () => {
    try {
      await navigator.clipboard.writeText(item.url);
      copyBtn.textContent = "¡Copiado!";
      setTimeout(() => (copyBtn.textContent = "Copiar link"), 900);
    } catch {
      alert("No pude copiar. Copialo manualmente: " + item.url);
    }
  };

  modal.hidden = false;
  document.body.style.overflow = "hidden";
}

function closeModal() {
  modal.hidden = true;
  document.body.style.overflow = "";
}

modal?.addEventListener("click", (e) => {
  if (e.target.dataset.close) closeModal();
});

document.addEventListener("keydown", (e) => {
  if (!modal?.hidden && e.key === "Escape") closeModal();
});

// ======================================================
// WhatsApp FAB default
// ======================================================
function setDefaultWA() {
  if (!fabWa) return;

  const msg = WHATSAPP_MSG
    .replace("{tipo}", "—")
    .replace("{fecha}", "—")
    .replace("{estilo}", "—")
    .replace("{msg}", "Hola! Quiero info 🙂");

  fabWa.href = waLink(msg);
}
setDefaultWA();

// ======================================================
// Footer + IG
// ======================================================
$("#year") && ($("#year").textContent = new Date().getFullYear());
$("#igBtn") && ($("#igBtn").href = IG_URL);

// ======================================================
// INIT Portfolio
// ======================================================
render();

// ======================================================
// FORM DINÁMICO REAL (cambia campos mientras cambiás el select)
// Requiere: <div id="formFields"></div> dentro del form
// ======================================================
const leadForm = document.querySelector("#leadForm");
const formFields = document.querySelector("#formFields");
const helpTextEl = document.querySelector("#helpText");

if (leadForm && formFields) {
  const FORM_MAP = {
    "Invitación Web": {
      help: "Al enviar, se abre WhatsApp con el mensaje listo 🙂",
      fields: [
        {
          id: "eventType",
          type: "select",
          label: "¿Qué necesitás?",
          options: ["Invitación Web", "Community Manager", "Desarrollo Web"],
        },
        { id: "eventDate", type: "date", label: "Fecha del evento", placeholder: "" },
        {
          id: "eventStyle",
          type: "text",
          label: "Referencia / estilo",
          placeholder: "Ej: 15 • Glitter Silver / Boda Olivo & Lino…",
        },
        {
          id: "eventMsg",
          type: "textarea",
          label: "Mensaje",
          placeholder:
            "Ej: Quiero portada con foto + cuenta regresiva + mapa + galería…",
        },
      ],
      buildMsg: (v) =>
        "Hola WebMic! Quiero info para una invitación web ✨\n\n" +
        `Servicio: Invitación Web\n` +
        `Fecha del evento: ${v.eventDate || "—"}\n` +
        `Referencia/estilo: ${v.eventStyle || "—"}\n` +
        `Mensaje: ${v.eventMsg || "—"}`,
    },

    "Community Manager": {
      help: "Tip: pasanos tu @ + rubro y te armamos una propuesta 🙂",
      fields: [
        {
          id: "eventType",
          type: "select",
          label: "¿Qué necesitás?",
          options: ["Invitación Web", "Community Manager", "Desarrollo Web"],
        },
        {
          id: "eventRubro",
          type: "text",
          label: "Rubro / tipo de cuenta",
          placeholder: "Ej: estética / viajes / comida / marca personal…",
        },
        {
          id: "eventIG",
          type: "text",
          label: "Instagram",
          placeholder: "Ej: @tuinstagram o link del perfil",
        },
        {
          id: "eventContact",
          type: "text",
          label: "Teléfono o email",
          placeholder: "+54 11 1234-5678 / mail@dominio.com",
        },
        {
          id: "eventMsg",
          type: "textarea",
          label: "Mensaje",
          placeholder:
            "Ej: Quiero calendario mensual + diseño feed + stories + copies…",
        },
      ],
      buildMsg: (v) =>
        "Hola WebMic! Quiero info de Community Manager 📲\n\n" +
        `Servicio: Community Manager\n` +
        `Rubro: ${v.eventRubro || "—"}\n` +
        `Instagram: ${v.eventIG || "—"}\n` +
        `Contacto: ${v.eventContact || "—"}\n` +
        `Mensaje: ${v.eventMsg || "—"}`,
    },

    "Desarrollo Web": {
      help: "Tip: pasanos links de referencia y te pasamos una propuesta 😄",
      fields: [
        {
          id: "eventType",
          type: "select",
          label: "¿Qué necesitás?",
          options: ["Invitación Web", "Community Manager", "Desarrollo Web"],
        },
        {
          id: "eventRubro",
          type: "text",
          label: "Rubro del proyecto",
          placeholder: "Ej: centro de estética / fotógrafo / agencia / tienda…",
        },
        {
          id: "eventDesign",
          type: "text",
          label: "Diseño / referencias",
          placeholder: "Ej: minimal, elegante, colores, web ejemplo (link)…",
        },
        {
          id: "eventContact",
          type: "text",
          label: "Teléfono o email",
          placeholder: "+54 11 1234-5678 / mail@dominio.com",
        },
        {
          id: "eventMsg",
          type: "textarea",
          label: "Mensaje",
          placeholder:
            "Ej: Necesito landing con secciones, botón WhatsApp, formulario, etc…",
        },
      ],
      buildMsg: (v) =>
        "Hola WebMic! Quiero info para Desarrollo Web 🌐\n\n" +
        `Servicio: Desarrollo Web\n` +
        `Rubro: ${v.eventRubro || "—"}\n` +
        `Diseño / referencias: ${v.eventDesign || "—"}\n` +
        `Contacto: ${v.eventContact || "—"}\n` +
        `Mensaje: ${v.eventMsg || "—"}`,
    },
  };

  let currentFormType = "Invitación Web";

  function fieldHTML(f) {
    if (f.type === "select") {
      const opts = f.options
        .map(
          (o) =>
            `<option value="${o}" ${o === currentFormType ? "selected" : ""}>${o}</option>`
        )
        .join("");
      return `
        <label for="${f.id}">${f.label}</label>
        <select id="${f.id}" required>${opts}</select>
      `;
    }
    if (f.type === "textarea") {
      return `
        <label for="${f.id}">${f.label}</label>
        <textarea id="${f.id}" rows="4" placeholder="${f.placeholder || ""}"></textarea>
      `;
    }
    return `
      <label for="${f.id}">${f.label}</label>
      <input id="${f.id}" type="${f.type}" placeholder="${f.placeholder || ""}" />
    `;
  }

  function renderLeadForm(type) {
    currentFormType = type;
    const config = FORM_MAP[type];

    formFields.innerHTML = config.fields.map(fieldHTML).join("");
    if (helpTextEl) helpTextEl.textContent = config.help;

    // Re-bind del select (se vuelve a crear)
    const sel = document.querySelector("#eventType");
    if (sel) {
      sel.addEventListener("change", (e) => renderLeadForm(e.target.value));
    }
  }

  function getLeadValues() {
    const inputs = leadForm.querySelectorAll("input, textarea, select");
    const v = {};
    inputs.forEach((el) => (v[el.id] = (el.value || "").trim()));
    return v;
  }

  // Submit -> WhatsApp
  leadForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const values = getLeadValues();
    const msg = FORM_MAP[currentFormType].buildMsg(values);
    window.open(waLink(msg), "_blank", "noopener,noreferrer");
  });

  // Init
  renderLeadForm(currentFormType);
}
