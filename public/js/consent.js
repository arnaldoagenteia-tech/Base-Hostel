(function () {
  var KEY = 'bh_consent_v1';
  var banner = null;

  function getConsent() {
    try { return localStorage.getItem(KEY); } catch (e) { return null; }
  }

  function setConsent(val) {
    try { localStorage.setItem(KEY, val); } catch (e) {}
  }

  function getGtmId() {
    return (window.BASE_TRACKING && typeof window.BASE_TRACKING.gtmId === 'string')
      ? window.BASE_TRACKING.gtmId.trim()
      : '';
  }

  function loadGtm() {
    var id = getGtmId();
    if (!id || window.__bhGtmLoaded) return;
    window.__bhGtmLoaded = true;
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({ 'gtm.start': new Date().getTime(), event: 'gtm.js' });
    var s = document.createElement('script');
    s.async = true;
    s.src = 'https://www.googletagmanager.com/gtm.js?id=' + encodeURIComponent(id);
    document.head.appendChild(s);
  }

  function closeBanner() {
    if (banner && banner.parentNode) {
      banner.parentNode.removeChild(banner);
    }
    banner = null;
  }

  function handleChoice(choice) {
    var prev = getConsent();
    setConsent(choice);
    closeBanner();
    if (choice === 'granted') {
      loadGtm();
    } else if (prev === 'granted' && choice === 'denied') {
      window.location.reload();
    }
  }

  function showBanner() {
    if (banner) return;
    var el = document.createElement('div');
    el.setAttribute('role', 'dialog');
    el.setAttribute('aria-label', 'Preferências de cookies');
    el.style.cssText = 'position:fixed;bottom:16px;left:16px;right:88px;max-width:680px;z-index:40;background:#2B2B2B;color:#fff;font-family:Poppins,system-ui,sans-serif;font-size:13px;line-height:1.5;padding:16px 20px;border-radius:16px;box-shadow:0 10px 30px rgba(0,0,0,0.28);display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:12px;';

    var p = document.createElement('p');
    p.style.cssText = 'margin:0;flex:1 1 280px;';
    p.appendChild(document.createTextNode('Usamos cookies para medir visitas e mostrar anúncios relevantes. Você pode aceitar ou recusar. Saiba mais na nossa '));
    var a = document.createElement('a');
    a.href = '/privacidade';
    a.textContent = 'Política de Privacidade';
    a.style.cssText = 'color:#F6FF72;text-decoration:underline;font-weight:600;';
    p.appendChild(a);
    p.appendChild(document.createTextNode('.'));

    var actions = document.createElement('div');
    actions.style.cssText = 'display:flex;gap:10px;flex-shrink:0;';

    var btnStyle = 'min-height:44px;padding:0 18px;border-radius:9999px;border:1px solid #F6FF72;background:#F6FF72;color:#2B2B2B;font-family:inherit;font-size:13px;font-weight:700;cursor:pointer;';

    var btnAccept = document.createElement('button');
    btnAccept.type = 'button';
    btnAccept.textContent = 'Aceitar';
    btnAccept.style.cssText = btnStyle;
    btnAccept.onclick = function () { handleChoice('granted'); };

    var btnDeny = document.createElement('button');
    btnDeny.type = 'button';
    btnDeny.textContent = 'Recusar';
    btnDeny.style.cssText = btnStyle;
    btnDeny.onclick = function () { handleChoice('denied'); };

    actions.appendChild(btnAccept);
    actions.appendChild(btnDeny);
    el.appendChild(p);
    el.appendChild(actions);
    document.body.appendChild(el);
    banner = el;
    btnAccept.focus();
  }

  window.bhOpenConsent = showBanner;

  document.addEventListener('click', function (e) {
    if (!e.target || !e.target.closest) return;
    var tel = e.target.closest('a[href^="tel:"]');
    if (tel) {
      window.dataLayer = window.dataLayer || [];
      window.dataLayer.push({ event: 'click_telefone', href: tel.getAttribute('href') });
    }
    var wa = e.target.closest('a[href*="wa.me"]');
    if (wa) {
      window.dataLayer = window.dataLayer || [];
      window.dataLayer.push({ event: 'click_whatsapp', href: wa.getAttribute('href') });
    }
  });

  function init() {
    var c = getConsent();
    if (c === 'granted') {
      loadGtm();
    } else if (c !== 'denied') {
      showBanner();
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
