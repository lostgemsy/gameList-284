const __vite__mapDeps = (i, m = __vite__mapDeps, d = (m.f || (m.f = ["./glb-DaCb1lcS.js", "./three.core-D9dzpl3p.js", "./bootn-fnIuvHz5.js", "./assetv-Bh2W2qzb.js", "./models-JdC1XyZo.js"]))) => i.map(i => d[i]);
import {
  a as e
} from "./three.module-CTQdzx62.js";
import {
  A as t,
  ar as a,
  j as s,
  qt as n,
  ro as o,
  rr as r
} from "./three.core-D9dzpl3p.js";
import {
  n as l
} from "./trail-BrOXDyjo.js";
import {
  t as i
} from "./preload-helper-BWkNvEPQ.js";
var c = e({
    APE_KINDS: () => p,
    APE_URL: () => u,
    BONE_CHIP: () => Z,
    BONE_CLUB: () => ne,
    CORE_DIM: () => U,
    SKEL_PAD: () => E,
    STONE_CHIP: () => $,
    apeFailed: () => C,
    apeLook: () => K,
    apeMesh: () => j,
    apePad: () => re,
    apeProp: () => se,
    apeRage: () => ie,
    apeRock: () => oe,
    apesTick: () => ce,
    bake: () => S,
    golemCore: () => X,
    golemMesh: () => T,
    isBone: () => W,
    isStone: () => V,
    preloadApes: () => J,
    whenApe: () => L,
    whenApes: () => G,
    whenGolem: () => Y,
    whenProps: () => O,
    whenTitan: () => N
  }),
  m = "./",
  u = {
    gorilla: "models/apes/gorilla.glb",
    club: "models/apes/monkey-club.glb",
    thrower: "models/apes/monkey-thrower.glb",
    brawler: "models/apes/monkey-brawler.glb",
    props: "models/apes/ape-props.glb",
    titan: "models/titan/titan.glb",
    golem: "models/golem/golem.glb",
    titanbeach: "models/titan/titan-pirate.glb"
  },
  p = {
    apeclub: {
      key: "club",
      scale: .78,
      speed: 4.5,
      hp: .9,
      dmg: 1
    },
    apethrow: {
      key: "thrower",
      scale: .74,
      speed: 4.3,
      hp: .7,
      dmg: 1,
      bomber: !0
    },
    apebrawl: {
      key: "brawler",
      scale: .86,
      speed: 4,
      hp: 1.7,
      dmg: 1.5,
      brute: !0
    },
    runt: {
      key: "runt",
      scale: .82,
      speed: 5,
      hp: .55,
      dmg: .8
    },
    slinger: {
      key: "slinger",
      scale: .9,
      speed: 3.9,
      hp: .6,
      dmg: .9,
      bomber: !0
    },
    slabbrute: {
      key: "slabbrute",
      scale: 1.15,
      speed: 2.6,
      hp: 2.2,
      dmg: 1.3,
      persona: "brute"
    },
    deckhand: {
      key: "deckhand",
      scale: .86,
      speed: 5,
      hp: .4,
      dmg: .6,
      weapon: "machete"
    },
    gunner: {
      key: "gunner",
      scale: .95,
      speed: 3.8,
      hp: .6,
      dmg: .9,
      bomber: !0
    },
    bosun: {
      key: "bosun",
      scale: 1.22,
      speed: 2.4,
      hp: 2.4,
      dmg: 1.3,
      persona: "brute"
    },
    skelwar: {
      key: "skeleton",
      scale: 1,
      speed: 4,
      hp: 1,
      dmg: 1,
      weapon: "machete",
      color: 14997184
    }
  };
Object.assign(u, {
  captain: "models/pirates/captain.glb",
  deckhand: "models/pirates/deckhand.glb",
  gunner: "models/pirates/gunner.glb",
  bosun: "models/pirates/bosun.glb"
});
var h = new Set(["captain", "deckhand"]),
  d = {
    captain: {
      pelvis: .2,
      chest: .1,
      head: .13,
      uarm: .04,
      larmL: .32,
      larmR: .18,
      shin: .09
    },
    deckhand: {
      pelvis: .06,
      chest: .03,
      head: .08,
      larmL: .02,
      shin: .02
    },
    gunner: {
      pelvis: .1,
      chest: .03,
      head: .09,
      shin: .045
    },
    bosun: {
      pelvis: .05,
      chest: .23,
      head: .06,
      uarm: .08,
      larmL: .3,
      larmR: .32,
      shin: .15
    }
  };
Object.assign(u, {
  runt: "models/golem-minions/runt.glb",
  slinger: "models/golem-minions/slinger.glb",
  slabbrute: "models/golem-minions/slabbrute.glb"
}), Object.assign(u, {
  skeleton: "models/skeleton/skeleton.glb"
});
var g = {
    runt: {
      head: .1,
      chest: .05,
      larmR: .18,
      larmL: .05,
      shin: .07
    },
    slinger: {
      chest: .14,
      head: .06,
      larm: .14,
      shin: .08
    },
    slabbrute: {
      chest: .12,
      head: .07,
      pelvis: .04,
      uarm: .07,
      larmL: .15,
      larmR: .12,
      shin: .08
    }
  },
  b = 1.35,
  f = new Map,
  w = new Map,
  y = new Set,
  v = {
    club: null,
    rock: null,
    pad: null,
    mat: null
  },
  k = [],
  M = null,
  x = 0,
  B = 0,
  _ = 0;

function S(e) {
  const a = e.geometry,
    n = e.matrixWorld,
    l = (new r).getNormalMatrix(n),
    i = new s,
    c = new o,
    m = a.attributes.position,
    u = a.attributes.normal,
    p = a.attributes.uv,
    h = m.count,
    d = new Float32Array(3 * h),
    g = u ? new Float32Array(3 * h) : null,
    b = p ? new Float32Array(2 * h) : null;
  for (let t = 0; t < h; t++) c.fromBufferAttribute(m, t).applyMatrix4(n), d[3 * t] = c.x, d[3 * t + 1] = c.y, d[3 * t + 2] = c.z, g && (c.fromBufferAttribute(u, t).applyMatrix3(l).normalize(), g[3 * t] = c.x, g[3 * t + 1] = c.y, g[3 * t + 2] = c.z), b && (b[2 * t] = p.getX(t), b[2 * t + 1] = p.getY(t));
  return i.setAttribute("position", new t(d, 3)), g ? i.setAttribute("normal", new t(g, 3)) : i.computeVertexNormals(), b && i.setAttribute("uv", new t(b, 2)), a.index && i.setIndex(Array.from(a.index.array)), i.computeBoundingBox(), i.computeBoundingSphere(), i.userData.shared = !0, i
}

function P(e, t) {
  e.roughness = .58, e.metalness = 0, e.userData.shared = !0, e.userData.blade = !0, e.emissiveMap ? (e.emissive.setRGB(1, 1, 1), e.emissiveIntensity = b, e.emissiveMap.anisotropy = 4) : e.emissive.setRGB(0, 0, 0), e.map && (e.map.anisotropy = 4);
  const a = l();
  return a && (e.envMap = a, e.envMapIntensity = .35), "golem" === t && (e.roughness = .86, e.envMap && (e.envMapIntensity = .18)), "skeleton" === t && (e.roughness = .82, e.metalness = 0, e.envMap && (e.envMapIntensity = .12)), g[t] && (e.roughness = .9, e.envMap && (e.envMapIntensity = .15)), e.userData.e0 = b, e.needsUpdate = !0, e
}

function I() {
  return M ? Promise.resolve(M) : i(() => import("./glb-DaCb1lcS.js").then(e => M = e), __vite__mapDeps([0, 1, 2, 3, 4]), import.meta.url)
}
var A = new Map;

function R(e) {
  let t = A.get(e);
  return t || (w.has(e) || w.set(e, new Set), t = I().then(t => t.loadGLB(m + u[e])).then(t => {
    const a = {
      geo: {},
      mat: null,
      key: e
    };
    if (t.traverse(e => {
        e.isMesh && (a.geo[e.name] = S(e), a.mat = e.material)
      }), !a.mat) throw new Error("no mesh");
    P(a.mat, e), "golem" === e && (a.core = a.mat.clone(), a.core.emissive.setRGB(U[0], U[1], U[2]), a.core.emissiveIntensity = 1, a.core.userData.shared = !0, a.core.userData.c0 = a.core.color.clone()), f.set(e, a);
    for (const s of w.get(e) || []) s.parts && s.group && s.group.parent && z(s, a);
    w.delete(e)
  }).catch(t => {
    y.add(e);
    const a = w.get(e);
    if (w.delete(e), console.warn("apes", e, t), a && F[e])
      for (const s of a) j(s, F[e])
  }), A.set(e, t), t)
}

function L(e) {
  return !u[e] || f.has(e) || y.has(e) ? Promise.resolve() : R(e).then(() => {}, () => {})
}

function z(e, t) {
  const a = new Set([e.weaponMesh, e.wmesh, e._bow, e._xbow, e._shield, e._apeRock, e._apePad]);
  for (const n of e.parts) {
    const s = t.geo[n.def.n];
    if (!s || !n.mesh || n.sliced) continue;
    const o = n.mesh.children.find(e => e.isMesh && !e.userData.eye);
    if (o) {
      o.geometry = s, o.material = t.core && "chest" === n.def.n ? t.core : t.mat, o.scale.setScalar(e.scale || 1), o.castShadow = !0, t.core && "chest" === n.def.n && (e._gCore = o);
      for (const e of n.mesh.children) e === o || a.has(e) || (e.visible = !1)
    }
  }
  if (e._ape = t, e._apeKey = t.key, h.has(t.key) && (e.ownGear = !0, e.weaponMesh && (e.weaponMesh.visible = !1)), "golem" === t.key)
    for (const n of e.parts) {
      const t = D[n.def.n.replace(/[LR]$/, "")];
      t && (n.hitR = n.radius + t * (e.scale || 1))
    }
  const s = g[t.key] || d[t.key] || ("skeleton" === t.key ? E : null);
  if (s)
    for (const n of e.parts) {
      const t = s[n.def.n] ?? s[n.def.n.replace(/[LR]$/, "")];
      t && (n.hitR = n.radius + t * (e.scale || 1))
    }
}
var D = {
    pelvis: .03,
    chest: .13,
    head: .02,
    uarm: .07,
    larm: .12,
    thigh: .04,
    shin: .09
  },
  E = {
    head: .08,
    chest: .14
  };

function j(e, t) {
  if (!u[t] || y.has(t) || !e.parts) return !1;
  const a = f.get(t);
  if (a) return z(e, a), !0;
  let s = w.get(t);
  return s || (s = new Set, w.set(t, s), R(t)), s.add(e), !1
}
var C = e => y.has(e);

function O() {
  return te().then(() => {}, () => {})
}

function G() {
  return Promise.all(["gorilla", "club", "thrower", "brawler"].map(L).concat([O()]))
}

function N(e) {
  return L(e ? "titanbeach" : "titan")
}

function K(e) {
  return f.get(e) || null
}
var F = {
  titanbeach: "titan"
};

function T(e) {
  return !y.has("golem") && j(e, "golem")
}

function Y() {
  return L("golem")
}
var U = [.42, .13, .04];

function X() {
  const e = f.get("golem");
  return e ? e.core : null
}
var H = new Set(["golem", "runt", "slinger", "slabbrute"]),
  V = e => !!e && H.has(e._apeKey),
  $ = 9080466,
  q = new Set(["skeleton"]),
  W = e => !!e && q.has(e._apeKey),
  Z = 14996144;

function J() {
  G()
}
var Q = 0,
  ee = null;

function te() {
  return 2 === Q || 3 === Q ? Promise.resolve() : ee || (Q = 1, ee = I().then(e => e.loadGLB(m + u.props)).then(e => {
    e.traverse(e => {
      if (!e.isMesh) return;
      const t = e.name.replace(/[^a-z]/gi, "").toLowerCase();
      t in v && "mat" !== t && (v[t] = function(e, t) {
        t.computeBoundingBox();
        const a = t.boundingBox,
          s = a.getCenter(new o),
          n = a.getSize(new o);
        if (t.translate(-s.x, -s.y, -s.z), "club" === e) {
          const e = n.x >= n.y && n.x >= n.z ? "x" : n.y >= n.z ? "y" : "z";
          "x" === e ? t.rotateY(-Math.PI / 2) : "y" === e && t.rotateX(Math.PI / 2);
          const a = t.attributes.position;
          let s = 0,
            o = 0,
            r = 0,
            l = 0;
          for (let t = 0; t < a.count; t++) {
            const e = Math.hypot(a.getX(t), a.getY(t));
            a.getZ(t) > 0 ? (s += e, o++) : (r += e, l++)
          }
          s / Math.max(1, o) < r / Math.max(1, l) && t.rotateY(Math.PI), t.computeBoundingBox();
          const i = 1 / (t.boundingBox.max.z - t.boundingBox.min.z);
          t.scale(i, i, i), t.computeBoundingBox(), t.translate(0, 0, -.1 - t.boundingBox.min.z)
        } else if ("rock" === e) {
          const e = .4 / Math.max(n.x, n.y, n.z);
          t.scale(e, e, e)
        } else {
          const e = .2 / Math.max(n.x, n.y, n.z);
          t.scale(e, e, e)
        }
        return t.computeBoundingBox(), t.computeBoundingSphere(), t
      }(t, S(e)), v.mat = e.material)
    }), v.mat && P(v.mat), Q = 2;
    for (const [t, a, s] of k.splice(0)) ae(t, a, s)
  }).catch(e => {
    Q = 3, k.length = 0, console.warn("apes props", e)
  }))
}

function ae(e, t, s) {
  const n = v[t];
  if (!n) return;
  const o = new a(n, v.mat);
  o.castShadow = !0, o.scale.setScalar(s), e.add(o)
}

function se(e, t = 1) {
  const a = new n;
  return 2 === Q ? ae(a, e, t) : (k.push([a, e, t]), te()), a
}
var ne = {
  id: "boneclub",
  name: "Костяная дубина",
  len: .8,
  dmg: 30,
  knock: 120,
  slice: .05,
  speed: .46,
  mass: 1.6,
  price: 0,
  build(e) {
    const t = se("club", 1);
    return t.scale.setScalar(e), t
  }
};

function oe() {
  return se("rock", 1)
}

function re(e) {
  const t = e.parts && e.parts.find(e => "uarmL" === e.def.n);
  if (!t || !t.mesh || e._apePad) return;
  const a = t.def,
    s = e.scale || 1,
    n = se("pad", 1);
  n.position.set((a.a[0] - a.c[0] + .035) * s, (a.a[1] - a.c[1] + .005) * s, (a.a[2] - a.c[2]) * s), n.rotation.set(0, 0, -.45), n.scale.setScalar(1.05 * s), t.mesh.add(n), e._apePad = n
}
var le = ["gorilla", "golem"];

function ie(e) {
  if (x = e ? 1 : 0, !e) {
    B = 0;
    for (const e of le) {
      const t = f.get(e);
      t && (t.mat.emissiveIntensity = b)
    }
  }
}

function ce(e) {
  _ += e, B += ((x ? 1 : 0) - B) * Math.min(1, 3 * e);
  const t = .5 + .5 * Math.sin(_ * (2.2 + 4.5 * B));
  for (const [a, s] of f) {
    if (!s.mat.emissiveMap) continue;
    const e = le.includes(a) ? B : 0;
    s.mat.emissiveIntensity = b * (.82 + .3 * t) * (1 + 1.6 * e)
  }
  v.mat && v.mat.emissiveMap && (v.mat.emissiveIntensity = b * (.9 + .45 * t))
}
export {
  W as _, $ as a, L as b, j as c, oe as d, ce as f, T as g, X as h, U as i, re as l, S as m, Z as n, C as o, c as p, ne as r, K as s, p as t, ie as u, V as v, J as y
};