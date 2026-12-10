/* Manual Visual do Gerente de Posto: link do checkout (Hotmart). Para trocar, edite só a linha "BASE" abaixo.
   Os parâmetros de UTM da URL da página são acrescentados ao link pelos botões. */
(function () {
  var BASE = 'https://pay.hotmart.com/Y108764078F?off=j38xzn8z&checkoutMode=10'; // trocar pelo link da oferta da Hotmart

  /* Correção do rastreio (08/11/2026). O botão da página regravava o link no clique a partir
     de SOBRA_CHECKOUT.principal e apagava o sck/xcod que a UTMify tinha colocado. Agora:
     1) no clique, se o link ainda não tiver sck, ele é montado aqui com as UTMs da chegada;
     2) "principal" devolve o link já completo do botão clicado, e o botão não apaga mais nada. */
  var SEP = 'hQwK21wXxR', KEYS = ['utm_source', 'utm_campaign', 'utm_medium', 'utm_content', 'utm_term'];
  var ultimo = null;
  function ler(k) {
    var v = null;
    try { v = new URLSearchParams(location.search).get(k); } catch (e) {}
    if (!v) { try { v = localStorage.getItem(k); } catch (e) {} }
    return v || '';
  }
  function curto(v) {
    var i = v.lastIndexOf('|');
    var nome = i > -1 ? v.slice(0, i) : v, id = i > -1 ? v.slice(i) : '';
    if (nome.length > 15) nome = nome.slice(0, 15) + '...';
    return nome + id;
  }
  function completar(href) {
    try {
      var u = new URL(href);
      if (!/hotmart\.com$/.test(u.hostname) || u.searchParams.get('sck')) return href;
      var vals = KEYS.map(ler);
      if (!vals[0] && !vals[3]) return href;
      KEYS.forEach(function (k, n) { if (vals[n] && !u.searchParams.get(k)) u.searchParams.set(k, vals[n]); });
      u.searchParams.set('sck', vals.map(curto).join(SEP));
      return u.toString();
    } catch (e) { return href; }
  }
  window.SOBRA_CHECKOUT = {};
  Object.defineProperty(window.SOBRA_CHECKOUT, 'principal', {
    enumerable: true,
    get: function () { return ultimo || BASE || null; }
  });
  document.addEventListener('click', function (ev) {
    var a = ev.target && ev.target.closest ? ev.target.closest('a[href*="hotmart.com"]') : null;
    if (!a) return;
    ultimo = completar(a.href);
    a.href = ultimo;
  }, true);
})();
