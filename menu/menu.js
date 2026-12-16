/* MACROLED MENU
   CDN: https://cdn.jsdelivr.net/gh/julietaromano-wq/macroled@main/menu/menu.js
   Cargar despues de: https://cdn.jsdelivr.net/npm/typesense@1.8.2/dist/typesense.min.js
*/
/* =========================================================
   MACROLED MEGAMENU — DATA
   Acá está TODA la info del menú: familias, subfamilias,
   cantidad de productos, imagen y link.
   Para agregar/sacar/reordenar una subfamilia, tocás
   directamente este array. No hay que tocar HTML ni CSS.
   ========================================================= */

const CDN = "https://d1zltvqju4u8ql.cloudfront.net/fit-in";

const LINEALES_PRO_ITEMS = [
  { name: "Lineales", count: "6 Productos", img: `${CDN}/250x250/MACROLED/WEB/LP-FCP-1200-30W-B-CCT_FRONT.webp`, href: "/productos?macrofamilia=Luminarias+de+Proyecto&familia=Lineales+PRO&subfamilia=Lineales+PRO" },
  { name: "Lente Difusor", count: "9 Productos", img: `${CDN}/180x180/MACROLED/WEB/PORTADA-DIFUSORES-LINEALES-PRO.webp`, href: "/productos?macrofamilia=Luminarias+de+Proyecto&familia=Lineales+PRO&subfamilia=Lente+Difusor" },
  { name: "Conectores", count: "3 Productos", img: `${CDN}/140x140/MACROLED/WEB/PORTADA-CONECTORES-LINEALES-PRO.webp`, href: "/productos?macrofamilia=Luminarias+de+Proyecto&familia=Lineales+PRO&subfamilia=Conectores" },
  { name: "Accesorios", count: "4 Productos", img: `${CDN}/180x180/MACROLED/WEB/LP-SUSP_PERS.webp`, href: "/productos?macrofamilia=Luminarias+de+Proyecto&familia=Lineales+PRO&subfamilia=Accesorios" },
  { name: "Driver", count: "5 Productos", img: `${CDN}/140x140/MACROLED/WEB/PORTADA-DRIVERS-LINEALES-PRO.webp`, href: "/productos?macrofamilia=Luminarias+de+Proyecto&familia=Lineales+PRO&subfamilia=Driver" },
];
const LINEALES_PRO_GROUP = {
  group: "Lineales PRO",
  href: "/productos?macrofamilia=Luminarias+de+Proyecto&familia=Lineales+PRO",
  isNew: true,
  items: LINEALES_PRO_ITEMS,
};

const MEGAMENU_DATA = [
  {
    id: "lamparas",
    label: "Lámparas",
    viewAllHref: "#",
    promo: {
      tagline: "Iluminá cada ambiente con estilo",
      subtitle: "Línea completa de lámparas para uso residencial y comercial, con diseños que combinan funcionalidad y estética.",
    },
    layout: "flat",
    items: [
      { name: "Bulbos", count: "9 Productos", img: `${CDN}/filters:format(webp)/MACROLED/250/bulbosnew.png`, href: "/productos?macrofamilia=L%C3%A1mparas&familia=Bulbos" },
      { name: "Bulbones", count: "19 Productos", img: `${CDN}/filters:format(webp)/MACROLED/250/bulbonesnew.png`, href: "/productos?macrofamilia=L%C3%A1mparas&familia=Bulbones" },
      { name: "Filamento", count: "29 Productos", img: `${CDN}/filters:format(webp)/MACROLED/250/filamentonewn.png`, href: "/productos?macrofamilia=L%C3%A1mparas&familia=Filamento" },
      { name: "Bipin", count: "8 Productos", img: `${CDN}/filters:format(webp)/MACROLED/250/bipinnewn.png`, href: "#" },
      { name: "Par LED", count: "3 Productos", img: `${CDN}/filters:format(webp)/MACROLED/250/par-lednewn.png`, href: "#" },
      { name: "Dicroicas", count: "10 Productos", img: `${CDN}/filters:format(webp)/MACROLED/250/dricoicasnewn.png`, href: "#" },
      { name: "Tubos LED", count: "8 Productos", img: `${CDN}/filters:format(webp)/MACROLED/250/tubos.png`, href: "#" },
      { name: "AR111", count: "11 Productos", img: `${CDN}/filters:format(webp)/MACROLED/250/ar111new.png`, href: "#" },
      { name: "Smart", count: "2 Productos", img: `${CDN}/filters:format(webp)/MACROLED/250/smartnew.png`, href: "/productos?macrofamilia=L%C3%A1mparas&smart=1", isSmart: true },
    ],
  },
  {
    id: "artefactos-lamparas",
    label: "Artefactos para Lámparas",
    viewAllHref: "#",
    promo: {
      tagline: "La base perfecta para tu iluminación",
      subtitle: "Portalámparas, estructuras y accesorios pensados para dar soporte y terminación profesional a cada instalación.",
    },
    layout: "grouped",
    groups: [
      { group: "Policarbonato", items: [
        { name: "Embutir Dicroica", count: "28 Productos", img: `${CDN}/filters:format(webp)/MACROLED/250/policarbonato-embutir-dicroica.png`, href: "#" },
        { name: "Embutir AR111", count: "28 Productos", img: `${CDN}/filters:format(webp)/MACROLED/250/policarbonato-embutir-ar111.png`, href: "#" },
        { name: "Plafón Dicroica", count: "28 Productos", img: `${CDN}/filters:format(webp)/MACROLED/250/policarbonato-aplicar-dicroica.png`, href: "#" },
        { name: "Exterior Dicroica", count: "28 Productos", img: `${CDN}/filters:format(webp)/MACROLED/250/policarbonato-exterior-dicroica.png`, href: "/productos?macrofamilia=Artefactos+para+L%C3%A1mparas&familia=Exterior+Dicroica" },
      ]},
      { group: "Acero", items: [
        { name: "Embutir Dicroica", count: "28 Productos", img: `${CDN}/filters:format(webp)/MACROLED/250/acero-embutir-dicroica.png`, href: "#" },
        { name: "Embutir AR111", count: "28 Productos", img: `${CDN}/filters:format(webp)/MACROLED/250/acero-embutir-ar111.png`, href: "#" },
        { name: "Plafón Dicroica", count: "28 Productos", img: `${CDN}/filters:format(webp)/MACROLED/250/acero-aplicar-dicroica.png`, href: "#" },
        { name: "Plafón AR111", count: "28 Productos", img: `${CDN}/filters:format(webp)/MACROLED/250/acero-aplicar-ar111.png`, href: "/productos?macrofamilia=Artefactos+para+L%C3%A1mparas&familia=Plaf%C3%B3n+AR111" },
      ]},
      { group: "Aluminio", items: [
        { name: "Embutir Dicroica", count: "28 Productos", img: `${CDN}/filters:format(webp)/MACROLED/250/aluminio-embutir-dicroica.png`, href: "#" },
        { name: "Estacas Móviles", count: "28 Productos", img: `${CDN}/filters:format(webp)/MACROLED/250/estacas-moviles.png`, href: "/productos?macrofamilia=Artefactos+para+L%C3%A1mparas&familia=Estacas+M%C3%B3viles" },
      ]},
      { group: "Otros", items: [
        { name: "Guirnaldas", count: "28 Productos", img: `${CDN}/filters:format(webp)/MACROLED/250/guirnaldas.png`, href: "/productos?macrofamilia=Artefactos+para+L%C3%A1mparas&familia=Guirnaldas" },
        { name: "Portalámparas", count: "28 Productos", img: `${CDN}/filters:format(webp)/MACROLED/250/portalamparas.png`, href: "/productos?macrofamilia=Artefactos+para+L%C3%A1mparas&familia=Portal%C3%A1mparas" },
        { name: "Tubos", count: "28 Productos", img: `${CDN}/filters:format(webp)/MACROLED/250/artefactos-tubos.png`, href: "/productos?macrofamilia=Artefactos+para+L%C3%A1mparas&familia=Artefactos+Tubos" },
      ]},
    ],
  },
  {
    id: "luminarias-int",
    label: "Luminarias Interior",
    viewAllHref: "/productos?macrofamilia=Luminarias+Interior",
    promo: {
      tagline: "Confort lumínico para cada espacio interior",
      subtitle: "Soluciones integradas que combinan estética y eficiencia para hogares, oficinas y comercios.",
    },
    layout: "grouped",
    groups: [
      { group: null, items: [
        { name: "Listones LED", count: "28 Productos", img: `${CDN}/filters:format(webp)/MACROLED/250/liston-led.png`, href: "/productos?macrofamilia=Luminarias+Interior&familia=Listones+LED" },
        { name: "Luces de Emergencia", count: "28 Productos", img: `${CDN}/filters:format(webp)/MACROLED/250/emergencia.png`, href: "/productos?macrofamilia=Luminarias+Interior&familia=Luces+de+Emergencia" },
      ]},
      { group: "Paneles", href: "/productos?macrofamilia=Luminarias+Interior&familia=Paneles", items: [
        { name: "6 a 24W", count: "28 Productos", img: `${CDN}/filters:format(webp)/MACROLED/250/plafon-platil.png`, href: "/productos?macrofamilia=Luminarias+Interior&familia=Paneles&subfamilia=6+a+24W" },
        { name: "6 a 36 Backlight CCT", count: "28 Productos", img: `${CDN}/250x250/MACROLED/WEB/GRAN-FORMATO-P40.webp`, href: "/productos?macrofamilia=Luminarias+Interior&familia=Paneles&subfamilia=6+a+36+Backlight+CCT", isNew: true },
        { name: "Móviles", count: "4 Productos", img: `${CDN}/filters:format(webp)/MACROLED/250/moviles.png`, href: "/productos?macrofamilia=Luminarias+Interior&familia=Paneles&subfamilia=M%C3%B3viles" },
        { name: "COB", count: "1 Producto", img: `${CDN}/filters:format(webp)/MACROLED/250/premium.png`, href: "/productos?macrofamilia=Luminarias+Interior&familia=Paneles&subfamilia=COB" },
        { name: "Drivers", count: "28 Productos", img: `${CDN}/250x250/MACROLED/WEB/DRIVERS.webp`, href: "/productos?macrofamilia=Luminarias+Interior&familia=Paneles&subfamilia=Drivers" },
        { name: "Accesorios", count: "28 Productos", img: `${CDN}/filters:format(webp)/MACROLED/250/accesorios-paneles.png`, href: "/productos?macrofamilia=Luminarias+Interior&familia=Paneles&subfamilia=Accesorios" },
      ]},
    ],
  },
  {
    id: "luminarias-ext",
    label: "Luminarias Exterior",
    viewAllHref: "/productos?macrofamilia=Luminarias+Exterior",
    promo: {
      tagline: "Iluminación que resiste todo, en cualquier lugar",
      subtitle: "Soluciones robustas con protección IP para exteriores, fachadas, jardines y espacios públicos.",
    },
    layout: "grouped",
    groups: [
      { group: null, items: [
        { name: "Tortugas", count: "28 Productos", img: `${CDN}/filters:format(webp)/MACROLED/250/tortugas.png`, href: "/productos?macrofamilia=Luminarias+Exterior&familia=Tortugas" },
        { name: "Estanco Premium", count: "28 Productos", img: `${CDN}/filters:format(webp)/MACROLED/250/lineales.png`, href: "/productos?macrofamilia=Luminarias+Exterior&familia=Estanco+Premium" },
        { name: "Estacas Móviles", count: "28 Productos", img: `${CDN}/filters:format(webp)/MACROLED/250/estacas-led-integrado.png`, href: "/productos?macrofamilia=Luminarias+Exterior&familia=Estacas+M%C3%B3viles" },
        { name: "Solar", count: "28 Productos", img: `${CDN}/2000x2000/MACROLED/WEB/ASP-1.5W-IP54WW_FRONT.webp`, href: "/productos?macrofamilia=Luminarias+Exterior&familia=Solar" },
      ]},
      { group: "Reflectores", href: "/productos?macrofamilia=Luminarias+Exterior&familia=Reflectores", items: [
        { name: "Reflectores PRO 2026", count: "16 Productos", img: `${CDN}/filters:format(webp)/250x250/MACROLED/WEB/REFLECTORES-PRO.webp`, href: "/productos?macrofamilia=Luminarias+Exterior&familia=Reflectores&subfamilia=Reflectores+PRO+2026", isNew: true },
        { name: "Reflectores PRO 2025", count: "10 Productos", img: `${CDN}/filters:format(webp)/MACROLED/250/reflectores-pro.png`, href: "/productos?macrofamilia=Luminarias+Exterior&familia=Reflectores&subfamilia=Reflectores+PRO+2025" },
        { name: "Reflectores Smart", count: "2 Productos", img: `${CDN}/filters:format(webp)/MACROLED/250/reflectores-smart.png`, href: "/productos?macrofamilia=Luminarias+Exterior&familia=Reflectores&subfamilia=Reflectores+Smart", isSmart: true },
        { name: "Reflectores Standard", count: "9 Productos", img: `${CDN}/filters:format(webp)/250x250/MACROLED/WEB/REFLECTORES-STANDARD.webp`, href: "/productos?macrofamilia=Luminarias+Exterior&familia=Reflectores&subfamilia=Reflectores+Standard" },
        { name: "Reflectores Classic", count: "10 Productos", img: `${CDN}/filters:format(webp)/MACROLED/WEB/REFLECTORES-CLASSIC.webp`, href: "/productos?macrofamilia=Luminarias+Exterior&familia=Reflectores&subfamilia=Reflectores+Classic" },
        { name: "Reflectores ECO", count: "7 Productos", img: `${CDN}/2000x2000/filters:format(webp)/MACROLED/2000/7428325574281a.png`, href: "/productos?macrofamilia=Luminarias+Exterior&familia=Reflectores&subfamilia=Reflectores+ECO" },
      ]},
    ],
  },
  {
    id: "luminarias-proyecto",
    label: "Luminarias de Proyecto",
    viewAllHref: "#",
    promo: {
      tagline: "Pensadas a medida de cada obra",
      subtitle: "Línea completa de luminarias profesionales diseñadas para proyectos de iluminación deportiva e industrial, que combinan alto rendimiento, eficiencia energética y durabilidad.",
    },
    layout: "grouped",
    groups: [
      LINEALES_PRO_GROUP,
      { group: "Reflectores", items: [
        { name: "Invictus", count: "28 Productos", img: `${CDN}/250x250/filters:format(png)/MACROLED/1000/INVICTUS-1000W-10D-857.png`, href: "#" },
        { name: "Titan", count: "28 Productos", img: `${CDN}/filters:format(webp)/MACROLED/250/titan.png`, href: "#" },
        { name: "Focus", count: "28 Productos", img: `${CDN}/filters:format(webp)/MACROLED/250/focus.png`, href: "#" },
        { name: "Olimpus G2", count: "12 Productos", img: `${CDN}/250x250/filters:format(webp)/MACROLED/WEB/OLIMPUSG2-BR-500W-750W_HERO.png`, href: "/productos?macrofamilia=Luminarias+de+Proyecto&familia=Reflectores&subfamilia=Olimpus+G2", isNew: true },
        { name: "Olimpus", count: "28 Productos", img: `${CDN}/filters:format(webp)/MACROLED/250/olimpus.png`, href: "#" },
        { name: "Industrial", count: "28 Productos", img: `${CDN}/filters:format(webp)/MACROLED/250/industrial.png`, href: "/productos?macrofamilia=Luminarias+de+Proyecto&familia=Reflectores&subfamilia=Reflector+Industrial" },
      ]},
      { group: "Galponeras", items: [
        { name: "Highbay PRO 2026", count: "7 Productos", img: `${CDN}/filters:format(webp)/MACROLED/250/PHB-200W-90D-857-CW.png`, href: "#", isNew: true },
        { name: "Highbay PRO", count: "3 Productos", img: `${CDN}/filters:format(webp)/MACROLED/250/PHB-200W-90D-857-CW.png`, href: "#" },
        { name: "Highbay Classic", count: "4 Productos", img: `${CDN}/filters:format(webp)/MACROLED/250/galponeras-eco.webp`, href: "#" },
        { name: "Highbay Standard", count: "4 Productos", img: `${CDN}/filters:format(webp)/MACROLED/250/SHB-200W.png`, href: "#" },
      ]},
      { group: "Paneles", href: "/productos?macrofamilia=Luminarias+de+Proyecto&familia=Paneles", items: [
        { name: "Downlight PRO", count: "2 Productos", img: `${CDN}/500x500/filters:format(webp)/MACROLED/WEB/PDLR-36W-830-WW_FRONT.webp`, href: "/productos?macrofamilia=Luminarias+de+Proyecto&familia=Paneles&subfamilia=Downlight+PRO", isNew: true },
        { name: "Downlight Standard", count: "2 Productos", img: `${CDN}/500x500/filters:format(webp)/MACROLED/WEB/SDLR-36W-830-WW_FRONT.webp`, href: "/productos?macrofamilia=Luminarias+de+Proyecto&familia=Paneles&subfamilia=Downlight+Standard", isNew: true },
        { name: "Gran Formato Backlight 36W", count: "2 Productos", img: `${CDN}/250x250/MACROLED/WEB/GRAN-FORMATO-P40.webp`, href: "/productos?macrofamilia=Luminarias+de+Proyecto&familia=Paneles&subfamilia=Backlight+36W", isNew: true },
        { name: "Gran Formato 40W", count: "4 Productos", img: `${CDN}/250x250/MACROLED/WEB/GRAN-FORMATO-P40.webp`, href: "/productos?macrofamilia=Luminarias+de+Proyecto&familia=Paneles&subfamilia=Gran+Formato+40W" },
        { name: "Gran Formato 48W", count: "4 Productos", img: `${CDN}/250x250/MACROLED/WEB/GRAN-FORMATO-P40.webp`, href: "/productos?macrofamilia=Luminarias+de+Proyecto&familia=Paneles&subfamilia=Gran+Formato+48W" },
      ]},
      { group: "Luz de Calle", items: [
        { name: "Standard", count: "28 Productos", img: `${CDN}/250x250/MACROLED/WEB/SLG2-100W-757-CW_FRONT.webp`, href: "#", isNew: true },
        { name: "Lumax", count: "28 Productos", img: `${CDN}/filters:format(webp)/MACROLED/250/lumax.png`, href: "#", isNew: true },
        { name: "PLAE", count: "4 Productos", img: `${CDN}/250x250/filters:format(webp)/MACROLED/2000/PLAE-200W.png`, href: "/productos?macrofamilia=Luminarias+de+Proyecto&familia=Luz+de+Calle&subfamilia=PLAE", isNew: true },
        { name: "Pública", count: "28 Productos", img: `${CDN}/filters:format(webp)/MACROLED/250/luz-de-calle.png`, href: "#" },
        { name: "Solar", count: "28 Productos", img: `${CDN}/filters:format(webp)/MACROLED/250/proyectoSolar.png`, href: "/productos?macrofamilia=Luminarias+de+Proyecto&familia=Solar" },
      ]},
      { group: "Farolas", items: [
        { name: "PRO", count: "28 Productos", img: `${CDN}/filters:format(webp)/MACROLED/250/farolas.png`, href: "#" },
      ]},
    ],
  },
  {
    id: "rieles-magneticos",
    label: "Skyline",
    viewAllHref: "/productos?macrofamilia=Skyline",
    promo: {
      tagline: "Macroled Skyline",
      subtitle: "La línea Macroled Skyline redefine la iluminación arquitectónica con un sistema de rieles magnéticos de 48V, pensado para ofrecer seguridad, versatilidad y una estética premium en cualquier tipo de espacio.",
    },
    layout: "flat",
    items: [
      { name: "Luminarias", count: "28 Productos", img: `${CDN}/filters:format(webp)/MACROLED/250/skyline.png`, href: "/productos?macrofamilia=Skyline&familia=Luminarias" },
      { name: "Rieles y Accesorios", count: "28 Productos", img: `${CDN}/filters:format(webp)/MACROLED/250/skyline-rieles.png`, href: "/productos?macrofamilia=Skyline&familia=Rieles+y+Accesorios" },
      { name: "Fuentes", count: "28 Productos", img: `${CDN}/filters:format(webp)/MACROLED/250/skyline-fuentes.png`, href: "/productos?macrofamilia=Skyline&familia=Fuentes" },
    ],
  },
  {
    id: "tiras-led",
    label: "Tiras LED",
    viewAllHref: "#",
    promo: {
      tagline: "Flexibilidad infinita para tu proyecto",
      subtitle: "Perfectas para iluminación decorativa, arquitectónica o funcional, adaptándose a cualquier superficie.",
    },
    layout: "flat",
    items: [
      { name: "2835", count: "22 Productos", img: `${CDN}/filters:format(webp)/MACROLED/250/smd2835.png`, href: "/productos?macrofamilia=Tiras+LED&familia=Tiras+SMD&subfamilia=2835" },
      { name: "5050", count: "27 Productos", img: `${CDN}/filters:format(webp)/MACROLED/250/smd5050a.png`, href: "/productos?macrofamilia=Tiras+LED&familia=Tiras+SMD&subfamilia=5050" },
      { name: "2216", count: "1 Producto", img: `${CDN}/filters:format(webp)/MACROLED/250/smd2216.png`, href: "/productos?macrofamilia=Tiras+LED&familia=Tiras+SMD&subfamilia=2216" },
      { name: "COB", count: "15 Productos", img: `${CDN}/filters:format(webp)/MACROLED/250/cob.png`, href: "/productos?macrofamilia=Tiras+LED&familia=Tiras+COB", isNew: true },
      { name: "NEON", count: "45 Productos", img: `${CDN}/filters:format(webp)/MACROLED/250/neon.png`, href: "/productos?macrofamilia=Tiras+LED&familia=Tiras+Ne%C3%B3n", isNew: true },
      { name: "Perfilería", count: "67 Productos", img: `${CDN}/filters:format(webp)/MACROLED/250/perfileria.png`, href: "/productos?macrofamilia=Tiras+LED&familia=Perfiles+de+Aluminio", isNew: true },
      { name: "Sensores", count: "5 Productos", img: `${CDN}/filters:format(webp)/MACROLED/250/sensores.png`, href: "/productos?macrofamilia=Tiras+LED&familia=Sensores", isNew: true },
      { name: "Accesorios", count: "22 Productos", img: `${CDN}/filters:format(webp)/MACROLED/250/conectores-tiras-LED-2.png`, href: "/productos?macrofamilia=Tiras+LED&familia=Tiras+SMD&subfamilia=Conectores", isNew: true },
      { name: "Controladoras", count: "11 Productos", img: `${CDN}/filters:format(webp)/MACROLED/250/controladoras.png`, href: "/productos?macrofamilia=Tiras+LED&familia=Controladoras", isSmart: true },
      { name: "Fuentes", count: "Powerswitch", img: `${CDN}/filters:format(webp)/MACROLED/250/fuentes.png`, href: "https://www.powerswitch.com.ar/fuentes", targetBlank: true },
    ],
  },
  {
    id: "decorativas",
    label: "Decorativas",
    viewAllHref: "#",
    promo: {
      tagline: "Diseño que ilumina, luz que decora",
      subtitle: "Piezas pensadas para ser protagonistas del ambiente, no solo para iluminar.",
    },
    layout: "flat",
    items: [
      { name: "Inalámbricas", count: "28 Productos", img: `${CDN}/filters:format(webp)/MACROLED/250/veladores-inalambricos.png`, href: "#" },
      { name: "De Mesa", count: "28 Productos", img: `${CDN}/filters:format(webp)/MACROLED/250/veladores2.png`, href: "#" },
      { name: "De Pie", count: "28 Productos", img: `${CDN}/filters:format(webp)/MACROLED/250/veladores-de-pie.png`, href: "#" },
    ],
  },
  {
    id: "monaco",
    label: "Mónaco",
    viewAllHref: "/productos?macrofamilia=M%C3%B3naco",
    promo: {
      tagline: "El detalle que hace la diferencia",
      subtitle: "Línea Mónaco con diseño moderno y terminaciones premium para todo tipo de proyecto.",
    },
    layout: "flat",
    items: [
      { name: "Armadas", count: "87 Productos", img: "https://s3.coresagroup.com/MACROLED/250/milan.png", href: "/productos?macrofamilia=M%C3%B3naco&familia=Armadas" },
      { name: "Despiece", count: "25 Productos", img: `${CDN}/filters:format(webp)/MACROLED/250/milan-bastidores.png`, href: "/productos?macrofamilia=M%C3%B3naco&familia=Despiece" },
      { name: "Tapas", count: "75 Productos", img: `${CDN}/filters:format(webp)/MACROLED/250/milan-tapas.png`, href: "/productos?macrofamilia=M%C3%B3naco&familia=Tapas" },
      { name: "Luz guía", count: "10 Productos", img: `${CDN}/filters:format(webp)/250x250/MACROLED/WEB/portada_luz_pasillo.webp`, href: "/productos?macrofamilia=M%C3%B3naco&familia=Luz+Gu%C3%ADa", isNew: true },
      { name: "Tapa Exterior", count: "3 Productos", img: `${CDN}/250x250/MACROLED/WEB/M-CR-EXT-B_FRONT.webp`, href: "/productos?macrofamilia=M%C3%B3naco&familia=Tapa+exterior", isNew: true },
    ],
  },
  {
    id: "interruptores-tomas",
    label: "Interruptores y Tomas",
    viewAllHref: "#",
    promo: {
      tagline: "El detalle que hace la diferencia",
      subtitle: "Línea de interruptores y tomas con diseño moderno y terminaciones premium para todo tipo de proyecto.",
    },
    layout: "flat",
    items: [
      { name: "DUBAI", count: "16 Productos", imgs: [`${CDN}/250x250/filters:format(webp)/MACROLED/WEB/DUBAI-S-2CH-B_FRONT.png`, `${CDN}/250x250/filters:format(webp)/MACROLED/WEB/DUBAI-S-2CH-N_FRONT.png`], href: "#", isNew: true, isSmart: true },
      { name: "LIMA", count: "61 Productos", img: "https://s3.coresagroup.com/MACROLED/250/lima.webp", href: "#", isNew: true },
      { name: "ROMA", count: "13 Productos", img: "https://s3.coresagroup.com/MACROLED/250/roma.png", href: "#", isSmart: true },
      { name: "TOKIO", count: "9 Productos", img: "https://s3.coresagroup.com/MACROLED/250/tokio.png", href: "#" },
      { name: "KINETIC", count: "6 Productos", img: `${CDN}/filters:format(webp)/MACROLED/250/kinetic.png`, href: "#", isSmart: true },
    ],
  },
  {
    id: "sensores",
    label: "Sensores y Fotocélulas",
    viewAllHref: "/productos?macrofamilia=Sensores+y+Fotoc%C3%A9lulas",
    promo: {
      tagline: "Iluminación inteligente, encendido automático",
      subtitle: "Tecnología que suma eficiencia y comodidad, activando la luz solo cuando la necesitás.",
    },
    layout: "flat",
    items: [
      { name: "Smart", count: "8 Productos", img: `${CDN}/filters:format(webp)/MACROLED/250/sensores-smart.png`, href: "/productos?macrofamilia=Sensores+y+Fotoc%C3%A9lulas&smart=1", isSmart: true },
      { name: "Sensores", count: "9 Productos", img: `${CDN}/filters:format(webp)/MACROLED/250/sensores-y-fotocelulas.png`, href: "/productos?macrofamilia=Sensores+y+Fotoc%C3%A9lulas&familia=Sensores" },
      { name: "Fotocélulas", count: "5 Productos", img: `${CDN}/filters:format(webp)/MACROLED/250/fotocelulas.png`, href: "/productos?macrofamilia=Sensores+y+Fotoc%C3%A9lulas&familia=Fotoc%C3%A9lulas" },
    ],
  },
  {
    id: "luces-auto",
    label: "Luces de Auto",
    viewAllHref: "#",
    promo: {
      tagline: "Visibilidad y estilo también en la ruta",
      subtitle: "Línea de iluminación automotriz con tecnología LED de alto impacto.",
      partner: {
        text: "*Esta línea de productos es comercializada por nuestro aliado comercial:",
        logo: "https://cdn.prod.website-files.com/65f1fdd7248b6709fdebe904/69eb798acdad6614737fd0fa_em-estrada.svg",
        alt: "EM Estrada",
      },
    },
    layout: "flat",
    items: [
      { name: "Lámparas Principales", count: "35 Productos", img: `${CDN}/filters:format(webp)/250x250/MACROLED/WEB/luces-auto/principales/principales_portada.png`, href: "#" },
      { name: "Lámparas Auxiliares", count: "61 Productos", img: `${CDN}/filters:format(webp)/250x250/MACROLED/WEB/luces-auto/auxiliares/auxiliares-portada.png`, href: "#" },
      { name: "Faros y Barras", count: "33 Productos", img: `${CDN}/filters:format(webp)/250x250/MACROLED/WEB/luces-auto/farosybarras/portada_faros.png`, href: "#" },
    ],
  },
];

if (typeof window !== "undefined") window.MEGAMENU_DATA = MEGAMENU_DATA;
if (typeof module !== "undefined") module.exports = MEGAMENU_DATA;

(function () {
  function useStagingSlugs() {
    try {
      return /(?:^|\/)nuevo-/.test(window.location.pathname || "");
    } catch (err) {
      return false;
    }
  }

  function localizeHref(href) {
    if (!href || href === "#") return href;
    var raw = String(href);
    if (/^(mailto:|tel:|javascript:)/i.test(raw)) return href;
    try {
      var url = new URL(raw, window.location.href);
      var host = (url.hostname || "").replace(/^www\./, "").toLowerCase();
      var ours = host === "macroled.webflow.io"
        || host === "macroled.com.ar"
        || host === "macroled.com"
        || host === (window.location.hostname || "").replace(/^www\./, "").toLowerCase();
      if (!ours) return href;
      var slug = url.pathname.replace(/^\/+|\/+$/g, "");
      if (slug === "arq") return "https://www.macroled.com.ar/arq";
      if (slug === "casafoa") return "https://www.macroled.com.ar/casafoa";
      if (slug === "nuevo-productos") {
        url.pathname = "/productos";
      } else if (slug === "nuevo-home-final" || slug === "nuevo-home") {
        url.pathname = useStagingSlugs() ? "/nuevo-home-final" : "/";
      } else if (!useStagingSlugs() && slug.indexOf("nuevo-") === 0) {
        url.pathname = "/" + slug.slice(6);
      }
      return url.pathname + url.search + url.hash;
    } catch (err) {
      return href;
    }
  }

  var ALL_PRODUCTS_URL = "/productos";
  var HOME_URL = localizeHref("/nuevo-home-final") || "/";
  var CATALOG_QS_KEY = "macroled_catalog_qs";

  function saveCatalogQuery(href) {
    try {
      var url = new URL(href, window.location.origin);
      var path = url.pathname.replace(/\/+$/, "") || "/";
      if (path !== "/productos") return;
      var qs = (url.search || "").replace(/^\?/, "");
      if (qs) sessionStorage.setItem(CATALOG_QS_KEY, qs);
      else sessionStorage.removeItem(CATALOG_QS_KEY);
    } catch (err) {}
  }
  var GROUP_AS_FAMILIA = {
    "interruptores-tomas": true,
    "luminarias-proyecto": true
  };
  // En artefactos el grupo es la materialidad (subfamilia), no la familia.
  var GROUP_AS_SUBFAMILIA = {
    "artefactos-lamparas": true
  };
  var FAMILIA_ALIAS = {
    "Titan": "TITAN",
    "Olimpus": "Olimpus",
    "Industrial": "Reflector Industrial",
    "Inalámbricas": "Luminarias Inalámbricas",
    "De Mesa": "Luminarias de Mesa",
    "De Pie": "Luminarias de Pie",
    "LIMA": "Lima",
    "ROMA": "Roma",
    "TOKIO": "Tokio",
    "DUBAI": "Dubai",
    "KINETIC": "Kinetic",
    "Faros y Barras": "Faros y barras",
    "Luz guía": "Luz Guía",
    "Tapa Exterior": "Tapa exterior",
    "Par LED": "PAR LED"
  };
  function aliasName(name) {
    return FAMILIA_ALIAS[name] || name;
  }
  function familiaFromItem(family, item) {
    return aliasName(item.name);
  }
  function catalogUrl(macro, familia, subfamilia) {
    var p = new URLSearchParams();
    if (macro) p.set("macrofamilia", macro);
    if (familia) p.set("familia", familia);
    if (subfamilia) p.set("subfamilia", subfamilia);
    var qs = p.toString();
    return ALL_PRODUCTS_URL + (qs ? "?" + qs : "");
  }
  function hydrateHrefs(data) {
    (data || []).forEach(function (family) {
      if (!family.viewAllHref || family.viewAllHref === "#") {
        family.viewAllHref = catalogUrl(family.label);
      } else {
        family.viewAllHref = localizeHref(family.viewAllHref);
      }
      (family.items || []).forEach(function (item) {
        if (!item.href || item.href === "#") {
          item.href = catalogUrl(family.label, familiaFromItem(family, item));
        } else {
          item.href = localizeHref(item.href);
        }
      });
      (family.groups || []).forEach(function (g) {
        if (g.href) {
          g.href = localizeHref(g.href);
        } else if (GROUP_AS_FAMILIA[family.id] && g.group) {
          g.href = catalogUrl(family.label, g.group);
        }
        (g.items || []).forEach(function (item) {
          if (item.href && item.href !== "#") {
            item.href = localizeHref(item.href);
            return;
          }
          if (GROUP_AS_SUBFAMILIA[family.id] && g.group) {
            item.href = catalogUrl(family.label, aliasName(item.name), g.group === "Otros" ? "" : g.group);
          } else if (GROUP_AS_FAMILIA[family.id] && g.group) {
            item.href = catalogUrl(family.label, g.group, aliasName(item.name));
          } else {
            item.href = catalogUrl(family.label, aliasName(item.name));
          }
        });
      });
    });
  }
  if (typeof window !== "undefined" && window.MEGAMENU_DATA) {
    hydrateHrefs(window.MEGAMENU_DATA);
  }
  window.MACROLED_MENU = window.MACROLED_MENU || {};
  window.MACROLED_MENU.catalogUrl = catalogUrl;
  window.MACROLED_MENU.localizeHref = localizeHref;
  window.MACROLED_MENU.saveCatalogQuery = saveCatalogQuery;
  window.MACROLED_MENU.ALL_PRODUCTS_URL = ALL_PRODUCTS_URL;
  window.MACROLED_MENU.HOME_URL = HOME_URL;
})();

/* =========================================================
   Conteos live desde Typesense (multi_search, per_page:0).
   No bloquea el menú: pinta con el count estático y lo
   reemplaza cuando llega la respuesta.
   Items con smart=1 se omiten (Typesense no filtra smart
   sin cargar SKUs; se deja el count hardcodeado).
   ========================================================= */
(function () {
  var TS_HOST = "https://typesense.coresagroup.com";
  var TS_API_KEY = "wpbpJ1lMSHi0ZZlB9CHY1fktyn2LqzLJ";
  var COLLECTION = "macroled";
  var BASE_FILTER = "tipo_registro:=producto && es_principal:true && publicar:=true";
  var QUERY_BY = "nombre_typesense,sku,descripcion";
  var BATCH_SIZE = 40;

  function formatCount(n) {
    n = Number(n) || 0;
    return n === 1 ? "1 Producto" : n + " Productos";
  }

  function escapeTsValue(v) {
    return "`" + String(v == null ? "" : v).replace(/`/g, "") + "`";
  }

  function isSmartParam(raw) {
    var v = String(raw || "").trim().toLowerCase();
    return v === "1" || v === "si" || v === "true" || v === "yes";
  }

  function parseCatalogHref(href) {
    if (!href || href === "#") return null;
    try {
      var url = new URL(href, window.location.href);
      var path = url.pathname.replace(/\/+$/, "") || "/";
      if (path !== "/productos" && path !== "/nuevo-productos") return null;
      var macro = (url.searchParams.get("macrofamilia") || "").trim();
      var familia = (url.searchParams.get("familia") || "").trim();
      var subfamilia = (url.searchParams.get("subfamilia") || "").trim();
      var smart = isSmartParam(url.searchParams.get("smart"));
      if (!macro && !familia && !subfamilia) return null;
      return { macrofamilia: macro, familia: familia, subfamilia: subfamilia, smart: smart };
    } catch (err) {
      return null;
    }
  }

  function buildFilterBy(parsed) {
    var parts = [BASE_FILTER];
    if (parsed.macrofamilia) parts.push("macrofamilia:=[" + escapeTsValue(parsed.macrofamilia) + "]");
    if (parsed.familia) parts.push("familia:=[" + escapeTsValue(parsed.familia) + "]");
    if (parsed.subfamilia) parts.push("subfamilia:=[" + escapeTsValue(parsed.subfamilia) + "]");
    return parts.join(" && ");
  }

  function collectTargets(data) {
    var targets = [];
    (data || []).forEach(function (family) {
      function add(item) {
        if (!item) return;
        var parsed = parseCatalogHref(item.href);
        if (!parsed || parsed.smart) return;
        targets.push({
          item: item,
          href: item.href,
          filterBy: buildFilterBy(parsed),
        });
      }
      (family.items || []).forEach(add);
      (family.groups || []).forEach(function (g) {
        (g.items || []).forEach(add);
      });
    });
    return targets;
  }

  function applyCountsToDom() {
    var root = document.getElementById("macroled-menu");
    if (!root) return;
    var data = window.MEGAMENU_DATA || [];
    var byHref = Object.create(null);
    data.forEach(function (family) {
      function mapItem(item) {
        if (item && item.href && item.count) byHref[item.href] = item.count;
      }
      (family.items || []).forEach(mapItem);
      (family.groups || []).forEach(function (g) {
        (g.items || []).forEach(mapItem);
      });
    });
    root.querySelectorAll(".mm-tile[data-mm-count-key]").forEach(function (tile) {
      var key = tile.getAttribute("data-mm-count-key");
      var label = byHref[key];
      if (!label) return;
      var span = tile.querySelector("[data-mm-count]");
      if (span) span.textContent = label;
    });
  }

  function multiSearch(searches) {
    return fetch(TS_HOST + "/multi_search", {
      method: "POST",
      headers: {
        "X-TYPESENSE-API-KEY": TS_API_KEY,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ searches: searches }),
    }).then(function (res) {
      if (!res.ok) throw new Error("Typesense multi_search " + res.status);
      return res.json();
    });
  }

  function hydrateCounts() {
    var data = window.MEGAMENU_DATA;
    if (!data || !data.length) return;

    var targets = collectTargets(data);
    if (!targets.length) return;

    var filterIndex = Object.create(null);
    var uniqueFilters = [];
    targets.forEach(function (t) {
      if (filterIndex[t.filterBy] == null) {
        filterIndex[t.filterBy] = uniqueFilters.length;
        uniqueFilters.push(t.filterBy);
      }
    });

    var batches = [];
    for (var i = 0; i < uniqueFilters.length; i += BATCH_SIZE) {
      batches.push(uniqueFilters.slice(i, i + BATCH_SIZE));
    }

    var foundByFilter = Object.create(null);

    Promise.all(
      batches.map(function (filterBatch) {
        var searches = filterBatch.map(function (filterBy) {
          return {
            collection: COLLECTION,
            q: "*",
            query_by: QUERY_BY,
            filter_by: filterBy,
            per_page: 0,
          };
        });
        return multiSearch(searches).then(function (payload) {
          var results = (payload && payload.results) || [];
          filterBatch.forEach(function (filterBy, idx) {
            var result = results[idx] || {};
            if (result.error) return;
            foundByFilter[filterBy] = Number(result.found) || 0;
          });
        });
      })
    )
      .then(function () {
        targets.forEach(function (t) {
          if (!(t.filterBy in foundByFilter)) return;
          t.item.count = formatCount(foundByFilter[t.filterBy]);
        });
        applyCountsToDom();
      })
      .catch(function (err) {
        console.warn("No se pudieron actualizar los conteos del menú:", err);
      });
  }

  window.MACROLED_MENU = window.MACROLED_MENU || {};
  window.MACROLED_MENU.applyMenuCountsToDom = applyCountsToDom;
  window.MACROLED_MENU.hydrateMenuCounts = hydrateCounts;

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", hydrateCounts);
  } else {
    hydrateCounts();
  }
})();

(function () {
  var lockY = 0;
  var lockCount = 0;
  function lockPageScroll() {
    if (lockCount === 0) {
      lockY = window.scrollY || window.pageYOffset || 0;
      document.documentElement.classList.add("mm-scroll-lock");
      document.body.classList.add("mm-scroll-lock");
      document.body.style.setProperty("position", "fixed", "important");
      document.body.style.setProperty("top", -lockY + "px", "important");
      document.body.style.setProperty("left", "0", "important");
      document.body.style.setProperty("right", "0", "important");
      document.body.style.setProperty("width", "100%", "important");
      document.body.style.setProperty("overflow", "hidden", "important");
      document.documentElement.style.setProperty("overflow", "hidden", "important");
    }
    lockCount++;
  }
  function unlockPageScroll() {
    lockCount = Math.max(0, lockCount - 1);
    if (lockCount === 0) {
      document.documentElement.classList.remove("mm-scroll-lock");
      document.body.classList.remove("mm-scroll-lock");
      document.body.style.removeProperty("position");
      document.body.style.removeProperty("top");
      document.body.style.removeProperty("left");
      document.body.style.removeProperty("right");
      document.body.style.removeProperty("width");
      document.body.style.removeProperty("overflow");
      document.documentElement.style.removeProperty("overflow");
      window.scrollTo(0, lockY);
    }
  }
  window.MACROLED_MENU = window.MACROLED_MENU || {};
  window.MACROLED_MENU.lockPageScroll = lockPageScroll;
  window.MACROLED_MENU.unlockPageScroll = unlockPageScroll;
})();

(function () {
  if (window.__macroledMegamenuInit) return;
  window.__macroledMegamenuInit = true;

  // URL del catálogo completo (todas las macrofamilias, sin filtro)
  var ALL_PRODUCTS_URL = (window.MACROLED_MENU && window.MACROLED_MENU.ALL_PRODUCTS_URL) || "/productos";

  function escapeHtml(v) {
    return String(v == null ? "" : v)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function chevronRightSvg() {
    return '<svg viewBox="0 -960 960 960" fill="currentColor"><path d="M647-440H160v-80h487L423-744l57-56 320 320-320 320-57-56 224-224Z"/></svg>';
  }

  function arrowDownSvg() {
    return '<svg xmlns="http://www.w3.org/2000/svg" height="10" viewBox="0 -960 960 960" width="14" fill="currentColor" aria-hidden="true"><path d="m321-80-71-71 329-329-329-329 71-71 400 400L321-80Z"/></svg>';
  }

  // Cuando conviven Nuevo + Smart, Smart se abrevia a solo el icono.
  var SMART_ICON_SVG = '<svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12.55a11 11 0 0 1 14.08 0"/><path d="M1.42 9a16 16 0 0 1 21.16 0"/><path d="M8.53 16.11a6 6 0 0 1 6.95 0"/><line x1="12" y1="20" x2="12.01" y2="20"/></svg>';
  function smartBadge(item) {
    if (!item.isSmart) return "";
    return item.isNew
      ? '<span class="mm-tab-smart mm-tab-smart--icon" title="Smart" aria-label="Smart">' + SMART_ICON_SVG + '</span>'
      : '<span class="mm-tab-smart">Smart</span>';
  }

  window.MACROLED_MENU = window.MACROLED_MENU || {};
  window.MACROLED_MENU.smartBadge = smartBadge;

  function renderTile(item) {
    var href = item.href && item.href !== "#" ? item.href : "#";
    var blankAttrs = item.targetBlank
      ? ' target="_blank" rel="noopener noreferrer"'
      : "";
    return `
      <a class="mm-tile" href="${escapeHtml(href)}" data-mm-count-key="${escapeHtml(href)}"${blankAttrs}>
        ${item.imgs && item.imgs.length ? `<span class="mm-tile-img mm-tile-img--duo">${item.imgs.slice(0, 2).map(function (src) {
          return `<img src="${escapeHtml(src)}" alt="" loading="lazy" />`;
        }).join("")}</span>` : `<img class="mm-tile-img" src="${escapeHtml(item.img)}" alt="" loading="lazy" />`}
        <div class="mm-tile-text">
          <h4>${escapeHtml(item.name)}</h4>
          <span data-mm-count>${escapeHtml(item.count || "")}</span>
        </div>
        ${item.isNew || item.isSmart ? `
        <span class="mm-tile-badges">
          ${item.isNew ? `<span class="mm-tab-new">Nuevo</span>` : ""}
          ${smartBadge(item)}
        </span>` : ""}
      </a>
    `;
  }

  function renderGroupSection(group) {
    var labelHtml = "";
    if (group.group) {
      labelHtml = group.href
        ? `<a class="mm-group-label" href="${escapeHtml(group.href)}">${escapeHtml(group.group)}</a>`
        : `<div class="mm-group-label">${escapeHtml(group.group)}</div>`;
    }
    return `
      <div class="mm-group-section">
        ${labelHtml}
        <div class="mm-tile-grid">${group.items.map((item) => renderTile({
          ...item,
          isNew: item.isNew || group.isNew,
          isSmart: item.isSmart || group.isSmart,
        })).join("")}</div>
        ${
          group.viewAllHref
            ? `<a class="mm-group-viewall" href="${escapeHtml(group.viewAllHref)}">Ver todo</a>`
            : ""
        }
      </div>
    `;
  }

  function getPromo(family) {
    const promo = family.promo || {};
    return {
      eyebrow: family.label,
      title: String(promo.tagline || family.label).replace(/\.+$/, ""),
      subtitle: promo.subtitle || "Conocé cada solución y encontrá la que mejor se adapta a tu proyecto.",
      partner: promo.partner,
      catalogLabel: "Catálogo",
      catalogHref: ALL_PRODUCTS_URL,
    };
  }

  function renderPromo(family) {
    const p = getPromo(family);
    return `
      <div class="mm-promo">
        <div class="mm-promo-text">
          <div class="mm-promo-eyebrow">${escapeHtml(p.eyebrow)}</div>
          <div class="mm-promo-title">${escapeHtml(p.title)}</div>
          <p class="mm-promo-subtitle">${escapeHtml(p.subtitle)}</p>
        </div>
        ${p.partner ? `
        <div class="mm-promo-bottom">
          <div class="mm-promo-partner">
            <p>${escapeHtml(p.partner.text)}</p>
            <img src="${escapeHtml(p.partner.logo)}" alt="${escapeHtml(p.partner.alt || "")}" />
          </div>
        </div>` : ""}
      </div>
    `;
  }

  function renderContent(family) {
    const groups = family.layout === "grouped"
      ? family.groups
      : [{ group: null, items: family.items, isSmart: family.isSmart, isNew: family.isNew }];

    return `
      <div class="mm-content-wrap">
        <div class="mm-content-col">
          <div class="mm-content">
            <div class="mm-heading-row">
              <h3>${escapeHtml(family.label)}</h3>
              <a class="mm-heading-viewall" href="${escapeHtml(family.viewAllHref || "#")}">Ver todo ${chevronRightSvg()}</a>
            </div>
            <div class="mm-groups">${groups.map(renderGroupSection).join("")}</div>
          </div>
          <div class="mm-scroll-fade" aria-hidden="true"></div>
          <button type="button" class="mm-scroll-hint" aria-label="Desplazar hasta el final">${arrowDownSvg()}</button>
        </div>
        ${renderPromo(family)}
      </div>
    `;
  }

  function buildMegamenu(root) {
    const data = window.MEGAMENU_DATA || [];
    if (!data.length) return;

    root.classList.add("mm-root");
    root.innerHTML = `
      <a class="mm-trigger" href="${ALL_PRODUCTS_URL}" aria-expanded="false">
        Productos ${arrowDownSvg()}
      </a>
      <div class="mm-overlay"></div>
      <div class="mm-panel" role="menu">
        <div class="mm-body">
          <div class="mm-tabs"></div>
          <div class="mm-panel-body"></div>
        </div>
      </div>
    `;

    const trigger = root.querySelector(".mm-trigger");
    const overlay = root.querySelector(".mm-overlay");
    const tabsEl = root.querySelector(".mm-tabs");
    const contentEl = root.querySelector(".mm-panel-body");

    let activeId = data[0].id;

    function renderTabs() {
      tabsEl.innerHTML = data
        .map(
          (f) => `
        <button class="mm-tab${f.id === activeId ? " is-active" : ""}" type="button" data-id="${f.id}">
          ${escapeHtml(f.label)}${f.isNew || (f.promo && f.promo.isNew) ? `<span class="mm-tab-new">Nuevo</span>` : ""}
        </button>
      `
        )
        .join("");
    }

    function updateScrollChrome() {
      const content = contentEl.querySelector(".mm-content");
      const fade = contentEl.querySelector(".mm-scroll-fade");
      const hint = contentEl.querySelector(".mm-scroll-hint");
      if (!content || !fade || !hint) return;
      const available = content.scrollHeight - content.clientHeight;
      const meaningful = available >= 64;
      const nearStart = meaningful && content.scrollTop < 28;
      fade.classList.toggle("is-visible", nearStart);
      hint.classList.toggle("is-visible", nearStart);
    }

    function setActive(id) {
      activeId = id;
      const family = data.find((f) => f.id === id);
      if (!family) return;
      renderTabs();
      contentEl.innerHTML = renderContent(family);
      const content = contentEl.querySelector(".mm-content");
      const hint = contentEl.querySelector(".mm-scroll-hint");
      if (content) {
        content.scrollTop = 0;
        content.addEventListener("scroll", updateScrollChrome, { passive: true });
      }
      if (hint) {
        hint.addEventListener("click", () => {
          const el = contentEl.querySelector(".mm-content");
          if (!el) return;
          el.scrollTo({ top: el.scrollHeight - el.clientHeight, behavior: "smooth" });
        });
      }
      requestAnimationFrame(updateScrollChrome);
    }

    function setMegaOpenState(isOpen) {
      var menu = document.getElementById("macroled-menu");
      if (menu) menu.classList.toggle("mm-mega-open", !!isOpen);
    }

    function open() {
      if (root.classList.contains("is-open")) return;
      if (window.MACROLED_MENU && typeof window.MACROLED_MENU.closeSearch === "function") {
        window.MACROLED_MENU.closeSearch();
      }
      if (window.MACROLED_MENU && typeof window.MACROLED_MENU.closeDropdowns === "function") {
        window.MACROLED_MENU.closeDropdowns();
      }
      setActive("lamparas");
      if (tabsEl) tabsEl.scrollTop = 0;
      root.classList.add("is-open");
      trigger.setAttribute("aria-expanded", "true");
      setMegaOpenState(true);
      if (window.MACROLED_MENU && window.MACROLED_MENU.lockPageScroll) {
        window.MACROLED_MENU.lockPageScroll();
      }
      requestAnimationFrame(updateScrollChrome);
    }

    function close() {
      if (!root.classList.contains("is-open")) return;
      root.classList.remove("is-open");
      trigger.setAttribute("aria-expanded", "false");
      setMegaOpenState(false);
      if (window.MACROLED_MENU && window.MACROLED_MENU.unlockPageScroll) {
        window.MACROLED_MENU.unlockPageScroll();
      }
    }

    window.MACROLED_MENU = window.MACROLED_MENU || {};
    window.MACROLED_MENU.closeMegamenu = close;

    function stopPageScroll(e) {
      if (!root.classList.contains("is-open")) return;
      var target = e.target;
      if (!target || !target.closest) return;
      var area = target.closest(".mm-content, .mm-tabs");
      if (!area) {
        e.preventDefault();
        return;
      }
      if (e.type !== "wheel") return;
      var delta = e.deltaY;
      if (e.deltaMode === 1) delta *= 16;
      if (e.deltaMode === 2) delta *= area.clientHeight;
      var maxScroll = Math.max(0, area.scrollHeight - area.clientHeight);
      if (maxScroll < 8) {
        e.preventDefault();
        return;
      }
      var next = Math.max(0, Math.min(maxScroll, area.scrollTop + delta));
      e.preventDefault();
      area.scrollTop = next;
    }
    document.addEventListener("wheel", stopPageScroll, { passive: false, capture: true });
    document.addEventListener("touchmove", stopPageScroll, { passive: false, capture: true });

    trigger.addEventListener("click", (e) => {
      e.preventDefault();
      if (root.classList.contains("is-open")) close();
      else open();
    });
    document.addEventListener("click", (e) => {
      if (!root.classList.contains("is-open")) return;
      /* Al clickear una macrofamilia se redibujan las pestañas y el botón clickeado
         sale del DOM: root.contains(e.target) da false aunque el click fue adentro.
         composedPath() guarda el recorrido del momento del click. */
      const path = typeof e.composedPath === "function" ? e.composedPath() : [];
      if (path.indexOf(root) !== -1 || root.contains(e.target)) return;
      close();
    });
    overlay.addEventListener("click", close);
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") close();
    });

    // Cambiar de familia al pasar el mouse (desktop) o click (touch).
    // El hover espera un rato para no saltar de sección al cruzar las pestañas.
    var hoverTimer = null;
    var pendingHoverId = "";
    var HOVER_DELAY_MS = 120;
    function clearHoverTimer() {
      if (hoverTimer) {
        clearTimeout(hoverTimer);
        hoverTimer = null;
      }
      pendingHoverId = "";
    }
    tabsEl.addEventListener("click", (e) => {
      const btn = e.target.closest(".mm-tab");
      if (!btn) return;
      clearHoverTimer();
      setActive(btn.dataset.id);
    });
    tabsEl.addEventListener(
      "mouseover",
      (e) => {
        if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
        const btn = e.target.closest(".mm-tab");
        if (!btn || btn.dataset.id === activeId) return;
        var nextId = btn.dataset.id;
        if (pendingHoverId === nextId) return;
        clearHoverTimer();
        pendingHoverId = nextId;
        hoverTimer = setTimeout(function () {
          hoverTimer = null;
          pendingHoverId = "";
          if (nextId !== activeId) setActive(nextId);
        }, HOVER_DELAY_MS);
      },
      true
    );
    tabsEl.addEventListener("mouseleave", clearHoverTimer);

    window.addEventListener("resize", updateScrollChrome, { passive: true });

    setActive(activeId);
  }

  function init() {
    document.querySelectorAll("#macroled-menu [data-megamenu-root]").forEach(buildMegamenu);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
  window.Webflow = window.Webflow || [];
  window.Webflow.push(init);
})();

(function () {
  if (window.__macroledDropInit) return;
  window.__macroledDropInit = true;

  function closeAll(except) {
    document.querySelectorAll("#macroled-menu [data-mm-drop].is-open").forEach(function (drop) {
      if (except && drop === except) return;
      drop.classList.remove("is-open");
      var trigger = drop.querySelector(".mm-drop-trigger");
      if (trigger) trigger.setAttribute("aria-expanded", "false");
    });
  }

  function setOpen(drop, open) {
    drop.classList.toggle("is-open", open);
    var trigger = drop.querySelector(".mm-drop-trigger");
    if (trigger) trigger.setAttribute("aria-expanded", open ? "true" : "false");
  }

  function openDrop(drop) {
    if (window.MACROLED_MENU && typeof window.MACROLED_MENU.closeMegamenu === "function") {
      window.MACROLED_MENU.closeMegamenu();
    }
    if (window.MACROLED_MENU && typeof window.MACROLED_MENU.closeSearch === "function") {
      window.MACROLED_MENU.closeSearch();
    }
    closeAll(drop);
    setOpen(drop, true);
  }

  window.MACROLED_MENU = window.MACROLED_MENU || {};
  window.MACROLED_MENU.closeDropdowns = function () { closeAll(null); };

  function bindDrops() {
  document.querySelectorAll("#macroled-menu [data-mm-drop]").forEach(function (drop) {
    if (drop.getAttribute("data-mm-drop-bound") === "1") return;
    drop.setAttribute("data-mm-drop-bound", "1");
    var trigger = drop.querySelector(".mm-drop-trigger");
    var panel = drop.querySelector(".mm-drop-panel");
    if (!trigger || !panel) return;

    trigger.addEventListener("click", function (e) {
      e.preventDefault();
      e.stopPropagation();
      if (drop.classList.contains("is-open")) setOpen(drop, false);
      else openDrop(drop);
    });

    drop.addEventListener("focusout", function (e) {
      if (drop.contains(e.relatedTarget)) return;
      setOpen(drop, false);
    });
    trigger.addEventListener("keydown", function (e) {
      if (e.key !== "ArrowDown") return;
      e.preventDefault();
      openDrop(drop);
      var first = panel.querySelector("a");
      if (first) first.focus();
    });
  });
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", bindDrops);
  else bindDrops();

  document.addEventListener("click", function (e) {
    var open = document.querySelector("#macroled-menu [data-mm-drop].is-open");
    if (!open || open.contains(e.target)) return;
    closeAll(null);
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") closeAll(null);
  });
})();

(function () {
  var ALL_PRODUCTS_URL = (window.MACROLED_MENU && window.MACROLED_MENU.ALL_PRODUCTS_URL) || "/productos";
  var MOBILE_MAX = 1100;

  function esc(v) {
    return String(v == null ? "" : v)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }

  // Text searches show principal products; SKU searches include variants.
  var TS_COLLECTION = "macroled";
  var TS_FILTER = "tipo_registro:=producto && publicar:=true";
  var CDN_HOST = "https://d1zltvqju4u8ql.cloudfront.net";

  // Same policy in both entry points: literal SKU prefixes, tolerant product text.
  function searchMatchOptions(isSku){
    return {
      query_by: isSku ? "sku" : "nombre_typesense,nombre,descripcion,terminos_alt",
      query_by_weights: isSku ? "1" : "4,4,2,1",
      num_typos: isSku ? "0" : "2,2,1,2",
      prefix: "true",
      drop_tokens_threshold: isSku ? "0" : "1",
      typo_tokens_threshold: "1",
      drop_tokens_mode: "both_sides:3",
      enable_typos_for_numerical_tokens: "false",
      enable_typos_for_alpha_numerical_tokens: "false"
    };
  }

  
  // Consultas tipo "1 punto y 1 toma": quita conectores y signos, unifica sinonimos
  // y detecta busquedas de interruptores para mostrar primero los armados.
    var SEARCH_STOPWORDS = new Set(["y","e","con","mas","de","del","la","el","un","una","para","en","por"]);
    var SEARCH_SYNONYMS = { tomacorriente: "toma", tomacorrientes: "toma", enchufe: "toma", enchufes: "toma", apagador: "interruptor", apagadores: "interruptor" };
  function normalizeSearchQuery(query){
    const raw = String(query || "").trim();
    const tokens = raw.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "")
      .replace(/[+&,;/]+/g, " ").split(/\s+/).filter(Boolean);
    const kept = tokens.filter(t => !SEARCH_STOPWORDS.has(t)).map(t => SEARCH_SYNONYMS[t] || t);
    return kept.length ? kept.join(" ") : raw;
  }
  // Reglas de intencion: si la consulta coincide, los productos que cumplen boost
  // (expresion _eval de Typesense) van primero; el resto sigue por relevancia.
  var SEARCH_INTENT_RULES = [
    { match: /\b(puntos?|tomas?|interruptor(es)?|dimmer|usb)\b/, boost: "familia:=Armadas" }
  ];
  function searchIntentBoost(query){
    var q = normalizeSearchQuery(query);
    var rule = SEARCH_INTENT_RULES.filter(function (r) { return r.match.test(q); })[0];
    return rule ? "_eval(" + rule.boost + "):desc," : "";
  }

  function searchRelaxedHits(tsClient, query) {
    var documents = tsClient.collections(TS_COLLECTION).documents();
    var skuProbe = query && !/\s/.test(query)
      ? documents.search(Object.assign({ q: query, filter_by: TS_FILTER, per_page: 1, include_fields: "sku" }, searchMatchOptions(true)))
      : Promise.resolve({ found: 0 });
    return skuProbe.then(function (probe) {
      var isSku = Number(probe.found) > 0;
      return documents.search(Object.assign({
        q: isSku ? query : normalizeSearchQuery(query),
        filter_by: TS_FILTER + (isSku ? "" : " && es_principal:true"),
        sort_by: (isSku ? "" : searchIntentBoost(query)) + "_text_match:desc,orden:asc",
        per_page: 5
      }, searchMatchOptions(isSku)));
    });
  }

  function productName(doc) {
    return String((doc && (doc.nombre_typesense || doc.nombre)) || "").trim();
  }

  function isNuevo(doc) {
    var raw = doc && doc.nuevo;
    if (raw === true || raw === 1) return true;
    var value = String(raw == null ? "" : raw).trim().toLowerCase();
    return value === "si" || value === "sí" || value === "true" || value === "1" || value === "yes";
  }

  function optimizeImg(url, size) {
    size = size || "200x200";
    if (!url) return "";
    if (String(url).indexOf("cloudfront.net") !== -1) return url;
    var match = String(url).match(/^https?:\/\/s3\.coresagroup\.com\/(.+)$/);
    if (!match) return url;
    return CDN_HOST + "/fit-in/" + size + "/filters:format(webp)/" + match[1];
  }

  function imageUrlFromItem(item) {
    if (!item) return "";
    if (typeof item === "object") {
      item = item.url || item.src || item.imagen || item.image || "";
    }
    var u = String(item || "").trim().replace(/^["'\[]+|["'\]]+$/g, "").trim();
    if (!u || /^null$/i.test(u) || u === "#") return "";
    if (/\.(mp4|webm|mov|m3u8)(\?|#|$)/i.test(u)) return "";
    if (u.indexOf("//") === 0) u = "https:" + u;
    if (!/^https?:\/\//i.test(u)) return "";
    return u;
  }

  function firstImage(doc) {
    if (!doc) return "";
    var raw = doc.multiimagen || doc.multiimage || doc.imagen || doc.image;
    var i;
    for (i = 0; i < 3 && typeof raw === "string"; i++) {
      var t = raw.trim();
      if (!(t.charAt(0) === "[" || t.charAt(0) === "{" || t.charAt(0) === '"')) break;
      try { raw = JSON.parse(t); } catch (_) { break; }
    }
    var items = [];
    if (Array.isArray(raw)) items = raw;
    else if (raw && typeof raw === "object") items = [raw];
    else if (typeof raw === "string" && raw.trim()) {
      items = raw.split(/[;,|]/).map(function (s) { return s.trim(); }).filter(Boolean);
    }
    for (i = 0; i < items.length; i++) {
      var u = imageUrlFromItem(items[i]);
      if (u) return optimizeImg(u, "200x200");
    }
    return "";
  }

  /* ---- Desktop Typesense (panel que baja desde el header) ---- */
  (function () {
    var menu = document.getElementById("macroled-menu");
    var wrapper = document.getElementById("mm-ts-search-wrapper");
    var input = document.getElementById("mm-ts-search-input");
    var btn = document.getElementById("mm-ts-search-btn");
    var closeBtn = document.getElementById("mm-ts-search-close");
    var backdrop = document.getElementById("mm-search-backdrop");
    var resultsBox = document.getElementById("mm-ts-search-results");
    if (!wrapper || !input || !btn || !resultsBox) return;

    var tsClient = null;
    try {
      if (typeof Typesense !== "undefined") {
        tsClient = new Typesense.Client({
          nodes: [{ host: "typesense.coresagroup.com", port: 443, protocol: "https" }],
          apiKey: "wpbpJ1lMSHi0ZZlB9CHY1fktyn2LqzLJ",
          connectionTimeoutSeconds: 3,
        });
      }
    } catch (err) {}

    var debounceTimer = null;
    var PRODUCTS_PAGE_URL = ALL_PRODUCTS_URL;

    function searchResultsPageUrl(query) {
      return PRODUCTS_PAGE_URL + "?q=" + encodeURIComponent(query);
    }

    function isOpen() {
      return wrapper.classList.contains("is-open");
    }

    function openSearch() {
      if (window.MACROLED_MENU && typeof window.MACROLED_MENU.closeMegamenu === "function") {
        window.MACROLED_MENU.closeMegamenu();
      }
      if (window.MACROLED_MENU && typeof window.MACROLED_MENU.closeDropdowns === "function") {
        window.MACROLED_MENU.closeDropdowns();
      }
      wrapper.classList.add("is-open");
      wrapper.setAttribute("aria-hidden", "false");
      if (menu) menu.classList.add("mm-search-open");
      if (backdrop) backdrop.hidden = false;
      btn.setAttribute("aria-expanded", "true");
      btn.setAttribute("aria-label", "Cerrar búsqueda");
      setTimeout(function () { input.focus(); }, 280);
    }

    function closeSearch() {
      wrapper.classList.remove("is-open");
      wrapper.classList.remove("has-results");
      wrapper.setAttribute("aria-hidden", "true");
      if (menu) menu.classList.remove("mm-search-open");
      if (backdrop) backdrop.hidden = true;
      btn.setAttribute("aria-expanded", "false");
      btn.setAttribute("aria-label", "Buscar");
      input.value = "";
      resultsBox.style.display = "none";
      resultsBox.innerHTML = "";
      input.blur();
    }

    window.MACROLED_MENU = window.MACROLED_MENU || {};
    window.MACROLED_MENU.closeSearch = closeSearch;

    function hideResults() {
      resultsBox.style.display = "none";
      resultsBox.innerHTML = "";
      wrapper.classList.remove("has-results");
    }

    function showResults() {
      if (!isOpen()) return;
      resultsBox.style.display = "block";
      wrapper.classList.add("has-results");
    }

    function runSearch(query) {
      if (!tsClient) {
        resultsBox.innerHTML = '<div style="padding:12px 16px; font-size:13px; color:#8a8580;">Buscador no disponible</div>';
        showResults();
        return;
      }
      searchRelaxedHits(tsClient, query).then(function (result) {
        if (input.value.trim() !== query) return;
        renderResults(result.hits || [], result.found || 0, query);
      }).catch(function (err) {
        if (input.value.trim() !== query) return;
        console.error("Error buscando en Typesense:", err);
        resultsBox.innerHTML = '<div style="padding:12px 16px; font-size:13px; color:#8a8580;">Error al buscar</div>';
        showResults();
      });
    }

    function renderResults(hits, found, query) {
      if (!isOpen()) return;
      if (hits.length === 0) {
        resultsBox.innerHTML =
          '<div style="padding:16px;">' +
            '<p style="font-size:13px; color:#8a8580; margin:0; text-align:center;">' +
              'No se encontraron resultados para <strong>&quot;' + esc(query) + '&quot;</strong>' +
            "</p>" +
          "</div>" +
          '<a href="' + searchResultsPageUrl(query) + '" class="ts-row ts-row-footer">' +
            "Explorá nuestros productos" +
            '<span class="ts-arrow"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">' +
              '<line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline>' +
            "</svg></span>" +
          "</a>";
        resultsBox.style.display = "block";
        showResults();
        return;
      }
      var rowsHtml = hits.map(function (hit) {
        var doc = hit.document;
        var href = esc(doc.link_ficha_web || "#");
        var imgSrc = esc(firstImage(doc));
        var nombre = esc(productName(doc));
        var sku = esc(doc.sku || "");
        var nuevoPill = isNuevo(doc)
          ? '<span class="ts-nuevo">nuevo</span>'
          : "";
        return (
          '<a href="' + href + '" class="ts-row">' +
            (imgSrc
              ? '<img class="ts-thumb" src="' + imgSrc + '" alt="" />'
              : '<span class="ts-thumb" aria-hidden="true"></span>') +
            '<div class="ts-meta">' +
              '<div class="ts-name">' + nombre + nuevoPill + "</div>" +
              '<div class="ts-sku">' + sku + "</div>" +
            "</div>" +
            '<span class="ts-arrow">' +
              '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">' +
                '<line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline>' +
              "</svg>" +
            "</span>" +
          "</a>"
        );
      }).join("");

      rowsHtml +=
        '<a href="' + searchResultsPageUrl(query) + '" class="ts-row ts-row-more">' +
          '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="flex-shrink:0;">' +
            '<circle cx="11" cy="11" r="7"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line>' +
          "</svg>" +
          '<span class="ts-meta">' +
            ('Ver todos los resultados (' + found + ') para <strong>&quot;' + esc(query) + '&quot;</strong>') +
          "</span>" +
          '<span class="ts-arrow">' +
            '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">' +
              '<line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline>' +
            "</svg>" +
          "</span>" +
        "</a>";

      resultsBox.innerHTML = rowsHtml;
      showResults();
    }

    input.addEventListener("input", function () {
      clearTimeout(debounceTimer);
      var query = input.value.trim();
      if (!query) { hideResults(); return; }
      debounceTimer = setTimeout(function () { runSearch(query); }, 400);
    });

    input.addEventListener("keydown", function (e) {
      if (e.key === "Enter") {
        e.preventDefault();
        clearTimeout(debounceTimer);
        var query = input.value.trim();
        if (query) window.location.href = searchResultsPageUrl(query);
      }
    });

    btn.addEventListener("click", function (e) {
      e.preventDefault();
      e.stopPropagation();
      if (isOpen()) closeSearch();
      else openSearch();
    });

    if (closeBtn) {
      closeBtn.addEventListener("click", function (e) {
        e.preventDefault();
        closeSearch();
      });
    }

    if (backdrop) {
      backdrop.addEventListener("click", closeSearch);
    }

    document.addEventListener("click", function (e) {
      if (!isOpen()) return;
      if (wrapper.contains(e.target) || btn.contains(e.target)) return;
      closeSearch();
    });

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && isOpen()) closeSearch();
    });
  })();

  function badgesHtml(item) {
    var html = "";
    if (item.isNew) html += '<span class="mm-tab-new">Nuevo</span>';
    html += window.MACROLED_MENU.smartBadge(item);
    return html;
  }

  // Miniatura del tile (una imagen, o dos superpuestas como DUBAI) para el menú mobile.
  function thumbHtml(item) {
    var srcs = item.imgs && item.imgs.length ? item.imgs.slice(0, 2) : (item.img ? [item.img] : []);
    if (!srcs.length) return "";
    return '<span class="mm-m-thumb' + (srcs.length > 1 ? " mm-m-thumb--duo" : "") + '">' +
      srcs.map(function (src) { return '<img src="' + esc(src) + '" alt="" loading="lazy" />'; }).join("") +
      "</span>";
  }

  function leafFromItem(item, extra) {
    extra = extra || {};
    var href = item && item.href && item.href !== "#" ? item.href : "#";
    return {
      label: item.name,
      img: item.img || "",
      imgs: item.imgs || null,
      href: href,
      targetBlank: !!item.targetBlank,
      isNew: !!(item.isNew || extra.isNew),
      isSmart: !!(item.isSmart || extra.isSmart),
    };
  }

  function familyToItem(family) {
    var items = [];
    if (family.layout === "grouped") {
      (family.groups || []).forEach(function (g) {
        var flags = { isNew: g.isNew, isSmart: g.isSmart };
        if (g.group) {
          items.push({ label: g.group, isGroupLabel: true, href: g.href || "" });
        }
        (g.items || []).forEach(function (it) {
          items.push(leafFromItem(it, flags));
        });
      });
    } else {
      items = (family.items || []).map(function (it) {
        return leafFromItem(it, { isNew: family.isNew, isSmart: family.isSmart });
      });
    }
    return {
      label: family.label,
      isNew: !!family.isNew,
      isSmart: !!family.isSmart,
      children: {
        title: family.label,
        viewAllHref: family.viewAllHref && family.viewAllHref !== "#" ? family.viewAllHref : ALL_PRODUCTS_URL,
        viewAllLabel: "Ver todo",
        items: items,
      },
    };
  }

  function desktopNavLinks() {
    var links = [];
    document.querySelectorAll("#macroled-menu .mm-links > a, #macroled-menu .mm-links > .mm-drop, #macroled-menu .mm-contact").forEach(function (el) {
      // El menú mobile vive dentro de #macroled-menu: sin esto, el Contacto ya dibujado se vuelve a leer en cada apertura.
      if (el.closest("#mm-mobile")) return;
      if (el.classList.contains("mm-drop")) {
        var trigger = el.querySelector(".mm-drop-trigger");
        var label = trigger ? (trigger.textContent || "").replace(/\s+/g, " ").trim() : "";
        var items = [];
        el.querySelectorAll(".mm-drop-panel a").forEach(function (a) {
          var childLabel = (a.textContent || "").trim();
          if (!childLabel) return;
          items.push({
            label: childLabel,
            href: a.getAttribute("href") || "#",
            targetBlank: (a.getAttribute("target") || "").toLowerCase() === "_blank",
          });
        });
        if (label && items.length) {
          links.push({ label: label, children: { title: label, items: items } });
        }
        return;
      }
      var label = (el.textContent || "").trim();
      var href = el.getAttribute("href") || "#";
      if (label) links.push({
        label: label,
        href: href,
        isContact: el.classList.contains("mm-contact"),
        targetBlank: (el.getAttribute("target") || "").toLowerCase() === "_blank",
      });
    });
    if (links.length) return links;
    return [
      { label: "Macroled ARQ", href: "https://www.macroled.com.ar/arq", targetBlank: true },
      { label: "Proyectos Lumínicos", href: "/proyectos" },
      {
        label: "Novedades",
        children: {
          title: "Novedades",
          items: [
            { label: "Noticias", href: "/novedades" },
            { label: "Casa FOA", href: "https://www.macroled.com.ar/casafoa", targetBlank: true },
          ],
        },
      },
      { label: "Descargas", href: "/descargas" },
      { label: "Contacto", href: "/contacto", isContact: true },
    ];
  }

  function buildMenuTree() {
    var data = window.MEGAMENU_DATA || [];
    return {
      title: "Menú",
      items: [
        {
          label: "Productos",
          children: {
            title: "Productos",
            viewAllLabel: "Ver todo",
            viewAllHref: ALL_PRODUCTS_URL,
            items: data.map(familyToItem),
          },
        },
      ].concat(desktopNavLinks()),
    };
  }

  var scrollLockY = 0;
  var scrollLockCount = 0;
  function lockBodyScroll() {
    if (window.MACROLED_MENU && window.MACROLED_MENU.lockPageScroll) {
      window.MACROLED_MENU.lockPageScroll();
      return;
    }
    if (scrollLockCount === 0) {
      scrollLockY = window.scrollY || window.pageYOffset || 0;
      document.body.style.position = "fixed";
      document.body.style.top = -scrollLockY + "px";
      document.body.style.left = "0";
      document.body.style.right = "0";
      document.body.style.width = "100%";
    }
    scrollLockCount++;
  }
  function unlockBodyScroll() {
    if (window.MACROLED_MENU && window.MACROLED_MENU.unlockPageScroll) {
      window.MACROLED_MENU.unlockPageScroll();
      return;
    }
    scrollLockCount = Math.max(0, scrollLockCount - 1);
    if (scrollLockCount === 0) {
      document.body.style.position = "";
      document.body.style.top = "";
      document.body.style.left = "";
      document.body.style.right = "";
      document.body.style.width = "";
      window.scrollTo(0, scrollLockY);
    }
  }

  /* ---- Search overlay ---- */
  (function () {
    var TYPESENSE_HOST = "typesense.coresagroup.com";
    var tsClient = null;
    try {
      if (typeof Typesense !== "undefined") {
        tsClient = new Typesense.Client({
          nodes: [{ host: TYPESENSE_HOST, port: 443, protocol: "https" }],
          apiKey: "wpbpJ1lMSHi0ZZlB9CHY1fktyn2LqzLJ",
          connectionTimeoutSeconds: 3,
        });
      }
    } catch (err) {}

    var searchTrigger = document.getElementById("mm-searchTrigger");
    var searchOverlay = document.getElementById("mm-searchOverlay");
    var searchBackBtn = document.getElementById("mm-searchBackBtn");
    var input = document.getElementById("mm-searchOverlayInput");
    var resultsBox = document.getElementById("mm-searchOverlayResults");
    var debounceTimer = null;
    if (!searchTrigger || !searchOverlay || !input) return;

    function searchResultsPageUrl(query) {
      return ALL_PRODUCTS_URL + "?q=" + encodeURIComponent(query);
    }

    function openSearch() {
      searchOverlay.classList.add("open");
      lockBodyScroll();
      setTimeout(function () { input.focus(); }, 150);
    }
    function closeSearch() {
      searchOverlay.classList.remove("open");
      unlockBodyScroll();
      input.value = "";
      resultsBox.innerHTML = "";
      input.blur();
    }
    searchTrigger.addEventListener("click", openSearch);
    searchBackBtn.addEventListener("click", closeSearch);

    function moreResultsRow(query, found) {
      return (
        '<a href="' + searchResultsPageUrl(query) + '" class="ts-row ts-row-more">' +
          '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">' +
            '<circle cx="11" cy="11" r="7"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line>' +
          "</svg>" +
          '<span class="ts-meta">' +
            ('Ver todos los resultados (' + found + ') para <strong>&quot;' + esc(query) + '&quot;</strong>') +
          "</span>" +
          '<span class="ts-arrow" aria-hidden="true">' +
            '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">' +
              '<line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline>' +
            "</svg>" +
          "</span>" +
        "</a>"
      );
    }

    function runSearch(query) {
      if (!tsClient) {
        resultsBox.innerHTML = '<div class="ts-empty">Buscador no disponible</div>';
        return;
      }
      searchRelaxedHits(tsClient, query).then(function (result) {
        if (input.value.trim() !== query) return;
        var hits = result.hits || [];
        var found = result.found || 0;
        if (!hits.length) {
          resultsBox.innerHTML =
            '<div class="ts-empty">No se encontraron resultados para <strong>&quot;' + esc(query) + '&quot;</strong></div>' +
            '<a href="' + searchResultsPageUrl(query) + '" class="ts-row ts-row-footer">Explorá nuestros productos' +
              '<span class="ts-arrow" aria-hidden="true"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg></span>' +
            "</a>";
          return;
        }
        var rows = hits.map(function (hit) {
          var doc = hit.document;
          var href = doc.link_ficha_web || "";
          var tag = href ? "a" : "div";
          var hrefAttr = href ? ' href="' + esc(href) + '"' : "";
          var imgSrc = firstImage(doc);
          var nuevo = isNuevo(doc) ? '<span class="ts-nuevo">nuevo</span>' : "";
          return "<" + tag + hrefAttr + ' class="ts-row">' +
            (imgSrc
              ? '<img src="' + esc(imgSrc) + '" alt="" />'
              : '<span class="ts-thumb" aria-hidden="true"></span>') +
            '<div class="ts-meta"><div class="ts-name">' + esc(productName(doc)) + nuevo + "</div>" +
            '<div class="ts-sku">' + esc(doc.sku || "") + "</div></div>" +
            '<span class="ts-arrow" aria-hidden="true"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg></span>' +
            "</" + tag + ">";
        }).join("");
        resultsBox.innerHTML = rows + moreResultsRow(query, found);
      }).catch(function () {
        if (input.value.trim() !== query) return;
        resultsBox.innerHTML = '<div class="ts-empty">Error al buscar</div>';
      });
    }

    input.addEventListener("input", function () {
      clearTimeout(debounceTimer);
      var query = input.value.trim();
      if (!query) { resultsBox.innerHTML = ""; return; }
      debounceTimer = setTimeout(function () { runSearch(query); }, 400);
    });

    input.addEventListener("keydown", function (e) {
      if (e.key !== "Enter") return;
      e.preventDefault();
      var query = input.value.trim();
      if (query) window.location.href = searchResultsPageUrl(query);
    });
  })();

  /* ---- Drill-down menu ---- */
  var screensEl = document.getElementById("mm-screens");
  var burgerBtn = document.getElementById("mm-burgerBtn");
  var overlay = document.getElementById("mm-menu-overlay");
  var menuPanel = document.getElementById("mm-menuPanel");
  if (!screensEl || !burgerBtn || !menuPanel) return;

  var MENU_TREE = buildMenuTree();
  var stack = [MENU_TREE];

  function renderScreen(node, direction) {
    var screen = document.createElement("div");
    screen.className = "screen";
    if (direction === "forward") screen.classList.add("enter-right");
    if (direction === "back") screen.classList.add("enter-left");
    var isRoot = stack.length === 1;
    screen.innerHTML =
      (isRoot ? "" : (
        '<div class="screen-header">' +
          '<button class="back-btn" type="button" aria-label="Volver">' +
            '<svg width="18" height="18" viewBox="0 0 24 24" fill="none"><path d="M15 18l-6-6 6-6" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>' +
            '<span class="screen-title">' + esc(node.title) + "</span>" +
          "</button>" +
          (node.viewAllHref
            ? '<a href="' + esc(node.viewAllHref) + '" class="view-all-inline">' + esc(node.viewAllLabel || "Ver todo") +
              '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg></a>'
            : "") +
        "</div>"
      )) +
      '<div class="screen-body"><ul class="menu-list">' +
        (node.items || []).map(function (item, i) {
          if (item.isGroupLabel) {
            if (item.href) {
              return '<li class="mm-mobile-group-label"><a href="' + esc(item.href) + '">' + esc(item.label) + "</a></li>";
            }
            return '<li class="mm-mobile-group-label">' + esc(item.label) + "</li>";
          }
          var thumb = thumbHtml(item);
          var badges = badgesHtml(item);
          var label = thumb
            ? '<span class="item-main">' + thumb + '<span class="item-label">' + esc(item.label) + "</span></span>" +
              (badges ? '<span class="item-badges">' + badges + "</span>" : "")
            : '<span class="item-label">' + esc(item.label) + badges + "</span>";
          if (item.isContact) {
            return '<li class="mm-mobile-contact"><a class="mm-contact" href="' + esc(item.href || "#") + '">' + esc(item.label) + "</a></li>";
          }
          if (item.children) {
            return "<li><button type=\"button\" data-action=\"forward\" data-idx=\"" + i + "\">" + label + '<span class="chevron"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M9 18l6-6-6-6" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg></span></button></li>';
          }
          var blank = item.targetBlank ? ' target="_blank" rel="noopener noreferrer"' : "";
          return "<li><a" + (thumb ? ' class="has-thumb"' : "") + " href=\"" + esc(item.href || "#") + "\"" + blank + ">" + label + "</a></li>";
        }).join("") +
      "</ul></div>";

    var headerBtn = screen.querySelector(".back-btn");
    if (headerBtn) headerBtn.addEventListener("click", goBack);
    screen.querySelectorAll("[data-action=forward]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var item = node.items[Number(btn.getAttribute("data-idx"))];
        if (item && item.children) goForward(item.children);
      });
    });
    return screen;
  }

  function mountInitial() {
    screensEl.innerHTML = "";
    screensEl.appendChild(renderScreen(stack[0], null));
  }

  function goForward(childNode) {
    var current = screensEl.querySelector(".screen");
    stack.push(childNode);
    var next = renderScreen(childNode, "forward");
    screensEl.appendChild(next);
    requestAnimationFrame(function () {
      current.classList.add("exit-left");
      next.classList.remove("enter-right");
    });
    setTimeout(function () { current.remove(); }, 320);
  }

  function goBack() {
    if (stack.length <= 1) return;
    var current = screensEl.querySelector(".screen");
    stack.pop();
    var prev = renderScreen(stack[stack.length - 1], "back");
    screensEl.insertBefore(prev, current);
    requestAnimationFrame(function () {
      current.classList.add("exit-right");
      prev.classList.remove("enter-left");
    });
    setTimeout(function () { current.remove(); }, 320);
  }

  function closeMenu() {
    menuPanel.classList.remove("open");
    overlay.classList.remove("open");
    burgerBtn.classList.remove("active");
    burgerBtn.setAttribute("aria-expanded", "false");
    unlockBodyScroll();
  }

  function toggleMenu() {
    var isOpen = menuPanel.classList.toggle("open");
    overlay.classList.toggle("open", isOpen);
    burgerBtn.classList.toggle("active", isOpen);
    burgerBtn.setAttribute("aria-expanded", String(isOpen));
    if (isOpen) {
      lockBodyScroll();
      MENU_TREE = buildMenuTree();
      stack = [MENU_TREE];
      mountInitial();
    } else {
      unlockBodyScroll();
    }
  }

  burgerBtn.addEventListener("click", toggleMenu);
  overlay.addEventListener("click", closeMenu);

  window.addEventListener("resize", function () {
    if (window.innerWidth > MOBILE_MAX && menuPanel.classList.contains("open")) closeMenu();
  });
})();

(function () {
  if (window.__macroledNavThemeInit) return;
  window.__macroledNavThemeInit = true;

  function navHeight() {
    var menu = document.getElementById("macroled-menu");
    if (!menu) return 72;
    var desktop = menu.querySelector(".mm-site-nav");
    var mobile = menu.querySelector(".mm-mobile-bar");
    var bar = window.matchMedia && window.matchMedia("(max-width: 1100px)").matches ? mobile : desktop;
    bar = bar || desktop || mobile;
    return (bar && bar.getBoundingClientRect().height) || 72;
  }

  function readTheme(el) {
    if (!el) return null;
    var theme = String(el.getAttribute("data-nav-theme") || "").toLowerCase();
    return theme === "dark" || theme === "light" ? theme : null;
  }

  function sectionTheme() {
    var nodes = document.querySelectorAll("[data-nav-theme]");
    if (!nodes.length) return null;

    var navH = navHeight();
    var probes = [Math.max(8, Math.round(navH * 0.45)), navH + 2, navH + 18];
    var p, i, el, rect, theme, picked, pickedTop;

    for (p = 0; p < probes.length; p++) {
      picked = null;
      pickedTop = -Infinity;
      for (i = 0; i < nodes.length; i++) {
        el = nodes[i];
        rect = el.getBoundingClientRect();
        if (rect.bottom <= probes[p] || rect.top > probes[p]) continue;
        theme = readTheme(el);
        if (!theme) continue;
        if (rect.top >= pickedTop) {
          picked = theme;
          pickedTop = rect.top;
        }
      }
      if (picked) return picked;
    }

    for (i = 0; i < nodes.length; i++) {
      el = nodes[i];
      rect = el.getBoundingClientRect();
      if (rect.bottom <= 0 || rect.top >= navH + 24) continue;
      theme = readTheme(el);
      if (theme) return theme;
    }

    if ((window.scrollY || window.pageYOffset || 0) < 12) {
      return readTheme(nodes[0]);
    }
    return "light";
  }

  function isMobileNav() {
    return window.matchMedia && window.matchMedia("(max-width: 1100px)").matches;
  }

  function clearTheme(menu) {
    menu.removeAttribute("data-mm-theme");
    menu.classList.remove("is-on-dark", "nav-dark", "is-on-light");
  }

  function apply(menu, theme) {
    if (!theme) return;
    var next = theme === "dark" ? "dark" : "light";
    if (menu.getAttribute("data-mm-theme") === next) return;
    menu.setAttribute("data-mm-theme", next);
    menu.classList.toggle("is-on-dark", next === "dark");
    menu.classList.toggle("nav-dark", next === "dark");
    menu.classList.toggle("is-on-light", next === "light");
  }

  function update() {
    var menu = document.getElementById("macroled-menu");
    if (!menu || menu.classList.contains("mm-mega-open")) return;
    if (isMobileNav()) {
      clearTheme(menu);
      return;
    }
    apply(menu, sectionTheme());
  }

  window.MACROLED_MENU = window.MACROLED_MENU || {};
  window.MACROLED_MENU.refreshNavTheme = update;

  var ticking = false;
  function onScroll() {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(function () {
      ticking = false;
      update();
    });
  }

  function init() {
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    [50, 150, 400, 1000].forEach(function (ms) { setTimeout(update, ms); });
    window.Webflow = window.Webflow || [];
    window.Webflow.push(function () {
      requestAnimationFrame(update);
      setTimeout(update, 80);
      setTimeout(update, 400);
    });
    if (typeof MutationObserver !== "undefined" && document.body) {
      var obs = new MutationObserver(function () { update(); });
      obs.observe(document.body, {
        childList: true,
        subtree: true,
        attributes: true,
        attributeFilter: ["data-nav-theme"]
      });
      setTimeout(function () { obs.disconnect(); }, 4000);
    }
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();

(function () {
  function localizeHref(href) {
    if (window.MACROLED_MENU && typeof window.MACROLED_MENU.localizeHref === "function") {
      return window.MACROLED_MENU.localizeHref(href);
    }
    return href;
  }

  function rewriteMenuLinks() {
    var menu = document.getElementById("macroled-menu");
    if (!menu) return;
    menu.querySelectorAll("a[href]").forEach(function (a) {
      var href = a.getAttribute("href");
      var next = localizeHref(href);
      if (next && next !== href) a.setAttribute("href", next);
    });
  }

  document.addEventListener("click", function (e) {
    var menu = document.getElementById("macroled-menu");
    if (!menu) return;
    var a = e.target && e.target.closest ? e.target.closest("a[href]") : null;
    if (!a || !menu.contains(a)) return;
    var href = localizeHref(a.getAttribute("href") || "");
    if (!href || href === "#") return;
    var url;
    try { url = new URL(href, window.location.origin); } catch (err) { return; }
    var path = url.pathname.replace(/\/+$/, "") || "/";
    if (path !== "/productos") return;
    if (window.MACROLED_MENU && typeof window.MACROLED_MENU.saveCatalogQuery === "function") {
      window.MACROLED_MENU.saveCatalogQuery(url.pathname + url.search);
    }
    if (!url.search) return;
    e.preventDefault();
    window.location.assign(url.pathname + url.search + url.hash);
  }, true);

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", rewriteMenuLinks);
  else rewriteMenuLinks();
})();


