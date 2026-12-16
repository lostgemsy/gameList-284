import {
  c as e,
  d as t,
  f as s,
  l as n,
  n as a,
  s as r
} from "./bootn-fnIuvHz5.js";

function i() {
  return !0 === globalThis.__RS_KV_PLAY || !1 !== globalThis.__RS_KV_PLAY && r()
}

function o() {
  return "undefined" != typeof window && !!window.__cgHold
}
var d = Object.create(null);

function c(e) {
  if (!i()) try {
    return localStorage.getItem(e)
  } catch (t) {
    return d[e] ?? null
  }
  return Object.prototype.hasOwnProperty.call(d, e) ? d[e] : null
}

function u(e, t) {
  if (o()) return;
  const s = null == t ? "" : String(t);
  if (i()) d[e] = s;
  else try {
    localStorage.setItem(e, s)
  } catch (n) {
    d[e] = s
  }
}

function h(e) {
  if (o()) return;
  if (i()) delete d[e];
  else try {
    localStorage.removeItem(e)
  } catch (t) {
    delete d[e]
  }
}

function l() {
  i()
}
"undefined" != typeof window && (window.__kvFlush = l);
var w = "ragdoll_sword_save_v1",
  p = {
    money: 0,
    wood: 0,
    metal: 0,
    cloth: 0,
    xp: 0,
    plevel: 1,
    level: 1,
    bestLevel: 1,
    weapon: "machete",
    skin: "classic",
    ownedWeapons: ["machete"],
    swapTut: 0,
    ownedSkins: ["classic"],
    upgrades: {
      dmg: 0,
      hp: 0,
      speed: 0
    },
    kills: 0,
    nick: "",
    nickOwn: 0,
    _t: 0,
    shards: 0,
    firstGold: 0,
    lastMelee: "machete",
    lastGun: "",
    lbLevels: 0,
    nudgeSeen: "",
    shopG6: 0,
    gunHint6: 0,
    gunOffer: 0,
    swordHint: 0,
    rareGot: [],
    l9loss: 0,
    pkLoss: 0,
    swordGift: 0,
    gunGiftLv: 0,
    titanIntro: 0,
    heart: 0,
    iap: [],
    iapTokens: [],
    titanSm: 0,
    settings: {
      music: .35,
      sfx: .8,
      quality: "auto",
      blood: !0,
      cam: !1
    },
    titanGate: 0,
    adWatch: {},
    starterPack: 0,
    dollNote: 0,
    titanAt: 0,
    coinAd: {
      day: "",
      n: 0,
      at: 0
    },
    winAd: {
      at: 0
    }
  },
  f = {
    get: e => c(e),
    set(e, t) {
      u(e, t)
    },
    del(e) {
      h(e)
    }
  },
  _ = {
    lego: 600,
    legowoman: 600,
    robo: 900,
    fnaf: 1200,
    skeleton: 1200,
    croc: 1500,
    orc: 1800,
    smile: 2e3,
    slender: 2500,
    chem: 3e3,
    doctor: 3500,
    kratos: 5e3
  },
  y = e => JSON.parse(JSON.stringify(e)),
  g = function() {
    let e = null;
    try {
      e = f.get(w)
    } catch (t) {}
    try {
      const t = JSON.parse(e || "null");
      return k(A(y(p), t || {}))
    } catch (t) {
      return y(p)
    }
  }();

function m() {
  return ! function(e) {
    if (!e) return !1;
    if ((0 | e.bestLevel) > 1 || (0 | e.level) > 1 || (0 | e.plevel) > 1) return !0;
    if (e.tut && e.tut.done) return !0;
    if ((0 | e.kills) > 0 || (0 | e.money) > 0 || (0 | e.wood) > 0 || (0 | e.metal) > 0 || (0 | e.cloth) > 0) return !0;
    if ((0 | e.xp) > 0 || (0 | e.shards) > 0) return !0;
    if (e.starterPack) return !0;
    const t = e.upgrades || {};
    return (0 | t.dmg) > 0 || (0 | t.hp) > 0 || (0 | t.speed) > 0 || !(!Array.isArray(e.ownedWeapons) || !e.ownedWeapons.some(e => e && "machete" !== e)) || !(!Array.isArray(e.ownedSkins) || !e.ownedSkins.some(e => e && "classic" !== e)) || !(!e.adWatch || "object" != typeof e.adWatch || Array.isArray(e.adWatch) || !Object.keys(e.adWatch).length) || !(!Array.isArray(e.rareGot) || !e.rareGot.length) || !(!Array.isArray(e.iap) || !e.iap.length) || (0 | e.heart) > 0 || (0 | e.titanGate) > 0 || (0 | e.swordGift) > 0 || (0 | e.gunGiftLv) > 0 || (0 | e.firstGold) > 0
  }(g)
}

function k(e) {
  delete e.autoBattle,
    function(e) {
      if (Array.isArray(e.ownedWeapons) && e.ownedWeapons.length || (e.ownedWeapons = ["machete"]), !((0 | e.bestLevel) <= 1) || e.tut && e.tut.done || !(1 === e.ownedWeapons.length && "katana" === e.ownedWeapons[0]) || e.weapon && "katana" !== e.weapon || (e.ownedWeapons = ["machete"], e.weapon = "machete", e.lastMelee = "machete"), e.weapon && e.ownedWeapons.includes(e.weapon) || (e.weapon = e.ownedWeapons.includes("machete") ? "machete" : e.ownedWeapons[0]), e.lastMelee && e.ownedWeapons.includes(e.lastMelee) || (e.lastMelee = e.ownedWeapons.includes("machete") ? "machete" : e.weapon), null == e.lbLevels && (e.lbLevels = 0), Array.isArray(e.iap) || (e.iap = []), Array.isArray(e.iapTokens) || (e.iapTokens = []), e.adWatch && "object" == typeof e.adWatch && !Array.isArray(e.adWatch) || (e.adWatch = {}), !e.coinAd || "object" != typeof e.coinAd || Array.isArray(e.coinAd)) e.coinAd = {
        day: "",
        n: 0,
        at: 0
      };
      else {
        e.coinAd.day = "string" == typeof e.coinAd.day ? e.coinAd.day.slice(0, 10) : "", e.coinAd.n = 0 | e.coinAd.n;
        const t = +e.coinAd.at;
        e.coinAd.at = t > 0 ? t : 0
      }
      if (!e.winAd || "object" != typeof e.winAd || Array.isArray(e.winAd)) e.winAd = {
        at: 0
      };
      else {
        const t = +e.winAd.at;
        e.winAd = {
          at: t > 0 ? t : 0
        }
      }
      null == e.nickOwn && (e.nickOwn = 0)
    }(e), Array.isArray(e.ownedSkins) || (e.ownedSkins = ["classic"]);
  const t = e => "eyes" === e ? "fel" : e;
  e.ownedSkins = e.ownedSkins.map(t), "eyes" === e.skin && (e.skin = "fel"), Array.isArray(e.rareGot) && (e.rareGot = e.rareGot.map(t));
  const s = e.ownedSkins.filter(e => e in _);
  return s.length && (e.money = (e.money || 0) + s.reduce((e, t) => e + _[t], 0), e.ownedSkins = e.ownedSkins.filter(e => !(e in _))), e.skin in _ && (e.skin = "classic"), e.ownedSkins.includes("classic") || e.ownedSkins.unshift("classic"), e
}

function A(e, t) {
  for (const s in t) t[s] && "object" == typeof t[s] && !Array.isArray(t[s]) && e[s] && "object" == typeof e[s] ? A(e[s], t[s]) : e[s] = t[s];
  return e
}
var v = 0,
  S = {
    cloud: null,
    flush: null
  },
  P = "rs_reset_at",
  R = () => {
    g._t = Date.now();
    const e = JSON.stringify(g);
    f.set(w, e);
    try {
      S.cloud?.(JSON.parse(e))
    } catch (t) {}
    try {
      l()
    } catch (t) {}
  };

function b(e) {
  clearTimeout(v), e ? R() : v = setTimeout(R, 300)
}

function E(e) {
  if (!e || "object" != typeof e) return !1;
  if (!((e._t || 0) > (g._t || 0) || (e.bestLevel || 1) > (g.bestLevel || 1))) return !1;
  const t = g.settings;
  for (const s of Object.keys(g)) delete g[s];
  return A(g, k(A(y(p), e))), g.settings = t, f.set(w, JSON.stringify(g)), !0
}

function L(e) {
  const t = +(f.get(P) || 0);
  return !t || !!(e && "object" == typeof e && (e._t || 0) >= t) && (f.del(P), !0)
}

function T() {
  if (r()) {
    try {
      window.__wlForce && window.__wlForce(!0)
    } catch (e) {}
    try {
      const e = window.app;
      e && e.ui && e.ui.closeModal && e.ui.closeModal(!0), e && e.toMenu ? e.toMenu() : e && e.refresh && e.refresh()
    } catch (e) {}
  } else location.reload()
}

function x() {
  clearTimeout(v), v = 0, f.del(w), f.del("rs_water_lesson");
  for (const s of Object.keys(g)) delete g[s];
  A(g, y(p)), R(), f.set(P, String(g._t || Date.now()));
  let e = null;
  try {
    e = S.flush ? S.flush(JSON.parse(JSON.stringify(g))) : null
  } catch (t) {
    e = null
  }
  e && "function" == typeof e.then ? Promise.race([e.catch(() => {}), new Promise(e => setTimeout(e, 4e3))]).then(T, T) : T()
}

function M(e) {
  return Math.floor(100 * Math.pow(1.25, e - 1))
}
"undefined" != typeof window && (window.__cgCatchUp = () => {
  if (!window.__cgHold) {
    try {
      if (sessionStorage.getItem("rs_cg_re")) return;
      sessionStorage.setItem("rs_cg_re", "1")
    } catch (e) {
      return
    }
    window.__cgHold = 1;
    try {
      location.reload()
    } catch (e) {}
  }
}), "undefined" != typeof window && (setTimeout(() => {
  try {
    t() || a()
  } catch (e) {}
}, 6e3), setTimeout(() => {
  try {
    n() || a()
  } catch (e) {}
}, 22e3));
var G = "levels";

function H(e) {
  return Math.max(0, ((null == e ? 0 | g.bestLevel : 0 | e) || 1) - 1)
}

function O(e, t) {
  const s = 0 | e;
  return s > 0 && s > (0 | t)
}
async function F(e) {
  const t = H();
  if (!O(t, 0 | g.lbLevels)) return {
    ok: !1,
    reason: "same",
    score: t
  };
  if (!e || "function" != typeof e.getLeaderboards) return {
    ok: !1,
    reason: "no-sdk",
    score: t
  };
  try {
    const n = await e.getLeaderboards();
    if (!n || "function" != typeof n.setLeaderboardScore) return {
      ok: !1,
      reason: "absent",
      score: t
    };
    await n.setLeaderboardScore(G, t), g.lbLevels = t;
    try {
      b(!0)
    } catch (s) {}
    return {
      ok: !0,
      score: t
    }
  } catch (s) {
    return {
      ok: !1,
      reason: "absent",
      score: t
    }
  }
}
async function C(e) {
  if (!e || "function" != typeof e.getLeaderboards) return null;
  try {
    const t = await e.getLeaderboards();
    if (!t || "function" != typeof t.getLeaderboardPlayerEntry) return null;
    const s = await t.getLeaderboardPlayerEntry(G);
    return s && null != s.score ? {
      score: 0 | s.score,
      rank: 0 | (null != s.rank ? s.rank : 0)
    } : null
  } catch (t) {
    return null
  }
}

function D(e) {
  if (!0 === e || 1 === e) return "ok";
  if (!1 === e || 0 === e || null == e) return "skip";
  if ("string" == typeof e) {
    const t = e.trim().toUpperCase();
    return "TRUE" === t || "OK" === t || "REWARDED" === t || "REWARD_GRANTED" === t || "REWARD" === t || "EARNED" === t ? "ok" : "skip"
  }
  if ("object" == typeof e) {
    if (!0 === e.rewarded || !0 === e.rewardGranted || !0 === e.isRewardEarned || !0 === e.earned || !0 === e.reward) return "ok";
    const t = null != e.status ? e.status : null != e.result ? e.result : e.type;
    return null != t && t !== e ? D(t) : "skip"
  }
  return "skip"
}
var B = !1,
  N = 0;

function W() {
  return "undefined" != typeof window && window.__rsNativeClear ? window.__rsNativeClear : clearTimeout
}

function I() {
  return "undefined" != typeof window ? window.__audio : null
}

function K(e) {
  const t = I();
  if (t) {
    try {
      t.sysMute && t.sysMute("ad", e)
    } catch (s) {}
    try {
      e && t.master && t.master.gain ? t.master.gain.value = 0 : !e && t._apply && t._apply()
    } catch (s) {}
    try {
      const s = t.ctx;
      if (!s) return;
      e ? "suspended" !== s.state && s.suspend && s.suspend() : t.muted || t.sys && 0 !== t.sys.size || !t._unlocked || "suspended" !== s.state || !s.resume || s.resume()
    } catch (s) {}
  }
}

function j() {
  return B || "undefined" != typeof window && !!window.__rsAdFreeze
}

function U(e) {
  j() && (e && (e._paused || (e._resumeAfterAd = !0), e.paused = !0), K(!0))
}

function q(e) {
  const t = W();
  if (N) {
    try {
      t(N)
    } catch (n) {}
    N = 0
  }
  const s = B || "undefined" != typeof window && !!window.__rsAdFreeze;
  B = !1, "undefined" != typeof window && (window.__rsAdFreeze = !1), !s || e && e.keepMute || (K(!1), function() {
    let e = null;
    try {
      e = "undefined" != typeof window && window.app && window.app.game
    } catch (n) {
      e = null
    }
    e && e._resumeAfterAd && (e._resumeAfterAd = !1, e.paused = !1);
    const t = I();
    if (t && t.releaseAfterAd) try {
      t.releaseAfterAd()
    } catch (n) {}
  }())
}
e(1375370756);
var z = "yandex",
  V = 0,
  J = 0,
  Y = {
    double_coins: "rs-x3-coins",
    revive_edge: "rs-revive-edge"
  },
  $ = (e, t) => Promise.race([e, new Promise((e, s) => setTimeout(() => s(new Error("timeout")), t))]);

function X(e) {
  return "revive_edge" === e ? "revive" : "double_coins" === e ? "coins" : String(e || "reward").replace(/[/^]/g, "-").slice(0, 24) || "reward"
}
var Z = new class {
  constructor() {
    this.name = z, this.sdk = null, this.player = null, this.lang = "ru", this.adActive = !1, this.inGameplay = !1, this.loaded = !1, this.lastAd = Date.now(), this.hooks = {
      adStart: () => {},
      adEnd: () => {}
    }, this.hasRewarded = !1
  }
  get online() {
    return "undefined" == typeof navigator || !1 !== navigator.onLine
  }
  get frozen() {
    return this.adActive || !!this.extPaused || j()
  }
  requestFullscreen() {
    try {
      this.sdk?.screen?.fullscreen && "on" !== this.sdk.screen.fullscreen.status && this.sdk.screen.fullscreen.request()
    } catch (e) {}
  }
  async init() {
    if (s(null, "yandex") || a(), this.sdk) return this;
    const e = "undefined" != typeof navigator && !1 === navigator.onLine;
    try {
      if (e);
      else if (!e) {
        const e = await (t = () => window.YaGames, new Promise(e => {
          const s = Date.now(),
            n = () => {
              const a = t();
              a || Date.now() - s > 4e3 ? e(a) : setTimeout(n, 50)
            };
          n()
        }));
        if (e) {
          this.sdk = await $(e.init(), 8e3), this.hasRewarded = !0, this.lang = this._yandexLang(this.sdk?.environment?.i18n?.lang);
          try {
            this.player = await $(this.sdk.getPlayer({
              scopes: !1
            }), 4e3)
          } catch (n) {
            this.player = null
          }
          try {
            const e = this.player && "function" == typeof this.player.getName ? String(this.player.getName() || "").trim() : "";
            !e || g.nickOwn || String(g.nick || "").trim() || (g.nick = e.slice(0, 24), this._sdkNick = g.nick, b(!0))
          } catch (n) {}
          try {
            F(this.sdk)
          } catch (n) {}
          try {
            const e = () => {
                this.extPaused = !0, this.gameplayStop();
                try {
                  this.hooks.adStart()
                } catch (n) {}
              },
              t = () => {
                if (this.extPaused = !1, !this.adActive) try {
                  this.hooks.adEnd()
                } catch (n) {}
              };
            this.sdk.on?.("game_api_pause", e), this.sdk.on?.("game_api_resume", t)
          } catch (n) {}
        } else this.lang = "en"
      }
    } catch (n) {
      console.warn("[platform] SDK unavailable, running without it:", n && n.message), this.sdk = null, this.hasRewarded = !1
    }
    var t;
    return this.sdk || (this.lang = "en"), this._bootTip(), this
  }
  _yandexLang(e) {
    let t = String(e || "").toLowerCase().replace("_", "-").split("-")[0].slice(0, 2);
    return "ru" === t || "en" === t || "tr" === t || "es" === t || "pt" === t || "de" === t || "fr" === t || "be" === t || "kk" === t || "uk" === t || "uz" === t ? t : "en"
  }
  async _initYt() {
    if (this._yt) return this;
    this._yt = 1;
    const e = "undefined" != typeof ytgame ? ytgame : null;
    this.sdk = e, this.hasRewarded = !(!e || !e.ads || "function" != typeof e.ads.requestRewardedAd), window.__rsExtPause && (this.extPaused = !0);
    try {
      e && e.game && e.game.firstFrameReady && !window.__ytFirst && (e.game.firstFrameReady(), window.__ytFirst = 1)
    } catch (r) {}
    const t = new URLSearchParams(location.search).get("lang");
    let s = window.__ytLang || "en";
    if (!window.__ytLangDone) try {
      e && e.system && e.system.getLanguage && (s = String(await e.system.getLanguage() || "en").toLowerCase())
    } catch (r) {
      s = "en"
    }
    s = (t || s || "en").slice(0, 2).toLowerCase(), /^[a-z]{2}$/.test(s) || (s = "en"), this.lang = s;
    let n = !1 !== window.__ytAudio;
    try {
      e && e.system && e.system.isAudioEnabled && (n = !!e.system.isAudioEnabled())
    } catch (r) {}
    this.audioOn = !!n;
    const a = e => {
      try {
        const t = window.__audio;
        t && t.sysMute && t.sysMute("yt", !e)
      } catch (r) {}
    };
    a(this.audioOn);
    try {
      e && e.system && !window.__ytBound && (e.system.onAudioEnabledChange(e => {
        this.audioOn = !!e, window.__ytAudio = !!e, window.__rsAudSync ? window.__rsAudSync() : a(!!e)
      }), e.system.onPause(() => {
        this.extPaused = !0, window.__rsExtPause = !0, window.__rsPauseN = 1 + (0 | window.__rsPauseN);
        try {
          document.documentElement.classList.add("yt-hold")
        } catch (r) {}
        try {
          window.__rsAudSync && window.__rsAudSync()
        } catch (r) {}
        try {
          window.__rsStopLoop && window.__rsStopLoop()
        } catch (r) {}
        try {
          window.__rsHoldTimers && window.__rsHoldTimers()
        } catch (r) {}
        try {
          this.hooks.ytPause()
        } catch (r) {}
      }), e.system.onResume(() => {
        this.extPaused = !1, window.__rsExtPause = !1;
        try {
          e.system.isAudioEnabled && (this.audioOn = !!e.system.isAudioEnabled(), window.__ytAudio = this.audioOn)
        } catch (r) {}
        try {
          document.documentElement.classList.remove("yt-hold")
        } catch (r) {}
        try {
          window.__rsAudSync && window.__rsAudSync()
        } catch (r) {}
        try {
          this.hooks.ytResume()
        } catch (r) {}
      }))
    } catch (r) {}
    try {
      const t = Math.max(0, 0 | g.bestLevel);
      if (e && e.engagement && e.engagement.sendScore && window.__ytScore !== t) {
        window.__ytScore = t;
        const s = e.engagement.sendScore({
          value: t
        });
        s && s.catch && s.catch(() => {})
      }
    } catch (r) {}
    return this._bootTip(), this
  }
  _bootTip() {
    const e = this.lang || "en";
    try {
      "undefined" != typeof window && window.__bootBrand && window.__bootBrand(e)
    } catch (n) {}
    const t = "undefined" != typeof document && document.getElementById("boot-tip");
    if (!t) return;
    const s = {
      tr: ["Kafaya vur: daha çok acıtır", "Düşmanları suya ve dikenlere it", "Kasaları ve sandıkları kır: içinde para var", "Mağazada can ve hasarı geliştir", "Dikenlerden zıplayarak kurtulabilirsin"],
      es: ["Apunta a la cabeza: duele más", "Empuja enemigos al agua y a los pinchos", "Rompe cajas y cofres: hay monedas", "Mejora vida y daño en la tienda", "Salta para salir de los pinchos"],
      pt: ["Mira na cabeça: dói mais", "Empurra inimigos para a água e os espinhos", "Parte caixas e baús: há moedas", "Melhora vida e dano na loja", "Salta para sair dos espinhos"],
      de: ["Ziel auf den Kopf: das tut mehr weh", "Stoß Gegner ins Wasser und auf die Stacheln", "Zerbrich Kisten und Truhen: Münzen drin", "Verbessere Leben und Schaden im Laden", "Spring von den Stacheln herunter"],
      fr: ["Vise la tête : ça fait plus mal", "Pousse les ennemis dans l'eau et sur les piques", "Casse caisses et coffres : des pièces dedans", "Améliore vie et dégâts à la boutique", "Saute pour quitter les piques"]
    } [e] || (/^(ru|be|kk|uk)/.test(e) ? ["Бей в голову: так больнее", "Сталкивай врагов в воду и на шипы", "Разбивай ящики и сундуки: внутри монеты", "Прокачай здоровье и урон в магазине", "С шипов можно слезть прыжком"] : ["Aim for the head: it hurts more", "Knock enemies into water and onto spikes", "Break crates and chests: coins inside", "Upgrade health and damage in the shop", "Jump to get off the spikes"]);
    t.textContent = s[Math.random() * s.length | 0]
  }
  async _initAndroid() {
    if (this._and) return this;
    this._and = 1, this.sdk = null, this.hasRewarded = !1;
    let e = new URLSearchParams(location.search).get("lang") || (navigator.language || "ru").slice(0, 2).toLowerCase();
    /^[a-z]{2}$/.test(e) || (e = "ru"), this.lang = e;
    const t = "undefined" != typeof window ? window.__rsAds : null;
    if (t && t.init) try {
      const e = await t.init();
      e && e.ready && (this._rsAds = t, this.sdk = t, this.hasRewarded = !0)
    } catch (s) {
      console.warn("[platform] yandex ads", s && s.message), this.hasRewarded = !1
    }
    return this
  }
  async _initPg() {
    if (this._pg) return this;
    this._pg = 1;
    const e = "undefined" != typeof window ? window.bridge : null;
    this.sdk = e, this.hasRewarded = !1, window.__rsExtPause && (this.extPaused = !0);
    const t = new URLSearchParams(location.search).get("lang");
    let s = window.__ytLang || "en";
    s = (t || s || "en").slice(0, 2).toLowerCase(), /^[a-z]{2}$/.test(s) || (s = "en"), this.lang = s, this.audioOn = !1 !== window.__ytAudio;
    try {
      e && e.platform && !1 === e.platform.isAudioEnabled && (this.audioOn = !1)
    } catch (n) {}
    try {
      const e = window.__audio;
      e && e.sysMute && e.sysMute("yt", !this.audioOn)
    } catch (n) {}
    try {
      this.hasRewarded = !!(e && e.advertisement && e.advertisement.isRewardedSupported)
    } catch (n) {
      this.hasRewarded = !1
    }
    return this
  }
  async _initGp() {
    if (this._gp) return this;
    this._gp = 1;
    const e = "undefined" != typeof window ? window.gp : null;
    this.sdk = e, this.hasRewarded = !!(e && e.ads && e.ads.showRewardedVideo), window.__rsExtPause && (this.extPaused = !0);
    const t = new URLSearchParams(location.search).get("lang");
    let s = String(t || window.__ytLang || e && e.language || "en").slice(0, 2).toLowerCase();
    /^[a-z]{2}$/.test(s) || (s = "en"), this.lang = s, this.audioOn = !1 !== window.__ytAudio;
    try {
      e && e.sounds && e.sounds.isMuted && (this.audioOn = !1)
    } catch (n) {}
    try {
      const e = window.__audio;
      e && e.sysMute && e.sysMute("yt", !this.audioOn)
    } catch (n) {}
    return this._gpWatch(), this
  }
  _gpWatch() {
    const e = this.sdk && this.sdk.ads;
    if (this._gpWatchOn || !e || "function" != typeof e.on) return;
    this._gpWatchOn = 1;
    const t = (t, s) => {
      try {
        e.on(t, s)
      } catch (n) {}
    };
    t("fullscreen:start", () => this._gpHost(!0)), t("rewarded:start", () => this._gpHost(!0)), t("preloader:start", () => this._gpHost(!0)), t("fullscreen:close", () => this._gpHost(!1)), t("rewarded:close", () => this._gpHost(!1)), t("preloader:close", () => this._gpHost(!1)), t("rewarded:reward", () => {
      this._gpReward = !0
    })
  }
  _gpShowCursor() {
    try {
      window.__adOpen = !0
    } catch (e) {}
    try {
      const e = window.__cursor;
      e && e.check ? e.check() : "undefined" != typeof document && document.pointerLockElement && document.exitPointerLock()
    } catch (e) {}
  }
  _gpHost(e) {
    if (e) {
      if (this._gpShowCursor(), this._gpBusy || this.adActive) return;
      this._gpOwnsPause = !0, this._adStart();
      const e = this._gpGen = 1 + (0 | this._gpGen),
        t = "undefined" != typeof window && +window.__gpAdMs > 0 ? +window.__gpAdMs : 45e3;
      return this._gpHostStop && this._gpHostStop(), void(this._gpHostStop = this._gpArm(() => {
        e !== this._gpGen || this._gpBusy || (this.adActive || this._gpOwnsPause) && this._gpRelease()
      }, t))
    }
    this._gpBusy || (this._gpHostStop && (this._gpHostStop(), this._gpHostStop = null), (this.adActive || this._gpOwnsPause) && this._gpRelease())
  }
  _gpListen(e, t) {
    const s = this.sdk && this.sdk.ads;
    if (!s || "function" != typeof s.on) return () => {};
    try {
      const n = s.on(e, t);
      return "function" == typeof n ? n : () => {}
    } catch (n) {
      return () => {}
    }
  }
  _gpArm(e, t) {
    const s = "undefined" != typeof window && window.__rsNativeTimeout || setTimeout,
      n = "undefined" != typeof window && window.__rsNativeClear || clearTimeout;
    let a = 0;
    try {
      a = s(e, t)
    } catch (r) {
      a = 0
    }
    return () => {
      try {
        n(a)
      } catch (r) {}
    }
  }
  _gpAd(e) {
    const t = "reward" === e,
      s = this.sdk && this.sdk.ads,
      n = s && (t ? s.showRewardedVideo : s.showFullscreen);
    if (!s || "function" != typeof n) return Promise.resolve(!!t && "error");
    this._gpBusy = !0, this._gpReward = !1, this._gpOwnsPause = !0;
    const a = this._gpGen = 1 + (0 | this._gpGen),
      r = "undefined" != typeof window && +window.__gpAdMs > 0 ? +window.__gpAdMs : t ? 9e4 : 5e3;
    return new Promise(e => {
      let i = !1;
      const o = [];
      let d = () => {},
        c = () => {};
      const u = (t, s) => {
        if (!i && a === this._gpGen) {
          i = !0;
          try {
            window.__gpAdWhy = s || ""
          } catch (n) {}
          d(), c();
          for (const e of o) try {
            e()
          } catch (n) {}
          this._gpRelease(), this._gpBusy = !1, e(t)
        }
      };
      this._adSafetyFn = () => u(!t || (this._gpReward ? "ok" : "skip"), "safety"), this._adStart();
      const h = e => !0 === e || this._gpReward || !(!e || "object" != typeof e || !0 !== e.rewarded && !0 !== e.success && !0 !== e.reward);
      o.push(this._gpListen(t ? "rewarded:close" : "fullscreen:close", e => {
        i || a !== this._gpGen || (t ? h(e) ? u("ok", "close") : !1 === e || e && "object" == typeof e && !1 === e.rewarded ? u("skip", "close") : c = this._gpArm(() => u(this._gpReward ? "ok" : "skip", "close"), 0) : u(!0, "close"))
      })), t && o.push(this._gpListen("rewarded:reward", () => {
        a === this._gpGen && (this._gpReward = !0)
      })), d = this._gpArm(() => u(!t || (this._gpReward ? "ok" : "skip"), "timeout"), r);
      try {
        Promise.resolve(n.call(s)).then(e => {
          u(t ? !0 === e || this._gpReward ? "ok" : "skip" : !1 !== e, "promise")
        }, () => u(!!t && (this._gpReward ? "ok" : "error"), "error"))
      } catch (l) {
        u(!!t && "error", "error")
      }
    })
  }
  _gpRelease() {
    const e = !!this._gpOwnsPause;
    this._gpOwnsPause = !1;
    const t = !!(this.extPaused || "undefined" != typeof window && window.__rsExtPause);
    if (this._gpHostStop && (this._gpHostStop(), this._gpHostStop = null), e && "undefined" != typeof window && (window.__rsExtPause = !1, this.extPaused = !1), this._endAd(), e && t) try {
      this.hooks.ytResume && this.hooks.ytResume()
    } catch (s) {}
  }
  async _initVk() {
    if (this._vk) return this;
    this._vk = 1, this.vkBoot = this.lastAd || Date.now();
    const e = "undefined" != typeof window ? window.vkBridge : null;
    this.sdk = e, this.hasRewarded = !1;
    const t = new URLSearchParams(location.search).get("lang");
    let s = String(t || window.__ytLang || "en").toLowerCase().slice(0, 2);
    ["en", "ru", "es", "pt", "tr", "de", "fr"].includes(s) || (s = "en"), this.lang = s, this.audioOn = !0;
    try {
      e && e.subscribe && e.subscribe(e => {
        const t = e && e.detail && e.detail.type;
        if ("VKWebAppViewHide" === t) {
          this.extPaused = !0;
          try {
            this.hooks.adStart()
          } catch (s) {}
        } else if ("VKWebAppViewRestore" === t && (this.extPaused = !1, !this.adActive)) try {
          this.hooks.adEnd()
        } catch (s) {}
      })
    } catch (n) {}
    return this._vkWarm(), this
  }
  _vkSend(e, t) {
    const s = this.sdk;
    if (!s || !s.send) return Promise.resolve(null);
    try {
      const n = s.send(e, t);
      return n && n.then ? n : Promise.resolve(n)
    } catch (n) {
      return Promise.resolve(null)
    }
  }
  _vkReady(e) {
    return this._vkSend("VKWebAppCheckNativeAds", {
      ad_format: e
    }).then(e => !(!e || !0 !== e.result), () => !1)
  }
  _vkWarm() {
    this._vkReady("interstitial").catch(() => {}), this._vkReady("reward").then(e => {
      this.hasRewarded = e
    }, () => {
      this.hasRewarded = !1
    })
  }
  async _initCg() {
    if (this._cg) return this;
    this._cg = 1, s(null, "yandex") || a();
    const e = "undefined" != typeof window && window.__cgReady && window.CrazyGames && window.CrazyGames.SDK || null;
    this.sdk = e;
    const t = !(!e || !e.ad || "function" != typeof e.ad.requestAd);
    this.hasRewarded = t, this.cgAds = t, this.cgInstant = !1, this._cgLink = "", this._cgSig = "", this._cgInRoom = !1;
    const n = new URLSearchParams(location.search).get("lang");
    let r = "";
    try {
      const t = e && e.user && e.user.systemInfo;
      r = t && (t.locale || t.language) || ""
    } catch (d) {}
    let i = String(n || r || "en").slice(0, 2).toLowerCase();
    /^[a-z]{2}$/.test(i) || (i = "en"), this.lang = i, this._bootTip();
    try {
      this.cgInstant = !!(e && e.game && e.game.isInstantMultiplayer)
    } catch (d) {
      this.cgInstant = !1
    }
    this.applyCgAudio();
    try {
      e && e.game && e.game.addSettingsChangeListener && e.game.addSettingsChangeListener(e => this.applyCgAudio(e))
    } catch (d) {}
    let o = null;
    if (e && e.user && e.user.getUser) try {
      o = await $(Promise.resolve(e.user.getUser()), 4e3)
    } catch (d) {
      o = null
    }
    return o || "undefined" == typeof window || (o = window.__cgUser || null), this.applyCgUser(o), this
  }
  _cgBoss(e) {
    return !1
  }
  _cgHappy() {
    const e = this.sdk && this.sdk.game;
    if (!e || "function" != typeof e.happytime) return !1;
    const t = Date.now();
    if (this._cgHtAt && t - this._cgHtAt < 15e3) return !1;
    this._cgHtAt = t;
    try {
      e.happytime()
    } catch (s) {}
    return !0
  }
  cgBossWin(e) {
    try {
      if (!this._cgBoss(e) || e._cgHappy) return;
      this._cgHappy() && (e._cgHappy = 1)
    } catch (t) {}
  }
  cgBossReward(e) {
    try {
      this._cgBoss(e) && this._cgHappy()
    } catch (t) {}
  }
  applyCgUser(e) {}
  applyCgAudio(e) {}
  cgInviteRoom() {
    return ""
  }
  bindCgJoin(e) {}
  cgSync(e) {}
  cgLeft() {}
  _adHold(e) {
    this.adHeldUI = !!e;
    try {
      this.hooks.adHold && this.hooks.adHold(e)
    } catch (t) {}
  }
  _parkCanvases() {
    const e = [],
      t = "undefined" != typeof document ? document.getElementsByTagName("canvas") : [];
    for (let n = 0; n < t.length; n++) {
      const s = t[n];
      s && "game" !== s.id && e.push({
        c: s,
        p: s.parentNode,
        n: s.nextSibling
      })
    }
    for (const n of e) try {
      n.c.remove()
    } catch (s) {}
    return e
  }
  _restoreCanvases(e) {
    if (e)
      for (const s of e)
        if (s.p && s.c) try {
          s.p.insertBefore(s.c, s.n)
        } catch (t) {}
  }
  _paintFrame() {
    try {
      const e = "undefined" != typeof window && window.app && window.app.game,
        t = e && e.renderer;
      if (!t) return;
      t.setClearColor(1383212, 1), t.clear(!0, !0, !0), e.scene && e.camera && e.level && t.render(e.scene, e.camera)
    } catch (e) {}
  }
  cgDemo() {
    try {
      if ("undefined" != typeof window && window.__cgDemoAd) return !0;
      const e = this.sdk;
      if (!e) return !1;
      const t = e.environment || e.game && e.game.environment;
      if ("local" === t || "demo" === t || "test" === t) return !0;
      if (e.ad && (!0 === e.ad.demo || !0 === e.ad.isDemo)) return !0
    } catch (e) {}
    return !1
  }
  cgAd(e) {
    return Promise.resolve(!("rewarded" !== e) && "error")
  }
  async _initPk() {
    if (this._pk) return this;
    this._pk = 1, this.lastAd = Date.now(), this._pkShown = !1;
    const e = "undefined" != typeof window ? window.__pkSdk : null;
    this.sdk = e, this.hasRewarded = !!(e && e.ads && e.ads.rewarded && !1 !== e.ads.rewarded.isSupported);
    const t = new URLSearchParams(location.search).get("lang"),
      s = ["en", "ru", "es", "pt", "tr", "de", "fr"],
      n = e => {
        const t = String(e || "").toLowerCase().replace("_", "-").slice(0, 2);
        return ["be", "kk", "uk", "uz"].includes(t) ? "ru" : s.includes(t) ? t : ""
      };
    let a = "";
    if (t) a = n(t) || "en";
    else {
      let s = "";
      try {
        s = e && (e.language || e.lang || e.locale) || ""
      } catch (r) {}
      const i = "undefined" != typeof navigator && (navigator.language || navigator.languages && navigator.languages[0]) || "";
      a = n(t || window.__ytLang || s) || n(i) || ("ru" === String(i).toLowerCase().slice(0, 2) ? "ru" : "en")
    }
    return this.lang = a, this.audioOn = !0, this
  }
  readHostMute(e) {
    try {
      return
    } catch (t) {
      return
    }
  }
  applyGpMix() {
    const e = window.__audio,
      t = this.sdk && this.sdk.sounds;
    e && t && e.setSfx && (t.isSFXMuted ? (null == this._sfxKeep && (this._sfxKeep = e.sfx), e.setSfx(0)) : null != this._sfxKeep && (e.setSfx(this._sfxKeep), this._sfxKeep = null), t.isMusicMuted ? (null == this._musKeep && (this._musKeep = e.musicVol), e.setMusic(0)) : null != this._musKeep && (e.setMusic(this._musKeep), this._musKeep = null))
  }
  _pgReward(e) {
    const t = this.sdk && this.sdk.advertisement;
    if (!t || "function" != typeof t.showRewarded || this.adActive || this._pgRw) return Promise.resolve("error");
    this._pgRw = !0;
    const s = this.sdk && this.sdk.EVENT_NAME && this.sdk.EVENT_NAME.REWARDED_STATE_CHANGED || "rewarded_state_changed",
      n = !1 !== this.audioOn;
    let a = !1,
      r = !1,
      i = "",
      o = !1,
      d = null,
      c = 0;
    const u = () => {
        try {
          this.extPaused = !1, "undefined" != typeof window && (window.__rsExtPause = !1), this.hooks && this.hooks.ytResume && this.hooks.ytResume()
        } catch (e) {}
        try {
          this.audioOn = n;
          const e = "undefined" != typeof window && window.__audio;
          e && e.sysMute && e.sysMute("yt", !n)
        } catch (e) {}
      },
      h = e => (e && "object" == typeof e && (e = e.state || e.rewardedState || e.status || ""), String(null == e ? "" : e).toLowerCase());
    return new Promise(n => {
      const l = e => {
          if (!o) {
            o = !0, clearTimeout(c), this._pgRw = !1;
            try {
              "function" == typeof d && d()
            } catch (a) {}
            try {
              "function" == typeof t.off && t.off(s, w)
            } catch (a) {}
            try {
              this._endAd()
            } catch (a) {}
            n(e)
          }
        },
        w = (...e) => {
          let t = "";
          for (let n = 0; n < e.length; n++) {
            const s = h(e[n]);
            if ("loading" === s || "opened" === s || "rewarded" === s || "closed" === s || "failed" === s) {
              t = s;
              break
            }
          }
          if (t)
            if ("loading" !== t && "opened" !== t) {
              if ("rewarded" === t) return a = !0, r = !0, void(i && (queueMicrotask(u), l("ok")));
              i = t, r = !0, a ? l("ok") : queueMicrotask(() => {
                o || l(a ? "ok" : "failed" === i ? "error" : r ? "skip" : "error")
              })
            } else {
              r = !0;
              try {
                this._adStart()
              } catch (s) {}
            }
        };
      try {
        if ("function" == typeof t.on) {
          const e = t.on(s, w);
          "function" == typeof e && (d = e)
        }
      } catch (p) {}
      this._adSafetyFn = () => {
        o || l(a ? "ok" : r ? "skip" : "error")
      }, this._adStart();
      try {
        t.showRewarded(e || "extra_life")
      } catch (p) {
        return void l("error")
      }
      o || (c = setTimeout(() => {
        o || (u(), l(a ? "ok" : r ? "skip" : "error"))
      }, this._pgAdMs > 0 ? this._pgAdMs : 6e4))
    })
  }
  loadingFinished(e) {
    if (!this.loaded) {
      this.loaded = !0, se().loaded();
      try {
        this._yandexReady()
      } catch (t) {}
    }
  }
  _yandexReady() {
    const e = this.sdk;
    try {
      if (e) {
        const t = e.features && e.features.LoadingAPI;
        t && "function" == typeof t.ready && t.ready();
        const s = e.features && (e.features.GameReadyAPI || e.features.GameReady);
        s && s !== t && "function" == typeof s.ready && s.ready()
      }
    } catch (t) {}
    this._yxReady = !0
  }
  gameplayStart() {
    if (this._yxReady && !this.inGameplay && !this.adActive) {
      this.inGameplay = !0, se().start();
      try {
        this.sdk?.features?.GameplayAPI?.start()
      } catch (e) {}
    }
  }
  gameplayStop() {
    if (this.inGameplay) {
      this.inGameplay = !1, se().stop();
      try {
        this.sdk?.features?.GameplayAPI?.stop()
      } catch (e) {}
    }
  }
  _pgMsg(e) {
    try {
      const t = this.sdk && this.sdk.platform;
      if (!t || "function" != typeof t.sendMessage) return;
      t.sendMessage((this.sdk.PLATFORM_MESSAGE || this.sdk.MESSAGE || {})["gameplay_started" === e ? "GAMEPLAY_STARTED" : "GAMEPLAY_STOPPED"] || e)
    } catch (t) {}
  }
  _dropInput() {
    try {
      const t = "undefined" != typeof window && window.app;
      if (!t) return;
      if (t.input) {
        try {
          t.input.releaseHold && t.input.releaseHold()
        } catch (e) {}
        t.input.enabled = !1
      }
      const s = t.game && t.game.input;
      if (s) {
        s.mx = s.my = 0;
        for (const e in s) "boolean" == typeof s[e] && (s[e] = !1)
      }
    } catch (e) {}
  }
  _touchAdGrace(e) {
    const t = "undefined" != typeof window ? window : null;
    if (!t) return;
    const s = ("undefined" != typeof performance && performance.now ? performance.now() : Date.now()) + e;
    (t.__rsAdGrace || 0) < s && (t.__rsAdGrace = s)
  }
  _clearStuckExt() {
    const e = "undefined" != typeof window ? window : null;
    if ((this.extPaused || e && e.__rsExtPause) && !this._extBeforeAd) {
      this.extPaused = !1, e && (e.__rsExtPause = !1);
      try {
        "undefined" != typeof document && document.documentElement && document.documentElement.classList.remove("yt-hold")
      } catch (t) {}
      try {
        this.hooks.ytResume && this.hooks.ytResume()
      } catch (t) {}
    }
  }
  _resumeAfterAd() {
    const e = "undefined" != typeof window ? window : null;
    if (e) {
      try {
        e.__adOpen = !1
      } catch (t) {}
      try {
        this._silenceDeferredPause()
      } catch (t) {}
      if ("undefined" != typeof document && document.hidden) {
        e.__rsAdGrace = 0;
        try {
          this.hooks.adAway && this.hooks.adAway()
        } catch (t) {}
      } else {
        try {
          const t = e.__audio;
          t && t.sysMute && t.sysMute("blur", !1)
        } catch (t) {}
        e.__rsAdGrace = ("undefined" != typeof performance && performance.now ? performance.now() : Date.now()) + 2e3;
        try {
          e.app && e.app._trPT && (clearTimeout(e.app._trPT), e.app._trPT = 0)
        } catch (t) {}
      }
      try {
        this._burstFocus()
      } catch (t) {}
      try {
        this._dropAdPause()
      } catch (t) {}
      try {
        const t = e.app;
        t && t.input && t.input.releaseHold && t.input.releaseHold();
        const s = t && t.game && t.game.input;
        if (s) {
          s.mx = s.my = 0;
          for (const e in s) "boolean" == typeof s[e] && (s[e] = !1)
        }
        t && t.input && (t.input.enabled = !(t && t.ui && t.ui.modalKind || this.extPaused || e.__rsExtPause || this.adActive))
      } catch (t) {}
      try {
        e.__cursor && e.__cursor.afterAd && e.__cursor.afterAd()
      } catch (t) {}
      try {
        this.extPaused || e.__rsExtPause || this.adActive || !this.cgLiveFight() || this.gameplayStart()
      } catch (t) {}
      this._broke = 0
    }
  }
  _burstFocus() {
    const e = "undefined" != typeof window ? window : null;
    this._burstGen = (this._burstGen || 0) + 1;
    const t = this._burstGen,
      s = () => {
        if (this._burstGen === t && !this.adActive) {
          try {
            this._pullFocus()
          } catch (s) {}
          try {
            e && (e.__rsNeedKeys = 1)
          } catch (s) {}
        }
      };
    s();
    try {
      e && e.requestAnimationFrame && e.requestAnimationFrame(s)
    } catch (a) {}
    const n = e && e.setTimeout || setTimeout;
    for (const r of [0, 50, 160, 400, 800]) n(s, r)
  }
  _pullFocus() {
    const e = "undefined" != typeof window ? window : null,
      t = "undefined" != typeof document ? document : null;
    if (e && t) {
      try {
        const e = t.querySelectorAll && t.querySelectorAll("iframe");
        if (e)
          for (let t = 0; t < e.length; t++) {
            const n = e[t];
            try {
              n && n.blur && n.blur()
            } catch (s) {}
          }
      } catch (s) {}
      try {
        const e = t.activeElement,
          s = t.getElementById && t.getElementById("game"),
          n = e && e.tagName;
        e && e.blur && e !== t.body && e !== t.documentElement && e !== s && !("INPUT" === n || "TEXTAREA" === n || e && e.isContentEditable) && e.blur()
      } catch (s) {}
      try {
        e.focus && e.focus()
      } catch (s) {}
      try {
        const e = t.getElementById && t.getElementById("game");
        if (e) {
          try {
            !e.setAttribute || e.hasAttribute && e.hasAttribute("tabindex") || e.setAttribute("tabindex", "-1")
          } catch (s) {}
          try {
            e.focus && e.focus({
              preventScroll: !0
            })
          } catch (s) {}
        }
      } catch (s) {}
    }
  }
  _prepareBreak() {
    if (this._touchAdGrace(12e4), !this._broke) {
      this._broke = 1;
      try {
        const e = "undefined" != typeof window && window.app;
        this._modalBeforeAd = e && e.ui && e.ui.modalKind || "";
        const t = e && e.game;
        this._pausedBeforeBreak = t && null != t._offerHeld ? !!t._offerHeld : !(!t || !t._paused)
      } catch (e) {
        this._modalBeforeAd = "", this._pausedBeforeBreak = !1
      }
      this._silenceDeferredPause()
    }
  }
  _silenceDeferredPause() {
    try {
      const e = "undefined" != typeof window && window.app;
      e && e._trPT && (clearTimeout(e._trPT), e._trPT = 0)
    } catch (e) {}
  }
  mayResumeFromGesture() {
    return !(this.adActive || this.adHeldUI || j())
  }
  noteFocus() {
    const e = "undefined" != typeof window ? window : null,
      t = !!(e && "undefined" != typeof performance && performance.now() < (e.__rsAdGrace || 0));
    (this.adActive || this.adHeldUI || t) && this._silenceDeferredPause()
  }
  _endAd() {
    this.adActive ? this._adEnd() : this._resumeAfterAd()
  }
  _dropAdPause() {
    if (!this._broke || "" !== this._modalBeforeAd) return;
    const e = "undefined" != typeof window && window.app,
      t = e && e.ui;
    if (t && "pause" === t.modalKind) {
      try {
        t.closeModal && t.closeModal(!0)
      } catch (s) {}
      try {
        e.game && (e.game.paused = !!this._pausedBeforeBreak)
      } catch (s) {}
    }
  }
  _adStart() {
    if (this._prepareBreak(), this._extBeforeAd = !!(this.extPaused || "undefined" != typeof window && window.__rsExtPause), this._touchAdGrace(12e4), this.gameplayStop(), this.adActive = !0, se().pause(!0), "undefined" != typeof window && (window.__rsAdThaw = () => this._adSafety()), null == this._pauseBeforeAd) try {
      const e = "undefined" != typeof window && window.app && window.app.game;
      this._pauseBeforeAd = !(!e || !e._paused)
    } catch (e) {
      this._pauseBeforeAd = !1
    }! function() {
      const t = B;
      B = !0, "undefined" != typeof window && (window.__rsAdFreeze = !0), t || K(!0),
        function() {
          const t = "undefined" != typeof window && window.__rsNativeTimeout ? window.__rsNativeTimeout : setTimeout,
            s = W();
          if (N) {
            try {
              s(N)
            } catch (e) {}
            N = 0
          }
          try {
            N = t(() => {
              N = 0;
              try {
                "undefined" != typeof window && window.__rsAdThaw ? window.__rsAdThaw() : q()
              } catch (e) {
                q()
              }
            }, "undefined" != typeof window && +window.__rsAdSafetyMs > 0 ? +window.__rsAdSafetyMs : 9e4)
          } catch (e) {
            N = 0
          }
        }()
    }(), this._dropInput();
    try {
      this.hooks.adStart()
    } catch (e) {}
  }
  _adSafety() {
    const e = this._adSafetyFn;
    if (this._adSafetyFn = null, "function" == typeof e) try {
      return void e()
    } catch (t) {}
    this._endAd()
  }
  _adEnd() {
    if (!this.adActive) return;
    this.adActive = !1, this._clearStuckExt();
    const e = this.extPaused;
    q(e ? {
      keepMute: !0
    } : null), se().pause(!1), this.lastAd = Date.now();
    try {
      e || this.hooks.adEnd()
    } catch (t) {}
    this._pauseBeforeAd = null, this._resumeAfterAd()
  }
  _ytReleaseAdPause(e, t) {}
  measure(e, t, s) {}
  _armAdFlag() {
    "undefined" != typeof window && (window.__rsAdShowing = !0, clearTimeout(this._adFlagT))
  }
  _dropAdFlag() {
    "undefined" != typeof window && (clearTimeout(this._adFlagT), this._adFlagT = setTimeout(() => {
      window.__rsAdShowing = !1
    }, 800))
  }
  androidLesson() {
    if ((!g.tut || !g.tut.done) && (g.level || 1) <= 1) return !0;
    try {
      const e = window.app && window.app.game;
      if (!e) return !1;
      if (e.tut && !e.tut.over) return !0;
      if (e._tutWant && (!e.tut || !e.tut.over)) return !0
    } catch (e) {}
    return !1
  }
  async _androidInterstitial(e) {
    const t = this._rsAds;
    if (!t || this.adActive) return !1;
    if (this.androidLesson()) return !1;
    const s = Date.now();
    if (J && s - J < 18e4) return !1;
    if (V && s - V < 36e4) return !1;
    let n = null;
    try {
      n = await t.peek({
        kind: "interstitial"
      })
    } catch (o) {
      return !1
    }
    if (!n || !n.loaded) return !1;
    const a = String(e || "");
    this._armAdFlag(), se().track("ad_requested", {
      type: "interstitial",
      placement: a
    }), this._adStart();
    let r = null;
    try {
      r = await t.showInterstitial()
    } catch (o) {
      r = null
    } finally {
      this._endAd(), this._dropAdFlag()
    }
    const i = !(!r || !r.shown);
    return i && (V = Date.now()), i ? se().track("ad_shown", {
      type: "interstitial",
      placement: a,
      rewarded_granted: !1
    }) : se().track("ad_failed", {
      type: "interstitial",
      placement: a,
      reason: "no_fill"
    }), i
  }
  async _androidRewarded(e) {
    const t = this._rsAds;
    if (!t || !this.hasRewarded || this.adActive) return "error";
    const s = String(e || "");
    let n = null;
    try {
      n = await t.peek({
        kind: "rewarded"
      })
    } catch (u) {
      n = null
    }
    if (!n || !n.loaded) return this.lastRewarded = "nofill", se().track("ad_failed", {
      type: "rewarded",
      placement: s,
      reason: "no_fill"
    }), "error";
    this.lastAd = Date.now(), this._armAdFlag(), se().track("ad_requested", {
      type: "rewarded",
      placement: s
    });
    let a = !1,
      r = null;
    try {
      r = await t.addListener("ad", e => {
        e && "rewarded" === e.format && "rewarded" === e.event && (a = !0)
      })
    } catch (u) {}
    this._adStart();
    let i = null;
    try {
      i = await t.showRewarded()
    } catch (u) {
      i = null
    } finally {
      this._endAd(), this._dropAdFlag();
      try {
        r && r.remove && r.remove()
      } catch (u) {}
    }
    const o = !!(i && i.rewarded || a),
      d = !(!i || !i.shown) || o;
    d && (J = Date.now());
    const c = o ? "ok" : d ? "skip" : "error";
    return this.lastRewarded = "error" === c ? "nofill" : c, o ? (se().track("ad_shown", {
      type: "rewarded",
      placement: s,
      rewarded_granted: !0
    }), se().track("rewarded_shown", {
      placement: s
    }), se().track("rewarded_reward", {
      placement: s
    })) : d ? (se().track("ad_shown", {
      type: "rewarded",
      placement: s,
      rewarded_granted: !1
    }), se().track("rewarded_shown", {
      placement: s
    })) : se().track("ad_failed", {
      type: "rewarded",
      placement: s,
      reason: "no_fill"
    }), c
  }
  _pgInterstitial(e) {
    const t = this.sdk && this.sdk.advertisement;
    if (!t || "function" != typeof t.showInterstitial || this.adActive) return Promise.resolve(!1);
    const s = this.sdk && this.sdk.EVENT_NAME && this.sdk.EVENT_NAME.INTERSTITIAL_STATE_CHANGED || "interstitial_state_changed";
    return new Promise(n => {
      let a = !1,
        r = null,
        i = !1,
        o = 0;
      const d = e => {
        if (!a) {
          a = !0, clearTimeout(o);
          try {
            "function" == typeof r && r()
          } catch (i) {}
          try {
            "function" == typeof t.off && t.off(s, u)
          } catch (i) {}
          try {
            this._endAd()
          } catch (i) {}
          n(!!e)
        }
      };
      this._adSafetyFn = () => d(i);
      const c = e => (e && "object" == typeof e && (e = e.state || e.interstitialState || e.status || ""), String(null == e ? "" : e).toLowerCase()),
        u = (...e) => {
          let t = "";
          for (let n = 0; n < e.length; n++) {
            const s = c(e[n]);
            if ("loading" === s || "opened" === s || "closed" === s || "failed" === s) {
              t = s;
              break
            }
          }
          if (t)
            if ("loading" !== t && "opened" !== t) d("closed" === t);
            else {
              i = !0;
              try {
                this._adStart()
              } catch (s) {}
            }
        };
      try {
        if ("function" == typeof t.on) {
          const e = t.on(s, u);
          "function" == typeof e && (r = e)
        }
      } catch (h) {}
      this._adStart(), o = setTimeout(() => d(i), this._pgAdMs > 0 ? this._pgAdMs : 6e4);
      try {
        t.showInterstitial(e)
      } catch (h) {
        d(!1)
      }
    })
  }
  cgInTutorial() {
    try {
      const e = "undefined" != typeof window ? window.app : null,
        t = e && e.game;
      if (t && t._tutJust) return !0;
      if (t && t.tut && !t.tut.over) return !0;
      if (t && t._tutWant && (!t.tut || !t.tut.over)) return !0;
      if (t && t._tutForce) return !0;
      if ((!g.tut || !g.tut.done) && (0 | g.level) <= 1) {
        if (!t || e.menu || "menu" === t.mode) return !0;
        if ("adventure" === t.mode && (0 | t.levelN) <= 1) return !0
      }
    } catch (e) {}
    return !1
  }
  cgLiveFight() {
    try {
      const e = "undefined" != typeof window ? window.app : null,
        t = e && e.game;
      return !(!t || !t.running || e.menu || "menu" === t.mode || t.ended || t.paused || "adventure" !== t.mode && "online" !== t.mode || e.ui && e.ui.modalKind)
    } catch (e) {
      return !1
    }
  }
  cgMidgame(e) {
    return Promise.resolve(!1)
  }
  commercialBreak(e) {
    if ("menu" === String(e || "")) return Promise.resolve(!1);
    const t = String(e || "");
    return !this.sdk || this.adActive || Date.now() - this.lastAd < 61e3 ? Promise.resolve(!1) : (this.lastAd = Date.now(), se().track("ad_requested", {
      type: "interstitial",
      placement: t
    }), this.gameplayStop(), this._prepareBreak(), new Promise(e => {
      let s = !1,
        n = !1,
        a = 0;
      const r = () => {
          s || (s = !0, clearTimeout(a), this._adSafetyFn = null, n || (se().track("ad_failed", {
            type: "interstitial",
            placement: t,
            reason: "no_fill"
          }), this.measure("ad", "interstitial", "skipped")), this._endAd(), e(n))
        },
        i = () => {
          s || n || (n = !0, this._adSafetyFn = () => {
            s || r()
          }, this._adStart(), se().track("ad_shown", {
            type: "interstitial",
            placement: t,
            rewarded_granted: !1
          }), this.measure("ad", "interstitial", "shown"))
        },
        o = "undefined" != typeof window && +window.__rsAdHangMs > 0 ? +window.__rsAdHangMs : 9e4;
      a = setTimeout(() => {
        s || n || r()
      }, o);
      try {
        this.sdk.adv.showFullscreenAdv({
          callbacks: {
            onOpen: i,
            onClose: () => r(),
            onError: () => r(),
            onOffline: () => r()
          }
        })
      } catch (d) {
        r()
      }
    }))
  }
  rewardedBreak(e) {
    if (!this.sdk || this.adActive) return Promise.resolve("error");
    const t = String(e || "");
    return this.lastAd = Date.now(), se().track("ad_requested", {
      type: "rewarded",
      placement: t
    }), this.gameplayStop(), this._prepareBreak(), new Promise(e => {
      let s = !1,
        n = !1,
        a = !1,
        r = 0;
      const i = n => {
          if (s) return;
          s = !0, clearTimeout(r), this._adSafetyFn = null;
          const i = "ok" === n ? "ok" : "skip" === n ? "skip" : "error";
          this.lastRewarded = "error" !== i || a ? i : "nofill", "ok" === i ? (se().track("rewarded_reward", {
            placement: t
          }), this.measure("rewarded", X(t), "watched")) : "skip" === i ? this.measure("rewarded", X(t), "declined") : a || se().track("ad_failed", {
            type: "rewarded",
            placement: t,
            reason: "no_fill"
          }), this._endAd(), e(i)
        },
        o = () => {
          s || a || (a = !0, this._adSafetyFn = () => {
            s || i(n ? "ok" : "skip")
          }, this._adStart(), se().track("ad_shown", {
            type: "rewarded",
            placement: t,
            rewarded_granted: !1
          }), se().track("rewarded_shown", {
            placement: t
          }))
        },
        d = "undefined" != typeof window && +window.__rsRwHangMs > 0 ? +window.__rsRwHangMs : 9e4;
      r = setTimeout(() => i(n ? "ok" : a ? "skip" : "error"), d);
      try {
        this.sdk.adv.showRewardedVideo({
          callbacks: {
            onOpen: o,
            onRewarded: () => {
              n = !0
            },
            onClose: () => i(n ? "ok" : "skip"),
            onError: () => i(n ? "ok" : "error"),
            onOffline: () => i(n ? "ok" : "error")
          }
        })
      } catch (c) {
        i("error")
      }
    })
  }
  _ytReward(e) {
    const t = this.sdk && this.sdk.ads;
    if (!this.hasRewarded || !t || "function" != typeof t.requestRewardedAd || this.adActive) return Promise.resolve("error");
    const s = String(e || ""),
      n = s.replace(/[^a-z0-9]+/gi, "-").replace(/^-|-$/g, "").slice(0, 48),
      a = Y[s] || "rs-" + (n || "reward"),
      r = "undefined" != typeof window ? 0 | window.__rsPauseN : 0,
      i = !!(this.extPaused || "undefined" != typeof window && window.__rsExtPause);
    return new Promise(e => {
      let s = !1;
      const n = t => {
          if (!s) {
            s = !0, this._adSafetyFn = null;
            try {
              ("undefined" != typeof window && window.__rsNativeClear || clearTimeout)(u)
            } catch (n) {}
            this._endAd(), this.lastRewarded = t, e(t)
          }
        },
        o = e => {
          n(e), this.adHeldUI && this._adHold(!1), this._ytReleaseAdPause(i, r)
        };
      this._adSafetyFn = () => o("skip"), this._adStart();
      const d = () => "undefined" != typeof window && ((0 | window.__rsPauseN) > r || !!window.__rsExtPause),
        c = () => {
          d() ? o("skip") : (this._ytRwOff(), o("error"))
        },
        u = ("undefined" != typeof window && window.__rsNativeTimeout || setTimeout)(() => o(d() ? "skip" : "error"), 9e4);
      try {
        Promise.resolve(t.requestRewardedAd(a)).then(e => o(D(e)), c)
      } catch (h) {
        c()
      }
    })
  }
  _ytRwOff() {
    this.hasRewarded = !1, clearTimeout(this._ytRwT), this._ytRwT = setTimeout(() => {
      const e = this.sdk && this.sdk.ads;
      this.hasRewarded = !(!e || "function" != typeof e.requestRewardedAd)
    }, 12e4)
  }
  async loadCloud() {
    try {
      if (this.player && this.player.getData) {
        const e = await $(this.player.getData(["save"]), 4e3);
        return e && e.save ? e.save : null
      }
    } catch (e) {}
    return null
  }
  saveCloud(e, t = !1) {
    try {
      if (this.player && this.player.setData) {
        const s = this.player.setData({
          save: e
        }, !!t);
        if (t) return s && "function" == typeof s.then ? s : Promise.resolve();
        s && "function" == typeof s.catch && s.catch(() => {})
      }
    } catch (s) {}
    return Promise.resolve()
  }
  wsUrl() {
    return ""
  }
  shareableURL(e) {
    return Promise.reject(new Error("n/a"))
  }
  urlParam(e) {
    return new URLSearchParams(location.search).get(e)
  }
};
"undefined" != typeof window && (window.__platform = Z);
var Q = null,
  ee = new Proxy({}, {
    get: () => () => {}
  });

function te(e) {
  Q = e
}

function se() {
  return Q || ee
}
export {
  S as _, U as a, c as b, C as c, L as d, E as f, g, x as h, j as i, O as l, b as m, Z as n, G as o, m as p, te as r, H as s, z as t, F as u, M as v, u as x, h as y
};