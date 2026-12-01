'use strict';
var API = 'ws://127.0.0.1:1984/api/ws?src=';
var CTL = 'sh /media/developer/djbcctv/ctl.sh ';
var PORT = 9100;           // split: frames for tile N are served on port 9100+N
var POTPIS = 'DjB CCTV · app by DjBeNI';
var CRVENA = 403, ZELENA = 404, ZUTA = 405, PLAVA = 406;   // webOS colour keys
var MAX = 4, MAX_NVR = 9, MAX_KANALA = 36;

var TEKST = {
  en: {
    pripNaslov: 'Preparing the TV',
    pripTekst: 'First start: downloading the programs the app needs (about 25 MB).',
    pripGreska: 'Preparation failed. Check that the TV is rooted and online.',
    pripOpet: 'OK: try again · Back: close',
    imeDa: 'Camera name on picture: yes',
    imeNe: 'Camera name on picture: no',
    izlazPitanje: 'Close the app?',
    izlazNe: 'No',
    izlazDa: 'Yes, close',
    tCrvena: 'Split screen',
    tCrvenaSplit: 'Choose cameras',
    tZelena: 'Settings',
    tZuta: 'Rename camera',
    tPlava: 'Recordings',
    snNaslov: 'Recordings',
    snDan: 'Day',
    snUcitavam: 'Loading the list from the NVR…',
    snNema: 'No recordings on this day.',
    snGreska: 'The list could not be loaded: ',
    snKraj: 'end of recording',
    snUputa: '◀ ▶ day · OK play · Back close',
    snPlay: '◀ ▶ 5 min · OK pause · Back list · Blue = live',
    snSpajanje: 'Connecting to the recording…', snNaz: '−5 min', snNap: '+5 min', snLive: 'Live',
    tStrelice: 'Switch camera',
    tOk: 'Menu',
    tNatrag: 'Back',
    upute: 'Remote buttons',
    preimenuj: 'Rename camera',
    preimenujPomoc: 'Type the name and press OK. Empty = default name.',
    opis: 'unofficial client for Reolink NVRs',
    uputa: '◀ ▶ switch camera    OK menu',
    kamera: 'Camera',
    lokacija: 'Location',
    nepoznata: 'unknown error',
    servis: 'Service did not start: ',
    spajanje: 'Connecting…',
    format: 'The TV does not support this format: ',
    opet: 'Retrying…',
    kraj: 'stream ended',
    nemaSlike: 'no picture',
    kamere: 'Cameras',
    split: 'Split screen (up to 4)',
    postavke: 'Settings',
    odaberi: 'Choose up to 4 cameras',
    prikazi: 'Show selected',
    imenaRed: 'Cameras: names and order',
    lokacije: 'Locations (NVR)',
    kanala: 'channels',
    dodaj: 'Add location (NVR)',
    naslovRed: 'Names and order',
    pomoc: 'OK: show/hide · Right: rename · Left: move (up/down, then OK)',
    kanal: 'Channel',
    upisiIme: 'type a name',
    nova: 'New location',
    prazno: 'Leave UID or password empty to keep the current value.',
    primjer: 'e.g. Home',
    uidSpremljen: 'saved, ends with ',
    uidNvr: 'UID of the NVR',
    ista: 'unchanged',
    naziv: 'Name',
    korisnik: 'User',
    lozinka: 'Password',
    brojKanala: 'Channels',
    spremi: 'Save',
    prijavi: 'Sign in',
    dobrodosli: 'Welcome to DjB CCTV',
    prijavaOpis: 'Enter the details of your Reolink NVR. More devices can be added later in Settings.',
    obrisi: 'Delete location',
    siguran: 'Really delete? Press OK',
    brisem: 'Deleting…',
    granice: 'Channels must be between 1 and ',
    trebaKorisnik: 'Enter a user name.',
    trebaSve: 'A new location needs a UID and a password.',
    spremam: 'Saving to the TV…',
    nijeSpremljeno: 'Not saved: ',
    jezik: 'Language: English',
  },
  hr: {
    pripNaslov: 'Pripremam TV',
    pripTekst: 'Prvo paljenje: skidam programe koji trebaju aplikaciji (oko 25 MB).',
    pripGreska: 'Priprema nije uspjela. Provjeri je li TV rootan i spojen na internet.',
    pripOpet: 'OK: pokušaj ponovo · Natrag: izlaz',
    imeDa: 'Ime kamere na slici: da',
    imeNe: 'Ime kamere na slici: ne',
    izlazPitanje: 'Zatvoriti aplikaciju?',
    izlazNe: 'Ne',
    izlazDa: 'Da, zatvori',
    tCrvena: 'Split screen',
    tCrvenaSplit: 'Izaberi kamere',
    tZelena: 'Postavke',
    tZuta: 'Preimenuj kameru',
    tPlava: 'Snimke',
    snNaslov: 'Snimke',
    snDan: 'Dan',
    snUcitavam: 'Učitavam popis s NVR-a…',
    snNema: 'Nema snimki za taj dan.',
    snGreska: 'Popis se nije učitao: ',
    snKraj: 'kraj snimke',
    snUputa: '◀ ▶ dan · OK pusti · Natrag zatvori',
    snPlay: '◀ ▶ 5 min · OK pauza · Natrag popis · Plava = live',
    snSpajanje: 'Spajam se na snimku…', snNaz: '−5 min', snNap: '+5 min', snLive: 'Live',
    tStrelice: 'Druga kamera',
    tOk: 'Izbornik',
    tNatrag: 'Natrag',
    upute: 'Tipke na daljinskom',
    preimenuj: 'Preimenuj kameru',
    preimenujPomoc: 'Upiši ime i pritisni OK. Prazno = zadano ime.',
    opis: 'neslužbeni klijent za Reolink NVR',
    uputa: '◀ ▶ druga kamera    OK izbornik',
    kamera: 'Kamera',
    lokacija: 'Lokacija',
    nepoznata: 'nepoznata greška',
    servis: 'Servis se nije pokrenuo: ',
    spajanje: 'Spajanje…',
    format: 'TV ne podržava ovaj format: ',
    opet: 'Pokušavam opet…',
    kraj: 'kraj prijenosa',
    nemaSlike: 'nema slike',
    kamere: 'Kamere',
    split: 'Split screen (do 4)',
    postavke: 'Postavke',
    odaberi: 'Odaberi do 4 kamere',
    prikazi: 'Prikaži odabrane',
    imenaRed: 'Kamere: imena i redoslijed',
    lokacije: 'Lokacije (NVR)',
    kanala: 'kanala',
    dodaj: 'Dodaj lokaciju (NVR)',
    naslovRed: 'Imena i redoslijed',
    pomoc: 'OK: uključi/isključi · Desno: ime · Lijevo: premjesti (gore/dolje, pa OK)',
    kanal: 'Kanal',
    upisiIme: 'upiši ime',
    nova: 'Nova lokacija',
    prazno: 'Prazno polje UID ili lozinke ostavlja staru vrijednost.',
    primjer: 'npr. Kuća',
    uidSpremljen: 'upisan, završava na ',
    uidNvr: 'UID s NVR-a',
    ista: 'nepromijenjena',
    naziv: 'Naziv',
    korisnik: 'Korisnik',
    lozinka: 'Lozinka',
    brojKanala: 'Broj kanala',
    spremi: 'Spremi',
    prijavi: 'Prijavi se',
    dobrodosli: 'Dobro došli u DjB CCTV',
    prijavaOpis: 'Upiši podatke svog Reolink NVR-a. Dodatne uređaje možeš dodati kasnije u Postavkama.',
    obrisi: 'Obriši lokaciju',
    siguran: 'Sigurno obrisati? Pritisni OK',
    brisem: 'Brišem…',
    granice: 'Broj kanala mora biti 1 do ',
    trebaKorisnik: 'Upiši korisnika.',
    trebaSve: 'Za novu lokaciju trebaju UID i lozinka.',
    spremam: 'Spremam na TV…',
    nijeSpremljeno: 'Nije spremljeno: ',
    jezik: 'Jezik: Hrvatski',
  }
};
// interface texts in the chosen language
function T(k) { return TEKST[post.jezik][k]; }

var post = ucitaj();
var plocice = [];
var gledam = [];
var zaslon = '';          // '' = video only, otherwise izbornik (menu) / split / postavke (settings) / kamere (cameras) / nvr
var nosim = null;         // camera currently being moved
var splitIzIzbornika = false;
var popisNvr = 0;         // NVR whose camera list is shown
var uredujem = 0;         // NVR being edited in the form (0 = new)
var fokus = 0;
var uvodVidljiv = true;
var odabir = [];
var greskaServisa = '';
var cekanje = null;

// a camera is identified as "n1c3": NVR 1, channel 3 (same name as in Neolink)
function ucitaj() {
  var p = null;
  try { p = JSON.parse(localStorage.getItem('kamere')); } catch (e) {}
  p = p || {};
  p.imena = p.imena || {};
  p.ugasene = p.ugasene || {};
  p.nvr = p.nvr || [];
  p.red = p.red || [];
  if (p.jezik !== 'hr' && p.jezik !== 'en') p.jezik = /^hr/i.test(navigator.language || '') ? 'hr' : 'en';
  p.split = p.split || [];
  p.zadnja = p.zadnja || '';
  p.bezImena = !!p.bezImena;   // hide our name label (the NVR may already burn one into the video)
  return p;
}
function spremi() { try { localStorage.setItem('kamere', JSON.stringify(post)); } catch (e) {} }
function nazivNvr(n) { return n.naziv || T('lokacija') + ' ' + n.id; }
function nvr(id) { return post.nvr.filter(function (x) { return x.id === id; })[0]; }
function dijelovi(k) { var m = /^n(\d+)c(\d+)$/.exec(k); return { nvr: Number(m[1]), kanal: Number(m[2]) }; }
function ime(k) {
  if (post.imena[k]) return post.imena[k];
  var d = dijelovi(k), n = nvr(d.nvr);
  return (post.nvr.length > 1 && n ? nazivNvr(n) + ' · ' : '') + T('kamera') + ' ' + d.kanal;
}
// name in a list: with several locations a renamed camera still shows where it is
function imeUPopisu(k) {
  var n = nvr(dijelovi(k).nvr);
  return (post.imena[k] && post.nvr.length > 1 && n ? nazivNvr(n) + ' · ' : '') + ime(k);
}
// all cameras: location by location, each in the order chosen by the user
function sve() {
  var a = [];
  post.nvr.forEach(function (n) {
    var postoje = [];
    for (var c = 1; c <= n.kanala; c++) postoje.push('n' + n.id + 'c' + c);
    var red = post.red.filter(function (k) { return postoje.indexOf(k) >= 0; });
    postoje.forEach(function (k) { if (red.indexOf(k) < 0) red.push(k); });
    a = a.concat(red);
  });
  return a;
}
// cameras of one location
function odNvr(id) { return sve().filter(function (k) { return dijelovi(k).nvr === id; }); }
function koristene() {
  var a = sve().filter(function (k) { return !post.ugasene[k]; });
  return a.length ? a : sve().slice(0, 1);
}
function natpis(n) {
  var d = el('div', 'ime');
  d.appendChild(el('i'));
  d.appendChild(el('span', '', ime(n)));
  return d;
}
function el(tag, cls, text) {
  var e = document.createElement(tag);
  if (cls) e.className = cls;
  if (text) e.textContent = text;
  return e;
}

/* ---------- services on the TV ---------- */
var mostovi = [], zadnjiStart = 0;
var SETUP = 'sh /media/developer/apps/usr/palm/applications/com.djbeni.djbcctv/tv/setup.sh';
var spremno = false, pripGreska = false, pripTimer = null;
function naTv(naredba, gotovo) {
  if (!window.PalmServiceBridge) return;
  var m = new PalmServiceBridge();
  mostovi.push(m);
  if (mostovi.length > 12) mostovi.shift();
  m.onservicecallback = function (msg) {
    var r = {};
    try { r = JSON.parse(msg); } catch (e) {}
    var greska = r.returnValue === false ? (r.stderrString || r.errorText || T('nepoznata')) : '';
    if (naredba === 'start') greskaServisa = greska ? T('servis') + greska : '';
    if (gotovo) gotovo(greska, r.stdoutString || '');
  };
  m.call('luna://org.webosbrew.hbchannel.service/exec', JSON.stringify({ command: CTL + naredba }));
}
function pokreniServise() {
  if (!spremno || Date.now() - zadnjiStart < 15000) return;
  zadnjiStart = Date.now();
  naTv('start');
}

/* first start: the TV downloads the helper programs (see tv/setup.sh) */
function pripremi(nastavi, opet) {
  if (!window.PalmServiceBridge) { spremno = true; return nastavi(); }
  clearTimeout(pripTimer);
  pripGreska = false;
  var m = new PalmServiceBridge(), javljeno = false;
  mostovi.push(m);
  function odgovor(red) {
    if (javljeno) return;
    javljeno = true;
    clearTimeout(rok);
    if (red === 'ready') {
      spremno = true;
      document.getElementById('priprema').style.display = 'none';
      return nastavi();
    }
    var busy = red.indexOf('busy:') === 0;
    pripGreska = !busy;
    prikaziPripremu(red.split(':')[1] || '', red);
    if (busy) pripTimer = setTimeout(function () { pripremi(nastavi); }, 2000);
    else ponovnaPriprema = function () { pripremi(nastavi, true); };
  }
  var rok = setTimeout(function () { odgovor(''); }, 30000);
  m.onservicecallback = function (msg) {
    var r = {};
    try { r = JSON.parse(msg); } catch (e) {}
    odgovor(r.returnValue === false ? '' : String(r.stdoutString || '').trim());
  };
  m.call('luna://org.webosbrew.hbchannel.service/exec', JSON.stringify({ command: SETUP + (opet ? ' retry' : '') }));
}
var ponovnaPriprema = null;
function prikaziPripremu(korak) {
  var p = document.getElementById('priprema');
  p.textContent = '';
  p.appendChild(el('h2', '', T('pripNaslov')));
  p.appendChild(el('p', '', pripGreska ? T('pripGreska') : T('pripTekst')));
  p.appendChild(el('p', 'korak', korak === 'start' ? '…' : korak));
  if (pripGreska) p.appendChild(el('p', '', T('pripOpet')));
  p.style.display = 'flex';
}

// which NVRs are stored on the TV (the password is never read back)
function ucitajNvr(nastavi) {
  var javljeno = false;
  // continue even if the TV service never answers
  function gotovo() {
    if (javljeno) return;
    javljeno = true;
    nastavi();
  }
  if (!window.PalmServiceBridge) return gotovo();
  setTimeout(gotovo, 8000);
  naTv('nvr-list', function (greska, ispis) {
    if (greska) return gotovo();
    var popis = [];
    ispis.split('\n').forEach(function (red) {
      var p = red.trim().split('|');
      if (p.length < 4) return;
      var stari = nvr(Number(p[0]));
      popis.push({ id: Number(p[0]), kanala: Number(p[1]), uid: p[2], korisnik: p[3],
        naziv: stari ? stari.naziv : '' });
    });
    post.nvr = popis;
    spremi();
    gotovo();
  });
}

/* ---------- single view ---------- */
function Plocica(kanal) {
  var t = this;
  t.kanal = kanal;
  t.gotovo = false;
  t.dom = el('div', 'tile');
  t.video = el('video');
  t.video.muted = true;
  t.video.autoplay = true;
  t.stanje = el('div', 'stanje', T('spajanje'));
  t.dom.appendChild(t.video);
  t.dom.appendChild(natpis(kanal));
  t.dom.appendChild(t.stanje);
}
Plocica.prototype.spoji = function () {
  var t = this;
  if (t.gotovo) return;
  t.prekini();
  var ms = new MediaSource(), red = [], sb = null;
  t.zadnje = Date.now();
  t.rok = 30000;
  t.video.src = URL.createObjectURL(ms);
  ms.addEventListener('sourceopen', function () {
    if (t.ms !== ms) return;
    var ws = new WebSocket(API + t.kanal);
    t.ws = ws;
    ws.binaryType = 'arraybuffer';
    ws.onopen = function () {
      ws.send(JSON.stringify({ type: 'mse', value: 'avc1.640029,hvc1.1.6.L153.B0' }));
    };
    ws.onmessage = function (ev) {
      if (t.ws !== ws) return;
      if (typeof ev.data !== 'string') { red.push(ev.data); puni(); return; }
      var m = JSON.parse(ev.data);
      if (m.type === 'error') return t.ponovi(m.value);
      if (m.type !== 'mse') return;
      try {
        sb = ms.addSourceBuffer(m.value);
      } catch (e) {
        return t.ponovi(T('format') + m.value);
      }
      sb.addEventListener('updateend', puni);
    };
    ws.onclose = function () { if (t.ws === ws) { pokreniServise(); t.ponovi(); } };
  });
  t.ms = ms;

  function puni() {
    if (t.ms !== ms || !sb || sb.updating) return;
    try {
      var b = sb.buffered;
      if (b.length) {
        var kraj = b.end(b.length - 1), v = t.video;
        // stay close to live
        if (v.currentTime < b.start(b.length - 1) || kraj - v.currentTime > 3) v.currentTime = Math.max(b.start(b.length - 1), kraj - 0.5);
        if (kraj - b.start(0) > 20) { sb.remove(b.start(0), kraj - 10); return; }
      }
      if (red.length) {
        sb.appendBuffer(red.shift());
        t.zadnje = Date.now();
        t.rok = 15000;
        t.stanje.textContent = '';
        var p = t.video.play();
        if (p) p.catch(function () {});
      }
    } catch (e) {
      t.ponovi(e.message);
    }
  }
};
Plocica.prototype.prekini = function () {
  clearTimeout(this.timer);
  this.timer = null;
  this.ms = null;
  if (this.ws) { var ws = this.ws; this.ws = null; ws.close(); }
  if (this.video.src) URL.revokeObjectURL(this.video.src);
  this.video.removeAttribute('src');
  this.video.load();
};
Plocica.prototype.ponovi = function (razlog) {
  var t = this;
  if (t.gotovo || t.timer) return;
  t.prekini();
  t.stanje.textContent = greskaServisa || T('opet') + (razlog ? ' (' + razlog + ')' : '');
  t.timer = setTimeout(function () { t.timer = null; t.spoji(); }, 4000);
};
Plocica.prototype.ugasi = function () { this.gotovo = true; this.prekini(); };

/* ---------- split: a stream of still frames ---------- */
// The TV decodes only one video in hardware, so split view draws JPEG frames made by ffmpeg.
function Slicice(kanal, mjesto) {
  var t = this;
  t.kanal = kanal;
  t.mjesto = mjesto + 1;
  t.gotovo = false;
  t.dom = el('div', 'tile');
  t.slika = el('img');
  t.stanje = el('div', 'stanje', T('spajanje'));
  t.dom.appendChild(t.slika);
  t.dom.appendChild(natpis(kanal));
  t.dom.appendChild(t.stanje);
  t.trazeno = Date.now();   // ffmpeg was already started by the "split" command
}
Slicice.prototype.spoji = function () {
  var t = this;
  if (t.gotovo) return;
  t.prekini();
  var ac = new AbortController(), buf = new Uint8Array(0), imaSliku = false;
  t.ac = ac;
  t.zadnje = Date.now();
  t.rok = 45000;
  function opet(razlog) {
    if (t.ac !== ac || t.gotovo) return;
    t.prekini();
    if (t.snimka) {
      // a recording: ffmpeg only starts to listen once the NVR has sent the first data
      t.pokusaja = (t.pokusaja || 0) + 1;
      if (imaSliku || t.pokusaja > 40) { t.stanje.textContent = T('snKraj'); t.stanje.style.display = ''; return; }
      t.timer = setTimeout(function () { t.timer = null; t.spoji(); }, 1500);
      return;
    }
    if (Date.now() - t.trazeno > 6000) { t.trazeno = Date.now(); naTv('mj ' + t.mjesto + ' ' + t.kanal); pokreniServise(); }
    if (imaSliku || razlog) t.stanje.textContent = greskaServisa || T('opet');
    t.timer = setTimeout(function () { t.timer = null; t.spoji(); }, 1500);
  }
  t.opet = opet;
  fetch('http://127.0.0.1:' + (PORT + t.mjesto) + '/', { signal: ac.signal }).then(function (r) {
    var citac = r.body.getReader();
    return (function citaj() {
      if (t.pauza) { t.zadnje = Date.now(); return new Promise(function (r) { setTimeout(r, 200); }).then(function () { if (t.ac === ac) return citaj(); }); }
      return citac.read().then(function (x) {
        if (t.ac !== ac) return;
        if (x.done) return opet(T('kraj'));
        var spojeno = new Uint8Array(buf.length + x.value.length);
        spojeno.set(buf);
        spojeno.set(x.value, buf.length);
        buf = spojeno;
        var zadnja = null, s;
        while ((s = izdvoji(buf))) { zadnja = s.jpg; buf = s.ostatak; }
        if (zadnja) {
          imaSliku = true;
          t.zadnje = Date.now();
          t.rok = 12000;
          t.prikazi(zadnja);
        }
        if (buf.length > 2000000) buf = new Uint8Array(0);
        return citaj();
      });
    })();
  }).catch(function () { opet(); });
};
// extracts one complete frame from mpjpeg: header with "Content-length", empty line, JPEG
function izdvoji(b) {
  for (var i = 0; i + 3 < b.length && i < 400; i++) {
    if (b[i] === 13 && b[i + 1] === 10 && b[i + 2] === 13 && b[i + 3] === 10) {
      var m = /content-length:\s*(\d+)/i.exec(String.fromCharCode.apply(null, b.subarray(0, i)));
      var od = i + 4;
      if (!m) return { jpg: null, ostatak: b.slice(od) };
      var doo = od + Number(m[1]);
      return b.length >= doo ? { jpg: b.slice(od, doo), ostatak: b.slice(doo) } : null;
    }
  }
  return null;
}
Slicice.prototype.prikazi = function (jpg) {
  var stari = this.url;
  this.url = URL.createObjectURL(new Blob([jpg], { type: 'image/jpeg' }));
  this.slika.onload = function () { if (stari) URL.revokeObjectURL(stari); };
  this.slika.src = this.url;
  this.stanje.textContent = '';
};
Slicice.prototype.prekini = function () {
  clearTimeout(this.timer);
  this.timer = null;
  if (this.ac) { var ac = this.ac; this.ac = null; ac.abort(); }
};
Slicice.prototype.ugasi = function () { this.gotovo = true; this.prekini(); };

setInterval(function () {
  plocice.forEach(function (t) {
    if (Date.now() - t.zadnje <= t.rok) return;
    if (t.ms) t.ponovi(T('nemaSlike'));
    else if (t.ac) t.opet(T('nemaSlike'));
  });
}, 2000);

/* ---------- view ---------- */
function prikazi(kanali) {
  clearTimeout(cekanje);
  plocice.forEach(function (t) { t.ugasi(); });
  var grid = document.getElementById('grid');
  grid.textContent = '';
  var split = kanali.length > 1;
  grid.className = split ? 'split' : '';
  pokaziImena();
  gledam = kanali;
  uputaTekst();
  if (split) uputa();
  naTv(split ? 'split ' + kanali.join(' ') : 'mjstop');
  plocice = kanali.map(function (n, i) {
    var t = split ? new Slicice(n, i) : new Plocica(n);
    grid.appendChild(t.dom);
    return t;
  });
  // short delay so that fast zapping does not open many NVR connections
  var nove = plocice;
  cekanje = setTimeout(function () { nove.forEach(function (t) { t.spoji(); }); }, 600);
}
function jedna(n) {
  if (!n) return prijava();
  post.zadnja = n;
  spremi();
  prikazi([n]);
}
function listaj(korak) {
  var k = koristene(), i = k.indexOf(gledam[0]);
  if (!k.length) return;
  jedna(k[(i + korak + k.length) % k.length]);
}

/* ---------- menus ---------- */
function stavke() { return document.querySelectorAll('#sloj .st'); }
function oznaci(i) {
  var s = stavke();
  if (!s.length) return;
  fokus = (i + s.length) % s.length;
  for (var j = 0; j < s.length; j++) s[j].classList.toggle('f', j === fokus);
  s[fokus].scrollIntoView({ block: 'nearest' });
}
function stavka(oznaka, tekst, akcija) {
  var d = el('div', 'st');
  var b = el('b', '', oznaka);
  d.appendChild(b);
  d.appendChild(el('span', '', tekst));
  d.akcija = function () { if (akcija) akcija(b, d); };
  d.onclick = function (e) {
    if (e.target.tagName === 'INPUT' || e.target.tagName === 'EM') return;
    oznaci([].indexOf.call(stavke(), d));
    d.akcija();
  };
  return d;
}
function unos(vrijednost, upute, tip) {
  var u = el('input');
  u.type = tip || 'text';
  u.value = vrijednost || '';
  u.placeholder = upute || '';
  u.maxLength = 60;
  return u;
}
// form row: OK opens the keyboard
function polje(naslov, u) {
  var d = stavka('✎', naslov, function () { u.focus(); });
  d.appendChild(u);
  return d;
}
function otvori(koji, fokusiraj) {
  zaslon = koji;
  nosim = null;
  var s = document.getElementById('sloj');
  s.textContent = '';
  s.style.display = koji ? 'block' : 'none';
  s.className = koji === 'nvr' && !post.nvr.length ? 'prijava' : '';
  document.getElementById('uputa').style.display = s.className ? 'none' : '';
  // remote button help next to the first-start sign-in
  document.getElementById('prijavaUpute').style.display = s.className ? 'block' : 'none';
  if (!koji) return;
  s.scrollTop = 0;
  ZASLONI[koji](s);
  oznaci(fokusiraj === undefined ? fokus : fokusiraj);
}

// language row, used in Settings and on the sign-in screen
function stavkaJezik(koji) {
  return stavka('🌐', T('jezik'), function () {
    post.jezik = post.jezik === 'hr' ? 'en' : 'hr';
    spremi();
    tekstovi();
    // the screen is rebuilt in the new language: keep what was already typed
    var upisano = [].map.call(document.querySelectorAll('#sloj input'), function (u) { return u.value; });
    otvori(koji, fokus);
    [].forEach.call(document.querySelectorAll('#sloj input'), function (u, i) { u.value = upisano[i]; });
  });
}
// list of remote buttons: shown at first sign-in, in Settings and over the picture
function legenda(cls, uSplitu) {
  var d = el('div', cls);
  [['crvena', '', 'tCrvena'], ['zelena', '', 'tZelena'], ['zuta', '', 'tZuta'], ['plava', '', 'tPlava'],
   ['', '◀ ▶', 'tStrelice'], ['', 'OK', 'tOk'], ['', '↩', 'tNatrag']].forEach(function (x) {
    if (uSplitu && x[2] === 'tStrelice') return;
    var red = el('span', 'tipka');
    red.appendChild(el('i', x[0], x[1]));
    red.appendChild(el('span', '', T(uSplitu && x[2] === 'tCrvena' ? 'tCrvenaSplit' : x[2])));
    d.appendChild(red);
  });
  return d;
}
function pokaziImena() { document.getElementById('grid').classList.toggle('bezImena', post.bezImena); }
// the hint over the picture depends on single / split view
function uputaTekst() {
  var u = document.getElementById('uputa');
  u.textContent = '';
  u.appendChild(legenda('vodoravno', gledam.length > 1));
}
// fixed texts that are part of the page itself
function tekstovi() {
  document.documentElement.lang = post.jezik;
  var prve = document.getElementById('prijavaUpute');
  uputaTekst();
  prve.textContent = '';
  prve.appendChild(el('h2', '', T('upute')));
  prve.appendChild(legenda('okomito'));
  document.querySelector('#uvod small').textContent = T('opis');
}
// first start: no NVR yet, so show the sign-in screen
function prijava() {
  prikazi([]);
  uredujem = 0;
  otvori('nvr', 0);
}

var ZASLONI = {
  snimke: function (s) {
    s.appendChild(el('h1', '', T('snNaslov') + ': ' + ime(snKamera)));
    s.appendChild(el('p', '', T('snDan') + ': ' + snDan + '    ' + T('snUputa')));
    if (snPopis === null) { s.appendChild(el('p', 'snUc', T('snUcitavam') + ' ' + Math.round((Date.now() - snUcPocetak) / 1000) + ' s')); return; }
    if (snGreska) s.appendChild(el('p', 'poruka', T('snGreska') + snGreska));
    else if (!snPopis.length) s.appendChild(el('p', '', T('snNema')));
    snPopis.slice().reverse().forEach(function (f) {
      var min = Math.round((f.do - f.od) / 60);
      s.appendChild(stavka('▶', hms(f.od) + ' – ' + hms(f.do) + '   (' + min + ' min)', function () { pokreniSnimku(f, f.od); }));
    });
  },
  izbornik: function (s) {
    s.appendChild(el('h1', '', T('kamere')));
    s.appendChild(stavka('▦', T('split'), function () { otvoriSplit(); splitIzIzbornika = true; }));
    koristene().forEach(function (k, i) {
      s.appendChild(stavka(String(i + 1), imeUPopisu(k), function () { otvori(''); jedna(k); }));
    });
  },
  split: function (s) {
    s.appendChild(el('h1', '', T('odaberi')));
    s.appendChild(stavka('▶', T('prikazi'), pokaziOdabrane));
    koristene().forEach(function (k) {
      s.appendChild(stavka(odabir.indexOf(k) < 0 ? '☐' : '☑', imeUPopisu(k), function (b) {
        var i = odabir.indexOf(k);
        if (i >= 0) odabir.splice(i, 1);
        else if (odabir.length < MAX) odabir.push(k);
        b.textContent = odabir.indexOf(k) < 0 ? '☐' : '☑';
      }));
    });
  },
  postavke: function (s) {
    s.appendChild(el('h1', '', T('postavke')));
    // names and order: one list for every location
    post.nvr.forEach(function (n) {
      var tekst = post.nvr.length > 1 ? T('naslovRed') + ': ' + nazivNvr(n) : T('imenaRed');
      s.appendChild(stavka('☰', tekst, function () { popisNvr = n.id; otvori('kamere', 0); }));
    });
    s.appendChild(el('p', '', T('lokacije')));
    post.nvr.forEach(function (n) {
      s.appendChild(stavka('⌂', nazivNvr(n) + ' (' + n.kanala + ' ' + T('kanala') + ')', function () {
        uredujem = n.id;
        otvori('nvr', 0);
      }));
    });
    if (post.nvr.length < MAX_NVR) s.appendChild(stavka('+', T('dodaj'), function () {
      uredujem = 0;
      otvori('nvr', 0);
    }));
    s.appendChild(stavka(post.bezImena ? '☐' : '☑', T(post.bezImena ? 'imeNe' : 'imeDa'), function (b, d) {
      post.bezImena = !post.bezImena;
      spremi();
      pokaziImena();
      b.textContent = post.bezImena ? '☐' : '☑';
      d.querySelector('span').textContent = T(post.bezImena ? 'imeNe' : 'imeDa');
    }));
    s.appendChild(stavkaJezik('postavke'));
    s.appendChild(el('p', '', T('upute')));
    s.appendChild(legenda('okomito'));
    s.appendChild(el('p', 'potpis', POTPIS));
    s.appendChild(el('p', 'potpis', T('opis')));
  },
  kamere: function (s) {
    s.appendChild(el('h1', '', post.nvr.length > 1 ? nazivNvr(nvr(popisNvr)) : T('naslovRed')));
    s.appendChild(el('p', '', T('pomoc')));
    odNvr(popisNvr).forEach(function (k) {
      var d = stavka(post.ugasene[k] ? '☐' : '☑', '', function (b) {
        if (post.ugasene[k]) delete post.ugasene[k]; else post.ugasene[k] = 1;
        b.textContent = post.ugasene[k] ? '☐' : '☑';
        spremi();
      });
      var dd = dijelovi(k);
      d.querySelector('span').textContent = T('kanal') + ' ' + dd.kanal;
      d.kamera = k;
      var u = unos(post.imena[k], T('upisiIme'));
      u.oninput = function () {
        if (u.value.trim()) post.imena[k] = u.value.trim(); else delete post.imena[k];
        spremi();
      };
      d.appendChild(u);
      [['▲', -1], ['▼', 1]].forEach(function (x) {
        var strelica = el('em', '', x[0]);   // for the Magic Remote pointer
        strelica.onclick = function () { premjesti(k, x[1]); };
        d.appendChild(strelica);
      });
      s.appendChild(d);
    });
  },
  ime: function (s) {
    s.appendChild(el('h1', '', T('preimenuj')));
    s.appendChild(el('p', '', T('preimenujPomoc')));
    gledam.forEach(function (k, i) {
      var u = unos(post.imena[k], T('upisiIme'));
      u.oninput = function () {
        if (u.value.trim()) post.imena[k] = u.value.trim(); else delete post.imena[k];
        spremi();
        // change the label without restarting the picture
        if (plocice[i]) plocice[i].dom.querySelector('.ime span').textContent = ime(k);
      };
      var dd = dijelovi(k);
      s.appendChild(polje(T('kanal') + ' ' + dd.kanal, u));
    });
  },
  nvr: function (s) {
    var n = uredujem ? nvr(uredujem) : null, prva = !post.nvr.length;
    s.appendChild(el('h1', '', prva ? T('dobrodosli') : n ? nazivNvr(n) : T('nova')));
    if (prva) s.appendChild(el('p', '', T('prijavaOpis')));
    if (n) s.appendChild(el('p', '', T('prazno')));
    var naziv = unos(n && n.naziv, T('primjer'));
    var uid = unos('', n && n.uid ? T('uidSpremljen') + n.uid : T('uidNvr'));
    var korisnik = unos(n ? n.korisnik : 'admin');
    var lozinka = unos('', n ? T('ista') : '', 'password');
    var kanala = unos(String(n ? n.kanala : 16), '', 'number');
    s.appendChild(polje(T('naziv'), naziv));
    s.appendChild(polje('UID', uid));
    s.appendChild(polje(T('korisnik'), korisnik));
    s.appendChild(polje(T('lozinka'), lozinka));
    s.appendChild(polje(T('brojKanala'), kanala));
    var poruka = el('p', 'poruka');
    s.appendChild(stavka('✔', prva ? T('prijavi') : T('spremi'), function () {
      spremiNvr(n, naziv.value.trim(), uid.value.trim(), korisnik.value.trim(), lozinka.value, Number(kanala.value), poruka);
    }));
    if (prva) {
      s.appendChild(stavkaJezik('nvr'));
      s.appendChild(el('p', 'potpis', POTPIS));
    }
    if (n) {
      var siguran = false;
      s.appendChild(stavka('✖', T('obrisi'), function (b, d) {
        if (!siguran) { siguran = true; d.querySelector('span').textContent = T('siguran'); return; }
        poruka.textContent = T('brisem');
        naTv('nvr-del ' + n.id, function (greska) {
          if (greska) { poruka.textContent = greska; return; }
          post.nvr = post.nvr.filter(function (x) { return x.id !== n.id; });
          ['imena', 'ugasene'].forEach(function (g) {
            Object.keys(post[g]).forEach(function (k) { if (dijelovi(k).nvr === n.id) delete post[g][k]; });
          });
          spremi();
          if (!post.nvr.length) prijava();
          else if (zaslon === 'nvr') otvori('postavke', 0);
        });
      }));
    }
    s.appendChild(poruka);
  }
};

function premjesti(k, korak) {
  var a = sve(), i = a.indexOf(k), j = i + korak;
  // a camera moves only within its own location
  if (j < 0 || j >= a.length || dijelovi(a[j]).nvr !== dijelovi(k).nvr) return;
  a.splice(i, 1);
  a.splice(j, 0, k);
  post.red = a;
  spremi();
  j = odNvr(dijelovi(k).nvr).indexOf(k);   // row in the list on screen
  var nosio = nosim, sloj = document.getElementById('sloj'), pomak = sloj.scrollTop;
  otvori('kamere', j);
  sloj.scrollTop = pomak;
  stavke()[j].scrollIntoView({ block: 'nearest' });
  nosim = nosio;
  if (nosim) stavke()[j].classList.add('nosim');
}

// quoted value for the Neolink config file
function toml(v) {
  return '"' + v.replace(/[\x00-\x1f]/g, '').replace(/\\/g, '\\\\').replace(/"/g, '\\"') + '"';
}
function spremiNvr(n, naziv, uid, korisnik, lozinka, kanala, poruka) {
  if (!(kanala >= 1 && kanala <= MAX_KANALA)) { poruka.textContent = T('granice') + MAX_KANALA + '.'; return; }
  if (!korisnik) { poruka.textContent = T('trebaKorisnik'); return; }
  if (!n && (!uid || !lozinka)) { poruka.textContent = T('trebaSve'); return; }
  var id = n ? n.id : 1;
  while (!n && nvr(id)) id++;
  var redci = 'username = ' + toml(korisnik) + '\n';
  if (lozinka) redci += 'password = ' + toml(lozinka) + '\n';
  if (uid) redci += 'uid = ' + toml(uid.toUpperCase()) + '\n';
  var zapis = {
    id: id, kanala: kanala, naziv: naziv, korisnik: korisnik,
    uid: uid ? uid.toUpperCase().slice(-4) : n.uid
  };
  var gotovo = function () {
    var prva = !post.nvr.length;
    post.nvr = post.nvr.filter(function (x) { return x.id !== id; }).concat(zapis)
      .sort(function (a, b) { return a.id - b.id; });
    spremi();
    if (prva) { otvori(''); uputa(); jedna(koristene()[0]); }
    else if (zaslon === 'nvr') otvori('postavke', 0);
  };
  // only the name changed: nothing to update on the TV
  if (n && !uid && !lozinka && kanala === n.kanala && korisnik === n.korisnik) return gotovo();
  poruka.textContent = T('spremam');
  var b64 = btoa(unescape(encodeURIComponent(redci)));
  naTv('nvr-save ' + id + ' ' + kanala + ' ' + b64, function (greska) {
    if (greska) poruka.textContent = T('nijeSpremljeno') + greska;
    else gotovo();
  });
}

// leave Settings and show the cameras again (a split view stays a split view)
function natragNaSliku() {
  otvori('');
  var k = koristene();
  var isti = gledam.filter(function (x) { return k.indexOf(x) >= 0; });
  if (isti.length > 1) prikazi(isti);
  else jedna(isti[0] || (k.indexOf(post.zadnja) >= 0 ? post.zadnja : k[0]));
}
function pokaziOdabrane() {
  if (!odabir.length) return;
  post.split = koristene().filter(function (k) { return odabir.indexOf(k) >= 0; });
  spremi();
  otvori('');
  prikazi(post.split);
}
// camera chooser for split view; shows what is on screen now, otherwise the last choice
function otvoriSplit() {
  splitIzIzbornika = false;
  odabir = (gledam.length > 1 ? gledam : post.split).filter(function (k) { return koristene().indexOf(k) >= 0; });
  otvori('split', 0);
}
// red button on a single camera: split screen at once, with that camera first,
// joined by the last chosen ones (or, if there are none, the next cameras in the list)
function brziSplit() {
  var k = koristene(), prva = gledam[0], i = k.indexOf(prva);
  var ostale = post.split.filter(function (x) { return x !== prva && k.indexOf(x) >= 0; });
  if (!ostale.length) ostale = k.slice(i + 1).concat(k.slice(0, i));
  if (ostale.length) prikazi([prva].concat(ostale).slice(0, MAX));
}
function boja(k) {
  if (!post.nvr.length) return;
  if (k === PLAVA) {
    if (snimam || zaslon === 'snimke') izadiSnimke(true);
    else if (!zaslon) otvoriSnimke();
    return;
  }
  if (snimam || zaslon === 'snimke') return;
  if (k === CRVENA) {
    if (zaslon === 'split') pokaziOdabrane();
    else if (!zaslon && gledam.length === 1) brziSplit();
    else otvoriSplit();
  } else if (k === ZELENA) {
    if (zaslon === 'postavke') natragNaSliku();
    else otvori('postavke', 0);
  } else if (k === ZUTA && gledam.length) {
    otvori('ime', 0);
    if (gledam.length === 1) document.querySelector('#sloj input').focus();
  }
}

// Back never closes the app at once: ask first ("No" is preselected).
// The question lies over the current screen, so typed values stay as they are.
var izlazOtvoren = false, izlazDa = false;
function pitajZaIzlaz() {
  izlazOtvoren = true;
  izlazDa = false;
  document.getElementById('izlazPitanje').textContent = T('izlazPitanje');
  document.getElementById('izlazNe').textContent = T('izlazNe');
  document.getElementById('izlazDa').textContent = T('izlazDa');
  oznaciIzlaz();
  document.getElementById('izlaz').style.display = 'flex';
}
function oznaciIzlaz() {
  document.getElementById('izlazNe').className = izlazDa ? '' : 'f';
  document.getElementById('izlazDa').className = izlazDa ? 'f' : '';
}
function odgovorIzlaz(da) {
  izlazOtvoren = false;
  document.getElementById('izlaz').style.display = 'none';
  if (da) { naTv('mjstop'); setTimeout(function () { window.close(); }, 400); }
}
document.getElementById('izlazNe').onclick = function () { odgovorIzlaz(false); };
document.getElementById('izlazDa').onclick = function () { odgovorIzlaz(true); };

function natrag() {
  if (zaslon === 'snimke') { izadiSnimke(true); return; }
  if (zaslon === 'nvr' && !post.nvr.length) pitajZaIzlaz();
  else if (zaslon === 'kamere' || zaslon === 'nvr') otvori('postavke', 0);
  else if (zaslon === 'ime') otvori('');
  else if (zaslon === 'split') { if (splitIzIzbornika) otvori('izbornik', 0); else otvori(''); }
  else if (zaslon === 'postavke') natragNaSliku();
  else if (zaslon === 'izbornik') otvori('');
  else if (gledam.length > 1) jedna(koristene().indexOf(post.zadnja) >= 0 ? post.zadnja : koristene()[0]);
  else pitajZaIzlaz();
}

/* ---------- recordings (experimental) ---------- */
var snUcPocetak = 0, snUcTimer = null;
var snKamera = '', snDan = '', snPopis = null, snGreska = '', snDat = null, snOd = 0, snT0 = 0, snimam = false, snSat = null, snSatTimer = null, snBar = null, snPun = null, snLab = null, snGumbi = null, snPoz = 0, snPrvi = false, snPauza = false, snPauzaOd = 0;
function mmss(t) { t = Math.round(t); return p2(Math.floor(t / 60)) + ':' + p2(t % 60); }
function p2(n) { return (n < 10 ? '0' : '') + n; }
function hms(s) { s = Math.max(0, Math.floor(s)); return p2(Math.floor(s / 3600)) + ':' + p2(Math.floor(s / 60) % 60) + ':' + p2(s % 60); }
function datum(d) { return d.getFullYear() + '-' + p2(d.getMonth() + 1) + '-' + p2(d.getDate()); }
function razberi(izlaz) {
  var a = [];
  String(izlaz).split('\n').forEach(function (r) {
    var m = /^(\d\d):(\d\d):(\d\d) (\d\d):(\d\d):(\d\d)\s*$/.exec(r);
    if (m) a.push({ od: m[1] * 3600 + m[2] * 60 + Number(m[3]), do: m[4] * 3600 + m[5] * 60 + Number(m[6]) });
  });
  return a;
}
function otvoriSnimke() {
  if (!post.nvr.length || snimam) return;
  snKamera = gledam[0] || koristene()[0];
  snDan = datum(new Date());
  clearTimeout(cekanje);
  plocice.forEach(function (t) { t.ugasi(); });
  ucitajSnimke(0);
}
function ucitajSnimke(fokusiraj) {
  var dan = snDan, kam = snKamera;
  snPopis = null;
  snGreska = '';
  snUcPocetak = Date.now();
  clearInterval(snUcTimer);
  snUcTimer = setInterval(function () {
    var p = document.querySelector('.snUc');
    if (snPopis !== null || zaslon !== 'snimke' || !p) { clearInterval(snUcTimer); return; }
    p.textContent = T('snUcitavam') + ' ' + Math.round((Date.now() - snUcPocetak) / 1000) + ' s';
  }, 500);
  otvori('snimke', fokusiraj);
  naTv('pblist ' + kam + ' ' + dan, function (greska, izlaz) {
    if (zaslon !== 'snimke' || dan !== snDan || kam !== snKamera) return;
    snPopis = razberi(izlaz);
    snGreska = greska || '';
    otvori('snimke', 1);
  });
}
function pomakniDan(k) {
  var p = snDan.split('-'), d = new Date(Number(p[0]), Number(p[1]) - 1, Number(p[2]) + k), danas = new Date();
  if (d.getTime() > danas.getTime()) return;
  snDan = datum(d);
  ucitajSnimke(0);
}
function snGumb(tekst, klik) {
  var g = el('div', 'pbtn', tekst);
  g.onclick = klik;
  return g;
}
function snOsvjezi() {
  var sl = plocice[0];
  if (!snimam || !sl) return;
  var sad = Date.now();
  if (!snPrvi && sl.url) { snPrvi = true; snT0 = sad; }
  if (snPrvi && !snPauza) snPoz = Math.min(snDat.do, snOd + (sad - snT0) / 1000);
  var uk = Math.max(1, snDat.do - snDat.od), rel = Math.max(0, snPoz - snDat.od);
  if (!snPrvi) {
    var sek = Math.round((sad - snPocetak) / 1000);
    if (sl.stanje.textContent.indexOf(T('snSpajanje')) === 0) sl.stanje.textContent = T('snSpajanje') + ' ' + sek + ' s';
    snSat.textContent = '▶ ' + snDan + '  ' + hms(snPoz);
  } else {
    snSat.textContent = (snPauza ? '❚❚ ' : '▶ ') + snDan + '  ' + hms(snPoz);
  }
  snLab.textContent = mmss(rel) + ' / ' + mmss(uk);
  snPun.style.width = Math.min(100, rel * 100 / uk) + '%';
  snGumbi.children[1].className = 'pbtn ikona ' + (snPauza ? 'ikPlay' : 'ikPauza');
}
var snPocetak = 0;
function pokreniSnimku(f, od) {
  clearTimeout(cekanje);
  plocice.forEach(function (t) { t.ugasi(); });
  clearInterval(snSatTimer);
  snDat = f; snOd = od; snPoz = od; snT0 = Date.now(); snPocetak = snT0; snPrvi = false; snPauza = false; snimam = true;
  otvori('');
  var grid = document.getElementById('grid');
  grid.textContent = '';
  grid.className = '';
  pokaziImena();
  var sl = new Slicice(snKamera, 4);   // port 9105
  sl.snimka = true;
  sl.stanje.textContent = T('snSpajanje');
  grid.appendChild(sl.dom);
  snSat = el('div', 'ime sat');
  sl.dom.appendChild(snSat);
  var kon = el('div', 'pbkon');
  snGumbi = el('div', 'pbtns');
  snGumbi.appendChild(snGumb('◀◀ ' + T('snNaz'), function () { pomakniSnimku(-300); }));
  snGumbi.appendChild(snGumb('', prebaciPauzu));
  snGumbi.appendChild(snGumb(T('snNap') + ' ▶▶', function () { pomakniSnimku(300); }));
  var live = snGumb(' ' + T('snLive'), function () { izadiSnimke(true); });
  live.className = 'pbtn pblive';
  live.insertBefore(el('i', 'plava'), live.firstChild);
  snGumbi.appendChild(live);
  kon.appendChild(snGumbi);
  var red = el('div', 'pbred');
  snLab = el('div', 'pblab');
  snBar = el('div', 'pbar');
  snPun = el('div', 'pbpun');
  snBar.appendChild(snPun);
  red.appendChild(snLab);
  red.appendChild(snBar);
  kon.appendChild(red);
  sl.dom.appendChild(kon);
  plocice = [sl];
  gledam = [snKamera];
  document.getElementById('uputa').textContent = T('snPlay');
  uputa();
  var kraj = snDan + '_' + hms(f.do);
  naTv('pbplay ' + snKamera + ' ' + snDan + '_' + hms(od) + ' ' + kraj);
  snOsvjezi();
  snSatTimer = setInterval(snOsvjezi, 500);
  setTimeout(function () { if (plocice[0] === sl) sl.spoji(); }, 1500);
}
// pause: the app stops reading, the TV side waits behind it; after a long pause it starts again from the same place
function prebaciPauzu() {
  var sl = plocice[0];
  if (!snimam || !sl || !snPrvi) return;
  if (!snPauza) {
    snPauza = true; snPauzaOd = Date.now(); sl.pauza = true;
  } else if (Date.now() - snPauzaOd > 45000 || sl.stanje.textContent) {
    pokreniSnimku(snDat, Math.min(snPoz, snDat.do - 15));
    return;
  } else {
    snPauza = false; sl.pauza = false; snOd = snPoz; snT0 = Date.now();
  }
  snOsvjezi();
}
function pomakniSnimku(s) {
  var poz = snPoz + s;
  poz = Math.min(Math.max(poz, snDat.od), snDat.do - 15);
  pokreniSnimku(snDat, poz);
}
// leave the recording (back to the list) or the whole Recordings feature (back to live)
function izadiSnimke(naSliku) {
  clearInterval(snSatTimer);
  plocice.forEach(function (t) { t.ugasi(); });
  naTv('pbstop');
  if (snimam) {
    snimam = false;
    document.getElementById('grid').textContent = '';
    uputaTekst();
    if (!naSliku) { otvori('snimke', 1); return; }
  }
  otvori('');
  if (naSliku) { zadnjiStart = 0; pokreniServise(); jedna(snKamera); }
}

function otvoriIzbornik() {
  var i = koristene().indexOf(gledam[0]);
  otvori('izbornik', i < 0 ? 0 : i + 1);
}

var uputaTimer = null;
function uputa() {
  var u = document.getElementById('uputa');
  u.style.opacity = 1;
  clearTimeout(uputaTimer);
  uputaTimer = setTimeout(function () { u.style.opacity = 0; }, 6000);
}

function makniUvod() {
  uvodVidljiv = false;
  document.getElementById('uvod').className = 'nestani';
}

document.addEventListener('keydown', function (e) {
  // the first key press only closes the start screen
  if (uvodVidljiv) { e.preventDefault(); makniUvod(); return; }
  var k = e.keyCode, u = document.activeElement;
  if (izlazOtvoren) {
    e.preventDefault();
    if (k >= 37 && k <= 40) { izlazDa = k === 39 || k === 40; oznaciIzlaz(); }
    else if (k === 13) odgovorIzlaz(izlazDa);
    else if (k === 461 || k === 27) odgovorIzlaz(false);
    return;
  }
  if (!spremno) {
    // nothing else works until the TV is prepared
    e.preventDefault();
    if (pripGreska && k === 13) { pripGreska = false; ponovnaPriprema(); }
    else if (k === 461 || k === 27) pitajZaIzlaz();
    return;
  }
  if (!snimam) uputa();
  if (snimam) {
    e.preventDefault();
    if (k === 461 || k === 27) izadiSnimke(false);
    else if (k === PLAVA) izadiSnimke(true);
    else if (k === 13 || k === 415 || k === 19) prebaciPauzu();
    else if (k === 37 || k === 412) pomakniSnimku(-300);
    else if (k === 39 || k === 417) pomakniSnimku(300);
    return;
  }
  if (zaslon === 'snimke' && (k === 37 || k === 39)) { e.preventDefault(); pomakniDan(k === 37 ? -1 : 1); return; }
  if (u && u.tagName === 'INPUT') {
    // while typing, keys go to the field; OK/Back/up/down finish editing
    if (k === 13 || k === 461 || k === 27 || k === 38 || k === 40) {
      e.preventDefault();
      u.blur();
      if (k === 38) oznaci(fokus - 1);
      if (k === 40) oznaci(fokus + 1);
      // renaming one camera from the picture: OK or Back also closes the panel
      if (zaslon === 'ime' && gledam.length === 1 && (k === 13 || k === 461 || k === 27)) otvori('');
    }
    return;
  }
  if (nosim) {
    if (k === 38) premjesti(nosim, -1);
    else if (k === 40) premjesti(nosim, 1);
    else if (k === 13 || k === 37 || k === 461 || k === 27) { nosim = null; stavke()[fokus].classList.remove('nosim'); }
  } else if (k === CRVENA || k === ZELENA || k === ZUTA || k === PLAVA) boja(k);
  else if (k === 461 || k === 27) natrag();
  else if (zaslon) {
    var red = stavke()[fokus], u2 = red && red.querySelector('input');
    if (k === 38) oznaci(fokus - 1);
    else if (k === 40) oznaci(fokus + 1);
    else if (k === 13) red.akcija();
    else if (k === 39 && u2) u2.focus();
    else if (k === 37 && zaslon === 'kamere') { nosim = red.kamera; red.classList.add('nosim'); }
    else return;
  } else if (k === 13) otvoriIzbornik();
  else if (k === 37 && gledam.length === 1) listaj(-1);
  else if (k === 39 && gledam.length === 1) listaj(1);
  else return;
  e.preventDefault();
});
document.getElementById('grid').onclick = function () { if (!zaslon) otvoriIzbornik(); };

// drop all camera connections while the app is not visible
document.addEventListener('visibilitychange', function () {
  if (document.hidden) {
    if (snimam || zaslon === 'snimke') izadiSnimke(false), otvori('');
    clearTimeout(cekanje);
    plocice.forEach(function (t) { t.ugasi(); });
    if (spremno) naTv('mjstop');
  } else if (spremno) {
    pokreniServise();
    if (gledam.length) prikazi(gledam);
  }
});

tekstovi();
pokaziImena();
pripremi(function () {
  pokreniServise();
  ucitajNvr(function () {
    var k = koristene();
    jedna(k.indexOf(post.zadnja) >= 0 ? post.zadnja : k[0]);
    uputa();
  });
});
setTimeout(makniUvod, 2800);
