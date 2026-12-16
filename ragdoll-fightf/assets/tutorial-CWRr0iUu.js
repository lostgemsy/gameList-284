const __vite__mapDeps = (i, m = __vite__mapDeps, d = (m.f || (m.f = ["./glb-DaCb1lcS.js", "./three.core-D9dzpl3p.js", "./bootn-fnIuvHz5.js", "./assetv-Bh2W2qzb.js", "./models-JdC1XyZo.js"]))) => i.map(i => d[i]);
import {
  A as t,
  B as s,
  Dt as e,
  L as i,
  La as o,
  O as a,
  Qi as n,
  U as h,
  Wr as r,
  Z as c,
  ar as l,
  ba as p,
  ct as d,
  fa as u,
  ia as f,
  j as m,
  jr as g,
  mr as y,
  or as k,
  pa as b,
  qi as x,
  qt as v,
  ra as M,
  ro as w,
  ya as _
} from "./three.core-D9dzpl3p.js";
import {
  g as S,
  m as z
} from "./platform-Bx2gTaTE.js";
import {
  t as L
} from "./audio-C6NL-a0x.js";
import {
  t as T
} from "./preload-helper-BWkNvEPQ.js";
import {
  a as P,
  c as A,
  n as C,
  r as $
} from "./physics-Cfqdypo-.js";
import {
  i as B,
  n as E,
  r as F,
  t as H
} from "./i18n-B4b4EQOh.js";
import {
  i as I,
  r as W
} from "./weapons-DEA2ahUE.js";
import {
  i as D
} from "./models-JdC1XyZo.js";
import {
  B as q,
  F as G,
  H as X,
  L as R,
  U as j,
  V as K,
  W as O,
  _ as N,
  b as Y,
  c as V,
  d as Z,
  f as U,
  g as J,
  h as Q,
  l as tt,
  n as st,
  o as et,
  p as it,
  s as ot,
  t as at,
  v as nt
} from "./index-BuEttRSj.js";
F("en", {
  "Оружие сильнее": "A stronger weapon",
  "Хватает монет!": "You can afford it!",
  "Монеты за каждый уровень": "Coins for every level",
  "Купи в магазине": "Buy it in the shop",
  "Копи монеты": "Save up coins",
  "Теперь в руке!": "In your hand now!",
  "Уже твоё": "Already yours",
  "Нажми катану": "Tap the katana"
}), F("tr", {
  "Оружие сильнее": "Daha güçlü silah",
  "Хватает монет!": "Altının yetiyor!",
  "Монеты за каждый уровень": "Her seviye altın verir",
  "Купи в магазине": "Mağazadan satın al",
  "Копи монеты": "Altın biriktir",
  "Теперь в руке!": "Artık elinde!",
  "Уже твоё": "Zaten senin",
  "Нажми катану": "Katanaya dokun"
}), F("es", {
  "Нажми катану": "Toca la katana"
}), F("pt", {
  "Нажми катану": "Toca na katana"
}), F("de", {
  "Нажми катану": "Tippe auf das Katana"
}), F("fr", {
  "Нажми катану": "Touche le katana"
});
var ht = (t, s = "") => `<i class="ic i-${t}${s?" "+s:""}"></i>`,
  rt = t => S.ownedWeapons.includes(t);

function ct() {
  const t = W.katana && W.katana.price || 0;
  if (t <= 0 || rt("katana")) return;
  const s = 0 | S.money,
    e = 0 | S.tutKatanaGrant;
  if (s >= t) return void(S.tutKatanaTop = 1);
  const i = Math.max(0, Math.min(t - s, t - e));
  i > 0 && (S.money = s + i, S.tutKatanaGrant = e + i), S.tutKatanaTop = 1;
  try {
    z(!0)
  } catch (o) {}
}
var lt = (t, s) => "sword1" === s && O() || !rt(s) && t.canBuy(W[s]);

function pt(t) {
  const s = t.nudgeWeapon && t.nudgeWeapon();
  if (s) return s;
  let e = 0;
  for (const o of S.ownedWeapons) {
    const t = W[o];
    t && !t.gun && (e = Math.max(e, t.price || 0))
  }
  let i = null;
  for (const o of I) {
    const t = W[o];
    !t || t.gun || !j(o) || K(o) || rt(o) || !(t.price > 0) || t.price <= e || (!i || t.price < W[i].price) && (i = o)
  }
  return i || "machete"
}
var dt = t => {
    const s = W[t],
      e = W[S.weapon] && !W[S.weapon].gun ? W[S.weapon] : W.katana;
    return s && e && !s.gun && e.dmg > 0 ? Math.round(100 * (s.dmg / e.dmg - 1)) : 0
  },
  ut = t => String(t ?? "").replace(/[&<>"']/g, t => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  } [t])),
  ft = t => {
    const s = q("w", t);
    if (!s) return "";
    const e = s.icon ? `<img class="yan" alt="" src="${ut(s.icon)}" onerror="this.remove()">` : "";
    return `<b class="yan">${ut(s.price)}${e}</b>`
  },
  mt = (t, s) => `<div class="st-meter">${ht("coin","st-coin")}<div class="st-bar"><i class="st-fill" style="--p:${Math.min(1,t/Math.max(1,s)).toFixed(3)}"></i><span class="st-num"><b>${0|t}</b>&thinsp;/&thinsp;${s}</span></div></div>`;

function gt(t, s, e, i, o, a) {
  const n = t.querySelector(".st-fill"),
    h = t.querySelector(".st-num b");
  if (!n || !h) return;
  const r = performance.now() + a;
  let c = -1;
  const l = t => {
    if (!h.isConnected) return;
    const a = Math.max(0, Math.min(1, (t - r) / o)),
      p = Math.round(s + (e - s) * (1 - (1 - a) * (1 - a) * (1 - a)));
    p !== c && (c = p, h.textContent = p, n.style.setProperty("--p", Math.min(1, p / Math.max(1, i)).toFixed(3))), a < 1 && requestAnimationFrame(l)
  };
  requestAnimationFrame(l)
}
var yt = {
    el: null,
    f: null,
    rot: null,
    img: null,
    ring: null,
    ri: null,
    sel: "",
    tgt: null,
    mode: "",
    alive: null,
    raf: 0,
    n: 0,
    on: !1,
    vis: !1,
    cov: !1,
    x: -1e4,
    y: -1e4,
    w: 0,
    h: 0,
    ang: 999,
    fy: .5,
    fresh: !0
  },
  kt = {
    x: 0,
    y: 0
  },
  bt = [-22, 24, -62, -104, 64, 106],
  xt = [-.447, .146],
  vt = [-.06, 1.08];

function Mt(t, s, e, i = .5) {
  const o = function() {
    if (yt.el && yt.el.isConnected) return yt.el;
    const t = document.getElementById("ui");
    if (!t) return null;
    const s = yt.el = document.createElement("div");
    return s.id = "tg-layer", s.className = "off", s.setAttribute("aria-hidden", "true"), s.innerHTML = '<div class="tg-ring"><i></i></div><div class="tg-f"><i class="tg-sh"></i><i class="tg-rip"></i><div class="tg-rot"><div class="tg-in"><div class="tg-tap"><i class="tg-img"></i></div></div></div></div>', t.appendChild(s), yt.f = s.querySelector(".tg-f"), yt.rot = s.querySelector(".tg-rot"), yt.img = s.querySelector(".tg-img"), yt.ring = s.querySelector(".tg-ring"), yt.ri = yt.ring.firstChild, s
  }();
  o && (yt.hold = !1, Lt(), yt.sel = "string" == typeof t ? t : "", yt.tgt = "string" == typeof t ? null : t, yt.alive = e || null, yt.fy = i, yt.cov = !1, yt.mode !== s && (yt.mode = s, o.classList.remove("tap", "point"), o.classList.add(s)), yt.vis && !yt.fresh && (yt.f.classList.add("glide"), yt.ring.classList.add("glide"), clearTimeout(yt.gT), yt.gT = setTimeout(() => {
    yt.f && yt.f.classList.remove("glide"), yt.ring && yt.ring.classList.remove("glide")
  }, 300)), yt.on || (yt.on = !0, yt.n = 0, yt.raf = requestAnimationFrame(Pt)))
}

function wt() {
  if (yt.on = !1, yt.hold = !1, Lt(), yt.alive = null, yt.sel = "", yt.tgt = null, yt.mode = "", yt.raf && cancelAnimationFrame(yt.raf), yt.raf = 0, clearTimeout(yt.gT), yt.f && (yt.f.classList.remove("glide"), yt.ring.classList.remove("glide")), yt.el) {
    const t = yt.el;
    t.classList.add("off"), setTimeout(() => {
      !yt.on && t.isConnected && t.remove(), yt.el !== t || yt.on || (yt.el = null)
    }, 260)
  }
  yt.vis = !1, yt.fresh = !0, yt.ang = 999, yt.x = yt.y = -1e4
}
var _t = null;

function St(t) {
  return t && t.closest ? t.closest(".cards") : null
}

function zt(t) {
  const s = St(t);
  if (!s) return null;
  const e = t.offsetTop - s.offsetTop,
    i = t.offsetHeight,
    o = s.clientHeight,
    a = s.scrollTop;
  if (e >= a + 2 && e + i <= a + o - 2) return _t === s && (s._tgLock = a), s;
  let n = i + 16 >= o ? Math.max(0, e - 4) : Math.max(0, e - (o - i) / 2);
  return n = Math.min(n, Math.max(0, s.scrollHeight - o)), s._tgBusy = !0, s.scrollTop = n, s._tgBusy = !1, s._tgLock = n, s
}

function Lt() {
  const t = _t;
  _t = null, t && (t.classList.remove("tg-hold"), t._tgLock = null)
}

function Tt(t) {
  yt.hold = !0;
  const s = "string" == typeof t ? document.querySelector(t) : t;
  var e;
  s && (e = zt(s)) && (_t && _t !== e && Lt(), _t = e, e.classList.add("tg-hold"), null == e._tgLock && (e._tgLock = e.scrollTop), e._tgLockFn || (e._tgLockFn = () => {
    null == e._tgLock || e._tgBusy || Math.abs(e.scrollTop - e._tgLock) <= .5 || (e._tgBusy = !0, e.scrollTop = e._tgLock, e._tgBusy = !1)
  }, e._tgBlock = t => {
    e.classList.contains("tg-hold") && t.preventDefault()
  }, e.addEventListener("scroll", e._tgLockFn), e.addEventListener("wheel", e._tgBlock, {
    passive: !1
  }), e.addEventListener("touchmove", e._tgBlock, {
    passive: !1
  })))
}

function Pt() {
  if (!yt.on) return void(yt.raf = 0);
  if (yt.raf = requestAnimationFrame(Pt), yt.alive && !yt.alive()) return void wt();
  if (!(1 & ~++yt.n && yt.el)) return;
  let t = yt.tgt;
  if (t && t.isConnected || (t = yt.tgt = yt.sel ? document.querySelector(yt.sel) : null), yt.hold && t) {
    const s = St(t);
    if (s) {
      const e = s.getBoundingClientRect(),
        i = t.getBoundingClientRect(),
        o = i.left + i.width / 2,
        a = i.top + i.height / 2;
      (o < e.left + 4 || o > e.right - 4 || a < e.top + 4 || a > e.bottom - 4) && zt(t)
    }
  }
  let s = t && t.getBoundingClientRect(),
    e = !!(s && s.width > 2 && s.height > 2);
  if (e && ! function(t, s) {
      const e = St(t);
      if (!e) return !0;
      const i = e.getBoundingClientRect(),
        o = Math.min(s.right, i.right) - Math.max(s.left, i.left),
        a = Math.min(s.bottom, i.bottom) - Math.max(s.top, i.top);
      return o > 10 && a > 10 && o * a >= s.width * s.height * .45
    }(t, s) && (e = !1), e && yt.n % 12 == 0) {
    const e = document.elementFromPoint(s.left + s.width / 2, s.top + s.height / 2);
    yt.cov = !e || !(t.contains(e) || e.contains(t))
  }
  var i;
  if (e = e && !yt.cov, yt.vis !== (i = e) && (yt.vis = i, yt.el.classList.toggle("off", !i), i && (yt.fresh = !0, yt.f.classList.remove("in"), yt.f.classList.add("in"))), !e) return;
  const o = 0 !== Z.side,
    a = t.offsetWidth || (o ? s.height : s.width),
    n = t.offsetHeight || (o ? s.width : s.height),
    h = function(t, s) {
      const e = Z.side;
      return 1 === e ? (kt.x = s, kt.y = innerWidth - t) : -1 === e ? (kt.x = innerHeight - s, kt.y = t) : (kt.x = t, kt.y = s), kt
    }(s.left + s.width / 2, s.top + s.height / 2),
    r = h.x,
    c = h.y + (yt.fy - .5) * n;
  if (Math.abs(r - yt.x) < .5 && Math.abs(c - yt.y) < .5 && Math.abs(a - yt.w) < .5 && Math.abs(n - yt.h) < .5) return void(yt.fresh = !1);
  yt.x = r, yt.y = c, yt.w = a, yt.h = n;
  const l = function(t, s, e) {
    const i = Z.w || innerWidth,
      o = Z.h || innerHeight,
      a = .04 * e;
    for (const n of bt) {
      const h = Math.cos(n * Math.PI / 180),
        r = Math.sin(n * Math.PI / 180);
      let c = !0;
      for (let n = 0; n < 4 && c; n++) {
        const l = xt[1 & n] * e,
          p = vt[n >> 1] * e,
          d = t + l * h - p * r,
          u = s + l * r + p * h;
        c = d > -a && d < i + a && u > -a && u < o + a
      }
      if (c) return n
    }
    return bt[0]
  }(r, c, yt.img.offsetHeight || 72);
  yt.f.style.transform = `translate(${r.toFixed(1)}px,${c.toFixed(1)}px)`, l !== yt.ang && (yt.ang = l, yt.rot.style.transform = `rotate(${l}deg)`);
  const p = "point" === yt.mode ? 7 : 6,
    d = getComputedStyle(t),
    u = parseFloat(d.borderTopLeftRadius) || 14;
  yt.ring.style.transform = `translate(${(h.x-a/2-p).toFixed(1)}px,${(h.y-n/2-p).toFixed(1)}px)`, yt.ring.style.width = (a + 2 * p).toFixed(1) + "px", yt.ring.style.height = (n + 2 * p).toFixed(1) + "px", yt.ri.style.borderRadius = Math.min(u + p, (n + 2 * p) / 2) + "px", yt.fresh && (yt.fresh = !1)
}

function At(t, s = {}) {
  const e = s.mustBuy || null;
  if (e && ct(), !e && S.shopTut) return null;
  if (e && rt(e) && S.shopTut) return null;
  e || (S.shopTut = 1, z()), t._shopMust = e || "";
  let i = e || pt(t),
    o = W[i];
  const a = 0 | S.money,
    n = performance.now();
  t._tab = "weapons", t._sel.weapons = e ? function() {
    for (const t of I) {
      const s = W[t];
      if (s && !s.gun && j(t)) return t
    }
    return "machete"
  }() : i;
  let h = "look",
    r = !1,
    c = !1,
    l = 0,
    p = "",
    d = !1,
    u = !1,
    f = 0;
  const m = "#panel .pod-btn",
    g = "#panel .tg-go",
    y = () => `#panel .card[data-id="${i}"]`,
    k = () => !r && t.shopTour === T && "shop" === t.modalKind,
    b = () => "weapons" === t._tab && t._sel.weapons === i,
    x = (t, s) => {
      clearTimeout(l), l = setTimeout(() => {
        r || t()
      }, s)
    },
    v = t => {
      h = "go", (() => {
        const t = document.querySelector(g);
        if (!t) return;
        const s = "go" === h;
        t.classList.toggle("primary", s), t.classList.toggle("lure", s)
      })(), t ? x(() => Mt(g, "tap", k), t) : (clearTimeout(l), Mt(g, "tap", k))
    },
    M = () => {
      h = "look", clearTimeout(l), Mt(y(), "point", k, .64), Tt(y())
    },
    w = () => !e || rt(i) || lt(t, i),
    _ = () => {
      if (!k()) return;
      if (!w()) return void(yt.alive === k && wt());
      const s = rt(i),
        o = !(!s && !lt(t, i));
      if (b() && (!s || S.weapon !== i) && o) return h = "do", clearTimeout(l), void Mt(m, "tap", k);
      e && "weapons" === t._tab ? M() : v(0)
    },
    T = n => {
      if (r) return;
      const l = n.querySelector(".shop-right");
      if (!l) return;
      const g = !c;
      if (c = !0, g) {
        const s = t._sel.weapons;
        e || !s || s === i || !W[s] || W[s].gun || K(s) || (i = s, o = W[s]), d = rt(i), f = dt(i)
      }
      const T = rt(i),
        A = T && S.weapon === i,
        C = lt(t, i);
      T && !d && (u = !0);
      const $ = A ? "got" : C ? "can" : T ? "own" : "save";
      g && (nt.track("shop_tut", {
        ev: "show",
        id: i,
        mode: $,
        coins: 0 | S.money,
        level: 0 | S.level
      }), nt.track("shop_step", {
        ev: "show",
        sec: 0,
        id: i
      }));
      const B = f > 0 ? `<span class="st-dmg">${ht("updmg")}<span>Урон</span>&nbsp;+${f}%</span>` : "",
        E = "got" === $ ? `<b class="tg-h">Теперь в руке!</b>${B}` : "own" === $ ? `<b class="tg-h">Уже твоё</b>${B}` : e && !u && "got" !== $ && "own" !== $ ? `<b class="tg-h">Нажми катану</b>${B}` : K(i) ? ft(i) : `<b class="tg-h">${"can"===$?"Хватает монет!":"Копи монеты"}</b>${mt(g?a:S.money,o.price||0)}`,
        F = "go" === h;
      l.insertAdjacentHTML("beforeend", `<div class="tg-bub m-${$}${g?"":$!==p?" swap":" still"}"><span class="tg-wi">${t.weaponIcon(i)}${"got"===$?ht("ok","tg-ok"):""}</span><div class="tg-tx">${E}</div><button type="button" class="btn${F?" primary lure":""} tg-go">${ht("play")}<span class="tx">Играть</span></button></div>`), n.classList.add("tg-on");
      const H = l.lastElementChild;
      if (p = $, g && H.querySelector(".st-meter") && (0 | S.money) !== a) {
        gt(H, a, 0 | S.money, o.price || 0, 900, 650);
        const t = document.createElement("i");
        t.className = "tg-plus", t.textContent = "+" + ((0 | S.money) - a), H.querySelector(".st-meter").appendChild(t)
      }
      if (H.querySelector(".tg-go").onclick = () => {
          if (e && !rt(e)) return t.toast("Сначала купи катану"), "weapons" !== t._tab || t._sel.weapons !== i ? (t._tab = "weapons", t._sel.weapons = i, void t.showShop("weapons")) : void(lt(t, i) ? (h = "do", Mt(m, "tap", k)) : e ? yt.alive === k && wt() : M());
          if (t._shopMust = "", e && (S.shopTut = 1, z()), t.click(), P("go"), s.onDone) return t.closeModal(!0), void s.onDone();
          const o = !!t._after;
          t._after = null, t.closeModal(!0), o ? (t.app.cursor && t.app.cursor.arm(), t.app.play("next")) : t.app.play()
        }, g) {
        const t = n.querySelector(y());
        return t && (zt(t), t._punch || (t._punch = 1, t.addEventListener("pointerdown", () => {
          t.classList.remove("shop-punch"), t.classList.add("shop-punch");
          try {
            L.play("click", .9, .7)
          } catch (s) {}
          try {
            navigator.vibrate && navigator.vibrate(24)
          } catch (s) {}
        }))), void x(() => {
          w() ? (Mt(y(), "point", k, .64), Tt(y()), x(_, 620)) : yt.alive === k && wt()
        }, 180)
      }
      if ("look" === h) return w() ? void(b() ? _() : e && "weapons" === t._tab ? M() : v(0)) : void(yt.alive === k && wt());
      if ("do" === h) {
        if (!w()) return void(yt.alive === k && wt());
        A ? v(360) : b() && (T || C) ? Mt(m, "tap", k) : e && "weapons" === t._tab ? M() : v(0)
      }
    },
    P = s => {
      if (r) return;
      r = !0, t._shopMust = "", clearTimeout(l), yt.alive === k && wt();
      const e = Math.round((performance.now() - n) / 1e3);
      nt.track("shop_tut", {
        ev: "end",
        out: s,
        id: i,
        bought: u ? 1 : 0,
        sec: e
      }), nt.track("shop_step", {
        ev: u ? "buy" : "close",
        sec: e,
        id: i
      })
    },
    A = () => {
      r || (t.shopTour === T ? setTimeout(A, 400) : P("close"))
    };
  return setTimeout(A, 400), T
}
var Ct = new URL("acts-9_nCL8y7.webp", import.meta.url).href,
  $t = "tx-dummy",
  Bt = N.color.getHex(),
  Et = -6.4799999999999995,
  Ft = -4.68,
  Ht = -4.4799999999999995,
  It = -3.08,
  Wt = .120000000000001,
  Dt = 1.7200000000000006,
  qt = 5.32,
  Gt = 1,
  Xt = .9,
  Rt = .5,
  jt = 2,
  Kt = .45,
  Ot = .8,
  Nt = .8,
  Yt = .28,
  Vt = 4.15;

function Zt() {
  return [0, Dt - .9]
}

function Ut(t, s) {
  const e = Zt();
  return Math.hypot(t - e[0], s - e[1]) < Vt
}
var Jt = [-2.8, 8.2],
  Qt = [3.4, 8.4],
  ts = 1.25,
  ss = [
    [-.85, 0],
    [.85, 0],
    [0, .95]
  ],
  es = ["move", "rope", "strike", "kick", "fight", "loot", "shop"],
  is = {
    move: -8.68,
    rope: Ht,
    strike: -4.28,
    kick: Wt - 1.6,
    fight: Wt,
    loot: Wt,
    shop: Wt
  },
  os = {
    ...is,
    fight: [-1.6, Wt + 1.2],
    loot: [-1.6, Wt + 1.2],
    shop: [-1.6, Wt + 1.2]
  },
  as = {
    x: 0,
    fh: 2.75,
    hw: .95,
    hl: 2.2,
    h0: -.55,
    h1: .55,
    hz: .55,
    hy: 2.72,
    top: [-.06, 2.535, 0],
    post: [-.85, -2.85],
    post2: [1.09, -2.85],
    peg: [.04, 1.12, 0],
    ph: 1.28,
    pul: [1.05, 1.12, -2.85]
  },
  ns = Math.PI / 2,
  hs = null;

function rs() {
  return hs || (hs = T(() => import("./glb-DaCb1lcS.js").then(t => t.loadGLB("./models/tut/trapdoor.glb", {
    mat: () => t.sharedMat("tutWood", () => new y({
      vertexColors: !0,
      roughness: .82,
      metalness: 0
    }))
  })), __vite__mapDeps([0, 1, 2, 3, 4]), import.meta.url))
}

function cs(t, s) {
  return !s.has("bomb") && (s.has("kick") || t > es.indexOf("kick"))
}

function ls(t, s, e, i, o) {
  let a = (s - t.x) * Kt,
    n = (i - t.z) * Kt;
  const h = Math.hypot(a, n);
  return h > 2 && (a *= 2 / h, n *= 2 / h), o.set(t.x + a, t.y + .3 * (e - t.y), t.z + n)
}
var ps = {
    ru: {
      grabX: "Схвати и брось в шипы",
      move: "Беги в круг",
      jump: "Прыгни через бревно",
      rope: "Руби верёвку: F",
      ropeT: "Руби верёвку: жми удар",
      strike: "Быстрый удар!",
      kick: "Пни его в шипы",
      bomb: "Брось бомбу в толпу",
      fight: "Победи врага",
      loot: "Собери добычу",
      lootHit: "Разбей сундук",
      chestHit: "Бей!",
      shop: "Трать монеты в магазине",
      dolls: "Куклы не умирают, а разбираются",
      yard: "Тренировочный двор",
      near: "Подойди ближе",
      aim: "Встань рядом и бей",
      again: "Брось ещё раз",
      space: "Пробел",
      skip: "Пропустить",
      skipStep: "Пропустить шаг",
      toShop: "Магазин",
      next: "Дальше",
      kickPop: "ПИНОК!",
      hit: "ЕСТЬ!",
      stun: "Оглушён!",
      or: "или",
      done: "Готово!",
      nob: "Мечом не выйдет, кинь бомбу",
      sign: "Обучение",
      drag: "Тяни: взмах мечом",
      swipe: "Проведи",
      swipeM: "Проведи",
      sliceGo: "РУБИ!",
      tossGo: "БРОСОК!",
      toss: "Жми X ещё раз",
      tossM: "Жми X ещё раз",
      kickNow: "Жми пинок",
      combo: "КОМБО",
      shopTap: "Нажми катану",
      pcGo: "WASD бег, мышь ведёт меч"
    },
    en: {
      grabX: "Grab, throw into spikes",
      move: "Run into the ring",
      jump: "Jump over the log",
      rope: "Cut the rope: F",
      ropeT: "Cut the rope: tap strike",
      strike: "Quick strike!",
      kick: "Kick it into spikes",
      bomb: "Bomb the crowd",
      fight: "Defeat the enemy",
      loot: "Grab the loot",
      lootHit: "Break the chest",
      chestHit: "Hit!",
      shop: "Spend coins in the shop",
      dolls: "Dolls come apart. They do not die",
      yard: "Training Yard",
      near: "Get closer",
      aim: "Stand by it and strike",
      again: "Throw again",
      space: "Space",
      skip: "Skip",
      skipStep: "Skip Step",
      toShop: "Shop",
      next: "Next",
      kickPop: "KICK!",
      hit: "NICE!",
      stun: "Stunned!",
      or: "or",
      done: "Done!",
      nob: "No sword here: throw a bomb",
      sign: "Training",
      drag: "Drag to swing",
      swipe: "Sweep across",
      swipeM: "Sweep across",
      sliceGo: "SLICE!",
      tossGo: "THROW!",
      toss: "Press X again",
      tossM: "Press X again",
      kickNow: "Press kick",
      combo: "COMBO",
      shopTap: "Tap the katana",
      pcGo: "WASD runs, the mouse aims the sword"
    },
    tr: {
      grabX: "Yakala, dikenlere at",
      move: "Halkaya koş",
      jump: "Kütüğün üstünden atla",
      rope: "İpi kes: F",
      ropeT: "İpi kes: vuruşa bas",
      strike: "Hızlı vuruş!",
      kick: "Onu dikenlere tekmele",
      bomb: "Kalabalığa bomba at",
      fight: "Düşmanı yen",
      loot: "Ganimeti topla",
      lootHit: "Sandığı kır",
      chestHit: "Vur!",
      shop: "Paranı mağazada harca",
      dolls: "Kuklalar ölmez, parçalanır",
      yard: "Eğitim Avlusu",
      near: "Yaklaş",
      aim: "Yanına geç ve vur",
      again: "Tekrar at",
      space: "Boşluk",
      skip: "Geç",
      skipStep: "Adımı geç",
      toShop: "Mağaza",
      next: "İleri",
      kickPop: "TEKME!",
      hit: "OLDU!",
      stun: "Sersemledi!",
      or: "ya da",
      done: "Tamam!",
      nob: "Kılıçla olmaz: bomba at",
      sign: "Eğitim",
      drag: "Sürükle, kılıcı savur",
      swipe: "Çekip geç",
      swipeM: "Çekip geç",
      sliceGo: "KES!",
      tossGo: "AT!",
      toss: "X e tekrar bas",
      tossM: "X e tekrar bas",
      kickNow: "Tekmeye bas",
      combo: "KOMBO",
      shopTap: "Katanaya dokun",
      pcGo: "WASD koşar, fare kılıcı çevirir"
    },
    es: {
      grabX: "Agarra y tira a los pinchos",
      move: "Corre al círculo",
      jump: "Salta el tronco",
      rope: "Corta la cuerda: F",
      ropeT: "Corta la cuerda: pulsa",
      strike: "¡Golpe rápido!",
      kick: "Patea a los pinchos",
      bomb: "Bomba a la multitud",
      fight: "Vence al enemigo",
      loot: "Recoge el botín",
      lootHit: "Rompe el cofre",
      chestHit: "¡Golpea!",
      shop: "Gasta monedas en la tienda",
      dolls: "Son muñecos: se desarman, no mueren",
      yard: "Patio de entrenamiento",
      near: "Acércate",
      aim: "Ponte al lado y golpea",
      again: "Tira otra vez",
      space: "Espacio",
      skip: "Saltar",
      skipStep: "Saltar paso",
      toShop: "Tienda",
      next: "Siguiente",
      kickPop: "¡PATADA!",
      hit: "¡BIEN!",
      stun: "¡Aturdido!",
      or: "o",
      done: "¡Listo!",
      nob: "Sin espada: tira una bomba",
      sign: "Entrenamiento",
      drag: "Arrastra el tajo",
      swipe: "Pasa el tajo",
      swipeM: "Pasa el tajo",
      sliceGo: "¡CORTA!",
      tossGo: "¡LANZA!",
      toss: "Pulsa X otra vez",
      tossM: "Pulsa X otra vez",
      kickNow: "Pulsa la patada",
      combo: "COMBO",
      shopTap: "Toca la katana",
      pcGo: "WASD corre, el ratón apunta la espada"
    },
    pt: {
      grabX: "Agarra e atira aos espinhos",
      move: "Corre para o círculo",
      jump: "Salta o tronco",
      rope: "Corta a corda: F",
      ropeT: "Corta a corda: toca",
      strike: "Golpe rápido!",
      kick: "Chuta para os espinhos",
      bomb: "Bomba na multidão",
      fight: "Vence o inimigo",
      loot: "Apanha o saque",
      lootHit: "Parte o baú",
      chestHit: "Bata!",
      shop: "Gasta moedas na loja",
      dolls: "São bonecos: desmontam, não morrem",
      yard: "Pátio de treino",
      near: "Aproxima-te",
      aim: "Fica ao lado e bate",
      again: "Atira outra vez",
      space: "Espaço",
      skip: "Pular",
      skipStep: "Pular passo",
      toShop: "Loja",
      next: "Seguinte",
      kickPop: "PONTAPÉ!",
      hit: "BOA!",
      stun: "Atordoado!",
      or: "ou",
      done: "Pronto!",
      nob: "Sem espada: atira uma bomba",
      sign: "Treino",
      drag: "Arrasta o golpe",
      swipe: "Passa o golpe",
      swipeM: "Passa o golpe",
      sliceGo: "CORTA!",
      tossGo: "LANÇA!",
      toss: "Carrega X outra vez",
      tossM: "Carrega X outra vez",
      kickNow: "Carrega no pontapé",
      combo: "COMBO",
      shopTap: "Toca na katana",
      pcGo: "WASD corre, o rato aponta a espada"
    },
    de: {
      grabX: "Pack und wirf auf die Stacheln",
      move: "Lauf in den Kreis",
      jump: "Spring über den Stamm",
      rope: "Hau das Seil: F",
      ropeT: "Hau das Seil: tippe",
      strike: "Schneller Schlag!",
      kick: "Tritt ihn auf die Stacheln",
      bomb: "Bombe in die Menge",
      fight: "Besiege den Gegner",
      loot: "Beute nehmen",
      lootHit: "Truhe aufbrechen",
      chestHit: "Schlag zu!",
      shop: "Gib Münzen im Laden aus",
      dolls: "Puppen. Sie zerfallen, sie sterben nicht",
      yard: "Übungshof",
      near: "Komm näher",
      aim: "Stell dich daneben und schlag",
      again: "Wirf noch mal",
      space: "Leertaste",
      skip: "Überspringen",
      skipStep: "Auslassen",
      toShop: "Laden",
      next: "Weiter",
      kickPop: "TRITT!",
      hit: "TREFFER!",
      stun: "Betäubt!",
      or: "oder",
      done: "Fertig!",
      nob: "Kein Schwert: wirf eine Bombe",
      sign: "Training",
      drag: "Ziehen: Hieb",
      swipe: "Zieh den Hieb",
      swipeM: "Zieh den Hieb",
      sliceGo: "HAU!",
      tossGo: "WURF!",
      toss: "Drück X noch mal",
      tossM: "Drück X noch mal",
      kickNow: "Drück den Tritt",
      combo: "KOMBO",
      shopTap: "Tippe auf das Katana",
      pcGo: "WASD läuft, die Maus führt das Schwert"
    },
    fr: {
      grabX: "Attrape et jette sur les piques",
      move: "Cours dans le cercle",
      jump: "Saute le tronc",
      rope: "Coupe la corde : F",
      ropeT: "Coupe la corde : tape",
      strike: "Coup rapide !",
      kick: "Botte-le sur les piques",
      bomb: "Bombe sur la foule",
      fight: "Bats l'ennemi",
      loot: "Ramasse le butin",
      lootHit: "Casse le coffre",
      chestHit: "Frappe !",
      shop: "Dépense tes pièces à la boutique",
      dolls: "Des poupées. Elles se démontent",
      yard: "Cour d'entraînement",
      near: "Approche",
      aim: "Place-toi et frappe",
      again: "Jette encore",
      space: "Espace",
      skip: "Passer",
      skipStep: "Passer l'étape",
      toShop: "Boutique",
      next: "Suivant",
      kickPop: "PIED !",
      hit: "BIEN !",
      stun: "Sonné !",
      or: "ou",
      done: "OK !",
      nob: "Pas d'épée : jette une bombe",
      sign: "Entraînement",
      drag: "Tire pour frapper",
      swipe: "Passe le coup",
      swipeM: "Passe le coup",
      sliceGo: "TRANCHE !",
      tossGo: "LANCE !",
      toss: "Appuie encore sur X",
      tossM: "Appuie encore sur X",
      kickNow: "Appuie sur le pied",
      combo: "COMBO",
      shopTap: "Touche le katana",
      pcGo: "WASD court, la souris vise l'épée"
    }
  },
  ds = t => (ps[E] || ps[H] || ps.ru)[t] ?? ps.ru[t] ?? t,
  us = () => (S.tut && "object" == typeof S.tut || (S.tut = {
    done: (S.bestLevel || 1) > 1,
    beat: 0
  }), S.tut),
  fs = () => {
    const t = us();
    return t.done ? 0 : Math.max(0, Math.min(es.length - 1, 0 | t.beat))
  };

function ms(t) {
  const s = [
    [0, Et, 1.3],
    [0, Ft, 1.8],
    [0, Ht, 1.2],
    [0, It, 3.1],
    [0, Wt, 1.5],
    [0, Dt, 1.9],
    [0, qt, 2.1],
    [Jt[0], Jt[1], 1.7],
    [Qt[0], Qt[1], 1.3]
  ];
  return {
    name: ds("yard"),
    r: 14,
    yard: !0,
    pit: {
      x: 0,
      z: Dt,
      r: 1.41,
      z0: -3.98
    },
    theme: "forest",
    crates: 0,
    barrels: 0,
    pads: 0,
    traps: 0,
    xtraps: [],
    keep: s,
    enemyHp: 60,
    enemyDmg: .45
  }
}

function gs(t) {
  const s = es[fs()],
    e = os[s];
  if (Array.isArray(e)) return [e[0], t.groundY(e[0], e[1]) + .05, e[1]];
  const i = is[s];
  return [0, t.groundY(0, i) + .05, i]
}
var ys = (t, s = "") => `<span class="k ${s}">${t}</span>`,
  ks = {
    jump: "jump",
    rope: "attack",
    strike: "attack",
    kick: "kick",
    bomb: "bomb",
    fight: "attack"
  },
  bs = [-22, 24, 64, -62, 106, -104, -42, 44, 0, 150, -150, 180],
  xs = [-.447, .146],
  vs = [-.06, 1.08],
  Ms = new w,
  ws = new w,
  _s = new w,
  Ss = new w,
  zs = new w,
  Ls = new w,
  Ts = new w,
  Ps = new w,
  As = new r,
  Cs = new w(0, -1, 0),
  $s = new w(0, 1, 0),
  Bs = new w,
  Es = new w,
  Fs = new w,
  Hs = class {
    constructor(t) {
      this.g = t, this.touch = (() => {
        try {
          if (matchMedia("(pointer: coarse)").matches) return !0
        } catch (t) {}
        return /Android|iPhone|iPad/i.test(navigator.userAgent || "")
      })(), this.replay = !!us().done, this.i = -1, this.id = "", this.ids = es.slice(), this.phase = "idle", this.bt = 0, this.rt = 0, this.T = 0, this.anim = 0, this.okT = 0, this.firstHit = !1, this.got = 0, this.tagged = 0, this.mats = [], this.geos = [], this.did = new Set, this.kick = this.kick.bind(this), this.onKey = t => {
        "KeyC" !== t.code || t.repeat || this.trick() || this.kick()
      }
    }
    trick() {
      const t = this.g.tricks;
      return t && "function" == typeof t.kick ? t : null
    }
    setup() {
      const t = this.g,
        s = t.level;
      this.L = s, this.root = new v, t.scene.add(this.root), document.documentElement.classList.add("tut-on"), t.fx && t.fx.sawdust && t.fx.sawdust(!0), N.color.setHex(12093775);
      const e = t.player;
      if (e) {
        const t = e.weapon;
        e.armed && t && !t.gun && S.ownedWeapons.includes(t.id) || e.setWeapon(W.machete)
      }
      this.buildProps(), this.buildMarkers(), this.buildDom(), addEventListener("keydown", this.onKey);
      const i = fs(),
        o = gs(s);
      e && e.pos(Ms).distanceTo(ws.set(o[0], o[1] + .9, o[2])) > 1.6 && this.teleport(e, o);
      const a = es.indexOf("rope"),
        n = es.indexOf("strike");
      i <= a ? this.spawnHang() : i === n && this.spawnStrike(), this.onPtr = t => this.swipePtr(t), addEventListener("pointerdown", this.onPtr), addEventListener("pointermove", this.onPtr), addEventListener("pointerup", this.onPtr), addEventListener("pointercancel", this.onPtr), nt.track("tut_start", {
        from: i,
        replay: this.replay ? 1 : 0,
        dev: this.touch ? "touch" : "desktop"
      }), U("run", "start"), this.enter(i, !0)
    }
    teleport(t, s) {
      const e = t.pos(Ms).clone();
      for (const i of t.parts) {
        const t = i.body.translation();
        i.body.setTranslation({
          x: t.x - e.x + s[0],
          y: t.y - e.y + s[1] + .95,
          z: t.z - e.z + s[2]
        }, !0), i.body.setLinvel({
          x: 0,
          y: 0,
          z: 0
        }, !0)
      }
      t.legs = null
    }
    gy(t, s) {
      return this.L.groundY(t, s)
    }
    outside(t) {
      const s = this.L.F && this.L.F.goal;
      return Math.hypot(t.x, t.z) > 12.5 && !(s && Math.abs(t.x - s.x) < 3.6 && t.z > 0 && t.z < s.z + 1.4)
    }
    mesh(t, s, e, i, o, a = this.root) {
      const n = new l(t, s);
      return n.position.set(e, i, o), n.castShadow = !0, n.receiveShadow = !0, a.add(n), t.userData.shared || this.geos.push(t), n
    }
    glow(t, s = .6) {
      const e = new k({
        color: t,
        transparent: !0,
        opacity: s,
        blending: 2,
        depthWrite: !1,
        side: 2
      });
      return this.mats.push(e), e
    }
    buildProps() {
      const s = this.L.mat;
      this.buildTrap(), this.buildFence();
      {
        const e = this.gy(0, Dt),
          i = 2.5,
          o = [];
        this.mesh(Y(new a(i, .05, i, 8, 1, 8), (t, s, e, i) => t.set((Math.floor(3 * (s + 2)) + Math.floor(3 * (i + 2))) % 2 ? 2895669 : 4540751), !1), s, 0, e + .01, Dt).castShadow = !1;
        for (let t = 0; t < 6; t++)
          for (let s = 0; s < 6; s++) o.push(new c(.1, .62, 5).translate(.4 * (t - 2.5), .31, .4 * (s - 2.5)));
        const n = o.reduce((t, s) => (t.push(s), t), []),
          h = Y(function(s) {
            const e = s.map(t => t.index ? t.toNonIndexed() : t);
            let i = 0;
            for (const t of e) i += t.attributes.position.count;
            const o = new Float32Array(3 * i);
            let a = 0;
            for (const t of e) o.set(t.attributes.position.array, a), a += t.attributes.position.array.length;
            const n = new m;
            return n.setAttribute("position", new t(o, 3)), D(n, 80), n
          }(n), (t, s, e) => t.set(e > .4 ? 16054008 : 9147294), !1);
        this.mesh(h, s, 0, e, Dt);
        for (const [t, c, l, p] of [
            [2.8, .16, 0, 1.32],
            [2.8, .16, 0, -1.32],
            [.16, i, 1.32, 0],
            [.16, i, -1.32, 0]
          ]) this.mesh(Y(new a(t, .12, c, Math.max(1, Math.round(4 * t)), 1, Math.max(1, Math.round(4 * c))), (t, s, e, i) => t.set(Math.floor(2.5 * (s + i + 5)) % 2 ? 16765773 : 2763312), !1), s, l, e + .06, Dt + p);
        {
          const s = new d(.96 * i * Math.SQRT1_2, .96 * i * Math.SQRT1_2, .6, 4, 1, !0).rotateY(Math.PI / 4).translate(0, -.32, 0),
            o = s.attributes.position,
            a = new Float32Array(3 * o.count);
          for (let t = 0; t < o.count; t++) a.fill(o.getY(t) > -.32 ? 1 : .15, 3 * t, 3 * t + 3);
          s.setAttribute("color", new t(a, 3));
          const n = this.glow(16726826, .12);
          n.vertexColors = !0, this.pitGlow = this.mesh(s, n, 0, e, Dt)
        }
        this.pitGlow.castShadow = !1, this.pitGlow.renderOrder = 2;
        const r = this.pitT = {
          kind: "plate:spikes",
          tut: !0,
          grid: {
            n: 6,
            p: .4,
            tip: .62,
            f: ts
          },
          s: {
            x: 0,
            z: Dt,
            gy: e
          },
          fireT: 1,
          held: 0,
          root: new v,
          sp: new v
        };
        r.root.position.set(0, e, Dt), r.root.add(r.sp), this.root.add(r.root), r.root.updateMatrixWorld(!0)
      } {
        const [t, s] = Jt, e = this.gy(t, s), i = this.chest = {
          g: new v,
          s: new v,
          m: new v,
          lid: new v,
          open: !1,
          land: !1,
          t: 0,
          ot: 0,
          it: 0,
          a: 0,
          av: 0,
          sq: 0,
          sv: 0,
          hp: 1,
          hitT: -9,
          flash: 0,
          wob: 0,
          lt: 0,
          hull: [],
          mat: null
        };
        i.g.position.set(t, e, s), i.g.rotation.y = Math.atan2(-t, Wt - s), this.root.add(i.g), i.g.add(i.s), i.s.add(i.m), i.m.add(i.lid), i.m.scale.setScalar(.8), R("chests").then(t => {
          const s = t.geo["chest_gold~base"],
            e = t.geo["chest_gold~lid"];
          if (!s || !e || this.chest !== i || !this.root) return;
          e.computeBoundingBox();
          const o = e.boundingBox;
          i.lid.position.set((o.min.x + o.max.x) / 2, o.min.y, o.min.z);
          const a = e.clone().translate(-i.lid.position.x, -i.lid.position.y, -i.lid.position.z);
          this.geos.push(a);
          const n = i.mat = t.mat.clone();
          n.userData = {}, this.mats.push(n);
          const h = this.glow(16765773, 0);
          h.side = 1;
          for (const [c, p] of [
              [s, i.m],
              [a, i.lid]
            ]) {
            const t = new l(c, n);
            t.castShadow = !0, t.receiveShadow = !0, p.add(t), c.computeBoundingBox();
            const s = c.boundingBox.getCenter(new w),
              e = new l(c, h);
            e.scale.setScalar(1.09), e.position.copy(s).multiplyScalar(-.09), e.castShadow = !1, e.renderOrder = 2, p.add(e), i.hull.push(e)
          }
          const r = this.g.renderer;
          r && r.compileAsync && this.g.camera && r.compileAsync(i.m, this.g.camera, this.g.scene).catch(() => {})
        }).catch(() => {}), i.beam = this.mesh(Is(.55, 3.2), this.beamMat(16765773), 0, 0, 0, i.g), i.beam.castShadow = !1
      }
    }
    buildFence() {
      const t = this.L,
        s = t.F,
        e = s && s.goal,
        i = e ? e.z + .4 : 19.4,
        o = e ? e.x : 0,
        a = t.base ?? 0,
        n = (s, e, i, o) => {
          const n = i - s,
            h = o - e,
            r = Math.hypot(n, h),
            c = Math.atan2(n, h);
          t._static($.ColliderDesc.cuboid(.3, 6.5, r / 2 + .05), [(s + i) / 2, a + 6.5 - 1.5, (e + o) / 2], {
            x: 0,
            y: Math.sin(c / 2),
            z: 0,
            w: Math.cos(c / 2)
          }).collider(0).setCollisionGroups(P(C.DEBRIS, C.PLAYER))
        },
        h = 11.4,
        r = e ? Math.acos(Math.min(1, 2.9 / h)) : Math.PI / 2,
        c = e ? Math.PI - r : 0,
        l = e ? 2 * Math.PI + r : 2 * Math.PI;
      for (let u = 0; u < 30; u++) {
        const t = c + (l - c) * u / 30,
          s = c + (l - c) * (u + 1) / 30;
        n(Math.cos(t) * h, Math.sin(t) * h, Math.cos(s) * h, Math.sin(s) * h)
      } {
        let s = 1 / 0;
        for (let t = -12.1; t <= 12.1; t += 1)
          for (let e = -12.1; e <= i + 1; e += 1) {
            const i = this.gy(t, e);
            Number.isFinite(i) && i < s && (s = i)
          }
        if (Number.isFinite(s)) {
          const e = (i - 11.1) / 2;
          t._static($.ColliderDesc.cuboid(12.1, 1.5, (i + 11.1) / 2 + 1), [0, s - 1.4 - 1.5, e])
        }
      }
      if (!e) return;
      const p = Math.sin(r) * h - .4,
        d = 2.9;
      n(o - d, p, o - d, i), n(o + d, p, o + d, i), n(o - d, i, o - 1.5, i), n(o + 1.5, i, o + d, i), n(o - 1.45, i + .2, o + 1.45, i + .2)
    }
    buildSign(t) {
      const s = this.L,
        e = as.fh - .27 - .22,
        o = -as.hw - .06;
      this.mesh(Y(new a(1.5, .44, .05), (t, s, e) => t.set(Math.floor(9 * (e + 1)) % 2 ? 9067054 : 7620639), !1), s.mat, 0, e, o, t.g);
      for (const i of [-.56, .56]) this.mesh(Y(new d(.016, .016, .3, 5), t => t.set(11045198), !1), s.mat, i, e + .22 + .14, o, t.g);
      const h = document.createElement("canvas");
      h.width = 512, h.height = 150;
      const r = h.getContext("2d");
      for (let i = 0; i < 3; i++) r.fillStyle = i % 2 ? "#8a5a2e" : "#a2713f", r.fillRect(0, 50 * i, 512, 50), r.fillStyle = "rgba(50,25,8,0.55)", r.fillRect(0, 50 * i + 47, 512, 3);
      r.strokeStyle = "rgba(70,40,15,0.28)", r.lineWidth = 2;
      for (let i = 0; i < 16; i++) {
        const t = 37 * i % 150;
        r.beginPath(), r.moveTo(0, t), r.bezierCurveTo(170, t + 6, 340, t - 5, 512, t + 2), r.stroke()
      }
      r.strokeStyle = "#4a2c12", r.lineWidth = 8, r.strokeRect(4, 4, 504, 142), r.fillStyle = "#3a3532";
      for (const [i, a] of [
          [20, 20],
          [492, 20],
          [20, 130],
          [492, 130]
        ]) r.beginPath(), r.arc(i, a, 6, 0, 7), r.fill();
      const c = ds("sign");
      let l = 84;
      for (r.font = "900 " + l + "px Arial, sans-serif"; r.measureText(c).width > 430 && l > 40;) l -= 4, r.font = "900 " + l + "px Arial, sans-serif";
      r.textAlign = "center", r.textBaseline = "middle", r.fillStyle = "rgba(255,225,170,0.35)", r.fillText(c, 258, 79), r.fillStyle = "#3b210c", r.fillText(c, 256, 77);
      const p = new i(h);
      p.colorSpace = n, p.anisotropy = 4, this.geos.push(p);
      const u = new y({
        map: p,
        roughness: .9
      });
      this.mats.push(u);
      const f = this.mesh(new g(1.45, .39), u, 0, e, o - .027, t.g);
      f.rotation.y = Math.PI, f.castShadow = !1, f.name = "tutSign"
    }
    buildTrap() {
      const s = this.L,
        e = as,
        i = e.x,
        o = It,
        a = fs() > es.indexOf("rope");
      let n = 1 / 0;
      const h = [.085 - e.hl, e.hl - .085];
      for (const t of h)
        for (const s of [-1, 1]) n = Math.min(n, this.gy(i + t, o + s * e.hw));
      const r = this.gy(i + e.post[0], o + e.post[1]),
        c = n + e.fh,
        l = this.trap = {
          g: new v,
          gy: n,
          pgy: r,
          px: i,
          pz: o,
          a: [a ? ns : 0, a ? ns : 0],
          v: [0, 0],
          bang: [a, a],
          piv: [],
          cut: !1,
          stubs: null,
          bodies: [],
          gone: !1
        },
        p = (t, e, i) => {
          const o = s._static(t, e, i);
          return l.bodies.push(o), o
        };
      l.g.position.set(i, n, o), this.root.add(l.g);
      const d = e.hw - .085;
      for (const t of h)
        for (const s of [-1, 1]) p($.ColliderDesc.cuboid(.085, e.fh / 2, .085), [i + t, n + e.fh / 2, o + s * d]);
      const u = (t, s, e, a, n, h) => p($.ColliderDesc.cuboid((s - t) / 2, h, (a - e) / 2), [i + (t + s) / 2, n, o + (e + a) / 2]);
      u(-e.hl, e.h0, -e.hw, e.hw, c - .115, .115), u(e.h1, e.hl, -e.hw, e.hw, c - .115, .115), u(e.h0, e.h1, -e.hw, -e.hz, c - .115, .115), u(e.h0, e.h1, e.hz, e.hw, c - .115, .115), u(-e.hl, e.hl, e.hw - .12, e.hw, c + .3, .3), u(e.hl - .12, e.hl, -e.hw, e.hw, c + .3, .3), u(-e.hl, .12 - e.hl, -e.hw, e.hw, c + .3, .3);
      for (const t of [-1, 1]) u(t > 0 ? e.h1 + .2 : -e.hl, t > 0 ? e.hl : e.h0 - .2, -e.hw, .12 - e.hw, c + .3, .3);
      p($.ColliderDesc.cuboid(.09, e.ph / 2, .09), [i + e.post[0], r + e.ph / 2, o + e.post[1]]);
      const f = this.gy(i + e.post2[0], o + e.post2[1]);
      l.p2y = f, p($.ColliderDesc.cuboid(.09, e.ph / 2, .09), [i + e.post2[0], f + e.ph / 2, o + e.post2[1]]), this.trapBody = a ? null : s._static($.ColliderDesc.cuboid((e.h1 - e.h0) / 2, .05, e.hz), [i + (e.h0 + e.h1) / 2, c - .05, o]), this.ropeCut = a, l.L = new w(i + e.top[0], n + e.top[1], o + e.top[2]), l.A = new w(i + e.post2[0] - e.peg[0], f + e.peg[1], o + e.post2[1]), l.B = new w(i + e.post[0] + e.peg[0], r + e.peg[1], o + e.post[1] + e.peg[2]), l.pts = Array.from({
        length: 19
      }, () => new w), l.upPts = Array.from({
        length: 11
      }, () => new w), this.ropeLay(l.A, l.B, .15, l.pts), this.ropeLay(l.L, l.A, .06, l.upPts);
      let m = 1e9;
      l.X = new w;
      for (const t of l.pts) {
        const s = Math.abs(t.x - i);
        s < m && (m = s, l.X.copy(t))
      }
      this.ropeMat = new y({
        vertexColors: !0,
        roughness: .94,
        metalness: 0
      }), this.mats.push(this.ropeMat), this.frayMat = new y({
        color: 15192996,
        roughness: .96
      }), this.mats.push(this.frayMat), l.rope = this.mesh(this.ropeGeo(18, 6), this.ropeMat, 0, 0, 0), l.rope.frustumCulled = !1, this.ropePaint(l.rope.geometry, 19, 0), this.ropeWrite(l.rope.geometry, l.pts, .034, 1), l.glow = this.mesh(this.ropeGeo(18, 6), this.glow(16769354, .55), 0, 0, 0), l.glow.castShadow = !1, l.glow.frustumCulled = !1, this.ropeWrite(l.glow.geometry, l.pts, .075, 0), l.up = this.mesh(this.ropeGeo(10, 6), this.ropeMat, 0, 0, 0), l.up.frustumCulled = !1, this.ropePaint(l.up.geometry, 11, 1.2), this.ropeWrite(l.up.geometry, l.upPts, .03, 1), l.show = [l.rope, l.glow, l.up], a && (l.rope.visible = l.glow.visible = l.up.visible = !1, this.ropeSplit(l.X, !0)), this.buildSign(l), rs().then(a => {
        if (!this.root || this.trap !== l) return;
        a.traverse(s => {
          const e = s.isMesh && s.geometry.attributes.color;
          if (!e || 4 !== e.itemSize) return;
          const i = e.count,
            o = new Float32Array(3 * i);
          for (let t = 0; t < i; t++) o[3 * t] = e.getX(t), o[3 * t + 1] = e.getY(t), o[3 * t + 2] = e.getZ(t);
          s.geometry.setAttribute("color", new t(o, 3))
        });
        const h = a.clone(!0);
        l.g.add(h), h.updateMatrixWorld(!0);
        for (const [t, s, i] of [
            [0, "doorL", e.h0],
            [1, "doorR", e.h1]
          ]) {
          const o = h.getObjectByName(s);
          if (!o) continue;
          const a = new v;
          a.position.set(i, e.hy, 0), l.g.add(a), a.updateMatrixWorld(!0), a.attach(o), l.piv[t] = a
        }
        const c = h.getObjectByName("post");
        if (c && c.parent) {
          c.position.y += r - n, c.updateWorldMatrix(!0, !1);
          const t = new w;
          c.getWorldPosition(t);
          const s = i + e.post[0] - t.x,
            a = o + e.post[1] - t.z,
            h = c.parent.worldToLocal(t.clone()),
            p = c.parent.worldToLocal(t.clone().add(new w(s, 0, a)));
          c.position.x += p.x - h.x, c.position.z += p.z - h.z;
          const d = c.clone(!0);
          d.name = "post2", c.parent.add(d), d.traverse(t => {
            if (!t.isMesh || !t.geometry) return;
            const s = t.geometry.clone();
            s.userData = Object.assign({}, t.geometry.userData, {
              shared: !1,
              keep: !1
            }), s.scale(-1, 1, 1);
            const e = s.index;
            if (e)
              for (let i = 0; i < e.count; i += 3) {
                const t = e.getX(i);
                e.setX(i, e.getX(i + 1)), e.setX(i + 1, t)
              }
            s.computeVertexNormals(), t.geometry = s, this.geos.push(s)
          }), c.parent.updateWorldMatrix(!0, !1);
          const u = c.parent.worldToLocal(new w(i + e.post2[0], l.p2y, o + e.post2[1]));
          d.position.copy(u), d.rotation.copy(c.rotation), d.scale.copy(c.scale)
        }
        l.fade = [], l.fadeM = [], l.g.traverse(t => {
          if (!t.isMesh || t === l.rope || t === l.glow || t === l.up) return;
          const e = Array.isArray(t.material) ? t.material[0] : t.material;
          if (!e || 2 === e.blending) return;
          t.receiveShadow = !0;
          const i = e.clone();
          i.transparent = !0, i.opacity = 1, i.depthWrite = !0, this.mats.push(i), e !== s.mat || l.lfade || (l.lfade = i), t.material = i, l.fade.push(i), l.fadeM.push([t, t.castShadow])
        }), l.op = 1, this.trapPose()
      }).catch(t => console.warn("trapdoor", t))
    }
    aim(t, s, e) {
      t.position.copy(s), t.quaternion.copy(As.setFromUnitVectors(Cs, e.normalize()))
    }
    ropeLay(t, s, e, i) {
      const o = i.length - 1;
      for (let a = 0; a <= o; a++) {
        const n = a / o,
          h = i[a];
        h.lerpVectors(t, s, n), h.y -= 4 * e * n * (1 - n)
      }
    }
    ropeGeo(s, i) {
      const o = s + 1,
        a = new Float32Array(o * i * 3),
        n = new Float32Array(o * i * 3),
        h = new Uint16Array(s * i * 6);
      let r = 0;
      for (let t = 0; t < s; t++)
        for (let s = 0; s < i; s++) {
          const e = t * i + s,
            o = t * i + (s + 1) % i,
            a = e + i,
            n = o + i;
          h[r++] = e, h[r++] = a, h[r++] = o, h[r++] = o, h[r++] = a, h[r++] = n
        }
      const c = new m;
      return c.setAttribute("position", new t(a, 3)), c.setAttribute("color", new t(n, 3)), c.setIndex(new t(h, 1)), c.boundingSphere = new u(new w, 40), c.userData.sides = i, c.attributes.position.setUsage(e), c
    }
    ropePaint(t, s, e) {
      const i = t.userData.sides,
        o = t.attributes.color,
        a = new h(15720628),
        n = new h(14205066),
        r = new h(10121280),
        c = new h;
      for (let h = 0; h < s; h++)
        for (let t = 0; t < i; t++) {
          const s = Math.sin(t / i * Math.PI * 6 + .62 * h + e);
          c.copy(s > .28 ? a : s < -.28 ? r : n), o.setXYZ(h * i + t, c.r, c.g, c.b)
        }
      o.needsUpdate = !0
    }
    ropeWrite(t, s, e, i) {
      const o = t.userData.sides,
        a = t.attributes.position,
        n = s.length;
      for (let h = 0; h < n; h++) {
        const t = s[h],
          r = s[Math.min(n - 1, h + 1)],
          c = s[Math.max(0, h - 1)];
        Bs.subVectors(r, c), Bs.lengthSq() < 1e-8 && Bs.set(1, 0, 0), Bs.normalize(), Fs.set(0, 1, 0), Math.abs(Bs.y) > .92 && Fs.set(1, 0, 0), Es.crossVectors(Fs, Bs).normalize(), Fs.crossVectors(Bs, Es).normalize();
        for (let s = 0; s < o; s++) {
          const n = s / o * Math.PI * 2 + .55 * h,
            r = e * (i ? 1 + .2 * Math.sin(3 * n) : 1),
            c = Math.cos(n) * r,
            l = Math.sin(n) * r;
          a.setXYZ(h * o + s, t.x + Es.x * c + Fs.x * l, t.y + Es.y * c + Fs.y * l, t.z + Es.z * c + Fs.z * l)
        }
      }
      a.needsUpdate = !0, t.computeVertexNormals()
    }
    ropeNear(t, s, e) {
      const i = this.trap.pts;
      let o = 1e9,
        a = 0;
      for (let f = 0; f < i.length - 1; f++) {
        const e = at(t, s, i[f], i[f + 1]);
        e < o && (o = e, a = f)
      }
      const n = i[a],
        h = i[a + 1];
      let r = 0,
        c = 1e9;
      const l = s.x - t.x,
        p = s.y - t.y,
        d = s.z - t.z,
        u = l * l + p * p + d * d || 1;
      for (let f = 0; f <= 8; f++) {
        const s = f / 8;
        Bs.copy(n).lerp(h, s);
        let e = ((Bs.x - t.x) * l + (Bs.y - t.y) * p + (Bs.z - t.z) * d) / u;
        e = e < 0 ? 0 : e > 1 ? 1 : e;
        const i = Math.hypot(Bs.x - (t.x + l * e), Bs.y - (t.y + p * e), Bs.z - (t.z + d * e));
        i < c && (c = i, r = s)
      }
      return e.d = o, e.at.copy(n).lerp(h, r), e.i = a, e
    }
    latchPos(t) {
      const s = this.trap,
        e = as,
        i = e.top[0] - e.h0,
        o = e.top[1] - e.hy,
        a = Math.cos(s.a[0]),
        n = Math.sin(s.a[0]);
      return t.set(s.px + e.h0 + i * a + o * n, s.gy + e.hy - i * n + o * a, s.pz + e.top[2])
    }
    ropeChain(t, s, e) {
      const i = t.map(t => t.clone()),
        o = i.map(t => t.clone()),
        a = i.map(() => 0),
        n = [];
      s && (a[0] = 1), e && (a[i.length - 1] = 1);
      for (let c = 0; c < i.length - 1; c++) n.push(i[c].distanceTo(i[c + 1]));
      const h = this.ropeGeo(i.length - 1, 6);
      this.ropePaint(h, i.length, 3 * Math.random()), this.ropeWrite(h, i, .034, 1);
      const r = this.mesh(h, this.ropeMat, 0, 0, 0);
      r.frustumCulled = !1;
      const p = new v;
      this.root.add(p);
      for (let d = 0; d < 6; d++) {
        const t = new c(.011, .08, 4);
        t.translate(0, .04, 0), this.geos.push(t);
        const s = new l(t, this.frayMat),
          e = d / 6 * Math.PI * 2;
        s.position.set(.018 * Math.cos(e), 0, .018 * Math.sin(e)), s.rotation.z = .65 * Math.cos(e), s.rotation.x = .65 * Math.sin(e), s.castShadow = !1, p.add(s)
      }
      return {
        p: i,
        o: o,
        pin: a,
        rest: n,
        mesh: r,
        fray: p,
        free: s ? i.length - 1 : 0,
        latch: !1,
        age: 0
      }
    }
    ropeKick(t, s, e) {
      const i = t.p.length - 1;
      for (let o = 0; o < t.p.length; o++) {
        if (t.pin[o]) continue;
        const a = 0 === t.free ? 1 - o / i : o / i,
          n = a * a;
        t.p[o].addScaledVector(e, n), t.o[o].copy(t.p[o]).addScaledVector(s, .016 * -n)
      }
    }
    ropeHang(t) {
      const s = t.pin[0] ? 0 : t.p.length - 1,
        e = t.p[s],
        i = t.p;
      let o = e.y;
      if (0 === s)
        for (let a = 1; a < i.length; a++) o -= t.rest[a - 1], i[a].set(e.x + .01 * a, o, e.z), t.o[a].copy(i[a]);
      else
        for (let a = i.length - 2; a >= 0; a--) o -= t.rest[a], i[a].set(e.x + .01 * (a - s), o, e.z), t.o[a].copy(i[a])
    }
    ropeSplit(t, s) {
      const e = this.trap;
      if (!e || e.chains || !e.pts) return;
      let i = 0,
        o = 1e9;
      for (let r = 0; r < e.pts.length; r++) {
        const s = e.pts[r].distanceToSquared(t);
        s < o && (o = s, i = r)
      }
      i = Math.max(2, Math.min(e.pts.length - 3, i));
      const a = this.ropeChain(e.pts.slice(0, i + 1), !0, !1),
        n = this.ropeChain(e.pts.slice(i), !1, !0),
        h = this.ropeChain(e.upPts, !0, !1);
      h.latch = !0, h.fray.visible = !0, s ? (this.ropeHang(a), this.ropeHang(n), this.latchPos(Ls), h.p[0].copy(Ls), this.ropeHang(h)) : (Bs.subVectors(e.B, e.A), Bs.y = 0, Bs.lengthSq() < 1e-6 && Bs.set(1, 0, 0), Bs.normalize(), Es.set(-Bs.z, 0, Bs.x), this.ropeKick(a, Fs.copy(Es).multiplyScalar(2.2).setY(1.2), Bs.copy(Es).multiplyScalar(.42).setY(.16)), this.ropeKick(n, Fs.copy(Es).multiplyScalar(-2.2).setY(1.2), Bs.copy(Es).multiplyScalar(-.42).setY(.16)), this.ropeKick(h, Fs.set(.4, -.8, .3), Bs.set(.12, -.2, .08)), this.g.fx.burst(t, $s, 16, 15192996, 3.2, .7), this.g.fx.puff(t, 10, 14205066, 1.6, .7)), e.chains = [a, n, h], e.show.push(a.mesh, n.mesh, h.mesh), e.rope.visible = e.glow.visible = e.up.visible = !1, this.ropeSim(0, 0)
    }
    ropeSim(t, s) {
      const e = this.trap;
      if (!e.chains) return;
      const i = Math.max(1, Math.min(4, Math.ceil(t / .016))),
        o = t / i;
      for (const a of e.chains) {
        a.latch && (this.latchPos(a.p[0]), a.o[0].copy(a.p[0]));
        for (let t = 0; t < i; t++) this.chainStep(a, o || 0);
        this.ropeWrite(a.mesh.geometry, a.p, .034, 1);
        const s = a.p[a.free];
        Bs.subVectors(s, a.p[0 === a.free ? 1 : a.free - 1]), Bs.lengthSq() < 1e-8 && Bs.set(0, -1, 0), a.fray.position.copy(s), a.fray.quaternion.setFromUnitVectors($s, Bs.normalize()), a.age += t, t > 0 && a.age < .45 && Math.floor(12 * a.age) !== Math.floor(12 * (a.age - t)) && this.g.fx.puff(s, 3, 15192996, .8, .45, Bs)
      }
    }
    chainStep(t, s) {
      if (s <= 0) return;
      const e = Math.pow(.86, 60 * s),
        i = t.p,
        o = t.o;
      for (let a = 0; a < i.length; a++) {
        if (t.pin[a]) continue;
        const n = i[a],
          h = o[a],
          r = (n.x - h.x) * e,
          c = (n.y - h.y) * e,
          l = (n.z - h.z) * e;
        h.copy(n), n.x += r, n.y += c - 28 * s * s, n.z += l
      }
      for (let a = 0; a < 7; a++)
        for (let s = 0; s < t.rest.length; s++) {
          const e = i[s],
            o = i[s + 1];
          let a = o.x - e.x,
            n = o.y - e.y,
            h = o.z - e.z;
          const r = Math.hypot(a, n, h) || 1e-4;
          if (r <= t.rest[s]) continue;
          const c = (r - t.rest[s]) / r,
            l = t.pin[s] ? 0 : 1,
            p = t.pin[s + 1] ? 0 : 1,
            d = l + p || 1;
          l && (e.x += a * c * l / d, e.y += n * c * l / d, e.z += h * c * l / d), p && (o.x -= a * c * p / d, o.y -= n * c * p / d, o.z -= h * c * p / d)
        }
      for (let a = 0; a < i.length; a++) {
        if (t.pin[a]) continue;
        const s = this.gy(i[a].x, i[a].z) + .04;
        i[a].y < s && (i[a].y = s, o[a].y < s && (o[a].y = s))
      }
    }
    trapPose() {
      const t = this.trap;
      t.piv[0] && (t.piv[0].rotation.z = -t.a[0]), t.piv[1] && (t.piv[1].rotation.z = t.a[1])
    }
    trapFrame(t, s, e) {
      const i = this.g,
        o = this.trap,
        a = as;
      if (!o) return;
      if (t = i.running && !i.paused ? t * (i.timeScale || 1) * (i.slowmo > 0 ? .3 : 1) : 0, o.cut) {
        const s = 4,
          e = Math.min(t, .05) / s;
        for (let t = 0; t < 2; t++)
          for (let n = 0; n < s; n++) {
            o.v[t] += (34 * Math.cos(o.a[t]) - 2.6 * o.v[t]) * e, o.a[t] += o.v[t] * e;
            const s = ns + .14;
            o.a[t] > s && (o.a[t] = s, !o.bang[t] && o.v[t] > 2 && (o.bang[t] = !0, L.play("hit_wood", .95, t ? .85 : .75), i.shake = Math.max(i.shake, .18), i.fx.puff(Ls.set(o.px + (t ? a.h1 + .1 : a.h0 - .1), o.gy + a.fh - .6, o.pz), 6, 14272410, .9, .9)), o.v[t] = .32 * -o.v[t])
          }
        this.trapPose()
      }
      this.ropeCut ? this.ropeSim(t, s) : (o.glow.visible = "rope" === e, o.glow.material.opacity = .35 + .35 * Math.sin(7 * s));
      const n = i.camera.position,
        h = o.px - a.hl - .35,
        r = o.px + a.hl + .45,
        c = o.pz - a.hw - .4,
        l = o.pz + a.hw + .4,
        p = o.gy + a.fh - .7,
        d = o.gy + a.fh + 1.25;
      let u = n.x > h && n.x < r && n.z > c && n.z < l && n.y > p && n.y < d;
      const f = i.player,
        m = f && f.parts && f.parts[1] && f.parts[1].mesh;
      if (!u && m && (u = function(t, s, e, i, o, a, n, h, r, c, l, p) {
          const d = o - s,
            u = a - e;
          let f = 0,
            m = 1;
          const g = (t, s, e, i) => {
            if (Math.abs(s) < 1e-6) return t >= e && t <= i;
            let o = (e - t) / s,
              a = (i - t) / s;
            if (o > a) {
              const t = o;
              o = a, a = t
            }
            return o > f && (f = o), a < m && (m = a), f <= m
          };
          return g(t, i - t, n, c) && g(s, d, h, l) && g(e, u, r, p)
        }(n.x, n.y, n.z, m.position.x, m.position.y, m.position.z, h, p, c, r, d, l)), !o.gone && this.ropeCut && !this.fall && f && !f.dead) {
        const t = f.pos(Ts);
        (this.i > 3 || Math.hypot(t.x - o.px, t.z - o.pz) < 4.5) && (o.gone = !0)
      }
      const g = u || o.gone ? 0 : 1;
      null == o.op && (o.op = 1);
      const y = t > 0 ? 1 - Math.exp(-Math.min(.05, t) * (o.gone && !u ? 2.6 : 12)) : 0;
      if (o.op += (g - o.op) * y, this.ropeMat) {
        const t = null == o.op ? 1 : o.op;
        if (this.ropeMat.opacity = t, this.frayMat.opacity = t, this.ropeMat.transparent = this.frayMat.transparent = t < .99, this.ropeMat.depthWrite = this.frayMat.depthWrite = t > .85, o.show)
          for (const s of o.show) s && (s.visible = s.visible && t > .03);
        if (o.chains)
          for (const s of o.chains) s.mesh.visible = t > .03, s.fray && (s.fray.visible = t > .03)
      }
      if (o.gone && o.op < .05 && o.bodies.length) {
        const t = this.L;
        for (const s of o.bodies) {
          try {
            A.removeRigidBody(s)
          } catch (k) {}
          const e = t.bodies.indexOf(s);
          e >= 0 && t.bodies.splice(e, 1)
        }
        o.bodies.length = 0
      }
      if (o.fade)
        for (const b of o.fade) b.opacity = o.op, b.depthWrite = o.op > .85;
      if (o.fadeM) {
        const t = o.op > .6;
        if (o.sh !== t) {
          o.sh = t;
          for (const [s, e] of o.fadeM) s.castShadow = e && t
        }
      }
      o.g.visible = o.op > .03
    }
    beamMat(t) {
      const s = new k({
        color: t,
        vertexColors: !0,
        transparent: !0,
        opacity: .85,
        blending: 2,
        depthWrite: !1,
        side: 2
      });
      return this.mats.push(s), s
    }
    buildMarkers() {
      const t = this.L.mat,
        e = this.ring = new v;
      this.root.add(e), this.ringMat = this.glow(16765773, .95), this.discMat = this.glow(16765773, .22), this.mesh(new o(.85, .07, 8, 40).rotateX(Math.PI / 2), this.ringMat, 0, .08, 0, e).castShadow = !1, this.mesh(new s(.85, 32).rotateX(-Math.PI / 2), this.discMat, 0, .04, 0, e).castShadow = !1, this.ringBeam = this.mesh(Is(.85, 2.4), this.beamMat(16769658), 0, 0, 0, e), this.ringBeam.castShadow = !1;
      const i = this.ringN = new v;
      i.visible = !1, this.root.add(i);
      for (const [s, o, a] of [
          [0, .5, .08],
          [1, .12, .04]
        ]) {
        const t = e.children[s].geometry;
        t.userData.shared = !0, this.mesh(t, this.glow(16765773, o), 0, a, 0, i).castShadow = !1
      }
      const n = s => {
        const e = new v;
        return this.root.add(e), e.visible = !1, this.mesh(Y(new c(.26, .42, 4).rotateX(Math.PI).translate(0, .21, 0), s, !1), t, 0, 0, 0, e), this.mesh(Y(new a(.16, .36, .16).translate(0, .6, 0), s, !1), t, 0, 0, 0, e), e
      };
      this.arrowY = n(16765773), this.arrowR = n(16726843);
      const h = new M;
      h.moveTo(-.45, 0), h.lineTo(0, .38), h.lineTo(.45, 0), h.lineTo(.45, .16), h.lineTo(0, .54), h.lineTo(-.45, .16), h.closePath();
      const r = new f(h).rotateX(Math.PI / 2);
      r.userData.shared = !1, this.chev = [];
      for (let s = 0; s < 3; s++) {
        const t = this.mesh(r, this.glow(16765773, .8), 0, this.gy(0, Wt) + .05, Wt + .55 + .42 * s);
        t.castShadow = !1, t.rotation.y = Math.PI, t.scale.z = -1, this.chev.push(t)
      }
      const p = new b(.075, 8, 6),
        d = this.glow(16769658, .95);
      this.geos.push(p), this.arc = [];
      for (let s = 0; s < 14; s++) {
        const t = new l(p, d);
        t.visible = !1, this.root.add(t), this.arc.push(t)
      }
      const u = this._land = new v;
      u.visible = !1, this.root.add(u);
      const m = new k({
        color: 16769354,
        depthTest: !1,
        transparent: !0,
        opacity: .96
      });
      this.mats.push(m);
      const g = t => {
        const s = new a(1.2, .06, .16);
        this.geos.push(s);
        const e = new l(s, m);
        return e.rotation.y = t, e.renderOrder = 6, e
      };
      u.add(g(Math.PI / 4), g(-Math.PI / 4));
      const y = new x(.58, .78, 22).rotateX(-Math.PI / 2);
      this.geos.push(y);
      const w = new l(y, this.glow(16769354, .7));
      w.renderOrder = 5, u.add(w)
    }
    buildDom() {
      const t = document.getElementById("hud");
      if (!t) return;
      const s = this.el = document.createElement("div");
      s.id = "tut", s.className = this.touch ? "touch" : "desk", s.innerHTML = `<div class="tut-top"><div class="tut-dots">${es.map(()=>"<i></i>").join("")}</div><div class="tut-title"><b></b><em></em></div><div class="tut-btns"><button type="button" class="btn blue tut-step"><span>${ds("skipStep")}</span><i class="tsk"></i></button>${this.replay?`<button type="button" class="btn tut-skip"><span>${ds("skip")}</span><i class="tsk two"></i></button>`:""}</div></div>\n      <div class="tut-glyph"></div><div class="tut-ghost"></div><div class="tut-ok"><svg viewBox="0 0 120 120"><circle cx="60" cy="60" r="52" fill="#2fcf6a" stroke="#fff" stroke-width="7"/><path class="ck" d="M34 62l18 18 36-40" fill="none" stroke="#fff" stroke-width="13" stroke-linecap="round" stroke-linejoin="round"/></svg><i class="rays"></i><b></b></div><div class="tut-off"></div><div class="tut-slice hidden"><b></b><span></span><i class="sl-ghost"><i class="ic i-attack"></i><i class="sl-line"></i></i></div>\n      <div class="tut-act hidden"><div class="ta-btn"><i class="ic i-kick"></i><b class="key">C</b></div><span class="ta-cap"></span></div><div class="tut-fing hidden"><div class="tf-mv"><div class="tf-rot"><div class="tf-in"><div class="tf-tap"><i class="tf-img"></i></div></div></div></div><span class="tf-cap"></span></div><div class="tut-card hidden"></div><div class="tut-nob hidden"><i class="ic i-bomb"></i><b>${ds("nob")}</b><i class="nob-ar"></i></div>`, t.appendChild(s), this.$ = t => s.querySelector(t), this.onRz = () => {
        this._rzU = performance.now() + 800;
        const t = this.$ && this.$(".tut-fing");
        t && (t._x = t._y = -1e4);
        const s = this.$ && this.$(".tut-glyph");
        s && (s._r = s._b = s._dg = null);
        const e = this.$ && this.$(".tut-ghost");
        e && (e._k = null), ot(), this.el && this.place()
      }, addEventListener("resize", this.onRz), addEventListener("orientationchange", this.onRz), this.onAct = t => {
        "KeyC" !== t.code && "KeyV" !== t.code || t.repeat || (this.kickedAt = this.T)
      }, addEventListener("keydown", this.onAct), this.onActP = t => {
        t.target && t.target.closest && t.target.closest('#btn-kick, #tut-kick, #acts [data-a="kick"]') && (this.kickedAt = this.T)
      }, addEventListener("pointerdown", this.onActP, !0), addEventListener("touchstart", this.onActP, {
        capture: !0,
        passive: !0
      });
      const e = this.$(".tut-step");
      e && (e.onclick = t => {
        t.stopPropagation(), e.classList.remove("hit"), e.classList.add("hit"), this.skipStep()
      });
      const i = this.$(".tut-act .ta-btn");
      i && i.addEventListener("touchstart", t => {
        const s = this.$(".tut-act");
        if (!s || s.classList.contains("hidden") || !s.classList.contains("touch")) return;
        t.cancelable && t.preventDefault(), t.stopPropagation();
        const e = this.g.input;
        e && ("grab" === s._k ? e.grab = !0 : "kick" === s._k && (e.kick = !0))
      }, {
        passive: !1
      });
      const o = this.$(".tut-skip");
      if (o && (o.onclick = t => {
          t.stopPropagation(), L.play("click", .5), this.skip()
        }), this.touch && !this.trick()) {
        const s = this.kickBtn = document.createElement("button");
        s.type = "button", s.id = "tut-kick", s.className = "touch-btn small hidden", s.innerHTML = '<i class="ic i-kick"></i>', t.appendChild(s), s.addEventListener("touchstart", t => {
          t.preventDefault(), s.classList.add("on"), this.kick()
        }, {
          passive: !1
        }), s.addEventListener("touchend", () => s.classList.remove("on")), s.addEventListener("click", () => this.kick())
      }
    }
    dummy(t, s, e, i = Math.PI) {
      const o = this.g.spawnEnemy({
        dummy: !0,
        pos: [t, this.gy(t, s) + .05, s],
        idx: this.g.enemies.length % 2,
        skinTex: $t
      });
      return o.tut = e, o.holdFace = i, o.home = [t, s], o
    }
    alive(t) {
      return t && !t.rag.dead && this.g.enemies.includes(t)
    }
    spawnHang() {
      const t = as,
        s = t.x + (t.h0 + t.h1) / 2,
        e = It,
        i = this.hang = this.dummy(s, e, "hang");
      return this.teleport(i.rag, [s, this.trap.gy + t.fh + .02, e]), i
    }
    spawnStrike() {
      return this.hit = this.dummy(0, It, "strike")
    }
    spawnGroup() {
      this.group = ss.map(([t, s]) => this.dummy(t, qt + s, "group"))
    }
    cutRope(t) {
      if (this.ropeCut) return;
      this.ropeCut = !0;
      const s = this.g,
        e = this.trap,
        i = as;
      if (this.trapBody) {
        try {
          A.removeRigidBody(this.trapBody)
        } catch (o) {}
        const t = this.L.bodies.indexOf(this.trapBody);
        t >= 0 && this.L.bodies.splice(t, 1), this.trapBody = null
      }
      if (e.cut = !0, e.v[0] = 2.4, e.v[1] = 1.5, this.ropeSplit(t, !1), s.fx.burst(t, ws.set(0, 1, 0), 24, 15257738, 4.5, 1.1), s.fx.puff(t, 6, 15786672, 1.2, .8), L.play("slice", .9, 1.1), L.play("trap_plate", .8, 1.15), s.fx.puff(Ls.set(e.px + (i.h0 + i.h1) / 2, e.gy + i.fh - .2, e.pz), 12, 14272410, 1.1, 1.1), s.hitStop = Math.max(s.hitStop || 0, .08), s.shake = Math.max(s.shake, .28), this.hang) {
        this.fall = {
          e: this.hang,
          t: 0
        };
        for (const t of [Q.larmL, Q.larmR]) {
          const s = this.hang.rag.parts[t];
          s && s.body.applyImpulse({
            x: 0,
            y: 3.2 * s.mass,
            z: 0
          }, !0)
        }
      }
    }
    fallStep(t) {
      const s = this.fall;
      if (!s || !this.alive(s.e)) return this.fall = null, void this.mark("rope");
      s.t += t;
      const e = s.e.rag.parts[0].body.translation();
      (s.t > .15 && e.y < this.gy(e.x, e.z) + 1.2 || s.t > 2.2) && this.land(s.e)
    }
    land(t) {
      const s = this.g,
        e = t.rag;
      this.fall = null;
      const i = e.pos(Ls);
      i.y = this.gy(i.x, i.z) + .1, e._fastUp = 1, e.knockDown(.28), e.kick(Ts.set(-i.x, 0, -4.18 - i.z).normalize().setY(.28).normalize(), 2.1, 2.8, 1.1), this.stun = {
        e: t,
        t: .2
      }, L.play("body_hard", 1, .85), L.play("stomp", .55, 1.15), s.fx.puff(i, 16, 14272928, 2.4, 1.3), s.fx.burst(e.partPos(Q.head, Ts), ws.set(0, 1, 0), 12, 16769354, 3, .8), s.shake = Math.max(s.shake, .42), s.hitStop = Math.max(s.hitStop || 0, .07), s.camPunch = Math.max(s.camPunch || 0, .7), s.ui.notify("stamp", {
        t: ds("stun"),
        color: "#ffe14a",
        at: e,
        me: !0
      }), t.tut = "strike", this.hit = t, this.hang = null, this.mark("rope")
    }
    swipePtr(t) {
      const s = this.g;
      if (!s || s.paused || s.ui && s.ui.modalKind) return;
      if (!(this._hint && this._slash && t && this.alive(this.hit))) return;
      const e = this.g && this.g.player;
      if (!e || !e.armed) return;
      const i = Z.point(t.clientX, t.clientY);
      if ("pointerdown" === t.type) {
        if (null != t.button && 0 !== t.button) return;
        return void(this._sd = {
          x: i.x,
          y: i.y,
          id: t.pointerId
        })
      }
      if (!this._sd || null != t.pointerId && t.pointerId !== this._sd.id) return;
      if ("pointerup" === t.type || "pointercancel" === t.type) return void(this._sd = null);
      const o = i.x - this._sd.x,
        a = i.y - this._sd.y,
        n = this._slash,
        h = n.x1 - n.x0,
        r = n.y1 - n.y0,
        c = (o * h + a * r) / (Math.hypot(h, r) || 1);
      c > 34 && c / (Math.hypot(o, a) || 1) > .62 && (this.g.input.swing = !0, this._sd = null)
    }
    slashLine(t, s, e, i) {
      let o = document.getElementById("tut-slash");
      o || (o = document.createElement("i"), o.id = "tut-slash", o.innerHTML = '<b class="sl-shade"></b><b class="sl-bar"></b><i class="sl-dot"></i><i class="sl-arrow">▶</i><i class="sl-end"></i>', (this.el || document.body).appendChild(o));
      const a = e - t,
        n = i - s;
      o.style.display = "block", o.style.width = Math.max(48, Math.hypot(a, n)) + "px", o.style.transform = `translate(${t}px, ${s}px) rotate(${Math.atan2(n,a)}rad)`
    }
    slashSword(t, s, e, i, o, a, n, h, r) {
      const c = this.el || document.body,
        l = e + .7,
        p = null == i ? 1 : i,
        d = null != o ? Math.hypot(n - o, h - a) : 160,
        u = Math.max(46, Math.min(92, .32 * d)),
        f = (t, s, e, i, o) => {
          let a = document.getElementById(t);
          a || (a = document.createElement("img"), a.id = t, a.alt = "", a.src = "assets/sword.webp", o && (a.className = "tut-sword-ghost"), c.appendChild(a));
          const n = o ? .78 * u : u;
          a.style.display = "block", a.style.opacity = String(Math.max(0, i)), a.style.width = a.style.height = n + "px", a.style.transform = `translate(${s}px, ${e}px) translate(-50%, -50%) rotate(${l}rad)`
        },
        m = t => {
          const s = Math.max(0, (r || 0) - t);
          return [o + (n - o) * s, a + (h - a) * s]
        };
      if (null != o) {
        const t = m(.2),
          s = m(.1);
        f("tut-sword-b", t[0], t[1], .22 * p, !0), f("tut-sword-a", s[0], s[1], .42 * p, !0)
      }
      f("tut-sword", t, s, p, !1)
    }
    placeSlice(t, s) {
      const e = this.$ && this.$(".tut-slice");
      if (!e) return;
      const i = e.querySelector("b"),
        o = e.querySelector("span"),
        a = t - 150,
        n = s - 6;
      i && (i.style.left = a + "px", i.style.top = n - 28 + "px", i.style.transform = "translate(-50%, -100%)"), o && (o.style.left = a + "px", o.style.top = n + "px", o.style.transform = "translate(-50%, 0)")
    }
    hintShow() {
      if (this._hint) return;
      this._hint = {
        on: 1
      };
      const t = this.$ && this.$(".tut-slice");
      if (t && (!this._toss || this._toss.done)) {
        t.classList.remove("hidden", "toss"), t.classList.add("thru");
        const s = t.querySelector("b"),
          e = t.querySelector("span");
        s && (s.textContent = ds("sliceGo")), e && (e.textContent = ds("swipe"))
      }
    }
    bindSlice(t) {
      t && !t._on && (t._on = t => {
        this._toss && !this._toss.done && (t.cancelable && t.preventDefault(), t.stopPropagation(), this.tossPtr(t))
      }, t.addEventListener("pointerdown", t._on), t.addEventListener("pointermove", t._on), t.addEventListener("pointerup", t._on), t.addEventListener("pointercancel", t._on))
    }
    finClear() {
      this._hint = null, this.fin = null, this._sp = null, this._sd = null, this._slash = null, this._slashSide = null, this._pull = 0;
      const t = this.g && this.g.player;
      if (t && (t._finSwing = 0, t._slashArc = null), this.g && (this.g.camOverride = null), this._toss && !this._toss.done) return;
      const s = this.$ && this.$(".tut-slice");
      s && (s.classList.add("hidden"), s.classList.remove("toss", "thru"));
      for (const e of ["tut-slash", "tut-sword", "tut-sword-a", "tut-sword-b"]) {
        const t = document.getElementById(e);
        t && (t.style.display = "none")
      }
    }
    finFrame(t) {
      this._hint && !this.g.paused && (this.alive(this.hit) ? this.cutHint() : this.finClear())
    }
    cutHint() {
      const t = this.hit && this.hit.rag,
        s = this.g.player,
        e = this.g.ui,
        i = this.g.camera;
      if (!(t && s && e && e.project && i && s.armed)) return;
      i.updateMatrixWorld();
      const o = t.partPos(Q.chest, zs),
        a = e.project(o);
      if (!a) return;
      const n = e.project(t.partPos(Q.head, Ls)),
        h = e.project(t.partPos(Q.pelvis, Ts));
      let r = 120;
      n && h ? r = Math.hypot(n[0] - h[0], n[1] - h[1]) : n && (r = 2.4 * Math.hypot(n[0] - a[0], n[1] - a[1])), r = Math.max(40, r);
      const c = Math.max(56, Math.min(140, .55 * r)),
        l = a[0] - c,
        p = a[1] - .78 * c,
        d = a[0] + c,
        u = a[1] + .78 * c;
      let f = "a";
      s.gripTip ? s.gripTip(Ms, ws) : s.partPos(Q.larmR, Ms);
      let m = e.project(Ms);
      if (m || (m = e.project(s.partPos(Q.chest, Ms))), m) {
        const t = (m[0] - l) ** 2 + (m[1] - p) ** 2,
          e = (m[0] - d) ** 2 + (m[1] - u) ** 2,
          i = e < t ? "b" : "a",
          o = Math.abs(Math.sqrt(t) - Math.sqrt(e));
        f = this._slashSide && (o < 36 || s.attackT >= 0 || this._sd) ? this._slashSide : i
      } else this._slashSide && (f = this._slashSide);
      this._slashSide = f;
      const g = "b" === f ? d : l,
        y = "b" === f ? u : p,
        k = "b" === f ? l : d,
        b = "b" === f ? p : u;
      this.slashLine(g, y, k, b), this._slash = {
        x0: g,
        y0: y,
        x1: k,
        y1: b
      };
      const x = (this.anim || 0) % 1.55 / 1.55;
      let v = 0,
        M = 1;
      if (x < .24) v = 0, M = .7;
      else if (x < .7) {
        const t = (x - .24) / .46;
        v = t * t * (3 - 2 * t)
      } else x < .84 ? v = 1 : (v = 1, M = Math.max(0, 1 - (x - .84) / .16));
      const w = Math.atan2(b - y, k - g),
        _ = .5 * (1 - Math.min(1, v / .4));
      if (this.slashSword(g + (k - g) * v, y + (b - y) * v, w - _, M, g, y, k, b, v), this.placeSlice(a[0] + 150, a[1] - Math.max(36, .7 * r)), s.attackT < 0) {
        const t = ws.copy(o).project(i);
        if (t.z > 1) return;
        const e = t.z,
          a = Z.w || innerWidth,
          n = Z.h || innerHeight,
          h = (t, s, o) => o.set(t / a * 2 - 1, 1 - s / n * 2, e).unproject(i);
        h(g, y, _s), h(k, b, Ss);
        const r = s.partPos(Q.chest, Ms),
          c = t => {
            let e = t.x - r.x,
              i = t.y - r.y,
              o = t.z - r.z,
              a = Math.hypot(e, i, o) || 1;
            e /= a, i /= a, o /= a;
            const n = s.face,
              h = Math.cos(n),
              c = Math.sin(n);
            return [Math.max(-1.9, Math.min(1.6, Math.atan2(e * h - o * c, e * c + o * h))), Math.max(-1.05, Math.min(1.5, Math.asin(Math.max(-1, Math.min(1, i)))))]
          };
        s._slashArc = [c(_s), c(Ss)]
      }
    }
    slash(t, s) {
      if (!this.fin || "aim" !== this.fin.phase || this._slashed || !this.alive(this.hit)) return;
      this._slashed = 1;
      const e = this.hit,
        i = this.g,
        o = e.rag,
        a = i.camera;
      a.updateMatrixWorld();
      const n = a.matrixWorld.elements,
        h = function(t, s, e, i, o) {
          const a = Math.hypot(i, o) || 1,
            n = i / a,
            h = -o / a,
            r = t[0] * n + s[0] * h,
            c = t[1] * n + s[1] * h,
            l = t[2] * n + s[2] * h,
            p = e[1] * l - e[2] * c,
            d = e[2] * r - e[0] * l,
            u = e[0] * c - e[1] * r,
            f = Math.hypot(p, d, u) || 1;
          return [p / f, d / f, u / f]
        }([n[0], n[1], n[2]], [n[4], n[5], n[6]], [-n[8], -n[9], -n[10]], t, s),
        r = o.partPos(Q.chest, zs).clone(),
        c = new w(h[0], h[1], h[2]),
        l = {
          k: "slice",
          n: c,
          p: r.clone()
        };
      this._finCut = 1;
      let p = null;
      try {
        p = i.doCut(o, Q.chest, l, r, c, !0)
      } catch (u) {
        p = null
      }
      if (!p) try {
        p = i.doCut(o, Q.pelvis, {
          k: "slice",
          n: c,
          p: r.clone()
        }, r, c, !0)
      } catch (u) {
        p = null
      }
      if (!p && !o.dead) try {
        i.applyHit(o, Q.chest, 999, {
          x: c.x,
          y: Math.max(.2, c.y),
          z: c.z
        }, {
          knock: 140,
          slice: .9,
          id: "machete"
        }, !0, e)
      } catch (u) {}
      i.fx && (i.fx.burst(r, c, 40, 16773570, 7.5, 1.35), i.fx.burst(r, c, 26, 11735578, 6, 1.15), i.fx.puff(r, 12, 16771232, 1.8, 1)), i.flash && i.flash(r, 80, .32), i.shake = Math.max(i.shake || 0, .18), i.hitStop = Math.max(i.hitStop || 0, .06), i.camPunch = Math.max(i.camPunch || 0, .22), L.play("sever", 1, .78), L.play("slice", .95, .72);
      try {
        i.ui.flyCombo && i.ui.flyCombo(B(2), r.clone())
      } catch (u) {}
      const d = o.pieces && o.pieces[o.pieces.length - 1];
      d && d.body && d.body.applyImpulse({
        x: c.x * d.mass * 5,
        y: 2.4 * d.mass,
        z: c.z * d.mass * 5
      }, !0), this.fin.phase = "hold", this.fin.hold = .85, this.hideSlash(), this.mark("strike")
    }
    hideSlash() {
      const t = this.$ && this.$(".tut-slice");
      t && t.classList.add("hidden");
      for (const s of ["tut-slash", "tut-sword", "tut-sword-a", "tut-sword-b"]) {
        const t = document.getElementById(s);
        t && (t.style.display = "none")
      }
    }
    sliceShow(t) {
      if (this._sliceShown || !t || !t.rag) return;
      this._sliceShown = 1;
      const s = this.g,
        e = t.rag,
        i = e.partPos(Q.chest, zs).clone(),
        o = s.player,
        a = new w(0, .2, 1);
      if (o) {
        const t = o.pos(Ms);
        a.set(i.x - t.x, .28, i.z - t.z), a.lengthSq() < 1e-4 && a.set(0, .2, 1), a.normalize()
      }
      const n = new w(-a.z, 0, a.x);
      n.lengthSq() > 1e-6 && n.normalize();
      const h = n.clone().addScaledVector(a, .2);
      h.y += .42, h.normalize();
      const r = e.parts[Q.chest];
      let c = !1;
      if (r && !r.sliced) try {
        c = !!s.doCut(e, Q.chest, {
          k: "slice",
          n: h,
          p: i.clone()
        }, i, h, !0)
      } catch (d) {
        c = !1
      }
      const l = (t, s, e) => {
          t && s > 0 && (t.applyImpulse({
            x: h.x * s * 8 * e,
            y: 3.4 * s,
            z: h.z * s * 8 * e
          }, !0), t.applyTorqueImpulse({
            x: n.x * s * 1.4,
            y: .2 * s,
            z: n.z * s * 1.4
          }, !0))
        },
        p = e.pieces && e.pieces[e.pieces.length - 1];
      if (p && l(p.body, p.mass, 1), r && l(r.body, r.mass, -1), s.fx) {
        s.fx.burst(i, h, 28, 16774864, 10, 1.5), s.fx.burst(i, h, 16, 16777215, 12, .8), s.fx.burst(i, a, 14, 16769354, 7, 1.1);
        for (let t = -5; t <= 5; t++) s.fx.trail(i.clone().addScaledVector(n, .18 * t), t % 2 ? 16773570 : 16777215, 1.5)
      }
      if (s.flash && s.flash(i, 70, .26), c && (L.play("sever", 1, .74), L.play("slice", 1, .68)), c && e && !e.dead) try {
        s.kill(e, t, !0, !1)
      } catch (d) {}
      s._moScale = .18, s.slowmo = Math.max(s.slowmo || 0, .7), this._sliceMo = s.time + .7, s._camStill = s.time + 2.15, s.shake = 0, s.camPunch = 0, s._punchS = 0, s.hitStop = 0, this.hideSlash()
    }
    lineKick(t, s) {
      if (!this._kickGo || !this.alive(this.kickE)) return;
      let e = -s.x,
        i = Dt - s.z,
        o = Math.hypot(e, i) || 1;
      t.face = Math.atan2(e / o, i / o)
    }
    popKick(t, s) {
      let e = -s.x,
        i = Dt - s.z,
        o = Math.hypot(e, i) || 1;
      e /= o, i /= o;
      let a = s.x + 2.45 * e,
        n = s.z + 2.45 * i;
      const h = Math.hypot(a, n - Dt);
      if (h < 1.8) {
        const t = 1.8 / (h || 1);
        a *= t, n = Dt + (n - Dt) * t
      }
      Math.hypot(a - s.x, n - s.z) < 1.9 && (a = s.x + 1.9 * e, n = s.z + 1.9 * i);
      const r = this.dummy(a, n, "kick"),
        c = this.gy(a, n);
      this.teleport(r.rag, [a, c + .05, n]);
      for (const p of r.rag.parts) p.body && (p.body.setLinvel({
        x: 0,
        y: 0,
        z: 0
      }, !0), p.body.setAngvel({
        x: 0,
        y: 0,
        z: 0
      }, !0));
      this.kickE = r, this._kickIn = {
        t: .5
      }, this._kickLined = 0;
      const l = this.g;
      l.fx.burst(Ls.set(a, c + .2, n), ws.set(0, 1, 0), 22, 16769354, 4.5, 1), l.fx.puff(Ts.set(a, c + .15, n), 16, 15786672, 2.2, 1.3), l.fx.puff(_s.set(a, c + 1.1, n), 8, 16774864, 1.1, .9), L.play("whoosh", .8, .9), L.play("body_soft", .35, 1.25), l.camPunch = Math.max(l.camPunch || 0, .35), t.face = Math.atan2(e, i)
    }
    pitHit(t, s, e, i) {
      const o = 2.15,
        a = e - t,
        n = i - s,
        h = t,
        r = s - Dt,
        c = a * a + n * n;
      if (c < 1e-6) return Math.hypot(h, r) < o;
      const l = 2 * (h * a + r * n),
        p = h * h + r * r - o * o,
        d = l * l - 4 * c * p;
      if (d < 0) return !1;
      const u = Math.sqrt(d),
        f = (-l - u) / (2 * c),
        m = (-l + u) / (2 * c);
      return p < 0 || f > .02 && f < 1 || m > .02 && m < 1
    }
    around(t, s, e, i, o) {
      let a = e - t,
        n = i - s,
        h = Math.hypot(a, n) || 1;
      a /= h, n /= h;
      const r = t,
        c = s - Dt,
        l = Math.hypot(r, c);
      if (l < 3.1500000000000004 || this.pitHit(t, s, e, i)) {
        const o = Math.sign(r * (i - s) - c * (e - t)) || (t >= 0 ? 1 : -1);
        let h = -c / (l || 1) * o,
          p = r / (l || 1) * o;
        l < 2.45 && (h += r / (l || 1), p += c / (l || 1));
        const d = Math.hypot(h, p) || 1;
        a = h / d, n = p / d
      }
      return o.set(a, 0, n)
    }
    foeHop(t) {
      const s = this.foe;
      if (!s || !this.alive(s) || "active" !== s.rag.state) return;
      const e = this.g.player;
      if (!e) return;
      if (s._hop = (null == s._hop ? .6 : s._hop) - t, s._hop > 0) return;
      const i = s.rag.pos(Ls),
        o = e.pos(Ts),
        a = Math.hypot(o.x - i.x, o.z - i.z);
      if (a < .7 || a > 5.5 || this.pitHit(i.x, i.z, o.x, o.z)) return void(s._hop = .35);
      s._hop = 1.15;
      const n = this.around(i.x, i.z, o.x, o.z, ws);
      for (const h of [s.rag.parts[0], s.rag.parts[1]]) h && h.body && h.body.applyImpulse({
        x: n.x * h.mass * 2.4,
        y: 3.2 * h.mass,
        z: n.z * h.mass * 2.4
      }, !0)
    }
    foeRun() {
      const t = this.foe;
      if (!t || !this.alive(t)) return;
      const s = this.g.player;
      if (!s) return;
      if (this.g.tricks && this.g.tricks.hold && this.g.tricks.hold.e === t || "active" !== t.rag.state || t.rag.dead) return void(t.tutWalk = null);
      const e = t.rag.pos(Ls),
        i = s.pos(Ts),
        o = Math.hypot(i.x - e.x, i.z - e.z);
      if (t.holdFace = Math.atan2(i.x - e.x, i.z - e.z), o < 1.25) return t.tutWalk = null, void(t.rag.run = !1);
      const a = t.tutWalk || (t.tutWalk = new w);
      this.around(e.x, e.z, i.x, i.z, a), t.rag.run = o > 2.2
    }
    holdGrab(t) {
      if ("fight" !== this.id || "play" !== this.phase || !this.alive(this.foe)) return !1;
      const s = this.g.tricks && this.g.tricks.hold;
      return !(!s || s.e !== this.foe || this._toss && this._toss.done || (this.aimArc(0), this.tossFling(), 0))
    }
    hideArc() {
      for (const t of this.arc) t.visible = !1;
      this._land && (this._land.visible = !1)
    }
    aimArc(t) {
      const s = this.g,
        e = s.player,
        i = this.foe;
      if (!e || !i || !i.rag) return null;
      const o = i.rag.partPos(Q.chest, zs);
      let a = -o.x,
        n = Dt - o.z,
        h = Math.hypot(a, n) || 1;
      a /= h, n /= h;
      const r = Math.atan2(a, n);
      e.face = r;
      const c = Math.min(.05, t > 0 ? t : 0);
      if (c > 0) {
        let t = r - s.camYaw;
        for (; t > Math.PI;) t -= 2 * Math.PI;
        for (; t < -Math.PI;) t += 2 * Math.PI;
        let e = t * (1 - Math.exp(2.4 * -c));
        const i = 1.15 * c;
        e > i ? e = i : e < -i && (e = -i), s.camYaw += e
      }
      s._camManualT = s.time, s._markFocus = {
        kind: "goal",
        pos: {
          x: 0,
          y: 1.2,
          z: Dt
        },
        until: s.time + 1.6
      };
      const l = J.gravity,
        p = Math.min(8.5, Math.max(1.15, .98 * h)),
        d = this.gy(o.x + a * p, o.z + n * p),
        u = Math.max(.3, o.y - d),
        f = 5.4 + Math.min(2.4, .16 * p),
        m = (f + Math.sqrt(f * f + 2 * l * u)) / l,
        g = p / Math.max(.22, m),
        y = this._toss || (this._toss = {
          t: 0,
          done: 0,
          fly: 0,
          dir: new w,
          land: new w
        });
      y.dir.set(a, 0, n), y.vh = g, y.vy = f, y.tf = m, y.land.set(o.x + a * p, d + .08, o.z + n * p);
      const k = this.arc.length;
      for (let x = 0; x < k; x++) {
        const t = (x + 1) / (k + 1),
          s = t * m,
          e = this.arc[x];
        e.visible = !0, e.position.set(o.x + a * g * s, o.y + f * s - .5 * l * s * s, o.z + n * g * s), e.scale.setScalar(.75 + .55 * (1 - t))
      }
      const b = this._land;
      if (b) {
        b.visible = !0, b.position.copy(y.land);
        const t = 1 + .14 * Math.sin(9 * (this.anim || 0));
        b.scale.setScalar(t)
      }
      return y
    }
    tossFling() {
      const t = this._toss;
      if (!t || t.done || !t.vh) return;
      t.done = 1, t.fly = .85;
      const s = this.g,
        e = s.tricks,
        i = s.player,
        o = e && e.hold && e.hold.e || this.foe,
        a = this.$ && this.$(".tut-slice");
      if (a && (a.classList.add("hidden"), a.classList.remove("toss")), this.grabbed = !0, !o || !o.rag || o.rag.dead) return void(e && e.hold && e.drop());
      const n = t.dir,
        h = Math.hypot(n.x, n.z) || 1,
        r = {
          x: n.x / h * t.vh,
          y: t.vy,
          z: n.z / h * t.vh
        };
      i && (i.face = Math.atan2(n.x, n.z)), e && e.hold && e.drop();
      for (const c of o.rag.parts) c.body && !c.detached && (c.body.setLinvel(r, !0), c.body.setAngvel({
        x: n.z / h * 5,
        y: .25,
        z: -n.x / h * 5
      }, !0));
      o.rag.knockDown(.9), o.trickT = s.time, o.trickBy = "throw", L.play("whoosh", .9, .75), s.camPunch = Math.max(s.camPunch || 0, .55), s.shake = Math.max(s.shake || 0, .35), s.hitStop = Math.max(s.hitStop || 0, .06)
    }
    tossFrame(t) {
      const s = this.g.tricks,
        e = "fight" === this.id && s && s.hold && s.hold.e === this.foe && this.alive(this.foe);
      if (e && (!this._toss || !this._toss.done)) return void this.aimArc(t);
      const i = this._toss;
      if (i && i.done) {
        if (i.fly -= t, i.fly <= 0) return this.hideArc(), void(this._toss = null);
        for (const t of this.arc) t.visible = !0;
        this._land && (this._land.visible = !0)
      } else e || this.hideArc()
    }
    kickAssist(t) {
      if ("kick" !== this.id || !this._kickGo || !this.alive(this.kickE) || !t) return !1;
      if (this._kickRun) return !0;
      const s = t.pos(Ms),
        e = this.kickE.rag.pos(ws),
        i = e.x - s.x,
        o = e.z - s.z,
        a = Math.hypot(i, o) || 1;
      if (t.face = Math.atan2(i / a, o / a), a > 3.3) return this._kickRun = {
        t: 2.6
      }, t.run = !0, !0;
      const n = Math.min(6.5, 4.5 * Math.max(0, a - 1.05));
      for (const h of [t.parts[0], t.parts[1]]) h && h.body && h.body.applyImpulse({
        x: i / a * h.mass * n,
        y: 1.5 * h.mass,
        z: o / a * h.mass * n
      }, !0);
      return L.play("whoosh", .75, .78), this.g.camPunch = Math.max(this.g.camPunch || 0, .45), !1
    }
    steerHero(t) {
      const s = this._kickRun;
      if (!s || !t || !this.alive(this.kickE)) return void(this._kickRun = null);
      const e = t.pos(Ms),
        i = this.kickE.rag.pos(ws);
      let o = i.x - e.x,
        a = i.z - e.z,
        n = Math.hypot(o, a) || 1;
      if (n < 1.7) return this._kickRun = null, t.move.set(0, 0, 0), t.face = Math.atan2(o, a), void(this.g.tricks && (this.g.tricks.cd = 0, this.g.tricks.kick(t)));
      o /= n, a /= n, t.move.set(o, 0, a), t.run = !0, t.face = Math.atan2(o, a), s.t -= this.g.dt || 1 / 60, s.t <= 0 && (this._kickRun = null)
    }
    aimKick(t) {
      if ("kick" !== this.id || !this._kickGo || !this.alive(this.kickE) || !t) return !1;
      const s = t.pos(Ms);
      let e = -s.x,
        i = Dt - s.z,
        o = Math.hypot(e, i) || 1;
      return t.face = Math.atan2(e / o, i / o), !0
    }
    solidKick(t) {
      if ("kick" !== this.id || !this._kickGo || !this.alive(this.kickE) || !t) return !1;
      const s = this.g,
        e = this.kickE,
        i = t.pos(Ms);
      let o = -i.x,
        a = Dt - i.z,
        n = Math.hypot(o, a) || 1;
      o /= n, a /= n;
      const h = e.rag.pos(ws),
        r = (h.x - i.x) * o + (h.z - i.z) * a,
        c = Math.abs((h.x - i.x) * a - (h.z - i.z) * o);
      if (r < .55 || r > 1.55 || c > .35) {
        const t = i.x + 1.05 * o,
          s = i.z + 1.05 * a;
        if (Math.hypot(t, s - Dt) > 1.65) {
          this.teleport(e.rag, [t, this.gy(t, s) + .02, s]);
          for (const t of e.rag.parts) t.body && (t.body.setLinvel({
            x: 0,
            y: 0,
            z: 0
          }, !0), t.body.setAngvel({
            x: 0,
            y: 0,
            z: 0
          }, !0))
        }
      }
      t.face = Math.atan2(o, a);
      const l = e.rag;
      l.knockDown(1.1);
      for (const u of l.parts) u.body && !u.detached && (u.body.setLinvel({
        x: 9.2 * o,
        y: 3.4,
        z: 9.2 * a
      }, !0), u.body.setAngvel({
        x: 7 * a,
        y: .2,
        z: 7 * -o
      }, !0));
      e.trickT = s.time, e.trickBy = "kick", this.kickedAt = this.T, L.play("kick", 1) || L.play("punch", 1, .72), L.play("body_hard", .55, .85), s.hitStop = Math.max(s.hitStop || 0, .09), s.shake = Math.max(s.shake || 0, .55), s.camPunch = Math.max(s.camPunch || 0, .85);
      const p = l.partPos(Q.chest, zs);
      s.fx && (s.fx.burst(p, ws.set(o, .2, a), 18, 16770720, 5.5, .85), s.fx.puff(p, 10, 16777215, 1.8, .9));
      try {
        s.ui.notify("stamp", {
          t: ds("kickPop"),
          color: "#ffd34d",
          at: l,
          me: !0
        })
      } catch (d) {}
      return !0
    }
    comboStamp() {
      if (this._combo) return;
      this._combo = 1;
      const t = this.g,
        s = this.alive(this.kickE) ? this.kickE.rag.partPos(Q.chest, Ts.clone()) : null,
        e = Math.max(2, t.tricks && t.tricks.combo || 2);
      t.tricks && t.tricks.flourish && t.tricks.flourish(s, e);
      try {
        nt.track("tut_combo", {
          sec: Math.round(this.T)
        })
      } catch (i) {}
    }
    kick() {
      const t = this.g,
        s = t.player;
      if (!s || s.dead || !this.root || t.paused) return;
      if ("kick" === this.id && this.solidKick(s)) return;
      const e = s.pos(Ms).clone(),
        i = Math.sin(s.face),
        o = Math.cos(s.face);
      let a = null,
        n = 2;
      for (const c of t.enemies) {
        if (c.rag.dead) continue;
        const t = c.rag.pos(ws),
          s = t.x - e.x,
          h = t.z - e.z,
          r = Math.hypot(s, h);
        r < n && (s * i + h * o) / (r || 1) > .2 && (n = r, a = c)
      }
      for (const c of [s.parts[0], s.parts[1]]) c.body.applyImpulse({
        x: i * c.mass * 1.6,
        y: 0,
        z: o * c.mass * 1.6
      }, !0);
      if (L.play("whoosh", .7, .75), this.kicks = (this.kicks || 0) + 1, this.kickedAt = this.T, !a) return;
      const h = a.rag.pos(ws).clone(),
        r = zs.set(h.x - e.x, 0, h.z - e.z).normalize();
      r.y = .42, r.normalize(), a.rag.kick(r, 7.2, 9, 3), a.rag.knockDown(1.6), a.trickT = t.time, t.fx.puff(h, 8, 16777215, 1.6, .8), L.play("punch", 1, .8), t.hitStop = Math.max(t.hitStop || 0, .06), t.shake = Math.max(t.shake, .3), t.ui.notify("stamp", {
        t: ds("kickPop"),
        color: "#ffd34d",
        at: h,
        me: !0
      })
    }
    _pmStart(t) {
      const s = this._pm || (this._pm = new Set);
      t && !s.has(t) && (s.add(t), U(t, "start"))
    }
    _pmDone(t) {
      const s = this._pmD || (this._pmD = new Set);
      t && !s.has(t) && (s.add(t), this._pmStart(t), U(t, "complete"))
    }
    enter(t, s) {
      s || this.finClear();
      const e = this.g;
      this.i = t, this.id = es[t], this.phase = "play", this.bt = 0, this.rt = 0, this.nudge = "";
      const i = this.id;
      this._pmStart(i), this.replay || (us().beat = t, z());
      const o = this.did.has(i);
      if ("strike" !== i || o || this.alive(this.hit) || this.spawnStrike(), "kick" !== i || o || (this.kickFix(), this._kickRing = 0), "bomb" !== i || o || (this.groupFix(), this.boomT = -1), "fight" === i) {
        for (const h of e.enemies.slice()) h.tut && !h.rag.dead && (e.fx.puff(h.rag.pos(Ms), 10, 15786672, 1.4, 1), this.drop(h));
        const t = W.knife ? "knife" : "machete",
          s = e.player && e.player.pos(Ms),
          i = s ? s.x : 0,
          o = s ? s.z : 0,
          a = this.foeSpot(i, o);
        this.foe = e.spawnEnemy({
          pos: [a[0], this.gy(a[0], a[1]) + .05, a[1]],
          idx: 0,
          total: 1,
          weapon: t,
          tutLook: !0,
          skinTex: $t
        }), this.foe.tut = "foe", this.foe.holdFace = 0, this.foe.rag.dmgMul = 0, this.foe.rag.speed = Math.min(this.foe.rag.speed, 3.4);
        const n = this.foe.rag.pos(ws);
        this.foeBad(n.x, n.z, i, o) && this.teleport(this.foe.rag, [a[0], this.gy(a[0], a[1]) + .05, a[1]])
      }
      "loot" !== i || this.chest.open || (this.got = 0, this.tagged = 0, this.chest.a = 0, this.chest.av = 0, this.chest.lid.rotation.x = 0, !this.chest._near && e.player && this.placeChest(e.player.pos(Ms))), this.render(s)
    }
    far(t, s) {
      const e = t.home,
        i = t.rag.pos(Ms);
      return !e || Math.hypot(i.x - e[0], i.z - e[1]) > s
    }
    foeBad(t, s, e, i) {
      return Math.hypot(t, s - Dt) < 2.4 || Math.hypot(t - e, s - i) < 3.6 || Math.hypot(t, s) > 12.5
    }
    foeSpot(t, s) {
      const e = (e, i) => !this.foeBad(e, i, t, s);
      if (e(Qt[0], Qt[1])) return [Qt[0], Qt[1]];
      for (const [i, o] of [
          [4.2, .3],
          [-4.2, .3],
          [3.2, 3.2],
          [-3.2, 3.2],
          [.4, 4.2],
          [3.2, -3.2],
          [-3.2, -3.2]
        ]) {
        const a = t + i,
          n = s + o;
        if (e(a, n)) return [a, n]
      }
      return [t > 0 ? -4.2 : 4.2, 5.57]
    }
    lost(t) {
      const s = t.rag.parts[0] && t.rag.parts[0].body.translation();
      return !s || !Number.isFinite(s.x) || s.y < this.gy(s.x, s.z) - 1.5 || this.outside(s)
    }
    rehome(t) {
      const s = t.rag.pos(Ms);
      t.home = [s.x, "kick" === t.tut && s.z < Dt ? Math.min(s.z, Wt) : s.z]
    }
    poofIn(t, s, e, i) {
      const o = this.g;
      t && o.enemies.includes(t) && (o.fx.puff(t.rag.pos(Ms), 10, 15786672, 1.4, 1), this.drop(t));
      const a = this.dummy(s, e, i);
      return o.fx.puff(Ms.set(s, this.gy(s, e) + .6, e), 14, 15786672, 1.6, 1.2), L.play("whoosh", .5, 1.3), a
    }
    kickFix() {
      const t = this.kickE;
      t && t.rag.dead || this._kickIn && this.alive(t) && !this.lost(t) || (t && this.g.enemies.includes(t) && this.drop(t), this.kickE = null, this._kickIn = null, this._kickGo = !1, this._kickLined = 0)
    }
    groupCount() {
      if (!this.group) return 0;
      for (const t of this.group) t.rag.dead && !t._cnt && (t._cnt = !0, this.groupDead = 1 + (0 | this.groupDead));
      return 0 | this.groupDead
    }
    groupFix() {
      this.group ? this.groupCount() >= 2 ? this.mark("bomb") : this.group = this.group.map((t, s) => {
        if (this.alive(t) && !this.lost(t)) return this.far(t, 1.6) && this.rehome(t), t;
        const [e, i] = ss[s];
        return this.poofIn(t, e, qt + i, "group")
      }) : this.spawnGroup()
    }
    groupAt(t) {
      let s = 0;
      t.set(0, 0, 0);
      for (const e of this.group || [])
        if (this.alive(e)) {
          const i = e.rag.pos(Ts);
          t.x += i.x, t.z += i.z, s++
        } return s ? (t.x /= s, t.z /= s, t.y = this.gy(t.x, t.z), t) : t.set(0, this.gy(0, qt), 5.62)
    }
    drop(t) {
      const s = this.g,
        e = s.enemies.indexOf(t);
      e < 0 || (t.rag.destroy(), s.enemies.splice(e, 1))
    }
    success(t) {
      if ("play" !== this.phase) return;
      const s = this.g,
        e = this.id,
        i = this.i;
      this.phase = "ok", this.okT = "strike" === e ? 2.3 : "kick" === e ? .08 : .55, nt.track("tut_step", {
        i: i,
        id: e,
        sec: Math.round(10 * this.bt) / 10,
        total: Math.round(this.T),
        dev: this.touch ? "touch" : "desktop",
        replay: this.replay ? 1 : 0,
        skipped: t ? 1 : 0
      }), nt.track("tutorial_step_" + (i + 1), {
        id: e,
        skipped: t ? 1 : 0
      }), nt.funnel("tutorial", i, e), this._pmDone(e), this.replay || (us().beat = i + 1, z(!0)), L.play("tutorial_step", .6), L.play("chime", .9, 1), setTimeout(() => L.play("chime", .7, 1.33), 110), L.play("coin", .35, 1.4);
      const o = s.player;
      if (o && !o.dead) {
        const t = o.partPos(Q.chest, Ms).clone();
        t.y += .6;
        for (const e of [4054148, 16765773, 5951999, 16743129]) s.fx.burst(t, ws.set(0, 1, 0), 9, e, 5, .7)
      }
      const a = this.$ && this.$(".tut-ok");
      a && (a.querySelector("b").textContent = ds("done"), a.classList.remove("go"), a.classList.add("go"));
      const n = this.$ && this.$(".tut-dots");
      n && n.children[i] && (n.children[i].className = "on"), this.el && this.el.classList.add("won"), this.ringOn && (this.ringFlash = 1)
    }
    mark(t) {
      if (this.did.has(t)) return;
      if (this.did.add(t), t === this.id) return void("play" === this.phase && this.success());
      const s = es.indexOf(t);
      if (s <= this.i) return;
      L.play("chime", .6, 1.33);
      const e = this.$ && this.$(".tut-dots");
      e && e.children[s] && (e.children[s].className = "on")
    }
    next() {
      let t = this.i + 1;
      for (; t < es.length - 1 && this.did.has(es[t]);) this.replay || (us().beat = t + 1), nt.track("tut_step", {
        i: t,
        id: es[t],
        sec: 0,
        early: 1,
        total: Math.round(this.T),
        dev: this.touch ? "touch" : "desktop",
        replay: this.replay ? 1 : 0,
        skipped: 0
      }), nt.track("tutorial_step_" + (t + 1), {
        id: es[t],
        skipped: 0,
        early: 1
      }), nt.funnel("tutorial", t, es[t]), this._pmDone(es[t]), t++;
      return t
    }
    watch(t, s, e) {
      (Math.hypot(s.x, s.z - Et) < .95 || s.z > Et + .4) && this.mark("move"), !t.grounded && s.z > Ft - 1.6 && (this.air = !0), s.z > Ft + .7 && this.air && this.mark("jump"), G && !this.ropeCut && this.hang && this.trap && this.trap.X && s.z > this.trap.X.z + .5 && Math.abs(s.x - this.trap.X.x) < 2.6 && this.cutRope(Ls.copy(this.trap.X)), this.fall ? this.fallStep(e) : !this.ropeCut && this.hang && t.armed && this.ropeCheck(t, s, e), this.hit && "strike" === this.hit.tut && !this.alive(this.hit) && this.mark("strike"), this.kickE && this.kickE.rag.dead && this.mark("kick"), this.groupCount() >= 2 && this.mark("bomb"), !this.foe || !this.foe.rag.dead && this.g.enemies.includes(this.foe) || (this.mark("fight"), this.placeChest(s));
      const i = this.chest;
      if (i.g.visible && !i.open && i.land) {
        const e = this.chestHit(t, s);
        e && this.chestBlow(e, s)
      }!i.open && "loot" === this.id && "play" === this.phase && this.bt > 30 && this.openChest(), i.open && this.tagged && this.got >= Math.ceil(this.tagged / 2) && this.mark("loot")
    }
    chestXZ() {
      const t = this.chest && this.chest.g && this.chest.g.position;
      return t ? [t.x, t.z] : Jt
    }
    placeChest(t) {
      const s = this.chest;
      if (!s || s._near || !t) return;
      let e = t.x + (Math.abs(t.x) < .5 ? 1.6 : 1.6 * -Math.sign(t.x)),
        i = t.z + .85;
      Math.abs(e) < 2.6 && Math.abs(i - Dt) < 2.6 && (i = Dt - ts - 1.7);
      const o = Math.hypot(e, i);
      o > 9.5 && (e *= 9.5 / o, i *= 9.5 / o), s.g.position.set(e, this.gy(e, i), i), s.g.rotation.y = Math.atan2(t.x - e, t.z - i), s._near = 1, s.t = 0, s.land = !1, s.s && (s.s.position.y = 3.2)
    }
    chestHit(t, s) {
      const e = !(!this.g.input || !this.g.input.attack),
        i = e && !this._chAtk;
      this._chAtk = e;
      const [o, a] = this.chestXZ(), n = Math.hypot(s.x - o, s.z - a);
      t.gripTip(_s, Ss);
      const h = this._tipP || (this._tipP = Ss.clone()),
        r = h.distanceTo(Ss) / Math.max(.001, this.g.dt || 1 / 60);
      if (h.copy(Ss), n > 2.4) return 0;
      if (this.T - this.chest.hitT < .28) return 0;
      if (i || null != this.kickedAt && this.T - this.kickedAt < .3 && this.kickedAt > this.chest.hitT) return 1;
      const c = this.gy(o, a);
      return r > 1.8 && Math.hypot(Ss.x - o, Ss.z - a) < .75 && Ss.y < c + 1.2 ? 1 : 0
    }
    chestBlow(t, s) {
      const e = this.g,
        i = this.chest,
        [o, a] = this.chestXZ();
      if (i.open || this.T - i.hitT < .28) return;
      if (i.hitT = this.T, i.hp = Math.max(0, i.hp - (0 | t || 1)), i.hp <= 0) return void this.openChest();
      const n = 1 - i.hp,
        h = this.gy(o, a),
        r = new w(o, h + .55, a),
        c = new w(o - s.x, .6, a - s.z).normalize();
      i.flash = 1, i.wob = 1, i.sv -= 5 + n, i.av += 7 + 3 * n, L.play("hit_wood", {
        pos: r,
        pitch: .85 + .12 * n
      }), L.play("reward_tick", {
        pos: r,
        vol: .5,
        pitch: 1 + .13 * n
      }), e.fx.burst(r, c, 12, 12158026, 3.5, .8), e.fx.burst(r, new w(0, 1, 0), 6 + 3 * n, 16765773, 2.8, .55), e.fx.puff(new w(o, h + .3, a), 4, 14208948, .5, .9), e.hitStop = Math.max(e.hitStop || 0, .045), e.shake = Math.max(e.shake || 0, .16 + .05 * n), e.camPunch = Math.max(e.camPunch || 0, .2)
    }
    chestLabel() {
      const t = this.chest;
      return t && !t.open && 1 === t.hp ? st(this.g.player) : null
    }
    chestAt(t) {
      const s = this.chest;
      if (!this.root || this.over || !s || s.open || !s.land || !s.g.visible) return null;
      const [e, i] = this.chestXZ();
      return t.set(e, this.gy(e, i) + .9, i)
    }
    ropeCheck(t, s, e) {
      const i = this.trap,
        o = "rope" === this.id ? this.bt : 0,
        a = !(!this.g.input || !this.g.input.attack),
        n = a && !this._ropeAtk;
      if (this._ropeAtk = a, n && Math.hypot(s.x - i.X.x, s.z - i.X.z) < 2.4) return void this.cutRope(i.X);
      t.gripTip(_s, Ss);
      const h = o > 8 ? .62 : .5,
        r = this._tipPrev || (this._tipPrev = Ss.clone()),
        c = this.ropeNear(_s, Ss, this._rh1 || (this._rh1 = {
          d: 9,
          at: new w
        })),
        l = this.ropeNear(r, Ss, this._rh2 || (this._rh2 = {
          d: 9,
          at: new w
        })),
        p = Math.min(c.d, l.d),
        d = this._ppPrev || (this._ppPrev = s.clone()),
        u = Ps.subVectors(Ss, r).sub(Ts.subVectors(s, d)).length() / Math.max(e, .001);
      r.copy(Ss), d.copy(s), this.ropeMin = Math.min(this.ropeMin ?? 9, p), p < h && u > (o > 12 ? 2 : 3) && this.cutRope(c.d <= l.d ? c.at : l.at)
    }
    step(t) {
      const s = this.g,
        e = s.player;
      if (!this.root || !e) return;
      this._sliceMo > s.time ? (s._moScale = .18, s.slowmo = Math.max(s.slowmo || 0, this._sliceMo - s.time)) : (.18 === s._moScale && (s._moScale = 0), s._comboHold > s.time || (s.slowmo = 0)), this.T += t;
      for (const o of s.enemies)
        if (o.tut && null != o.holdFace && !o.rag.dead) {
          const t = o.rag.pos(Ms),
            s = e.pos(ws);
          o.holdFace = Math.atan2(s.x - t.x, s.z - t.z)
        } if (this.wander(t), this.spikes(t), !e.dead) {
        for (const s of [0, 1, Q.head]) {
          const t = e.parts[s] && e.parts[s].body;
          if (!t) continue;
          const i = t.linvel(),
            o = i.x * i.x + i.y * i.y + i.z * i.z;
          if (o > 196) {
            const s = 14 / Math.sqrt(o);
            t.setLinvel({
              x: i.x * s,
              y: i.y * s,
              z: i.z * s
            }, !0)
          }
        }
        const t = e.parts[0].body.translation();
        if (t.y < this.gy(t.x, t.z) - 1.2 || t.y < (this.L.base ?? 0) - 2.5 || this.outside(t)) {
          const t = os[this.id] ?? -8.68,
            i = Array.isArray(t) ? t[0] : 0,
            o = Array.isArray(t) ? t[1] : t;
          this.teleport(e, [i, this.gy(i, o) + .05, o]), s.fx.puff(e.pos(Ms), 12, 16777215, 1.5, 1), L.play("whoosh", .6, 1.2), this.rescues = (this.rescues || 0) + 1
        }
      }
      if (this.foe && "foe" === this.foe.tut && (this.foeRun(), this.foeHop(t)), "fight" !== this.id || "play" !== this.phase || !s.tricks || !s.tricks.hold || s.tricks.hold.e !== this.foe || this._toss && this._toss.done || (s.tricks.hold.rate = .03, s.tricks.hold.esc = Math.min(s.tricks.hold.esc, .12)), e.dead) return;
      const i = e.pos(Ms);
      if (!this.portalCheck(i) && (this.watch(e, i, t), this.walkIn(e, i, t), "play" === this.phase))
        if (this.bt += t, this.did.has(this.id)) this.success();
        else switch (this.id) {
          case "rope": {
            const t = this.trap;
            if (!this.ropeCut && !this.hang) {
              this.mark("rope");
              break
            }
            const s = Math.hypot(i.x - t.X.x, i.z - t.X.z);
            this.nudge = this.ropeCut ? "" : ("near" === this.nudge ? s > 2.6 : s > 3.4) ? "near" : "";
            break
          }
          case "strike": {
            if (!this.alive(this.hit)) {
              this.finClear(), this.mark("strike");
              break
            }
            const t = this.hit.rag;
            if ("active" === t.state && (!this.stun || this.stun.e !== this.hit)) {
              const s = t.pos(ws),
                e = Math.hypot(i.x - s.x, i.z - s.z);
              e < 2.8 ? this.hintShow() : e > 3.8 && this.finClear()
            }
            break
          }
          case "kick": {
            const s = this.kickE;
            if (s && s.rag.dead) break;
            if (!this._kickIn) {
              Ut(i.x, i.z) && this.popKick(e, i);
              break
            }
            if (!this.alive(s) || this.lost(s)) {
              this._kickIn = null, this._kickGo = !1, this.kickE = null;
              break
            }
            this._kickIn.t += t;
            const o = "active" === s.rag.state && this._kickIn.t > .4;
            if (this._kickGo = o, !o) break;
            const a = s.rag.pos(ws),
              n = Math.hypot(i.x - a.x, i.z - a.z);
            n > 2.15 && n < 3.4 && this.lineKick(e, i), this.far(s, 4.5) && "active" === s.rag.state && (null != this.kickedAt && this.T - this.kickedAt < 4 ? this.mark("kick") : this.rehome(s));
            break
          }
          case "bomb":
            this.boomT >= 0 && this.T - this.boomT > .6 && (this.nudge = "again", this.T - this.boomT > 3 && (this.boomT = -1, this.nudge = ""))
        }
    }
    wander(t) {
      for (const s of this.g.enemies) {
        if (!s.tut || "foe" === s.tut || "strike" === s.tut || s.rag.dead || null == s.holdFace || !s.home) continue;
        const e = s.rag;
        if ("active" !== e.state || this.stun && this.stun.e === s || "hang" === s.tut && (this.ropeCut || this.fall)) {
          s.tutWalk = null;
          continue
        }
        const i = s._wd || (s._wd = {
          t: 1.5 * Math.random(),
          go: !1,
          tx: 0,
          tz: 0
        });
        if (i.t -= t, i.t <= 0 && (i.go = !i.go, i.t = i.go ? 1.1 + 1.2 * Math.random() : .8 + 1.6 * Math.random(), i.go)) {
          const t = "hang" === s.tut ? .18 : "group" === s.tut ? .4 : .55,
            e = 6.283 * Math.random(),
            o = t * (.4 + .6 * Math.random());
          i.tx = s.home[0] + Math.sin(e) * o, i.tz = s.home[1] + Math.cos(e) * o, "kick" === s.tut && s.home[1] < Dt && (i.tz = s.home[1] - Math.abs(i.tz - s.home[1]))
        }
        const o = e.pos(Ls),
          a = i.tx - o.x,
          n = i.tz - o.z,
          h = Math.hypot(a, n);
        !i.go || h < .1 ? s.tutWalk = null : ((s.tutWalk || (s.tutWalk = new w)).set(a / h, 0, n / h).multiplyScalar("hang" === s.tut ? .22 : .32), e.run = !1)
      }
    }
    walkIn(t, s, e) {
      const i = this.hit;
      if (!i || "strike" !== i.tut || !this.alive(i)) return;
      const o = i.rag;
      if (this.stun && this.stun.e === i || "active" !== o.state) return void(i.tutWalk = null);
      const a = o.pos(Ls),
        n = Math.hypot(s.x - a.x, s.z - a.z);
      if (n < 1.48) return i.tutWalk = null, void(i._wk = null);
      const h = i.tutWalk || (i.tutWalk = new w);
      this.around(a.x, a.z, s.x, s.z, h), o.run = n > 2.15;
      const r = i._wk || (i._wk = {
        t: 0,
        d: n
      });
      if (r.t += e, n < r.d - .3 && (r.t = 0, r.d = n), r.t > 2.2) {
        r.t = 0, r.d = n;
        for (const t of [o.parts[0], o.parts[1]]) t.body.applyImpulse({
          x: h.x * t.mass * 2.2,
          y: 3.4 * t.mass,
          z: h.z * t.mass * 2.2
        }, !0)
      }
    }
    spikes(t) {
      const s = this.g,
        e = this.gy(0, Dt);
      this.pitCd = Math.max(0, (this.pitCd || 0) - t);
      const i = t => Math.abs(t.x) < ts && Math.abs(t.z - Dt) < ts && t.y < e + 1;
      for (const a of s.enemies) {
        if (a.rag.dead || !a.tut || a.rag._imp) continue;
        const t = a.rag.parts,
          o = "kick" === a.tut && !this.byPlayer(a);
        for (let n = 0; n < t.length; n++) {
          if (t[n].detached) continue;
          const h = t[n].body.translation();
          if (!i(h)) continue;
          if (o) {
            this.keepOut(a);
            break
          }
          "kick" === a.tut && this.byPlayer(a) && this.comboStamp();
          const r = t[n].body.linvel();
          if (s.impale && this.pitT && s.impale.hit(a.rag, this.pitT, n, {
              v: Math.max(3, -r.y, .5 * Math.hypot(r.x, r.z))
            })) {
            this.pitFlash = 1;
            break
          }
          s.trapHit(a.rag, n, 999, ws.set(.4 * (Math.random() - .5), 1, .4 * (Math.random() - .5)).normalize(), {
            knock: 170,
            slice: .2,
            tutPit: 1
          }), L.play("clank", .9, .8), s.fx.burst(Ms.set(h.x, e + .5, h.z), ws.set(0, 1, 0), 30, 11735578, 5, 1.2), s.shake = Math.max(s.shake, .35), this.pitFlash = 1;
          break
        }
      }
      const o = s.player;
      if (o && !o.dead && this.pitCd <= 0) {
        const t = o.parts[0].body.translation();
        if (i(t)) {
          this.pitCd = .9, s.applyHit(o, 0, 8, ws.set(0, 1, 0), {
            knock: 90,
            slice: 0
          }, !1, null);
          let e = t.x,
            i = t.z - Dt;
          i < 0 && (i *= .25), Math.hypot(e, i) < .2 && (e = e < 0 ? -1 : 1);
          const a = Math.hypot(e, i);
          o.kick(ws.set(e / a * .45, 1, i / a * .45).normalize(), 6, 7), L.play("clank", .7, 1.1), this.pitFlash = 1
        }
      }
    }
    byPlayer(t) {
      const s = this.g.time;
      return s - (t.rag._myHitT ?? -99) < 5 || s - (t.trickT ?? -99) < 5 || null != this.kickedAt && this.T - this.kickedAt < 5
    }
    keepOut(t) {
      const s = t.rag,
        e = s.pos(Ls);
      if (this.T - (t._ko ?? -9) < .4) return;
      t._ko = this.T;
      let i = .4 * e.x,
        o = Math.min(-.6, e.z - Dt);
      const a = Math.hypot(i, o) || 1;
      i /= a, o /= a;
      for (const n of s.parts) n.detached || n.body.setLinvel({
        x: 2.6 * i,
        y: 2.2,
        z: 2.6 * o
      }, !0);
      t.home = [t.home ? t.home[0] : 0, Math.min(Wt, t.home ? t.home[1] : Wt)], t.tutWalk = null, t._wd && (t._wd.go = !1, t._wd.t = 1.2)
    }
    chestStep(t, s) {
      const e = this.g,
        i = this.chest,
        [o, a] = this.chestXZ();
      if (!i.cam && !i.open && i.land && i.t - i.lt > .2) {
        i.cam = 1;
        const t = e.player;
        e.camFocus || !t || t.dead || (e.camFocus = {
          ent: {
            parts: [{
              p: ls(t.pos(_s), o, this.gy(o, a) + .3, a, new w)
            }]
          },
          t: .8,
          k: .8
        })
      }
      if (i.t += t, i.t < .5) {
        const t = i.t / .5;
        i.s.position.y = 3.2 * (1 - t * t)
      } else if (i.s.position.y = 0, !i.land) {
        i.land = !0, i.lt = i.t, i.sv -= 7, i.av += 5;
        const t = this.gy(o, a);
        e.shake = Math.max(e.shake || 0, .22), L.play("land_hard", {
          pos: Ms.set(o, t, a),
          pitch: .8
        });
        for (let s = 0; s < 12; s++) {
          const i = s / 12 * 6.283;
          e.fx.puff(_s.set(o + .5 * Math.cos(i), t + .05, a + .5 * Math.sin(i)), 1, 14208948, .2, 1.4, Ss.set(3 * Math.cos(i), .1, 3 * Math.sin(i)))
        }
      }
      i.open ? i.ot += t : i.land && (i.it += t) > 1.3 && (i.it = 0, i.av += 4.5, i.sv -= 1.2, e.fx.burst(Ms.set(o, this.gy(o, a) + .6, a), ws.set(0, 1, 0), 4, 16765773, 1.6, .4)), i.sv += (-280 * i.sq - 12 * i.sv) * t, i.sq = Math.max(-.3, Math.min(.3, i.sq + i.sv * t)), i.av += (-(i.open ? 90 : 240) * (i.a - (i.open ? 1.95 : 0)) - 10 * i.av) * t, i.a += i.av * t, !i.open && i.a < 0 && (i.a = 0, i.av = .3 * Math.abs(i.av)), i.open && i.a > 2.3 && (i.a = 2.3, i.av = .35 * -Math.abs(i.av)), i.s.scale.set(1 - .55 * i.sq, 1 + i.sq, 1 - .55 * i.sq), i.lid.rotation.x = -i.a, i.flash = Math.max(0, i.flash - 5 * t), i.wob = Math.max(0, i.wob - 3.5 * t), i.s.rotation.z = .12 * i.wob * Math.sin(55 * i.t);
      const n = i.open || !i.land ? 0 : (1 === i.hp ? 1 : .55) * (.5 + .5 * Math.sin(6 * s));
      for (const h of i.hull) h.visible = !i.open && i.land, h.material.opacity = .25 + .55 * n;
      i.mat && i.mat.emissive && (i.mat.emissive.setRGB(1, .75 + .25 * i.flash, .25 + .75 * i.flash), i.mat.emissiveIntensity = i.open ? 0 : .22 * n + .9 * i.flash), i.beam.material.opacity = i.open ? Math.max(0, .85 - .5 * i.ot) : .6 + .25 * Math.sin(5 * s)
    }
    openChest() {
      const t = this.g,
        s = this.chest;
      if (s.open) return;
      if (s.open = !0, s.hp = 0, s.flash = 0, "loot" === this.id && this.$) {
        const t = this.$(".tut-title b");
        t && (t.textContent = ds("loot")), this.light(null)
      }
      s.ot = 0, s.av += 26, s.sv -= 6;
      const [e, i] = this.chestXZ(), o = new w(e, this.gy(e, i) + .7, i);
      L.play("coin", .9, .8), L.play("chime", .8, .9), t.fx.burst(o, ws.set(0, 1, 0), 40, 16765773, 6, 1.2), t.fx.burst(o, ws.set(0, 1, 0), 16, 16777215, 4, .8), t.shake = Math.max(t.shake, .32), t.hitStop = Math.max(t.hitStop || 0, .06), t.camPunch = Math.max(t.camPunch || 0, .35), t.flash && t.flash(o, 55, .4);
      for (let n = 0; n < 14; n++) {
        const s = n / 14 * 6.283;
        t.fx.puff(_s.set(e + .5 * Math.cos(s), o.y - .65, i + .5 * Math.sin(s)), 1, 16765773, .1, 1.2, Ss.set(4.2 * Math.cos(s), .2, 4.2 * Math.sin(s)))
      }
      this.tagged = 0;
      const a = t => {
        this.tagged++, t ? (t.tut = !0, t.vel.y += 2) : this.got++
      };
      for (let n = 0; n < 6; n++) a(t.spawnPickup(o, "money", 5));
      for (const n of ["wood", "metal", "cloth"]) a(t.spawnPickup(o, n, 2))
    }
    filterDmg(t, s, e, i, o) {
      const a = this.g;
      if (t === a.player && o && "foe" === o.tut) return 0;
      if (t === a.player) return Math.min(s, i && i.tutPit ? s : 10, Math.max(0, t.hp - 12));
      if (i && i.tutPit) return s;
      const n = o && o.tut;
      return n ? "hang" === n ? 0 : "strike" === n ? e && a.player && a.player.attackT >= 0 ? 999 : 0 : "kick" === n ? 0 : "group" === n ? !this.did.has("bomb") && i && 0 === i.knock ? 999 : 0 : s : s
    }
    onHit(t, s, e, i, o) {
      !s || "group" !== s.tut || !e || o > 0 || !i || 0 === i.knock || i.tutPit || this.did.has("bomb") || "bomb" !== this.id || this.noSword(), s && "strike" === s.tut && e && o > 0 && this.sliceShow(s)
    }
    onExplode(t, s) {
      "p" === s && "bomb" === this.id && "play" === this.phase && (this.boomT = this.T);
      const e = this.chest,
        [i, o] = this.chestXZ();
      "p" === s && e && e.g.visible && !e.open && e.land && Math.hypot(t.x - i, t.z - o) < 3 && this.openChest()
    }
    onPickup(t) {
      t.tut && this.got++
    }
    frame(t) {
      const s = this.g;
      if (!this.root) return;
      this.anim += t;
      const e = this.anim,
        i = s.running && !s.paused;
      i && "ok" === this.phase && (this.okT -= t, this.okT <= 0 && (this.el && this.el.classList.remove("won"), this.i + 1 < es.length ? this.enter(this.next()) : this.finish(!1))), i && (this.rt += t), this.markers(t, e);
      const o = !i || !(!s.ui || !s.ui.modalKind);
      this.el && this.el.classList.toggle("hold", o), this.el && i && !o && this.dom(e), i && !o && this.finFrame(t), i && this.tossFrame(t)
    }
    markers(t, s) {
      const e = this.g,
        i = e.player,
        o = "play" === this.phase || "ok" === this.phase ? this.id : "";
      this.bombTag(s, o), "kick" === o && null != this._kickRing && this._kickRing < .45 && (this._kickRing += t);
      const a = "kick" === o && (this.did.has("kick") || "ok" === this.phase),
        n = "kick" === o ? function(t, s, e) {
          const i = function(t) {
            const s = t <= 0 ? 0 : t >= .45 ? 1 : t / .45;
            return s * s * (3 - 2 * s)
          }(t);
          return {
            show: !e,
            pop: e ? 1 : i
          }
        }(this._kickRing || 0, 0, a) : null;
      let h = null;
      "move" === o ? h = [0, Et] : "jump" === o ? h = [0, Ht] : "kick" === o && n.show && (h = Zt()), this.ringOn = !!h;
      const r = this.ringFlash = Math.max(0, (this.ringFlash || 0) - 1.6 * t);
      !h || r > 0 || (this.ringXZ = h);
      {
        const t = this.ringN,
          e = "move" === o || "jump" === o && r > 0;
        if (t.visible = e, e) {
          t.position.set(0, this.gy(0, Ht), Ht);
          const e = .9 + .06 * Math.sin(5 * s + 1);
          t.scale.set(e, 1, e)
        }
      }
      if (this.ring.visible = !!(h || r > 0), this.ring.visible && this.ringXZ) {
        const [t, e] = this.ringXZ;
        this.ring.position.set(t, this.gy(t, e), e);
        const i = Math.hypot(t - Zt()[0], e - Zt()[1]) < .05,
          o = i ? Vt / .85 : 1,
          a = n ? n.pop : 1,
          h = 1 + .012 * Math.sin(5 * s),
          c = i ? o * (r > 0 ? 1 : a < 1 ? a : h) : r > 0 ? 1 + .9 * (1 - r) : 1 + .08 * Math.sin(5 * s);
        this.ring.scale.set(c, 1, c), this.ringMat.color.set(r > 0 ? 4054148 : 16765773);
        const l = !i || r > 0 ? 1 : a;
        this.ringMat.opacity = (r > 0 ? i ? .95 * r : r : .95) * l, this.discMat.opacity = r > 0 ? .3 * r : i && a < 1 ? .28 * a : .2 + .08 * Math.sin(5 * s), this.ringBeam.material.opacity = (r > 0 ? .8 * r : .75) * l
      }
      let c = null,
        l = !1;
      if ("jump" === o) c = zs.set(0, this.gy(0, Ft) + .9, Ft);
      else if ("rope" === o && this.hang && !this.ropeCut) c = zs.copy(this.trap.X);
      else if ("strike" === o && this.alive(this.hit)) c = this.hit.rag.partPos(Q.head, zs), c.y += .45;
      else if ("kick" === o && this._kickGo && this.alive(this.kickE)) c = this.kickE.rag.partPos(Q.head, zs), c.y += .45;
      else if ("kick" === o && !this._kickGo && h) c = zs.set(h[0], this.gy(h[0], h[1]) + .4, h[1]);
      else if ("bomb" === o) c = this.groupAt(zs), c.y += 2.3;
      else if ("fight" === o && this.foe && this.alive(this.foe)) c = this.foe.rag.partPos(Q.head, zs), c.y += .5, l = !0;
      else if ("loot" === o && !this.chest.open) {
        const [t, s] = this.chestXZ();
        c = zs.set(t, this.gy(t, s) + 1.5, s)
      }
      const p = !!c && "play" === this.phase;
      this.arrowY.visible = p && !l, this.arrowR.visible = p && l;
      const d = l ? this.arrowR : this.arrowY;
      if (p && (d.position.set(c.x, c.y + .18 + .28 * Math.abs(Math.sin(4 * s)), c.z), d.rotation.y = 2 * s, d.scale.setScalar(this.bt > 12 ? 1.35 : 1)), this.target = c && "play" === this.phase ? c.clone() : h && "play" === this.phase ? new w(h[0], this.gy(h[0], h[1]) + .5, h[1]) : null, this.trapFrame(t, s, o), this.stun) {
        const s = this.stun;
        e.running && !e.paused && (s.t -= t), s.t <= 0 || !this.alive(s.e) ? this.stun = null : e.mobs && e.mobs.stars && e.mobs.stars(s.e.rag.partPos(Q.head, Ts), 1, e.time)
      }
      this.pitFlash = Math.max(0, (this.pitFlash || 0) - 2 * t), this.pitGlow.material.opacity = ("kick" === o ? .16 + .1 * Math.sin(6 * s) : .07) + .35 * this.pitFlash;
      const u = "kick" === o && "play" === this.phase && this._kickGo && this.alive(this.kickE);
      for (let y = 0; y < 3; y++) {
        const t = this.chev[y];
        t.visible = u, u && (t.material.opacity = .25 + .75 * Math.max(0, Math.sin(6 * s - 1.1 * y)))
      }
      if ("bomb" === o && "play" === this.phase && i && !i.dead) {
        const t = i.partPos(Q.chest, new w);
        t.y += .4;
        const e = this.groupAt(new w);
        e.y += .6;
        const o = 1.2 + .22 * t.distanceTo(e),
          a = .9 * s % 1;
        for (let s = 0; s < this.arc.length; s++) {
          const i = (s + a) / this.arc.length,
            n = this.arc[s];
          n.visible = !0, n.position.lerpVectors(t, e, i), n.position.y += 4 * o * i * (1 - i), n.scale.setScalar(.6 + .6 * Math.sin(i * Math.PI))
        }
      } else
        for (const y of this.arc) y.visible = !1;
      const f = this.chest,
        m = this.i >= 7 || this.did.has("fight");
      m && null == this._chT && (this._chT = this.T);
      const g = m && (this.T - this._chT >= .9 || f.open);
      f.g.visible = g, g && this.chestStep(t, s)
    }
    render(t) {
      if (!this.el) return;
      const s = this.id,
        e = this.touch,
        i = this.el;
      this.trick(), i.dataset.beat = s;
      const o = this.$(".tut-title"),
        a = o.querySelector("b"),
        n = ds("rope" === s && e ? "ropeT" : "loot" !== s || this.chest.open ? s : "lootHit"),
        h = !e && /:\s*F$/.test(n);
      a.textContent = h ? n.replace(/:\s*F$/, "") : n, h && a.insertAdjacentHTML("beforeend", '<i class="tkey">F</i>'), o.querySelector("em").textContent = "move" === s ? ds("dolls") : "", o.classList.remove("in"), o.classList.add("in");
      const r = this.$(".tut-dots").children;
      for (let u = 0; u < r.length; u++) r[u].className = u < this.i || u > this.i && this.did.has(es[u]) ? "on" : u === this.i ? "cur" : "";
      const c = {
          move: e ? "" : `<div class="keys wasd">${ys("W","w")}${ys("A")}${ys("S")}${ys("D")}</div><div class="go-up"></div>`,
          jump: e ? "" : ys(ds("space"), "space"),
          rope: e ? "" : tt,
          strike: e ? "" : V,
          fight: e ? "" : tt,
          kick: "",
          bomb: "",
          loot: "",
          shop: ""
        },
        l = this.$(".tut-glyph");
      l.innerHTML = c[s] || "", l.className = "tut-glyph g-" + s, l.classList.toggle("none", !c[s]), l.classList.toggle("at-acts", !e && ("fight" === s || "rope" === s || "strike" === s)), l.style.right = l.style.bottom = l.style.left = l.style.transform = "", l._r = l._b = l._dg = l._ca = null, l.classList.remove("dodge", "clash", "shift");
      const p = this.$(".tut-ghost");
      p.className = "tut-ghost", p.innerHTML = "", e && "move" === s && !this._zl && (this._zl = !0, et(this.g, ["cam"], "tut", 8)), e && "move" === s && (p.classList.add("joy"), p.innerHTML = '<i class="base"></i><i class="knob"></i><i class="tf-img"></i>');
      const d = !e && ("rope" === s || "strike" === s);
      this.light("fight" === s ? e ? document.getElementById("btn-grab") : document.querySelector('#acts .act[data-a="grab"]') : d ? null : this.hudBtn("loot" !== s || this.chest.open ? s : "strike")), this.kickBtn && this.kickBtn.classList.toggle("hidden", "kick" !== this.id), "shop" === s ? this.shopCard() : this.$(".tut-card").classList.add("hidden")
    }
    hudBtn(t) {
      const s = ks[t];
      if (!s) return null;
      const e = this.trick();
      return this.touch ? document.getElementById("kick" === s ? e ? e.btnId || "btn-kick" : "tut-kick" : "btn-" + s) : document.querySelector(`#acts .act[data-a="${s}"]`)
    }
    light(t) {
      const s = this.hl;
      s && s !== t && s !== this._nobBtn && s.classList.remove("tut-hl", "tut-drag"), this.hl = t || null;
      const e = this.$ && this.$(".tut-fing"),
        i = !!t && this.touch && "fight" === this.id && "btn-attack" === t.id;
      t && (t.classList.remove("tut-hl", "tut-drag"), t.classList.add("tut-hl"), t.classList.toggle("tut-drag", i)), e && (e.classList.toggle("tf-dr", i), e.querySelector(".tf-cap").textContent = i ? ds("drag") : "", e._a = 999, e._x = e._y = -1e4, e.classList.add("hidden"), e.classList.remove("go"), t && this.touch && e.classList.add("go"), this.place())
    }
    hudXY(t) {
      let s = t.offsetWidth / 2,
        e = t.offsetHeight / 2;
      const i = this.el.offsetParent;
      for (; t && t !== i;) s += t.offsetLeft, e += t.offsetTop, t = t.offsetParent;
      return this._hx = s, this._hy = e, !!t
    }
    place() {
      if (!this.el) return;
      const t = this.$(".tut-fing"),
        s = this.hl,
        e = Z.w || innerWidth,
        i = Z.h || innerHeight;
      if (t && this.touch)
        if (s && s.offsetParent && this.hudXY(s)) {
          t.classList.remove("hidden");
          const o = this._hx,
            a = this._hy;
          if (Math.abs(o - t._x) > .5 || Math.abs(a - t._y) > .5) {
            t._x = o, t._y = a, t.style.transform = `translate(${o.toFixed(1)}px,${a.toFixed(1)}px)`;
            const n = t.querySelector(".tf-img").offsetHeight || 72;
            let h = bs[0],
              r = 1e9;
            const c = [...document.querySelectorAll("#hud .touch-btn, #tut-kick, #hud-weapon, #hud-gadget, #btn-pause")].filter(t => t !== s && !s.contains(t)).map(t => this.hbox(t)).filter(Boolean);
            for (const t of bs) {
              const s = Math.cos(t * Math.PI / 180),
                l = Math.sin(t * Math.PI / 180);
              let p = !0;
              for (let t = 0; t < 4 && p; t++) {
                const h = xs[1 & t] * n,
                  r = vs[t >> 1] * n,
                  c = o + h * s - r * l,
                  d = a + h * l + r * s;
                p = c > 2 && c < e - 2 && d > 2 && d < i - 2
              }
              if (!p) continue;
              let d = 0;
              for (let t = 0; t < 4; t++)
                for (let e = 1; e < 7; e++) {
                  const i = (xs[0] + (xs[1] - xs[0]) * (t + .5) / 4) * n,
                    h = (vs[0] + (vs[1] - vs[0]) * e / 6.5) * n,
                    r = o + i * s - h * l,
                    p = a + i * l + h * s;
                  for (const t of c)
                    if (r > t[0] + 3 && r < t[2] - 3 && p > t[1] + 3 && p < t[3] - 3) {
                      d++;
                      break
                    }
                }
              if (d < r && (r = d, h = t, !d)) break
            }
            h !== t._a && (t._a = h, t.querySelector(".tf-rot").style.transform = `rotate(${h}deg)`, t.classList.toggle("cap-l", o > .5 * e))
          }
        } else t.classList.contains("hidden") || t.classList.add("hidden");
      const o = this.$(".tut-ghost");
      if (o && o.classList.contains("joy")) {
        const t = this.hbox(document.getElementById("joy")),
          s = o.offsetParent && this.hbox(o.offsetParent);
        if (t && s) {
          const e = `${t[0]-s[0]},${t[1]-s[1]},${t[2]-t[0]}`;
          o._k !== e && (o._k = e, o.style.visibility = "", o.style.left = t[0] - s[0] + "px", o.style.top = t[1] - s[1] + "px", o.style.bottom = "auto", o.style.transform = `scale(${((t[2]-t[0])/120).toFixed(4)})`)
        } else "hidden" !== o.style.visibility && (o.style.visibility = "hidden")
      }
      this._nobBtn && this.nobPlace(this._nobBtn);
      const a = this.$(".tut-glyph"),
        n = !this.touch && a && a.classList.contains("at-acts") && document.getElementById("acts");
      if (n && n.offsetParent) {
        const t = e - n.offsetLeft + 24,
          s = e - t - (a.offsetWidth || 260) <= 170,
          o = s ? e - n.offsetLeft - 62 : t,
          h = s ? i - n.offsetTop + 26 : Math.max(46, Math.round(i - n.offsetTop - n.offsetHeight / 2 - (a.offsetHeight || 100) / 2));
        o === a._r && h === a._b || (a._r = o, a._b = h, a.style.right = o + "px", a.style.bottom = h + "px", a.classList.toggle("above", s))
      }!a || this.touch || a.classList.contains("at-acts") || a.classList.contains("none") || this.dodge(a, e, i), a && !this.touch && this.clearActs(a, e, i)
    }
    clearActs(t, s, e) {
      if (!t || t.classList.contains("none") || t.classList.contains("at-acts") || t.classList.contains("dodge")) return;
      const i = t => {
          const s = document.getElementById(t);
          if (!s) return null;
          const e = getComputedStyle(s);
          return "none" !== e.display && "hidden" !== e.visibility && s.offsetParent ? this.hbox(s) : null
        },
        o = [i("acts"), i("ptr-hint")].filter(Boolean),
        a = t.offsetWidth || 220,
        n = t.offsetHeight || 130,
        h = (t, s, e, i) => o.some(o => t < o[2] + 12 && o[0] - 12 < t + e && s < o[3] + 12 && o[1] - 12 < s + i),
        r = Math.round((s - a) / 2);
      if (!o.length || !h(r, e - 24 - n, a, n)) return void(t._ca && (t._ca = "", t.classList.remove("shift"), t.style.left = t.style.bottom = t.style.transform = ""));
      const c = i("acts");
      let l = null,
        p = 1;
      for (const u of [1, .82, .66]) {
        const t = a * u,
          i = n * u,
          o = [];
        c && o.push([Math.max(8, c[0] - 16 - t), e - 28 - i], [Math.max(8, c[0] - 16 - t), Math.max(8, c[1] - 12 - i)]), o.push([12, e - 28 - i], [12, 78]);
        for (const a of o)
          if (a[0] >= 8 && a[1] >= 8 && a[0] + t <= s - 8 && a[1] + i <= e - 8 && !h(a[0], a[1], t, i)) {
            l = a, p = u;
            break
          } if (l) break
      }
      if (!l) return;
      const d = Math.round(l[0]) + "," + Math.round(l[1]) + "," + p.toFixed(2);
      t._ca !== d && (t._ca = d, t.classList.add("shift"), t.style.left = Math.round(l[0]) + "px", t.style.bottom = Math.round(e - l[1] - n) + "px", t.style.transform = 1 === p ? "none" : "scale(" + p.toFixed(3) + ")")
    }
    hbox(t) {
      if (!t || !t.offsetParent) return null;
      let s = 0,
        e = 0;
      const i = this.el.offsetParent,
        o = t.offsetWidth,
        a = t.offsetHeight;
      if (!o || !a) return null;
      for (; t && t !== i;) s += t.offsetLeft, e += t.offsetTop, t = t.offsetParent;
      return t ? [s, e, s + o, e + a] : null
    }
    dodge(t, s, e) {
      const i = this.hbox(document.getElementById("joy"));
      if (!i) return void(t._dg && (t._dg = null, t.classList.remove("dodge", "clash"), t.style.left = t.style.bottom = t.style.transform = ""));
      const o = [...document.querySelectorAll("#hud .touch-btn, #acts, #hud-weapon, #hud-gadget, #btn-pause, #hud .hud-top-left > *, #hud .hud-res, #ptr-hint")].map(t => this.hbox(t)).filter(Boolean);
      o.push(i);
      for (const f of [".tut-top", ".tut-step", ".tut-card"]) {
        const t = this.hbox(this.$(f));
        t && o.push(t)
      }
      const a = t.offsetWidth || 200,
        n = t.offsetHeight || 140,
        h = Math.max(.36, Math.min(.58, 120 / a, 1.15 * (i[2] - i[0]) / a)),
        r = a * h,
        c = n * h,
        l = (t, i) => t >= 4 && i >= 4 && t + r <= s - 4 && i + c <= e - 4 && !o.some(s => t < s[2] + 6 && s[0] - 6 < t + r && i < s[3] + 6 && s[1] - 6 < i + c),
        p = [
          [i[0], i[1] - 10 - c],
          [i[2] + 10, i[3] - c],
          [i[2] + 10, i[1] - 10 - c]
        ];
      let d = null;
      for (const f of p)
        if (l(f[0], f[1])) {
          d = f;
          break
        } const u = d ? Math.round(d[0]) + "," + Math.round(d[1]) + "," + h.toFixed(2) : "x";
      u !== t._dg && (t._dg = u, t.classList.add("dodge"), t.classList.toggle("clash", !d), d && (t.style.left = Math.round(d[0]) + "px", t.style.bottom = Math.round(e - d[1] - n) + "px", t.style.transform = `scale(${h.toFixed(3)})`))
    }
    noSword() {
      if (!this.$ || null != this._nobAt && this.T - this._nobAt < 4) return;
      this._nobAt = this.T;
      const t = this.$(".tut-nob");
      if (!t) return;
      t.classList.remove("hidden", "at-btn"), t.style.left = t.style.top = "", t.classList.add("go"), L.play("tutorial_hint", .6);
      const s = this.hudBtn("bomb");
      t.classList.remove("at-act"), s && s.offsetParent && this.nobPlace(s) && (s !== this.hl && (s.classList.remove("tut-hl"), s.classList.add("tut-hl")), this._nobBtn = s)
    }
    nobPlace(t) {
      const s = this.$ && this.$(".tut-nob");
      if (!(s && t && t.offsetParent && this.hudXY(t))) return !1;
      const e = Math.round(this._hx),
        i = Math.round(this._hy);
      return this.touch ? (s.classList.add("at-btn"), s.style.left = Math.round(e - t.offsetWidth / 2 - 10) + "px", s.style.top = Math.round(i - .55 * t.offsetHeight) + "px") : (s.classList.add("at-act"), s.style.left = e + "px", s.style.top = Math.round(i - t.offsetHeight / 2 - 30) + "px"), !0
    }
    nobTick() {
      const t = null != this._nobAt && this.$ && this.$(".tut-nob");
      if (!t || t.classList.contains("hidden") || this.T - this._nobAt < 3) return;
      t.classList.add("hidden"), t.classList.remove("go");
      const s = this._nobBtn;
      this._nobBtn = null, s && s !== this.hl && s.classList.remove("tut-hl")
    }
    bombTag(t, s) {
      let e = this.bTag;
      const o = cs(this.i, this.did) && !!this.group && this.group.some(t => this.alive(t));
      if (!e) {
        if (!o) return;
        const t = document.createElement("canvas");
        t.width = t.height = 160;
        const s = t.getContext("2d"),
          a = new i(t);
        a.colorSpace = n, a.anisotropy = 4;
        const h = new p({
          map: a,
          transparent: !0,
          depthWrite: !1,
          toneMapped: !1
        });
        this.mats.push(h), this.geos.push(a);
        const r = new Image,
          c = new Image,
          l = !this.touch;
        let d = 0;
        r.onload = c.onload = () => {
          ++d < 2 || (s.drawImage(r, 896, 384, 128, 128, 20, 22, 128, 128), l && (s.drawImage(c, 0, 104, 64, 64, 2, 2, 66, 66), s.fillStyle = "#1d1530", s.font = `900 40px ${getComputedStyle(document.body).fontFamily}`, s.textAlign = "center", s.textBaseline = "middle", s.fillText("G", 35, 33)), a.needsUpdate = !0)
        }, r.src = it, l ? c.src = Ct : d++, e = this.bTag = new _(h), e.scale.setScalar(1.05), e.renderOrder = 3, this.root.add(e)
      }
      if (o) {
        const s = 1.05 * (1 + .06 * Math.max(0, Math.sin(5.2 * t)));
        e.scale.set(s, s, 1)
      }
      if (e.visible = o, !o) return;
      const a = this.groupAt(Ps);
      e.position.set(a.x + 1.45, a.y + 1.6 + .08 * Math.sin(3 * t), a.z)
    }
    actHint(t) {
      const s = this.g,
        e = this.$(".tut-act");
      if (!e) return;
      const i = s.player,
        o = s.tricks;
      let a = null,
        n = "";
      if ("play" === this.phase && i && !i.dead)
        if ("kick" !== this.id || !this._kickGo || !this.alive(this.kickE) || null != this.kickedAt && this.T - this.kickedAt < 2.2) {
          if ("fight" === this.id && this.alive(this.foe) && o && "function" == typeof o.grabKey && (!this._toss || !this._toss.done))
            if (o.hold && o.hold.e === this.foe) a = this.foe, n = "grab";
            else if (!this.grabbed) {
            const t = this.foe.rag.pos(ws),
              s = i.pos(Ms);
            Math.hypot(t.x - s.x, t.z - s.z) < 4.4 && (a = this.foe, n = "grab")
          }
        } else a = this.kickE, n = "kick";
      let h = null;
      a && (h = a.rag.partPos(Q.head, Ls), h.y += .25);
      const r = h && h.project(s.camera),
        c = Z.w || innerWidth,
        l = Z.h || innerHeight;
      if (!r || r.z > 1 || r.x < -1.1 || r.x > 1.1 || r.y < -1.1 || r.y > 1.1) return void(e.classList.contains("hidden") || e.classList.add("hidden"));
      if (e._k !== n) {
        e._k = n;
        const t = this.touch,
          s = "kick" === n ? this.trick() && this.trick().kickKey || "C" : "X";
        e.className = "tut-act k-" + n + (t ? " touch" : ""), e.querySelector(".ic").className = "ic i-" + n, e.querySelector(".key").textContent = s, e.querySelector(".ta-cap").textContent = "grab" === n ? ds("grabX") : "", "grab" === n && L.play("tutorial_hint", .5)
      }
      e.classList.remove("hidden"), e.classList.toggle("hot", "kick" === n || "grab" === n && o && !!o.hold);
      const p = (r.x + 1) / 2 * c,
        d = (1 - r.y) / 2 * l,
        u = p > c - 170 ? -1 : 1;
      e.style.transform = `translate(${Math.round(p+46*u)}px, ${Math.round(d-30)}px)`, e.classList.toggle("left", u < 0)
    }
    dom(t) {
      const s = this.g,
        e = this.el;
      this.actHint(t), this.nobTick();
      const i = "play" === this.phase && this.nudge || "",
        o = this.$(".tut-title em");
      let a = i ? ds(i) : "";
      if (!a && !this.touch && this.T < 30 && (a = ds("pcGo")), a) {
        const t = this.$(".tut-title b"),
          s = t => (t || "").toLowerCase().replace(/[^\p{L}\p{N} ]/gu, "").trim();
        t && s(t.textContent).includes(s(a)) && (a = "")
      }
      o.textContent !== a && (this._emI !== this.i || "play" !== this.phase || this.T - (this._emT ?? -99) > 1.6) && (o.textContent = a, this._emT = this.T, this._emI = this.i, a && (this._emS !== a || this.T - (this._emST ?? -99) > 6) && (this._emS = a, this._emST = this.T, L.play("tutorial_hint", .5))), e.classList.toggle("slow", "play" === this.phase && this.bt > 12), ((this._pg = (this._pg || 0) + 1) % 30 == 0 || this.bt < 1.5 || performance.now() < (this._rzU || 0)) && this.place();
      const n = this.$(".tut-off"),
        h = "loot" === this.id && this.chest.land && !this.chest.open ? null : this.target;
      if (!h || "play" !== this.phase) return void("none" !== n.style.display && (n.style.display = "none"));
      const r = Ms.copy(h).project(s.camera),
        c = Z.w || innerWidth,
        l = Z.h || innerHeight,
        p = r.z > 1;
      let d = (r.x + 1) / 2 * c,
        u = (1 - r.y) / 2 * l;
      if (p && (d = c - d, u = l - u), !p && d > 46 && d < c - 46 && u > 106 && u < l - 46) return void("none" !== n.style.display && (n.style.display = "none"));
      const f = c / 2,
        m = l / 2;
      let g = d - f,
        y = u - m;
      p && Math.abs(y) < 1 && (y = l);
      const k = Math.min((c / 2 - 46) / Math.max(.001, Math.abs(g)), (l / 2 - 46) / Math.max(.001, Math.abs(y)));
      n.style.display = "", n.style.transform = `translate(${f+g*k}px, ${m+y*k}px) rotate(${Math.atan2(y,g)}rad)`
    }
    openKatanaShop() {
      const t = this.g.ui;
      t && (t.shopTour = At(t, {
        mustBuy: "katana",
        onDone: () => {
          this.over || (this.success(), this.finish(!1))
        }
      }), t.showShop("weapons"))
    }
    shopCard() {
      const t = this.$(".tut-card");
      t.classList.remove("hidden"), t.classList.add("needs-cursor"),
        function(t, s, e) {
          rt("katana") || ct();
          const i = rt("katana") ? pt(s) : "katana",
            o = W[i],
            a = lt(s, i),
            n = 0 | S.money,
            h = dt(i);
          t.classList.add("st-card"), t.classList.toggle("can", a);
          const r = K(i);
          t.innerHTML = `<div class="ribbon st-rib">${!r&&a?"Хватает монет!":"Оружие сильнее"}</div>\n    <div class="st-body"><div class="st-art"><i class="st-rays"></i><i class="st-glow"></i><span class="st-wi">${s.weaponIcon(i)}</span></div>\n    <div class="st-info"><div class="st-row"><div class="st-name">${o.name}</div>${h>0?`<span class="st-dmg">${ht("updmg")}<span>Урон</span>&nbsp;+${h}%</span>`:""}</div>${r?ft(i):mt(0,o.price||0)}<div class="st-note">${r||a?"Купи в магазине":"Монеты за каждый уровень"}</div></div></div>\n    <div class="st-btns"><button type="button" class="btn primary big lure sc-shop" data-k="shop">${ht("shop")}<span class="tx">Магазин</span></button><button type="button" class="btn lure sc-next" data-k="next"><span class="tx">Дальше</span>${ht("play")}</button></div>`;
          let c = !1;
          const l = t => {
            c || (c = !0, wt(), e(t))
          };
          t.querySelector(".sc-shop").onclick = () => l(!0), t.querySelector(".sc-next").onclick = () => l(!1), r || gt(t, 0, n, o.price || 0, 750, 480), setTimeout(() => {
            !c && t.isConnected && L.play("reward_tick", .3)
          }, 480);
          const p = t.querySelector(".sc-shop"),
            d = () => !c && t.isConnected && !t.classList.contains("hidden") && !t.closest("#tut.gone");
          let u = n;
          const f = () => {
            if (!d() || r) return;
            const s = 0 | S.money;
            s !== u && (gt(t, u, s, o.price || 0, 350, 0), u = s), setTimeout(f, 300)
          };
          r || setTimeout(f, 1300), setTimeout(() => {
            d() && Mt(p, "tap", d)
          }, 950)
        }(t, this.g.ui, t => {
          L.play("click", .5), !t || S.ownedWeapons.includes("katana") ? (this.success(), this.finish(t)) : this.openKatanaShop()
        }), window.__cursor && window.__cursor.check && window.__cursor.check()
    }
    portalCheck(t) {
      const s = this.L && this.L.F && this.L.F.goal;
      if (!s || this.over) return !1;
      const e = s.z + .4;
      return !(Math.abs(t.x - s.x) > 1.5 || t.z < e - 1 || (this.portalSkip(t), 0))
    }
    portalSkip(t) {
      if (this.over) return;
      const s = this.g;
      nt.track("tutorial_portal_skip", {
        i: this.i,
        id: this.id,
        done: this.did.size,
        sec: Math.round(this.T),
        dev: this.touch ? "touch" : "desktop",
        replay: this.replay ? 1 : 0
      });
      try {
        for (const e of [10185727, 5951999, 16777215]) s.fx.burst(t, ws.set(0, 1, 0), 14, e, 5, .9);
        s.fx.puff(t, 14, 13220095, 1.8, 1)
      } catch (e) {}
      L.play("whoosh", .9, .7), s.camPunch = Math.max(s.camPunch || 0, .6), this.finish(!1, "portal")
    }
    finish(t, s) {
      if (this.over) return;
      this.over = !0;
      const e = this.g,
        i = e.ui && e.ui.app,
        o = !us().done;
      S.tut = {
        done: !0,
        beat: 0
      }, z(!0), L.play("tutorial_done", .75), nt.track("tut_done", {
        sec: Math.round(this.T),
        replay: o ? 0 : 1,
        shop: t ? 1 : 0,
        dev: this.touch ? "touch" : "desktop",
        via: s || "steps",
        beat: this.i
      }), nt.track("tutorial_done", {
        sec: Math.round(this.T)
      }), nt.funnel("tutorial", es.length, "done"), U("run", "portal" === s ? "skip" : "complete"), nt.flush(), this.hideDom(), t && e.ui && (e.ui.shopTour = At(e.ui)), o || (S.level || 1) <= 1 ? (e.ended = !0, e._tutJust = 1, e.win(), e._tutJust = 0, t && setTimeout(() => document.getElementById("w-shop")?.click(), 0)) : t && i ? (i.toMenu(), e.ui.showShop("weapons")) : i && i.play()
    }
    skipStep() {
      this.over || "play" !== this.phase || (this.finClear(), L.play("click", .5), this.success(!0), this.okT = .12)
    }
    skip() {
      if (this.over) return;
      nt.track("tut_skip", {
        i: this.i,
        id: this.id,
        sec: Math.round(this.T)
      }), U("run", "skip"), this.over = !0, this.hideDom();
      const t = this.g,
        s = t.ui && t.ui.app;
      (S.level || 1) <= 1 ? (t.ended = !0, t._tutJust = 1, t.win(), t._tutJust = 0) : s && s.play()
    }
    hideDom() {
      this.finClear(), this.el && this.el.classList.add("gone"), this.unlight(), this.kickBtn && this.kickBtn.classList.add("hidden")
    }
    unlight() {
      for (const t of document.querySelectorAll(".tut-hl")) t.classList.remove("tut-hl", "tut-drag");
      this.hl = null, this._nobBtn = null
    }
    dispose() {
      this.finClear();
      const t = this.g;
      t && (t._camStill = 0, t._stillCam = null, t.camOverride = null, t._moScale = 0, t._zoomTo = null, t.slowmo = 0, t.hitStop = 0), this.g.fx && this.g.fx.sawdust && this.g.fx.sawdust(!1), N.color.setHex(Bt), removeEventListener("keydown", this.onKey), this.onPtr && (removeEventListener("pointerdown", this.onPtr), removeEventListener("pointermove", this.onPtr), removeEventListener("pointerup", this.onPtr), removeEventListener("pointercancel", this.onPtr), this.onPtr = null), this.onRz && (removeEventListener("resize", this.onRz), removeEventListener("orientationchange", this.onRz), this.onRz = null), this.onAct && removeEventListener("keydown", this.onAct), this.onActP && (removeEventListener("pointerdown", this.onActP, !0), removeEventListener("touchstart", this.onActP, !0)), document.documentElement.classList.remove("tut-on");
      const s = document.getElementById("tut-slash");
      s && s.remove(), this.el && this.el.remove(), this.el = null, this.kickBtn && this.kickBtn.remove(), this.kickBtn = null, this.unlight(), this.root && (this.g.scene.remove(this.root), this.root = null);
      for (const e of this.geos) e && e.userData && (e.userData.keep || e.userData.shared) || e && e.dispose && e.dispose();
      for (const e of this.mats) e.dispose();
      this.geos = [], this.mats = []
    }
  };

function Is(s, e) {
  const i = new d(s, .92 * s, e, 24, 4, !0).translate(0, e / 2, 0),
    o = i.attributes.position,
    a = new Float32Array(4 * o.count);
  for (let t = 0; t < o.count; t++) {
    const s = 1 - o.getY(t) / e;
    a[4 * t] = a[4 * t + 1] = a[4 * t + 2] = 1, a[4 * t + 3] = s * s * .55
  }
  return i.setAttribute("color", new t(a, 4)), i
}
export {
  Nt as CAM_K, jt as CAM_MAX, Ot as CAM_T, Kt as CAM_W, Xt as CHEST_DELAY, Rt as CHEST_DROP, Gt as CHEST_HP, Yt as HIT_CD, Vt as KICK_R, Hs as Tutorial, cs as bombTagOn, ls as chestCamAim, Ut as inKickZone, Zt as kickAt, rs as preloadTrap, gs as startPos, ms as yardConfig
};