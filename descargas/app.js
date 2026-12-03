/* =========================================================
   CONFIG
   ========================================================= */
const TS_HOST = "https://typesense.coresagroup.com";
const TS_API_KEY = "g0oiNYY8THGuU9jnCsvqIH1X9HtvYRCR";
const COLLECTION = "Macroled_Prueba";
const PER_PAGE = 18;
const TYPESENSE_PAGE_SIZE = 250;
const TYPESENSE_PAGE_CONCURRENCY = 4;
const DOWNLOADS_CACHE_KEY = "macroled-descargas-v8";
const DOWNLOADS_CACHE_TTL_MS = 5 * 60 * 1000;

// Qué campo del documento de producto corresponde a cada tipo de descarga.
// Si en el futuro sumás páginas/MB por SKU, agregá esos campos acá.
const PRODUCT_DOWNLOAD_FIELDS = [
  { field: "manual",        tipo_descarga: "Manual",         tipo_archivo: "PDF", aliases: ["manual_link", "manuales"] },
  { field: "ies_link",      tipo_descarga: "IES",            tipo_archivo: "IES" },
];
const GENERATED_DOWNLOADS = [
  { tipo_descarga: "Ficha técnica", tipo_archivo: "PDF", generar: "ficha" },
  { tipo_descarga: "Garantía",       tipo_archivo: "PDF", generar: "garantia" },
];

const TIPO_DESCARGA_CATALOGO = "Catálogo";
const CATALOG_QUERY_BY = "nombre_typesense,descripcion,sku";
// Evita transferir todas las especificaciones técnicas de cada producto.
// Esta página sólo necesita estos campos para construir sus cards y filtros.
const PRODUCT_INCLUDE_FIELDS = [
  "id", "nombre_typesense", "descripcion", "sku", "order", "macrofamilia", "subfamilia",
  "rango_temperatura", "nuevo", "tipo_registro", "tipo_descarga",
  "multiimagen", "multiimage", "imagen", "imagen_portada",
  "ficha_tecnica", "garantia_link", "manual", "manual_link", "manuales", "ies_link"
].join(",");
const CATALOG_INCLUDE_FIELDS = [
  "id", "nombre_typesense", "nombre", "descripcion", "sku",
  "macrofamilia", "subfamilia", "nuevo", "tipo_registro", "tipo_descarga", "tipo_archivo",
  "archivo", "catalogo", "catalogo_link", "ficha_tecnica", "pdf", "url", "link",
  "paginas", "mb", "multiimagen", "multiimage", "imagen", "imagen_portada"
].join(",");
const TIPO_DESCARGA_ORDER = ["Catálogo", "Ficha técnica", "Manual", "Garantía", "IES"];

const ICON_CHECK = `<svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>`;
const ICON_DOWNLOAD = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>`;
const ICON_COPY = `<svg class="copy-sku-icon" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>`;
const ICON_COPY_CHECK = `<svg class="copy-sku-check" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg>`;
const ICON_FILE = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/></svg>`;
const ICON_GRID = `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/></svg>`;
const ICON_CHEVRON = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 9 12 15 18 9"/></svg>`;
const ICON_FACET_CHEV = `<svg xmlns="http://www.w3.org/2000/svg" height="10" viewBox="0 -960 960 960" width="14" fill="currentColor" aria-hidden="true"><path d="m321-80-71-71 329-329-329-329 71-71 400 400L321-80Z"/></svg>`;

/* Mismo pipeline que productos/comparar: multiimagen a veces viene como JSON
   anidado, a veces como objetos {url}, y el primer ítem puede ser un video.
   Las URLs de CloudFront con fit-in/filters se reescriben a S3 (el archivo
   real) y después se vuelven a pasar por el CDN para el thumbnail. */
const CDN_HOST = "https://d1zltvqju4u8ql.cloudfront.net";

function escAttr(s){
  return String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
}

function encodeS3Path(path){
  return String(path || "").split("/").map(seg => {
    try { return encodeURIComponent(decodeURIComponent(seg)); }
    catch(_) { return encodeURIComponent(seg); }
  }).join("/");
}

function sourceImg(url){
  const u = String(url || "").trim();
  if(!u) return "";
  const m = u.match(/cloudfront\.net\/(?:fit-in\/[^/]+\/)?(?:filters:[^/]+\/)?(.+)$/i);
  return m ? `https://s3.coresagroup.com/${m[1]}` : u;
}

function optimizeImg(url, size = "500x500"){
  if(!url) return url;
  if(url.includes("cloudfront.net")) return url;
  const match = url.match(/^https?:\/\/s3\.coresagroup\.com\/(.+)$/);
  if(!match) return url;
  return `${CDN_HOST}/fit-in/${size}/filters:format(webp)/${encodeS3Path(match[1])}`;
}

function imageUrlFromItem(item){
  if(item && typeof item === "object"){
    item = item.url || item.src || item.imagen || item.image || item.href || "";
  }
  let u = String(item || "").trim().replace(/^["'\[]+|["'\]]+$/g, "").trim();
  if(!u || /^null$/i.test(u) || u === "#") return "";
  if(/\.(mp4|webm|mov|m3u8)(\?|#|$)/i.test(u)) return "";
  if(u.startsWith("//")) u = "https:" + u;
  if(!/^https?:\/\//i.test(u)) return "";
  return sourceImg(u);
}

function parseImages(doc){
  if(!doc) return [];
  let raw = doc.multiimagen || doc.multiimage || doc.imagen || doc.imagen_portada;
  for(let i = 0; i < 3 && typeof raw === "string"; i++){
    const t = raw.trim();
    if(!(t.startsWith("[") || t.startsWith("{") || t.startsWith('"'))) break;
    try { raw = JSON.parse(t); } catch(_){ break; }
  }
  let items = [];
  if(Array.isArray(raw)) items = raw;
  else if(raw && typeof raw === "object") items = [raw];
  else if(typeof raw === "string" && raw.trim()){
    items = raw.split(/[;,|]/).map(s => s.trim()).filter(Boolean);
  }
  const urls = [];
  items.forEach(item => {
    const u = imageUrlFromItem(item);
    if(u && !urls.includes(u)) urls.push(u);
  });
  return urls;
}

let allItems = []; // productos + catálogos, ya expandidos a nivel "un descargable = un ítem"

const FACET_FIELDS_UI = ["tipo_descarga", "tipo_archivo", "macrofamilia"];
// Facets de selección única (radio): solo una opción activa a la vez.
const SINGLE_SELECT_FIELDS = new Set(["tipo_descarga"]);
const FACET_LABELS_UI = { tipo_descarga: "Tipo de descarga", tipo_archivo: "Tipo de archivo", macrofamilia: "Macrofamilia" };
const FACET_ICONS_UI = { tipo_descarga: ICON_DOWNLOAD, tipo_archivo: ICON_FILE, macrofamilia: ICON_GRID };

function isCatalogoTipo(value){
  return /^cat[aá]logos?$/i.test(String(value || "").trim());
}

function isCatalogoItem(it){
  if(!it) return false;
  if(it.origen === "catalogo") return true;
  return (it.descargas || []).some(d => isCatalogoTipo(d.tipo_descarga));
}

function isGeneralItem(it){
  const macro = String((it && it.macrofamilia) || "").trim();
  const nombre = String((it && it.nombre) || "").trim();
  return /^general$/i.test(macro) || /\bgeneral\b/i.test(nombre);
}

const CATALOGO_ORDER = [
  "general", "proyectos", "skyline", "lineales pro", "interruptores y tomas",
  "monaco", "lima", "tiras y perfiles", "inalambricas"
];

// Orden editorial del filtro de macrofamilias en Descargas. "General" se
// conserva primero para los catálogos que no tienen macrofamilia asignada.
const MACROFAMILIA_FILTER_ORDER = [
  "general",
  "lamparas",
  "artefactos para lamparas",
  "luminarias interior",
  "luminarias exterior",
  "luminarias integradas exterior",
  "luminarias de proyecto",
  "skyline",
  "tiras led",
  "decorativas",
  "monaco",
  "interruptores y tomas",
  "sensores y fotocelulas",
  "luces de auto"
];

function normalizedOrderText(value){
  return String(value || "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .trim()
    .toLowerCase();
}

function catalogoOrderIndex(it){
  const searchable = `${normalizedOrderText(it?.macrofamilia)} ${normalizedOrderText(it?.nombre)}`;
  const index = CATALOGO_ORDER.findIndex(label => searchable.includes(label));
  return index === -1 ? CATALOGO_ORDER.length : index;
}

function isCatalogDoc(doc){
  if(!doc) return false;
  const registro = String(doc.tipo_registro || "").trim().toLowerCase();
  if(registro === "catalogo" || registro === "catálogo") return true;
  const tipo = doc.tipo_descarga;
  if(Array.isArray(tipo)) return tipo.some(isCatalogoTipo);
  return isCatalogoTipo(tipo);
}

function catalogFileUrl(doc){
  const candidates = [
    doc.archivo, doc.catalogo, doc.catalogo_link, doc.ficha_tecnica,
    doc.pdf, doc.url, doc.link
  ];
  for(const raw of candidates){
    const url = String(raw || "").trim();
    if(url && url !== "#" && url.toLowerCase() !== "null") return url;
  }
  return "";
}

function fileTypeFromUrl(url, fallback){
  const m = String(url || "").toLowerCase().match(/\.([a-z0-9]+)(?:\?|#|$)/);
  if(!m) return fallback || "PDF";
  if(m[1] === "ies") return "IES";
  if(m[1] === "pdf") return "PDF";
  return m[1].toUpperCase();
}

function compareDescargables(a, b){
  const ac = isCatalogoItem(a) ? 0 : 1;
  const bc = isCatalogoItem(b) ? 0 : 1;
  if(ac !== bc) return ac - bc;
  if(ac === 0){
    const orderDiff = catalogoOrderIndex(a) - catalogoOrderIndex(b);
    if(orderDiff) return orderDiff;
    return String(a.nombre || "").localeCompare(String(b.nombre || ""), "es", { sensitivity: "base" });
  }
  const aOrder = Number(a.order);
  const bOrder = Number(b.order);
  const aValue = Number.isFinite(aOrder) ? aOrder : Number.MAX_SAFE_INTEGER;
  const bValue = Number.isFinite(bOrder) ? bOrder : Number.MAX_SAFE_INTEGER;
  return aValue - bValue;
}

function sortDescargables(list){
  return [...list].sort(compareDescargables);
}

function sortFacetEntries(field, entries){
  if(field === "tipo_descarga"){
    return entries.sort((a, b) => {
      const ia = TIPO_DESCARGA_ORDER.indexOf(a[0]);
      const ib = TIPO_DESCARGA_ORDER.indexOf(b[0]);
      const da = ia === -1 ? 99 : ia;
      const db = ib === -1 ? 99 : ib;
      if(da !== db) return da - db;
      return b[1] - a[1];
    });
  }
  if(field === "macrofamilia"){
    return entries.sort((a, b) => {
      const ia = MACROFAMILIA_FILTER_ORDER.indexOf(normalizedOrderText(a[0]));
      const ib = MACROFAMILIA_FILTER_ORDER.indexOf(normalizedOrderText(b[0]));
      const da = ia === -1 ? MACROFAMILIA_FILTER_ORDER.length : ia;
      const db = ib === -1 ? MACROFAMILIA_FILTER_ORDER.length : ib;
      if(da !== db) return da - db;
      return String(a[0]).localeCompare(String(b[0]), "es", { sensitivity: "base" });
    });
  }
  return entries.sort((a, b) => b[1] - a[1]);
}

function mergeUniqueDocs(groups){
  const seen = new Set();
  const out = [];
  groups.flat().forEach(doc => {
    if(!doc) return;
    const id = String(doc.id || doc.sku || doc.nombre_typesense || JSON.stringify(doc));
    if(seen.has(id)) return;
    seen.add(id);
    out.push(doc);
  });
  return out;
}

const state = {
  query: "",
  selected: { tipo_descarga: new Set(), tipo_archivo: new Set(), macrofamilia: new Set() },
  pending: { tipo_descarga: new Set(), tipo_archivo: new Set(), macrofamilia: new Set() },
  pendingSortBy: "",
  sortBy: "",
  view: "grid",
  page: 1,
  facetOpen: { tipo_descarga: true, tipo_archivo: false, macrofamilia: false }
};

function typesenseSearchParams(filterBy, queryBy, includeFields, page){
  const params = {
    q: "*",
    query_by: queryBy,
    filter_by: filterBy,
    per_page: String(TYPESENSE_PAGE_SIZE),
    page: String(page)
  };
  if(includeFields) params.include_fields = includeFields;
  return params;
}

async function fetchDocsPage(filterBy, queryBy, includeFields, page){
  const params = typesenseSearchParams(filterBy, queryBy, includeFields, page);
  const res = await fetch(`${TS_HOST}/collections/${COLLECTION}/documents/search?` + new URLSearchParams(params), {
    headers: { "X-TYPESENSE-API-KEY": TS_API_KEY }
  });
  if(!res.ok) throw new Error(`Typesense (${filterBy}) página ${page}: ${res.status}`);
  return res.json();
}

// Trae todos los documentos, pero después de conocer el total descarga las
// páginas restantes en paralelo (con concurrencia acotada para no saturar API).
async function fetchAllDocs(filterBy, queryBy, includeFields){
  const first = await fetchDocsPage(filterBy, queryBy, includeFields, 1);
  const totalPages = Math.ceil((Number(first.found) || 0) / TYPESENSE_PAGE_SIZE);
  const pages = new Array(totalPages);
  pages[0] = (first.hits || []).map(hit => hit.document);
  if(totalPages <= 1) return pages[0] || [];

  let nextPage = 2;
  async function worker(){
    while(nextPage <= totalPages){
      const page = nextPage++;
      const data = await fetchDocsPage(filterBy, queryBy, includeFields, page);
      pages[page - 1] = (data.hits || []).map(hit => hit.document);
    }
  }
  const workers = Math.min(TYPESENSE_PAGE_CONCURRENCY, totalPages - 1);
  await Promise.all(Array.from({ length: workers }, () => worker()));
  return pages.flat();
}

async function fetchAllDocsSafe(filterBy, queryBy, includeFields){
  try{
    return await fetchAllDocs(filterBy, queryBy, includeFields);
  }catch(err){
    if(includeFields){
      try{ return await fetchAllDocs(filterBy, queryBy); }
      catch(_){ /* sigue al warn de abajo */ }
    }
    console.warn("Descargas: no se pudo cargar", filterBy, err);
    return [];
  }
}

let initialPreloadDone = false;
function finishInitialPreload(){
  if(initialPreloadDone) return;
  initialPreloadDone = true;
  if(window.MacroledPreload) window.MacroledPreload.done();
}

function readDownloadsCache(){
  try{
    const cached = JSON.parse(sessionStorage.getItem(DOWNLOADS_CACHE_KEY) || "null");
    if(!cached || !Array.isArray(cached.items) || Date.now() - cached.savedAt > DOWNLOADS_CACHE_TTL_MS) return null;
    return cached.items;
  }catch(_){
    return null;
  }
}

function writeDownloadsCache(items){
  try{
    sessionStorage.setItem(DOWNLOADS_CACHE_KEY, JSON.stringify({ savedAt: Date.now(), items }));
  }catch(_){
    // La carga sigue funcionando aunque el navegador bloquee o llene el storage.
  }
}

async function loadAllDescargables(){
  document.getElementById("showingLabel").textContent = "Cargando…";
  const cachedItems = readDownloadsCache();
  if(cachedItems){
    allItems = cachedItems;
    render();
    finishInitialPreload();
    return;
  }
  try{
    const [productosRaw, porTipo] = await Promise.all([
      fetchAllDocs("tipo_registro:=producto", "nombre_typesense,descripcion,sku", PRODUCT_INCLUDE_FIELDS),
      fetchAllDocsSafe(`tipo_descarga:=${TIPO_DESCARGA_CATALOGO}`, CATALOG_QUERY_BY, CATALOG_INCLUDE_FIELDS)
    ]);

    const catalogos = mergeUniqueDocs([
      porTipo,
      productosRaw.filter(isCatalogDoc)
    ]);
    const productos = productosRaw.filter(doc => !isCatalogDoc(doc));

    allItems = sortDescargables([
      ...expandCatalogos(catalogos),
      ...expandProductos(productos)
    ]);
    writeDownloadsCache(allItems);
    render();
  }catch(err){
    console.error("Error cargando descargables:", err);
    document.getElementById("grid").innerHTML = `<div class="state-msg">No se pudo conectar con Typesense. ${err.message}</div>`;
    document.getElementById("grid").setAttribute("aria-busy", "false");
    document.getElementById("showingLabel").textContent = "Error al cargar";
  }finally{
    finishInitialPreload();
  }
}

function parseTemperaturas(raw){
  if(raw == null || raw === "") return [];
  const values = Array.isArray(raw) ? raw : String(raw).split(/[;,]/);
  return values
    .map(value => String(value || "").trim())
    .filter((value, index, list) => value && list.indexOf(value) === index);
}

const TEMPERATURA_TONOS = {
  calido: { label: "Cálido", color: "#fff79b" },
  neutro: { label: "Neutro", color: "#d9d9d9" },
  frio: { label: "Frío", color: "#bce4fa" },
  rgb: { label: "RGB", color: "linear-gradient(135deg,#e74c3c 0%,#f1c40f 33%,#2ecc71 66%,#3498db 100%)" },
  rgbw: { label: "RGB+W", color: "linear-gradient(135deg,#e74c3c 0%,#f1c40f 25%,#2ecc71 50%,#3498db 75%,#f5f5f5 100%)" },
  frio_ambar: { label: "Frío + Ámbar", color: "linear-gradient(135deg,#bce4fa 50%,#ffbf00 50%)" },
  azul: { label: "Azul", color: "#1565c0" },
  amarillo: { label: "Amarillo", color: "#fdd835" },
  rojo: { label: "Rojo", color: "#c62828" },
  verde: { label: "Verde", color: "#2e7d32" },
  ambar: { label: "Ámbar", color: "#ffbf00" }
};

function temperaturaTono(value){
  const raw = String(value || "").trim();
  const normalized = raw.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/\s+/g, " ");
  const kelvin = /^\d{3,5}\s*k?$/i.test(raw) ? Number.parseInt(raw, 10) : NaN;
  let key = null;
  if(Number.isFinite(kelvin)) key = kelvin <= 3000 ? "calido" : kelvin <= 4500 ? "neutro" : "frio";
  else if(/^rgb\s*\+\s*w$|^rgbw$/.test(normalized)) key = "rgbw";
  else if(/^rgb$/.test(normalized)) key = "rgb";
  else if(/^frio\s*\+\s*ambar$/.test(normalized)) key = "frio_ambar";
  else if(TEMPERATURA_TONOS[normalized]) key = normalized;
  return key ? TEMPERATURA_TONOS[key] : (raw ? { label: raw, color: "#d9d9d9" } : null);
}

function buildTemperaturaMedia(temperaturas){
  const tones = [];
  (temperaturas || []).forEach(value => {
    const tone = temperaturaTono(value);
    if(tone && !tones.some(current => current.label === tone.label)) tones.push(tone);
  });
  if(!tones.length) return "";
  return `<span class="media-temperature" aria-label="Temperatura de color">${tones.map(tone =>
    `<span class="media-temperature-item"><span>${escAttr(tone.label)}</span><span class="media-temperature-dot" style="background:${escAttr(tone.color)}" aria-hidden="true"></span></span>`
  ).join("")}</span>`;
}

// Cada producto es UNA card con todas sus descargas disponibles adentro
// (no una card por tipo). "descargas" guarda solo los tipos que tienen URL cargada.
function expandProductos(productos){
  const items = productos.map(doc => {
    const descargas = GENERATED_DOWNLOADS.concat(
      PRODUCT_DOWNLOAD_FIELDS
      .map(({ field, aliases, tipo_descarga, tipo_archivo }) => {
        const raw = doc[field] || (aliases || []).map(a => doc[a]).find(Boolean) || "";
        const url = String(raw).trim();
        if(!url || url === "#" || url.toLowerCase() === "null") return null;
        return { tipo_descarga, tipo_archivo, url, paginas: null, mb: null };
      })
      .filter(Boolean)
    );

    const imgs = parseImages(doc);

    return {
      origen: "producto",
      nombre: doc.nombre_typesense, descripcion: doc.descripcion || "",
      sku: doc.sku, macrofamilia: doc.macrofamilia, subfamilia: doc.subfamilia || null,
      order: doc.order,
      temperaturas: parseTemperaturas(doc.rango_temperatura),
      nuevo: !!doc.nuevo,
      imagen: imgs[0] || null,
      imagenes: imgs,
      descargas,
      _active: 0
    };
  });

  // En Descargas cada SKU debe conservar su propia card, sus archivos y su
  // temperatura. Las variantes solo se agrupan en la página de Productos.
  return items.filter(it => it.sku && it.descargas.length > 0);
}

// NOTA: los documentos de catálogo se identifican por tipo_descarga = Catálogo
// o tipo_registro = catalogo. El archivo puede venir en varios campos (archivo,
// catalogo, ficha_tecnica, etc.) según cómo esté mapeado Airtable → Typesense.
function expandCatalogos(catalogos){
  return catalogos.map(doc => {
    const url = catalogFileUrl(doc);
    if(!url) return null;
    const imgs = parseImages(doc);
    const portada = imageUrlFromItem(doc.imagen_portada);
    const imagenes = [portada, ...imgs].filter((u, i, arr) => u && arr.indexOf(u) === i);
    const tipo = Array.isArray(doc.tipo_descarga)
      ? (doc.tipo_descarga.find(isCatalogoTipo) || doc.tipo_descarga[0])
      : doc.tipo_descarga;
    return {
      origen: "catalogo",
      nombre: doc.nombre_typesense || doc.nombre || "Catálogo",
      descripcion: doc.descripcion || "",
      sku: doc.sku || null,
      macrofamilia: doc.macrofamilia || "General",
      subfamilia: doc.subfamilia || null,
      nuevo: !!doc.nuevo,
      imagen: imagenes[0] || null,
      imagenes,
      descargas: [{
        tipo_descarga: (isCatalogoTipo(tipo) || !tipo) ? TIPO_DESCARGA_CATALOGO : String(tipo).trim(),
        tipo_archivo: doc.tipo_archivo || fileTypeFromUrl(url, "PDF"),
        url,
        paginas: doc.paginas || null,
        mb: doc.mb || null
      }],
      _active: 0
    };
  }).filter(Boolean);
}

function getSearchFilteredItems(){
  let list = allItems;
  if(!state.query.trim()) return list;

  const q = state.query.trim().toLowerCase();
  const directMatches = list.filter(it =>
    (it.nombre || "").toLowerCase().includes(q) ||
    (it.sku || "").toLowerCase().includes(q) ||
    (it.descripcion || "").toLowerCase().includes(q)
  );

  const macrosEncontradas = new Set(directMatches.filter(it => it.origen === "producto").map(it => it.macrofamilia));
  const subfamsEncontradas = new Set(directMatches.filter(it => it.origen === "producto" && it.subfamilia).map(it => it.subfamilia));

  const catalogosRelacionados = allItems.filter(it =>
    isCatalogoItem(it) &&
    isCatalogoTipo((it.descargas[0] || {}).tipo_descarga) &&
    !isGeneralItem(it) &&
    macrosEncontradas.has(it.macrofamilia)
  );
  const macrosConSubfamMatch = new Set(
    catalogosRelacionados.filter(c => c.subfamilia && subfamsEncontradas.has(c.subfamilia)).map(c => c.macrofamilia)
  );
  const catalogosFinales = catalogosRelacionados.filter(c =>
    (c.subfamilia && subfamsEncontradas.has(c.subfamilia)) ||
    (!c.subfamilia && !macrosConSubfamMatch.has(c.macrofamilia))
  );

  return [...directMatches, ...catalogosFinales];
}

function applyFacetFilters(list, excludeField, selectedObj){
  const sel = selectedObj || state.selected;
  if(excludeField !== "tipo_descarga" && sel.tipo_descarga.size){
    list = list.filter(it => it.descargas.some(d => sel.tipo_descarga.has(d.tipo_descarga)));
  }
  if(excludeField !== "tipo_archivo" && sel.tipo_archivo.size){
    list = list.filter(it => it.descargas.some(d => sel.tipo_archivo.has(d.tipo_archivo)));
  }
  if(excludeField !== "macrofamilia" && sel.macrofamilia.size){
    list = list.filter(it => sel.macrofamilia.has(it.macrofamilia));
  }
  return list;
}

function getFilteredItems(){
  let list = state.query.trim()
    ? getSearchFilteredItems()
    : applyFacetFilters(getSearchFilteredItems(), null);

  if(state.sortBy === "nuevo"){
    list = [...list].sort((a, b) => {
      const newestDiff = (b.nuevo ? 1 : 0) - (a.nuevo ? 1 : 0);
      if(newestDiff) return newestDiff;
      return compareDescargables(a, b);
    });
  }else{
    list = sortDescargables(list);
  }

  return list;
}

function computeFacetCounts(field, baseList){
  const counts = {};
  const isDescargaField = field === "tipo_descarga" || field === "tipo_archivo";
  baseList.forEach(it => {
    if(isDescargaField){
      const seen = new Set();
      it.descargas.forEach(d => {
        const v = d[field];
        if(!v || seen.has(v)) return;
        seen.add(v);
        counts[v] = (counts[v] || 0) + 1;
      });
    }else{
      const v = it[field];
      if(!v) return;
      counts[v] = (counts[v] || 0) + 1;
    }
  });
  return sortFacetEntries(field, Object.entries(counts));
}

function renderFacets(searchFilteredList){
  const panel = document.getElementById("filtersPanel");
  panel.innerHTML = "";

  const groups = [
    { field: "tipo_descarga", label: "Tipo de descarga", icon: ICON_DOWNLOAD },
    { field: "tipo_archivo",  label: "Tipo de archivo",  icon: ICON_FILE },
    { field: "macrofamilia",  label: "Macrofamilia",     icon: ICON_GRID },
  ];

  groups.forEach(({ field, label, icon }) => {
    const baseParaEsteGrupo = applyFacetFilters(searchFilteredList, field);
    const counts = computeFacetCounts(field, baseParaEsteGrupo);
    const isOpen = state.facetOpen[field] !== false;

    const group = document.createElement("div");
    group.className = "facet-group" + (isOpen ? "" : " collapsed");

    // "Tipo de descarga" es de selección única (radio): la card muestra solo una pestaña activa.
    const isRadio = SINGLE_SELECT_FIELDS.has(field);
    const rowsHtml = counts.map(([value, count]) => {
      const checked = state.selected[field].has(value) ? "checked" : "";
      return `
        <label class="facet-row${state.selected[field].has(value) ? " active" : ""}">
          <span class="cb-wrap${isRadio ? " is-radio" : ""}">
            <input type="${isRadio ? "radio" : "checkbox"}" name="${field}" data-field="${field}" data-value="${value}" ${checked}>
            <span class="box">${isRadio ? "" : ICON_CHECK}</span>
          </span>
          <span class="facet-label">${value}</span><span class="count">${count}</span>
        </label>
      `;
    }).join("");

    group.innerHTML = `
      <div class="facet-title" data-field="${field}">
        <span class="ft-label">${icon}<span>${label}</span></span><span class="chev">${ICON_FACET_CHEV}</span>
      </div>
      <div class="facet-body">${rowsHtml}</div>
    `;
    panel.appendChild(group);
  });

  panel.querySelectorAll(".facet-title").forEach(title => {
    title.addEventListener("click", () => {
      const field = title.dataset.field;
      state.facetOpen[field] = !(state.facetOpen[field] !== false);
      render();
    });
  });

  panel.querySelectorAll('input[type="checkbox"]').forEach(cb => {
    cb.addEventListener("click", (e) => e.stopPropagation());
    cb.addEventListener("change", () => {
      const { field, value } = cb.dataset;
      if(cb.checked) state.selected[field].add(value); else state.selected[field].delete(value);
      state.page = 1;
      render();
    });
  });

  // Radio: reemplaza la selección; volver a tocar la opción activa la quita.
  panel.querySelectorAll('input[type="radio"]').forEach(rb => {
    rb.addEventListener("click", (e) => {
      e.stopPropagation();
      const { field, value } = rb.dataset;
      const set = state.selected[field];
      const yaActiva = set.size === 1 && set.has(value);
      set.clear();
      if(!yaActiva) set.add(value);
      state.page = 1;
      render();
    });
  });
}

function renderChips(){
  renderFiltersCount();
  const bar = document.getElementById("chipsBar");
  const chips = [];
  ["tipo_descarga", "tipo_archivo", "macrofamilia"].forEach(field => {
    state.selected[field].forEach(v => chips.push({ field, value: v }));
  });
  // La búsqueda no es un filtro aplicado: no debe crear una fila vacía ni
  // mostrar "Borrar filtros" cuando no hay facets seleccionados.
  if(!chips.length){ bar.style.display = "none"; bar.innerHTML = ""; return; }
  bar.style.display = "flex";
  bar.innerHTML = `<div class="chips-row">` +
    chips.map(c => `<span class="chip" data-field="${c.field}" data-value="${c.value}">${c.value}<button type="button" aria-label="Quitar filtro">×</button></span>`).join("") +
    `</div><button type="button" class="clear-btn" id="clearAll">Borrar filtros</button>`;

  bar.querySelectorAll(".chip button").forEach(btn => {
    btn.addEventListener("click", (e) => {
      const chip = e.target.closest(".chip");
      state.selected[chip.dataset.field].delete(chip.dataset.value);
      state.page = 1;
      render();
    });
  });
  document.getElementById("clearAll").addEventListener("click", clearAllFilters);
}

function renderFiltersCount(){
  const badge = document.getElementById("filtersCount");
  if(!badge) return;
  const count = FACET_FIELDS_UI.reduce((total, field) => total + state.selected[field].size, 0);
  badge.textContent = String(count);
  badge.hidden = count === 0;
  const label = count ? `Filtros, ${count} aplicado${count === 1 ? "" : "s"}` : "Filtros";
  filtersToggle?.setAttribute("aria-label", label);
  filtersToggle?.setAttribute("title", label);
}

function clearAllFilters(){
  ["tipo_descarga", "tipo_archivo", "macrofamilia"].forEach(f => state.selected[f].clear());
  state.query = "";
  document.getElementById("searchInput").value = "";
  state.page = 1;
  render();
}

let currentPageItems = [];

function cardTemplate(it, idx){
  let activeIdx = it._active || 0;
  if(state.selected.tipo_descarga.size){
    const preferido = it.descargas.findIndex(d => state.selected.tipo_descarga.has(d.tipo_descarga));
    if(preferido !== -1) activeIdx = preferido;
  }
  const activa = it.descargas[activeIdx] || it.descargas[0];

  const seccionTipo = it.descargas.length > 1
    ? `<div class="type-tabs">${it.descargas.map((d, i) =>
        `<button type="button" class="type-tab${i === activeIdx ? " active" : ""}" data-tab="${i}">${escAttr(d.tipo_descarga)}</button>`
      ).join("")}</div>`
    : "";

  const origs = it.imagenes && it.imagenes.length ? it.imagenes : (it.imagen ? [it.imagen] : []);
  const thumb = origs[0] ? optimizeImg(origs[0]) : "";
  const esCatalogo = isCatalogoItem(it);
  const desc = esCatalogo ? String(it.descripcion || "").trim() : "";
  const descHtml = desc && desc.toLowerCase() !== String(it.nombre || "").trim().toLowerCase()
    ? `<p class="card-desc">${escAttr(desc)}</p>`
    : "";
  const temperaturaMedia = !esCatalogo ? buildTemperaturaMedia(it.temperaturas) : "";

  return `
    <div class="card${esCatalogo ? " card-catalogo" : ""}" data-idx="${idx}">
      <div class="media">
        ${it.nuevo ? `<span class="badge-nuevo">NUEVO</span>` : ""}
        ${thumb
          ? `<img src="${escAttr(thumb)}" alt="${escAttr(it.nombre)}" loading="lazy" decoding="async" data-idx="0" data-origs="${escAttr(JSON.stringify(origs))}">`
          : `<span class="file-icon">${ICON_FILE}</span>`}
        ${temperaturaMedia}
      </div>
      <div class="card-body">
        <div class="card-info">
          <div class="card-title">${escAttr(it.nombre)}</div>
          ${!esCatalogo && it.sku ? `<div class="card-sku-row"><span class="card-sku"><span class="card-sku-label">SKU:</span> <span class="card-sku-value">${escAttr(it.sku)}</span></span><button type="button" class="copy-sku" data-sku="${escAttr(it.sku)}" aria-label="Copiar SKU ${escAttr(it.sku)}" title="Copiar SKU">${ICON_COPY}${ICON_COPY_CHECK}<span class="copy-sku-msg" role="status" aria-live="polite">${ICON_COPY_CHECK}SKU copiado</span></button></div>` : ""}
          ${descHtml}
          ${seccionTipo}
        </div>
        <a class="btn-download" href="${activa.generar === "ficha" ? escAttr(datasheetPageUrl(it.sku) || "#") : (activa.generar ? "#" : escAttr(activa.url))}" ${activa.generar === "ficha" ? 'target="_blank" rel="noopener"' : (activa.generar ? `data-generar="${escAttr(activa.generar)}" data-sku="${escAttr(it.sku)}"` : 'target="_blank" rel="noopener"')}><span class="btn-icon">${ICON_DOWNLOAD}</span> ${esCatalogo ? "Descargar" : (activa.generar === "ficha" ? "Ver ficha" : `Descargar ${escAttr(activa.tipo_archivo)}`)}</a>
      </div>
    </div>
  `;
}

function renderCards(list){
  const grid = document.getElementById("grid");
  const totalPages = Math.max(1, Math.ceil(list.length / PER_PAGE));
  state.page = Math.min(state.page, totalPages);
  const start = (state.page - 1) * PER_PAGE;
  const pageItems = list.slice(start, start + PER_PAGE);
  currentPageItems = pageItems;

  if(!pageItems.length){
    grid.innerHTML = `<div class="state-msg">No encontramos descargables con estos filtros.</div>`;
    grid.setAttribute("aria-busy", "false");
    return;
  }
  grid.innerHTML = pageItems.map((it, i) => cardTemplate(it, i)).join("");
  grid.querySelectorAll(".media img").forEach(bindImgFallback);
  grid.setAttribute("aria-busy", "false");
  requestAnimationFrame(alignGridTypeTabsByRow);
}

function alignGridTypeTabsByRow(){
  const grid = document.getElementById("grid");
  if(!grid) return;
  const tabs = [...grid.querySelectorAll(".card:not(.card-skel) .type-tabs")];
  tabs.forEach(tab => tab.style.removeProperty("--type-tabs-row-height"));
  if(grid.classList.contains("list")) return;

  const rows = new Map();
  tabs.forEach(tab => {
    const card = tab.closest(".card");
    const rowTop = Math.round(card.offsetTop);
    if(!rows.has(rowTop)) rows.set(rowTop, []);
    rows.get(rowTop).push(tab);
  });

  rows.forEach(rowTabs => {
    const requiredHeight = Math.max(...rowTabs.map(tab => tab.scrollHeight));
    rowTabs.forEach(tab => tab.style.setProperty("--type-tabs-row-height", `${requiredHeight}px`));
  });
}

let alignGridTabsFrame = 0;
window.addEventListener("resize", () => {
  cancelAnimationFrame(alignGridTabsFrame);
  alignGridTabsFrame = requestAnimationFrame(alignGridTypeTabsByRow);
});

function bindImgFallback(img){
  if(!img || img.dataset.fbBound) return;
  img.dataset.fbBound = "1";

  const showFileIcon = () => {
    const icon = document.createElement("span");
    icon.className = "file-icon";
    icon.setAttribute("aria-hidden", "true");
    icon.innerHTML = ICON_FILE;
    img.replaceWith(icon);
  };

  const fail = () => {
    let origs = [];
    try { origs = JSON.parse(img.dataset.origs || "[]"); } catch(_){ origs = []; }
    let idx = Number(img.dataset.idx || 0);
    if(img.dataset.usingOrig !== "1"){
      const orig = origs[idx];
      if(orig && orig !== img.getAttribute("src")){
        img.dataset.usingOrig = "1";
        img.src = orig;
        return;
      }
    }
    idx += 1;
    if(idx < origs.length){
      img.dataset.idx = String(idx);
      img.dataset.usingOrig = "0";
      img.src = optimizeImg(origs[idx]) || origs[idx];
      return;
    }
    showFileIcon();
  };

  img.addEventListener("error", fail);
  if(img.complete && img.naturalWidth === 0 && img.getAttribute("src")) fail();
}

function datasheetPageUrl(sku){
  const code = String(sku || "").trim();
  if(!code) return "";
  const url = new URL("/datasheet/", location.origin + "/");
  url.searchParams.set("sku", code);
  return url.href;
}

function updateCardActiveTab(cardEl, item){
  const activeIdx = item._active || 0;
  cardEl.querySelectorAll(".type-tab").forEach((btn, i) => btn.classList.toggle("active", i === activeIdx));
  const d = item.descargas[activeIdx];
  const btn = cardEl.querySelector(".btn-download");
  const verFicha = d.generar === "ficha";
  const label = isCatalogoItem(item) ? "Descargar" : (verFicha ? "Ver ficha" : `Descargar ${d.tipo_archivo}`);
  btn.innerHTML = `<span class="btn-icon">${ICON_DOWNLOAD}</span> ${label}`;
  if(verFicha){
    btn.href = datasheetPageUrl(item.sku) || "#";
    btn.target = "_blank";
    btn.rel = "noopener";
    delete btn.dataset.generar;
    delete btn.dataset.sku;
  }else if(d.generar){
    btn.href = "#";
    btn.removeAttribute("target");
    btn.removeAttribute("rel");
    btn.dataset.generar = d.generar;
    btn.dataset.sku = item.sku || "";
  }else{
    btn.href = d.url;
    btn.target = "_blank";
    btn.rel = "noopener";
    delete btn.dataset.generar;
    delete btn.dataset.sku;
  }
}

let sheetLibPromise = null;

function sheetScriptUrl(){
  const current = document.querySelector("script[src*='app.js']");
  const base = current && current.src ? current.src : window.location.href;
  return new URL("../ficha/script.js?v=pdf-gen", base).href;
}

function loadSheetLib(){
  if(window.MacroledSheet && typeof window.MacroledSheet.download === "function"){
    return Promise.resolve(window.MacroledSheet);
  }
  if(sheetLibPromise) return sheetLibPromise;
  window.__mlSkipFichaBoot = true;
  sheetLibPromise = new Promise((resolve, reject) => {
    const script = document.createElement("script");
    script.src = sheetScriptUrl();
    script.onload = () => {
      if(window.MacroledSheet && typeof window.MacroledSheet.download === "function") resolve(window.MacroledSheet);
      else reject(new Error("generador"));
    };
    script.onerror = () => reject(new Error("generador"));
    document.head.appendChild(script);
  });
  return sheetLibPromise;
}

async function generateSheetDownload(button){
  if(button.getAttribute("aria-busy") === "true") return;
  const sku = button.dataset.sku || "";
  const kind = button.dataset.generar || "ficha";
  const previous = button.innerHTML;
  button.setAttribute("aria-busy", "true");
  button.innerHTML = `<span class="btn-icon">${ICON_DOWNLOAD}</span> Generando…`;
  try{
    const lib = await loadSheetLib();
    await lib.download(sku, kind);
  }catch(err){
    console.error("[descargas] no se pudo generar el PDF", err);
    button.innerHTML = `<span class="btn-icon">${ICON_DOWNLOAD}</span> Reintentar`;
    button.removeAttribute("aria-busy");
  }
}

document.getElementById("grid").addEventListener("click", (e) => {
  const generateButton = e.target.closest(".btn-download[data-generar]");
  if(generateButton){
    e.preventDefault();
    generateSheetDownload(generateButton);
    return;
  }
  const copyButton = e.target.closest(".copy-sku");
  if(copyButton){
    const sku = copyButton.dataset.sku || "";
    const copyPromise = navigator.clipboard && window.isSecureContext
      ? navigator.clipboard.writeText(sku)
      : new Promise((resolve, reject) => {
          const input = document.createElement("textarea");
          input.value = sku;
          input.setAttribute("readonly", "");
          input.style.position = "fixed";
          input.style.opacity = "0";
          document.body.appendChild(input);
          input.select();
          try{ document.execCommand("copy") ? resolve() : reject(new Error("No se pudo copiar")); }
          catch(err){ reject(err); }
          finally{ input.remove(); }
        });
    copyPromise.then(() => {
      copyButton.classList.add("copied");
      copyButton.setAttribute("aria-label", `SKU ${sku} copiado`);
      copyButton.title = "SKU copiado";
      clearTimeout(copyButton._copyResetTimer);
      copyButton._copyResetTimer = setTimeout(() => {
        copyButton.classList.remove("copied");
        copyButton.setAttribute("aria-label", `Copiar SKU ${sku}`);
        copyButton.title = "Copiar SKU";
      }, 1500);
    }).catch(() => {});
    return;
  }
  const tab = e.target.closest(".type-tab");
  if(!tab) return;
  const cardEl = tab.closest(".card");
  const item = currentPageItems[Number(cardEl.dataset.idx)];
  if(!item) return;
  item._active = Number(tab.dataset.tab);
  updateCardActiveTab(cardEl, item);
});

function buildPageList(current, total){
  const delta = 1;
  const range = [];
  for(let i = 1; i <= total; i++){
    if(i === 1 || i === total || (i >= current - delta && i <= current + delta)) range.push(i);
  }
  const withDots = [];
  let last = 0;
  range.forEach(i => {
    if(last){
      if(i - last === 2) withDots.push(last + 1);
      else if(i - last > 2) withDots.push("...");
    }
    withDots.push(i);
    last = i;
  });
  return withDots;
}

function renderPagination(list){
  const totalPages = Math.max(1, Math.ceil(list.length / PER_PAGE));
  const el = document.getElementById("pagination");
  if(totalPages <= 1){ el.innerHTML = ""; return; }

  let html = `<button ${state.page === 1 ? "disabled" : ""} data-p="${state.page - 1}">‹ Anterior</button>`;
  buildPageList(state.page, totalPages).forEach(p => {
    html += p === "..."
      ? `<span class="pagination-dots">…</span>`
      : `<button type="button" class="${p === state.page ? "active" : ""}" data-p="${p}"${p === state.page ? ' aria-current="page"' : ""}>${p}</button>`;
  });
  html += `<button ${state.page === totalPages ? "disabled" : ""} data-p="${state.page + 1}">Siguiente ›</button>`;
  el.innerHTML = html;
  el.querySelectorAll("button[data-p]").forEach(btn => {
    btn.addEventListener("click", () => { state.page = Number(btn.dataset.p); render(); });
  });
}

function render(){
  const list = getFilteredItems();
  renderFacets(getSearchFilteredItems());
  renderChips();
  renderCards(list);
  renderPagination(list);
  const shown = Math.min(PER_PAGE, list.length - (state.page - 1) * PER_PAGE);
  document.getElementById("showingLabel").textContent =
    `${shown} de ${list.length} descargables`;
}

let searchDebounce;
const downloadSearchInput = document.getElementById("searchInput");
const downloadSearchClear = document.getElementById("searchClear");
function syncDownloadSearchClear(){
  if(downloadSearchClear) downloadSearchClear.hidden = !downloadSearchInput.value;
}
downloadSearchInput.addEventListener("input", (e) => {
  syncDownloadSearchClear();
  clearTimeout(searchDebounce);
  searchDebounce = setTimeout(() => {
    state.query = e.target.value;
    state.page = 1;
    render();
  }, 200);
});
downloadSearchClear?.addEventListener("click", () => {
  clearTimeout(searchDebounce);
  downloadSearchInput.value = "";
  state.query = "";
  state.page = 1;
  syncDownloadSearchClear();
  render();
  downloadSearchInput.focus();
});
syncDownloadSearchClear();

let sortHasBeenChosen = false;
document.getElementById("sortSelect").addEventListener("change", (e) => {
  sortHasBeenChosen = true;
  state.sortBy = e.target.value;
  syncSortControl();
  render();
});

const sortDropdown = document.getElementById("sortDropdown");
const sortTrigger = document.getElementById("sortTrigger");
const sortMenu = document.getElementById("sortMenu");
const sortSelect = document.getElementById("sortSelect");

function syncSortControl(){
  if(!sortSelect) return;
  const selectedOption = [...sortSelect.options].find(option => option.value === sortSelect.value);
  document.getElementById("sortCurrent").textContent = (sortHasBeenChosen || sortSelect.value)
    ? (selectedOption?.textContent || "Predeterminado")
    : "Ordenar por";
  sortMenu?.querySelectorAll(".sort-option").forEach(option => {
    const active = option.dataset.sort === sortSelect.value;
    option.classList.toggle("active", active);
    option.setAttribute("aria-selected", String(active));
  });
}

function closeSortMenu(){
  sortDropdown?.classList.remove("open");
  if(sortMenu) sortMenu.hidden = true;
  sortTrigger?.setAttribute("aria-expanded", "false");
}

sortTrigger?.addEventListener("click", () => {
  const willOpen = !sortDropdown.classList.contains("open");
  closeSortMenu();
  if(willOpen){
    sortDropdown.classList.add("open");
    sortMenu.hidden = false;
    sortTrigger.setAttribute("aria-expanded", "true");
  }
});
sortMenu?.addEventListener("click", (e) => {
  const option = e.target.closest(".sort-option");
  if(!option) return;
  sortSelect.value = option.dataset.sort;
  sortSelect.dispatchEvent(new Event("change", { bubbles:true }));
  closeSortMenu();
});
document.addEventListener("click", (e) => {
  if(sortDropdown && !sortDropdown.contains(e.target)) closeSortMenu();
});
document.addEventListener("keydown", (e) => {
  if(e.key === "Escape") closeSortMenu();
});
syncSortControl();
function applyDownloadsView(view){
  state.view = view === "list" ? "list" : "grid";
  document.getElementById("grid").classList.toggle("list", state.view === "list");
  document.getElementById("btnGrid").classList.toggle("active", state.view === "grid");
  document.getElementById("btnList").classList.toggle("active", state.view === "list");
  if(state.view === "grid") requestAnimationFrame(alignGridTypeTabsByRow);
}
document.getElementById("btnGrid").addEventListener("click", () => applyDownloadsView("grid"));
document.getElementById("btnList").addEventListener("click", () => applyDownloadsView("list"));

const filtersAside = document.getElementById("filtersAside");
const filtersBackdrop = document.getElementById("filtersBackdrop");
const filtersToggle = document.getElementById("filtersToggle");
const filtersClose = document.getElementById("filtersClose");
const filtersApply = document.getElementById("filtersApply");
const filtersCollapseBtn = document.getElementById("filtersCollapseBtn");
const filtersExpandBtn = document.getElementById("filtersExpandBtn");
const layoutEl = document.getElementById("layout") || document.querySelector(".layout");
const FILTERS_COLLAPSED_KEY = "macroled-descargas-filters-collapsed";

function setFiltersCollapsed(collapsed){
  if(!layoutEl) return;
  layoutEl.classList.toggle("filters-collapsed", !!collapsed);
  try{ localStorage.setItem(FILTERS_COLLAPSED_KEY, collapsed ? "1" : "0"); }catch(_){}
}
function initFiltersCollapsed(){
  setFiltersCollapsed(false);
}

function syncPendingFromCommitted(){
  FACET_FIELDS_UI.forEach(f => { state.pending[f] = new Set(state.selected[f]); });
  state.pendingSortBy = state.sortBy;
}

/* Accesibilidad del drawer: mismo breakpoint que el CSS (max-width:900px).
   En desktop el aside es la sidebar y nunca se oculta a lectores de
   pantalla; en mobile se oculta (aria-hidden + inert) solo si está cerrado. */
const filtersDrawerMq = window.matchMedia("(max-width:900px)");
const FILTERS_FOCUSABLE = 'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';
function isFiltersDrawerOpen(){
  return filtersAside.classList.contains("open");
}
function syncFiltersAsideA11y(){
  const open = isFiltersDrawerOpen();
  const hidden = filtersDrawerMq.matches && !open;
  if(hidden){
    filtersAside.setAttribute("aria-hidden", "true");
    filtersAside.inert = true;
  } else {
    filtersAside.removeAttribute("aria-hidden");
    filtersAside.inert = false;
  }
  filtersToggle.setAttribute("aria-expanded", open ? "true" : "false");
}
function getFiltersFocusable(){
  return Array.from(filtersAside.querySelectorAll(FILTERS_FOCUSABLE)).filter(el => el.offsetParent !== null);
}
function openFiltersDrawer(){
  syncPendingFromCommitted();
  filtersAside.classList.add("open");
  syncFiltersAsideA11y();
  filtersBackdrop.classList.add("open");
  document.body.style.overflow = "hidden";
  goToListScreen();
  renderMobileFilters();
  updatePendingResultsCount();
  const first = getFiltersFocusable()[0];
  if(first){
    first.focus({ preventScroll:true });
  } else {
    filtersAside.setAttribute("tabindex", "-1");
    filtersAside.focus({ preventScroll:true });
  }
}
function closeFiltersDrawer(){
  const wasOpen = isFiltersDrawerOpen();
  filtersAside.classList.remove("open");
  syncFiltersAsideA11y();
  filtersBackdrop.classList.remove("open");
  document.body.style.overflow = "";
  if(wasOpen && filtersDrawerMq.matches) filtersToggle.focus({ preventScroll:true });
}
syncFiltersAsideA11y();
if(filtersDrawerMq.addEventListener) filtersDrawerMq.addEventListener("change", syncFiltersAsideA11y);
else if(filtersDrawerMq.addListener) filtersDrawerMq.addListener(syncFiltersAsideA11y);
document.addEventListener("keydown", (e) => {
  if(!isFiltersDrawerOpen() || !filtersDrawerMq.matches) return;
  if(e.key === "Escape"){
    closeFiltersDrawer();
    return;
  }
  if(e.key !== "Tab") return;
  const focusable = getFiltersFocusable();
  if(!focusable.length){
    e.preventDefault();
    return;
  }
  const first = focusable[0];
  const last = focusable[focusable.length - 1];
  const active = document.activeElement;
  if(!filtersAside.contains(active)){
    e.preventDefault();
    (e.shiftKey ? last : first).focus();
  } else if(e.shiftKey && (active === first || active === filtersAside)){
    e.preventDefault();
    last.focus();
  } else if(!e.shiftKey && active === last){
    e.preventDefault();
    first.focus();
  }
});
filtersToggle.addEventListener("click", openFiltersDrawer);
filtersClose.addEventListener("click", closeFiltersDrawer);
filtersBackdrop.addEventListener("click", closeFiltersDrawer);
if(filtersCollapseBtn){
  filtersCollapseBtn.addEventListener("click", () => setFiltersCollapsed(true));
}
if(filtersExpandBtn){
  filtersExpandBtn.addEventListener("click", () => setFiltersCollapsed(false));
}
initFiltersCollapsed();
filtersApply.addEventListener("click", () => {
  FACET_FIELDS_UI.forEach(f => { state.selected[f] = new Set(state.pending[f]); });
  state.sortBy = state.pendingSortBy;
  document.getElementById("sortSelect").value = state.sortBy;
  syncSortControl();
  state.page = 1;
  render();
  closeFiltersDrawer();
});
document.getElementById("fmnBack").addEventListener("click", goToListScreen);

function goToListScreen(){
  document.getElementById("fmnDetail").classList.remove("active");
  document.getElementById("fmnList").classList.add("active");
}

function fmnSummary(field){
  const set = state.pending[field];
  if(!set || !set.size) return "";
  return [...set].join(", ");
}

function currentSortLabel(){
  const select = document.getElementById("sortSelect");
  const opt = [...select.options].find(o => o.value === state.pendingSortBy);
  return opt ? opt.textContent : "Predeterminado";
}

function renderMobileFilters(){
  const listEl = document.getElementById("fmnList");
  const searchFiltered = getSearchFilteredItems();

  const rows = [];

  FACET_FIELDS_UI.forEach(field => {
    const baseParaEsteGrupo = applyFacetFilters(searchFiltered, field, state.pending);
    const counts = computeFacetCounts(field, baseParaEsteGrupo);
    rows.push({ field, label: FACET_LABELS_UI[field], summary: fmnSummary(field), counts, type: "filter" });
  });

  rows.push(
    { field: "sort", label: "Ordenar por", summary: currentSortLabel(), type: "secondary", secondaryStart: true },
    { field: "view", label: "Tipo de vista", summary: state.view === "list" ? "Lista" : "Grilla", type: "secondary" }
  );

  listEl.innerHTML = rows.map(r => `
    <div class="fmn-row${r.type === "secondary" ? " fmn-secondary-row" : ""}${r.secondaryStart ? " fmn-secondary-start" : ""}" data-field="${r.field}">
      <span class="fmn-row-label">${r.type === "filter" ? FACET_ICONS_UI[r.field] : ""}<span>${r.label}${r.type === "filter" && state.pending[r.field].size ? `<span class="fmn-active-count">(${state.pending[r.field].size})</span>` : ""}</span></span>
      <span class="fmn-row-meta">${r.summary ? `<span>${r.summary}</span>` : ""}<span class="fmn-chev">${ICON_CHEVRON}</span></span>
    </div>
  `).join("");

  listEl.querySelectorAll(".fmn-row").forEach(row => {
    row.addEventListener("click", () => openDetailScreen(row.dataset.field));
  });
}

function openDetailScreen(field){
  const titleEl = document.getElementById("fmnDetailTitle");
  const bodyEl = document.getElementById("fmnDetailBody");

  if(field === "view"){
    titleEl.textContent = "Tipo de vista";
    const options = [
      { value: "grid", label: "Grilla", icon: `<svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor"><circle cx="6" cy="6" r="1.7"/><circle cx="12" cy="6" r="1.7"/><circle cx="18" cy="6" r="1.7"/><circle cx="6" cy="12" r="1.7"/><circle cx="12" cy="12" r="1.7"/><circle cx="18" cy="12" r="1.7"/><circle cx="6" cy="18" r="1.7"/><circle cx="12" cy="18" r="1.7"/><circle cx="18" cy="18" r="1.7"/></svg>` },
      { value: "list", label: "Lista", icon: `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M5 7h14M5 12h14M5 17h14"/></svg>` }
    ];
    bodyEl.innerHTML = options.map(o => `
      <div class="fmn-option-row${state.view === o.value ? " active" : ""}" data-value="${o.value}">
        <span class="fmn-radio"></span><span>${o.label}</span>
        <span class="fmn-view-option-icon" aria-hidden="true">${o.icon}</span>
      </div>
    `).join("");
    bodyEl.querySelectorAll(".fmn-option-row").forEach(row => {
      row.addEventListener("click", () => {
        applyDownloadsView(row.dataset.value);
        closeFiltersDrawer();
      });
    });
    document.getElementById("fmnList").classList.remove("active");
    document.getElementById("fmnDetail").classList.add("active");
    return;
  }

  if(field === "sort"){
    titleEl.textContent = "Ordenar por";
    const select = document.getElementById("sortSelect");
    const options = [...select.options];
    bodyEl.innerHTML = options.map(o => `
      <div class="fmn-option-row${state.pendingSortBy === o.value ? " active" : ""}" data-value="${o.value}">
        <span class="fmn-radio"></span><span>${o.textContent}</span>
      </div>
    `).join("");
    bodyEl.querySelectorAll(".fmn-option-row").forEach(row => {
      row.addEventListener("click", () => {
        const val = row.dataset.value;
        state.pendingSortBy = val;
        select.value = val;
        select.dispatchEvent(new Event("change", { bubbles:true }));
        closeFiltersDrawer();
      });
    });
    document.getElementById("fmnList").classList.remove("active");
    document.getElementById("fmnDetail").classList.add("active");
    return;
  }

  titleEl.textContent = FACET_LABELS_UI[field];
  const searchFiltered = getSearchFilteredItems();
  const baseParaEsteGrupo = applyFacetFilters(searchFiltered, field, state.pending);
  const counts = computeFacetCounts(field, baseParaEsteGrupo);

  const isRadio = SINGLE_SELECT_FIELDS.has(field);
  bodyEl.innerHTML = counts.map(([value, count]) => {
    const checked = state.pending[field].has(value);
    return `
      <div class="fmn-option-row${checked ? " active" : ""}" data-value="${value}">
        ${isRadio ? `<span class="fmn-radio"></span>` : `<span class="fmn-checkbox">${checked ? ICON_CHECK : ""}</span>`}
        <span>${value}</span><span class="fmn-count">${count}</span>
      </div>
    `;
  }).join("");

  bodyEl.querySelectorAll(".fmn-option-row").forEach(row => {
    row.addEventListener("click", () => {
      const val = row.dataset.value;
      if(isRadio){
        // Selección única: reemplaza; volver a tocar la activa la quita.
        const yaActiva = state.pending[field].size === 1 && state.pending[field].has(val);
        state.pending[field].clear();
        if(!yaActiva) state.pending[field].add(val);
      }else if(state.pending[field].has(val)) state.pending[field].delete(val);
      else state.pending[field].add(val);
      renderMobileFilters();
      openDetailScreen(field);
      updatePendingResultsCount();
    });
  });

  document.getElementById("fmnList").classList.remove("active");
  document.getElementById("fmnDetail").classList.add("active");
}

function updatePendingResultsCount(){
  const filtered = applyFacetFilters(getSearchFilteredItems(), null, state.pending);
  filtersApply.textContent = `Ver ${filtered.length} resultado${filtered.length === 1 ? "" : "s"}`;
}

loadAllDescargables();

/* =========================================================
   ASISTENTE — mismo motor que el home/catálogo
   ========================================================= */
(function () {
  "use strict";

  const N8N_WEBHOOK_URL = "https://n8n.coresagroup.com/webhook/macroled-ia";
  const AI_TIMEOUT_MS = 12000;

  /* Id de sesión: uno por carga de página, solo en memoria. Al refrescar
     arranca conversación nueva. Si el webhook responde resetSession,
     se genera uno nuevo al toque. */
  function newSessionId() {
    return window.crypto && window.crypto.randomUUID
      ? window.crypto.randomUUID()
      : `sid-${Date.now()}-${Math.random().toString(36).slice(2)}`;
  }

  window.MacroledSessionId = window.MacroledSessionId || newSessionId();

  function defaultFallbackHtml() {
    return "No pude encontrar información sobre esa consulta en este momento.";
  }

  function init(options) {
    options = options || {};
    const getPayload = typeof options.getPayload === "function" ? options.getPayload : (q) => ({ pregunta: q });
    const localAnswer = typeof options.localAnswer === "function" ? options.localAnswer : null;
    const getSuggestions = typeof options.suggestions === "function" ? options.suggestions : () => [];
    const fallbackHtml = typeof options.fallbackHtml === "function" ? options.fallbackHtml : defaultFallbackHtml;
    const greeting = options.greeting || "Hola, soy el asistente de <b>productos Macroled</b>.";

    const aiLaunch = document.getElementById("aiLaunch");
    const aiPanel = document.getElementById("aiPanel");
    const aiBackdrop = document.getElementById("aiBackdrop");
    const aiMessages = document.getElementById("aiMessages");
    const aiTyping = document.getElementById("aiTyping");
    const aiSuggestions = document.getElementById("aiSuggestions");
    const aiForm = document.getElementById("aiForm");
    const aiInput = document.getElementById("aiInput");
    const aiClose = document.getElementById("aiClose");

    if (!aiPanel || !aiForm || !aiMessages) {
      console.warn("[asistente] Faltan elementos del widget en el DOM — no se inicializa.");
      return;
    }

    let aiBusy = false;
    let aiLastTrigger = null;
    const usedSuggestions = new Set();
    let askedCount = 0;

    function openAssistant(trigger) {
      aiLastTrigger = trigger || document.activeElement;
      if (aiBackdrop) {
        aiBackdrop.hidden = false;
        aiBackdrop.removeAttribute("hidden");
      }
      aiPanel.hidden = false;
      aiPanel.removeAttribute("hidden");
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          aiPanel.classList.add("is-open");
          if (aiBackdrop) aiBackdrop.classList.add("is-open");
        });
      });
      document.body.classList.add("assistant-open");
      try {
        const isTouchUi =
          window.matchMedia("(max-width: 640px)").matches ||
          window.matchMedia("(hover: none) and (pointer: coarse)").matches;
        if (aiInput) {
          if (isTouchUi) aiInput.blur();
          else aiInput.focus();
        }
      } catch (_) {}
    }

    function closeAssistant() {
      aiPanel.classList.remove("is-open");
      if (aiBackdrop) aiBackdrop.classList.remove("is-open");
      document.body.classList.remove("assistant-open");
      setTimeout(() => {
        aiPanel.hidden = true;
        if (aiBackdrop) aiBackdrop.hidden = true;
        if (aiLastTrigger && typeof aiLastTrigger.focus === "function") aiLastTrigger.focus();
      }, 280);
    }

    function linkifyHtml(html) {
      const wrap = document.createElement("div");
      /* La respuesta del agente puede traer HTML: se parsea en un <template> (inerte, no carga
         imágenes ni corre scripts) y solo se dejan etiquetas de texto y links http(s). */
      const tpl = document.createElement("template");
      tpl.innerHTML = String(html == null ? "" : html);
      const ALLOWED = { BR: 1, B: 1, STRONG: 1, I: 1, EM: 1, U: 1, P: 1, UL: 1, OL: 1, LI: 1, SPAN: 1, A: 1, CODE: 1, SMALL: 1 };
      (function clean(parent) {
        Array.prototype.slice.call(parent.childNodes).forEach(function (node) {
          if (node.nodeType === 3) return;
          if (node.nodeType !== 1) { node.remove(); return; }
          clean(node);
          if (!ALLOWED[node.tagName]) {
            if (/^(SCRIPT|STYLE|IFRAME|OBJECT|EMBED|TEMPLATE|SVG|MATH)$/.test(node.tagName)) node.remove();
            else node.replaceWith.apply(node, Array.prototype.slice.call(node.childNodes));
            return;
          }
          const href = node.tagName === "A" ? (node.getAttribute("href") || "").trim() : "";
          Array.prototype.slice.call(node.attributes).forEach(function (attr) { node.removeAttribute(attr.name); });
          if (href && /^(https?:|mailto:|tel:|\/(?!\/))/i.test(href)) node.setAttribute("href", href);
        });
      })(tpl.content);
      wrap.appendChild(tpl.content);
      function walk(node) {
        if (node.nodeType === 3) {
          const text = node.nodeValue;
          const re = /\b((?:https?:\/\/|www\.)[^\s<]+)/gi;
          if (!re.test(text)) return;
          re.lastIndex = 0;
          const frag = document.createDocumentFragment();
          let last = 0;
          let match;
          while ((match = re.exec(text))) {
            if (match.index > last) {
              frag.appendChild(document.createTextNode(text.slice(last, match.index)));
            }
            let raw = match[1];
            const punct = raw.match(/[),.;:!?]+$/);
            let hrefSrc = raw;
            let extra = "";
            if (punct) {
              hrefSrc = raw.slice(0, -punct[0].length);
              extra = punct[0];
            }
            const a = document.createElement("a");
            a.href = /^https?:\/\//i.test(hrefSrc) ? hrefSrc : "https://" + hrefSrc;
            a.target = "_blank";
            a.rel = "noopener noreferrer";
            a.textContent = hrefSrc;
            frag.appendChild(a);
            if (extra) frag.appendChild(document.createTextNode(extra));
            last = match.index + raw.length;
          }
          if (last < text.length) frag.appendChild(document.createTextNode(text.slice(last)));
          node.parentNode.replaceChild(frag, node);
        } else if (node.nodeType === 1) {
          if (node.tagName === "A") {
            node.setAttribute("target", "_blank");
            node.setAttribute("rel", "noopener noreferrer");
            return;
          }
          Array.prototype.slice.call(node.childNodes).forEach(walk);
        }
      }
      Array.prototype.slice.call(wrap.childNodes).forEach(walk);
      return wrap.innerHTML;
    }

    function addMsg(role, html) {
      const el = document.createElement("div");
      el.className = `ai-msg ${role}`;
      el.innerHTML = `<div class="ai-bubble">${role === "bot" ? linkifyHtml(html) : html}</div>`;
      aiMessages.appendChild(el);
      aiMessages.scrollTop = aiMessages.scrollHeight;
    }

    function renderSuggestions() {
      if (!aiSuggestions) return;
      if (askedCount >= 2) {
        aiSuggestions.innerHTML = "";
        return;
      }
      aiSuggestions.innerHTML = getSuggestions()
        .filter((s) => !usedSuggestions.has(s))
        .map((s) => `<button type="button" class="ai-chip">${s}</button>`)
        .join("");
    }

    async function askAI(question) {
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), AI_TIMEOUT_MS);
      try {
        const res = await fetch(N8N_WEBHOOK_URL, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          signal: controller.signal,
          body: JSON.stringify({
            ...getPayload(question),
            sessionId: window.MacroledSessionId,
          }),
        });
        clearTimeout(timeoutId);
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const data = await res.json();
        const item = Array.isArray(data) ? data[0] : data;
        if (item && item.resetSession) window.MacroledSessionId = newSessionId();
        const texto = item && (item.respuesta || item.output || item.answer);
        if (!texto) throw new Error("Respuesta vacía del agente");
        return String(texto).replace(/\n/g, "<br>");
      } catch (err) {
        clearTimeout(timeoutId);
        console.warn("[asistente] error consultando IA:", err);
        return fallbackHtml();
      }
    }

    async function ask(question) {
      const q = question.trim();
      if (!q || aiBusy) return;
      aiBusy = true;
      if (getSuggestions().includes(q)) usedSuggestions.add(q);
      askedCount += 1;
      if (aiSuggestions) aiSuggestions.innerHTML = "";
      addMsg("user", q.replace(/</g, "&lt;"));
      aiTyping.classList.add("is-on");
      aiForm.querySelector(".ai-send").disabled = true;

      let respuesta = localAnswer ? localAnswer(q) : null;
      if (respuesta) {
        await new Promise((r) => setTimeout(r, 300 + Math.random() * 250));
      } else {
        respuesta = await askAI(q);
      }

      aiTyping.classList.remove("is-on");
      addMsg("bot", respuesta);
      renderSuggestions();
      aiForm.querySelector(".ai-send").disabled = false;
      aiBusy = false;
    }

    if (aiLaunch) aiLaunch.addEventListener("click", (e) => openAssistant(e.currentTarget));
    if (aiClose) aiClose.addEventListener("click", closeAssistant);
    if (aiBackdrop) aiBackdrop.addEventListener("click", closeAssistant);
    if (aiSuggestions) {
      aiSuggestions.addEventListener("click", (e) => {
        const chip = e.target.closest(".ai-chip");
        if (chip) ask(chip.textContent);
      });
    }
    aiForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const q = aiInput.value;
      aiInput.value = "";
      ask(q);
    });
    function getFocusableEls() {
      const selector =
        'a[href], button:not([disabled]), textarea:not([disabled]), input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])';
      return Array.from(aiPanel.querySelectorAll(selector)).filter(
        (el) => el.offsetParent !== null
      );
    }

    document.addEventListener("keydown", (e) => {
      if (!aiPanel.classList.contains("is-open")) return;
      if (e.key === "Escape") {
        closeAssistant();
        return;
      }
      if (e.key === "Tab") {
        const focusable = getFocusableEls();
        if (!focusable.length) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        } else if (!aiPanel.contains(document.activeElement)) {
          e.preventDefault();
          first.focus();
        }
      }
    });

    addMsg("bot", greeting);
    renderSuggestions();
    window.MacroledAssistantOpen = openAssistant;
    return { openAssistant, closeAssistant, renderSuggestions, ask };
  }

  window.MacroledAssistant = { init };
})();

(function () {
  "use strict";
  if (!window.MacroledAssistant) return;

  function getPayload(question) {
    const s = typeof state !== "undefined" ? state : {};
    const selected = s.selected || {};
    const filtros = {};
    ["tipo_descarga", "tipo_archivo", "macrofamilia"].forEach((field) => {
      if (selected[field] && selected[field].size) filtros[field] = [...selected[field]];
    });
    return {
      pregunta: question,
      contexto: "descargas",
      busqueda: s.query || "",
      filtros,
      sessionId: window.MacroledSessionId,
    };
  }

  try {
    window.MacroledAssistant.init({
      greeting: `Hola, soy el asistente de <b>productos Macroled</b>. Preguntame por un producto o su documentación técnica.`,
      getPayload,
      fallbackHtml: () =>
        `No pude responder esa consulta técnica. Probá reformular la pregunta o revisá la ficha / manual del producto.`,
    });
  } catch (err) {
    console.error("[asistente-descargas] no se pudo inicializar:", err);
  }
})();
