import {
  a as e
} from "./three.module-CTQdzx62.js";
import {
  t
} from "./platform-Bx2gTaTE.js";
var n = e({
    DEFAULT_FLAGS: () => o,
    SALE_SUFFIX: () => r,
    applyDebug: () => w,
    basePid: () => p,
    bootPromo: () => F,
    bossRewardMult: () => N,
    cleanPrice: () => f,
    debugHostOk: () => b,
    discountPct: () => d,
    discountReal: () => h,
    discountWanted: () => L,
    normalizeFlags: () => _,
    parseReferrer: () => S,
    pickOffer: () => I,
    priceNum: () => m,
    promoBanner: () => R,
    promoEventCopy: () => $,
    promoFlags: () => k,
    readDebug: () => g,
    referrerPlan: () => x,
    resetPromo: () => l,
    salePid: () => c,
    takeReferrer: () => V,
    yanPriceInner: () => v
  }),
  r = "_p30",
  o = {
    shop_discount: "0",
    boss_reward_mult: "1",
    promo_theme: "default"
  },
  s = 2500,
  i = {
    boss: {
      text: "x2 за боссов",
      body: "За каждого босса вдвое больше монет."
    },
    winter: {
      text: "Зимняя охота: x2 за боссов",
      body: "Зимняя охота. За каждого босса вдвое больше монет."
    },
    off: {
      text: "Акция за боссов сейчас не идёт",
      body: ""
    }
  },
  u = a();

function a() {
  return {
    enabled: !1,
    flags: _(o),
    referrer: null
  }
}

function l() {
  u = a()
}

function c(e) {
  return String(e || "") + r
}

function p(e) {
  const t = String(e || "");
  return t.endsWith("_p30") ? t.slice(0, -4) : t
}

function f(e) {
  return null == e || "" === e ? "" : String(e).replace(/\s*(YAN|RUB)\s*$/i, "").trim()
}

function m(e) {
  const t = f(e).replace(/\s/g, "").replace(",", ".");
  if (!t) return NaN;
  const n = Number(t);
  return Number.isFinite(n) ? n : NaN
}

function d(e, t) {
  const n = m(e),
    r = m(t);
  return n > 0 && r > 0 && r < n ? 100 * (1 - r / n) : 0
}

function h(e, t) {
  const n = d(e, t);
  return n >= 28 && n <= 32
}

function _(e) {
  const t = e && "object" == typeof e ? e : {};
  return {
    shop_discount: "30" === String(null != t.shop_discount ? t.shop_discount : o.shop_discount).trim() ? "30" : "0",
    boss_reward_mult: "2" === String(null != t.boss_reward_mult ? t.boss_reward_mult : o.boss_reward_mult).trim() ? "2" : "1",
    promo_theme: "winter" === String(null != t.promo_theme ? t.promo_theme : o.promo_theme).trim().toLowerCase() ? "winter" : "default"
  }
}

function b(e) {
  const t = String(e || "").toLowerCase();
  return !("localhost" !== t && "127.0.0.1" !== t && "[::1]" !== t && !t.endsWith(".localhost") && "games-test.yandex.ru" !== t && !t.endsWith(".games-test.yandex.ru"))
}

function g(e) {
  let t;
  try {
    t = new URLSearchParams(String(e || "").replace(/^\?/, ""))
  } catch (r) {
    return null
  }
  if (!t.has("ypromo")) return null;
  const n = String(t.get("ypromo") || "").trim().toLowerCase();
  return "off" === n ? {
    shop_discount: "0",
    boss_reward_mult: "1",
    promo_theme: "default"
  } : "discount" === n ? {
    shop_discount: "30"
  } : "boss" === n ? {
    boss_reward_mult: "2"
  } : "winter" === n ? {
    boss_reward_mult: "2",
    promo_theme: "winter"
  } : "all" === n ? {
    shop_discount: "30",
    boss_reward_mult: "2",
    promo_theme: "winter"
  } : null
}

function w(e, t) {
  const n = {
    ...e
  };
  return t ? (null != t.shop_discount && (n.shop_discount = t.shop_discount), null != t.boss_reward_mult && (n.boss_reward_mult = t.boss_reward_mult), null != t.promo_theme && (n.promo_theme = t.promo_theme), _(n)) : _(n)
}

function y(e, t) {
  const n = String(e || "").trim().slice(0, t || 64);
  return /^[a-z0-9_-]+$/i.test(n) ? n : ""
}

function S(e, t, n) {
  let r = e && e.referrer;
  if (n && t) {
    let e;
    try {
      e = new URLSearchParams(String(t).replace(/^\?/, ""))
    } catch (o) {
      e = null
    }
    if (e) {
      const t = y(e.get("yref"), 64),
        n = y(e.get("yinapp"), 64);
      (t || n) && (r = {
        type: "promo",
        promoId: "debug",
        intent: t,
        inappId: n
      })
    }
  }
  return r && "promo" === r.type ? {
    type: "promo",
    promoId: y(r.promoId || r.promo_id, 64),
    intent: y(r.intent, 64),
    inappId: y(r.inappId || r.inapp_id, 64)
  } : null
}

function x(e, t) {
  if (!e || "promo" !== e.type) return null;
  const n = e.intent || "",
    r = e.inappId || "";
  if (r && ("function" == typeof t ? t : () => !1)(r)) {
    const e = p(r);
    return {
      purchase: r,
      shop: !0,
      tab: e.startsWith("skin_") ? "skins" : "weapons",
      itemId: e.replace(/^weapon_|^skin_/, ""),
      event: !1
    }
  }
  return r && "open_event" === n ? {
    purchase: "",
    shop: !1,
    tab: "",
    itemId: "",
    event: !0,
    unknown: r
  } : r ? {
    purchase: "",
    shop: !0,
    tab: "weapons",
    itemId: "",
    event: !1,
    unknown: r
  } : "open_shop" === n ? {
    purchase: "",
    shop: !0,
    tab: "weapons",
    itemId: "",
    event: !1
  } : "open_event" === n ? {
    purchase: "",
    shop: !1,
    tab: "",
    itemId: "",
    event: !0
  } : null
}

function I(e, t, n) {
  if (!e || null == e.priceValue || "" === e.priceValue) return null;
  const r = f(e.priceValue);
  if (!r) return null;
  const o = {
    pid: String(e.id || ""),
    price: r,
    old: "",
    off: 0
  };
  if (!n || !t) return o;
  if (!h(e.priceValue, t.priceValue)) return o;
  const s = f(t.priceValue);
  return s ? (o.pid = String(t.id || c(e.id)), o.price = s, o.old = r, o.off = 30, o) : o
}

function P(e) {
  return String(e ?? "").replace(/[&<>"']/g, e => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  } [e]))
}

function v(e, t) {
  if (!e || null == e.price || "" === e.price) return "";
  const n = "tx" === t ? "tx" : "yan-now",
    r = 30 === e.off && e.old;
  return `${r?'<i class="yan-off">−30%</i>':""}${r?`<s class="yan-old">${P(e.old)}</s>`:""}<span class="${n}">${P(e.price)}</span>`
}

function F(e, t) {
  u.enabled = !0;
  const n = function(e) {
      if (e && null != e.search) return String(e.search);
      try {
        return "undefined" != typeof location && location.search ? location.search : ""
      } catch (t) {
        return ""
      }
    }(t),
    r = t && "boolean" == typeof t.allowDebug ? t.allowDebug : b(function(e) {
      if (e && null != e.host) return String(e.host);
      try {
        return "undefined" != typeof location && location.hostname ? location.hostname : ""
      } catch (t) {
        return ""
      }
    }(t)),
    i = t && t.timeoutMs > 0 ? t.timeoutMs : s;
  return (async () => {
    let t = _(o);
    const s = e && "function" == typeof e.getFlags ? e.getFlags.bind(e) : null;
    if (s) try {
      t = _(await Promise.race([Promise.resolve().then(() => s({
        defaultFlags: {
          ...o
        }
      })), new Promise((e, t) => setTimeout(() => t(new Error("timeout")), i))]))
    } catch (a) {
      t = _(o);
      try {
        console.warn("[ypromo] flags", a && a.message)
      } catch (l) {}
    }
    if (r) {
      const e = g(n);
      e && (t = w(t, e))
    }
    return u.flags = t, u.referrer = S(e && e.environment, r ? n : "", r), !0
  })().catch(() => !0)
}

function k() {
  return {
    ...u.flags,
    enabled: !!u.enabled
  }
}

function L() {
  return !(!u.enabled || "30" !== u.flags.shop_discount)
}

function N() {
  return u.enabled && "2" === u.flags.boss_reward_mult ? 2 : 1
}

function R() {
  if (N() < 2) return null;
  const e = "winter" === u.flags.promo_theme,
    t = e ? i.winter : i.boss;
  return {
    theme: e ? "winter" : "boss",
    text: t.text,
    body: t.body
  }
}

function $() {
  return R() || {
    theme: "",
    text: i.off.text,
    body: i.off.body
  }
}

function V() {
  const e = u.referrer;
  return u.referrer = null, e
}
export {
  $ as a, v as c, R as i, n as l, L as n, x as o, I as r, c as s, N as t
};