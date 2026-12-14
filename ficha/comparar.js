/* compare.js — módulo compartido de "productos a comparar" para el catálogo,
   las fichas técnicas (Webflow) y la página de comparación.
   Guarda lo mínimo (sku, nombre, imagen) en localStorage bajo una clave
   fija: alcanza para pintar la barra flotante al instante sin ir a buscar
   nada a Typesense. comparar.html resuelve los datos/specs completos por su
   cuenta a partir de esos SKUs.

   Excepciones a "una entrada = un SKU" (ambas opcionales, un producto común
   guarda exactamente lo mismo que siempre):
   - focusAngulo: ángulo elegido en pantalla (racks Focus y productos configurables
     como Olimpus G2). El ángulo no está en la base; viaja elegido desde el front.
   - docId: id del documento de Typesense, SOLO cuando difiere del SKU. Lo usan los
     productos configurables cuyo SKU comercial agrupa varias potencias (p. ej.
     OLIMPUSG2-BR-500W-750W--500W y --750W comparten sku/EAN/URL pero son entradas
     distintas del comparador).

   Identificador de entrada (entryId):
     producto común ............ SKU
     Focus ..................... SKU|ángulo
     configurable (docId) ...... docId            (o DOCID|ángulo)
   Lo guardado antes de este cambio ({sku, nombre, img[, focusAngulo, entryId]})
   se sigue leyendo igual: no hace falta migrar nada.

   ESTE ARCHIVO ESTÁ DUPLICADO en ficha/, comparar/ y productos/ (cada página de
   Webflow carga la suya): si se cambia uno, copiarlo a los otros dos.
   Incluir con <script src="compare.js"></script> antes del script principal
   de cada página. */
(function (window) {
  const STORAGE_KEY = "macroled_compare";
  const COMPARE_MAX = 3;

  function getCompareList() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      const list = raw ? JSON.parse(raw) : [];
      return Array.isArray(list) ? list : [];
    } catch (_) {
      return [];
    }
  }

  function saveCompareList(list) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
    } catch (_) {
      // localStorage lleno o bloqueado (modo privado, etc.) — no rompemos la UI por esto
    }
    // Aviso para que la misma pestaña pueda re-renderizar sin recargar.
    // (El evento nativo "storage" del navegador solo dispara en OTRAS pestañas.)
    window.dispatchEvent(new CustomEvent("macroled-compare-changed", { detail: list }));
  }

  /* Brazos / racks (Olimpus G2 y Rack Focus): solo se comparan con otros brazos.
     Mismo listado que MODULE_ANGLE_SKUS y FOCUS_RACK_SKUS de ficha/script.js y comparar/app.js. */
  const ARM_SKUS = [
    "OLIMPUSG2-BR-250W",
    "OLIMPUSG2-BR-500W-750W",
    "OLIMPUSG2-BR-1000W-1250W",
    "FOCUS-BR-250W",
    "FOCUS-BR-500W",
    "FOCUS-BR-750W",
    "FOCUS-BR-1000W",
  ];
  function isArmSku(sku) {
    return ARM_SKUS.indexOf(String(sku || "").trim().toUpperCase()) >= 0;
  }
  /* true si el producto es del mismo tipo que lo que ya hay en la lista (brazos con brazos). No bloquea:
     el buscador de la comparativa solo ofrece del mismo tipo, y si igual se mezclan desde una ficha, la
     comparativa muestra el formato general (con la aclaración de los módulos). */
  function canAddToCompare(product) {
    const list = getCompareList();
    if (!list.length || !product) return true;
    return isArmSku(product.sku) === isArmSku(list[0].sku);
  }

  function sameSku(a, b) {
    return String(a || "").trim().toUpperCase() === String(b || "").trim().toUpperCase();
  }

  /* docId solo se guarda cuando es distinto del SKU; para un producto común
     (id === sku) la entrada queda idéntica a la de siempre. */
  function docIdOf(product) {
    const id = String((product && product.docId) || "").trim();
    return id && !sameSku(id, product.sku) ? id : "";
  }

  /* El mismo rack Focus puede entrar una vez por ángulo (SKU|ángulo) y un producto
     configurable una vez por documento y ángulo (docId|ángulo). El resto de los
     productos sigue identificado solo por SKU. */
  function entryIdFor(product) {
    if (!product) return "";
    if (product.entryId) return String(product.entryId);
    const sku = String(product.sku || "").trim();
    const docId = docIdOf(product);
    const angle = String(product.focusAngulo || "").trim();
    if (docId) return angle ? docId.toUpperCase() + "|" + angle : docId;
    if (angle) return sku.toUpperCase() + "|" + angle;
    return sku;
  }

  function findCompareItem(list, id) {
    return (
      list.find((p) => entryIdFor(p) === id) ||
      list.find((p) => p.docId === id) ||
      // Compatibilidad: buscar por SKU solo en entradas sin docId (si no, un SKU
      // compartido por varias potencias devolvería siempre la primera)
      list.find((p) => !docIdOf(p) && p.sku === id) ||
      list.find((p) => !docIdOf(p) && sameSku(p.sku, id))
    );
  }

  function isInCompare(id) {
    return getCompareList().some(
      (p) => entryIdFor(p) === id || (docIdOf(p) ? p.docId === id : p.sku === id || p.variantSku === id)
    );
  }

  function setCompareVariant(principalSku, variantSku, img) {
    if (!principalSku || !variantSku) return getCompareList();
    const list = getCompareList();
    const item = findCompareItem(list, principalSku);
    if (!item) return list;
    item.variantSku = variantSku;
    if (img) item.img = img;
    saveCompareList(list);
    return list;
  }

  /* Cambia la entrada a otro documento del mismo producto configurable (p. ej. de
     500W a 750W) conservando el ángulo elegido. Si ese documento (con ese ángulo)
     ya está en la lista, no hace nada. product: {sku, docId, nombre?, img?} */
  function setCompareDoc(id, product) {
    if (!id || !product || !product.sku) return getCompareList();
    const list = getCompareList();
    const item = findCompareItem(list, id);
    if (!item) return list;
    const next = {
      sku: product.sku,
      docId: product.docId,
      focusAngulo: item.focusAngulo || "",
    };
    const nextId = entryIdFor(next);
    if (list.some((p) => p !== item && entryIdFor(p) === nextId)) return list;
    item.sku = product.sku;
    if (docIdOf(next)) item.docId = next.docId;
    else delete item.docId;
    if (product.nombre) item.nombre = product.nombre;
    if (product.img) item.img = product.img;
    delete item.variantSku;
    item.entryId = nextId;
    saveCompareList(list);
    return list;
  }

  function setFocusAngulo(id, angulo) {
    if (!id || !angulo) return getCompareList();
    const list = getCompareList();
    const item = findCompareItem(list, id);
    if (!item) return list;
    item.focusAngulo = angulo;
    const base = item.docId || item.variantSku || item.sku;
    const nextId = String(base).trim().toUpperCase() + "|" + String(angulo).trim();
    const taken = list.some((p) => p !== item && entryIdFor(p) === nextId);
    if (!taken) item.entryId = nextId;
    saveCompareList(list);
    return list;
  }

  function addToCompare(product) {
    // product: {sku, nombre, img, focusAngulo?, docId?, entryId?}
    if (!product || !product.sku) return getCompareList();
    const list = getCompareList();
    const entryId = entryIdFor(product);
    if (list.some((p) => entryIdFor(p) === entryId)) return list;
    const docId = docIdOf(product);
    // Brazos y racks: el mismo brazo (misma potencia) no entra dos veces; el ángulo se cambia en la comparativa
    if (isArmSku(product.sku) && list.some((p) => sameSku(p.sku, product.sku) && docIdOf(p) === docId)) return list;
    if (!product.focusAngulo && list.some((p) => p.sku === product.sku && !p.focusAngulo && docIdOf(p) === docId)) return list;
    if (list.length >= COMPARE_MAX) return list;
    const item = {
      sku: product.sku,
      nombre: product.nombre || "",
      img: product.img || "",
      entryId: entryId,
    };
    if (docId) item.docId = docId;
    if (product.focusAngulo) item.focusAngulo = product.focusAngulo;
    list.push(item);
    saveCompareList(list);
    return list;
  }

  function removeFromCompare(id) {
    const key = String(id || "");
    const list = getCompareList().filter((p) => {
      if (entryIdFor(p) === key) return false;
      if (key.includes("|")) return true;
      // Con docId solo se quita por docId: quitar por SKU llevaría todas las potencias.
      if (docIdOf(p)) return p.docId !== key;
      return !(p.sku === key || p.variantSku === key);
    });
    saveCompareList(list);
    return list;
  }

  function clearCompare() {
    saveCompareList([]);
  }

  window.MacroledCompare = {
    MAX: COMPARE_MAX,
    getCompareList,
    addToCompare,
    setCompareVariant,
    setCompareDoc,
    setFocusAngulo,
    removeFromCompare,
    clearCompare,
    isInCompare,
    entryIdFor,
    isArmSku,
    canAddToCompare,
    ARM_SKUS,
  };
})(window);
