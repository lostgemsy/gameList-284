import {
  v as e
} from "./index-BuEttRSj.js";
var t = {
  KeyW: "wasd",
  KeyA: "wasd",
  KeyS: "wasd",
  KeyD: "wasd",
  ArrowUp: "arr",
  ArrowDown: "arr",
  ArrowLeft: "arr",
  ArrowRight: "arr",
  Space: "space",
  KeyF: "f",
  KeyJ: "j",
  KeyX: "x",
  KeyC: "c",
  KeyV: "c",
  KeyG: "g",
  KeyE: "e",
  KeyQ: "q",
  KeyZ: "z",
  Escape: "esc",
  ShiftLeft: "shift",
  ShiftRight: "shift",
  Tab: "tab",
  KeyK: "k",
  KeyP: "p",
  KeyR: "r",
  KeyM: "m"
};

function n() {
  try {
    if (matchMedia("(pointer: coarse)").matches) return
  } catch (b) {
    return
  }
  const n = performance.now(),
    r = () => Math.round((performance.now() - n) / 100) / 10,
    o = {},
    s = {},
    i = {
      lmb: 0,
      rmb: 0,
      wheel: 0,
      plOk: 0,
      plErr: 0,
      plLost: 0,
      blur: 0,
      fs: 0,
      ctx: 0
    },
    a = {},
    c = e => {
      null == a[e] && (a[e] = r())
    },
    l = {
      lmbDrag: 0,
      lmbClick: 0,
      hits: 0,
      swings: 0,
      hDrag: 0,
      hClick: 0
    },
    d = [],
    p = [];
  let u = null,
    h = null;
  const m = e => {
    if (!e.length) return -1;
    const t = e.slice().sort((e, t) => e - t);
    return Math.round(t[t.length >> 1])
  };
  addEventListener("mousemove", e => {
    if (!u) return;
    const t = document.pointerLockElement ? Math.hypot(e.movementX || 0, e.movementY || 0) : Math.hypot(e.clientX - u.x, e.clientY - u.y);
    u.d += Math.min(t, 160), u.x = e.clientX, u.y = e.clientY
  }, {
    capture: !0,
    passive: !0
  }), addEventListener("mouseup", e => {
    if (0 !== e.button || !u) return;
    const t = u;
    u = null;
    const n = t.d >= 36;
    n ? (l.lmbDrag++, d.length < 200 && d.push(t.d)) : l.lmbClick++, p.length < 200 && p.push(performance.now() - t.t), t.drag = n, h = t, setTimeout(() => {
      h === t && (h = null)
    }, 400)
  }, !0);
  const w = () => {
    const e = window.app,
      t = e && e.game,
      n = window.__audio;
    if (!t || !n) return !1;
    if (!t.__pcHit) {
      t.__pcHit = 1;
      const e = t.applyHit;
      t.applyHit = function(t, n, r, o, s, i, a, c, d) {
        try {
          !(i && t && t !== this.player && r > 0) || t.dead || void 0 !== d || s && (s.shot || s.gun) || (() => {
            l.hits++;
            const e = u || h;
            e && ((u ? u.d >= 36 : e.drag) ? l.hDrag++ : l.hClick++)
          })()
        } catch (p) {}
        return e.apply(this, arguments)
      }
    }
    if (!n.__pcSw) {
      n.__pcSw = 1;
      const e = n.swing;
      n.swing = function() {
        return l.swings++, e.apply(this, arguments)
      }
    }
    return !0
  };
  {
    let e = 0;
    const t = setInterval(() => {
      try {
        (w() || ++e > 120) && clearInterval(t)
      } catch (b) {
        clearInterval(t)
      }
    }, 1e3)
  }
  addEventListener("keydown", e => {
    if (e.repeat) return;
    const n = t[e.code];
    n ? o[n] = 1 + (0 | o[n]) : s[e.code] = 1 + (0 | s[e.code]), "wasd" === n || "arr" === n ? c("move") : "f" === n || "j" === n ? c("atk") : "x" === n ? c("grab") : "space" === n ? c("jump") : n || c("unb")
  }, !0), addEventListener("mousedown", e => {
    0 === e.button ? (i.lmb++, c("lmb"), u = {
      x: e.clientX,
      y: e.clientY,
      d: 0,
      t: performance.now()
    }) : 2 === e.button && (i.rmb++, c("rmb"))
  }, !0), addEventListener("wheel", () => {
    i.wheel++
  }, {
    capture: !0,
    passive: !0
  }), addEventListener("contextmenu", () => {
    i.ctx++
  }, !0), addEventListener("blur", () => {
    i.blur++
  }), document.addEventListener("pointerlockchange", () => {
    document.pointerLockElement ? (i.plOk++, c("pl")) : i.plLost++
  }), document.addEventListener("pointerlockerror", () => {
    i.plErr++
  }), document.addEventListener("fullscreenchange", () => {
    i.fs++
  });
  let y = 0;
  const f = t => {
    const n = Object.entries(s).sort((e, t) => t[1] - e[1]).slice(0, 3).map(e => e[0] + ":" + e[1]).join(","),
      c = {
        at: t,
        sec: r(),
        ...i,
        ...Object.fromEntries(Object.entries(o).map(([e, t]) => ["k_" + e, t])),
        unb: Object.values(s).reduce((e, t) => e + t, 0),
        ...l,
        hps: l.swings ? Math.round(100 * l.hits / l.swings) : -1,
        dragPx: m(d),
        holdMs: m(p)
      };
    for (const e in a) c["t_" + e] = a[e];
    o.arr && (c.k_arrows = o.arr), n && (c.unbTop = n), e.track("pc_input", c)
  };
  setTimeout(() => {
    y < 1 && (y = 1, f(60))
  }, 6e4), setTimeout(() => {
    y < 2 && (y = 2, f(120))
  }, 12e4), addEventListener("visibilitychange", () => {
    y < 2 && document.hidden && (y = 2, f("exit"))
  }, !0), addEventListener("pagehide", () => {
    y < 2 && (y = 2, f("exit"))
  }, !0)
}
export {
  n as pcInput
};