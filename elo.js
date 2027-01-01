// 🌐 Élő adatok a weboldalon (dec. 28., Zsolt): „A hónap menhelye”, a webshop-partnerek és (dec. 30.) a közelgő események – amit a moderátor az appban
// beállít, magától megjelenik. Forrás: a felhő weboldalAdatok végpontja (functions/index.js) – csak nyilvános mezők,
// kuponkód SOHA. Ha nincs mit mutatni (vagy nincs internet), a részek rejtve maradnak.
(function () {
  var URL = 'https://europe-west3-imadom-a-kutyam.cloudfunctions.net/weboldalAdatok';
  var PLAY = 'https://play.google.com/store/apps/details?id=hu.mzsstudio.imadomakutyam';
  var APPLE = 'https://apps.apple.com/hu/app/id6840576663';
  function e(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function bek(s) { return e(s).replace(/\n/g, '<br>'); }
  function kep(b64, stilus) { return b64 ? '<img src="data:image/jpeg;base64,' + b64 + '" alt="" style="' + stilus + '">' : ''; }
  function ezres(n) { return String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, ' '); }
  var gomb = 'display:inline-block;background:#F5B83D;color:#0F4F45;font-weight:800;padding:10px 18px;border-radius:40px;' +
    'text-decoration:none;margin:8px 8px 0 0';
  var gomb2 = 'display:inline-block;border:2px solid var(--ecim,#17695C);color:var(--ecim,#17695C);font-weight:800;padding:8px 16px;border-radius:40px;' +
    'text-decoration:none;margin:8px 8px 0 0';

  function celHtml(c) {
    if (!c) return '';
    var arany = Math.max(0, Math.min(1, c.allas / c.ertek));
    return '<div style="background:var(--efel,#f3f8f6);border-radius:16px;padding:16px 18px;margin:14px 0">' +
      '<b style="color:var(--ecim,#0F4F45)">🎯 Közös cél: ' + e(c.mondat) + '</b>' +
      (c.felajanlas ? '<p style="margin:6px 0">Ha összejön, a Mancs&amp;Bajusz ' + e(c.felajanlas) +
        ' támogatást utal a menhelynek a saját nevében. 💚</p>' : '') +
      '<div style="height:12px;background:var(--esav,#dfe9e6);border-radius:8px;overflow:hidden;margin:10px 0 6px">' +
      '<div style="height:100%;width:' + Math.round(arany * 100) + '%;background:#17695C"></div></div>' +
      '<span style="font-weight:700">' + ezres(c.allas) + ' / ' + ezres(c.ertek) + ' ' + e(c.egyseg) + ' · ' +
      Math.round(arany * 100) + '%</span>' +
      (c.megvan ? '<p style="margin:6px 0;font-weight:700;color:var(--ecim,#17695C)">' +
        (c.atutalva ? '✅ A Mancs&amp;Bajusz átutalta a támogatást' + (c.atutalvaSzoveg ? ' (' + e(c.atutalvaSzoveg) + ')' : '') + '.'
          : '🎉 Megvan! Köszönjük mindenkinek.') + '</p>' : '') +
      '<p style="margin:6px 0;font-size:14px;color:var(--ehalv,#56706b)">A közös célhoz az appban, sétával járulhatsz hozzá.</p></div>';
  }

  function menhelyOldal(m) {
    if (!m) return '<p>Ebben a hónapban még nincs bemutatott menhely. Nézz vissza később!</p>';
    return kep(m.kep, 'width:100%;max-height:380px;object-fit:cover;border-radius:18px;margin-bottom:12px') +
      '<h2 style="margin-top:6px">' + e(m.nev) + '</h2>' +
      (m.telepules ? '<p style="color:var(--ehalv,#56706b);margin:2px 0 10px">📍 ' + e(m.telepules) + '</p>' : '') +
      (m.leiras ? '<p>' + bek(m.leiras) + '</p>' : '') +
      '<p>' + (m.web ? '<a style="' + gomb2 + '" href="' + e(m.web) + '" target="_blank" rel="noopener">🌐 Weboldal</a>' : '') +
      (m.facebook ? '<a style="' + gomb2 + '" href="' + e(m.facebook) + '" target="_blank" rel="noopener">📘 Facebook</a>' : '') +
      '</p>' +
      (m.adoszam ? '<div style="background:var(--esarga,#fff4e5);border-left:5px solid #F5B83D;border-radius:12px;padding:12px 16px;margin:14px 0">' +
        '🧾 <b>Adó 1%: ' + e(m.adoszam) + '</b><br>A személyi jövedelemadód 1%-át ingyen felajánlhatod nekik – minden év május ' +
        '20-ig, az SZJA-bevallásban (eSZJA). Neked nem kerül semmibe.</div>' : '') +
      celHtml(m.cel) +
      '<p style="font-size:13px;color:var(--ehalv,#56706b)">A Mancs&amp;Bajusz nem gyűjt és nem kezel adományt.' +
      (m.cel ? ' A közös cél támogatását a Mancs&amp;Bajusz a saját nevében utalja.' : '') + '</p>';
  }

  function menhelyKartya(m, ut) {
    return '<a href="' + ut + '" style="display:flex;gap:16px;align-items:center;background:var(--emenh,#D6EDE8);border-radius:22px;padding:16px 20px;' +
      'text-decoration:none;color:var(--eszoveg,#1d2b28);max-width:820px;margin:0 auto">' +
      (m.kep ? kep(m.kep, 'width:96px;height:96px;object-fit:cover;border-radius:16px;flex:none')
        : '<span style="font-size:44px">🏠</span>') +
      '<span><span style="font-size:12px;font-weight:800;letter-spacing:1px;color:var(--ecim,#17695C)">A HÓNAP MENHELYE</span><br>' +
      '<b style="font-size:20px;color:var(--ecim,#0F4F45)">' + e(m.nev) + (m.telepules ? ' · ' + e(m.telepules) : '') + '</b><br>' +
      (m.cel ? '🎯 ' + ezres(m.cel.allas) + ' / ' + ezres(m.cel.ertek) + ' ' + e(m.cel.egyseg) + ' – '
        : '') + '<span style="color:var(--ecim,#17695C);font-weight:700">Ismerd meg őket →</span></span></a>';
  }

  function partnerek(l) {
    // (egy-két partnernél se nyúljon szét; a kép – gyakran szöveges banner – teljes egészében látszik)
    return '<div style="display:flex;flex-wrap:wrap;gap:18px;justify-content:center">' + l.map(function (p) {
      return '<div style="flex:1 1 300px;max-width:440px;background:var(--ek,#FFF8EC);border-radius:22px;overflow:hidden;color:var(--eks,#4A3A26)">' +
        kep(p.kep, 'width:100%;height:auto;display:block') +
        '<div style="padding:18px 20px"><b style="font-size:19px;color:var(--ecim,#17695C)">' + e(p.partner) + '</b>' +
        '<p style="margin:4px 0 8px;font-weight:700">' + e(p.ajanlat) + '</p>' +
        (p.leiras ? '<p style="font-size:15px;margin:0 0 8px">' + bek(p.leiras.length > 220 ? p.leiras.slice(0, 220) + '…' : p.leiras) + '</p>' : '') +
        '<p style="font-size:14px;margin:6px 0">🎟️ A kedvezménykód a Mancs&amp;Bajusz appban' + (p.premium ? ' (Prémiummal)' : '') + '.</p>' +
        (p.link ? '<a style="' + gomb2 + '" href="' + e(p.link) + '" target="_blank" rel="noopener">Webshop →</a>' : '') +
        '</div></div>';
    }).join('') + '</div>' +
      '<p style="text-align:center;margin-top:14px"><a style="' + gomb + '" href="' + PLAY + '" target="_blank" rel="noopener">▶ Google Play</a>' +
      '<a style="' + gomb + '" href="' + APPLE + '" target="_blank" rel="noopener">🍎 App Store</a></p>';
  }

  // 📅 dec. 30.: a közelgő kutyás események (csak a település – a pontos helyszín az appban)
  function esemenyKartya(x) {
    var reszek = [x.fajta ? '🐶 csak ' + e(x.fajta.toLowerCase()) : '🐾 bárki jöhet', e(x.db) + ' / ' + e(x.letszam) + ' kutya'];
    if (x.fizetos) reszek.push('💰 ' + e(x.fizetos));
    return '<div style="flex:1 1 300px;max-width:420px;background:var(--efel,#f3f8f6);border-radius:20px;padding:16px 20px;color:var(--eszoveg,#1d2b28)">' +
      '<span style="font-size:13px;font-weight:800;color:var(--ecim,#17695C)">📅 ' + e(x.ido) + '</span><br>' +
      '<b style="font-size:19px;color:var(--ecim,#0F4F45)">' + e(x.cim) + '</b><br>' +
      '<span>📍 ' + e(x.telepules) + ' · ' + reszek.join(' · ') + '</span><br>' +
      '<span style="font-size:14px">Szervező: ' + e(x.szervezoNev) + (x.partner ? ' 🤝' : '') + '</span>' +
      (x.leiras ? '<p style="font-size:14.5px;margin:8px 0 0">' + bek(x.leiras.length > 200 ? x.leiras.slice(0, 200) + '…' : x.leiras) + '</p>' : '') +
      '</div>';
  }
  function esemenyLista(l, max) {
    return '<div style="display:flex;flex-wrap:wrap;gap:16px;justify-content:center">' + l.slice(0, max).map(esemenyKartya).join('') + '</div>' +
      '<p style="text-align:center;margin-top:14px">A pontos helyszín és a jelentkezés az appban: Közösség → 🐕 Találkozók → 📅 Események.<br>' +
      '<a style="' + gomb + '" href="' + PLAY + '" target="_blank" rel="noopener">▶ Google Play</a>' +
      '<a style="' + gomb + '" href="' + APPLE + '" target="_blank" rel="noopener">🍎 App Store</a></p>';
  }

  fetch(URL).then(function (r) { return r.json(); }).then(function (d) {
    var es = d.esemenyek || [];
    var ne = document.getElementById('nav-esemenyek'); if (ne && es.length) ne.hidden = false;
    var ed = document.getElementById('esemenyek-doboz');
    if (ed && es.length) {
      ed.querySelector('[data-tartalom]').innerHTML = esemenyLista(es, 3) +
        (es.length > 3 ? '<p style="text-align:center"><a href="esemenyek/index.html" style="font-weight:800;color:var(--ecim,#17695C)">Mind a ' + es.length + ' esemény →</a></p>' : '');
      ed.hidden = false;
    }
    var eo = document.getElementById('esemenyek-oldal');
    if (eo) eo.innerHTML = es.length ? esemenyLista(es, 30) : '<p>Most nincs kiírt esemény. Szervezz egyet az appban – Közösség → 🐕 Találkozók → 📅 Események!</p>';
    // a felső menü pontjai is csak akkor, ha van mit mutatni
    var nm = document.getElementById('nav-menhely'); if (nm && d.menhely) nm.hidden = false;
    var np = document.getElementById('nav-partnereink'); if (np && d.partnerek && d.partnerek.length) np.hidden = false;
    var k = document.getElementById('menhely-kartya');
    if (k && d.menhely) {
      k.querySelector('[data-tartalom]').innerHTML = menhelyKartya(d.menhely, k.getAttribute('data-ut') || 'menhely/index.html');
      k.hidden = false;
    }
    var p = document.getElementById('partnereink');
    if (p && d.partnerek && d.partnerek.length) {
      p.querySelector('[data-tartalom]').innerHTML = partnerek(d.partnerek);
      p.hidden = false;
    }
    var o = document.getElementById('menhely-oldal');
    if (o) o.innerHTML = menhelyOldal(d.menhely);
  }).catch(function () {
    var eo = document.getElementById('esemenyek-oldal');
    if (eo) eo.innerHTML = '<p>Most nem sikerült betölteni. Próbáld újra kicsit később!</p>';
    var o = document.getElementById('menhely-oldal');
    if (o) o.innerHTML = '<p>Most nem sikerült betölteni. Próbáld újra kicsit később!</p>';
  });
})();
