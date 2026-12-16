var e = Uint8Array.of(19, 167, 76, 144, 46, 209, 88, 107, 240, 51, 140, 25, 228, 114, 13, 171),
  t = ["localhost", "127.0.0.1", "::1", "[::1]"],
  n = ["money3d.ru", "www.money3d.ru"],
  r = ["poki.com", "poki-gdn.com", "poki.io", "poki.dev", "poki-cdn.com"],
  o = ["yandex.ru", "yandex.com", "yandex.com.tr", "yandex.by", "yandex.kz", "yandex.uz", "yandex.az", "yandex.co.il", "yandex.com.am", "yandex.com.ge", "yandex.ee", "yandex.fr", "yandex.lt", "yandex.lv", "yandex.md", "yandex.tj", "yandex.tm", "yandex.kg", "yandex.ua", "yandex.net", "playhop.com"],
  a = ["crazygames.com", "crazygames.io"];

function i(e, t) {
  return e === t || e.length > t.length + 1 && e.endsWith("." + t)
}

function s(e, s) {
  if ("android" === s) return !0;
  if (!(e = String(e || "").toLowerCase())) return !1;
  if ("playables" === s || "playgama" === s || "gamepush" === s || "vk" === s || "pikabu" === s) return !0;
  if (t.indexOf(e) >= 0) return !0;
  if ("poki" === s) {
    for (let t = 0; t < r.length; t++)
      if (i(e, r[t])) return !0;
    return !1
  }
  if ("yandex" === s) {
    for (let t = 0; t < o.length; t++)
      if (i(e, o[t])) return !0;
    return !1
  }
  if ("crazygames" === s) {
    for (let t = 0; t < a.length; t++)
      if (i(e, a[t])) return !0;
    return !1
  }
  return n.indexOf(e) >= 0
}

function c(e, t) {
  const n = t || "yandex";
  if ("android" === n) return !0;
  const r = null == e ? function() {
    const e = [];
    let t = !1;
    try {
      const t = String(location.hostname || "").replace(/\.+$/, "").toLowerCase();
      t && e.push(t)
    } catch (n) {}
    try {
      t = window.top !== window.self
    } catch (n) {
      t = !0
    }
    if (!t) return e;
    try {
      const t = location.ancestorOrigins;
      if (t)
        for (let r = 0; r < t.length; r++) try {
          e.push(new URL(t[r]).hostname.toLowerCase())
        } catch (n) {}
    } catch (n) {}
    try {
      document.referrer && e.push(new URL(document.referrer).hostname.toLowerCase())
    } catch (n) {}
    return e
  }() : e;
  for (let o = 0; o < r.length; o++)
    if (s(r[o], n)) return !0;
  return !1
}
var u = Uint8Array.of(94, 33, 200, 71, 154, 15, 179, 100, 215, 130, 26, 238, 85, 57, 112, 198),
  l = "localhost,127.0.0.1,::1,[::1]".split(","),
  f = "money3d.ru,www.money3d.ru".split(","),
  d = "poki.com,poki-gdn.com,poki.io,poki.dev,poki-cdn.com".split(","),
  y = "yandex.ru,yandex.com,yandex.com.tr,yandex.by,yandex.kz,yandex.uz,yandex.az,yandex.co.il,yandex.com.am,yandex.com.ge,yandex.ee,yandex.fr,yandex.lt,yandex.lv,yandex.md,yandex.tj,yandex.tm,yandex.kg,yandex.ua,yandex.net,playhop.com".split(","),
  h = "crazygames.com,crazygames.io".split(",");

function p(e, t) {
  if (e === t) return !0;
  const n = t.length;
  if (e.length <= n) return !1;
  if (46 !== e.charCodeAt(e.length - n - 1)) return !1;
  for (let r = 0; r < n; r++)
    if (e.charCodeAt(e.length - n + r) !== t.charCodeAt(r)) return !1;
  return !0
}

function m(e, t) {
  if ("android" === t) return !0;
  if (!(e = String(e || "").toLowerCase())) return !1;
  if ("playables" === t || "playgama" === t || "gamepush" === t || "vk" === t || "pikabu" === t) return !0;
  for (let r = 0; r < l.length; r++)
    if (e === l[r]) return !0;
  const n = "poki" === t ? d : "yandex" === t ? y : "crazygames" === t ? h : null;
  if (!n) {
    for (let t = 0; t < f.length; t++)
      if (e === f[t]) return !0;
    return !1
  }
  for (let r = 0; r < n.length; r++)
    if (p(e, n[r])) return !0;
  return !1
}

function g(e, t) {
  const n = t || "yandex";
  if ("android" === n) return !0;
  const r = null == e ? function() {
    const e = [];
    let t = !1;
    try {
      const t = String(location.hostname || "").replace(/\.+$/, "").toLowerCase();
      t && e.push(t)
    } catch (n) {}
    try {
      t = window.top !== window.self
    } catch (n) {
      t = !0
    }
    if (!t) return e;
    try {
      const t = location.ancestorOrigins;
      if (t)
        for (let r = 0; r < t.length; r++) try {
          e.push(new URL(t[r]).hostname.toLowerCase())
        } catch (n) {}
    } catch (n) {}
    try {
      document.referrer && e.push(new URL(document.referrer).hostname.toLowerCase())
    } catch (n) {}
    return e
  }() : e;
  for (let o = 0; o < r.length; o++)
    if (m(r[o], n)) return !0;
  return !1
}
var w = Uint8Array.of(136, 20, 109, 242, 59, 160, 87, 201, 14, 115, 222, 65, 150, 44, 184, 5),
  x = ["localhost", "127.0.0.1", "::1", "[::1]"],
  k = ["money3d.ru", "www.money3d.ru"],
  b = ["poki.com", "poki-gdn.com", "poki.io", "poki.dev", "poki-cdn.com"],
  v = ["yandex.ru", "yandex.com", "yandex.com.tr", "yandex.by", "yandex.kz", "yandex.uz", "yandex.az", "yandex.co.il", "yandex.com.am", "yandex.com.ge", "yandex.ee", "yandex.fr", "yandex.lt", "yandex.lv", "yandex.md", "yandex.tj", "yandex.tm", "yandex.kg", "yandex.ua", "yandex.net", "playhop.com"],
  L = ["crazygames.com", "crazygames.io"];

function U(e, t) {
  const n = "." + t;
  return e === t || e.length > n.length && e.lastIndexOf(n) === e.length - n.length
}

function R(e, t) {
  if ("android" === t) return !0;
  if (!(e = String(e || "").toLowerCase())) return !1;
  if ("playables" === t || "playgama" === t || "gamepush" === t || "vk" === t || "pikabu" === t) return !0;
  for (let r = 0; r < x.length; r++)
    if (e === x[r]) return !0;
  if ("poki" !== t && "yandex" !== t && "crazygames" !== t) {
    for (let t = 0; t < k.length; t++)
      if (e === k[t]) return !0;
    return !1
  }
  const n = "poki" === t ? b : "yandex" === t ? v : L;
  for (let r = 0; r < n.length; r++)
    if (U(e, n[r])) return !0;
  return !1
}

function z(e, t) {
  const n = t || "yandex";
  if ("android" === n) return !0;
  const r = null == e ? function() {
    const e = [];
    let t = !1;
    try {
      const t = String(location.hostname || "").replace(/\.+$/, "").toLowerCase();
      t && e.push(t)
    } catch (n) {}
    try {
      t = window.top !== window.self
    } catch (n) {
      t = !0
    }
    if (!t) return e;
    try {
      const t = location.ancestorOrigins;
      if (t)
        for (let r = 0; r < t.length; r++) try {
          e.push(new URL(t[r]).hostname.toLowerCase())
        } catch (n) {}
    } catch (n) {}
    try {
      document.referrer && e.push(new URL(document.referrer).hostname.toLowerCase())
    } catch (n) {}
    return e
  }() : e;
  for (let o = 0; o < r.length; o++)
    if (R(r[o], n)) return !0;
  return !1
}
var C = Uint8Array.of(74, 217, 7, 97, 188, 40, 229, 147, 127, 16, 78, 202, 54, 139, 241, 82),
  S = ["localhost", "127.0.0.1", "::1", "[::1]"],
  A = ["money3d.ru", "www.money3d.ru"],
  T = ["poki.com", "poki-gdn.com", "poki.io", "poki.dev", "poki-cdn.com"],
  j = ["yandex.ru", "yandex.com", "yandex.com.tr", "yandex.by", "yandex.kz", "yandex.uz", "yandex.az", "yandex.co.il", "yandex.com.am", "yandex.com.ge", "yandex.ee", "yandex.fr", "yandex.lt", "yandex.lv", "yandex.md", "yandex.tj", "yandex.tm", "yandex.kg", "yandex.ua", "yandex.net", "playhop.com"],
  W = ["crazygames.com", "crazygames.io"];

function E(e, t) {
  return e === t || e.slice(-(t.length + 1)) === "." + t
}

function O(e, t) {
  if ("android" === t) return !0;
  if (!(e = String(e || "").toLowerCase())) return !1;
  if ("playables" === t || "playgama" === t || "gamepush" === t || "vk" === t || "pikabu" === t) return !0;
  for (let o = 0; o < S.length; o++)
    if (S[o] === e) return !0;
  let n = A,
    r = !0;
  "poki" === t ? (n = T, r = !1) : "yandex" === t ? (n = j, r = !1) : "crazygames" === t && (n = W, r = !1);
  for (let o = 0; o < n.length; o++)
    if (r) {
      if (e === n[o]) return !0
    } else if (E(e, n[o])) return !0;
  return !1
}

function _(e, t) {
  const n = t || "yandex";
  if ("android" === n) return !0;
  const r = null == e ? function() {
    const e = [];
    let t = !1;
    try {
      const t = String(location.hostname || "").replace(/\.+$/, "").toLowerCase();
      t && e.push(t)
    } catch (n) {}
    try {
      t = window.top !== window.self
    } catch (n) {
      t = !0
    }
    if (!t) return e;
    try {
      const t = location.ancestorOrigins;
      if (t)
        for (let r = 0; r < t.length; r++) try {
          e.push(new URL(t[r]).hostname.toLowerCase())
        } catch (n) {}
    } catch (n) {}
    try {
      document.referrer && e.push(new URL(document.referrer).hostname.toLowerCase())
    } catch (n) {}
    return e
  }() : e;
  for (let o = 0; o < r.length; o++)
    if (O(r[o], n)) return !0;
  return !1
}

function q(e, t) {
  return (e[t] | e[t + 1] << 8 | e[t + 2] << 16 | e[t + 3] << 24) >>> 0
}

function P(e) {
  let t = 2166136261;
  for (let n = 0; n < e.length; n++) t ^= e[n], t = Math.imul(t, 16777619);
  return t >>> 0
}
async function B(e, t, n, r) {
  const o = e instanceof Uint8Array ? e : new Uint8Array(e);
  if (o.length < 16 || 82 !== o[0] || 83 !== o[1] || 80 !== o[2] || 49 !== o[3]) return null;
  if (q(o, 4) !== n >>> 0) return null;
  const a = q(o, 8),
    i = o[12],
    s = o.subarray(16).slice();
  let c = s;
  if (function(e, t, n) {
      let r = (q(t, 0) ^ n >>> 0) >>> 0;
      0 === r && (r = 1);
      let o = q(t, 4) >>> 0;
      0 === o && (o = 1831565813);
      let a = q(t, 8) >>> 0;
      0 === a && (a = 461845907);
      let i = q(t, 12) >>> 0;
      0 === i && (i = 2654435769);
      for (let s = 0; s < e.length; s++) {
        const t = (r ^ r << 11) >>> 0;
        r = o, o = a, a = i, i = (i ^ i >>> 19 ^ t ^ t >>> 8) >>> 0, e[s] ^= 255 & i
      }
    }(2 & i ? s.subarray(0, Math.min(65536, s.length)) : s, t, n), 1 & i) try {
    const e = await r(s);
    c = e instanceof Uint8Array ? e : new Uint8Array(e)
  } catch (u) {
    return null
  }
  return P(c) !== a ? null : c
}

function M(e) {
  if ("undefined" != typeof window && e) try {
    const t = "rs" + (e >>> 28 & 15).toString(16);
    Object.prototype.hasOwnProperty.call(window, t) || Object.defineProperty(window, t, {
      value: e >>> 0,
      enumerable: !1
    })
  } catch (t) {}
}
async function I(e) {
  if ("function" != typeof DecompressionStream) return null;
  const t = new DecompressionStream("gzip"),
    n = new Blob([e]).stream().pipeThrough(t);
  return new Uint8Array(await new Response(n).arrayBuffer())
}
var $ = null,
  D = 1,
  G = new Map;

function H(e) {
  const t = e instanceof Uint8Array ? e : new Uint8Array(e);
  if ("undefined" == typeof Worker || "function" != typeof DecompressionStream) return I(t);
  let n;
  try {
    n = $ || (($ = new Worker(URL.createObjectURL(new Blob(["self.onmessage=async function(e){var id=e.data.id;try{var ds=new DecompressionStream('gzip');var b=new Blob([e.data.b]).stream().pipeThrough(ds);var u=new Uint8Array(await new Response(b).arrayBuffer());self.postMessage({id:id,u:u},[u.buffer]);}catch(err){self.postMessage({id:id,u:null});}};"], {
      type: "text/javascript"
    })))).onmessage = e => {
      const t = e.data && e.data.id,
        n = G.get(t);
      n && (G.delete(t), n(e.data.u || null))
    }, $)
  } catch (a) {
    return I(t)
  }
  const r = t.slice(),
    o = D++;
  return new Promise(e => {
    G.set(o, n => {
      n && n.length ? e(n) : I(t).then(t => e(t), () => e(null))
    });
    try {
      n.postMessage({
        id: o,
        b: r
      }, [r.buffer])
    } catch (a) {
      G.delete(o), I(t).then(t => e(t), () => e(null))
    }
  })
}

function J(e) {
  const t = e || "yandex";
  return "playables" === t || "playgama" === t || "gamepush" === t || "vk" === t || "pikabu" === t
}
var N = "yandex",
  F = 1375370756,
  K = 2392185627,
  Q = null,
  V = !1,
  X = "undefined" != typeof window && window.fetch ? window.fetch.bind(window) : null;

function Y() {
  if (J(N)) return "Play on the official site";
  let e = "";
  try {
    e = (navigator.language || "").toLowerCase()
  } catch (t) {}
  return e.startsWith("tr") ? "Resmi sitede oynayın" : e.startsWith("es") ? "Juega en el sitio oficial" : e.startsWith("pt") ? "Joga no site oficial" : e.startsWith("de") ? "Spiel auf der offiziellen Seite" : e.startsWith("fr") ? "Joue sur le site officiel" : /^(ru|be|kk|uk)/.test(e) ? "Играйте на официальном сайте" : "Play on the official site"
}

function Z() {
  if (!J(N) && !V) {
    V = !0, Q && Q.fill(0);
    try {
      ! function() {
        if ("undefined" == typeof document) return;
        if (document.getElementById("rs-off")) return;
        const e = document.getElementById("boot");
        if (e) {
          const t = e.querySelector(".bb");
          t && (t.style.display = "none");
          const n = e.querySelector(".bs");
          n && (n.textContent = Y(), n.style.cssText = "max-width:80vw;text-align:center;color:#ffd34d;font:700 18px/1.35 system-ui,sans-serif"), e.classList.remove("done")
        }
        const t = document.createElement("div");
        t.id = "rs-off", t.textContent = Y(), t.style.cssText = "position:fixed;inset:0;z-index:200;display:flex;align-items:center;justify-content:center;background:#151a2b;color:#ffd34d;font:700 22px/1.35 system-ui,sans-serif;text-align:center;padding:24px", document.body && document.body.appendChild(t)
      }()
    } catch (e) {}
  }
}

function ee() {
  return V
}

function te(e) {
  return e ? "string" == typeof e ? e : "function" == typeof URL && e instanceof URL ? e.href : "function" == typeof Request && e instanceof Request ? e.url : "" : ""
}

function ne(e) {
  if (!e) return null;
  let t;
  try {
    t = new URL(e, location.href)
  } catch (n) {
    return null
  }
  return t.origin !== location.origin ? null : function(e) {
    const t = String(e || "").toLowerCase();
    return !(t.endsWith(".pack") || !/\/models\/.+\.(glb|json|webp|png)$/.test(t) && !/\/audio\/.+\.(ogg|m4a|json)$/.test(t) && !/\.wasm$/.test(t))
  }(t.pathname) ? (t.pathname += ".pack", t.href) : null
}

function re(e) {
  const t = String(e || "").split("?")[0].toLowerCase();
  return t.endsWith(".wasm.pack") ? "application/wasm" : t.endsWith(".json.pack") ? "application/json" : t.endsWith(".png.pack") ? "image/png" : t.endsWith(".webp.pack") ? "image/webp" : t.endsWith(".ogg.pack") ? "audio/ogg" : t.endsWith(".m4a.pack") ? "audio/mp4" : t.endsWith(".glb.pack") ? "model/gltf-binary" : "application/octet-stream"
}

function oe() {
  try {
    const e = window.app;
    if (!e || !e.game) return "boot";
    const t = e.game;
    return t.running && "menu" !== t.mode && !e.menu ? "game" : "menu"
  } catch (e) {
    return "?"
  }
}
var ae = [500, 1500, 4e3],
  ie = new Set,
  se = [];

function ce(e, t) {
  const n = () => {
    try {
      const n = window.__rsAh;
      return !(!n || !n.track || (n.track(e, t), 0))
    } catch (n) {
      return !0
    }
  };
  if ((se.length || !n()) && (se.push(n), 1 === se.length)) {
    let e = 0;
    const t = setInterval(() => {
      for (; se.length && se[0]();) se.shift();
      (!se.length || ++e > 60) && (clearInterval(t), se.length = 0)
    }, 2e3)
  }
}

function ue(e) {
  ie.has(e.path + "|" + e.ok) || ie.size > 24 || (ie.add(e.path + "|" + e.ok), ce("fetch_fail", e))
}

function le(e, t) {
  const n = function(e) {
      const t = te(e);
      let n = null;
      try {
        n = new URL(t, location.href)
      } catch (o) {}
      const r = !!n && n.origin === location.origin && "blob:" !== n.protocol && "data:" !== n.protocol;
      return {
        same: r,
        path: n ? (r ? n.pathname : n.host + n.pathname).slice(0, 120) : String(t).split("?")[0].slice(0, 120)
      }
    }(e),
    r = String(t && t.method || ("function" == typeof Request && e instanceof Request ? e.method : "GET")).toUpperCase(),
    o = n.same && "GET" === r && !(t && t.signal) && !("function" == typeof Request && e instanceof Request && e.bodyUsed),
    a = (e, t) => {
      try {
        e && "object" == typeof e && (e.rsUrl = n.path, e.rsStage = oe(), e.rsTries = t)
      } catch (r) {}
      return e
    },
    i = r => {
      let s;
      try {
        s = X(e, t)
      } catch (u) {
        return Promise.reject(a(u, r + 1))
      }
      const c = () => J(N) ? 0 : document.hidden ? 1 : 0;
      return s.then(e => (r > 0 && ue({
        path: n.path,
        stage: oe(),
        tries: r + 1,
        hid: c(),
        on: !1 === navigator.onLine ? 0 : 1,
        ok: 1
      }), e), e => {
        const t = e && "TypeError" === e.name;
        if (o && t && r < ae.length) return (s = ae[r], new Promise(e => {
          let t = !1;
          const n = () => {
              t || (t = !0, clearTimeout(o), removeEventListener("online", n), e())
            },
            r = "undefined" != typeof navigator && !1 === navigator.onLine,
            o = setTimeout(n, r ? Math.max(s, 8e3) : s);
          r && addEventListener("online", () => setTimeout(n, 300), {
            once: !0
          })
        })).then(() => i(r + 1));
        var s;
        if (t) {
          try {
            console.warn("[net] fetch failed", n.path, oe(), "tries", r + 1)
          } catch (u) {}
          ue({
            path: n.path,
            stage: oe(),
            tries: r + 1,
            hid: c(),
            on: !1 === navigator.onLine ? 0 : 1,
            ok: 0
          })
        }
        if (t && "function" == typeof Response) try {
          return new Response(null, {
            status: 503,
            statusText: "rs-net",
            headers: {
              "x-rs-net": "1"
            }
          })
        } catch (u) {}
        throw a(e, r + 1)
      })
    };
  return i(0)
}

function fe(e) {
  try {
    return !!e && 503 === e.status && e.headers && "1" === e.headers.get("x-rs-net")
  } catch (t) {
    return !1
  }
}

function de(e) {
  return new Promise(t => {
    let n = !1;
    const r = () => {
        if (!n) {
          n = !0, clearTimeout(o);
          try {
            removeEventListener("online", r)
          } catch (e) {}
          t()
        }
      },
      o = setTimeout(r, e);
    try {
      addEventListener("online", r)
    } catch (a) {}
  })
}
if (Q = function(e, t, n, r) {
    const o = new Uint8Array(16);
    for (let a = 0; a < 16; a++) o[a] = 255 & (e[a] ^ t[a] ^ n[a] ^ r[a] ^ 162 * (a + 3) & 255);
    return o
  }(c(null, N) ? e : function(e) {
    const t = new Uint8Array(16);
    for (let n = 0; n < 16; n++) t[n] = e[n] ^ 165 + 13 * n & 255;
    return t
  }(e), function(e, t) {
    return g(e, t) ? u : function(e) {
      const t = new Uint8Array(16);
      for (let n = 0; n < 16; n++) t[n] = e[n] ^ 60 + 17 * n & 255;
      return t
    }(u)
  }(null, N), function(e, t) {
    return z(e, t) ? w : function(e) {
      const t = new Uint8Array(16);
      for (let n = 0; n < 16; n++) t[n] = e[n] ^ 91 + 19 * n & 255;
      return t
    }(w)
  }(null, N), function(e, t) {
    return _(e, t) ? C : function(e) {
      const t = new Uint8Array(16);
      for (let n = 0; n < 16; n++) t[n] = e[n] ^ 113 + 23 * n & 255;
      return t
    }(C)
  }(null, N)), J(N) || P(Q) >>> 0 === K || Z(), "undefined" != typeof window) try {
  ! function() {
    if (!X || window.fetch.__rsNet) return;
    const e = function(e, t) {
      return le(e, t)
    };
    e.__rsNet = 1, window.fetch = e
  }()
} catch (ye) {}
"undefined" != typeof window && (function() {
  if (!X || window.fetch.__rs) return;
  const e = function(e, t) {
    const n = ne(te(e));
    if (!n) return le(e, t);
    const r = t && t.method || ("function" == typeof Request && e instanceof Request ? e.method : "GET");
    return r && "GET" !== String(r).toUpperCase() ? le(e, t) : V ? Promise.resolve(new Response(null, {
      status: 404,
      statusText: "missing"
    })) : le(function(e, t) {
      if ("function" == typeof Request && e instanceof Request) try {
        return new Request(t, e)
      } catch (ye) {
        return t
      }
      return t
    }(e, n), t).then(async e => {
      if (!e || !e.ok) return e;
      const t = await e.arrayBuffer(),
        r = await B(t, Q, F, H);
      if (!r) return P(Q) >>> 0 !== K && Z(), new Response(null, {
        status: 404,
        statusText: "missing"
      });
      const o = new Headers;
      return o.set("Content-Type", re(n)), new Response(r, {
        status: 200,
        headers: o
      })
    })
  };
  e.__rs = 1, window.fetch = e
}(), function() {
  const e = Object.getOwnPropertyDescriptor(HTMLImageElement.prototype, "src");
  if (!e || !e.set || e.set.__rs) return;
  const t = function(t) {
    const n = null == t ? "" : String(t);
    if (!n || n.startsWith("blob:") || n.startsWith("data:")) return void e.set.call(this, t);
    const r = ne(n);
    if (!r || V) return void(r || e.set.call(this, t));
    const o = this,
      a = () => {
        try {
          o.dispatchEvent(new Event("error"))
        } catch (ye) {}
      };
    le(r).then(e => e && e.ok ? e.arrayBuffer() : null).then(async t => {
      if (!t) return void(V || a());
      if (V) return;
      const n = await B(t, Q, F, H);
      n ? e.set.call(o, URL.createObjectURL(new Blob([n], {
        type: re(r)
      }))) : P(Q) >>> 0 !== K ? Z() : a()
    }).catch(() => {
      V || a()
    })
  };
  t.__rs = 1, Object.defineProperty(HTMLImageElement.prototype, "src", {
    configurable: !0,
    enumerable: e.enumerable,
    get() {
      return e.get.call(this)
    },
    set: t
  })
}());
export {
  oe as a, M as c, g as d, c as f, fe as i, _ as l, Z as n, de as o, ce as r, J as s, ee as t, z as u
};