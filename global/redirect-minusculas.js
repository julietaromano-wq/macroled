/* redirect-minusculas.js — redirige URLs con mayusculas a su version en minusculas.
   Webflow solo admite slugs en minuscula: /productos/BT-55-7WW da 404.
   El portal B2B arma los links con el SKU en mayuscula.

   Cargar site-wide, como PRIMER script del Head (Site settings > Custom code > Head):
   <script src="https://cdn.jsdelivr.net/gh/julietaromano-wq/macroled@<HASH>/global/redirect-minusculas.js"></script>

   - Solo actua si el pathname tiene mayusculas.
   - Conserva ?query y #hash.
   - Sin bucles: la URL en minuscula ya no cumple la condicion.
   - Sin DOM ni librerias.
   - Oculta la pagina mientras redirige para no mostrar el 404.
*/
(function () {
  var path = window.location.pathname;
  var lower = path.toLowerCase();
  if (path !== lower) {
    document.documentElement.style.visibility = "hidden";
    window.location.replace(lower + window.location.search + window.location.hash);
  }
})();
