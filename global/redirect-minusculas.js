/* redirect-minusculas.js — redirige URLs de fichas a su slug de Webflow.
   Webflow solo admite slugs en minuscula y solo con a-z, 0-9 y "-":
     /productos/BT-55-7WW      -> /productos/bt-55-7ww
     /productos/CUPIDO BLANCO  -> /productos/cupido-blanco
     /productos/G9-4.5-CW      -> /productos/g9-4-5-cw
   El portal B2B arma los links con el SKU tal cual (mayusculas, espacios, puntos).
   Misma regla que slugify() de ficha/script.js.

   Cargar site-wide, como PRIMER script del Head (Site settings > Custom code > Head):
   <script src="https://cdn.jsdelivr.net/gh/julietaromano-wq/macroled@<HASH>/global/redirect-minusculas.js"></script>

   - Fuera de /productos/ solo baja a minusculas (no toca puntos de archivos, etc).
   - Dentro de /productos/ normaliza cada segmento como slug de Webflow.
   - Conserva ?query y #hash.
   - Sin bucles: el resultado ya es un slug valido y no cambia al reprocesarlo.
   - Sin DOM ni librerias.
   - Oculta la pagina y pone "Redirigiendo..." en la pestana mientras redirige,
     para no mostrar el 404 ni "Not Found".
*/
(function () {
  var path = window.location.pathname;
  var fixed;
  try {
    if (path.toLowerCase().indexOf("/productos/") === 0) {
      fixed = decodeURIComponent(path)
        .split("/")
        .map(function (seg) {
          return seg
            .toLowerCase()
            .normalize("NFD")
            .replace(/[̀-ͯ]/g, "")
            .replace(/[^a-z0-9]+/g, "-")
            .replace(/^-+|-+$/g, "");
        })
        .join("/");
    } else {
      fixed = path.toLowerCase();
    }
  } catch (e) {
    fixed = path.toLowerCase();
  }
  if (path !== fixed) {
    document.documentElement.style.visibility = "hidden";
    document.title = "Redirigiendo…";
    window.location.replace(fixed + window.location.search + window.location.hash);
  }
})();
