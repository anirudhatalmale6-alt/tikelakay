/* PARTNERS (Tikè Lakay USA, Dec 2026). Jeffery: "Jennifer must be able to add, update, activate, or deactivate affiliate
   links independently. Include click tracking for Expedia and future approved partners."
   The partners come from the server (GET /api/partners - only ACTIVE ones with a link), so a partner Jennifer switches on
   in her console appears here without a deploy.

   ⛔ The affiliate link is used EXACTLY as the partner gave it: no wrapper, no redirect, no added parameter, so the
   partner's own tracking is untouched. Our click count is a beacon sent beside the click, never in the way of it.
   City links: when the event's city/location names a city the partner has a link for, that link is used. */
(function () {
  'use strict';
  var L = {
    ht: { tpE: 'Eksperyans', mpp: 'Restoran ann Ayiti? Kòmande sou MyPlopPlop.', transfers: 'Transfè ayewopò', tpS0: 'Vòl, otèl, eksperyans ak liks pou {c}.', tpT: 'Vwayaj & Liks ak TouPaTou', tpS: 'Vòl, otèl, eksperyans ak liks pou {c}, ak dat evènman an deja ranpli.', tpF: 'Vòl', tpH: 'Otèl', tpL: 'Liks', msw: 'Ou deja sou plas? Pou deplase ann Ayiti, sèvi ak MsouWout.',
          title: 'Planifye vwayaj ou', conf: 'Ou soti lwen? Men kèk bagay ki ka ede w.', open: 'Louvri',
          disc: 'Lyen afilye: ou rezève dirèkteman sou sit patnè a. Tikè Lakay ka touche yon komisyon, san okenn frè anplis pou ou.',
          hotels: 'Rezève yon otèl', travel: 'Vòl ak vwayaj', rides: 'Pran yon machin pou ale', dining: 'Rezève yon tab nan yon restoran',
          experiences: 'Aktivite ak vizit', entertainment: 'Konsè ak espò', training: 'Fòmasyon sou entènèt', shopping: 'Fè makèt', car_rental: 'Lwe yon machin' },
    fr: { tpE: 'Activités', mpp: 'Restaurants en Haïti ? Commandez sur MyPlopPlop.', transfers: 'Transfert aéroport', tpS0: 'Vols, hôtels, activités et luxe pour {c}.', tpT: 'Voyage & Luxe avec TouPaTou', tpS: 'Vols, hôtels, activités et luxe pour {c}, avec les dates de l’événement déjà remplies.', tpF: 'Vols', tpH: 'Hôtels', tpL: 'Luxe', msw: 'Déjà sur place ? Pour vous déplacer en Haïti, utilisez MsouWout.',
          title: 'Planifiez votre voyage', conf: 'Vous venez de loin ? Voici de quoi vous aider.', open: 'Ouvrir',
          disc: 'Liens affiliés : vous réservez directement sur le site du partenaire. Tikè Lakay peut toucher une commission, sans frais supplémentaires pour vous.',
          hotels: 'Réserver un hôtel', travel: 'Vols et voyages', rides: 'Commander une course', dining: 'Réserver une table au restaurant',
          experiences: 'Activités et visites', entertainment: 'Concerts et sports', training: 'Formations en ligne', shopping: 'Shopping', car_rental: 'Louer une voiture' },
    en: { tpE: 'Experiences', mpp: 'Restaurants in Haiti? Order on MyPlopPlop.', transfers: 'Airport transfer', tpS0: 'Flights, hotels, experiences and luxury for {c}.', tpT: 'Travel & Luxury with TouPaTou', tpS: 'Flights, hotels, experiences and luxury for {c}, with the event dates already filled in.', tpF: 'Flights', tpH: 'Hotels', tpL: 'Luxury', msw: 'Already there? To get around in Haiti, use MsouWout.',
          title: 'Plan your trip', conf: 'Coming from out of town? Here is some help.', open: 'Open',
          disc: 'Affiliate links: you book directly on the partner’s site. Tikè Lakay may earn a commission, at no extra cost to you.',
          hotels: 'Book a hotel', travel: 'Flights & travel', rides: 'Get a ride', dining: 'Reserve a table',
          experiences: 'Tours & activities', entertainment: 'Concerts & sports', training: 'Online courses', shopping: 'Shopping', car_rental: 'Rent a car' },
    es: { tpE: 'Experiencias', mpp: '¿Restaurantes en Haití? Pide en MyPlopPlop.', transfers: 'Traslado al aeropuerto', tpS0: 'Vuelos, hoteles, experiencias y lujo para {c}.', tpT: 'Viajes y Lujo con TouPaTou', tpS: 'Vuelos, hoteles, experiencias y lujo para {c}, con las fechas del evento ya puestas.', tpF: 'Vuelos', tpH: 'Hoteles', tpL: 'Lujo', msw: '¿Ya estás allí? Para moverte en Haití, usa MsouWout.',
          title: 'Planifica tu viaje', conf: '¿Vienes de lejos? Aquí tienes ayuda.', open: 'Abrir',
          disc: 'Enlaces de afiliado: reservas directamente en el sitio del socio. Tikè Lakay puede recibir una comisión, sin costo adicional para ti.',
          hotels: 'Reserva un hotel', travel: 'Vuelos y viajes', rides: 'Pide un viaje', dining: 'Reserva una mesa',
          experiences: 'Tours y actividades', entertainment: 'Conciertos y deportes', training: 'Cursos en línea', shopping: 'Compras', car_rental: 'Alquila un auto' },
    pt: { tpE: 'Experiências', mpp: 'Restaurantes no Haiti? Peça no MyPlopPlop.', transfers: 'Transfer do aeroporto', tpS0: 'Voos, hotéis, experiências e luxo para {c}.', tpT: 'Viagem & Luxo com TouPaTou', tpS: 'Voos, hotéis, experiências e luxo para {c}, com as datas do evento já preenchidas.', tpF: 'Voos', tpH: 'Hotéis', tpL: 'Luxo', msw: 'Já está lá? Para se deslocar no Haiti, use o MsouWout.',
          title: 'Planeje sua viagem', conf: 'Vem de longe? Aqui vai uma ajuda.', open: 'Abrir',
          disc: 'Links de afiliado: você reserva diretamente no site do parceiro. O Tikè Lakay pode receber uma comissão, sem custo extra para você.',
          hotels: 'Reserve um hotel', travel: 'Voos e viagens', rides: 'Peça uma corrida', dining: 'Reserve uma mesa',
          experiences: 'Passeios e atividades', entertainment: 'Shows e esportes', training: 'Cursos online', shopping: 'Compras', car_rental: 'Alugue um carro' }
  };
  /* what an event page offers, in this order (training/shopping are homepage-only categories) */
  /* Jeffery 12 Dec: "make TouPaTou.global the official travel and luxury gateway for Tikè Lakay … instead of duplicating
     international affiliate integrations". Travel (hotels, flights, cars, experiences) now goes through TouPaTou with the
     event's city + dates; only LOCAL event services (rides, dining) stay here as partner rows. */
  var EVENT_CATS = ['transfers', 'car_rental', 'rides', 'dining'];   /* 15 Dec: + car rental (DiscoverCars) */   /* 13 Dec: airport transfers (Travelpayouts links made for tikelakay.com) */
  var TP = 'https://toupatou.global/';
  /* most events have no `city`, only a free-text location ("Centre…, Avenue des Dattes, Gonaïves, …"): find a known town in it */
  var TOWNS = [['port-au-prince', 'Port-au-Prince'], ['potoprens', 'Port-au-Prince'], ['petion-ville', 'Port-au-Prince'], ['petionville', 'Port-au-Prince'], ['delmas', 'Port-au-Prince'],
    ['tabarre', 'Port-au-Prince'], ['carrefour', 'Port-au-Prince'], ['croix-des-bouquets', 'Port-au-Prince'], ['kenscoff', 'Port-au-Prince'], ['cap-haitien', 'Cap-Haitien'], ['cap haitien', 'Cap-Haitien'],
    ['okap', 'Cap-Haitien'], ['milot', 'Cap-Haitien'], ['gonaives', 'Gonaives'], ['jacmel', 'Jacmel'], ['les cayes', 'Les Cayes'], ['saint-marc', 'Saint-Marc'], ['hinche', 'Hinche'], ['jeremie', 'Jeremie'],
    ['port-de-paix', 'Port-de-Paix'], ['ouanaminthe', 'Ouanaminthe'], ['fort-liberte', 'Fort-Liberte'], ['miragoane', 'Miragoane'], ['leogane', 'Leogane'],
    ['miami', 'Miami'], ['fort lauderdale', 'Fort Lauderdale'], ['orlando', 'Orlando'], ['brooklyn', 'New York'], ['new york', 'New York'], ['queens', 'New York'], ['boston', 'Boston'],
    ['montreal', 'Montreal'], ['paris', 'Paris'], ['santo domingo', 'Santo Domingo'], ['atlanta', 'Atlanta'], ['newark', 'Newark'], ['philadelphia', 'Philadelphia']];
  function cityOf(ev) {
    var c = String(ev.city || '').trim(); if (c) return c;
    var loc = ' ' + norm(ev.location || '').replace(/[,.;()]/g, ' ') + ' ';
    for (var i = 0; i < TOWNS.length; i++) if (loc.indexOf(TOWNS[i][0]) !== -1) return TOWNS[i][1];
    return ev.country === 'HT' ? 'Haiti' : '';
  }
  function tpLink(go, ev) {
    var city = cityOf(ev), q = 'go=' + go + '&from=tikelakay';
    if (city && go !== 'lux') q += '&to=' + encodeURIComponent(city);
    var d0 = ev.date ? day(ev.date, 0) : '';
    if (go !== 'lux' && d0 && d0 > day(Date.now(), 0)) q += '&start=' + day(ev.date, -1) + '&end=' + day(ev.date, 1);
    return TP + '?' + q;
  }
  function tpBlock(ev, t) {
    var city = cityOf(ev); if (city === 'Haiti') city = 'Ayiti';
    function b(go, ic, label, bg, fg) { return '<a class="tl-tp" data-go="' + go + '" href="' + esc(tpLink(go, ev)) + '" style="flex:1 1 40%;display:flex;flex-direction:column;align-items:center;gap:4px;padding:12px 6px;border-radius:12px;text-decoration:none;font-weight:800;font-size:.86rem;background:' + bg + ';color:' + fg + '">' + '<span style="font-size:1.25rem">' + ic + '</span>' + esc(label) + '</a>'; }
    return '<div style="border-radius:16px;padding:14px;background:linear-gradient(135deg,#0B1F5C,#00209F);color:#fff">' +
      '<div style="display:flex;align-items:center;gap:10px"><img src="' + TP + 'assets/toupatou-logo-v3.webp" alt="TouPaTou" width="88" height="44" style="height:44px;width:auto"><b style="font-size:1.02rem;line-height:1.2">' + esc(t.tpT) + '</b></div>' +
      '<div style="font-size:.84rem;opacity:.9;margin:8px 0 10px;line-height:1.4">' + esc((/&start=/.test(tpLink('hotels', ev)) ? t.tpS : t.tpS0).replace('{c}', city || '…')) + '</div>' +
      '<div style="display:flex;flex-wrap:wrap;gap:8px">' + b('flights', '✈️', t.tpF, '#fff', '#0B1F5C') + b('hotels', '🏨', t.tpH, '#fff', '#0B1F5C') + b('exp', '🧭', t.tpE, '#fff', '#0B1F5C') + b('lux', '◆', t.tpL, 'linear-gradient(135deg,#E8D3A2,#C9A96E)', '#05070F') + '</div></div>';
  }
  var cache = {}, inflight = {};          /* per country: the list differs when a partner is limited to some countries */
  function norm(s) { return String(s || '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase(); }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function load(api, country) {
    var k = country || '*';
    if (cache[k]) return Promise.resolve(cache[k]);
    if (inflight[k]) return inflight[k];
    inflight[k] = fetch(api + '/api/partners?site=tikelakay' + (country ? '&country=' + encodeURIComponent(country) : ''))
      .then(function (r) { if (!r.ok) throw 0; return r.json(); }).then(function (d) { cache[k] = (d && d.partners) || []; return cache[k]; })
      .catch(function () { delete inflight[k]; return []; });
    return inflight[k];
  }
  /* Dec 2026 (Jeffery's test): Expedia's approved link is ONE fixed page (Miami Beach hotels) - every "Book a hotel"
     went there whatever the event city. Partners we know how to search now open a search for the event's city + date:
     the right place, and fast (no app-redirect page). Jennifer's city links still win when she has set one. */
  var CTRY = { US: 'United States', CA: 'Canada', FR: 'France', DO: 'Dominican Republic', HT: 'Haiti', BS: 'Bahamas', TC: 'Turks and Caicos', PA: 'Panama', BR: 'Brazil', CL: 'Chile' };
  function day(d, add) { var x = new Date(d); if (isNaN(x)) return ''; x.setDate(x.getDate() + (add || 0)); function z(n) { return (n < 10 ? '0' : '') + n; } return x.getFullYear() + '-' + z(x.getMonth() + 1) + '-' + z(x.getDate()); }  /* the event's day where the visitor is (an evening event stays on its day) */
  var DEEP = {
    expedia: function (city, country, date) {
      city = String(city || '').trim();
      if (!city) return 'https://www.expedia.com/Hotels';
      var q = 'destination=' + encodeURIComponent(city + (CTRY[country] ? ', ' + CTRY[country] : ''));
      var d0 = date ? day(date, 0) : '';
      if (d0 && d0 >= day(Date.now(), 0)) q += '&startDate=' + d0 + '&endDate=' + day(date, 1);
      return 'https://www.expedia.com/Hotel-Search?' + q + '&adults=2&rooms=1';
    }
  };
  function linkFor(p, where, country, date) {
    var loc = norm(where), keys = Object.keys(p.cities || {});
    for (var i = 0; i < keys.length; i++) if (keys[i] && loc.indexOf(norm(keys[i])) !== -1 && p.cities[keys[i]]) return p.cities[keys[i]];
    if (DEEP[p.key]) return DEEP[p.key](where, country, date);
    return p.url;
  }
  /* active partners for one homepage category (the tile shows only when this is not empty) */
  function forCategory(list, cat) { return (list || []).filter(function (p) { return (p.categories || []).indexOf(cat) !== -1; }); }
  function beacon(api, partner, opts) {
    try {
      var body = JSON.stringify({ partner: partner, eventId: (opts && opts.eventId) || '', context: (opts && opts.context) || '', category: (opts && opts.category) || '' });
      if (navigator.sendBeacon) navigator.sendBeacon(api + '/api/partners/click', new Blob([body], { type: 'application/json' }));
      else fetch(api + '/api/partners/click', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: body, keepalive: true });
    } catch (e) { /* the click itself is never blocked */ }
  }
  function rowHtml(p, cat, t, ev) {
    return '<a class="tl-partner" data-partner="' + esc(p.key) + '" data-cat="' + esc(cat) + '" href="' + esc(linkFor(p, ev.city || '', ev.country, ev.date)) + '" target="_blank" rel="sponsored noopener" ' +
      'style="display:flex;align-items:center;gap:12px;border:1.5px solid #E2E8F0;border-radius:14px;padding:12px;margin-top:10px;text-decoration:none;color:inherit;background:#fff">' +
      (p.logo ? '<span style="flex:none;width:92px;height:44px;border-radius:12px;display:grid;place-items:center;background:#fff;border:1px solid #E2E8F0"><img src="' + esc(p.logo) + '" alt="' + esc(p.name) + '" loading="lazy" style="max-width:80px;max-height:28px;object-fit:contain"></span>'
        : '<span style="flex:none;width:44px;height:44px;border-radius:12px;display:grid;place-items:center;font-size:1.35rem;background:#F1F5FF">' + esc(p.icon) + '</span>') +
      '<span style="flex:1;min-width:0"><b style="display:block;font-size:.95rem;color:#0A0E1A">' + esc(t[cat] || p.name) + '</b><small style="color:#5A6B8A;font-size:.8rem">' + esc(p.name) + '</small></span>' +
      '<span style="flex:none;background:#00209F;color:#fff;font-weight:800;font-size:.82rem;border-radius:10px;padding:9px 12px">' + esc(t.open) + ' ↗</span></a>';
  }
  /* event + ticket pages, EVERY event (Haiti included: the diaspora flies home for it). TouPaTou block first; then local
     partner rows (rides, dining) for events outside Haiti. opts: { event, context, lang, api } */
  function render(el, opts) {
    if (!el) return;
    var ev = (opts && opts.event) || {};
    el.style.display = 'none';
    if (!ev.country && !ev.city) return;
    var local = ev.country && ev.country !== 'HT';
    (local ? load(opts.api, ev.country) : Promise.resolve([])).then(function (list) {
      var t = L[opts.lang] || L.en, rows = [], seen = {};
      EVENT_CATS.forEach(function (cat) {
        forCategory(list, cat).forEach(function (p) { if (!seen[p.key]) { seen[p.key] = 1; rows.push(rowHtml(p, cat, t, ev)); } });
      });
      el.innerHTML = '<div class="card-title" style="font-family:\'Plus Jakarta Sans\',sans-serif;font-weight:800;font-size:1.1rem;color:#0A0E1A;margin-bottom:10px;display:flex;align-items:center;gap:8px">' +
        '<span class="icon">🌍</span> ' + esc(t.title) + '</div>' +
        (opts.context === 'ticket' ? '<div style="font-size:.88rem;color:#5A6B8A;margin:-6px 0 8px">' + esc(t.conf) + '</div>' : '') +
        tpBlock(ev, t) + rows.join('') +
        (ev.country === 'HT' ? '<a href="https://msouwout.com/?from=tikelakay" style="display:block;margin-top:10px;font-size:.86rem;font-weight:700;color:#D21034">🚗 ' + esc(t.msw) + ' ↗</a>' +
          '<a href="https://myplopplop.com/?from=tikelakay" style="display:block;margin-top:8px;font-size:.86rem;font-weight:700;color:#1B8C3D">🍽️ ' + esc(t.mpp) + ' ↗</a>' : '') +
        (rows.length ? '<div style="font-size:.76rem;color:#5A6B8A;margin-top:10px;line-height:1.4">ⓘ ' + esc(t.disc) + '</div>' : '');
      el.style.display = '';
      el.querySelectorAll('a.tl-partner').forEach(function (a) {
        a.addEventListener('click', function () { beacon(opts.api, a.getAttribute('data-partner'), { eventId: ev._id, context: opts.context, category: a.getAttribute('data-cat') }); });
      });
    });
  }
  window.TLPartners = { load: load, render: render, forCategory: forCategory, linkFor: linkFor, beacon: beacon, labels: L };
})();
