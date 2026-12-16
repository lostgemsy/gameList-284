import {
  ro as t
} from "./three.core-D9dzpl3p.js";
import {
  c as s,
  i as e,
  l as i,
  n,
  o as h
} from "./bootn-fnIuvHz5.js";
import {
  i as a,
  t as o
} from "./platform-Bx2gTaTE.js";
import {
  t as r
} from "./assetv-Bh2W2qzb.js";
s(1375370756);
var l = "./audio/",
  c = "poki" === o,
  u = c || !1,
  d = !u && (() => {
    try {
      return !!document.createElement("audio").canPlayType("audio/ogg; codecs=opus")
    } catch (t) {
      return !1
    }
  })(),
  m = u ? [".m4a"] : d ? [".ogg", ".m4a"] : [".m4a", ".ogg"],
  _ = {
    file: "classic/loop",
    pad: .15,
    len: 10.667755
  },
  f = ["mus_l16", "mus_classic", "mus_l8"],
  p = {
    mus_l8: {
      file: "classic/mus_l8",
      pad: .15,
      len: 65.459093
    },
    mus_l16: {
      file: "classic/mus_l16",
      pad: .15,
      len: 59.994399
    },
    mus_classic: {
      file: "classic/music",
      pad: .15,
      len: 88.608186,
      nofb: 1
    }
  },
  g = {
    slice: function(t) {
      const s = t.sampleRate,
        e = Math.floor(.32 * s),
        i = t.createBuffer(1, e, s),
        n = i.getChannelData(0);
      let h = 0;
      for (let a = 0; a < e; a++) {
        const t = a / s,
          e = Math.exp(18 * -t) * Math.min(1, 400 * t);
        h += (2 * Math.random() - 1 - h) * (.35 + .5 * Math.exp(30 * -t)), n[a] = .9 * (h * e * .8 + Math.sin(2 * Math.PI * (90 - 120 * t) * t) * Math.exp(22 * -t) * .7)
      }
      return i
    },
    whoosh: function(t) {
      const s = t.sampleRate,
        e = Math.floor(.26 * s),
        i = t.createBuffer(1, e, s),
        n = i.getChannelData(0);
      let h = 0,
        a = 0;
      for (let r = 0; r < e; r++) {
        const t = r / e,
          i = Math.sin(Math.PI * Math.pow(t, .7)) ** 2,
          o = 500 + 2500 * Math.sin(Math.PI * t),
          l = 1 - Math.exp(-2 * Math.PI * o * 1.6 / s),
          c = 1 - Math.exp(-2 * Math.PI * o * .6 / s),
          u = 2 * Math.random() - 1;
        h += (u - h) * l, a += (u - a) * c, n[r] = (h - a) * i
      }
      let o = 0;
      for (let r = 0; r < e; r++) o = Math.max(o, Math.abs(n[r]));
      for (let r = 0; r < e; r++) n[r] /= 1.3 * (o || 1);
      return i
    },
    boing: function(t) {
      const s = t.sampleRate,
        e = Math.floor(.45 * s),
        i = t.createBuffer(1, e, s),
        n = i.getChannelData(0);
      let h = 0;
      for (let a = 0; a < e; a++) {
        const t = a / s,
          e = 140 + 420 * (1 - Math.exp(9 * -t)) + 30 * Math.sin(60 * t);
        h += 2 * Math.PI * e / s, n[a] = (Math.sin(h) + .3 * Math.sin(2 * h)) * Math.exp(6 * -t) * .6
      }
      return i
    },
    charge: function(t) {
      const s = t.sampleRate,
        e = Math.floor(1.7 * s),
        i = t.createBuffer(1, e, s),
        n = i.getChannelData(0);
      let h = 0;
      for (let a = 0; a < e; a++) {
        const t = a / s,
          e = 220 + 900 * Math.pow(t / 1.7, 1.6);
        h += 2 * Math.PI * e / s, n[a] = (.5 * Math.sin(h) + .2 * Math.sin(1.5 * h)) * Math.min(1, 6 * t) * (.25 + .75 * t / 1.7) * .5 * (.8 + .2 * Math.sin(50 * t))
      }
      return i
    },
    zap: function(t) {
      const s = t.sampleRate,
        e = Math.floor(.3 * s),
        i = t.createBuffer(1, e, s),
        n = i.getChannelData(0);
      let h = 0;
      for (let a = 0; a < e; a++) {
        const t = a / s,
          e = 1400 * Math.exp(9 * -t) + 120;
        h += 2 * Math.PI * e / s, n[a] = (.35 * Math.sign(Math.sin(h)) + .25 * (2 * Math.random() - 1)) * Math.exp(11 * -t)
      }
      return i
    },
    splash: function(t) {
      const s = t.sampleRate,
        e = Math.floor(.7 * s),
        i = t.createBuffer(1, e, s),
        n = i.getChannelData(0);
      let h = 0;
      for (let a = 0; a < e; a++) {
        const t = a / s;
        h += (2 * Math.random() - 1 - h) * (.08 + .4 * Math.exp(8 * -t)), n[a] = (2.2 * h * Math.exp(5 * -t) + Math.sin(2 * Math.PI * (300 + 600 * t) * t) * Math.exp(14 * -t) * .25) * Math.min(1, 200 * t)
      }
      return i
    },
    stomp: function(t) {
      const s = t.sampleRate,
        e = Math.floor(.5 * s),
        i = t.createBuffer(1, e, s),
        n = i.getChannelData(0);
      let h = 0;
      for (let a = 0; a < e; a++) {
        const t = a / s;
        h += .05 * (2 * Math.random() - 1 - h), n[a] = (.9 * Math.sin(2 * Math.PI * (55 - 30 * t) * t) + 1.5 * h) * Math.exp(7 * -t)
      }
      return i
    },
    punch: function(t) {
      const s = t.sampleRate,
        e = Math.floor(.18 * s),
        i = t.createBuffer(1, e, s),
        n = i.getChannelData(0);
      let h = 0;
      for (let a = 0; a < e; a++) {
        const t = a / s;
        h += .3 * (2 * Math.random() - 1 - h), n[a] = (.8 * Math.sin(2 * Math.PI * (130 - 200 * t) * t) + .6 * h * Math.exp(60 * -t)) * Math.exp(20 * -t)
      }
      return i
    },
    gun: function(t) {
      const s = t.sampleRate,
        e = Math.floor(.45 * s),
        i = t.createBuffer(1, e, s),
        n = i.getChannelData(0);
      let h = 0;
      for (let a = 0; a < e; a++) {
        const t = a / s,
          e = 2 * Math.random() - 1;
        h += (e - h) * (.5 * Math.exp(18 * -t) + .04), n[a] = .8 * (e * Math.exp(90 * -t) * .9 + 1.6 * h * Math.exp(9 * -t) + .5 * Math.sin(2 * Math.PI * 70 * t) * Math.exp(14 * -t))
      }
      return i
    },
    reload: function(t) {
      const s = t.sampleRate,
        e = Math.floor(.3 * s),
        i = t.createBuffer(1, e, s),
        n = i.getChannelData(0);
      for (let h = 0; h < e; h++) {
        const t = h / s,
          e = Math.exp(-((t - .02) ** 2) / 2e-5),
          i = Math.exp(-((t - .2) ** 2) / 3e-5);
        n[h] = (2 * Math.random() - 1) * (e + i) * .8 + Math.sin(2 * Math.PI * 2400 * t) * (e + i) * .3
      }
      return i
    },
    twang: function(t) {
      const s = t.sampleRate,
        e = Math.floor(.35 * s),
        i = t.createBuffer(1, e, s),
        n = i.getChannelData(0);
      let h = 0;
      for (let a = 0; a < e; a++) {
        const t = a / s,
          e = 180 + 60 * Math.exp(30 * -t);
        h += 2 * Math.PI * e / s, n[a] = (.6 * Math.sin(h) + .3 * Math.sin(2.01 * h) + .3 * (2 * Math.random() - 1) * Math.exp(80 * -t)) * Math.exp(11 * -t)
      }
      return i
    },
    chime: function(t) {
      const s = t.sampleRate,
        e = Math.floor(.5 * s),
        i = t.createBuffer(1, e, s),
        n = i.getChannelData(0);
      for (let h = 0; h < e; h++) {
        const t = h / s,
          e = t < .07 ? 1 : 0,
          i = e ? 1318.5 : 1975.5,
          a = e ? t : t - .07,
          o = Math.exp(-a * (e ? 30 : 9)) * Math.min(1, 900 * a);
        n[h] = (.55 * Math.sin(2 * Math.PI * i * t) + .18 * Math.sin(2 * Math.PI * i * 2 * t) + .08 * Math.sin(2 * Math.PI * i * 3.01 * t)) * o * .8
      }
      return i
    },
    saw: function(t) {
      const s = t.sampleRate,
        e = Math.floor(1 * s),
        i = t.createBuffer(1, e, s),
        n = i.getChannelData(0);
      let h = 0;
      for (let a = 0; a < e; a++) {
        const t = a / s,
          e = 410 * t % 1 * 2 - 1;
        h += .25 * (2 * Math.random() - 1 - h), n[a] = (.35 * e + .12 * Math.sin(2 * Math.PI * 1230 * t) + .35 * h) * (.8 + .2 * Math.sin(2 * Math.PI * 25 * t)) * .7
      }
      return i
    },
    clank: function(t) {
      const s = t.sampleRate,
        e = Math.floor(.4 * s),
        i = t.createBuffer(1, e, s),
        n = i.getChannelData(0);
      for (let h = 0; h < e; h++) {
        const t = h / s;
        n[h] = (.4 * Math.sin(2 * Math.PI * 523 * t) + .3 * Math.sin(2 * Math.PI * 1377 * t) + .2 * Math.sin(2 * Math.PI * 2211 * t) + (2 * Math.random() - 1) * Math.exp(120 * -t) * .6) * Math.exp(10 * -t)
      }
      return i
    },
    roar: function(t) {
      const s = t.sampleRate,
        e = Math.floor(1.1 * s),
        i = t.createBuffer(1, e, s),
        n = i.getChannelData(0);
      let h = 0,
        a = 0;
      for (let o = 0; o < e; o++) {
        const t = o / s,
          e = 95 + 40 * Math.sin(3 * t) - 30 * t;
        a += 2 * Math.PI * e / s, h += .12 * (2 * Math.random() - 1 - h), n[o] = (.25 * Math.sign(Math.sin(a)) + .2 * Math.sin(2 * a) + 1.4 * h) * Math.min(1, 8 * t) * Math.exp(5 * -Math.max(0, t - .6)) * .8
      }
      return i
    },
    chainsaw: function(t) {
      const s = t.sampleRate,
        e = Math.floor(1.2 * s),
        i = t.createBuffer(1, e, s),
        n = i.getChannelData(0);
      let h = 0,
        a = 0;
      for (let o = 0; o < e; o++) {
        const t = o / s;
        a += 2 * Math.PI * 58 / s;
        const e = Math.pow(Math.max(0, Math.sin(a)), 6);
        h += .2 * (2 * Math.random() - 1 - h), n[o] = .8 * (.7 * e + .35 * (290 * t % 1 - .5) + .3 * h)
      }
      return i
    }
  },
  y = {
    hit: "hit_flesh",
    spark: "hit_metal",
    click: "ui_click",
    boom: "explosion",
    slash: "swing_light",
    win: "level_up",
    brilliant: "upgrade",
    music: "mus_menu",
    saw: "saw_loop",
    chainsaw: "chainsaw_idle"
  },
  b = ["sfx", "ui", "amb", "music"],
  w = {
    gunDry: ["ui_click", .62, .85],
    gunReloadEnd: ["crossbow_reload", 1.12, .75]
  },
  M = {
    master: 1,
    sfx: .8,
    ui: .7,
    amb: .5,
    music: .35
  },
  v = {
    beach: ["mus_pirate", "amb_pirate", "step_sand"],
    night: ["mus_forest", "amb_swamp", "step_grass"]
  },
  x = (() => {
    try {
      const t = /[?&]swing=([abc])(&|$)/i.exec(location.search);
      return t ? t[1].toUpperCase() : null
    } catch (t) {
      return null
    }
  })(),
  k = ["swing_light", "swing_heavy", "swing_fast"],
  T = (() => {
    try {
      const t = /[?&]jump=([ab])(&|$)/i.exec(location.search);
      return t ? t[1].toUpperCase() : null
    } catch (t) {
      return null
    }
  })(),
  I = {
    jump: [3, 2, .45, .94, 1.08, .12],
    land_soft: [3, 3, .6, .92, 1.06, .15],
    land_hard: [2, 2, .85, .9, 1.02, .25]
  },
  A = ["swing_light", "swing_heavy", "swing_fast", "hit_flesh", "hit_flesh_heavy", "sever", "jump", "land_soft", "land_hard", "player_hurt", "enemy_kill_reward", "coin", "grunt_hurt", "grunt_death"],
  C = () => performance.now() / 1e3,
  P = (t, s) => t + Math.random() * (s - t),
  S = (t, s, e) => t < s ? s : t > e ? e : t,
  R = new t,
  q = new t,
  B = new class {
    constructor() {
      this.ctx = null, this.man = null, this.E = {}, this.buf = new Map, this.files = new Map, this.bytes = new Map, this.got = new Set, this.pend = new Set, this.bad = new Set, this.netF = new Set, this.lateN = new Map, this.q = [], this.act = 0, this.syn = {}, this.inst = {}, this.last = {}, this.voices = 0, this.voiceN = 0, this.sched = [], this.own = new Map, this.sfx = .8, this.musicVol = .35, this.muted = !1, this.sys = new Set, this.game = null, this.mus = null, this._mv = new Set, this.amb = null, this.wantMus = null, this.wantAmb = null, this.theme = "forest", this.stepId = "step_grass", this.stats = {
        play: {},
        file: {},
        sprite: {},
        synth: {},
        miss: {},
        drop: {},
        loaded: 0,
        failed: 0,
        music: [],
        amb: [],
        menv: []
      }, this.onTel = null, this.telQ = [], this._telSeen = new Set, this._fq = new Map, this._sz = new Map
    }
    _tel(t, s, e) {
      const i = t + (e ? ":" + e : "");
      if (this._telSeen.has(i) || this._telSeen.size > 24) return;
      this._telSeen.add(i);
      const n = this.ctx || this._ctx0,
        h = Object.assign({
          st: t,
          ms: Math.round(performance.now()),
          mute: this.muted || !this.musicVol ? 1 : 0,
          mv: Math.round(100 * (this.musicVol || 0)),
          sfx: Math.round(100 * (this.sfx || 0)),
          sys: [...this.sys].join(",").slice(0, 24),
          cs: n && n.state || "none",
          ug: this._ugT ? Math.round(performance.now() - this._ugT) : -1
        }, s || {});
      if (this.onTel) try {
        this.onTel(h)
      } catch (a) {} else this.telQ.length < 12 && this.telQ.push(h)
    }
    setTel(t) {
      this.onTel = t;
      const s = this.telQ;
      this.telQ = [];
      for (const i of s) try {
        t(i)
      } catch (e) {}
    }
    _ctxCall(t, s) {
      try {
        const e = "resume" === s ? t.resume() : t.suspend();
        e && e.catch && e.catch(t => {
          this._tel("resume" === s ? "blocked" : "fail", {
            why: String(t && (t.name || t.message) || t).slice(0, 40),
            f: s
          }, s)
        })
      } catch (e) {
        this._tel("fail", {
          why: String(e && (e.name || e.message) || e).slice(0, 40),
          f: s
        }, s + "x")
      }
    }
    prep() {
      if (i() || n(), this._manP) return this._manP;
      this._hover();
      const t = () => fetch(r(l + "manifest.json")).then(t => t.ok ? t.json() : e(t) ? "net" : null).catch(() => "net"),
        s = (e, i) => "net" === e && i < 2 ? h(2e4).then(() => t()).then(t => s(t, i + 1)) : Promise.resolve("net" === e ? null : e),
        a = t => (this.man = t, this._vol(), t && (this._pf && this._prefetchBoot(), this.ctx && this._unlocked && this._boot()), t);
      return this._manP = t().then(t => "net" !== t ? a(t) : (s(t, 0).then(t => {
        t && !this.man && a(t)
      }), a(null))), this._manP
    }
    init() {
      if (this.ctx) return;
      const t = window.AudioContext || window.webkitAudioContext;
      if (!t) return;
      try {
        navigator.audioSession && "ambient" !== navigator.audioSession.type && (navigator.audioSession.type = "ambient")
      } catch (e) {}
      if (this.ctx = this._ctx0 || this._newCtx(t), this._ctx0 = null, !this.ctx) return;
      const s = this.ctx;
      this._syncHold(), !this._unlocked || this.sys.size || a() ? this._ctxCall(s, "suspend") : "suspended" === s.state && this._ctxCall(s, "resume"), this.master = s.createGain(), this.master.connect(s.destination), this.bus = {};
      for (const i of b) {
        const t = s.createGain();
        t.connect(this.master), this.bus[i] = t
      }
      this.duckG = s.createGain(), this.duckG.connect(this.bus.music), this.ambD = s.createGain(), this.ambD.connect(this.bus.amb), this.worldG = s.createGain(), this.worldG.connect(this.bus.sfx), this._vol(), this._apply(), this.sys.size && this._holdMedia(!0), this._fetch(_.file).then(t => {
        t ? (this.buf.set("__loop", [t]), this.wantMus && !this.mus && this.music(this.wantMus)) : this._tel("fail", {
          f: "loop",
          why: this._why || ""
        }, "loop")
      }).catch(() => {}), this.man ? this._unlocked && this._boot() : this.prep()
    }
    armAuto() {
      if (this._syncHold(), this.sys.size || a()) return this._apply(), this._holdMedia(!0), void(this.ctx && this._ctxCall(this.ctx, "suspend"));
      this._unlocked = !0, this.ctx ? "suspended" === this.ctx.state && this._ctxCall(this.ctx, "resume") : this.init()
    }
    unlock() {
      this._ugT || (this._ugT = performance.now(), setTimeout(() => this._chkRun(), 2500)), this._unlocked = !0, this._syncHold(), this.ctx ? "suspended" !== this.ctx.state || this.sys.size || a() || this._ctxCall(this.ctx, "resume") : this.init(), this.man && this._boot()
    }
    _chkRun() {
      const t = this.ctx;
      t ? "running" === t.state || this.sys.size || this._tel("blocked", {
        why: "state"
      }, "state") : this._tel("fail", {
        f: "ctx",
        why: window.AudioContext || window.webkitAudioContext ? "create" : "no_api"
      }, "ctx")
    }
    _newCtx(t) {
      try {
        return new t({
          latencyHint: "interactive"
        })
      } catch (s) {
        try {
          return new t
        } catch (e) {
          return null
        }
      }
    }
    preCtx() {
      const t = window.AudioContext || window.webkitAudioContext;
      if (this.ctx || this._ctx0 || !t) return;
      try {
        navigator.audioSession && "ambient" !== navigator.audioSession.type && (navigator.audioSession.type = "ambient")
      } catch (e) {}
      const s = this._ctx0 = this._newCtx(t);
      s && this._ctxCall(s, "suspend")
    }
    _boot() {
      if (!this._booted && this.ctx && this.man) {
        this._booted = !0, c && this.man.poki && (this.man.poki.sprite || this.man.poki.music) && this._loadPoki();
        for (const t of this.man.boot || []) this.need(t, 1);
        c || (this.need("sting_level_start", 2), this.need("sting_boss_intro", 2)), this.game && this.game.cfg ? this.level(this.game) : this.wantMus && this.music(this.wantMus)
      }
    }
    _files(t) {
      const s = this.ent(t);
      if (!s || !s.n) return [];
      const e = s.src || s.files ? "" : "music" === s.bus ? "music/" : "sfx/";
      return (s.files || (s.src ? [s.src] : 1 === s.n ? [t] : Array.from({
        length: s.n
      }, (s, e) => t + "_" + (e + 1)))).map(t => e + t)
    }
    prefetch(t) {
      this._pf = !0, this._holdRare = !(!t || !t.holdRare), this.man && this._prefetchBoot()
    }
    _prefetchBoot() {
      const t = this.man;
      if (!t) return;
      const s = () => {
        if (!this._booted) {
          for (const e of t.boot || [])
            for (const t of this._files(e)) this._ctx0 ? this._fetch(t) : this._pre(t);
          this._pre(_.file);
          const s = t.music && t.music.menu;
          if (s)
            for (const t of this._files(s)) this._pre(t)
        }
        c && !this._holdRare && this._prefetchRare()
      };
      try {
        window.requestIdleCallback ? requestIdleCallback(s, {
          timeout: 3e3
        }) : setTimeout(s, 1500)
      } catch (e) {
        setTimeout(s, 1500)
      }
    }
    releaseRare() {
      this._holdRare = !1, this._pf && this._prefetchRare()
    }
    _prefetchRare() {
      const t = this.man;
      if (!t || this._rare || this._holdRare) return;
      this._rare = 1;
      const s = [];
      for (const h of Object.keys(t.s)) {
        const e = t.s[h];
        e && e[0] && (3 === e[1] || e[10] > 1) && s.push(h)
      }
      const e = t.music || {};
      for (const h of Object.values(e)) "string" == typeof h && s.indexOf(h) < 0 && s.push(h);
      let i = 0;
      const n = () => {
        if (i >= s.length) return;
        const t = s[i++];
        for (const s of this._files(t)) this._pre(s);
        setTimeout(n, 120)
      };
      setTimeout(n, 500)
    }
    _pre(t) {
      const s = t + m[0];
      this.got.has(s) || this.files.has(t) || this._bytes(s)
    }
    _bytes(t) {
      let s = this.bytes.get(t);
      if (!s) {
        this.got.add(t), this._fq.set(t, performance.now());
        const i = () => (this._why = "net", this.netF.add(t), this.got.delete(t), null);
        s = fetch(r(l + t)).then(t => t.ok ? t.arrayBuffer() : e(t) ? i() : (this._why = "http" + t.status, null)).catch(i), this.bytes.set(t, s)
      }
      return s
    }
    ent(t) {
      if (!this.man || !t) return null;
      let s = this.E[t];
      if (void 0 !== s) return s;
      if ("__loop" === t) return this.E[t] = {
        id: t,
        n: 0,
        bus: "music",
        vol: 1,
        lo: 1,
        hi: 1,
        loop: 1,
        max: 1,
        cd: 0,
        synth: 0,
        poki: 0,
        pr: 0
      };
      if ("__pmus" === t) return this.E[t] = {
        id: t,
        n: 0,
        bus: "music",
        vol: .6,
        lo: 1,
        hi: 1,
        loop: 1,
        max: 2,
        cd: 0,
        synth: 0,
        poki: 0,
        pr: 0
      };
      const e = T && I[t];
      if (e) {
        const s = e["A" === T ? 0 : 1];
        return this.E[t] = {
          id: t,
          n: s,
          bus: "sfx",
          vol: e[2],
          lo: e[3],
          hi: e[4],
          loop: 0,
          max: 3,
          cd: e[5],
          synth: "land_hard" === t ? "punch" : 0,
          poki: 0,
          pr: 0,
          src: 0,
          files: Array.from({
            length: s
          }, (s, e) => "cand/" + t + "_" + T + "_" + (e + 1))
        }
      }
      const i = p[t];
      if (i) return this.E[t] = {
        id: t,
        n: 1,
        bus: "music",
        vol: 1,
        lo: 1,
        hi: 1,
        loop: 1,
        max: 1,
        cd: 0,
        synth: 0,
        poki: 0,
        pr: 0,
        src: i.file,
        fb: i.nofb ? 0 : 1
      };
      const n = this.man.s[t];
      return n ? (s = {
        id: t,
        n: n[0],
        bus: b[n[1]] || "sfx",
        vol: n[2],
        lo: n[3],
        hi: n[4],
        loop: n[5],
        max: n[6] || 4,
        cd: n[7] || 0,
        synth: n[8],
        poki: n[9],
        pr: n[10],
        src: n[11]
      }, x && k.includes(t) && (s.n = 3, s.src = 0, s.files = [1, 2, 3].map(t => "cand/swing_" + x + "_" + t)), this.E[t] = s) : this.E[t] = null
    }
    has(t) {
      return !!this.ent(y[t] || t)
    }
    need(t, s = 2) {
      const e = this.ent(t);
      this.ctx && e && e.n && !this.buf.has(t) && !this.pend.has(t) && !this.bad.has(t) && (this.pend.add(t), this.q.push({
        id: t,
        pri: s
      }), this._pump())
    }
    _pump() {
      for (; this.act < 4 && this.q.length;) {
        let t = 0;
        for (let e = 1; e < this.q.length; e++) this.q[e].pri < this.q[t].pri && (t = e);
        const s = this.q.splice(t, 1)[0];
        this.act++, this._loadId(s.id).catch(() => {}).finally(() => {
          this.act--, this._pump()
        })
      }
    }
    _fetch(t) {
      let s = this.files.get(t);
      return s || (s = this._decodeFile(t), this.files.set(t, s)), s
    }
    async _decodeFile(t) {
      for (const e of m) try {
        const s = await this._bytes(t + e);
        if (this.bytes.delete(t + e), !s) continue;
        const i = Math.round(s.byteLength / 1024),
          n = this._fq.get(t + e) || performance.now(),
          h = performance.now(),
          a = await new Promise((t, e) => {
            const i = (this.ctx || this._ctx0).decodeAudioData(s, t, e);
            i && i.then && i.then(t, e)
          });
        return a && this._sz.set(t, {
          kb: i,
          fmt: e.slice(1),
          dl: Math.round(h - n),
          dec: Math.round(performance.now() - h)
        }), a
      } catch (s) {
        this._why = "decode:" + String(s && s.name || "").slice(0, 24)
      }
      return null
    }
    async _loadId(t) {
      const s = this.ent(t),
        e = this._files(t),
        i = (await Promise.all(e.map(t => this._fetch(t)))).filter(Boolean);
      this.pend.delete(t);
      const n = s && "music" === s.bus && s.loop;
      if (i.length || !this._late(t, e)) {
        if (!i.length) return this.bad.add(t), this.stats.failed++, n && this._tel("fail", {
          f: String(e[0] || t).slice(0, 40),
          why: this._why || ""
        }, t), void this._musFb(t);
        if (this.buf.set(t, i), this.stats.loaded++, n) {
          const s = this._sz.get(e[0]) || {};
          this._tel("main", {
            id: String(t).slice(0, 24),
            kb: 0 | s.kb,
            fmt: s.fmt || "",
            dl: 0 | s.dl,
            dec: 0 | s.dec,
            loop: this.mus && "__loop" === this.mus.id ? 1 : 0
          })
        }
        t === this.wantMus && this.music(t), t === this.wantAmb && this.ambience(t)
      } else this._musFb(t)
    }
    _late(t, s) {
      const e = s.filter(t => m.some(s => this.netF.has(t + s)));
      if (!e.length) return !1;
      const i = 1 + (0 | this.lateN.get(t));
      if (i > 3) return !1;
      this.lateN.set(t, i);
      for (const n of e) {
        this.files.delete(n);
        for (const t of m) this.netF.delete(n + t), this.bytes.delete(n + t)
      }
      return h([15e3, 4e4, 9e4][i - 1]).then(() => {
        this.buf.has(t) || this.need(t, 3)
      }), !0
    }
    async _loadPoki() {
      const t = this.man.poki;
      if (!t) return;
      const [s, e] = await Promise.all([t.sprite && this._fetch(t.sprite), t.music && this._fetch(t.music)]);
      if (!s && t.sprite && !this.sprite && m.some(s => this.netF.has(t.sprite + s)) && (this._pokiN = 1 + (0 | this._pokiN)) <= 3) {
        this.files.delete(t.sprite);
        for (const s of m) this.netF.delete(t.sprite + s), this.bytes.delete(t.sprite + s);
        h([15e3, 4e4, 9e4][this._pokiN - 1]).then(() => {
          this.sprite || this._loadPoki()
        })
      }
      s && (this.sprite = s, this.stats.loaded++), e && (this.buf.set("__pmus", [e]), this.stats.loaded++, this.wantMus && this.music(this.wantMus))
    }
    _syn(t) {
      return this.syn[t] || (this.syn[t] = g[t](this.ctx))
    }
    _evict() {
      for (const t of [...this.buf.keys()]) {
        const s = this.ent(t);
        if (s && s.loop && ("music" === s.bus || "amb" === s.bus) && "__pmus" !== t && "__loop" !== t && t !== this.wantMus && t !== this.wantAmb && t !== (this.mus && this.mus.id) && t !== (this.amb && this.amb.id) && t !== this._next) {
          this.buf.delete(t);
          for (const s of this._files(t)) this.files.delete(s)
        }
      }
    }
    play(t, s, e) {
      try {
        return this._play(t, s, e)
      } catch (i) {
        return null
      }
    }
    _st(t, s) {
      const e = this.stats[t];
      e[s] = (e[s] || 0) + 1
    }
    _play(t, s, e) {
      if (null != s && "number" != typeof s || (s = {
          vol: null == s ? 1 : s,
          pitch: e || 1
        }), !this.ctx || !t || this.sys.size || this.muted || a()) return null;
      const i = this.ent(t = y[t] || t);
      if (!i && c) {
        const e = t.startsWith("step_") ? "step_grass" : t.startsWith("ui_") ? "ui_click" : null;
        if (e && e !== t) return this._play(e, s)
      }
      if (!i) return g[t] ? this._voice(this._syn(t), "sfx", s.vol ?? 1, (s.pitch || 1) * P(.95, 1.05), s, "syn:" + t, "synth") : (this._st("miss", t), null);
      const n = C();
      if (i.cd && n - (this.last[t] ?? -9) < i.cd || s.gap && n - (this.last[t] ?? -9) < s.gap || (this.inst[t] || 0) >= i.max || this.voices >= 48) return this._st("drop", t), null;
      let h = i.vol * (s.vol ?? 1);
      if (s.pos) {
        const e = s.range || 24,
          i = this._dist(s.pos);
        if (i >= e) return this._st("drop", t), null;
        h *= 1 - i / e
      }
      if (h < .005 && !s.loop) return null;
      let o = this.buf.get(t),
        r = 0,
        l = 0,
        u = "file";
      if (o) o = o[Math.random() * o.length | 0];
      else if (c && i.poki && this.sprite && this.man.poki.map[i.poki]) o = this.sprite, [r, l] = this.man.poki.map[i.poki], u = "sprite";
      else {
        if (this.need(t, 1), !i.synth || !g[i.synth]) return this._st("miss", t), null;
        o = this._syn(i.synth), u = "synth"
      }
      return this.last[t] = n, this._voice(o, i.bus, h, P(i.lo, i.hi) * (s.pitch || 1), s, t, u, r, l, !(!i.loop || !s.loop))
    }
    _voice(t, s, e, i, n, h, o, r = 0, l = 0, c = !1) {
      if (a() || !this.ctx) return null;
      const u = this.ctx,
        d = u.createBufferSource();
      d.buffer = t, d.playbackRate.value = i, c && (d.loop = !0, l && (d.loopStart = r, d.loopEnd = r + l));
      const m = u.createGain();
      m.gain.value = e, d.connect(m);
      let _ = m;
      if (n.pos && u.createStereoPanner) {
        const t = this._pan(n.pos);
        if (Math.abs(t) > .05) {
          const s = u.createStereoPanner();
          s.pan.value = t, m.connect(s), _ = s
        }
      }
      _.connect(n.duck ? this.duckG : "amb" === s && n.loop ? this.ambD : "music" !== s && "ui" !== s && (c || n.pos) ? this.worldG : this.bus[s] || this.bus.sfx), c ? d.start(n.at || 0, r) : l ? d.start(0, r, l) : d.start(), this.voices++, this.inst[h] = (this.inst[h] || 0) + 1, this._st("play", h), this._st(o, h);
      const f = {
        id: h,
        s: d,
        g: m,
        dur: (l || t.duration) / i,
        onEnd: null,
        stopped: !1,
        set(t, s) {
          try {
            m.gain.setTargetAtTime(Math.max(0, t), u.currentTime, .04), s && d.playbackRate.setTargetAtTime(s, u.currentTime, .04)
          } catch (e) {}
        },
        stop(t = 0) {
          if (!f.stopped) {
            f.stopped = !0;
            try {
              t ? (m.gain.setTargetAtTime(0, u.currentTime, t / 3), d.stop(u.currentTime + t)) : d.stop()
            } catch (s) {}
          }
        }
      };
      return d.onended = () => {
        this.voices--, this.inst[h]--;
        try {
          _.disconnect(), _ !== m && m.disconnect()
        } catch (t) {}
        f.onEnd && f.onEnd()
      }, f
    }
    _dist(t) {
      const s = this.game && this.game.camTarget;
      return s ? Math.hypot(t.x - s.x, t.y - s.y, t.z - s.z) : 0
    }
    _pan(t) {
      const s = this.game && this.game.camera;
      if (!s) return 0;
      const e = s.matrixWorld.elements,
        i = t.x - e[12],
        n = t.y - e[13],
        h = t.z - e[14],
        a = Math.hypot(i, n, h) || 1;
      return .7 * S((i * e[0] + n * e[1] + h * e[2]) / a, -1, 1)
    }
    loop(t, s = 0, e) {
      const i = this,
        n = {
          id: t = y[t] || t,
          v: s,
          r: 1,
          on: null,
          dead: !1,
          pos: e,
          set(t, s) {
            this.v = Math.max(0, t), s && (this.r = s), i._loopTick(this)
          },
          stop() {
            this.dead = !0, this.on && (this.on.stop(.08), this.on = null)
          }
        };
      return this._loopTick(n), n
    }
    _loopTick(t) {
      if (t.dead || !this.ctx || a()) return;
      const s = this.ent(t.id);
      if (!t.on) {
        if (t.v < .003 || this.sys.size || this.muted) return;
        if (!s && !g[t.id]) return;
        if (s && !(this.buf.has(t.id) || c && s.poki && this.sprite || s.synth && g[s.synth])) return void this.need(t.id, 1);
        if (t.on = s ? this._play(t.id, {
            vol: 0,
            loop: !0
          }) : this._voice(this._syn(t.id), "sfx", 0, 1, {}, "syn:" + t.id, "synth", 0, 0, !0), !t.on) return;
        s && !this.buf.has(t.id) && this.need(t.id, 1)
      }
      t.on.set(t.v * (s ? s.vol : 1) * 1.5, t.r)
    }
    _own(t, s, e, i) {
      let n = this.own.get(t);
      n || (n = this.loop(s, 0), this.own.set(t, n)), n.seen = this._tk;
      let h = e;
      if (i) {
        const t = this._dist(i);
        h *= Math.max(0, 1 - t / 24)
      }
      return n.set(h), n
    }
    quiet(t = this.game) {
      if (!t || !t.running || "menu" === t.mode || t.paused || t.ended) return !0;
      const s = t => {
        const s = document.getElementById(t);
        return s && !s.classList.contains("hidden") && !s.classList.contains("out")
      };
      return s("modal") || s("menu") || !!document.querySelector("#tut:not(.gone) .needs-cursor")
    }
    _gate(t) {
      const s = this.quiet(t);
      if (s === this._q || !this.worldG) return;
      this._q = s;
      const e = this.ctx.currentTime,
        i = this.man.duck;
      this.worldG.gain.cancelScheduledValues(e), this.worldG.gain.setTargetAtTime(s ? 0 : 1, e, s ? .03 : .12), this.ambD.gain.cancelScheduledValues(e), this.ambD.gain.setTargetAtTime(s ? i && null != i.amb_on_pause ? i.amb_on_pause : 0 : 1, e, s ? .05 : .25)
    }
    _ownSweep(t) {
      for (const [s, e] of this.own)(t || e.seen !== this._tk) && (e.stop(), this.own.delete(s))
    }
    _envAt(t, s) {
      const e = t.env;
      return !e || s < e.ts ? 0 : s >= e.t1 ? e.v1 : s <= e.t0 ? e.v0 : e.v0 + (e.v1 - e.v0) * (s - e.t0) / (e.t1 - e.t0)
    }
    _menv(t, s, e, i, n) {
      const h = this.stats.menv;
      h.length < 400 && h.push({
        id: t,
        v0: Math.round(1e3 * s) / 1e3,
        v1: Math.round(1e3 * e) / 1e3,
        t0: Math.round(1e3 * i) / 1e3,
        t1: Math.round(1e3 * n) / 1e3
      })
    }
    _mfade(t, s, e, i = 0) {
      const n = Math.max(this.ctx.currentTime, t.env ? t.env.ts : 0, i),
        h = this._envAt(t, n),
        a = t.g.gain;
      try {
        a.cancelScheduledValues(n), a.setValueAtTime(h, n), a.linearRampToValueAtTime(s, n + e)
      } catch (o) {}
      return t.env = {
        ts: t.env ? t.env.ts : n,
        t0: n,
        v0: h,
        t1: n + e,
        v1: s
      }, this._menv(t.id + "#" + t.mid, h, s, n, n + e), n + e
    }
    _mvol(t) {
      const s = this.ent(t);
      return s && s.vol || 1
    }
    _mstart(t, s, e, i) {
      const n = "__loop" === t,
        h = this._mvol(t),
        a = n ? _ : p[t],
        o = this._voice(s, "music", 0, 1, {
          duck: !0,
          at: e
        }, t, "file", a ? a.pad : 0, a ? a.len : 0, !0);
      try {
        o.g.gain.setValueAtTime(0, e), o.g.gain.linearRampToValueAtTime(h, e + i)
      } catch (r) {}
      return o.mid = this._mid = 1 + (0 | this._mid), o.env = {
        ts: e,
        t0: e,
        v0: 0,
        t1: e + i,
        v1: h
      }, this._menv(t + "#" + o.mid, 0, h, e, e + i), this._mv.add(o), o.onEnd = () => this._mv.delete(o), this.mus = {
        id: t,
        h: o
      }, this.stats.music.push(t), this._evict(), o
    }
    _mout(t) {
      let s = t;
      for (const n of [...this._mv]) {
        if (n.dying) {
          s = Math.max(s, n.env ? n.env.t1 : t);
          continue
        }
        if (n.dying = !0, n.env && t < n.env.ts) {
          try {
            n.s.stop()
          } catch (e) {}
          this._mv.delete(n), this._menv(n.id + "#" + n.mid, 0, 0, t, t);
          continue
        }
        const h = "__loop" === n.id,
          a = h && n.env ? Math.max(t, n.env.ts + 2.2) : t,
          o = this._envAt(n, a),
          r = Math.max(.25, (h ? 1.8 : 1) * Math.min(1, o / this._mvol(n.id))),
          l = this._mfade(n, 0, r, a);
        try {
          n.s.stop(l + .05)
        } catch (i) {}
        s = Math.max(s, l)
      }
      return s
    }
    music(t, s = 1.2) {
      if (this.wantMus = t, a() || !this.ctx || !this.man) return;
      const e = c && t && !(this.ent(t) || {}).src ? "__pmus" : t,
        i = this.mus;
      if ((i && i.id) === e) return;
      const n = this.ctx.currentTime,
        h = e && this.buf.get(e);
      if (e && !h) {
        if (this.need(e, -1), i) return;
        const t = this.buf.get("__loop");
        if (!t) return;
        const s = this._mout(n);
        return this._mstart("__loop", t[0], Math.max(s + .08, n + .4), 1.5), this._loopT = performance.now(), void this._tel("loop", {})
      }
      const o = !(!i || "__loop" !== i.id),
        r = this._mout(n);
      if (!e) return void(this.mus = null);
      const l = r > n ? r + .08 : n,
        u = o || !i ? Math.max(s, 2) : s;
      if (this._mstart(e, h[0], l, u), o) {
        const t = Math.round(performance.now() - (this._loopT || performance.now())),
          s = e;
        setTimeout(() => {
          this.mus && this.mus.id === s && this._tel("xfade", {
            id: String(s).slice(0, 24),
            fade: Math.round(1e3 * (l - n + u)),
            wait: t
          })
        }, 1e3 * (l - n + u))
      } else i || this._tel("xfade", {
        id: String(e).slice(0, 24),
        fade: 0,
        wait: 0,
        direct: 1
      })
    }
    musProbe() {
      const t = this.ctx;
      if (!t) return {
        t: 0,
        cs: "none",
        n: 0,
        aud: 0,
        v: []
      };
      const s = t.currentTime,
        e = [...this._mv].map(t => ({
          id: t.id + "#" + t.mid,
          g: Math.round(1e3 * this._envAt(t, s)) / 1e3,
          gv: Math.round(1e3 * t.g.gain.value) / 1e3,
          on: !t.env || s >= t.env.ts ? 1 : 0,
          dy: t.dying ? 1 : 0
        }));
      return {
        t: Math.round(1e3 * s) / 1e3,
        cs: t.state,
        n: e.filter(t => t.on).length,
        aud: e.filter(t => t.on && Math.max(t.g, t.gv) > .01).length,
        mus: this.mus && this.mus.id,
        want: this.wantMus,
        mv: this.musicVol,
        muted: this.muted ? 1 : 0,
        sys: [...this.sys].join(","),
        v: e
      }
    }
    ambience(t, s = 2) {
      if (this.wantAmb = t, a() || !this.ctx || !this.man) return;
      if ((this.amb && this.amb.id) === t) return;
      const e = this.amb;
      if (!t) return e && e.h.stop(s), void(this.amb = null);
      const i = this.buf.get(t);
      if (!i) return void this.need(t, 0);
      const n = this.ent(t),
        h = this.ctx.currentTime,
        o = this._voice(i[0], "amb", 0, 1, {
          loop: !0
        }, t, "file", 0, 0, !0);
      o.g.gain.setValueAtTime(0, h), o.g.gain.linearRampToValueAtTime(n.vol, h + s), e && e.h.stop(s), this.amb = {
        id: t,
        h: o
      }, this.stats.amb.push(t), this._evict()
    }
    _lvId(t) {
      return (t |= 0) < 8 ? null : 8 === t ? "mus_l8" : f[Math.floor((t - 9) / 2) % f.length]
    }
    _lvMus(t) {
      const s = t && "adventure" === t.mode ? this._lvId(0 | t.levelN) : null;
      return s && !this.bad.has(s) && this.ent(s) ? s : null
    }
    _lvPre() {
      const t = this.game;
      if (!t || "adventure" !== t.mode) return;
      const s = this._lvId(1 + (0 | t.levelN));
      if (!s || s === this._lvId(0 | t.levelN) || this.bad.has(s) || this.buf.has(s)) return;
      const e = () => this._pre(p[s].file);
      setTimeout(() => {
        try {
          window.requestIdleCallback ? requestIdleCallback(e, {
            timeout: 3e3
          }) : e()
        } catch (t) {
          e()
        }
      }, 1500)
    }
    _musFb(t) {
      const s = this.ent(t);
      if (!s || !s.fb || t !== this.wantMus || !this.man) return;
      const e = this.man,
        i = v[this.theme];
      this._lvm = null, this.music(this.bossOn ? e.music.boss : i && i[0] && this.ent(i[0]) && i[0] || e.music[this.theme] || e.music.forest)
    }
    duck(t, s = 1, e = 1.2) {
      if (!this.duckG) return;
      const i = this.duckG.gain,
        n = this.ctx.currentTime;
      try {
        i.cancelScheduledValues(n), i.setValueAtTime(i.value, n), i.linearRampToValueAtTime(t, n + .12), i.setValueAtTime(t, n + .12 + s), i.linearRampToValueAtTime(1, n + .12 + s + e)
      } catch (h) {}
    }
    sting(t) {
      if (a()) return this._stingAfter = t, null;
      "sting_victory" === t && this._lvPre();
      const s = this.play(t),
        e = this.man && this.man.duck;
      return s && this.duck(e && null != e.music_on_sting ? e.music_on_sting : 0, Math.max(.3, s.dur - .6), 1.5), s
    }
    level(t) {
      try {
        this._level(t)
      } catch (s) {
        console.warn("[audio] level", s)
      }
    }
    _level(t) {
      this.game = t;
      const s = t.cfg || {},
        e = "menu" === t.mode || !!s.menu,
        i = s.theme || "forest";
      this.theme = i, this._ownSweep(!0), this.bossOn = !e && (t.enemies || []).some(t => t.boss);
      const n = this.man;
      if (!n) return void(this.wantMus = e ? "mus_menu" : null);
      const h = v[i],
        a = h && h.map(t => this.ent(t) ? t : null),
        o = this._lvm = e ? null : this._lvMus(t),
        r = o || a && a[0] || n.music[i] || n.music.forest;
      if (this.stepId = a && a[2] || n.step[i] || "step_grass", this._next = this.bossOn ? r : null, this.music(e ? n.music.menu : this.bossOn ? o || n.music.boss : r, e ? 1.5 : 1.2), this.ambience(e ? null : a && a[1] || n.amb[i] || null), e) return;
      this.bossOn ? (this.sting("sting_boss_intro"), this.duck(n.duck && null != n.duck.music_on_boss_roar ? n.duck.music_on_boss_roar : .5, 2.5)) : "adventure" === t.mode && this.sting("sting_level_start");
      const l = t.player && t.player.weapon;
      this.need(this._swingId(l), 1), l && l.gun && (this.need(this._gunId(l), 1), this.need(this._reloadId(l), 1));
      for (const u of A) this.need(u, 1);
      this.need(this.stepId, 1);
      const c = this.bossOn || !!s.boss;
      for (const u in n.s) {
        const t = n.s[u];
        t[10] > 1 || t[1] >= 2 || t[5] || u.startsWith("step_") && u !== this.stepId && "step_water" !== u || !c && /^(gorilla|boss)_/.test(u) || this.need(u, 2)
      }
      for (const u of ["sting_victory", "sting_defeat", "bomb_fuse", "saw_loop"]) this.need(u, 2)
    }
    tick(t) {
      if (!a() && this.ctx && this.game && this.man) try {
        this._tick(t)
      } catch (s) {
        this._te || (this._te = 1, console.warn("[audio] tick", s))
      }
    }
    _tick(t) {
      const s = this.game;
      this._tk = (this._tk || 0) + 1;
      const e = C();
      if (this.sched.length)
        for (let l = this.sched.length - 1; l >= 0; l--) {
          const t = this.sched[l];
          e >= t.t && (this.sched.splice(l, 1), this.play(t.id, t.o))
        }
      if (this._gate(s), this._q) return void this._ownSweep(!0);
      const i = s.player,
        n = i && !i.dead;
      if (this.bossOn && !(s.enemies || []).some(t => t.boss && t.rag && !t.rag.dead)) {
        this.bossOn = !1;
        const t = v[this.theme];
        this.music(this._lvm || t && t[0] || this.man.music[this.theme] || this.man.music.forest, 2.5)
      }
      if (n && e - (this._agT || 0) > .25) {
        this._agT = e;
        const t = i.pos(q);
        for (const e of s.enemies || []) {
          if (e._ag || e.dummy || !e.rag || e.rag.dead) continue;
          const s = e.rag.pos(R);
          if (Math.hypot(s.x - t.x, s.z - t.z) < 9) {
            e._ag = 1, e.boss ? this.play("boss_roar", {
              pos: s,
              range: 60,
              vol: .7
            }) : this.voice(e, "aggro");
            break
          }
        }
      }
      for (const l of s.bombs || []) l.mesh && this._own(l, "bomb_fuse", 1, l.mesh.position);
      for (const l of s.fuses || []) l.alive && l.mesh && this._own(l, "bomb_fuse", 1, l.mesh.position);
      const h = n && !1 !== i.armed && i.weapon,
        a = h && ("chainsaw" === h.id || "horsesaw" === h.id),
        o = s.input && s.input.attack,
        r = h && (a ? o ? "saw_rev" : "saw_idle" : /laser/.test(h.id) ? "laser_hum" : null);
      r && this._own("saw_rev" === r ? "rev" : "idle", r, a ? "horsesaw" === h.id ? .8 : 1 : o ? 1.5 : 1), n && i.maxHp && i.hp > 0 && i.hp < .25 * i.maxHp && this._own("hb", "lowhp_heartbeat", 1), this._ownSweep(!1)
    }
    step(t, s, e = 3) {
      const i = this.game;
      if (!i || !t || t.titan) return null;
      const n = C();
      if (n - (t._stT ?? -9) < .14) return null;
      t._stT = n;
      const h = i.level && i.level.T;
      let a = this.stepId;
      h && "water" === h.liquid && null != h.liquidY && s.y < h.liquidY + .12 && (a = "step_water");
      const o = t === i.player;
      return this.play(a, {
        pos: o ? null : s,
        vol: (o ? 1 : .6) * S(.55 + .1 * e, .55, 1.15) * P(.82, 1),
        pitch: t.scale > 1.3 || t.brute ? .8 : 1
      })
    }
    _swingId(t) {
      return t ? "chainsaw" === t.id || "horsesaw" === t.id ? "horsesaw" === t.id ? "saw_big_swing" : "saw_swing" : /laser/.test(t.id) ? "laser_swing" : t.mass >= 2 ? "swing_heavy" : "swing_light" : "swing_light"
    }
    swing(t, s, e) {
      return this.play(this._swingId(t), {
        pos: s,
        vol: e
      })
    }
    attack(t) {
      if (!t || !t.rag) return;
      const s = t.rag.pos(R);
      this.voice(t, "attack"), this.play(t.boss || t.rag.scale > 1.3 ? "swing_heavy" : this._swingId(t.rag.weapon), {
        pos: s,
        vol: .6
      })
    }
    family(t) {
      if (!t) return null;
      if (t.boss) return "boss";
      const s = this.game;
      return this.man && this.man.fam[t.kind || (t.titan ? "titan" : t.bomber ? "bomber" : t.archer ? t.bow ? "bowman" : "archer" : t.rag && t.rag.maxHp > 1.6 * (s && s.cfg && s.cfg.enemyHp || 70) ? "brute" : "grunt")] || "grunt"
    }
    voice(t, s) {
      if (!t || !t.rag) return null;
      const e = this.family(t) + "_" + s;
      if (!this.ent(e)) return null;
      const i = C();
      if ("death" !== s && (i - (t._vT ?? -9) < ("hurt" === s ? .35 : .25) || this.voiceN >= 2)) return null;
      t._vT = i;
      const n = this.play(e, {
        pos: t.rag.pos(R)
      });
      return n && (this.voiceN++, n.onEnd = () => {
        this.voiceN--
      }), n
    }
    hurt(t, s, e) {
      const i = this.game;
      if (!(i && t && e > 0)) return;
      if (t === i.player) return void this.play("player_hurt");
      const n = t.pos(R);
      if (e >= 40 && this.play("golem" === t._apeKey ? "hit_stone" : "hit_flesh_heavy", "golem" === t._apeKey ? {
          pos: n,
          pitch: .7
        } : {
          pos: n
        }), s && s.boss) {
        const e = C();
        e - (s._bh ?? -9) > .6 && (s._bh = e, this.play(t.gorilla ? "gorilla_hurt" : "boss_hurt", {
          pos: n,
          range: 50
        }))
      } else s && this.voice(s, "hurt")
    }
    death(t, s, e, i) {
      const n = this.game;
      if (!n || !t) return;
      if (t === n.player) return this.play("player_death"), void this._ownSweep(!0);
      const h = t.pos(R);
      if (s && s.boss ? (this.play(t.gorilla ? "gorilla_death" : "boss_death", {
          pos: h,
          range: 80
        }), this.duck(.3, 1.6)) : s && this.voice(s, "death"), !e) return;
      this.play("enemy_kill_reward"), i && this.play("crit");
      const a = C();
      a - (this._kT ?? -9) < 1.5 ? (this._kN = (this._kN || 0) + 1, this.play("combo_tick", {
        pitch: 1 + .07 * Math.min(5, this._kN)
      })) : this._kN = 0, this._kT = a
    }
    trap(t, s) {
      if (!t || !s || t.saw) return;
      const e = s.pos(R);
      this.play(t.knock >= 300 ? "log_hit" : "hit_flesh", {
        pos: e
      })
    }
    _gunCls(t) {
      return t.sfx || {
        pistol: "pistol",
        shotgun: "shotgun",
        musket: "musket"
      } [t.id] || t.cls && String(t.cls).toLowerCase() || (t.pellets > 1 ? "shotgun" : t.auto ? "smg" : t.recoil >= 1.2 ? "sniper" : "pistol")
    }
    _gunId(t) {
      const s = this._gunCls(t),
        e = "gun_" + ({
          ar: "rifle",
          sr: "sniper"
        } [s] || s);
      return this.ent(e) ? e : "gun_pistol"
    }
    _reloadId(t) {
      return {
        shotgun: "reload_shotgun",
        ar: "reload_rifle",
        rifle: "reload_rifle",
        mg: "reload_rifle",
        gl: "reload_rifle",
        sr: "reload_sniper",
        sniper: "reload_sniper",
        musket: "reload_sniper"
      } [this._gunCls(t)] || "reload_pistol"
    }
    gun(t, s) {
      if (!t) return null;
      const e = this.play(this._gunId(t), {
          pos: s
        }),
        i = C();
      return !s && i - (this._shT || 0) > .33 && (this._shT = i, this.sched.push({
        t: i + .25,
        id: "shell",
        o: {}
      })), e
    }
    reload(t, s = 0) {
      t && (s ? this.sched.push({
        t: C() + s,
        id: this._reloadId(t),
        o: {}
      }) : this.play(this._reloadId(t)))
    }
    empty() {
      const t = C();
      t - (this._emT || 0) < .35 || (this._emT = t, this.play("gun_empty"))
    }
    gunFb(t, s, e = 0) {
      let i = t,
        n = {};
      if (!this.ent(t))
        if ("gunReloadStart" === t) i = s ? this._reloadId(s) : "reload_pistol";
        else {
          const s = w[t];
          if (!s) return null;
          i = s[0], n = {
            pitch: s[1],
            vol: s[2]
          }
        } return e ? (this.sched.push({
        t: C() + e,
        id: i,
        o: n
      }), null) : this.play(i, n)
    }
    _hover() {
      if (this._hov) return;
      this._hov = 1;
      let t = null,
        s = 0;
      document.addEventListener("pointerover", e => {
        if (e.pointerType && "mouse" !== e.pointerType) return;
        if (document.pointerLockElement) return;
        const i = e.target && e.target.closest && e.target.closest('button, .btn, .tab, .rbtn, .act, .pod-btn, [data-a], [data-w], [data-bw], [role="button"], a[href], #hud-weapon');
        if (!i || i === t || i.disabled || "true" === i.getAttribute("aria-disabled")) return void(i || (t = null));
        t = i;
        const n = performance.now();
        n - s < 70 || (s = n, this.play("ui_hover", {
          vol: 1,
          pitch: 1
        }))
      }, {
        passive: !0
      })
    }
    _vol() {
      if (!this.bus) return;
      const t = this.man && this.man.bus || M;
      for (const s of b) this.bus[s].gain.value = "music" === s ? this.musicVol : this.sfx * (t[s] / t.sfx)
    }
    setSfx(t) {
      this.sfx = t, this._vol()
    }
    setMusic(t) {
      this.musicVol = t, this._vol()
    }
    setMuted(t) {
      this.muted = t, this._apply()
    }
    _syncHold() {
      "undefined" != typeof window && (window.__rsExtPause && this.sys.add("yt-pause"), window.__rsPageHold ? this.sys.add("yt-away") : this.sys.delete("yt-away"))
    }
    sysMute(t, s) {
      s ? this.sys.add(t) : this.sys.delete(t), this._syncHold(), this._apply(), this._holdMedia(this.sys.size > 0), this.ctx && (this.sys.size ? this._ctxCall(this.ctx, "suspend") : "suspended" === this.ctx.state && this._unlocked && this._ctxCall(this.ctx, "resume"))
    }
    _holdMedia(t) {
      const s = [];
      try {
        document.querySelectorAll("audio, video").forEach(t => s.push(t))
      } catch (i) {}
      const e = "undefined" != typeof window && window.__rsHtmlAud;
      e && e.forEach && e.forEach(t => {
        t && s.indexOf(t) < 0 && s.push(t)
      });
      for (const n of s)
        if (t) {
          if (!n.paused) {
            n.__rsWas = 1;
            try {
              n.pause()
            } catch (i) {}
          }
        } else if (n.__rsWas) {
        n.__rsWas = 0;
        try {
          const t = n.play();
          t && t.catch && t.catch(() => {})
        } catch (i) {}
      }
    }
    _apply() {
      if (!this.master) return;
      const t = this.muted || this.sys.size ? 0 : 1,
        s = this.master.gain;
      try {
        s.cancelScheduledValues(0)
      } catch (e) {}
      s.value = t
    }
    startMusic() {
      a() || this.wantMus || this.music("mus_menu")
    }
    releaseAfterAd() {
      if (a()) return;
      const t = this.wantMus;
      if (t && (!this.mus || this.mus.id !== t)) try {
        this.music(t)
      } catch (e) {}
      if (this.wantAmb && (!this.amb || this.amb.id !== this.wantAmb)) try {
        this.ambience(this.wantAmb)
      } catch (e) {}
      const s = this._stingAfter;
      if (this._stingAfter = null, s) try {
        this.sting(s)
      } catch (e) {}
    }
  };
export {
  B as t
};