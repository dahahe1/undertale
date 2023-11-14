/*
 * jsDelivr bridge.
 *
 * jsDelivr serves a GitHub repo only while one commit holds at most 50 MB, and
 * only files under 20 MB. jsd_mirror.py therefore spreads a game over several
 * orphan commits ("shards") and splits big files into numbered pieces. This
 * script runs first on every page of the game and maps each request for a
 * file of the original folder layout to the shard that really holds it:
 * fetch, XMLHttpRequest, media/script/image src, workers and page navigation.
 *
 * The page is loaded with <base href> pointing at the home shard, so every
 * relative URL of the game resolves to <prefix>@<home>/<path>. A path that
 * the manifest lists elsewhere is sent there; a split file is downloaded
 * piece by piece and handed over as one stream.
 */
(function () {
  'use strict';
  if (window.__jsdBridge) return;

  var M = {"refs":[null,"413c064e21d1470c34d867d16c648fd3f711979d","dbf5e19ae7fe1dd76756322b5e0531b38e9e8fad","41afa58bed3a3e7f96b4e712ecd12e226ab8a375","65776453990cfc33099914baa59a12423b63fb25","c02ff19bd50c49ef41807f683df81337c9261f8c"],"files":{"audio-worklet.js":0,"favicon.png":1,"fnames":1,"game.unx.part1":[[1,"game.unx.part1~00",9995762],[1,"game.unx.part1~01",9995762]],"game.unx.part2":[[1,"game.unx.part2~00",9995762],[1,"game.unx.part2~01",9995762]],"game.unx.part3":[[2,"game.unx.part3~00",9995762],[2,"game.unx.part3~01",9995762]],"game.unx.part4":[[2,"game.unx.part4~00",9995762],[2,"game.unx.part4~01",9995762]],"game.unx.part5":[[3,"game.unx.part5~00",9995762],[3,"game.unx.part5~01",9995762]],"index.html":0,"index.js":0,"lang/lang_en.json":1,"lang/lang_ja.json":1,"mus_alphysfix.ogg":1,"mus_amalgam.ogg":1,"mus_ambientwater.ogg":1,"mus_anothermedium.ogg":2,"mus_bad.ogg":1,"mus_barrier.ogg":1,"mus_battle1.ogg":1,"mus_battle2.ogg":2,"mus_bergentruckung.ogg":1,"mus_bgflamea.ogg":1,"mus_birdnoise.ogg":2,"mus_birdsong.ogg":2,"mus_boss1.ogg":2,"mus_cast_1.ogg":2,"mus_cast_2.ogg":2,"mus_cast_3.ogg":2,"mus_cast_4.ogg":2,"mus_cast_5.ogg":3,"mus_cast_6.ogg":3,"mus_cast_7.ogg":3,"mus_chokedup.ogg":3,"mus_churchbell.ogg":1,"mus_computer.ogg":2,"mus_confession.ogg":3,"mus_coolbeat.ogg":3,"mus_core.ogg":3,"mus_core_ambience.ogg":3,"mus_coretransition.ogg":3,"mus_creepy_ambience.ogg":3,"mus_crickets.ogg":3,"mus_cymbal.ogg":3,"mus_dance_of_dog.ogg":3,"mus_date.ogg":3,"mus_date_fight.ogg":3,"mus_date_tense.ogg":3,"mus_deeploop2.ogg":3,"mus_disturbing.ogg":3,"mus_dogappear.ogg":3,"mus_dogmeander.ogg":3,"mus_dogroom.ogg":3,"mus_dogshrine_1.ogg":3,"mus_dogshrine_2.ogg":3,"mus_dogshrine_xbox.ogg":3,"mus_dogsong.ogg":3,"mus_dontgiveup.ogg":3,"mus_doorclose.ogg":2,"mus_dooropen.ogg":1,"mus_drone.ogg":3,"mus_dummybattle.ogg":3,"mus_dununnn.ogg":3,"mus_elevator.ogg":3,"mus_elevator_last.ogg":3,"mus_endarea_parta.ogg":3,"mus_endarea_partb.ogg":3,"mus_endingexcerpt1.ogg":3,"mus_endingexcerpt2.ogg":3,"mus_express_myself.ogg":3,"mus_f_6s_1.ogg":3,"mus_f_6s_2.ogg":3,"mus_f_6s_3.ogg":3,"mus_f_6s_4.ogg":3,"mus_f_6s_5.ogg":3,"mus_f_6s_6.ogg":3,"mus_f_alarm.ogg":3,"mus_f_destroyed.ogg":3,"mus_f_destroyed2.ogg":3,"mus_f_destroyed3.ogg":3,"mus_f_finale_1.ogg":3,"mus_f_finale_1_l.ogg":3,"mus_f_finale_2.ogg":3,"mus_f_finale_3.ogg":3,"mus_f_intro.ogg":3,"mus_f_newlaugh.ogg":3,"mus_f_newlaugh_low.ogg":3,"mus_f_part1.ogg":3,"mus_f_part2.ogg":3,"mus_f_part3.ogg":3,"mus_f_saved.ogg":3,"mus_f_wind1.ogg":3,"mus_f_wind2.ogg":3,"mus_fallendown2.ogg":3,"mus_fearsting.ogg":3,"mus_flowey.ogg":3,"mus_gameover.ogg":3,"mus_ghostbattle.ogg":3,"mus_harpnoise.ogg":3,"mus_hereweare.ogg":4,"mus_hotel.ogg":4,"mus_hotel_battle.ogg":4,"mus_house1.ogg":4,"mus_house2.ogg":4,"mus_intronoise.ogg":3,"mus_kingdescription.ogg":4,"mus_lab.ogg":4,"mus_leave.ogg":4,"mus_menu0.ogg":4,"mus_menu1.ogg":4,"mus_menu2.ogg":4,"mus_menu3.ogg":4,"mus_menu4.ogg":4,"mus_menu5.ogg":4,"mus_menu6.ogg":4,"mus_mett_applause.ogg":3,"mus_mett_cheer.ogg":4,"mus_mettafly.ogg":4,"mus_mettaton_ex.ogg":4,"mus_mettaton_neo.ogg":4,"mus_mettaton_pretransform.ogg":4,"mus_mettatonbattle.ogg":4,"mus_mettmusical1.ogg":4,"mus_mettmusical2.ogg":4,"mus_mettmusical3.ogg":4,"mus_mettmusical4.ogg":4,"mus_mettsad.ogg":4,"mus_mode.ogg":4,"mus_mtgameshow.ogg":4,"mus_muscle.ogg":4,"mus_musicbox.ogg":4,"mus_myemeow.ogg":3,"mus_mysteriousroom2.ogg":4,"mus_mystery.ogg":4,"mus_napstachords.ogg":4,"mus_napstahouse.ogg":4,"mus_news.ogg":4,"mus_news_battle.ogg":4,"mus_ohyes.ogg":4,"mus_oogloop.ogg":4,"mus_operatile.ogg":4,"mus_options_fall.ogg":4,"mus_options_summer.ogg":4,"mus_options_winter.ogg":4,"mus_papyrus.ogg":4,"mus_papyrusboss.ogg":4,"mus_piano.ogg":4,"mus_prebattle1.ogg":4,"mus_predummy.ogg":4,"mus_race.ogg":4,"mus_rain.ogg":4,"mus_rain_deep.ogg":4,"mus_repeat_1.ogg":4,"mus_repeat_2.ogg":4,"mus_reunited.ogg":4,"mus_rimshot.ogg":4,"mus_ruins.ogg":4,"mus_ruinspiano.ogg":4,"mus_sansdate.ogg":4,"mus_sfx_a_grab.ogg":4,"mus_sfx_chainsaw.ogg":4,"mus_sfx_hypergoner_charge.ogg":4,"mus_sfx_hypergoner_laugh.ogg":4,"mus_sfx_rainbowbeam_hold.ogg":4,"mus_shop.ogg":4,"mus_sigh_of_dog.ogg":4,"mus_silence.ogg":2,"mus_smallshock.ogg":4,"mus_smile.ogg":4,"mus_snoresymphony.ogg":4,"mus_snowwalk.ogg":4,"mus_snowy.ogg":4,"mus_spider.ogg":4,"mus_spoopy.ogg":4,"mus_spoopy_holiday.ogg":4,"mus_spoopy_wave.ogg":4,"mus_st_happytown.ogg":4,"mus_st_him.ogg":4,"mus_st_meatfactory.ogg":4,"mus_st_troubledingle.ogg":4,"mus_star.ogg":4,"mus_sticksnap.ogg":4,"mus_story.ogg":4,"mus_story_stuck.ogg":3,"mus_temshop.ogg":4,"mus_temvillage.ogg":4,"mus_tension.ogg":4,"mus_tone2.ogg":4,"mus_tone3.ogg":4,"mus_toomuch.ogg":4,"mus_toriel.ogg":4,"mus_town.ogg":4,"mus_tv.ogg":4,"mus_undyneboss.ogg":4,"mus_undynefast.ogg":4,"mus_undynepiano.ogg":4,"mus_undynescary.ogg":4,"mus_undynetheme.ogg":4,"mus_undynetruetheme.ogg":4,"mus_vsasgore.ogg":4,"mus_waterfall.ogg":4,"mus_waterquiet.ogg":4,"mus_wawa.ogg":4,"mus_whoopee.ogg":4,"mus_wind.ogg":4,"mus_woofenstein.ogg":4,"mus_woofenstein_loop.ogg":4,"mus_wrongnumbersong.ogg":4,"mus_wrongworld.ogg":4,"mus_x_undyne.ogg":4,"mus_x_undyne_pre.ogg":4,"mus_xpart.ogg":4,"mus_xpart_2.ogg":4,"mus_xpart_a.ogg":4,"mus_xpart_b.ogg":5,"mus_xpart_back.ogg":5,"mus_yourbestfriend_3.ogg":5,"mus_z_ending.ogg":5,"mus_zz_megalovania.ogg":5,"mus_zzz_c.ogg":5,"mus_zzz_c2.ogg":4,"runner-sw.js":0,"runner.data":5,"runner.js":0,"runner.json":0,"runner.svg":0,"runner.wasm":5,"runnerLocal.svg":0,"savesync.js":0,"snd_ballchime.ogg":5,"snd_curtgunshot.ogg":4,"snd_mushroomdance.ogg":5,"style.css":0,"sw.js":0},"gunzip":[]};

  var script = document.currentScript;
  var where = /^(.*?@)([^\/?#]+)\//.exec(script && script.src || '');
  if (!where) {
    console.error('[jsd] cannot tell which commit this page was loaded from');
    return;
  }
  var PREFIX = where[1];
  var HOME = where[2];
  // The page's own address (set by the host site). Code that resolves paths
  // against location.href or document.URL instead of <base> lands here.
  var ROOT = typeof window.__jsdRoot === 'string' ? window.__jsdRoot : null;
  // The page's folder inside the game, when the host could not put it in the
  // page's address (a site opened from a file cannot change it).
  var SUB = typeof window.__jsdSub === 'string' ? window.__jsdSub : '';
  var refs = M.refs.map(function (r) { return r || HOME; });
  var files = M.files;
  var gunzip = {};
  (M.gunzip || []).forEach(function (p) { gunzip[p] = true; });
  var own = Object.prototype.hasOwnProperty;
  var noop = function () {};

  function encodePath(p) {
    return p.split('/').map(encodeURIComponent).join('/');
  }

  function cdnUrl(shard, path) {
    return PREFIX + refs[shard] + '/' + encodePath(path);
  }

  function absolute(u) {
    try { return new URL(String(u), document.baseURI).href; } catch (e) { return null; }
  }

  // Path inside the game for a URL that points into this repo, else null.
  function gamePath(u) {
    var a = absolute(u);
    var p;
    if (!a) return null;
    if (a.indexOf(PREFIX) === 0) {
      var rest = a.slice(PREFIX.length);
      var slash = rest.indexOf('/');
      if (slash < 0) return null;
      p = rest.slice(slash + 1);
    } else if (ROOT && a.indexOf(ROOT) === 0) {
      p = SUB + a.slice(ROOT.length);
    } else {
      return null;
    }
    p = p.replace(/[?#].*$/, '');
    try { p = decodeURIComponent(p); } catch (e) {}
    if (p === '' || p.charAt(p.length - 1) === '/') p += 'index.html';
    return p;
  }

  function lookup(p) {
    return p !== null && own.call(files, p) ? files[p] : undefined;
  }

  // A single file in one shard that the browser can fetch as it is.
  function directUrl(p, e) {
    return typeof e === 'number' && !gunzip[p] ? cdnUrl(e, p) : null;
  }

  var TYPES = {
    wasm: 'application/wasm', js: 'text/javascript', mjs: 'text/javascript',
    json: 'application/json', html: 'text/html', css: 'text/css', txt: 'text/plain',
    png: 'image/png', jpg: 'image/jpeg', jpeg: 'image/jpeg', webp: 'image/webp', gif: 'image/gif',
    svg: 'image/svg+xml', ico: 'image/x-icon', mp4: 'video/mp4', webm: 'video/webm',
    ogg: 'audio/ogg', mp3: 'audio/mpeg', wav: 'audio/wav', ttf: 'font/ttf', otf: 'font/otf',
    woff: 'font/woff', woff2: 'font/woff2', zip: 'application/zip'
  };

  function typeOf(p) {
    var ext = (/\.([a-z0-9]+)$/i.exec(p) || [])[1];
    return (ext && TYPES[ext.toLowerCase()]) || 'application/octet-stream';
  }

  var nativeFetch = window.fetch.bind(window);

  function wait(ms) { return new Promise(function (r) { setTimeout(r, ms); }); }

  // jsDelivr sometimes fails the first request for a file it has not cached yet.
  function fetchPiece(url, tries) {
    return nativeFetch(url, { credentials: 'omit' }).then(function (r) {
      if (!r.ok && r.status !== 404 && tries > 1) {
        return wait(1500).then(function () { return fetchPiece(url, tries - 1); });
      }
      if (!r.ok) throw new Error('[jsd] ' + url + ': HTTP ' + r.status);
      return r;
    }, function (err) {
      if (tries > 1) return wait(1500).then(function () { return fetchPiece(url, tries - 1); });
      throw err;
    });
  }

  function piecesOf(p, e) {
    return typeof e === 'number' ? [[e, p]] : e;
  }

  // One Response for a file spread over one or more pieces. The next piece
  // starts downloading while the current one is being read.
  function joined(p, e, method, onProgress) {
    var pieces = piecesOf(p, e);
    var total = 0;
    var known = true;
    pieces.forEach(function (x) { if (typeof x[2] === 'number') total += x[2]; else known = false; });
    var headers = { 'Content-Type': typeOf(gunzip[p] ? p.replace(/\.gz$/i, '') : p) };
    if (known && !gunzip[p]) headers['Content-Length'] = String(total);
    if (method === 'HEAD') {
      return Promise.resolve(new Response(null, { status: 200, headers: headers }));
    }
    function open(i) { return fetchPiece(cdnUrl(pieces[i][0], pieces[i][1]), 3); }
    var loaded = 0;
    return open(0).then(function (first) {
      var reader = first.body.getReader();
      var nextIndex = 1;
      var next = pieces.length > 1 ? open(1) : null;
      if (next) next.catch(noop);
      var body = new ReadableStream({
        pull: function (ctl) {
          return reader.read().then(function step(chunk) {
            if (!chunk.done) {
              loaded += chunk.value.byteLength;
              if (onProgress) onProgress(loaded, known ? total : 0);
              ctl.enqueue(chunk.value);
              return;
            }
            if (nextIndex >= pieces.length) { ctl.close(); return; }
            return next.then(function (r) {
              nextIndex++;
              next = nextIndex < pieces.length ? open(nextIndex) : null;
              if (next) next.catch(noop);
              reader = r.body.getReader();
              return reader.read().then(step);
            });
          });
        },
        cancel: function (why) { return reader.cancel(why).catch(noop); }
      });
      var stream = gunzip[p] ? body.pipeThrough(new DecompressionStream('gzip')) : body;
      return new Response(stream, { status: 200, statusText: 'OK', headers: headers });
    });
  }

  var blobCache = {};
  function blobUrl(p, e, onProgress) {
    if (!blobCache[p]) {
      blobCache[p] = joined(p, e, 'GET', onProgress)
        .then(function (r) { return r.blob(); })
        .then(function (b) { return URL.createObjectURL(b); });
      blobCache[p].catch(function () { delete blobCache[p]; });
    }
    return blobCache[p];
  }

  // "bytes=a-b" of a request, or null.
  function rangeOf(input, init) {
    var h = (init && init.headers) || (input && input.headers);
    if (!h) return null;
    var v = typeof h.get === 'function' ? h.get('Range') : (h.Range || h.range);
    var m = /^bytes=(\d+)-(\d*)$/.exec(String(v || '').trim());
    return m ? [Number(m[1]), m[2] ? Number(m[2]) : Infinity] : null;
  }

  // A byte range of a split file: only the pieces it covers, each with a Range
  // request of its own (a whole piece if the server ignores Range).
  function ranged(p, e, first, last) {
    var pieces = piecesOf(p, e);
    var total = 0;
    pieces.forEach(function (x) { total += x[2]; });
    last = Math.min(last, total - 1);
    if (first > last) {
      return Promise.resolve(new Response(null, { status: 416, headers: { 'Content-Range': 'bytes */' + total } }));
    }
    var parts = [];
    var start = 0;
    pieces.forEach(function (x) {
      var end = start + x[2] - 1;
      if (end >= first && start <= last) {
        var a = Math.max(first, start) - start, b = Math.min(last, end) - start;
        var whole = a === 0 && b === x[2] - 1;
        parts.push((whole ? fetchPiece(cdnUrl(x[0], x[1]), 3)
          : nativeFetch(cdnUrl(x[0], x[1]), { credentials: 'omit', headers: { Range: 'bytes=' + a + '-' + b } }))
          .then(function (r) {
            if (r.status !== 206 && r.status !== 200) throw new Error('[jsd] ' + x[1] + ': HTTP ' + r.status);
            return r.arrayBuffer().then(function (buf) {
              return r.status === 206 ? new Uint8Array(buf) : new Uint8Array(buf, a, b - a + 1);
            });
          }));
      }
      start = end + 1;
    });
    return Promise.all(parts).then(function (chunks) {
      var out = new Uint8Array(last - first + 1);
      var at = 0;
      chunks.forEach(function (c) { out.set(c, at); at += c.length; });
      return new Response(out, { status: 206, headers: {
        'Content-Type': typeOf(p), 'Content-Length': String(out.length),
        'Content-Range': 'bytes ' + first + '-' + last + '/' + total } });
    });
  }

  /* ---- fetch ---- */
  window.fetch = function (input, init) {
    var isRequest = typeof Request !== 'undefined' && input instanceof Request;
    var url = isRequest ? input.url : String(input);
    var method = String((init && init.method) || (isRequest && input.method) || 'GET').toUpperCase();
    var p = method === 'GET' || method === 'HEAD' ? gamePath(url) : null;
    var e = lookup(p);
    if (e === undefined) return nativeFetch(input, init);
    var range = method === 'GET' && typeof e !== 'number' && !gunzip[p] ? rangeOf(input, init) : null;
    if (range) return ranged(p, e, range[0], range[1]);
    var direct = directUrl(p, e);
    if (direct) {
      var o = {};
      for (var k in init || {}) o[k] = init[k];
      if (isRequest) {
        if (!o.headers) o.headers = input.headers;
        if (!o.signal) o.signal = input.signal;
        if (!o.cache) o.cache = input.cache;
      }
      o.method = method;
      o.mode = 'cors';
      o.credentials = 'omit';
      return nativeFetch(direct, o);
    }
    return joined(p, e, method);
  };

  /* ---- XMLHttpRequest ---- */
  var XHR = XMLHttpRequest.prototype;
  var xOpen = XHR.open, xSend = XHR.send, xHeader = XHR.setRequestHeader;

  XHR.open = function (method, url) {
    var args = Array.prototype.slice.call(arguments);
    this.__jsd = null;
    var p = /^(GET|HEAD)$/i.test(method) ? gamePath(url) : null;
    var e = lookup(p);
    if (e !== undefined) {
      var direct = directUrl(p, e);
      if (direct) args[1] = direct;
      else this.__jsd = { p: p, e: e, args: args, headers: [] };
    }
    return xOpen.apply(this, args);
  };

  XHR.setRequestHeader = function (name, value) {
    if (this.__jsd) this.__jsd.headers.push([name, value]);
    return xHeader.apply(this, arguments);
  };

  XHR.send = function (body) {
    var job = this.__jsd;
    if (!job) return xSend.apply(this, arguments);
    this.__jsd = null;
    var xhr = this;
    var fire = function (type, loaded, total) {
      try {
        xhr.dispatchEvent(new ProgressEvent(type, { lengthComputable: total > 0, loaded: loaded || 0, total: total || 0 }));
      } catch (e) {}
    };
    fire('loadstart', 0, 0);
    blobUrl(job.p, job.e, function (loaded, total) { fire('progress', loaded, total); }).then(function (u) {
      var args = job.args.slice();
      args[1] = u;
      args[2] = true;
      xOpen.apply(xhr, args);
      job.headers.forEach(function (h) { try { xHeader.call(xhr, h[0], h[1]); } catch (e) {} });
      xSend.call(xhr, body);
    }, function (err) {
      console.error(err);
      fire('error', 0, 0);
      fire('loadend', 0, 0);
    });
  };

  /* ---- src properties set from script ---- */
  function mapUrl(value, apply) {
    var p = gamePath(value);
    var e = lookup(p);
    if (e === undefined) return apply(value);
    var direct = directUrl(p, e);
    if (direct) return apply(direct);
    blobUrl(p, e).then(apply, function (err) { console.error(err); apply(value); });
  }

  function hookSrc(proto) {
    var d = proto && Object.getOwnPropertyDescriptor(proto, 'src');
    if (!d || !d.set) return;
    Object.defineProperty(proto, 'src', {
      configurable: true,
      enumerable: d.enumerable,
      get: d.get,
      set: function (v) {
        var el = this;
        mapUrl(v, function (u) { d.set.call(el, u); });
      }
    });
  }

  [window.HTMLMediaElement, window.HTMLSourceElement, window.HTMLScriptElement, window.HTMLImageElement]
    .forEach(function (C) { if (C) hookSrc(C.prototype); });

  var setAttr = Element.prototype.setAttribute;
  Element.prototype.setAttribute = function (name, value) {
    if (String(name).toLowerCase() === 'src' &&
        (this instanceof HTMLMediaElement || this instanceof HTMLSourceElement ||
         this instanceof HTMLScriptElement || this instanceof HTMLImageElement)) {
      this.src = value;
      return;
    }
    return setAttr.apply(this, arguments);
  };

  /* ---- workers: a worker script on another origin has to start from a blob ---- */
  if (window.Worker) {
    var NativeWorker = window.Worker;
    var Bridged = function (url, options) {
      var p = gamePath(url);
      if (p === null) return new NativeWorker(url, options);
      var e = lookup(p);
      var target = (e !== undefined && directUrl(p, e)) || absolute(url);
      var code = options && options.type === 'module'
        ? 'import ' + JSON.stringify(target) + ';'
        : 'importScripts(' + JSON.stringify(target) + ');';
      return new NativeWorker(URL.createObjectURL(new Blob([code], { type: 'text/javascript' })), options);
    };
    Bridged.prototype = NativeWorker.prototype;
    window.Worker = Bridged;
  }

  /* ---- page navigation ---- */
  // The page itself lives on the host site, not on jsDelivr (which serves HTML
  // as plain text), so a link to another page of the game has to be loaded by
  // the bridge. The site provides __jsdOpen for that; on its own the bridge
  // rewrites the current document.
  var current = window.__jsdPage || absolute('index.html');

  function withBase(html, pageUrl) {
    var tag = '<base href="' + pageUrl.replace(/[^\/]*$/, '').replace(/"/g, '&quot;') + '">';
    return /<head[^>]*>/i.test(html) ? html.replace(/<head[^>]*>/i, function (m) { return m + tag; }) : tag + html;
  }

  // Any URL of a game page -> the same page on the home commit.
  function pageUrl(url) {
    var p = gamePath(url);
    var u = new URL(absolute(url));
    return PREFIX + HOME + '/' + encodePath(p) + u.search + u.hash;
  }

  function openPage(url) {
    url = pageUrl(url);
    var host = null;
    try { host = window.parent !== window && window.parent.__jsdOpen; } catch (e) {}
    if (typeof host === 'function') { host(window, url); return; }
    var u = new URL(url);
    var page = u.href.replace(/[?#].*$/, '');
    window.fetch(page).then(function (r) {
      if (!r.ok) throw new Error('HTTP ' + r.status);
      return r.text();
    }).then(function (html) {
      try {
        history.replaceState(null, '', new URL(u.search + u.hash, location.href).href);
      } catch (e) {}
      window.__jsdPage = url;
      current = url;
      document.open();
      document.write(withBase(html, page));
      document.close();
    }).catch(function (err) { console.error('[jsd] could not open ' + url, err); });
  }

  document.addEventListener('click', function (ev) {
    var a = ev.target && ev.target.closest && ev.target.closest('a[href]');
    if (!a || ev.defaultPrevented || ev.button !== 0 || ev.ctrlKey || ev.metaKey || ev.shiftKey) return;
    if (a.target && a.target !== '_self') return;
    if (a.hasAttribute('download')) return;
    var raw = a.getAttribute('href');
    if (raw.charAt(0) === '#') {
      // With <base> pointing elsewhere, "#x" would leave the page.
      ev.preventDefault();
      location.hash = raw;
      return;
    }
    if (gamePath(a.href) === null) return;
    ev.preventDefault();
    openPage(a.href);
  }, true);

  if (window.navigation && window.navigation.addEventListener) {
    window.navigation.addEventListener('navigate', function (ev) {
      if (!ev.cancelable || ev.defaultPrevented || ev.hashChange || ev.downloadRequest) return;
      if (ev.navigationType === 'traverse') return;
      if (ev.destination && ev.destination.sameDocument) return;
      if (ev.navigationType === 'reload') {
        ev.preventDefault();
        openPage(current);
        return;
      }
      var url = ev.destination && ev.destination.url;
      if (!url || gamePath(url) === null) return;
      ev.preventDefault();
      openPage(url);
    });
  }

  window.__jsdBridge = {
    prefix: PREFIX,
    home: HOME,
    path: gamePath,
    url: function (u) {
      var p = gamePath(u), e = lookup(p);
      return e === undefined ? u : directUrl(p, e);
    },
    open: openPage
  };
})();
