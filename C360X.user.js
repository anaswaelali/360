// ==UserScript==
// @name         C360X - Bulk Search
// @namespace    http://tampermonkey.net/
// @version      33.7.14
// @description  Fast Bulk Search for Customer 360.
// @author       Anas Wael
// @match        *://customer360.te.eg/*
// @grant        GM_addStyle
// @run-at       document-idle
// @downloadURL  https://raw.githubusercontent.com/anaswaelali/360/main/C360X.user.js
// @updateURL    https://raw.githubusercontent.com/anaswaelali/360/main/C360X.user.js
// ==/UserScript==

(function () {
    "use strict";

    // ==========================================
    // 1. CSS
    // ==========================================
    var css = `
.c360x-trigger { display: inline-flex; align-items: center; gap: 7px; height: 38px; padding: 0 14px; margin-inline-start: 8px; border: 1px solid rgba(255,255,255,0.2) !important; border-radius: 10px; background: rgba(255,255,255,0.15) !important; color: #ffffff !important; font: 700 14px/1 Roboto, "Segoe UI", Arial, sans-serif !important; cursor: pointer; white-space: nowrap; transition: all .18s ease; }
.c360x-trigger:hover { background: rgba(255,255,255,0.25) !important; border-color: rgba(255,255,255,0.4) !important; transform: translateY(-1px); }
.c360x-trigger svg { width: 18px; height: 18px; color: #ffffff !important; }
.c360x-trigger .c360x-label { color: #ffffff !important; font-weight: 700 !important; }
.c360x-trigger .c360x-pill { min-width: 20px; height: 20px; padding: 0 5px; border-radius: 10px; background: #ffffff !important; color: #702283 !important; font-size: 12px; font-weight: 800; line-height: 20px; text-align: center; display: inline-block; }
.c360x-trigger .c360x-pill[data-empty="1"] { background: rgba(255,255,255,0.3) !important; color: transparent !important; }
#c360x-modal { position: fixed; inset: 0; z-index: 2147483000; display: none; --bg: #ffffff; --fg: #231a2e; --muted: #6d6480; --line: #e8e2ef; --soft: #f6f2fa; --accent: #702283; }
#c360x-modal.on { display: block; }
body.c360x-lock { overflow: hidden !important; }
.c360x-backdrop { position: absolute; inset: 0; background: rgba(18,8,26,.55); backdrop-filter: blur(3px); }
.c360x-panel { position: absolute; top: 50%; left: 50%; transform: translate(-50%,-50%); width: min(850px,96vw); max-height: 92vh; display: flex; flex-direction: column; background: var(--bg); color: var(--fg); border-radius: 18px; overflow: hidden; box-shadow: 0 30px 90px rgba(0,0,0,.48); font: 15px/1.5 Roboto, "Segoe UI", Arial, sans-serif; }
.c360x-head { display: flex; justify-content: space-between; padding: 22px 28px; background: linear-gradient(135deg,#702283,#aa20a6); }
#c360x-modal .c360x-head h3 { margin: 0 0 6px; font-size: 24px; font-weight: 800; color: #ffffff !important; letter-spacing: 0.5px; }
#c360x-modal .c360x-head p { margin: 0; font-size: 15px; color: #f0f0f0 !important; font-weight: 400; }
.c360x-x { background: rgba(255,255,255,.16); border: 0; color: #fff !important; font-size: 24px; width: 36px; height: 36px; border-radius: 9px; cursor: pointer; transition: 0.2s; }
.c360x-x:hover { background: rgba(255,255,255,.3); transform: scale(1.05); }
.c360x-body { padding: 24px 28px; overflow: auto; flex: 1; background: #fafbfc; }
.c360x-label { font-size: 15px; font-weight: 700; margin-bottom: 8px; display: block; color: #333 !important; }
#c360x-input { width: 100%; min-height: 100px; padding: 14px; border-radius: 11px; border: 1px solid #d1d5db; background: #ffffff !important; font-family: monospace; font-size: 15px; outline: none; box-sizing: border-box; transition: 0.2s; color: #333 !important; }
#c360x-input:focus { border-color: var(--accent); box-shadow: 0 0 0 3px rgba(112,34,131,0.1); }
.c360x-row { display: flex; gap: 10px; align-items: center; margin: 18px 0; flex-wrap: wrap; }
.c360x-types { display: flex; gap: 8px; }
.c360x-types button { height: 38px; padding: 0 16px; border-radius: 9px; border: 1px solid #d1d5db; background: #ffffff !important; color: #4b5563 !important; cursor: pointer; font-weight: bold; font-size: 14px; transition: 0.2s; }
.c360x-types button:hover { background: #f3f4f6 !important; }
.c360x-types button.active { background: var(--accent) !important; color: #fff !important; border-color: var(--accent) !important; box-shadow: 0 4px 10px rgba(112,34,131,0.2); }
.c360x-btn { height: 40px; padding: 0 18px; border-radius: 10px; font-weight: 700; font-size: 14px; cursor: pointer; border: 1px solid transparent; transition: 0.2s; }
.c360x-btn.primary { background: linear-gradient(135deg,#702283,#aa20a6) !important; color: #fff !important; box-shadow: 0 4px 12px rgba(112,34,131,0.3); }
.c360x-btn.primary:hover { filter: brightness(1.1); transform: translateY(-1px); }
.c360x-btn.ghost { background: transparent !important; border-color: #d1d5db !important; color: #4b5563 !important; }
.c360x-btn.ghost:hover { border-color: var(--accent) !important; color: var(--accent) !important; background: #f9fafb !important; }
.c360x-btn:disabled { opacity: 0.5; cursor: not-allowed; transform: none; box-shadow: none; }
.c360x-list { max-height: 180px; overflow: auto; border: 1px solid #d1d5db; border-radius: 10px; background: #ffffff !important; padding: 8px; }
.c360x-item { display: flex; gap: 10px; padding: 10px 12px; align-items: center; border-bottom: 1px solid #f3f4f6; font-size: 15px; }
.c360x-item:last-child { border: 0; }
.c360x-num { font-weight: 700; font-family: monospace; font-size: 16px; color: #111827 !important; }
.c360x-checkbox { width: 18px; height: 18px; cursor: pointer; accent-color: #702283; margin-right: 5px; border-radius: 4px; vertical-align: middle; }
.c360x-type-select { font-size: 12px; font-weight: 700; padding: 4px 8px; border-radius: 8px; background: rgba(112,34,131,.1); color: #702283; border: 1px solid transparent; cursor: pointer; outline: none; margin-left: 5px; font-family: inherit; }
.c360x-type-select:hover { border-color: #702283; }
.c360x-type-select option { color: #333; background: #fff; }
#c360x-results { display: none; margin-top: 20px; border: 1px solid #d1d5db; border-radius: 12px; overflow: hidden; background: white !important; box-shadow: 0 4px 6px -1px rgba(0,0,0,0.05); }
#c360x-results table { width: 100%; border-collapse: collapse; font-size: 15px; }
#c360x-results th, #c360x-results td { padding: 16px 14px; text-align: left; border-bottom: 1px solid #e5e7eb; vertical-align: middle; }
#c360x-results th { background: #f9fafb !important; font-weight: 700; color: #4b5563 !important; font-size: 13px; text-transform: uppercase; letter-spacing: 0.5px; }
#c360x-results tbody tr { transition: 0.15s; }
#c360x-results tbody tr:hover { background: #f3f4f6 !important; }
#c360x-results td { color: #333 !important; }
#c360x-results .status-error { color: #d9534f !important; font-weight: bold; }
    `;

    try {
        if (typeof GM_addStyle !== 'undefined') GM_addStyle(css);
        else { var style = document.createElement('style'); style.textContent = css; document.head.appendChild(style); }
    } catch(e) { console.error("CSS Injection Error:", e); }

    // ==========================================
    // 2. Core
    // ==========================================
    if (window.__C360X__) { return; }
    var X = window.__C360X__ = { version: "33.7.13" };

    var state = { items: [], type: "FBB" };
    var isFetching = false;
    var activeFetches = {};
    var ui = {};

    function $(sel, root) { return (root || document).querySelector(sel); }
    function $$(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }
    function digits(v) { return String(v || "").replace(/[^0-9]+/g, ""); }

    // ==========================================
    // 3. Captcha mutex (serializes all captcha flows)
    // ==========================================
    var captchaLock = Promise.resolve();

    function withCaptchaLock(fn) {
        var prev = captchaLock;
        var release;
        captchaLock = new Promise(function(resolve) { release = resolve; });
        return prev.then(function() { return fn(); })
                   .finally(function() { release(); });
    }

    // ==========================================
    // 4. Timeout helpers — WITH ABORT CONTROLLER
    // ==========================================
    function withTimeout(promise, ms, label) {
        return new Promise(function(resolve, reject) {
            var timer = setTimeout(function() { reject(new Error((label || 'Operation') + ' timed out')); }, ms);
            promise.then(function(v) { clearTimeout(timer); resolve(v); },
                         function(e) { clearTimeout(timer); reject(e); });
        });
    }

    // CRITICAL: AbortController actually CANCELS the request on timeout.
    // Without it, timed-out fetches stay in flight = server overload.
    function fetchWithTimeout(url, options, timeout) {
        var controller = new AbortController();
        var timer = setTimeout(function() { controller.abort(); }, timeout || 10000);
        var opts = Object.assign({}, options, { signal: controller.signal });
        var t0 = performance.now();
        return fetch(url, opts).then(function(r) {
            clearTimeout(timer);
            var dur = performance.now() - t0;
            if (dur > 3000) console.log("[C360X] Slow fetch " + Math.round(dur) + "ms (" + r.status + "): " + url.split('?')[0]);
            return r;
        }, function(e) {
            clearTimeout(timer);
            var dur = performance.now() - t0;
            if (e.name === 'AbortError') {
                console.warn("[C360X] Aborted at " + Math.round(dur) + "ms: " + url.split('?')[0]);
                throw new Error("Timeout");
            }
            console.warn("[C360X] Fetch error at " + Math.round(dur) + "ms: " + url.split('?')[0] + " — " + e.message);
            throw e;
        });
    }

    // ==========================================
    // 5. Data helpers
    // ==========================================
    function findValue(obj, keyToFind) {
        if (!obj || typeof obj !== 'object') return null;
        var keys = Object.keys(obj);
        for (var i = 0; i < keys.length; i++) {
            var k = keys[i];
            var normK = k.toLowerCase().replace(/[^a-z0-9]/g, '');
            var normTarget = keyToFind.toLowerCase().replace(/[^a-z0-9]/g, '');
            if (normK === normTarget && obj[k] !== null && obj[k] !== undefined && obj[k] !== "") return obj[k];
            var res = findValue(obj[k], keyToFind);
            if (res) return res;
        }
        return null;
    }

    function findCardType(obj) {
        var result = null;
        function traverse(o) {
            if (!o || typeof o !== 'object' || result) return;
            for (var k in o) {
                var key = k.toLowerCase().replace(/[^a-z0-9]/g, '');
                if ((key.includes('card') || key.includes('board') || key.includes('module')) &&
                    (key.includes('type') || key.includes('name') || key.includes('model'))) {
                    var val = o[k];
                    if (typeof val === 'string' && val.trim() !== '' && val.trim() !== 'N/A' && val.trim() !== '0') {
                        result = val.trim(); return;
                    }
                }
                traverse(o[k]);
            }
        }
        traverse(obj);
        return result;
    }

    function note(msg, kind, sticky) {
        if (!ui.note) return;
        if (!msg) { ui.note.hidden = true; return; }
        ui.note.hidden = false;
        ui.note.style.color = kind === "warn" ? "#d9534f" : (kind === "info" ? "#6d6480" : "#702283");
        ui.note.textContent = msg;
        clearTimeout(note.timer);
        if (!sticky) note.timer = setTimeout(function () { ui.note.hidden = true; }, 8000);
    }

    function loadState() {
        try { var saved = localStorage.getItem("c360x.items"); if (saved) state.items = JSON.parse(saved).filter(function(i) { return i && i.n; }); }
        catch(e) {}
    }
    function persist() { try { localStorage.setItem("c360x.items", JSON.stringify(state.items)); } catch(e) {} }

    function addNumbers(raw, type) {
        var added = 0;
        String(raw).split(/[^0-9]+/).forEach(function (p) {
            var v = digits(p);
            if (v.length < 4 || v.length > 15) return;
            if (state.items.some(function (i) { return i.n === v; })) return;
            state.items.push({ n: v, t: type, selected: false });
            added++;
        });
        if (added) { persist(); render(); }
        return added;
    }

    function openSingleTab(number, type) {
        var url = location.href.split("#")[0] + "#c360=" + encodeURIComponent(number) + "&t=" + encodeURIComponent(type);
        window.open(url, "_blank");
    }

    // ==========================================
    // 6. Render list
    // ==========================================
    function render() {
        if (!ui.list) return;
        ui.list.innerHTML = "";
        state.items.forEach(function (item, index) {
            var row = document.createElement("div");
            row.className = "c360x-item";

            var chk = document.createElement("input");
            chk.type = "checkbox";
            chk.className = "c360x-checkbox";
            chk.checked = item.selected || false;
            chk.onchange = function() { state.items[index].selected = this.checked; persist(); };
            row.appendChild(chk);

            var numSpan = document.createElement("span");
            numSpan.className = "c360x-num";
            numSpan.textContent = item.n;
            row.appendChild(numSpan);

            var typeSelect = document.createElement("select");
            typeSelect.className = "c360x-type-select";
            ["FBB", "VOICE", "MOB"].forEach(function(t) {
                var opt = document.createElement("option");
                opt.value = t; opt.textContent = t;
                if (item.t === t) opt.selected = true;
                typeSelect.appendChild(opt);
            });
            typeSelect.onchange = function() { state.items[index].t = this.value; persist(); };
            row.appendChild(typeSelect);

            var spacer = document.createElement("span");
            spacer.style.flex = "1";
            row.appendChild(spacer);

            var btnFast = document.createElement("button");
            btnFast.className = "c360x-btn ghost";
            btnFast.style.cssText = "height:30px;color:#28a745;border-color:#c3e6cb;background:#d4edda;margin-right:6px;font-weight:bold;";
            btnFast.textContent = "⚡ Fast";
            btnFast.onclick = function() {
                var win = window.open('', '_blank');
                if (!win) { alert("Popup blocked! Please allow popups for this site."); return; }
                try {
                    win.document.write('<!DOCTYPE html><html><head><meta charset="UTF-8"><title>Loading...</title><link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700&display=swap" rel="stylesheet"><style>body{display:flex;justify-content:center;align-items:center;min-height:100vh;margin:0;background:#f8fafc;font-family:Inter,sans-serif;flex-direction:column;}.spinner{width:60px;height:60px;border:5px solid #e2e8f0;border-top:5px solid #6a1b9a;border-radius:50%;animation:spin 1s linear infinite;margin:0 auto 20px auto;}@keyframes spin{0%{transform:rotate(0deg)}100%{transform:rotate(360deg)}}h2{color:#6a1b9a;margin:0 0 10px 0;font-weight:700}.num-badge{color:#0056b3;font-family:monospace;font-size:24px;background:#e6f2ff;padding:4px 12px;border-radius:8px;border:1px solid #cce5ff;}p{color:#f59e0b;font-weight:600;margin:0;font-size:14px;}</style></head><body><div class="spinner"></div><h2>Loading... <span class="num-badge">' + item.n + '</span></h2><p id="status">Queued...</p></body></html>');
                    win.document.close();
                } catch(e) {}
                fetchAndOpen(item.n, item.t, 'fast', this, win);
            };
            row.appendChild(btnFast);

            var btnNormal = document.createElement("button");
            btnNormal.className = "c360x-btn ghost";
            btnNormal.style.cssText = "height:30px;color:#0056b3;border-color:#cce5ff;background:#e6f2ff;margin-right:6px;font-weight:bold;";
            btnNormal.textContent = "⚙️ Normal";
            btnNormal.onclick = function() { fetchAndOpen(item.n, item.t, 'normal', this); };
            row.appendChild(btnNormal);

            var btnDel = document.createElement("button");
            btnDel.className = "c360x-btn ghost";
            btnDel.style.cssText = "height:30px;color:#d9534f;border-color:#f5c6cb;";
            btnDel.textContent = "Remove";
            btnDel.onclick = function () { state.items.splice(index, 1); persist(); render(); };
            row.appendChild(btnDel);

            ui.list.appendChild(row);
        });
        ui.pill.textContent = state.items.length;
    }

    // ==========================================
    // 7. Captcha solver
    // ==========================================
    function getBase64(img) {
        if (!img) return "";
        var s = String(img);
        if (s.startsWith("data:")) return s;
        if (s.startsWith("http")) return s;
        return "data:image/png;base64," + s;
    }

    function findGapX(bgSrc, sliderSrc) {
        return new Promise(function (resolve) {
            var done = false;
            var timer = setTimeout(function() { if (!done) { done = true; resolve(-1); } }, 8000);
            function finish(v) { if (!done) { done = true; clearTimeout(timer); resolve(v); } }
            var bg = new Image(), sl = new Image(), loaded = 0;
            function onLoad() {
                if (++loaded < 2) return;
                try {
                    var BG_W = 340, BG_H = 211, SL_W = 68, SL_H = 212;
                    var c1 = document.createElement("canvas"), c2 = document.createElement("canvas");
                    c1.width = BG_W; c1.height = BG_H; c2.width = SL_W; c2.height = SL_H;
                    var cx1 = c1.getContext("2d", { willReadFrequently: true });
                    var cx2 = c2.getContext("2d", { willReadFrequently: true });
                    cx1.drawImage(bg, 0, 0, BG_W, BG_H);
                    cx2.drawImage(sl, 0, 0, SL_W, SL_H);
                    var d1 = cx1.getImageData(0, 0, BG_W, BG_H).data;
                    var d2 = cx2.getImageData(0, 0, SL_W, SL_H).data;

                    var bestX = -1, minDiff = Infinity;
                    for (var x = 0; x <= 272; x++) {
                        var diff = 0, cnt = 0;
                        for (var y = 20; y < SL_H - 20; y += 2) {
                            for (var sx = 10; sx < SL_W - 10; sx += 2) {
                                var i2 = (y * SL_W + sx) * 4;
                                if (d2[i2 + 3] < 128) continue;
                                var i1 = (y * BG_W + (x + sx)) * 4;
                                var dr = d2[i2]     - d1[i1];
                                var dg = d2[i2 + 1] - d1[i1 + 1];
                                var db = d2[i2 + 2] - d1[i1 + 2];
                                diff += dr*dr + dg*dg + db*db;
                                cnt++;
                            }
                        }
                        if (cnt > 50 && diff < minDiff) { minDiff = diff; bestX = x; }
                    }
                    finish(bestX);
                } catch(e) { finish(-1); }
            }
            bg.onload = onLoad; sl.onload = onLoad;
            bg.onerror = sl.onerror = function() { finish(-1); };
            try { bg.src = getBase64(bgSrc); sl.src = getBase64(sliderSrc); }
            catch(e) { finish(-1); }
        });
    }

    function genTracks(x) {
        var t = [], cur = 0, time = 0;
        time = Math.floor(Math.random()*100) + 50;
        t.push({x:0, y:0, t:time});
        while (cur < x) {
            cur += Math.min(x - cur, Math.floor(Math.random()*2) + 1);
            time += Math.floor(Math.random()*10) + 5;
            t.push({ x: cur, y: Math.floor(Math.random()*3)-1, t: time });
        }
        var overshoot = Math.floor(Math.random() * 5) + 2;
        var maxOver = Math.min(x + overshoot, 272);
        while (cur < maxOver) { cur += 1; time += 10; t.push({ x: cur, y: 1, t: time }); }
        while (cur > x) { cur -= 1; time += 15; t.push({ x: cur, y: 0, t: time }); }
        time += 50; t.push({ x: x, y: 0, t: time });
        return t;
    }

    // ==========================================
    // 8. Main fetch (mutex + smarter retries + AbortController)
    // ==========================================
    async function fetchMainData(number, type, onRetry) {
        return withCaptchaLock(async function() {
            var maxRetries = 5;
            var timeoutCount = 0;
            var startTime = Date.now();
            var maxTotalTime = 60000; // hard cap: 60s per number

            for (var attempt = 1; attempt <= maxRetries; attempt++) {
                if (Date.now() - startTime > maxTotalTime) {
                    console.error("[C360X] " + number + ": total time budget (60s) exceeded");
                    return { error: "Time budget exceeded (60s)" };
                }

                try {
                    // --- Step 1: Get captcha ---
                    var genRes = await fetchWithTimeout(
                        "https://customer360.te.eg/api/captcha/gen",
                        { credentials: "include" },
                        10000
                    );
                    if (!genRes.ok) throw new Error("HTTP " + genRes.status + " from /captcha/gen");
                    var genData = await withTimeout(genRes.json(), 5000, 'Captcha JSON');
                    if (!genData || !genData.Id) throw new Error("No Captcha ID");

                    // --- Step 2: Solve ---
                    var targetX = await withTimeout(
                        findGapX(genData.BackgroundImage, genData.SliderImage),
                        8000, 'Gap solve'
                    );
                    if (targetX === -1) throw new Error("Could not solve image");
                    targetX = Math.min(targetX, 272);

                    // --- Step 3: Submit ---
                    var tracks = genTracks(targetX);
                    var end = new Date();
                    var start = new Date(end.getTime() - tracks[tracks.length-1].t);

                    var payload = {
                        backgroundImageWidth: 340, backgroundImageHeight: 211,
                        sliderImageWidth: 68, sliderImageHeight: 212,
                        startTime: start.toISOString(), endTime: end.toISOString(),
                        tracks: tracks, SearchValue: number, SearchType: type
                    };

                    var searchRes = await fetchWithTimeout(
                        `https://customer360.te.eg/api/Customers/Search?id=${genData.Id}`,
                        {
                            method: "POST", credentials: "include",
                            headers: { "Content-Type": "application/json;charset=UTF-8" },
                            body: JSON.stringify(payload)
                        },
                        15000
                    );
                    if (!searchRes.ok) throw new Error("HTTP " + searchRes.status + " from /Search");
                    var data = await withTimeout(searchRes.json(), 5000, 'Search JSON');

                    if (data && (data.Code === 200 || data.AuthCode === 200)) {
                        if (attempt > 1) console.log("[C360X] ✅ " + number + " succeeded on attempt " + attempt);
                        return data;
                    }

                    // Server rejected tracks — not a network issue
                    var rejectErr = new Error((data && data.Message) || "Server rejected tracks");
                    rejectErr.isCaptchaReject = true;
                    rejectErr.responseData = data;
                    console.warn("[C360X] Captcha rejected on attempt " + attempt, data);
                    throw rejectErr;

                } catch (e) {
                    var errMsg = e.message || '';
                    var isReject = e.isCaptchaReject === true;
                    var isTimeout = /timeout/i.test(errMsg);

                    if (isTimeout) timeoutCount++;

                    // Fail fast on repeated timeouts (server likely down/rate-limited)
                    if (timeoutCount >= 3) {
                        console.error("[C360X] ❌ " + number + ": " + timeoutCount + " timeouts — giving up");
                        return { error: "Server not responding (" + timeoutCount + " timeouts)" };
                    }

                    if (attempt === maxRetries) {
                        console.error("[C360X] ❌ " + number + " failed all " + maxRetries + " attempts. Last: " + errMsg);
                        return { error: errMsg };
                    }

                    if (onRetry) onRetry(attempt, errMsg);

                    // Delay strategy
                    var delay;
                    if (isReject) delay = 400;                 // fast retry for captcha warmup
                    else if (isTimeout) delay = 2000 * attempt; // backoff for slow server
                    else delay = 800 * attempt;
                    delay = Math.round(delay * (0.85 + Math.random() * 0.3)); // jitter

                    console.log("[C360X] " + number + " attempt " + attempt + " failed (" +
                        (isReject ? "reject" : isTimeout ? "timeout" : "other") +
                        "), retrying in " + delay + "ms");

                    await new Promise(function(r) { setTimeout(r, delay); });
                }
            }
        });
    }

    // ==========================================
    // 9. Extras
    // ==========================================
    async function fetchExtras(number, type, transId, sa, mainData) {
        var res = {
            logs: null, outages: "Up", outageId: null, tts: "No", ttsId: "", ttsGroup: "", ttsProblem: "", ttsStatus: "",
            usage: "N/A", attainable: "N/A", operational: "N/A", portStatus: "N/A", serialNo: null, financialStatus: null,
            adminStatus: "N/A", opStatus: "N/A", cabinCode: "N/A", popType: "N/A", cardType: "N/A", portNo: "N/A", frame: "N/A"
        };
        var accountNumber = sa.ACCOUNT_NO || "";

        var pOutage = (async function() {
            try {
                var oRes = await fetchWithTimeout(`https://customer360.te.eg/api/Customers/outage/${number}/${type}/NewGetCurrentOutage?transactionID=${transId}`, { credentials: "include" }, 5000);
                var oData = await withTimeout(oRes.json(), 3000, 'Outage JSON').catch(function(){ return null; });
                if (!oData) return;
                var oItems = Array.isArray(oData) ? oData : ((oData && Array.isArray(oData.Items)) ? oData.Items : []);
                var isDown = Array.isArray(oData) ? oData.length > 0 : !!(oData && (oData.IsOutage === true || oItems.length > 0));
                if (!isDown) {
                    if (oData && !Array.isArray(oData) && oData.IsSuccessApi === false) { res.outages = "Unknown"; res.outageProblem = oData.ErrorMessage || "Outage service error"; }
                    else res.outages = "Up";
                    return;
                }
                res.outages = "Down";
                var ptype = function(it) { return String(it.ProblemType || it.ProblemTypeName || "").trim(); };
                var nonUnms = oItems.filter(function(it) { return !/unms/i.test(ptype(it)); });
                var cur = nonUnms[0] || oItems[0] || {};
                res.outageOnlyUnms = oItems.length > 0 && nonUnms.length === 0;
                res.outageProblem = ptype(cur) || (oData && oData.DisplayProblemName) || "";
                res.outageReason = cur.Reason || (oData && oData.Reason) || "";
                res.outageSla = cur.Sla || (oData && oData.Sla) || "";
                var td = cur.TotalDownTimeText;
                if (td && typeof td === "object") res.outageDown = (td.Day ? td.Day + "d " : "") + (td.Hours || 0) + "h " + (td.Minutes || 0) + "m";
                else if (td) res.outageDown = String(td);
                res.outageId = "N/A";
                res.outageList = oItems.map(function(it) { return ptype(it) || "?"; });

                try {
                    var hRes = await fetchWithTimeout(`https://customer360.te.eg/api/Customers/outage/${number}/${type}/GetHistoricalOutages?transactionID=${transId}`, { credentials: "include" }, 12000);
                    var hist = await withTimeout(hRes.json(), 4000, 'OutageHist JSON').catch(function(){ return null; });
                    if (Array.isArray(hist)) {
                        var active = hist.filter(function(h) { return !/historical/i.test(String(h.CurrentStatus || "")) || !h.ActualEndDTS; });
                        var pool = active.length ? active : [];
                        var wanted = pool.filter(function(h) { return !/unms/i.test(String(h.ProblemTypeName || "")); });
                        var sameType = wanted.filter(function(h) { return String(h.ProblemTypeName || "").trim().toLowerCase() === ptype(cur).toLowerCase(); });
                        var pick = (sameType.length ? sameType : wanted).sort(function(x, y) { return String(y.AddedOn || "").localeCompare(String(x.AddedOn || "")) || String(y.AddedOnTime || "").localeCompare(String(x.AddedOnTime || "")); })[0];
                        if (pick) res.outageId = pick.OutageID || pick.OutageId || "N/A";
                        res.outageList = pool.map(function(h) { return (h.OutageID || "?") + " (" + (h.ProblemTypeName || "?") + ")"; });
                    }
                } catch (e5) {}
            } catch (e) {}
        })();

        var pTTS = (async function() {
            try {
                var tRes = await fetchWithTimeout(`https://customer360.te.eg/api/Customers/${number}/${type}/GetLastTicket?transactionID=${transId}`, { credentials: "include" }, 5000);
                var tData = await withTimeout(tRes.json(), 3000, 'TTS JSON').catch(function(){ return null; });
                if (!tData) return;
                res.tts = (tData && tData.IsHaveTicketing === "Yes") ? "Yes" : "No";
                if (res.tts === "Yes") {
                    res.ttsId = findValue(tData, "TicketId") || findValue(tData, "TicketNumber") || findValue(tData, "Id") || "N/A";
                    res.ttsGroup = findValue(tData, "SupporterGroup") || findValue(tData, "Group") || findValue(tData, "SupportGroup") || "N/A";
                    res.ttsProblem = findValue(tData, "Problem") || findValue(tData, "ProblemType") || findValue(tData, "Issue") || "N/A";
                    res.ttsStatus = findValue(tData, "Status") || findValue(tData, "TicketStatus") || "N/A";
                }
            } catch (e) {}
        })();

        var pUsage = (async function() {
            try {
                var uRes = await fetchWithTimeout(`https://customer360.te.eg/api/Customers/${number}/${type}/GetUsage?transactionID=${transId}`, { credentials: "include" }, 5000);
                var uData = await withTimeout(uRes.json(), 3000, 'Usage JSON').catch(function(){ return null; });
                if (uData && Array.isArray(uData.Usages) && uData.Usages.length) {
                    var hi = uData.Usages.find(function(u) { return /home\s*internet/i.test(u.FreeUnitName || ""); }) || uData.Usages[0];
                    if (hi && hi.UnitsUnUsedAmount !== undefined) { res.usage = `${hi.UnitsUnUsedAmount} / ${hi.UnitsInitialNumber} ${hi.Unit || "GB"}`; return; }
                }
                if (uData && uData.UnitsUnUsedAmount !== undefined) { res.usage = `${uData.UnitsUnUsedAmount} / ${uData.UnitsInitialNumber} GB`; return; }
                var subRes = await fetchWithTimeout(`https://customer360.te.eg/api/Customers/${number}/${type}/GetSubscriberUsageResult?transactionID=${transId}`, { credentials: "include" }, 5000);
                if (subRes.ok) {
                    var subData = await withTimeout(subRes.json(), 3000, 'SubUsage JSON').catch(function(){ return null; });
                    if (!subData) return;
                    var rem = findValue(subData, "Remaining") || findValue(subData, "RemainingQuota");
                    var tot = findValue(subData, "Total") || findValue(subData, "TotalQuota");
                    var cons = findValue(subData, "Consumed") || findValue(subData, "Used");
                    if (tot) {
                        if (cons) res.usage = `${cons} / ${tot} GB`;
                        else if (rem) res.usage = `${(parseFloat(tot)-parseFloat(rem)).toFixed(2)} / ${tot} GB`;
                    }
                }
            } catch (e) {}
        })();

        var getJson = async function(url, ms) {
            try {
                var r = await fetchWithTimeout(url, { credentials: "include" }, ms || 6000);
                if (!r.ok) return null;
                return await withTimeout(r.json(), 4000, 'JSON').catch(function(){ return null; });
            } catch (e) { return null; }
        };
        res.info = {};
        var pInfo = (async function() {
            var base = "https://customer360.te.eg/api/Customers/";
            var q = "?transactionID=" + transId;
            var r = await Promise.all([
                getJson(base + type + "/" + number + "/GetInfoSubscriber" + q),
                getJson(base + number + "/" + type + "/GetSubscriberUsageResult" + q),
                getJson(base + number + "/" + type + "/GetCustomerList" + q),
                getJson(base + number + "/" + type + "/GetSubscribers" + q),
                accountNumber ? getJson(base + accountNumber + "/GetConsumptionDetails" + q) : Promise.resolve(null)
            ]);
            var inf = r[0] || {}, bal = r[1] || {}, flags = r[2] || {}, offers = r[3], cons = r[4];
            res.info.offer = inf.PrimaryOfferingName || "";
            res.info.activation = inf.ActivationDate ? String(inf.ActivationDate).split(" ")[0] : "";
            res.info.payment = inf.PaymentFlag || "";
            res.info.commercial = inf.CommercialFlag || "";
            res.info.balance = bal.TotalBalanceinEGP;
            res.info.expiry = bal.LineExpirationDate ? String(bal.LineExpirationDate).split("T")[0] : "";
            res.info.redlist = flags.INF_REDLIST;
            res.info.blacklist = flags.INF_BLACKLIST;
            if (Array.isArray(offers)) {
                res.info.offers = offers.filter(function(o) { return o.Status === "Active"; }).map(function(o) { return o.Name; }).slice(0, 5);
            }
            if (Array.isArray(cons)) {
                res.info.topApps = cons.filter(function(c) { return c.Total > 0; }).sort(function(a, b) { return b.Total - a.Total; }).slice(0, 3).map(function(c) { return c.Service + " " + c.Total + " GB"; });
            }
            if (inf.CustomerId) {
                await Promise.race([(async function() {
                    var gi = await getJson(base + inf.CustomerId + "/GetInfo" + q);
                    var ciId = gi && (gi.customerInfoId || gi.CustomerInfoId);
                    if (ciId) {
                        var ind = await getJson(base + ciId + "/Get_INDIVIDUAL" + q);
                        var fn = ind && ((ind.INDIVIDUAL && ind.INDIVIDUAL.FirstName) || ind.FirstName);
                        if (fn) res.info.firstName = fn;
                    }
                })().catch(function(){}), new Promise(function(r){ setTimeout(r, 2500); })]);
            }
            if (inf.SubId) {
                var br = await getJson(base + inf.SubId + "/GetConsumptionBreakDown" + q);
                if (br) res.info.breakdown = br;
            }
        })();

        var pLogs = (async function() {
            var nas = sa.NPID || sa.NasportId || sa.NASPORT_ID || "";
            if (!accountNumber || !nas) { res.logs = { error: "No NAS port ID" }; return; }
            try {
                var lRes = await fetchWithTimeout(`https://customer360.te.eg/api/Customers/ServiceAcativation/NST/GetSessionLogs?transactionID=${transId}`, {
                    method: "POST", credentials: "include",
                    headers: { "Content-Type": "application/json;charset=UTF-8" },
                    body: JSON.stringify({ AccountNumber: String(accountNumber), NasportId: nas })
                }, 8000);
                var lData = await withTimeout(lRes.json(), 4000, 'Logs JSON').catch(function(){ return null; });
                if (!lData) { res.logs = { error: "No data" }; return; }
                var arr = (lData && lData.AuthenticationLogs) || [];
                var acc = arr.filter(function(x) { return x.AuthenticationStatus === "ACCEPT"; }).length;
                var rej = arr.filter(function(x) { return x.AuthenticationStatus && x.AuthenticationStatus !== "ACCEPT"; });
                res.logs = {
                    total: arr.length, accept: acc, reject: rej.length,
                    lastReject: rej[0] ? ((rej[0].RejectReason || "N/A") + " @ " + (rej[0].authenticationDate || "") + " " + (rej[0].authenticationTime || "")) : "",
                    rows: arr.slice(0, 8)
                };
            } catch (e) {
                try {
                    var sRes = await fetchWithTimeout("https://customer360.te.eg/api/Customers/GetLastLogStatusByNasport", {
                        method: "POST", credentials: "include",
                        headers: { "Content-Type": "application/json;charset=UTF-8" },
                        body: JSON.stringify({ NasportID: nas, TransactionID: Number(transId) })
                    }, 5000);
                    var sd = await withTimeout(sRes.json(), 3000, 'LogStatus JSON').catch(function(){ return null; });
                    if (sd) res.logs = { fallback: true, lastAccept: sd.IsLastLogAccept, lastDate: sd.LastLogDate };
                } catch (e2) { res.logs = { error: e.message }; }
            }
        })();

        var pResources = (async function() {
            if (!accountNumber) return;
            try {
                var rRes = await fetchWithTimeout(`https://customer360.te.eg/api/Customers/${accountNumber}/GetResourse?transactionID=${transId}`, { credentials: "include" }, 5000);
                var rData = await withTimeout(rRes.json(), 3000, 'Res JSON').catch(function(){ return null; });
                if (!rData) return;
                var sn = findValue(rData, "SerialNo") || findValue(rData, "SerialNumber");
                var fs = findValue(rData, "FinancialStatus") || findValue(rData, "Financial_Status");
                if (sn) res.serialNo = sn;
                if (fs) res.financialStatus = fs;
            } catch (e) {}
        })();

        var pPorts = (async function() {
            if (!accountNumber) return;
            try {
                var pData = {}, popData = {};
                var popPromise = Promise.resolve({});
                if (sa.MSAN_IP && sa.SHELF && sa.DATA_SLOT && sa.DATA_PORT) {
                    var popUrl = `https://customer360.te.eg/api/Customers/ServiceAcativation/XDSL/${accountNumber}/${number}/${sa.MSAN_IP}/${sa.SHELF}/${sa.DATA_SLOT}/${sa.DATA_PORT}/${sa.MSAN_VENDORID || 3}/RetrievePOPUPInfo?transactionID=${transId}`;
                    popPromise = fetchWithTimeout(popUrl, { credentials: "include" }, 5000)
                        .then(function(r) { return withTimeout(r.json(), 3000, 'POP JSON').catch(function(){ return {}; }); })
                        .catch(function() { return {}; });
                }
                var pRes = await fetchWithTimeout(`https://customer360.te.eg/api/Customers/ServiceAcativation/${accountNumber}/${number}/GetAnotherPortDetails?transactionID=${transId}`, { credentials: "include" }, 5000);
                pData = await withTimeout(pRes.json(), 3000, 'Ports JSON').catch(function(){ return {}; });
                popData = await popPromise;

                var targetPortData = pData;
                if (Array.isArray(pData) && sa.DATA_PORT) {
                    var matched = pData.find(function(x) { return String(x.PORT_NO || x.PortNo || x.PORT || x.portNo) === String(sa.DATA_PORT); });
                    if (matched) targetPortData = matched;
                }

                var att = findValue(popData, "AttainableSpeed") || findValue(targetPortData, "AttainableSpeed") || sa.ATTAINABLE_SPEED;
                var op = findValue(popData, "OperationalSpeed") || findValue(targetPortData, "OperationalSpeed") || sa.OPERATIONAL_SPEED;
                var admin = findValue(popData, "PortAdminStatus") || findValue(targetPortData, "PortAdminStatus") || sa.ADMIN_STATUS;
                var opStat = findValue(popData, "PortOperationalStatus") || findValue(targetPortData, "PortOperationalStatus") || sa.OPERATIONAL_STATUS;

                res.configuredSpeed = findValue(popData, "configuredSpeed") || "N/A";
                res.congestion = findValue(targetPortData, "CongestedStatus") || "N/A";
                res.congestionDate = findValue(targetPortData, "CongestedDate") || "";
                res.localLoop = findValue(targetPortData, "LocalLoop") || "N/A";
                if (att) res.attainable = att;
                if (op) res.operational = op;
                if (admin) res.adminStatus = admin;
                if (opStat) res.opStatus = opStat;

                if (admin && opStat) res.portStatus = admin + " / " + opStat;
                else if (admin) res.portStatus = admin;
                else if (opStat) res.portStatus = opStat;

                res.cabinCode = sa.CABIN_CODE || sa.CabinCode || findValue(popData, "CabinCode") || findValue(targetPortData, "CabinCode") || "N/A";
                res.popType = sa.POP_TYPE || sa.POPType || findValue(popData, "POPType") || findValue(targetPortData, "POPType") || "N/A";
                res.cardType = findCardType(sa) || findCardType(mainData) || findCardType(popData) || findCardType(targetPortData) || "N/A";
                res.portNo = sa.PORT_NO || sa.PortNo || sa.DATA_PORT || findValue(popData, "PortNo") || findValue(targetPortData, "PortNo") || "N/A";
                res.frame = sa.FRAME || sa.Frame || findValue(popData, "Frame") || findValue(targetPortData, "Frame") || "N/A";
            } catch (e) {}
        })();

        await withTimeout(
            Promise.all([pOutage, pTTS, pUsage, pResources, pPorts, pLogs, pInfo]),
            15000, 'Extras'
        ).catch(function(){});

        return res;
    }

    // ==========================================
    // 10. Profile page
    // ==========================================
    function openFastProfile(number, type, sa, ivr, extras, targetWin) {
        var win = targetWin;
        if (!win || win.closed) win = window.open('', '_blank');
        if (!win) return;

        var freeRes = extras.freeRes || "Available";
        var offerStatus = extras.offerStatus || "Active";
        var billing = extras.billing || "Paid";
        var om = extras.om || "No";
        var subStatus = ivr.SubscriberStatus || "N/A";
        var accountNo = sa.ACCOUNT_NO || findValue(sa, "AccountNo") || "N/A";

        var ttsHtml = "";
        if (extras.tts === 'Yes') {
            ttsHtml = `<div style="background:#fff5f5;border:1px solid #fed7d7;border-radius:8px;padding:15px;width:100%;margin-top:5px;">
                <div style="display:flex;justify-content:space-between;margin-bottom:8px;"><span style="color:#c53030;font-weight:600;">🎫 Ticket ID:</span> <b style="font-family:monospace;">${extras.ttsId || 'N/A'}</b></div>
                <div style="display:flex;justify-content:space-between;margin-bottom:8px;"><span style="color:#c53030;font-weight:600;">👥 Supporter group:</span> <b>${extras.ttsGroup || 'N/A'}</b></div>
                <div style="display:flex;justify-content:space-between;margin-bottom:8px;"><span style="color:#c53030;font-weight:600;">⚠️ Problem:</span> <b>${extras.ttsProblem || 'N/A'}</b></div>
                <div style="display:flex;justify-content:space-between;"><span style="color:#c53030;font-weight:600;">📌 Status:</span> <b>${extras.ttsStatus || 'N/A'}</b></div>
            </div>`;
        } else {
            ttsHtml = `<span class="pill pill-success" style="align-self: flex-end;">No</span>`;
        }

        var resourceSectionHtml = extras.serialNo
            ? `<div class="data-row"><span class="data-label">Resources</span><span class="pill pill-success">✔ YES</span></div>
               <div class="data-row"><span class="data-label">Serial No.</span><span class="data-value" style="font-family:monospace;font-size:15px;">${extras.serialNo}</span></div>
               <div class="data-row"><span class="data-label">Financial Status</span><span class="data-value">${extras.financialStatus || 'N/A'}</span></div>`
            : `<div class="data-row"><span class="data-label">Resources</span><span class="pill pill-danger">✖ NO</span></div>`;

        var outageHtml = "";
        if (extras.outages === 'Down') {
            outageHtml = `<div style="background:#fff5f5;border:1px solid #fed7d7;border-radius:8px;padding:15px;width:100%;margin-top:5px;">
                <div style="display:flex;justify-content:space-between;margin-bottom:8px;"><span style="color:#c53030;font-weight:600;">📉 Status:</span> <b style="color:#c53030;">Down</b></div>
                <div style="display:flex;justify-content:space-between;margin-bottom:8px;"><span style="color:#c53030;font-weight:600;">🚨 Outage ID:</span> <b style="font-family:monospace;">${extras.outageOnlyUnms ? 'UNMS only' : (extras.outageId || 'N/A')}</b></div>
                ${(extras.outageList && extras.outageList.length > 1) ? `<div style="font-size:12px;color:#7b2d2d;margin-bottom:6px;">All: ${extras.outageList.join(' • ')}</div>` : ''}
                ${extras.outageProblem ? `<div style="display:flex;justify-content:space-between;margin-bottom:8px;"><span style="color:#c53030;font-weight:600;">⚠️ Problem:</span> <b>${extras.outageProblem}</b></div>` : ''}
                ${extras.outageReason ? `<div style="display:flex;justify-content:space-between;margin-bottom:8px;"><span style="color:#c53030;font-weight:600;">📝 Reason:</span> <b>${extras.outageReason}</b></div>` : ''}
                ${extras.outageSla ? `<div style="display:flex;justify-content:space-between;margin-bottom:8px;"><span style="color:#c53030;font-weight:600;">⏱️ SLA:</span> <b>${extras.outageSla}</b></div>` : ''}
                ${extras.outageDown ? `<div style="display:flex;justify-content:space-between;"><span style="color:#c53030;font-weight:600;">🕒 Down time:</span> <b>${extras.outageDown}</b></div>` : ''}
            </div>`;
        } else if (extras.outages === 'Unknown') {
            outageHtml = `<span class="pill pill-danger" style="align-self: flex-end;" title="${extras.outageProblem || ''}">Unknown</span>`;
        } else {
            outageHtml = `<span class="pill pill-success" style="align-self: flex-end;">Up</span>`;
        }

        var I = extras.info || {};
        var yn = function(v) { return v === true ? '<span class="pill pill-danger">YES</span>' : (v === false ? '<span class="pill pill-success">NO</span>' : '<span class="data-value">N/A</span>'); };
        var subHtml = `
            <div class="data-row"><span class="data-label">Offer</span><span class="data-value">${I.offer || 'N/A'}</span></div>
            <div class="data-row"><span class="data-label">Activation Date</span><span class="data-value">${I.activation || 'N/A'}</span></div>
            <div class="data-row"><span class="data-label">Payment / Type</span><span class="data-value">${I.payment || 'N/A'} / ${I.commercial || 'N/A'}</span></div>
            <div class="data-row"><span class="data-label">Balance (EGP)</span><span class="data-value">${I.balance !== undefined ? I.balance : 'N/A'}</span></div>
            <div class="data-row"><span class="data-label">Line Expiry</span><span class="data-value">${I.expiry || 'N/A'}</span></div>
            <div class="data-row"><span class="data-label">Red list</span>${yn(I.redlist)}</div>
            <div class="data-row"><span class="data-label">Black list</span>${yn(I.blacklist)}</div>
            <div class="data-row" style="align-items:flex-start;flex-direction:column;"><span class="data-label">Active offers</span><span class="data-value" style="font-size:13px;">${(I.offers && I.offers.length) ? I.offers.join(' • ') : 'N/A'}</span></div>`;
        var bd = I.breakdown || null;
        var insightsHtml = `
            <div class="data-row"><span class="data-label">Configured Speed</span><span class="data-value">${extras.configuredSpeed || 'N/A'}</span></div>
            <div class="data-row"><span class="data-label">Congestion</span><span class="data-value">${extras.congestion || 'N/A'}${extras.congestionDate ? ' (' + extras.congestionDate + ')' : ''}</span></div>
            <div class="data-row"><span class="data-label">Local Loop</span><span class="data-value">${extras.localLoop || 'N/A'}</span></div>
            <div class="data-row"><span class="data-label">Top apps</span><span class="data-value" style="font-size:13px;">${(I.topApps && I.topApps.length) ? I.topApps.join(' • ') : 'N/A'}</span></div>
            ${bd ? `<div class="data-row"><span class="data-label">Usage mix</span><span class="data-value" style="font-size:13px;">Social ${bd.Social_Percentage}% • Video ${bd.Streaming_Video_Percentage}% • Web ${bd.Web_Percentage}% • Gaming ${bd.Gaming_Percentage}%</span></div>` : ''}`;

        var logsHtml = "";
        var L = extras.logs;
        if (!L || L.error) {
            logsHtml = `<div class="data-row"><span class="data-label">Status</span><span class="pill pill-danger">Unavailable ${L && L.error ? "(" + L.error + ")" : ""}</span></div>`;
        } else if (L.fallback) {
            logsHtml = `<div class="data-row"><span class="data-label">Last log</span><span class="pill ${L.lastAccept ? "pill-success" : "pill-danger"}">${L.lastAccept ? "ACCEPT" : "REJECT"}</span></div><div class="data-row"><span class="data-label">Date</span><span class="data-value">${L.lastDate || "N/A"}</span></div>`;
        } else {
            logsHtml = `<div class="data-row"><span class="data-label">Accept / Reject</span><span class="data-value">${L.accept} / ${L.reject} (of ${L.total})</span></div>` +
                (L.lastReject ? `<div class="data-row"><span class="data-label">Last reject</span><span class="data-value" style="color:#c53030;">${L.lastReject}</span></div>` : "") +
                `<div style="overflow-x:auto;margin-top:8px;"><table style="width:100%;font-size:12px;border-collapse:collapse;text-align:left;"><tr><th>Date</th><th>Time</th><th>Status</th><th>Reason</th><th>BRAS</th></tr>` +
                L.rows.map(function(r) { return `<tr><td>${r.authenticationDate || ""}</td><td>${r.authenticationTime || ""}</td><td style="color:${r.AuthenticationStatus === "ACCEPT" ? "#2f855a" : "#c53030"};">${r.AuthenticationStatus || ""}</td><td>${r.RejectReason || ""}</td><td>${r.BRASIP || ""}</td></tr>`; }).join("") +
                `</table></div>`;
        }

        var portDetailsHtml = `
            <div class="data-row"><span class="data-label">Shelf / Slot / Port</span><span class="data-value">${sa.SHELF || 'N/A'} / ${sa.DATA_SLOT || 'N/A'} / ${sa.DATA_PORT || 'N/A'}</span></div>
            <div class="data-row"><span class="data-label">Admin Status</span><span class="data-value">${extras.adminStatus}</span></div>
            <div class="data-row"><span class="data-label">Operational Status</span><span class="data-value">${extras.opStatus}</span></div>
            <div class="data-row"><span class="data-label">Attainable Speed</span><span class="data-value">${extras.attainable}</span></div>
            <div class="data-row"><span class="data-label">Operational Speed</span><span class="data-value">${extras.operational}</span></div>
            <div class="data-row"><span class="data-label">Cabin Code</span><span class="data-value">${extras.cabinCode}</span></div>
            <div class="data-row"><span class="data-label">POP type</span><span class="data-value">${extras.popType}</span></div>
            <div class="data-row"><span class="data-label">Card type</span><span class="data-value">${extras.cardType}</span></div>
            <div class="data-row"><span class="data-label">Port No</span><span class="data-value">${extras.portNo}</span></div>
            <div class="data-row"><span class="data-label">Frame</span><span class="data-value">${extras.frame}</span></div>`;

        win.document.open();
        win.document.write(`
            <!DOCTYPE html>
            <html dir="ltr"><head>
                <meta charset="UTF-8">
                <title>Profile - ${number}</title>
                <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;600;700;800&display=swap" rel="stylesheet">
                <style>
                    :root { --primary: #6a1b9a; --primary-light: #9c27b0; --success: #10b981; --danger: #ef4444; --bg: #f8fafc; --card-bg: #ffffff; --text: #1e293b; --text-muted: #64748b; }
                    * { box-sizing: border-box; margin: 0; padding: 0; }
                    body { font-family: 'Inter', sans-serif; background-color: var(--bg); color: var(--text); padding: 40px 20px; }
                    .container { max-width: 1200px; margin: 0 auto; }
                    .header { background: linear-gradient(135deg, var(--primary) 0%, var(--primary-light) 100%); border-radius: 16px; padding: 30px 40px; color: white; display: flex; justify-content: space-between; align-items: center; box-shadow: 0 10px 25px rgba(106,27,154,0.2); margin-bottom: 30px; position: relative; overflow: hidden; }
                    .header::before { content: ''; position: absolute; top: -50px; right: -50px; width: 200px; height: 200px; background: rgba(255,255,255,0.1); border-radius: 50%; }
                    .header-info h1 { font-size: 32px; font-weight: 800; margin-bottom: 5px; letter-spacing: -0.5px; }
                    .header-info p { font-size: 15px; color: rgba(255,255,255,0.9); font-weight: 400; display: flex; gap: 15px; }
                    .status-badge { background: rgba(255,255,255,0.2); backdrop-filter: blur(10px); padding: 10px 25px; border-radius: 30px; font-weight: 700; font-size: 16px; display: inline-flex; align-items: center; gap: 8px; border: 1px solid rgba(255,255,255,0.3); }
                    .grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(320px, 1fr)); gap: 24px; margin-bottom: 24px; }
                    .card { background: var(--card-bg); border-radius: 16px; padding: 24px; box-shadow: 0 4px 6px -1px rgba(0,0,0,0.05), 0 2px 4px -1px rgba(0,0,0,0.03); border: 1px solid #e2e8f0; transition: transform 0.2s ease; }
                    .card:hover { transform: translateY(-2px); box-shadow: 0 10px 15px -3px rgba(0,0,0,0.1); }
                    .card-title { font-size: 18px; font-weight: 700; color: var(--text); margin-bottom: 20px; padding-bottom: 12px; border-bottom: 2px solid #f1f5f9; display: flex; align-items: center; gap: 10px; }
                    .card-title span { font-size: 22px; }
                    .data-row { display: flex; justify-content: space-between; align-items: center; padding: 12px 0; border-bottom: 1px dashed #e2e8f0; font-size: 14.5px; }
                    .data-row:last-child { border-bottom: none; padding-bottom: 0; }
                    .data-label { color: var(--text-muted); font-weight: 500; }
                    .data-value { font-weight: 700; color: var(--text); text-align: right; }
                    .pill { padding: 6px 14px; border-radius: 20px; font-size: 12px; font-weight: 700; letter-spacing: 0.3px; text-transform: uppercase; display: inline-block; }
                    .pill-success { background: #d1fae5; color: var(--success); }
                    .pill-danger { background: #fee2e2; color: var(--danger); }
                    .full-width { grid-column: 1 / -1; }
                    .agent-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(140px, 1fr)); gap: 15px; }
                    .agent-item { background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 12px; padding: 16px; text-align: center; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 8px; }
                    .agent-item span { font-size: 13px; color: var(--text-muted); font-weight: 600; }
                    .agent-item .icon { font-size: 24px; margin-bottom: 5px; }
                </style>
            </head><body>
                <div class="container">
                    <div class="header">
                        <div class="header-info">
                            <h1>${number}</h1>
                            <p><span>📦 ${sa.PACKAGE_NAME || 'N/A'}</span> <span>🆔 Account: ${accountNo}</span></p>
                        </div>
                        <div class="status-badge">${subStatus === 'Active' ? '🟢' : '🔴'} ${subStatus}</div>
                    </div>
                    <div class="grid">
                        <div class="card"><div class="card-title"><span>ℹ️</span> Basic Information</div>
                            <div class="data-row"><span class="data-label">Account No.</span><span class="data-value" style="color:var(--primary);">${accountNo}</span></div>
                            <div class="data-row"><span class="data-label">First Name</span><span class="data-value">${(extras.info && extras.info.firstName) || 'N/A'}</span></div>
                            <div class="data-row"><span class="data-label">Service Type</span><span class="data-value">${type}</span></div>
                            <div class="data-row"><span class="data-label">Usage</span><span class="data-value">${extras.usage}</span></div>
                            <div class="data-row"><span class="data-label">Contracted Speed</span><span class="data-value">${sa.ContractedSpeed || 'N/A'}</span></div>
                            <div class="data-row"><span class="data-label">Port Status</span><span class="pill ${extras.portStatus.includes('UP') || extras.portStatus.includes('Enabled') ? 'pill-success' : 'pill-danger'}">${extras.portStatus}</span></div>
                        </div>
                        <div class="card"><div class="card-title"><span>🧾</span> Subscription & Line</div>${subHtml}</div>
                        <div class="card"><div class="card-title"><span>📊</span> Line & Usage Insights</div>${insightsHtml}</div>
                        <div class="card"><div class="card-title"><span>📜</span> NST Session Logs</div>${logsHtml}</div>
                        <div class="card"><div class="card-title"><span>🖥️</span> Resources & Tickets</div>
                            ${resourceSectionHtml}
                            <div class="data-row" style="align-items:flex-start;flex-direction:column;"><span class="data-label" style="margin-bottom:10px;">TTS Ticket</span>${ttsHtml}</div>
                            <div class="data-row" style="align-items:flex-start;flex-direction:column;"><span class="data-label" style="margin-bottom:10px;">Outage</span>${outageHtml}</div>
                        </div>
                        <div class="card"><div class="card-title"><span>🔌</span> Port Details</div>${portDetailsHtml}</div>
                    </div>
                    <div class="card full-width"><div class="card-title"><span>🎧</span> Agent Assistant</div>
                        <div class="agent-grid">
                            <div class="agent-item"><span class="icon">⏳</span><span>Free resources</span> <b class="pill ${freeRes === 'Available' ? 'pill-success' : 'pill-danger'}">${freeRes}</b></div>
                            <div class="agent-item"><span class="icon">👤</span><span>Subscriber status</span> <b class="pill ${subStatus === 'Active' ? 'pill-success' : 'pill-danger'}">${subStatus}</b></div>
                            <div class="agent-item"><span class="icon">🎁</span><span>Offer status</span> <b class="pill ${offerStatus === 'Active' ? 'pill-success' : 'pill-danger'}">${offerStatus}</b></div>
                            <div class="agent-item"><span class="icon">🧾</span><span>TE billing</span> <b class="pill ${billing === 'Paid' ? 'pill-success' : 'pill-danger'}">${billing}</b></div>
                            <div class="agent-item"><span class="icon">🌐</span><span>OM</span> <b class="pill ${om === 'No' ? 'pill-success' : 'pill-danger'}">${om}</b></div>
                        </div>
                    </div>
                    <div style="text-align:center;margin-top:40px;color:var(--text-muted);font-size:13px;font-weight:600;opacity:0.8;">Developed By Anas Wael @2026</div>
                </div>
            </body></html>`);
        win.document.close();
    }

    // ==========================================
    // 11. Fast handler (with duplicate prevention)
    // ==========================================
    async function fetchAndOpen(number, type, mode, btnElement, targetWin) {
        if (mode === 'normal') { openSingleTab(number, type); return; }

        if (activeFetches[number]) {
            if (targetWin && !targetWin.closed) {
                try { targetWin.document.body.innerHTML = '<h2 style="text-align:center;padding:60px;font-family:Inter,sans-serif;color:#6a1b9a;">⏳ Already fetching ' + number + '...</h2>'; } catch(e) {}
            }
            return;
        }
        activeFetches[number] = true;

        var originalText = btnElement.textContent;
        var updateStatus = function(msg) {
            if (targetWin && !targetWin.closed) {
                try { var s = targetWin.document.getElementById('status'); if (s) s.innerText = msg; } catch(e) {}
            }
        };

        try {
            btnElement.disabled = true;
            btnElement.textContent = "⏳";
            note("Loading " + number + "...", null, true);
            updateStatus("Fetching captcha...");

            var data = await fetchMainData(number, type, function(attempt, err) {
                if (attempt >= 2) {
                    note("Attempt " + attempt + " failed for " + number + " (" + err + "). Retrying...", "warn", true);
                }
                updateStatus("Attempt " + (attempt + 1) + "/5 — retrying...");
            });

            if (data.error) {
                if (targetWin && !targetWin.closed) targetWin.close();
                alert("Error fetching " + number + ":\n\n" + data.error);
                return;
            }
            var sa = data.ServiceActivation || {};
            var ivr = data.IVR || {};
            var transId = data.TransactionNumber;

            updateStatus("Loading details...");
            var extras = await fetchExtras(number, type, transId, sa, data);
            extras.freeRes = findValue(data, "FreeResources") || "Available";
            extras.offerStatus = findValue(data, "OfferStatus") || "Active";
            extras.billing = findValue(data, "TE_Billing") || findValue(data, "BillingStatus") || "Paid";
            extras.om = findValue(data, "OM_Ticket") || "No";

            openFastProfile(number, type, sa, ivr, extras, targetWin);
            note("");
        } catch (err) {
            if (targetWin && !targetWin.closed) targetWin.close();
            alert('Fast error: ' + (err && err.message));
        } finally {
            activeFetches[number] = false;
            btnElement.disabled = false;
            btnElement.textContent = originalText;
        }
    }

    // ==========================================
    // 12. Debug helper
    // ==========================================
    window.__C360X__.debugFetch = async function() {
        console.log("=== C360X Debug ===");
        var t0 = Date.now();
        try {
            var res = await fetchWithTimeout("https://customer360.te.eg/api/captcha/gen", { credentials: "include" }, 15000);
            var dur = Date.now() - t0;
            console.log("✅ /captcha/gen responded in " + dur + "ms (status " + res.status + ")");
            var data = await res.json();
            console.log("Response shape:", {
                hasId: !!data.Id,
                bgLength: (data.BackgroundImage || "").length,
                bgPrefix: String(data.BackgroundImage || "").substring(0, 60),
                slLength: (data.SliderImage || "").length
            });
            return true;
        } catch(e) {
            console.error("❌ Failed after " + (Date.now()-t0) + "ms: " + e.message);
            return false;
        }
    };

    // ==========================================
    // 13. UI Injection
    // ==========================================
    function injectUI() {
        if (document.getElementById("c360x-trigger")) return true;
        var adv = document.querySelector('.advanced-search[data-bs-target="#advanced-search"]');
        if (!adv) return false;

        var btn = document.createElement("button");
        btn.className = "c360x-trigger";
        btn.id = "c360x-trigger";
        btn.innerHTML = `<svg viewBox="0 0 24 24" fill="none"><path d="M4 5.5h10M4 12h16M4 18.5h7" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"/><circle cx="18.5" cy="5.5" r="2.6" stroke="currentColor" stroke-width="1.9"/><circle cx="14.5" cy="18.5" r="2.6" stroke="currentColor" stroke-width="1.9"/></svg><span class="c360x-label">Multi Search</span><span class="c360x-pill" id="c360x-pill">0</span>`;
        adv.parentNode.insertBefore(btn, adv.nextSibling);

        var modal = document.createElement("div");
        modal.id = "c360x-modal";
        modal.innerHTML = `
            <div class="c360x-backdrop" data-close="1"></div>
            <div class="c360x-panel" style="width: 98vw; max-width: 1800px; display: flex; flex-direction: column;">
                <div class="c360x-head">
                    <div><h3>Multi Search</h3><p>Fast Data Fetching & Full Details.</p></div>
                    <button class="c360x-x" data-close="1">&times;</button>
                </div>
                <div class="c360x-body" style="flex: 1; overflow-y: auto;">
                    <div style="background:#f4eef7;padding:15px;border-radius:8px;display:flex;gap:10px;margin-bottom:20px;align-items:center;">
                        <span style="font-weight:bold;color:#702283;">⚡ Quick Search:</span>
                        <input type="text" id="c360x-quick-input" placeholder="Enter number..." style="flex:1;padding:10px;border:1px solid #702283;border-radius:4px;font-size:14px;outline:none;">
                        <select id="c360x-quick-type" style="padding:10px;border:1px solid #702283;border-radius:4px;">
                            <option value="FBB">FBB</option><option value="VOICE">Voice</option><option value="MOB">Mobile</option>
                        </select>
                        <button class="c360x-btn primary" id="c360x-quick-btn" style="background:#702283;padding:0 20px;height:40px;">Instant Fetch 🚀</button>
                    </div>
                    <label class="c360x-label">Bulk Numbers:</label>
                    <textarea id="c360x-input" placeholder="01012345678&#10;01123456789"></textarea>
                    <div class="c360x-row" style="justify-content:space-between;">
                        <div class="c360x-types" id="c360x-types">
                            <button data-type="FBB" class="active">FBB</button>
                            <button data-type="VOICE">Voice</button>
                            <button data-type="MOB">Mobile</button>
                        </div>
                        <div class="c360x-actions" style="display:flex;gap:10px;">
                            <button class="c360x-btn primary" id="c360x-add">Add to list</button>
                            <button class="c360x-btn ghost" id="c360x-clear">Clear List</button>
                        </div>
                    </div>
                    <div class="c360x-list-head" style="display:flex;justify-content:space-between;align-items:center;margin-top:15px;">
                        <span style="font-weight:bold;color:#555;">List (<span id="c360x-count">0</span>)</span>
                        <div style="display:flex;gap:8px;">
                            <button class="c360x-btn ghost" id="c360x-selectall" style="height:26px;font-size:12px;padding:0 10px;">Select All</button>
                            <button class="c360x-btn ghost" id="c360x-deselectall" style="height:26px;font-size:12px;padding:0 10px;">Deselect All</button>
                        </div>
                    </div>
                    <div class="c360x-list" id="c360x-list" style="margin-top:8px;"></div>
                    <div class="c360x-row" style="margin-top:20px;border-top:1px solid #e5e7eb;padding-top:20px;display:flex;gap:10px;">
                        <button class="c360x-btn primary" id="c360x-fetch-all" style="flex:1;height:50px;font-size:16px;">Fetch All 🚀</button>
                        <button class="c360x-btn primary" id="c360x-fetch-selected" style="flex:1;height:50px;font-size:16px;background:#702283;">Fetch Selected 🚀</button>
                        <button class="c360x-btn ghost" id="c360x-openselected" style="flex:1;height:50px;font-size:16px;border-color:#0056b3;color:#0056b3;">Open Selected ⚡</button>
                        <button class="c360x-btn ghost" id="c360x-clear-results" style="flex:0.5;height:50px;font-size:16px;border-color:#d9534f;color:#d9534f;">Clear Results 🗑️</button>
                    </div>
                    <div id="c360x-results" style="overflow-x:auto;">
                        <table style="width:100%;border-collapse:collapse;text-align:left;min-width:1300px;">
                            <thead><tr style="background:#f8f9fa;">
                                <th style="padding:10px;border-bottom:2px solid #ddd;">Number</th>
                                <th style="padding:10px;border-bottom:2px solid #ddd;">Account No</th>
                                <th style="padding:10px;border-bottom:2px solid #ddd;">Plan</th>
                                <th style="padding:10px;border-bottom:2px solid #ddd;background:#f4eef7;">Agent Assistant</th>
                                <th style="padding:10px;border-bottom:2px solid #ddd;">Port Status</th>
                                <th style="padding:10px;border-bottom:2px solid #ddd;">Usage (GB)</th>
                                <th style="padding:10px;border-bottom:2px solid #ddd;">Resources</th>
                                <th style="padding:10px;border-bottom:2px solid #ddd;">Attainable</th>
                                <th style="padding:10px;border-bottom:2px solid #ddd;">Operational</th>
                                <th style="padding:10px;border-bottom:2px solid #ddd;">Action</th>
                            </tr></thead>
                            <tbody id="c360x-results-body"></tbody>
                        </table>
                    </div>
                    <div id="c360x-note" hidden style="margin-top:10px;font-weight:bold;text-align:center;font-size:15px;"></div>
                    <div style="text-align:center;margin-top:30px;padding-top:15px;border-top:1px solid #eaeaea;font-size:13px;color:#888;font-weight:600;">Developed By Anas Wael @2026</div>
                </div>
            </div>`;
        document.body.appendChild(modal);

        ui = {
            modal: modal, input: $("#c360x-input", modal), list: $("#c360x-list", modal),
            pill: $("#c360x-pill"), note: $("#c360x-note", modal), results: $("#c360x-results", modal),
            resultsBody: $("#c360x-results-body", modal),
            quickInput: $("#c360x-quick-input", modal), quickType: $("#c360x-quick-type", modal)
        };

        btn.onclick = function () { modal.classList.add("on"); document.body.classList.add("c360x-lock"); render(); };
        $$("[data-close]", modal).forEach(function (el) { el.onclick = function () { modal.classList.remove("on"); document.body.classList.remove("c360x-lock"); }; });

        $$("#c360x-types button").forEach(function (b) {
            b.onclick = function () {
                $$("#c360x-types button").forEach(function (x) { x.classList.remove("active"); });
                b.classList.add("active"); state.type = b.getAttribute("data-type");
            };
        });

        $("#c360x-add").onclick = function () {
            var a = addNumbers(ui.input.value, state.type);
            if (a) { ui.input.value = ""; note("Added " + a + " numbers"); }
        };
        $("#c360x-clear").onclick = function () { state.items = []; persist(); render(); };
        $("#c360x-selectall").onclick = function () { state.items.forEach(function(i) { i.selected = true; }); persist(); render(); };
        $("#c360x-deselectall").onclick = function () { state.items.forEach(function(i) { i.selected = false; }); persist(); render(); };
        $("#c360x-clear-results").onclick = function() { ui.resultsBody.innerHTML = ""; ui.results.style.display = "none"; note("Results cleared."); };

        $("#c360x-quick-btn").onclick = function() {
            var num = digits(ui.quickInput.value);
            var type = ui.quickType.value;
            if (!num) return alert("Please enter a number");

            var win = window.open('', '_blank');
            if (!win) { alert("Popup blocked! Please allow popups for this site."); return; }
            try {
                win.document.write('<!DOCTYPE html><html><head><meta charset="UTF-8"><title>Loading...</title><link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700&display=swap" rel="stylesheet"><style>body{display:flex;justify-content:center;align-items:center;min-height:100vh;margin:0;background:#f8fafc;font-family:Inter,sans-serif;flex-direction:column;}.spinner{width:60px;height:60px;border:5px solid #e2e8f0;border-top:5px solid #6a1b9a;border-radius:50%;animation:spin 1s linear infinite;margin:0 auto 20px auto;}@keyframes spin{0%{transform:rotate(0deg)}100%{transform:rotate(360deg)}}h2{color:#6a1b9a;margin:0 0 10px 0;font-weight:700}.num-badge{color:#0056b3;font-family:monospace;font-size:24px;background:#e6f2ff;padding:4px 12px;border-radius:8px;border:1px solid #cce5ff;}p{color:#f59e0b;font-weight:600;margin:0;font-size:14px;}</style></head><body><div class="spinner"></div><h2>Loading... <span class="num-badge">' + num + '</span></h2><p id="status">Fetching captcha...</p></body></html>');
                win.document.close();
            } catch(e) {}

            var btn = this;
            btn.disabled = true; btn.textContent = "Loading...";
            note("Loading " + num + "...", null, true);

            (async function() {
                var updateStatus = function(msg) {
                    if (win && !win.closed) { try { var s = win.document.getElementById('status'); if (s) s.innerText = msg; } catch(e) {} }
                };
                try {
                    var data = await fetchMainData(num, type, function(attempt, err) {
                        if (attempt >= 2) note("Attempt " + attempt + " failed for " + num + ". Retrying...", "warn", true);
                        updateStatus("Attempt " + (attempt + 1) + "/5 — retrying...");
                    });
                    if (data.error) { if (win && !win.closed) win.close(); note("Error: " + data.error, "warn"); return; }
                    var sa = data.ServiceActivation || {};
                    var ivr = data.IVR || {};
                    var transId = data.TransactionNumber;

                    updateStatus("Loading details...");
                    var extras = await fetchExtras(num, type, transId, sa, data);
                    extras.freeRes = findValue(data, "FreeResources") || "Available";
                    extras.offerStatus = findValue(data, "OfferStatus") || "Active";
                    extras.billing = findValue(data, "TE_Billing") || findValue(data, "BillingStatus") || "Paid";
                    extras.om = findValue(data, "OM_Ticket") || "No";

                    openFastProfile(num, type, sa, ivr, extras, win);
                    ui.quickInput.value = "";
                    note("Done!");
                } catch(err) {
                    if (win && !win.closed) win.close();
                    alert("Quick fetch error: " + (err && err.message));
                } finally {
                    btn.disabled = false; btn.textContent = "Instant Fetch 🚀";
                }
            })();
        };

        $("#c360x-openselected").onclick = async function() {
            var selected = state.items.filter(function(i) { return i.selected; });
            if (!selected.length) return alert("Please select at least one number first.");
            var btn = this;
            btn.disabled = true; btn.textContent = "Opening...";
            var originalText = "Open Selected ⚡";

            for (var i = 0; i < selected.length; i++) {
                var item = selected[i];
                var win = window.open('', '_blank');
                if (!win) { alert("Popup Blocked!"); break; }
                win.document.open();
                win.document.write(`<!DOCTYPE html><html dir="ltr"><head><meta charset="UTF-8"><title>Loading...</title><link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700&display=swap" rel="stylesheet"><style>body{display:flex;justify-content:center;align-items:center;min-height:100vh;margin:0;background:#f8fafc;font-family:Inter,sans-serif;flex-direction:column;}.spinner{width:60px;height:60px;border:5px solid #e2e8f0;border-top:5px solid #6a1b9a;border-radius:50%;animation:spin 1s linear infinite;margin:0 auto 20px auto;}@keyframes spin{0%{transform:rotate(0deg)}100%{transform:rotate(360deg)}}h2{color:#6a1b9a;margin:0 0 10px 0;font-weight:700;display:flex;align-items:center;gap:8px}.num-badge{color:#0056b3;font-family:monospace;font-size:24px;background:#e6f2ff;padding:4px 12px;border-radius:8px;border:1px solid #cce5ff;}p{color:#f59e0b;font-weight:600;margin:0;font-size:14px;}</style></head><body><div class="spinner"></div><h2>Loading... <span class="num-badge">${item.n}</span></h2><p id="status">Attempt 1...</p></body></html>`);
                win.document.close();

                var data = await fetchMainData(item.n, item.t, function(attempt, err) {
                    if (attempt >= 2 && win && !win.closed) { var s = win.document.getElementById('status'); if (s) s.innerText = `Attempt ${attempt} failed. Retrying...`; }
                });
                if (data.error) { win.close(); note("Failed to fetch " + item.n + ". Tab closed.", "warn"); continue; }

                var sa = data.ServiceActivation || {};
                var ivr = data.IVR || {};
                var transId = data.TransactionNumber;
                var extras = await fetchExtras(item.n, item.t, transId, sa, data);
                extras.freeRes = findValue(data, "FreeResources") || "Available";
                extras.offerStatus = findValue(data, "OfferStatus") || "Active";
                extras.billing = findValue(data, "TE_Billing") || findValue(data, "BillingStatus") || "Paid";
                extras.om = findValue(data, "OM_Ticket") || "No";

                openFastProfile(item.n, item.t, sa, ivr, extras, win);
                await new Promise(r => setTimeout(r, 500));
            }
            btn.disabled = false; btn.textContent = originalText;
            note("Done opening profiles! ✅");
        };

        async function executeFetch(itemsToFetch) {
            if (!itemsToFetch.length) return alert("No numbers to fetch!");
            isFetching = true;
            ui.results.style.display = "block";
            ui.resultsBody.innerHTML = "";

            var btnAll = $("#c360x-fetch-all");
            var btnSel = $("#c360x-fetch-selected");
            btnAll.disabled = false; btnSel.disabled = false;
            btnAll.textContent = "⏹️ Stop"; btnAll.style.background = "#d9534f";
            btnSel.textContent = "⏹️ Stop"; btnSel.style.background = "#d9534f";
            var stopFetch = function() { isFetching = false; };
            btnAll.onclick = stopFetch; btnSel.onclick = stopFetch;

            for (var i = 0; i < itemsToFetch.length; i++) {
                if (!isFetching) break;
                var item = itemsToFetch[i];
                note("Processing " + item.n + " (" + (i+1) + "/" + itemsToFetch.length + ")...", null, true);

                var data = await fetchMainData(item.n, item.t, function(attempt, err) {
                    if (attempt >= 2) note("Attempt " + attempt + " failed for " + item.n + " (" + err + "). Retrying...", "warn", true);
                });

                var tr = document.createElement("tr");
                tr.style.borderBottom = "1px solid #eee";
                if (data.error) {
                    tr.innerHTML = `<td style="padding:10px;"><b>${item.n}</b></td><td colspan="9" class="status-error" style="padding:10px;">Error: ${data.error}</td>`;
                } else {
                    var sa = data.ServiceActivation || {};
                    var ivr = data.IVR || {};
                    var transId = data.TransactionNumber;
                    note("Loading details for " + item.n + "...", null, true);
                    var extras = await fetchExtras(item.n, item.t, transId, sa, data);
                    var freeRes = findValue(data, "FreeResources") || "Available";
                    var offerStatus = findValue(data, "OfferStatus") || "Active";
                    var billing = findValue(data, "TE_Billing") || findValue(data, "BillingStatus") || "Paid";
                    var om = findValue(data, "OM_Ticket") || "No";
                    var subStatus = ivr.SubscriberStatus || "N/A";
                    extras.freeRes = freeRes; extras.offerStatus = offerStatus; extras.billing = billing; extras.om = om;

                    var portStatusColor = (extras.portStatus.includes("UP") || extras.portStatus.includes("Enabled")) ? "#28a745" : "#d9534f";
                    var ttsDisplay = extras.tts === 'Yes' ? `Yes (${extras.ttsId})` : 'No';
                    var ttsColor = extras.tts === 'No' ? '#28a745' : '#d9534f';
                    var outageDisplay = extras.outages === 'Down' ? `Down (${extras.outageId})` : (extras.outages === 'Unknown' ? 'Unknown' : 'Up');

                    var resourceHtml = extras.serialNo ? `<span style="color:#28a745;font-weight:bold;font-size:14px;">YES</span><br><span style="font-size:13px;color:#333;font-family:monospace;font-weight:bold;">${extras.serialNo}</span><br><span style="font-size:12px;color:#702283;font-weight:bold;">${extras.financialStatus || 'N/A'}</span>` : `<span style="color:#d9534f;font-weight:bold;font-size:14px;">NO</span>`;

                    var agentAssistantHtml = `<div style="font-size:12px;display:flex;flex-direction:column;gap:6px;background:#fdfdfd;padding:8px;border-radius:8px;border:1px solid #eaeaea;width:190px;">
                        <div style="display:flex;justify-content:space-between;"><span>Free resources:</span> <b style="color:${freeRes === 'Available' ? '#28a745' : '#d9534f'}">${freeRes}</b></div>
                        <div style="display:flex;justify-content:space-between;"><span>Subscriber status:</span> <b style="color:${subStatus === 'Active' ? '#28a745' : '#d9534f'}">${subStatus}</b></div>
                        <div style="display:flex;justify-content:space-between;"><span>Offer status:</span> <b style="color:${offerStatus === 'Active' ? '#28a745' : '#d9534f'}">${offerStatus}</b></div>
                        <div style="display:flex;justify-content:space-between;"><span>Outage:</span> <b style="color:${extras.outages === 'Up' ? '#28a745' : '#d9534f'}">${outageDisplay}</b></div>
                        <div style="display:flex;justify-content:space-between;"><span>TE billing:</span> <b style="color:${billing === 'Paid' ? '#28a745' : '#d9534f'}">${billing}</b></div>
                        <div style="display:flex;justify-content:space-between;"><span>TTS ticket:</span> <b style="color:${ttsColor}">${ttsDisplay}</b></div>
                        <div style="display:flex;justify-content:space-between;"><span>OM:</span> <b style="color:${om === 'No' ? '#28a745' : '#d9534f'}">${om}</b></div>
                    </div>`;

                    var accountNo = sa.ACCOUNT_NO || findValue(sa, "AccountNo") || "N/A";
                    tr.innerHTML = `
                        <td style="padding:10px;"><b style="font-size:15px;font-family:monospace;">${item.n}</b></td>
                        <td style="padding:10px;font-weight:bold;color:#0056b3;font-size:14px;">${accountNo}</td>
                        <td style="padding:10px;"><div style="font-weight:bold;color:#333;font-size:14px;">${sa.PACKAGE_NAME || "N/A"}</div></td>
                        <td style="padding:10px;">${agentAssistantHtml}</td>
                        <td style="padding:10px;color:${portStatusColor};font-weight:bold;font-size:13px;">${extras.portStatus}</td>
                        <td style="padding:10px;font-size:14px;">${extras.usage}</td>
                        <td style="padding:10px;font-size:14px;">${resourceHtml}</td>
                        <td style="padding:10px;font-size:14px;font-weight:bold;color:#0056b3;">${extras.attainable}</td>
                        <td style="padding:10px;font-size:14px;font-weight:bold;color:#0056b3;">${extras.operational}</td>
                        <td style="padding:10px;"></td>`;

                    var btnOpenRow = document.createElement("button");
                    btnOpenRow.className = "c360x-btn ghost";
                    btnOpenRow.style.cssText = "height:30px;font-size:12px;color:#28a745;border-color:#c3e6cb;background:#d4edda;font-weight:bold;";
                    btnOpenRow.textContent = "Fast View ⚡";
                    btnOpenRow.onclick = function() {
                        var win = window.open('', '_blank');
                        if (!win) { alert("Popup blocked!"); return; }
                        try { win.document.write('<!DOCTYPE html><html><body style="font-family:Inter,sans-serif;text-align:center;padding:80px;"><h2 style="color:#6a1b9a;">⏳ Loading ' + item.n + '...</h2></body></html>'); win.document.close(); } catch(e) {}
                        openFastProfile(item.n, item.t, sa, ivr, extras, win);
                    };
                    tr.lastElementChild.appendChild(btnOpenRow);
                }
                ui.resultsBody.appendChild(tr);
            }

            isFetching = false;
            note("Process stopped / Done ✅");
            btnAll.textContent = "Fetch All 🚀"; btnAll.style.background = ""; btnAll.onclick = function() { executeFetch(state.items); };
            btnSel.textContent = "Fetch Selected 🚀"; btnSel.style.background = ""; btnSel.onclick = function() { executeFetch(state.items.filter(function(i) { return i.selected; })); };
        }

        $("#c360x-fetch-all").onclick = function() { executeFetch(state.items); };
        $("#c360x-fetch-selected").onclick = function() { executeFetch(state.items.filter(function(i) { return i.selected; })); };
        return true;
    }

    // ==========================================
    // 14. Boot
    // ==========================================
    function bootDeepLink() {
        var target = { n: "", t: "" };
        var raw = String(location.hash || "").replace(/^#/, "");
        if (raw) {
            raw.split("&").forEach(function (pair) {
                var eq = pair.indexOf("=");
                var key = eq < 0 ? pair : pair.slice(0, eq);
                var value = eq < 0 ? "" : decodeURIComponent(pair.slice(eq + 1));
                if (key === "c360") target.n = digits(value);
                if (key === "t") target.t = String(value).toUpperCase();
            });
        }
        if (target.n.length < 4) return;
        var attempts = 0;
        var timer = setInterval(function () {
            var input = document.getElementById("txt_customerNumber");
            var icon = document.querySelector('span[ng-click*="Search"]');
            if (input && icon) {
                clearInterval(timer);
                setTimeout(function () {
                    var allT = document.querySelectorAll('.ServiceNumberType');
                    for (var i = 0; i < allT.length; i++) allT[i].classList.remove('active');
                    var active = document.querySelector('.ServiceNumberType[data-Type="' + target.t + '"]');
                    if (active) active.classList.add('active');
                    try {
                        if (window.angular) {
                            var bodyScope = window.angular.element(document.body).scope();
                            if (bodyScope) bodyScope.$apply(function() { bodyScope.Type = target.t; });
                        }
                    } catch (e) {}
                    input.value = target.n;
                    input.dispatchEvent(new Event("input", { bubbles: true }));
                    setTimeout(function() { icon.click(); }, 300);
                }, 150);
            } else if (++attempts > 300) { clearInterval(timer); }
        }, 50);
    }

    function boot() {
        var tries = 0;
        var t = setInterval(function () {
            if (injectUI()) { clearInterval(t); loadState(); render(); bootDeepLink(); }
            if (++tries > 300) clearInterval(t);
        }, 100);
    }

    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
    else boot();
})();
