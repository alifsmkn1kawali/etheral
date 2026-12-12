/**
 * EXPIRY — masa aktif website Ethereal SMP dari Google Sheet milik owner.
 *
 * Sheet: https://docs.google.com/spreadsheets/d/1kCJIsJAzsmeLJnghkTjh3-7eLc_mp4JyQUTMgzg7DnU/edit
 * Header baris 1: project | expiredAt | note
 * Baris untuk situs ini: project = ethereal-smp (atau "Ethereal SMP")
 *
 * Aturan:
 *   - expiredAt = tanggal terakhir website masih aktif. Website mati mulai H+1.
 *   - expiredAt kosong / baris tidak ada / sheet tidak bisa dihubungi = aktif.
 *   - perubahan tanggal di sheet langsung terasa tanpa deploy ulang.
 *   - kalau habis, pengunjung dialihkan ke /expired.html.
 *   - halaman expired mengecek ulang sendiri; kalau sudah diperpanjang,
 *     pengunjung otomatis dikembalikan ke beranda.
 *
 * Debug di console browser: ETHEREAL_EXPIRY
 */
(function () {
  'use strict';

  var CFG = window.ETHEREAL_EXPIRY_CONFIG || {};
  var SHEET_ID = CFG.sheetId || '1kCJIsJAzsmeLJnghkTjh3-7eLc_mp4JyQUTMgzg7DnU';
  var SHEET_NAME = CFG.sheetName || '';
  var PROJECT = String(CFG.project || 'ethereal-smp');
  var PROJECT_ALIASES = (CFG.aliases || ['ethereal-smp', 'ethereal', 'etherealsmp', 'minecraft-web2', 'minecraft web2'])
    .map(norm);
  var EXPIRED_PAGE = CFG.expiredPage || 'expired.html';
  var CACHE_KEY = CFG.cacheKey || 'ethereal_dev_status';
  var CACHE_VERSION = 1;
  var TIMEOUT_MS = 8000;

  var status = (window.ETHEREAL_EXPIRY = {
    enabled: true,
    status: 'idle', // idle | loading | ok | cache | error | off
    project: PROJECT,
    expiredAt: null,
    expired: false,
    error: null,
    lastFetch: null,
    url: null
  });

  function log() {
    if (window.console && console.log) console.log.apply(console, ['[expiry]'].concat([].slice.call(arguments)));
  }
  function warn() {
    if (window.console && console.warn) console.warn.apply(console, ['[expiry]'].concat([].slice.call(arguments)));
  }
  function text(value) {
    if (value === null || value === undefined) return '';
    return String(value).trim();
  }
  function norm(value) {
    return text(value).toLowerCase().replace(/[^a-z0-9]+/g, '');
  }
  function today() {
    var d = new Date();
    return new Date(d.getFullYear(), d.getMonth(), d.getDate());
  }
  function basePath() {
    return location.pathname.replace(/[^/]*$/, '');
  }
  function isExpiredPage() {
    return /(?:^|\/)expired(?:\.html)?$/i.test(location.pathname);
  }
  function formatDate(ms) {
    try {
      return new Date(Number(ms)).toLocaleDateString('id-ID', {
        day: 'numeric', month: 'long', year: 'numeric'
      });
    } catch (e) {
      return '';
    }
  }

  function buildUrl() {
    return 'https://docs.google.com/spreadsheets/d/' + encodeURIComponent(SHEET_ID) +
      '/gviz/tq?tqx=out:json&headers=1' +
      (SHEET_NAME ? '&sheet=' + encodeURIComponent(SHEET_NAME) : '');
  }

  /* "Date(2026,11,31)" (bulan 0-11), "2026-12-31", atau teks tanggal lain. */
  function parseDay(value) {
    var raw = text(value);
    if (!raw) return null;

    var m = raw.match(/^Date\((\d{4}),(\d{1,2}),(\d{1,2})\)$/);
    if (m) return new Date(Number(m[1]), Number(m[2]), Number(m[3]));

    m = raw.match(/^(\d{4})-(\d{1,2})-(\d{1,2})/);
    if (m) return new Date(Number(m[1]), Number(m[2]) - 1, Number(m[3]));

    var time = Date.parse(raw);
    if (!isFinite(time)) {
      warn('tanggal "expiredAt" tidak dikenali, diabaikan:', raw);
      return null;
    }
    var d = new Date(time);
    return new Date(d.getFullYear(), d.getMonth(), d.getDate());
  }

  function readCache() {
    try {
      var raw = localStorage.getItem(CACHE_KEY);
      if (!raw) return null;
      var data = JSON.parse(raw);
      if (!data || data.sheetId !== SHEET_ID) return null;
      if (Number(data.v || 0) !== CACHE_VERSION) return null;
      if (String(data.project || '') !== norm(PROJECT)) return null;
      return data;
    } catch (e) {
      warn('cache masa aktif rusak, diabaikan:', e.message);
      return null;
    }
  }

  function writeCache(expiredAtMs, expired) {
    try {
      localStorage.setItem(CACHE_KEY, JSON.stringify({
        v: CACHE_VERSION,
        sheetId: SHEET_ID,
        project: norm(PROJECT),
        expiredAt: expiredAtMs,
        expired: expired,
        checkedAt: Date.now()
      }));
    } catch (e) {
      warn('gagal menyimpan cache masa aktif:', e.message);
    }
  }

  function showDate(ms) {
    var el = document.getElementById('expired-date');
    if (!el) return;
    if (ms === null || ms === undefined) {
      el.hidden = true;
      return;
    }
    el.hidden = false;
    el.innerHTML = 'Masa aktif terakhir: <b>' + formatDate(ms) + '</b>';
  }

  function redirectToExpired() {
    warn('masa aktif habis, mengalihkan ke ' + EXPIRED_PAGE);
    status.expired = true;
    var target = basePath() + EXPIRED_PAGE;
    if (location.pathname === target) return;
    location.replace(target);
  }

  function redirectHome() {
    log('masa aktif sudah diperpanjang, kembali ke beranda');
    location.replace(basePath() + '?refresh=1');
  }

  function isActive(ms) {
    return ms === null || ms === undefined || today().getTime() <= Number(ms);
  }

  /* Terapkan hasil. Di halaman expired jangan redirect ke diri sendiri. */
  function evaluate(ms, source) {
    status.expiredAt = ms;
    status.expiredMs = null;
    var expired = !isActive(ms);
    status.expired = expired;
    status.status = 'ok';
    status.error = null;
    log('masa aktif:', expired ? 'HABIS' : 'aktif',
      '| batas:', ms ? formatDate(ms) : 'tanpa batas', '| sumber:', source);

    var event;
    try {
      event = new CustomEvent('ethereal:expiry', { detail: status });
      document.dispatchEvent(event);
    } catch (e) { /* browser lama */ }

    if (isExpiredPage()) {
      showDate(ms);
      if (!expired) redirectHome();
      return expired;
    }

    if (expired) {
      redirectToExpired();
      return true;
    }
    return false;
  }

  function findExpiry(table) {
    var index = {};
    (table.cols || []).forEach(function (col, i) {
      var label = norm(col.label);
      if (label) index[label] = i;
    });

    var dateKey = index.expiredat !== undefined ? 'expiredat' :
      index.expiry !== undefined ? 'expiry' :
      index.expired !== undefined ? 'expired' :
      index.activeuntil !== undefined ? 'activeuntil' :
      index.enddate !== undefined ? 'enddate' : null;

    if (dateKey === null) {
      warn('sheet tidak punya kolom "expiredAt"; masa aktif dianggap aktif');
      return null;
    }

    function cell(row, key) {
      if (index[key] === undefined || !row.c) return null;
      var c = row.c[index[key]];
      return !c || c.v === null || c.v === undefined ? null : c;
    }

    var rows = table.rows || [];
    var row = rows[0] || null;

    /* Kalau ada kolom project, cari baris yang cocok. */
    if (index.project !== undefined) {
      row = null;
      for (var i = 0; i < rows.length; i++) {
        var value = cell(rows[i], 'project');
        if (value && PROJECT_ALIASES.indexOf(norm(value.v)) !== -1) {
          row = rows[i];
          break;
        }
      }
      if (!row) {
        warn('tidak ada baris project "' + PROJECT + '" di sheet; masa aktif dianggap aktif');
        return null;
      }
    }

    if (!row) return null;
    var dateCell = cell(row, dateKey);
    if (!dateCell) return null;
    /* pakai nilai mentah Date(y,m,d) kalau ada supaya tidak salah format lokal */
    return parseDay(dateCell.v) || parseDay(dateCell.f);
  }

  function fetchExpiry() {
    status.status = 'loading';
    status.url = buildUrl() + '&_=' + Date.now();
    log('mengambil masa aktif:', status.url);

    var controller = 'AbortController' in window ? new AbortController() : null;
    var timer = controller && setTimeout(function () { controller.abort(); }, TIMEOUT_MS);
    var opts = { cache: 'no-store' };
    if (controller) opts.signal = controller.signal;

    return fetch(status.url, opts)
      .then(function (res) {
        if (!res.ok) throw new Error('HTTP ' + res.status);
        return res.text();
      })
      .then(function (body) {
        var start = body.indexOf('{');
        var end = body.lastIndexOf('}');
        if (start < 0 || end <= start) throw new Error('respons Google tidak berisi JSON');
        var payload = JSON.parse(body.slice(start, end + 1));
        if (payload.status !== 'ok') throw new Error('status respons: ' + payload.status);
        return findExpiry(payload.table);
      })
      .then(function (day) {
        clearTimeout(timer);
        var ms = day ? day.getTime() : null;
        status.lastFetch = Date.now();
        writeCache(ms, ms !== null && today().getTime() > ms);
        return ms;
      })
      .catch(function (err) {
        clearTimeout(timer);
        status.status = 'error';
        status.error = err && err.message;
        throw err;
      });
  }

  var cache = readCache();

  if (!SHEET_ID) {
    status.enabled = false;
    status.status = 'off';
    log('cek masa aktif mati (sheetId kosong)');
    return;
  }

  /* Halaman expired: selalu cek ulang supaya perpanjangan langsung terasa. */
  if (isExpiredPage()) {
    if (cache) showDate(cache.expiredAt);
    fetchExpiry().then(function (ms) {
      evaluate(ms, 'sheet');
    }).catch(function () {
      warn('gagal cek perpanjangan:', status.error);
      showDate(cache ? cache.expiredAt : null);
      var note = document.getElementById('expired-check');
      if (note) note.textContent = 'Status belum bisa diperiksa ulang. Coba muat ulang halaman ini.';
    });
    return;
  }

  /* Halaman normal: pakai cache untuk kecepatan, lalu selalu cek sheet. */
  if (cache) {
    status.status = 'cache';
    status.lastFetch = cache.checkedAt || null;
    if (cache.expired) {
      /* Jangan langsung tendang: tanya sheet dulu, siapa tahu sudah diperpanjang. */
      fetchExpiry().then(function (ms) {
        evaluate(ms, 'sheet');
      }).catch(function () {
        warn('gagal verifikasi masa aktif, memakai cache:', status.error);
        evaluate(cache.expiredAt, 'cache');
      });
      return;
    }
    evaluate(cache.expiredAt, 'cache');
    fetchExpiry().then(function (ms) {
      evaluate(ms, 'sheet (segarkan)');
    }).catch(function () {
      warn('gagal menyegarkan masa aktif, cache tetap dipakai:', status.error);
    });
    return;
  }

  fetchExpiry().then(function (ms) {
    evaluate(ms, 'sheet');
  }).catch(function () {
    warn('gagal cek masa aktif:', status.error);
    log('tanpa data masa aktif, situs tetap aktif');
    status.status = 'error';
  });
})();
