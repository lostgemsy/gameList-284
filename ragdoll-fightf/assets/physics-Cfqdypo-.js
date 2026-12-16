const __vite__mapDeps = (i, m = __vite__mapDeps, d = (m.f || (m.f = ["./glb-DaCb1lcS.js", "./three.core-D9dzpl3p.js", "./bootn-fnIuvHz5.js", "./assetv-Bh2W2qzb.js", "./models-JdC1XyZo.js"]))) => i.map(i => d[i]);
import {
  La as t,
  Ma as e,
  O as r,
  Qi as i,
  Rn as s,
  ar as n,
  ja as o,
  mr as a,
  qt as _,
  ro as l,
  sn as c,
  wr as h
} from "./three.core-D9dzpl3p.js";
import {
  o as d
} from "./bootn-fnIuvHz5.js";
import {
  t as w
} from "./assetv-Bh2W2qzb.js";
import {
  n as p
} from "./trail-BrOXDyjo.js";
import {
  t as u
} from "./preload-helper-BWkNvEPQ.js";
var g = "./models/weapons/";

function b(t) {
  t.fragmentShader = t.fragmentShader.replace("#include <map_fragment>", "#include <map_fragment>\n  float wA = 1.0;\n  #ifdef USE_MAP\n    wA = sampledDiffuseColor.a; diffuseColor.a = opacity;\n  #endif\n  float wMet = wA >= 0.5 ? clamp((1.0 - wA) * 2.0, 0.0, 1.0) : 0.0;\n  float wGlow = wA < 0.5 ? clamp((0.5 - wA) * 2.3, 0.0, 1.0) : 0.0;").replace("#include <roughnessmap_fragment>", "float roughnessFactor = mix(roughness, 0.2, wMet);").replace("#include <metalnessmap_fragment>", "float metalnessFactor = wMet * 0.9;").replace("#include <emissivemap_fragment>", "#include <emissivemap_fragment>\n  { float fr = 1.0 - abs(dot(normalize(normal), normalize(vViewPosition)));\n    totalEmissiveRadiance += diffuseColor.rgb * wGlow * 1.7 + vec3(0.78, 0.9, 1.0) * pow(fr, 2.5) * 0.55 * wMet; }")
}
var f = new Set;

function m(t) {
  const e = new a({
    map: t || null,
    roughness: .52,
    metalness: 0,
    envMap: p(),
    envMapIntensity: 1.1
  });
  return e.onBeforeCompile = b, e.customProgramCacheKey = () => "wpn1", e.name = "wpn", e.userData.shared = !0, e.userData.blade = !0, t && (t.anisotropy = 4, t.colorSpace = i), f.add(e), e
}

function y() {
  const t = p();
  if (t)
    for (const e of f) e.envMap !== t && (e.envMap = t, e.needsUpdate = !0)
}
var S = null,
  v = null,
  R = null,
  C = null,
  E = new Map,
  P = new Map,
  A = t => /(?:^|\/)machete\.glb(?:$|\?)/.test(String(t)),
  x = null,
  I = null;

function M(t) {
  const e = t.getObjectByName("placeholder");
  e && t.remove(e)
}

function F(t) {
  let r = P.get(t);
  return r || (E.has(t) || E.set(t, new Map), r = Promise.all([C || (C = u(() => import("./glb-DaCb1lcS.js").then(t => R = t, t => {
    throw C = null, t
  }), __vite__mapDeps([0, 1, 2, 3, 4]), import.meta.url)), A(t) ? null : v || (v = (new e).loadAsync(w("./models/weapons/atlas.png")).then(t => (t.flipY = !1, t.generateMipmaps = !1, t.minFilter = 1006, t.userData.shared = !0, S = m(t)), t => {
    throw v = null, t
  }))]).then(([e]) => e.loadGLB(t, function(t) {
    const e = A(t);
    return {
      mat: t => {
        if (!e && "wpnA" === t.name) return S;
        const r = t.map;
        return t.map = null, m(r)
      },
      crease: 62
    }
  }(t))).then(e => {
    y();
    const r = E.get(t);
    if (E.delete(t), r)
      for (const [t, i] of r) M(t), t.add(i(e.clone(!0)));
    return e
  }).catch(e => {
    console.warn("weapon model", t, e), P.delete(t);
    const r = 1 + (0 | T.get(t));
    throw T.set(t, r), r <= 3 && E.has(t) ? d([6e3, 2e4, 6e4][r - 1]).then(() => {
      E.has(t) && !P.has(t) && F(t).catch(() => {})
    }) : E.delete(t), e
  }), P.set(t, r), r)
}
var T = new Map;

function D(t) {
  return R && R.peekGLB(t) ? Promise.resolve() : F(t).then(() => {}, () => {})
}

function B(t, e, i = t => t) {
  y();
  const s = R && R.peekGLB(e);
  if (s) return t.add(i(s.clone(!0))), t;
  ! function(t) {
    if (t.getObjectByName("placeholder")) return;
    x || (x = new r(.08, .08, .52), (I = new a({
      color: 6187128,
      roughness: .86,
      metalness: .06
    })).userData.shared = !0);
    const e = new n(x, I);
    e.name = "placeholder", e.position.z = .28, e.castShadow = !1, e.receiveShadow = !1, t.add(e)
  }(t);
  let o = E.get(e);
  return o || (E.set(e, o = new Map), F(e)), o.set(t, i), t
}

function N(t) {
  return D(t)
}
var k = t => !(!R || !R.peekGLB(t)),
  z = null;

function j(t) {
  z || ((z = new o).userData.shared = !0);
  const e = m(z);
  return new n(t, e)
}
var G = new l,
  L = new WeakMap,
  H = [],
  V = !1;

function O(t) {
  t.isMesh && (V = !0);
  const e = t.userData;
  (e.spin || e.slide) && H.push({
    o: t,
    ax: (new l).fromArray(e.spin || e.slide),
    base: t.position.clone(),
    spin: !!e.spin,
    rate: e.rate || 1,
    pitch: e.pitch || 0,
    ph: Math.random()
  })
}

function X(t, e, r = 1) {
  if (!t) return;
  let i = L.get(t);
  if (void 0 === i) {
    if (H.length = 0, V = !1, t.traverse(O), !V) return;
    i = H.length ? H.slice() : null, L.set(t, i)
  }
  if (i)
    for (let s = 0; s < i.length; s++) {
      const t = i[s];
      t.spin ? (t.ph = (t.ph + t.rate * r * e) % (2 * Math.PI), t.o.quaternion.setFromAxisAngle(t.ax, t.ph)) : (t.ph = (t.ph + t.rate * r * e) % 1, t.o.position.copy(t.base).add(G.copy(t.ax).multiplyScalar(t.ph * t.pitch)))
    }
}
var W = 1.33,
  J = {
    k: W,
    eye: .31654,
    tail: -.07 * W,
    ch: .07,
    ln: 8,
    half: .13 * W,
    mid: .09576,
    r: .02,
    mass: .32,
    maxV: 30,
    maxW: 60,
    stretch: .3
  },
  U = null,
  Y = null;

function q() {
  return U || ((U = new t(.011, .0028, 4, 8)).scale(1, 1.6, 1), U.rotateX(Math.PI / 2), U.userData.shared = !0), U
}

function K() {
  return Y || ((Y = new a({
    color: 10134448,
    metalness: .7,
    roughness: .35
  })).userData.shared = !0, Y.userData.blade = !0), Y
}

function Z(t) {
  return e => {
    const r = new _,
      i = new _;
    i.scale.z = J.k, r.add(i), B(i, t);
    const s = new _;
    s.position.set(0, 0, J.eye), r.add(s), r.userData.hang = s;
    const n = new _;
    n.scale.z = J.k, B(n, t), n.position.set(0, -.006 - .011 * J.ln, 0), n.rotation.x = -.36, n.position.add(new l(0, 0, -J.eye).applyEuler(n.rotation)), s.add(n);
    const o = new c(q(), K(), J.ln),
      a = new h;
    for (let t = 0; t < J.ln; t++) a.position.set(0, -.006 - .011 * t, 0), a.rotation.set(-Math.PI / 2, 0, t % 2 ? Math.PI / 2 : 0), a.updateMatrix(), o.setMatrixAt(t, a.matrix);
    return o.computeBoundingSphere(), s.add(o), r.scale.setScalar(e), r
  }
}
var Q = class t {
  static __wrap(e) {
    const r = Object.create(t.prototype);
    return r.__wbg_ptr = e, Ht.register(r, r.__wbg_ptr, r), r
  }
  __destroy_into_raw() {
    const t = this.__wbg_ptr;
    return this.__wbg_ptr = 0, Ht.unregister(this), t
  }
  free() {
    const t = this.__destroy_into_raw();
    er.__wbg_rawbroadphase_free(t, 0)
  }
  castRayAndGetNormal(t, e, r, i, s, n, o, a, _, l, c, h) {
    try {
      xe(t, mt), xe(e, At), xe(r, et), xe(i, Lt), xe(s, Lt);
      const d = er.rawbroadphase_castRayAndGetNormal(this.__wbg_ptr, t.__wbg_ptr, e.__wbg_ptr, r.__wbg_ptr, i.__wbg_ptr, s.__wbg_ptr, n, o, a, qe(_) ? Number.MAX_SAFE_INTEGER : _ >>> 0, !qe(l), qe(l) ? 0 : l, !qe(c), qe(c) ? 0 : c, Ie(h));
      return 0 === d ? void 0 : Et.__wrap(d)
    } finally {
      Ue[Qe++] = void 0
    }
  }
  castRay(t, e, r, i, s, n, o, a, _, l, c, h) {
    try {
      xe(t, mt), xe(e, At), xe(r, et), xe(i, Lt), xe(s, Lt);
      const d = er.rawbroadphase_castRay(this.__wbg_ptr, t.__wbg_ptr, e.__wbg_ptr, r.__wbg_ptr, i.__wbg_ptr, s.__wbg_ptr, n, o, a, qe(_) ? Number.MAX_SAFE_INTEGER : _ >>> 0, !qe(l), qe(l) ? 0 : l, !qe(c), qe(c) ? 0 : c, Ie(h));
      return 0 === d ? void 0 : Ct.__wrap(d)
    } finally {
      Ue[Qe++] = void 0
    }
  }
  castShape(t, e, r, i, s, n, o, a, _, l, c, h, d, w, p) {
    try {
      xe(t, mt), xe(e, At), xe(r, et), xe(i, Lt), xe(s, xt), xe(n, Lt), xe(o, Mt);
      const u = er.rawbroadphase_castShape(this.__wbg_ptr, t.__wbg_ptr, e.__wbg_ptr, r.__wbg_ptr, i.__wbg_ptr, s.__wbg_ptr, n.__wbg_ptr, o.__wbg_ptr, a, _, l, c, qe(h) ? Number.MAX_SAFE_INTEGER : h >>> 0, !qe(d), qe(d) ? 0 : d, !qe(w), qe(w) ? 0 : w, Ie(p));
      return 0 === u ? void 0 : rt.__wrap(u)
    } finally {
      Ue[Qe++] = void 0
    }
  }
  collidersWithAabbIntersectingAabb(t, e, r, i, s, n) {
    try {
      xe(t, mt), xe(e, At), xe(r, et), xe(i, Lt), xe(s, Lt), er.rawbroadphase_collidersWithAabbIntersectingAabb(this.__wbg_ptr, t.__wbg_ptr, e.__wbg_ptr, r.__wbg_ptr, i.__wbg_ptr, s.__wbg_ptr, Ie(n))
    } finally {
      Ue[Qe++] = void 0
    }
  }
  intersectionWithShape(t, e, r, i, s, n, o, a, _, l, c) {
    try {
      const w = er.__wbindgen_add_to_stack_pointer(-16);
      xe(t, mt), xe(e, At), xe(r, et), xe(i, Lt), xe(s, xt), xe(n, Mt), er.rawbroadphase_intersectionWithShape(w, this.__wbg_ptr, t.__wbg_ptr, e.__wbg_ptr, r.__wbg_ptr, i.__wbg_ptr, s.__wbg_ptr, n.__wbg_ptr, o, qe(a) ? Number.MAX_SAFE_INTEGER : a >>> 0, !qe(_), qe(_) ? 0 : _, !qe(l), qe(l) ? 0 : l, Ie(c));
      var h = Ne().getInt32(w + 0, !0),
        d = Ne().getFloat64(w + 8, !0);
      return 0 === h ? void 0 : d
    } finally {
      er.__wbindgen_add_to_stack_pointer(16), Ue[Qe++] = void 0
    }
  }
  intersectionsWithPoint(t, e, r, i, s, n, o, a, _, l) {
    try {
      xe(t, mt), xe(e, At), xe(r, et), xe(i, Lt), er.rawbroadphase_intersectionsWithPoint(this.__wbg_ptr, t.__wbg_ptr, e.__wbg_ptr, r.__wbg_ptr, i.__wbg_ptr, Ie(s), n, qe(o) ? Number.MAX_SAFE_INTEGER : o >>> 0, !qe(a), qe(a) ? 0 : a, !qe(_), qe(_) ? 0 : _, Ie(l))
    } finally {
      Ue[Qe++] = void 0, Ue[Qe++] = void 0
    }
  }
  intersectionsWithRay(t, e, r, i, s, n, o, a, _, l, c, h, d) {
    try {
      xe(t, mt), xe(e, At), xe(r, et), xe(i, Lt), xe(s, Lt), er.rawbroadphase_intersectionsWithRay(this.__wbg_ptr, t.__wbg_ptr, e.__wbg_ptr, r.__wbg_ptr, i.__wbg_ptr, s.__wbg_ptr, n, o, Ie(a), _, qe(l) ? Number.MAX_SAFE_INTEGER : l >>> 0, !qe(c), qe(c) ? 0 : c, !qe(h), qe(h) ? 0 : h, Ie(d))
    } finally {
      Ue[Qe++] = void 0, Ue[Qe++] = void 0
    }
  }
  intersectionsWithShape(t, e, r, i, s, n, o, a, _, l, c, h) {
    try {
      xe(t, mt), xe(e, At), xe(r, et), xe(i, Lt), xe(s, xt), xe(n, Mt), er.rawbroadphase_intersectionsWithShape(this.__wbg_ptr, t.__wbg_ptr, e.__wbg_ptr, r.__wbg_ptr, i.__wbg_ptr, s.__wbg_ptr, n.__wbg_ptr, Ie(o), a, qe(_) ? Number.MAX_SAFE_INTEGER : _ >>> 0, !qe(l), qe(l) ? 0 : l, !qe(c), qe(c) ? 0 : c, Ie(h))
    } finally {
      Ue[Qe++] = void 0, Ue[Qe++] = void 0
    }
  }
  constructor() {
    const t = er.rawbroadphase_new();
    return this.__wbg_ptr = t, Ht.register(this, this.__wbg_ptr, this), this
  }
  projectPointAndGetFeature(t, e, r, i, s, n, o, a, _) {
    try {
      xe(t, mt), xe(e, At), xe(r, et), xe(i, Lt);
      const l = er.rawbroadphase_projectPointAndGetFeature(this.__wbg_ptr, t.__wbg_ptr, e.__wbg_ptr, r.__wbg_ptr, i.__wbg_ptr, s, qe(n) ? Number.MAX_SAFE_INTEGER : n >>> 0, !qe(o), qe(o) ? 0 : o, !qe(a), qe(a) ? 0 : a, Ie(_));
      return 0 === l ? void 0 : vt.__wrap(l)
    } finally {
      Ue[Qe++] = void 0
    }
  }
  projectPoint(t, e, r, i, s, n, o, a, _, l) {
    try {
      xe(t, mt), xe(e, At), xe(r, et), xe(i, Lt);
      const c = er.rawbroadphase_projectPoint(this.__wbg_ptr, t.__wbg_ptr, e.__wbg_ptr, r.__wbg_ptr, i.__wbg_ptr, s, n, qe(o) ? Number.MAX_SAFE_INTEGER : o >>> 0, !qe(a), qe(a) ? 0 : a, !qe(_), qe(_) ? 0 : _, Ie(l));
      return 0 === c ? void 0 : vt.__wrap(c)
    } finally {
      Ue[Qe++] = void 0
    }
  }
};
Symbol.dispose && (Q.prototype[Symbol.dispose] = Q.prototype.free);
var $ = class {
  __destroy_into_raw() {
    const t = this.__wbg_ptr;
    return this.__wbg_ptr = 0, Vt.unregister(this), t
  }
  free() {
    const t = this.__destroy_into_raw();
    er.__wbg_rawccdsolver_free(t, 0)
  }
  constructor() {
    const t = er.rawccdsolver_new();
    return this.__wbg_ptr = t, Vt.register(this, this.__wbg_ptr, this), this
  }
};
Symbol.dispose && ($.prototype[Symbol.dispose] = $.prototype.free);
var tt = class {
  __destroy_into_raw() {
    const t = this.__wbg_ptr;
    return this.__wbg_ptr = 0, Ot.unregister(this), t
  }
  free() {
    const t = this.__destroy_into_raw();
    er.__wbg_rawcharactercollision_free(t, 0)
  }
  handle() {
    return er.rawcharactercollision_handle(this.__wbg_ptr)
  }
  constructor() {
    const t = er.rawcharactercollision_new();
    return this.__wbg_ptr = t, Ot.register(this, this.__wbg_ptr, this), this
  }
  toi() {
    return er.rawcharactercollision_toi(this.__wbg_ptr)
  }
  translationDeltaApplied(t) {
    try {
      er.rawcharactercollision_translationDeltaApplied(this.__wbg_ptr, Ie(t))
    } finally {
      Ue[Qe++] = void 0
    }
  }
  translationDeltaRemaining(t) {
    try {
      er.rawcharactercollision_translationDeltaRemaining(this.__wbg_ptr, Ie(t))
    } finally {
      Ue[Qe++] = void 0
    }
  }
  worldNormal1(t) {
    try {
      er.rawcharactercollision_worldNormal1(this.__wbg_ptr, Ie(t))
    } finally {
      Ue[Qe++] = void 0
    }
  }
  worldNormal2(t) {
    try {
      er.rawcharactercollision_worldNormal2(this.__wbg_ptr, Ie(t))
    } finally {
      Ue[Qe++] = void 0
    }
  }
  worldWitness1(t) {
    try {
      er.rawcharactercollision_worldWitness1(this.__wbg_ptr, Ie(t))
    } finally {
      Ue[Qe++] = void 0
    }
  }
  worldWitness2(t) {
    try {
      er.rawcharactercollision_worldWitness2(this.__wbg_ptr, Ie(t))
    } finally {
      Ue[Qe++] = void 0
    }
  }
};
Symbol.dispose && (tt.prototype[Symbol.dispose] = tt.prototype.free);
var et = class t {
  static __wrap(e) {
    const r = Object.create(t.prototype);
    return r.__wbg_ptr = e, Xt.register(r, r.__wbg_ptr, r), r
  }
  __destroy_into_raw() {
    const t = this.__wbg_ptr;
    return this.__wbg_ptr = 0, Xt.unregister(this), t
  }
  free() {
    const t = this.__destroy_into_raw();
    er.__wbg_rawcolliderset_free(t, 0)
  }
  coActiveCollisionTypes(t) {
    return er.rawcolliderset_coActiveCollisionTypes(this.__wbg_ptr, t)
  }
  coActiveEvents(t) {
    return er.rawcolliderset_coActiveEvents(this.__wbg_ptr, t) >>> 0
  }
  coActiveHooks(t) {
    return er.rawcolliderset_coActiveHooks(this.__wbg_ptr, t) >>> 0
  }
  coCastCollider(t, e, r, i, s, n, o) {
    xe(e, Lt), xe(i, Lt);
    const a = er.rawcolliderset_coCastCollider(this.__wbg_ptr, t, e.__wbg_ptr, r, i.__wbg_ptr, s, n, o);
    return 0 === a ? void 0 : rt.__wrap(a)
  }
  coCastRayAndGetNormal(t, e, r, i, s) {
    xe(e, Lt), xe(r, Lt);
    const n = er.rawcolliderset_coCastRayAndGetNormal(this.__wbg_ptr, t, e.__wbg_ptr, r.__wbg_ptr, i, s);
    return 0 === n ? void 0 : Pt.__wrap(n)
  }
  coCastRay(t, e, r, i, s) {
    return xe(e, Lt), xe(r, Lt), er.rawcolliderset_coCastRay(this.__wbg_ptr, t, e.__wbg_ptr, r.__wbg_ptr, i, s)
  }
  coCastShape(t, e, r, i, s, n, o, a, _) {
    xe(e, Lt), xe(r, Mt), xe(i, Lt), xe(s, xt), xe(n, Lt);
    const l = er.rawcolliderset_coCastShape(this.__wbg_ptr, t, e.__wbg_ptr, r.__wbg_ptr, i.__wbg_ptr, s.__wbg_ptr, n.__wbg_ptr, o, a, _);
    return 0 === l ? void 0 : Ft.__wrap(l)
  }
  coCollisionGroups(t) {
    return er.rawcolliderset_coCollisionGroups(this.__wbg_ptr, t) >>> 0
  }
  coCombineVoxelStates(t, e, r, i, s) {
    er.rawcolliderset_coCombineVoxelStates(this.__wbg_ptr, t, e, r, i, s)
  }
  coCompoundFlags(t) {
    const e = er.rawcolliderset_coCompoundFlags(this.__wbg_ptr, t);
    return e === Number.MAX_SAFE_INTEGER ? void 0 : e
  }
  coContactCollider(t, e, r) {
    const i = er.rawcolliderset_coContactCollider(this.__wbg_ptr, t, e, r);
    return 0 === i ? void 0 : Tt.__wrap(i)
  }
  coContactForceEventThreshold(t) {
    return er.rawcolliderset_coContactForceEventThreshold(this.__wbg_ptr, t)
  }
  coContactShape(t, e, r, i, s) {
    xe(e, Mt), xe(r, Lt), xe(i, xt);
    const n = er.rawcolliderset_coContactShape(this.__wbg_ptr, t, e.__wbg_ptr, r.__wbg_ptr, i.__wbg_ptr, s);
    return 0 === n ? void 0 : Tt.__wrap(n)
  }
  coContactSkin(t) {
    return er.rawcolliderset_coContactSkin(this.__wbg_ptr, t)
  }
  coContainsPoint(t, e) {
    return xe(e, Lt), 0 !== er.rawcolliderset_coContainsPoint(this.__wbg_ptr, t, e.__wbg_ptr)
  }
  coDensity(t) {
    return er.rawcolliderset_coDensity(this.__wbg_ptr, t)
  }
  coFrictionCombineRule(t) {
    return er.rawcolliderset_coFrictionCombineRule(this.__wbg_ptr, t) >>> 0
  }
  coFriction(t) {
    return er.rawcolliderset_coFriction(this.__wbg_ptr, t)
  }
  coHalfExtents(t, e) {
    try {
      return 0 !== er.rawcolliderset_coHalfExtents(this.__wbg_ptr, t, Ie(e))
    } finally {
      Ue[Qe++] = void 0
    }
  }
  coHalfHeight(t) {
    const e = er.rawcolliderset_coHalfHeight(this.__wbg_ptr, t);
    return e === Number.MAX_SAFE_INTEGER ? void 0 : e
  }
  coHalfspaceNormal(t, e) {
    try {
      return 0 !== er.rawcolliderset_coHalfspaceNormal(this.__wbg_ptr, t, Ie(e))
    } finally {
      Ue[Qe++] = void 0
    }
  }
  coHeightFieldFlags(t) {
    const e = er.rawcolliderset_coHeightFieldFlags(this.__wbg_ptr, t);
    return e === Number.MAX_SAFE_INTEGER ? void 0 : e
  }
  coHeightfieldHeights(t) {
    try {
      const i = er.__wbindgen_add_to_stack_pointer(-16);
      er.rawcolliderset_coHeightfieldHeights(i, this.__wbg_ptr, t);
      var e = Ne().getInt32(i + 0, !0),
        r = Ne().getInt32(i + 4, !0);
      let s;
      return 0 !== e && (s = Me(e, r).slice(), er.__wbindgen_export2(e, 4 * r, 4)), s
    } finally {
      er.__wbindgen_add_to_stack_pointer(16)
    }
  }
  coHeightfieldNCols(t) {
    const e = er.rawcolliderset_coHeightfieldNCols(this.__wbg_ptr, t);
    return e === Number.MAX_SAFE_INTEGER ? void 0 : e
  }
  coHeightfieldNRows(t) {
    const e = er.rawcolliderset_coHeightfieldNRows(this.__wbg_ptr, t);
    return e === Number.MAX_SAFE_INTEGER ? void 0 : e
  }
  coHeightfieldScale(t, e) {
    try {
      return 0 !== er.rawcolliderset_coHeightfieldScale(this.__wbg_ptr, t, Ie(e))
    } finally {
      Ue[Qe++] = void 0
    }
  }
  coIndices(t) {
    try {
      const i = er.__wbindgen_add_to_stack_pointer(-16);
      er.rawcolliderset_coIndices(i, this.__wbg_ptr, t);
      var e = Ne().getInt32(i + 0, !0),
        r = Ne().getInt32(i + 4, !0);
      let s;
      return 0 !== e && (s = Te(e, r).slice(), er.__wbindgen_export2(e, 4 * r, 4)), s
    } finally {
      er.__wbindgen_add_to_stack_pointer(16)
    }
  }
  coIntersectsRay(t, e, r, i) {
    return xe(e, Lt), xe(r, Lt), 0 !== er.rawcolliderset_coIntersectsRay(this.__wbg_ptr, t, e.__wbg_ptr, r.__wbg_ptr, i)
  }
  coIntersectsShape(t, e, r, i) {
    return xe(e, Mt), xe(r, Lt), xe(i, xt), 0 !== er.rawcolliderset_coIntersectsShape(this.__wbg_ptr, t, e.__wbg_ptr, r.__wbg_ptr, i.__wbg_ptr)
  }
  coIsDeformable(t) {
    return 0 !== er.rawcolliderset_coIsDeformable(this.__wbg_ptr, t)
  }
  coIsEnabled(t) {
    return 0 !== er.rawcolliderset_coIsEnabled(this.__wbg_ptr, t)
  }
  coIsSensor(t) {
    return 0 !== er.rawcolliderset_coIsSensor(this.__wbg_ptr, t)
  }
  coMass(t) {
    return er.rawcolliderset_coMass(this.__wbg_ptr, t)
  }
  coParent(t) {
    try {
      const i = er.__wbindgen_add_to_stack_pointer(-16);
      er.rawcolliderset_coParent(i, this.__wbg_ptr, t);
      var e = Ne().getInt32(i + 0, !0),
        r = Ne().getFloat64(i + 8, !0);
      return 0 === e ? void 0 : r
    } finally {
      er.__wbindgen_add_to_stack_pointer(16)
    }
  }
  coPolylineFlags(t) {
    const e = er.rawcolliderset_coPolylineFlags(this.__wbg_ptr, t);
    return e === Number.MAX_SAFE_INTEGER ? void 0 : e
  }
  coProjectPoint(t, e, r) {
    xe(e, Lt);
    const i = er.rawcolliderset_coProjectPoint(this.__wbg_ptr, t, e.__wbg_ptr, r);
    return Rt.__wrap(i)
  }
  coPropagateVoxelChange(t, e, r, i, s, n, o, a) {
    er.rawcolliderset_coPropagateVoxelChange(this.__wbg_ptr, t, e, r, i, s, n, o, a)
  }
  coRadius(t) {
    const e = er.rawcolliderset_coRadius(this.__wbg_ptr, t);
    return e === Number.MAX_SAFE_INTEGER ? void 0 : e
  }
  coRestitutionCombineRule(t) {
    return er.rawcolliderset_coRestitutionCombineRule(this.__wbg_ptr, t) >>> 0
  }
  coRestitution(t) {
    return er.rawcolliderset_coRestitution(this.__wbg_ptr, t)
  }
  coRotationWrtParent(t, e) {
    try {
      return 0 !== er.rawcolliderset_coRotationWrtParent(this.__wbg_ptr, t, Ie(e))
    } finally {
      Ue[Qe++] = void 0
    }
  }
  coRotation(t, e) {
    try {
      er.rawcolliderset_coRotation(this.__wbg_ptr, t, Ie(e))
    } finally {
      Ue[Qe++] = void 0
    }
  }
  coRoundRadius(t) {
    const e = er.rawcolliderset_coRoundRadius(this.__wbg_ptr, t);
    return e === Number.MAX_SAFE_INTEGER ? void 0 : e
  }
  coSetActiveCollisionTypes(t, e) {
    er.rawcolliderset_coSetActiveCollisionTypes(this.__wbg_ptr, t, e)
  }
  coSetActiveEvents(t, e) {
    er.rawcolliderset_coSetActiveEvents(this.__wbg_ptr, t, e)
  }
  coSetActiveHooks(t, e) {
    er.rawcolliderset_coSetActiveHooks(this.__wbg_ptr, t, e)
  }
  coSetCollisionGroups(t, e) {
    er.rawcolliderset_coSetCollisionGroups(this.__wbg_ptr, t, e)
  }
  coSetContactForceEventThreshold(t, e) {
    er.rawcolliderset_coSetContactForceEventThreshold(this.__wbg_ptr, t, e)
  }
  coSetContactSkin(t, e) {
    er.rawcolliderset_coSetContactSkin(this.__wbg_ptr, t, e)
  }
  coSetDensity(t, e) {
    er.rawcolliderset_coSetDensity(this.__wbg_ptr, t, e)
  }
  coSetEnabled(t, e) {
    er.rawcolliderset_coSetEnabled(this.__wbg_ptr, t, e)
  }
  coSetFrictionCombineRule(t, e) {
    er.rawcolliderset_coSetFrictionCombineRule(this.__wbg_ptr, t, e)
  }
  coSetFriction(t, e) {
    er.rawcolliderset_coSetFriction(this.__wbg_ptr, t, e)
  }
  coSetHalfExtents(t, e) {
    xe(e, Lt), er.rawcolliderset_coSetHalfExtents(this.__wbg_ptr, t, e.__wbg_ptr)
  }
  coSetHalfHeight(t, e) {
    er.rawcolliderset_coSetHalfHeight(this.__wbg_ptr, t, e)
  }
  coSetMassProperties(t, e, r, i, s) {
    xe(r, Lt), xe(i, Lt), xe(s, xt), er.rawcolliderset_coSetMassProperties(this.__wbg_ptr, t, e, r.__wbg_ptr, i.__wbg_ptr, s.__wbg_ptr)
  }
  coSetMass(t, e) {
    er.rawcolliderset_coSetMass(this.__wbg_ptr, t, e)
  }
  coSetRadius(t, e) {
    er.rawcolliderset_coSetRadius(this.__wbg_ptr, t, e)
  }
  coSetRestitutionCombineRule(t, e) {
    er.rawcolliderset_coSetRestitutionCombineRule(this.__wbg_ptr, t, e)
  }
  coSetRestitution(t, e) {
    er.rawcolliderset_coSetRestitution(this.__wbg_ptr, t, e)
  }
  coSetRotationWrtParent(t, e, r, i, s) {
    er.rawcolliderset_coSetRotationWrtParent(this.__wbg_ptr, t, e, r, i, s)
  }
  coSetRotation(t, e, r, i, s) {
    er.rawcolliderset_coSetRotation(this.__wbg_ptr, t, e, r, i, s)
  }
  coSetRoundRadius(t, e) {
    er.rawcolliderset_coSetRoundRadius(this.__wbg_ptr, t, e)
  }
  coSetSensor(t, e) {
    er.rawcolliderset_coSetSensor(this.__wbg_ptr, t, e)
  }
  coSetShape(t, e) {
    xe(e, Mt), er.rawcolliderset_coSetShape(this.__wbg_ptr, t, e.__wbg_ptr)
  }
  coSetSolverGroups(t, e) {
    er.rawcolliderset_coSetSolverGroups(this.__wbg_ptr, t, e)
  }
  coSetTranslationWrtParent(t, e, r, i) {
    er.rawcolliderset_coSetTranslationWrtParent(this.__wbg_ptr, t, e, r, i)
  }
  coSetTranslation(t, e, r, i) {
    er.rawcolliderset_coSetTranslation(this.__wbg_ptr, t, e, r, i)
  }
  coSetVoxel(t, e, r, i, s) {
    er.rawcolliderset_coSetVoxel(this.__wbg_ptr, t, e, r, i, s)
  }
  coShapeType(t) {
    return er.rawcolliderset_coShapeType(this.__wbg_ptr, t)
  }
  coShape(t) {
    const e = er.rawcolliderset_coShape(this.__wbg_ptr, t);
    return Mt.__wrap(e)
  }
  coSoftBody(t) {
    try {
      const i = er.__wbindgen_add_to_stack_pointer(-16);
      er.rawcolliderset_coSoftBody(i, this.__wbg_ptr, t);
      var e = Ne().getInt32(i + 0, !0),
        r = Ne().getFloat64(i + 8, !0);
      return 0 === e ? void 0 : r
    } finally {
      er.__wbindgen_add_to_stack_pointer(16)
    }
  }
  coSolverGroups(t) {
    return er.rawcolliderset_coSolverGroups(this.__wbg_ptr, t) >>> 0
  }
  coTranslationWrtParent(t, e) {
    try {
      return 0 !== er.rawcolliderset_coTranslationWrtParent(this.__wbg_ptr, t, Ie(e))
    } finally {
      Ue[Qe++] = void 0
    }
  }
  coTranslation(t, e) {
    try {
      er.rawcolliderset_coTranslation(this.__wbg_ptr, t, Ie(e))
    } finally {
      Ue[Qe++] = void 0
    }
  }
  coTriMeshFlags(t) {
    const e = er.rawcolliderset_coTriMeshFlags(this.__wbg_ptr, t);
    return e === Number.MAX_SAFE_INTEGER ? void 0 : e
  }
  coVertices(t) {
    try {
      const i = er.__wbindgen_add_to_stack_pointer(-16);
      er.rawcolliderset_coVertices(i, this.__wbg_ptr, t);
      var e = Ne().getInt32(i + 0, !0),
        r = Ne().getInt32(i + 4, !0);
      let s;
      return 0 !== e && (s = Me(e, r).slice(), er.__wbindgen_export2(e, 4 * r, 4)), s
    } finally {
      er.__wbindgen_add_to_stack_pointer(16)
    }
  }
  coVolume(t) {
    return er.rawcolliderset_coVolume(this.__wbg_ptr, t)
  }
  coVoxelData(t) {
    try {
      const i = er.__wbindgen_add_to_stack_pointer(-16);
      er.rawcolliderset_coVoxelData(i, this.__wbg_ptr, t);
      var e = Ne().getInt32(i + 0, !0),
        r = Ne().getInt32(i + 4, !0);
      let s;
      return 0 !== e && (s = Fe(e, r).slice(), er.__wbindgen_export2(e, 4 * r, 4)), s
    } finally {
      er.__wbindgen_add_to_stack_pointer(16)
    }
  }
  coVoxelSize(t) {
    const e = er.rawcolliderset_coVoxelSize(this.__wbg_ptr, t);
    return 0 === e ? void 0 : Lt.__wrap(e)
  }
  contains(t) {
    return 0 !== er.rawcolliderset_contains(this.__wbg_ptr, t)
  }
  createCollider(t, e, r, i, s, n, o, a, _, l, c, h, d, w, p, u, g, b, f, m, y, S, v, R, C) {
    try {
      const A = er.__wbindgen_add_to_stack_pointer(-16);
      xe(e, Mt), xe(r, Lt), xe(i, xt), xe(o, Lt), xe(a, Lt), xe(_, xt), xe(C, At), er.rawcolliderset_createCollider(A, this.__wbg_ptr, t, e.__wbg_ptr, r.__wbg_ptr, i.__wbg_ptr, s, n, o.__wbg_ptr, a.__wbg_ptr, _.__wbg_ptr, l, c, h, d, w, p, u, g, b, f, m, y, S, v, R, C.__wbg_ptr);
      var E = Ne().getInt32(A + 0, !0),
        P = Ne().getFloat64(A + 8, !0);
      return 0 === E ? void 0 : P
    } finally {
      er.__wbindgen_add_to_stack_pointer(16)
    }
  }
  createDeformableCollider(t, e, r, i, s, n, o, a, _, l, c, h, d, w, p, u, g, b, f, m, y, S, v, R, C, E, P, A, x) {
    try {
      const F = er.__wbindgen_add_to_stack_pointer(-16);
      xe(e, Mt), xe(r, Lt), xe(i, xt), xe(o, Lt), xe(a, Lt), xe(_, xt);
      const T = Ke(R, er.__wbindgen_export3),
        D = Ar;
      xe(A, At), xe(x, kt), er.rawcolliderset_createDeformableCollider(F, this.__wbg_ptr, t, e.__wbg_ptr, r.__wbg_ptr, i.__wbg_ptr, s, n, o.__wbg_ptr, a.__wbg_ptr, _.__wbg_ptr, l, c, h, d, w, p, u, g, b, f, m, y, S, v, T, D, C, E, P, A.__wbg_ptr, x.__wbg_ptr);
      var I = Ne().getInt32(F + 0, !0),
        M = Ne().getFloat64(F + 8, !0);
      return 0 === I ? void 0 : M
    } finally {
      er.__wbindgen_add_to_stack_pointer(16)
    }
  }
  forEachColliderHandle(t) {
    try {
      er.rawcolliderset_forEachColliderHandle(this.__wbg_ptr, Ie(t))
    } finally {
      Ue[Qe++] = void 0
    }
  }
  isHandleValid(t) {
    return 0 !== er.rawcolliderset_isHandleValid(this.__wbg_ptr, t)
  }
  len() {
    return er.rawcolliderset_len(this.__wbg_ptr) >>> 0
  }
  constructor() {
    const t = er.rawcolliderset_new();
    return this.__wbg_ptr = t, Xt.register(this, this.__wbg_ptr, this), this
  }
  remove(t, e, r, i, s) {
    xe(e, pt), xe(r, At), xe(i, kt), er.rawcolliderset_remove(this.__wbg_ptr, t, e.__wbg_ptr, r.__wbg_ptr, i.__wbg_ptr, s)
  }
};
Symbol.dispose && (et.prototype[Symbol.dispose] = et.prototype.free);
var rt = class t {
  static __wrap(e) {
    const r = Object.create(t.prototype);
    return r.__wbg_ptr = e, Wt.register(r, r.__wbg_ptr, r), r
  }
  __destroy_into_raw() {
    const t = this.__wbg_ptr;
    return this.__wbg_ptr = 0, Wt.unregister(this), t
  }
  free() {
    const t = this.__destroy_into_raw();
    er.__wbg_rawcollidershapecasthit_free(t, 0)
  }
  colliderHandle() {
    return er.rawcollidershapecasthit_colliderHandle(this.__wbg_ptr)
  }
  getComponents(t) {
    try {
      er.rawcollidershapecasthit_getComponents(this.__wbg_ptr, Ie(t))
    } finally {
      Ue[Qe++] = void 0
    }
  }
};
Symbol.dispose && (rt.prototype[Symbol.dispose] = rt.prototype.free);
var it = class t {
  static __wrap(e) {
    const r = Object.create(t.prototype);
    return r.__wbg_ptr = e, Jt.register(r, r.__wbg_ptr, r), r
  }
  __destroy_into_raw() {
    const t = this.__wbg_ptr;
    return this.__wbg_ptr = 0, Jt.unregister(this), t
  }
  free() {
    const t = this.__destroy_into_raw();
    er.__wbg_rawcontactforceevent_free(t, 0)
  }
  collider1() {
    return er.rawcontactforceevent_collider1(this.__wbg_ptr)
  }
  collider2() {
    return er.rawcontactforceevent_collider2(this.__wbg_ptr)
  }
  max_force_direction(t) {
    try {
      er.rawcontactforceevent_max_force_direction(this.__wbg_ptr, Ie(t))
    } finally {
      Ue[Qe++] = void 0
    }
  }
  max_force_magnitude() {
    return er.rawcontactforceevent_max_force_magnitude(this.__wbg_ptr)
  }
  total_force(t) {
    try {
      er.rawcontactforceevent_total_force(this.__wbg_ptr, Ie(t))
    } finally {
      Ue[Qe++] = void 0
    }
  }
  total_force_magnitude() {
    return er.rawcontactforceevent_total_force_magnitude(this.__wbg_ptr)
  }
};
Symbol.dispose && (it.prototype[Symbol.dispose] = it.prototype.free);
var st = class t {
  static __wrap(e) {
    const r = Object.create(t.prototype);
    return r.__wbg_ptr = e, Ut.register(r, r.__wbg_ptr, r), r
  }
  __destroy_into_raw() {
    const t = this.__wbg_ptr;
    return this.__wbg_ptr = 0, Ut.unregister(this), t
  }
  free() {
    const t = this.__destroy_into_raw();
    er.__wbg_rawcontactmanifold_free(t, 0)
  }
  contact_dist(t) {
    return er.rawcontactmanifold_contact_dist(this.__wbg_ptr, t)
  }
  contact_fid1(t) {
    return er.rawcontactmanifold_contact_fid1(this.__wbg_ptr, t) >>> 0
  }
  contact_fid2(t) {
    return er.rawcontactmanifold_contact_fid2(this.__wbg_ptr, t) >>> 0
  }
  contact_impulse(t) {
    return er.rawcontactmanifold_contact_impulse(this.__wbg_ptr, t)
  }
  contact_local_p1(t, e) {
    try {
      return 0 !== er.rawcontactmanifold_contact_local_p1(this.__wbg_ptr, t, Ie(e))
    } finally {
      Ue[Qe++] = void 0
    }
  }
  contact_local_p2(t, e) {
    try {
      return 0 !== er.rawcontactmanifold_contact_local_p2(this.__wbg_ptr, t, Ie(e))
    } finally {
      Ue[Qe++] = void 0
    }
  }
  contact_tangent_impulse_x(t) {
    return er.rawcontactmanifold_contact_tangent_impulse_x(this.__wbg_ptr, t)
  }
  contact_tangent_impulse_y(t) {
    return er.rawcontactmanifold_contact_tangent_impulse_y(this.__wbg_ptr, t)
  }
  friction() {
    return er.rawcontactmanifold_friction(this.__wbg_ptr)
  }
  local_n1(t) {
    try {
      er.rawcontactmanifold_local_n1(this.__wbg_ptr, Ie(t))
    } finally {
      Ue[Qe++] = void 0
    }
  }
  local_n2(t) {
    try {
      er.rawcontactmanifold_local_n2(this.__wbg_ptr, Ie(t))
    } finally {
      Ue[Qe++] = void 0
    }
  }
  normal(t) {
    try {
      er.rawcontactmanifold_normal(this.__wbg_ptr, Ie(t))
    } finally {
      Ue[Qe++] = void 0
    }
  }
  num_contacts() {
    return er.rawcontactmanifold_num_contacts(this.__wbg_ptr) >>> 0
  }
  num_solver_contacts() {
    return er.rawcontactmanifold_num_solver_contacts(this.__wbg_ptr) >>> 0
  }
  restitution() {
    return er.rawcontactmanifold_restitution(this.__wbg_ptr)
  }
  solver_contact_dist(t) {
    return er.rawcontactmanifold_solver_contact_dist(this.__wbg_ptr, t)
  }
  solver_contact_point(t, e, r) {
    try {
      return xe(t, At), 0 !== er.rawcontactmanifold_solver_contact_point(this.__wbg_ptr, t.__wbg_ptr, e, Ie(r))
    } finally {
      Ue[Qe++] = void 0
    }
  }
  solver_contact_tangent_velocity(t, e) {
    try {
      er.rawcontactmanifold_solver_contact_tangent_velocity(this.__wbg_ptr, t, Ie(e))
    } finally {
      Ue[Qe++] = void 0
    }
  }
  subshape1() {
    return er.rawcontactmanifold_subshape1(this.__wbg_ptr) >>> 0
  }
  subshape2() {
    return er.rawcontactmanifold_subshape2(this.__wbg_ptr) >>> 0
  }
};
Symbol.dispose && (st.prototype[Symbol.dispose] = st.prototype.free);
var nt = class t {
  static __wrap(e) {
    const r = Object.create(t.prototype);
    return r.__wbg_ptr = e, Yt.register(r, r.__wbg_ptr, r), r
  }
  __destroy_into_raw() {
    const t = this.__wbg_ptr;
    return this.__wbg_ptr = 0, Yt.unregister(this), t
  }
  free() {
    const t = this.__destroy_into_raw();
    er.__wbg_rawcontactpair_free(t, 0)
  }
  collider1() {
    return er.rawcontactpair_collider1(this.__wbg_ptr)
  }
  collider2() {
    return er.rawcontactpair_collider2(this.__wbg_ptr)
  }
  contactManifold(t) {
    const e = er.rawcontactpair_contactManifold(this.__wbg_ptr, t);
    return 0 === e ? void 0 : st.__wrap(e)
  }
  numContactManifolds() {
    return er.rawcontactpair_numContactManifolds(this.__wbg_ptr) >>> 0
  }
};
Symbol.dispose && (nt.prototype[Symbol.dispose] = nt.prototype.free);
var ot = class t {
  static __wrap(e) {
    const r = Object.create(t.prototype);
    return r.__wbg_ptr = e, qt.register(r, r.__wbg_ptr, r), r
  }
  __destroy_into_raw() {
    const t = this.__wbg_ptr;
    return this.__wbg_ptr = 0, qt.unregister(this), t
  }
  free() {
    const t = this.__destroy_into_raw();
    er.__wbg_rawconvexmeshdata_free(t, 0)
  }
  get indices() {
    try {
      const i = er.__wbindgen_add_to_stack_pointer(-16);
      er.__wbg_get_rawconvexmeshdata_indices(i, this.__wbg_ptr);
      var t = Ne().getInt32(i + 0, !0),
        e = Ne().getInt32(i + 4, !0),
        r = Te(t, e).slice();
      return er.__wbindgen_export2(t, 4 * e, 4), r
    } finally {
      er.__wbindgen_add_to_stack_pointer(16)
    }
  }
  get vertices() {
    try {
      const i = er.__wbindgen_add_to_stack_pointer(-16);
      er.__wbg_get_rawconvexmeshdata_vertices(i, this.__wbg_ptr);
      var t = Ne().getInt32(i + 0, !0),
        e = Ne().getInt32(i + 4, !0),
        r = Me(t, e).slice();
      return er.__wbindgen_export2(t, 4 * e, 4), r
    } finally {
      er.__wbindgen_add_to_stack_pointer(16)
    }
  }
  set indices(t) {
    const e = Ke(t, er.__wbindgen_export3);
    er.__wbg_set_rawconvexmeshdata_indices(this.__wbg_ptr, e, Ar)
  }
  set vertices(t) {
    const e = Ze(t, er.__wbindgen_export3);
    er.__wbg_set_rawconvexmeshdata_vertices(this.__wbg_ptr, e, Ar)
  }
};
Symbol.dispose && (ot.prototype[Symbol.dispose] = ot.prototype.free);
var at = class {
  __destroy_into_raw() {
    const t = this.__wbg_ptr;
    return this.__wbg_ptr = 0, Kt.unregister(this), t
  }
  free() {
    const t = this.__destroy_into_raw();
    er.__wbg_rawdebugrenderpipeline_free(t, 0)
  }
  colors() {
    return $e(er.rawdebugrenderpipeline_colors(this.__wbg_ptr))
  }
  constructor() {
    const t = er.rawdebugrenderpipeline_new();
    return this.__wbg_ptr = t, Kt.register(this, this.__wbg_ptr, this), this
  }
  render(t, e, r, i, s, n, o, a) {
    try {
      xe(t, At), xe(e, et), xe(r, kt), xe(i, dt), xe(s, ft), xe(n, mt), er.rawdebugrenderpipeline_render(this.__wbg_ptr, t.__wbg_ptr, e.__wbg_ptr, r.__wbg_ptr, i.__wbg_ptr, s.__wbg_ptr, n.__wbg_ptr, o, Ie(a))
    } finally {
      Ue[Qe++] = void 0
    }
  }
  vertices() {
    return $e(er.rawdebugrenderpipeline_vertices(this.__wbg_ptr))
  }
};
Symbol.dispose && (at.prototype[Symbol.dispose] = at.prototype.free);
var _t = class t {
  static __wrap(e) {
    const r = Object.create(t.prototype);
    return r.__wbg_ptr = e, Zt.register(r, r.__wbg_ptr, r), r
  }
  __destroy_into_raw() {
    const t = this.__wbg_ptr;
    return this.__wbg_ptr = 0, Zt.unregister(this), t
  }
  free() {
    const t = this.__destroy_into_raw();
    er.__wbg_rawdeserializedworld_free(t, 0)
  }
  takeBodies() {
    const t = er.rawdeserializedworld_takeBodies(this.__wbg_ptr);
    return 0 === t ? void 0 : At.__wrap(t)
  }
  takeBroadPhase() {
    const t = er.rawdeserializedworld_takeBroadPhase(this.__wbg_ptr);
    return 0 === t ? void 0 : Q.__wrap(t)
  }
  takeColliders() {
    const t = er.rawdeserializedworld_takeColliders(this.__wbg_ptr);
    return 0 === t ? void 0 : et.__wrap(t)
  }
  takeGravity() {
    const t = er.rawdeserializedworld_takeGravity(this.__wbg_ptr);
    return 0 === t ? void 0 : Lt.__wrap(t)
  }
  takeImpulseJoints() {
    const t = er.rawdeserializedworld_takeImpulseJoints(this.__wbg_ptr);
    return 0 === t ? void 0 : dt.__wrap(t)
  }
  takeIntegrationParameters() {
    const t = er.rawdeserializedworld_takeIntegrationParameters(this.__wbg_ptr);
    return 0 === t ? void 0 : wt.__wrap(t)
  }
  takeIslandManager() {
    const t = er.rawdeserializedworld_takeIslandManager(this.__wbg_ptr);
    return 0 === t ? void 0 : pt.__wrap(t)
  }
  takeMultibodyJoints() {
    const t = er.rawdeserializedworld_takeMultibodyJoints(this.__wbg_ptr);
    return 0 === t ? void 0 : ft.__wrap(t)
  }
  takeNarrowPhase() {
    const t = er.rawdeserializedworld_takeNarrowPhase(this.__wbg_ptr);
    return 0 === t ? void 0 : mt.__wrap(t)
  }
  takeSoftBodies() {
    const t = er.rawdeserializedworld_takeSoftBodies(this.__wbg_ptr);
    return 0 === t ? void 0 : kt.__wrap(t)
  }
};
Symbol.dispose && (_t.prototype[Symbol.dispose] = _t.prototype.free);
var lt = class {
  __destroy_into_raw() {
    const t = this.__wbg_ptr;
    return this.__wbg_ptr = 0, Qt.unregister(this), t
  }
  free() {
    const t = this.__destroy_into_raw();
    er.__wbg_rawdynamicraycastvehiclecontroller_free(t, 0)
  }
  add_wheel(t, e, r, i, s) {
    xe(t, Lt), xe(e, Lt), xe(r, Lt), er.rawdynamicraycastvehiclecontroller_add_wheel(this.__wbg_ptr, t.__wbg_ptr, e.__wbg_ptr, r.__wbg_ptr, i, s)
  }
  chassis() {
    return er.rawdynamicraycastvehiclecontroller_chassis(this.__wbg_ptr)
  }
  current_vehicle_speed() {
    return er.rawdynamicraycastvehiclecontroller_current_vehicle_speed(this.__wbg_ptr)
  }
  index_forward_axis() {
    return er.rawdynamicraycastvehiclecontroller_index_forward_axis(this.__wbg_ptr) >>> 0
  }
  index_up_axis() {
    return er.rawdynamicraycastvehiclecontroller_index_up_axis(this.__wbg_ptr) >>> 0
  }
  constructor(t) {
    const e = er.rawdynamicraycastvehiclecontroller_new(t);
    return this.__wbg_ptr = e, Qt.register(this, this.__wbg_ptr, this), this
  }
  num_wheels() {
    return er.rawdynamicraycastvehiclecontroller_num_wheels(this.__wbg_ptr) >>> 0
  }
  set_index_forward_axis(t) {
    er.rawdynamicraycastvehiclecontroller_set_index_forward_axis(this.__wbg_ptr, t)
  }
  set_index_up_axis(t) {
    er.rawdynamicraycastvehiclecontroller_set_index_up_axis(this.__wbg_ptr, t)
  }
  set_wheel_axle_cs(t, e) {
    xe(e, Lt), er.rawdynamicraycastvehiclecontroller_set_wheel_axle_cs(this.__wbg_ptr, t, e.__wbg_ptr)
  }
  set_wheel_brake(t, e) {
    er.rawdynamicraycastvehiclecontroller_set_wheel_brake(this.__wbg_ptr, t, e)
  }
  set_wheel_chassis_connection_point_cs(t, e) {
    xe(e, Lt), er.rawdynamicraycastvehiclecontroller_set_wheel_chassis_connection_point_cs(this.__wbg_ptr, t, e.__wbg_ptr)
  }
  set_wheel_direction_cs(t, e) {
    xe(e, Lt), er.rawdynamicraycastvehiclecontroller_set_wheel_direction_cs(this.__wbg_ptr, t, e.__wbg_ptr)
  }
  set_wheel_engine_force(t, e) {
    er.rawdynamicraycastvehiclecontroller_set_wheel_engine_force(this.__wbg_ptr, t, e)
  }
  set_wheel_friction_slip(t, e) {
    er.rawdynamicraycastvehiclecontroller_set_wheel_friction_slip(this.__wbg_ptr, t, e)
  }
  set_wheel_max_suspension_force(t, e) {
    er.rawdynamicraycastvehiclecontroller_set_wheel_max_suspension_force(this.__wbg_ptr, t, e)
  }
  set_wheel_max_suspension_travel(t, e) {
    er.rawdynamicraycastvehiclecontroller_set_wheel_max_suspension_travel(this.__wbg_ptr, t, e)
  }
  set_wheel_radius(t, e) {
    er.rawdynamicraycastvehiclecontroller_set_wheel_radius(this.__wbg_ptr, t, e)
  }
  set_wheel_side_friction_stiffness(t, e) {
    er.rawdynamicraycastvehiclecontroller_set_wheel_side_friction_stiffness(this.__wbg_ptr, t, e)
  }
  set_wheel_steering(t, e) {
    er.rawdynamicraycastvehiclecontroller_set_wheel_steering(this.__wbg_ptr, t, e)
  }
  set_wheel_suspension_compression(t, e) {
    er.rawdynamicraycastvehiclecontroller_set_wheel_suspension_compression(this.__wbg_ptr, t, e)
  }
  set_wheel_suspension_relaxation(t, e) {
    er.rawdynamicraycastvehiclecontroller_set_wheel_suspension_relaxation(this.__wbg_ptr, t, e)
  }
  set_wheel_suspension_rest_length(t, e) {
    er.rawdynamicraycastvehiclecontroller_set_wheel_suspension_rest_length(this.__wbg_ptr, t, e)
  }
  set_wheel_suspension_stiffness(t, e) {
    er.rawdynamicraycastvehiclecontroller_set_wheel_suspension_stiffness(this.__wbg_ptr, t, e)
  }
  update_vehicle(t, e, r, i, s, n, o, a) {
    try {
      xe(e, Q), xe(r, mt), xe(i, At), xe(s, et), er.rawdynamicraycastvehiclecontroller_update_vehicle(this.__wbg_ptr, t, e.__wbg_ptr, r.__wbg_ptr, i.__wbg_ptr, s.__wbg_ptr, n, qe(o) ? Number.MAX_SAFE_INTEGER : o >>> 0, Ie(a))
    } finally {
      Ue[Qe++] = void 0
    }
  }
  wheel_axle_cs(t, e) {
    try {
      return 0 !== er.rawdynamicraycastvehiclecontroller_wheel_axle_cs(this.__wbg_ptr, t, Ie(e))
    } finally {
      Ue[Qe++] = void 0
    }
  }
  wheel_brake(t) {
    const e = er.rawdynamicraycastvehiclecontroller_wheel_brake(this.__wbg_ptr, t);
    return e === Number.MAX_SAFE_INTEGER ? void 0 : e
  }
  wheel_chassis_connection_point_cs(t, e) {
    try {
      return 0 !== er.rawdynamicraycastvehiclecontroller_wheel_chassis_connection_point_cs(this.__wbg_ptr, t, Ie(e))
    } finally {
      Ue[Qe++] = void 0
    }
  }
  wheel_contact_normal_ws(t, e) {
    try {
      return 0 !== er.rawdynamicraycastvehiclecontroller_wheel_contact_normal_ws(this.__wbg_ptr, t, Ie(e))
    } finally {
      Ue[Qe++] = void 0
    }
  }
  wheel_contact_point_ws(t, e) {
    try {
      return 0 !== er.rawdynamicraycastvehiclecontroller_wheel_contact_point_ws(this.__wbg_ptr, t, Ie(e))
    } finally {
      Ue[Qe++] = void 0
    }
  }
  wheel_direction_cs(t, e) {
    try {
      return 0 !== er.rawdynamicraycastvehiclecontroller_wheel_direction_cs(this.__wbg_ptr, t, Ie(e))
    } finally {
      Ue[Qe++] = void 0
    }
  }
  wheel_engine_force(t) {
    const e = er.rawdynamicraycastvehiclecontroller_wheel_engine_force(this.__wbg_ptr, t);
    return e === Number.MAX_SAFE_INTEGER ? void 0 : e
  }
  wheel_forward_impulse(t) {
    const e = er.rawdynamicraycastvehiclecontroller_wheel_forward_impulse(this.__wbg_ptr, t);
    return e === Number.MAX_SAFE_INTEGER ? void 0 : e
  }
  wheel_friction_slip(t) {
    const e = er.rawdynamicraycastvehiclecontroller_wheel_friction_slip(this.__wbg_ptr, t);
    return e === Number.MAX_SAFE_INTEGER ? void 0 : e
  }
  wheel_ground_object(t) {
    try {
      const i = er.__wbindgen_add_to_stack_pointer(-16);
      er.rawdynamicraycastvehiclecontroller_wheel_ground_object(i, this.__wbg_ptr, t);
      var e = Ne().getInt32(i + 0, !0),
        r = Ne().getFloat64(i + 8, !0);
      return 0 === e ? void 0 : r
    } finally {
      er.__wbindgen_add_to_stack_pointer(16)
    }
  }
  wheel_hard_point_ws(t, e) {
    try {
      return 0 !== er.rawdynamicraycastvehiclecontroller_wheel_hard_point_ws(this.__wbg_ptr, t, Ie(e))
    } finally {
      Ue[Qe++] = void 0
    }
  }
  wheel_is_in_contact(t) {
    return 0 !== er.rawdynamicraycastvehiclecontroller_wheel_is_in_contact(this.__wbg_ptr, t)
  }
  wheel_max_suspension_force(t) {
    const e = er.rawdynamicraycastvehiclecontroller_wheel_max_suspension_force(this.__wbg_ptr, t);
    return e === Number.MAX_SAFE_INTEGER ? void 0 : e
  }
  wheel_max_suspension_travel(t) {
    const e = er.rawdynamicraycastvehiclecontroller_wheel_max_suspension_travel(this.__wbg_ptr, t);
    return e === Number.MAX_SAFE_INTEGER ? void 0 : e
  }
  wheel_radius(t) {
    const e = er.rawdynamicraycastvehiclecontroller_wheel_radius(this.__wbg_ptr, t);
    return e === Number.MAX_SAFE_INTEGER ? void 0 : e
  }
  wheel_rotation(t) {
    const e = er.rawdynamicraycastvehiclecontroller_wheel_rotation(this.__wbg_ptr, t);
    return e === Number.MAX_SAFE_INTEGER ? void 0 : e
  }
  wheel_side_friction_stiffness(t) {
    const e = er.rawdynamicraycastvehiclecontroller_wheel_side_friction_stiffness(this.__wbg_ptr, t);
    return e === Number.MAX_SAFE_INTEGER ? void 0 : e
  }
  wheel_side_impulse(t) {
    const e = er.rawdynamicraycastvehiclecontroller_wheel_side_impulse(this.__wbg_ptr, t);
    return e === Number.MAX_SAFE_INTEGER ? void 0 : e
  }
  wheel_steering(t) {
    const e = er.rawdynamicraycastvehiclecontroller_wheel_steering(this.__wbg_ptr, t);
    return e === Number.MAX_SAFE_INTEGER ? void 0 : e
  }
  wheel_suspension_compression(t) {
    const e = er.rawdynamicraycastvehiclecontroller_wheel_suspension_compression(this.__wbg_ptr, t);
    return e === Number.MAX_SAFE_INTEGER ? void 0 : e
  }
  wheel_suspension_force(t) {
    const e = er.rawdynamicraycastvehiclecontroller_wheel_suspension_force(this.__wbg_ptr, t);
    return e === Number.MAX_SAFE_INTEGER ? void 0 : e
  }
  wheel_suspension_length(t) {
    const e = er.rawdynamicraycastvehiclecontroller_wheel_suspension_length(this.__wbg_ptr, t);
    return e === Number.MAX_SAFE_INTEGER ? void 0 : e
  }
  wheel_suspension_relaxation(t) {
    const e = er.rawdynamicraycastvehiclecontroller_wheel_suspension_relaxation(this.__wbg_ptr, t);
    return e === Number.MAX_SAFE_INTEGER ? void 0 : e
  }
  wheel_suspension_rest_length(t) {
    const e = er.rawdynamicraycastvehiclecontroller_wheel_suspension_rest_length(this.__wbg_ptr, t);
    return e === Number.MAX_SAFE_INTEGER ? void 0 : e
  }
  wheel_suspension_stiffness(t) {
    const e = er.rawdynamicraycastvehiclecontroller_wheel_suspension_stiffness(this.__wbg_ptr, t);
    return e === Number.MAX_SAFE_INTEGER ? void 0 : e
  }
};
Symbol.dispose && (lt.prototype[Symbol.dispose] = lt.prototype.free);
var ct = class {
  __destroy_into_raw() {
    const t = this.__wbg_ptr;
    return this.__wbg_ptr = 0, $t.unregister(this), t
  }
  free() {
    const t = this.__destroy_into_raw();
    er.__wbg_raweventqueue_free(t, 0)
  }
  clear() {
    er.raweventqueue_clear(this.__wbg_ptr)
  }
  drainCollisionEvents(t) {
    try {
      er.raweventqueue_drainCollisionEvents(this.__wbg_ptr, Ie(t))
    } finally {
      Ue[Qe++] = void 0
    }
  }
  drainContactForceEvents(t) {
    try {
      er.raweventqueue_drainContactForceEvents(this.__wbg_ptr, Ie(t))
    } finally {
      Ue[Qe++] = void 0
    }
  }
  drainSoftBodyTearEvents(t) {
    try {
      er.raweventqueue_drainSoftBodyTearEvents(this.__wbg_ptr, Ie(t))
    } finally {
      Ue[Qe++] = void 0
    }
  }
  constructor(t) {
    const e = er.raweventqueue_new(t);
    return this.__wbg_ptr = e, $t.register(this, this.__wbg_ptr, this), this
  }
};
Symbol.dispose && (ct.prototype[Symbol.dispose] = ct.prototype.free), Object.freeze({
  Vertex: 0,
  0: "Vertex",
  Edge: 1,
  1: "Edge",
  Face: 2,
  2: "Face",
  Unknown: 3,
  3: "Unknown"
});
var ht = class t {
  static __wrap(e) {
    const r = Object.create(t.prototype);
    return r.__wbg_ptr = e, te.register(r, r.__wbg_ptr, r), r
  }
  __destroy_into_raw() {
    const t = this.__wbg_ptr;
    return this.__wbg_ptr = 0, te.unregister(this), t
  }
  free() {
    const t = this.__destroy_into_raw();
    er.__wbg_rawgenericjoint_free(t, 0)
  }
  static fixed(e, r, i, s) {
    xe(e, Lt), xe(r, xt), xe(i, Lt), xe(s, xt);
    const n = er.rawgenericjoint_fixed(e.__wbg_ptr, r.__wbg_ptr, i.__wbg_ptr, s.__wbg_ptr);
    return t.__wrap(n)
  }
  static generic(e, r, i, s) {
    xe(e, Lt), xe(r, Lt), xe(i, Lt);
    const n = er.rawgenericjoint_generic(e.__wbg_ptr, r.__wbg_ptr, i.__wbg_ptr, s);
    return 0 === n ? void 0 : t.__wrap(n)
  }
  static prismatic(e, r, i, s, n, o) {
    xe(e, Lt), xe(r, Lt), xe(i, Lt);
    const a = er.rawgenericjoint_prismatic(e.__wbg_ptr, r.__wbg_ptr, i.__wbg_ptr, s, n, o);
    return 0 === a ? void 0 : t.__wrap(a)
  }
  static revoluteWithAxes(e, r, i, s) {
    xe(e, Lt), xe(r, Lt), xe(i, Lt), xe(s, Lt);
    const n = er.rawgenericjoint_revoluteWithAxes(e.__wbg_ptr, r.__wbg_ptr, i.__wbg_ptr, s.__wbg_ptr);
    return 0 === n ? void 0 : t.__wrap(n)
  }
  static revolute(e, r, i) {
    xe(e, Lt), xe(r, Lt), xe(i, Lt);
    const s = er.rawgenericjoint_revolute(e.__wbg_ptr, r.__wbg_ptr, i.__wbg_ptr);
    return 0 === s ? void 0 : t.__wrap(s)
  }
  static rope(e, r, i) {
    xe(r, Lt), xe(i, Lt);
    const s = er.rawgenericjoint_rope(e, r.__wbg_ptr, i.__wbg_ptr);
    return t.__wrap(s)
  }
  static spherical(e, r) {
    xe(e, Lt), xe(r, Lt);
    const i = er.rawgenericjoint_spherical(e.__wbg_ptr, r.__wbg_ptr);
    return t.__wrap(i)
  }
  static spring(e, r, i, s, n) {
    xe(s, Lt), xe(n, Lt);
    const o = er.rawgenericjoint_spring(e, r, i, s.__wbg_ptr, n.__wbg_ptr);
    return t.__wrap(o)
  }
};
Symbol.dispose && (ht.prototype[Symbol.dispose] = ht.prototype.free);
var dt = class t {
  static __wrap(e) {
    const r = Object.create(t.prototype);
    return r.__wbg_ptr = e, ee.register(r, r.__wbg_ptr, r), r
  }
  __destroy_into_raw() {
    const t = this.__wbg_ptr;
    return this.__wbg_ptr = 0, ee.unregister(this), t
  }
  free() {
    const t = this.__destroy_into_raw();
    er.__wbg_rawimpulsejointset_free(t, 0)
  }
  contains(t) {
    return 0 !== er.rawimpulsejointset_contains(this.__wbg_ptr, t)
  }
  createJoint(t, e, r, i) {
    return xe(t, ht), er.rawimpulsejointset_createJoint(this.__wbg_ptr, t.__wbg_ptr, e, r, i)
  }
  forEachJointAttachedToRigidBody(t, e) {
    try {
      er.rawimpulsejointset_forEachJointAttachedToRigidBody(this.__wbg_ptr, t, Ie(e))
    } finally {
      Ue[Qe++] = void 0
    }
  }
  forEachJointHandle(t) {
    try {
      er.rawimpulsejointset_forEachJointHandle(this.__wbg_ptr, Ie(t))
    } finally {
      Ue[Qe++] = void 0
    }
  }
  jointAnchor1(t, e) {
    try {
      er.rawimpulsejointset_jointAnchor1(this.__wbg_ptr, t, Ie(e))
    } finally {
      Ue[Qe++] = void 0
    }
  }
  jointAnchor2(t, e) {
    try {
      er.rawimpulsejointset_jointAnchor2(this.__wbg_ptr, t, Ie(e))
    } finally {
      Ue[Qe++] = void 0
    }
  }
  jointBodyHandle1(t) {
    return er.rawimpulsejointset_jointBodyHandle1(this.__wbg_ptr, t)
  }
  jointBodyHandle2(t) {
    return er.rawimpulsejointset_jointBodyHandle2(this.__wbg_ptr, t)
  }
  jointConfigureMotorModel(t, e, r) {
    er.rawimpulsejointset_jointConfigureMotorModel(this.__wbg_ptr, t, e, r)
  }
  jointConfigureMotorPosition(t, e, r, i, s) {
    er.rawimpulsejointset_jointConfigureMotorPosition(this.__wbg_ptr, t, e, r, i, s)
  }
  jointConfigureMotorVelocity(t, e, r, i) {
    er.rawimpulsejointset_jointConfigureMotorVelocity(this.__wbg_ptr, t, e, r, i)
  }
  jointConfigureMotor(t, e, r, i, s, n) {
    er.rawimpulsejointset_jointConfigureMotor(this.__wbg_ptr, t, e, r, i, s, n)
  }
  jointContactsEnabled(t) {
    return 0 !== er.rawimpulsejointset_jointContactsEnabled(this.__wbg_ptr, t)
  }
  jointFrameX1(t, e) {
    try {
      er.rawimpulsejointset_jointFrameX1(this.__wbg_ptr, t, Ie(e))
    } finally {
      Ue[Qe++] = void 0
    }
  }
  jointFrameX2(t, e) {
    try {
      er.rawimpulsejointset_jointFrameX2(this.__wbg_ptr, t, Ie(e))
    } finally {
      Ue[Qe++] = void 0
    }
  }
  jointLimitsEnabled(t, e) {
    return 0 !== er.rawimpulsejointset_jointLimitsEnabled(this.__wbg_ptr, t, e)
  }
  jointLimitsMax(t, e) {
    return er.rawimpulsejointset_jointLimitsMax(this.__wbg_ptr, t, e)
  }
  jointLimitsMin(t, e) {
    return er.rawimpulsejointset_jointLimitsMin(this.__wbg_ptr, t, e)
  }
  jointSetAnchor1(t, e) {
    xe(e, Lt), er.rawimpulsejointset_jointSetAnchor1(this.__wbg_ptr, t, e.__wbg_ptr)
  }
  jointSetAnchor2(t, e) {
    xe(e, Lt), er.rawimpulsejointset_jointSetAnchor2(this.__wbg_ptr, t, e.__wbg_ptr)
  }
  jointSetContactsEnabled(t, e) {
    er.rawimpulsejointset_jointSetContactsEnabled(this.__wbg_ptr, t, e)
  }
  jointSetFrameX1(t, e) {
    xe(e, xt), er.rawimpulsejointset_jointSetFrameX1(this.__wbg_ptr, t, e.__wbg_ptr)
  }
  jointSetFrameX2(t, e) {
    xe(e, xt), er.rawimpulsejointset_jointSetFrameX2(this.__wbg_ptr, t, e.__wbg_ptr)
  }
  jointSetLimits(t, e, r, i) {
    er.rawimpulsejointset_jointSetLimits(this.__wbg_ptr, t, e, r, i)
  }
  jointSetLocalFrame1(t, e, r) {
    xe(e, Lt), xe(r, xt), er.rawimpulsejointset_jointSetLocalFrame1(this.__wbg_ptr, t, e.__wbg_ptr, r.__wbg_ptr)
  }
  jointSetLocalFrame2(t, e, r) {
    xe(e, Lt), xe(r, xt), er.rawimpulsejointset_jointSetLocalFrame2(this.__wbg_ptr, t, e.__wbg_ptr, r.__wbg_ptr)
  }
  jointSetMotorMaxForce(t, e, r) {
    er.rawimpulsejointset_jointSetMotorMaxForce(this.__wbg_ptr, t, e, r)
  }
  jointType(t) {
    return er.rawimpulsejointset_jointType(this.__wbg_ptr, t)
  }
  len() {
    return er.rawimpulsejointset_len(this.__wbg_ptr) >>> 0
  }
  constructor() {
    const t = er.rawimpulsejointset_new();
    return this.__wbg_ptr = t, ee.register(this, this.__wbg_ptr, this), this
  }
  remove(t, e) {
    er.rawimpulsejointset_remove(this.__wbg_ptr, t, e)
  }
};
Symbol.dispose && (dt.prototype[Symbol.dispose] = dt.prototype.free);
var wt = class t {
  static __wrap(e) {
    const r = Object.create(t.prototype);
    return r.__wbg_ptr = e, re.register(r, r.__wbg_ptr, r), r
  }
  __destroy_into_raw() {
    const t = this.__wbg_ptr;
    return this.__wbg_ptr = 0, re.unregister(this), t
  }
  free() {
    const t = this.__destroy_into_raw();
    er.__wbg_rawintegrationparameters_free(t, 0)
  }
  get contact_erp() {
    return er.rawintegrationparameters_contact_erp(this.__wbg_ptr)
  }
  get dt() {
    return er.rawintegrationparameters_dt(this.__wbg_ptr)
  }
  get lengthUnit() {
    return er.rawintegrationparameters_lengthUnit(this.__wbg_ptr)
  }
  get maxCcdSubsteps() {
    return er.rawintegrationparameters_maxCcdSubsteps(this.__wbg_ptr) >>> 0
  }
  constructor() {
    const t = er.rawintegrationparameters_new();
    return this.__wbg_ptr = t, re.register(this, this.__wbg_ptr, this), this
  }
  get normalizedAllowedLinearError() {
    return er.rawintegrationparameters_normalizedAllowedLinearError(this.__wbg_ptr)
  }
  get normalizedPredictionDistance() {
    return er.rawintegrationparameters_normalizedPredictionDistance(this.__wbg_ptr)
  }
  get numInternalPgsIterations() {
    return er.rawintegrationparameters_numInternalPgsIterations(this.__wbg_ptr) >>> 0
  }
  get numSolverIterations() {
    return er.rawintegrationparameters_numSolverIterations(this.__wbg_ptr) >>> 0
  }
  set contact_natural_frequency(t) {
    er.rawintegrationparameters_set_contact_natural_frequency(this.__wbg_ptr, t)
  }
  set dt(t) {
    er.rawintegrationparameters_set_dt(this.__wbg_ptr, t)
  }
  set lengthUnit(t) {
    er.rawintegrationparameters_set_lengthUnit(this.__wbg_ptr, t)
  }
  set maxCcdSubsteps(t) {
    er.rawintegrationparameters_set_maxCcdSubsteps(this.__wbg_ptr, t)
  }
  set normalizedAllowedLinearError(t) {
    er.rawintegrationparameters_set_normalizedAllowedLinearError(this.__wbg_ptr, t)
  }
  set normalizedPredictionDistance(t) {
    er.rawintegrationparameters_set_normalizedPredictionDistance(this.__wbg_ptr, t)
  }
  set numInternalPgsIterations(t) {
    er.rawintegrationparameters_set_numInternalPgsIterations(this.__wbg_ptr, t)
  }
  set numSolverIterations(t) {
    er.rawintegrationparameters_set_numSolverIterations(this.__wbg_ptr, t)
  }
  set softBodiesContactStiffening(t) {
    er.rawintegrationparameters_set_softBodiesContactStiffening(this.__wbg_ptr, t)
  }
  set softBodiesFemLinearTolerance(t) {
    er.rawintegrationparameters_set_softBodiesFemLinearTolerance(this.__wbg_ptr, t)
  }
  set softBodiesFemMaxDenseDofs(t) {
    er.rawintegrationparameters_set_softBodiesFemMaxDenseDofs(this.__wbg_ptr, t)
  }
  set softBodiesFemMaxLinearIterations(t) {
    er.rawintegrationparameters_set_softBodiesFemMaxLinearIterations(this.__wbg_ptr, t)
  }
  set softBodiesMaxExtraSubsteps(t) {
    er.rawintegrationparameters_set_softBodiesMaxExtraSubsteps(this.__wbg_ptr, t)
  }
  set softBodiesRecovery(t) {
    xe(t, jt), er.rawintegrationparameters_set_softBodiesRecovery(this.__wbg_ptr, t.__wbg_ptr)
  }
  set softBodiesResweepStrain(t) {
    er.rawintegrationparameters_set_softBodiesResweepStrain(this.__wbg_ptr, t)
  }
  get softBodiesContactStiffening() {
    return er.rawintegrationparameters_softBodiesContactStiffening(this.__wbg_ptr)
  }
  get softBodiesFemLinearTolerance() {
    return er.rawintegrationparameters_softBodiesFemLinearTolerance(this.__wbg_ptr)
  }
  get softBodiesFemMaxDenseDofs() {
    return er.rawintegrationparameters_softBodiesFemMaxDenseDofs(this.__wbg_ptr) >>> 0
  }
  get softBodiesFemMaxLinearIterations() {
    return er.rawintegrationparameters_softBodiesFemMaxLinearIterations(this.__wbg_ptr) >>> 0
  }
  get softBodiesMaxExtraSubsteps() {
    return er.rawintegrationparameters_softBodiesMaxExtraSubsteps(this.__wbg_ptr) >>> 0
  }
  get softBodiesRecovery() {
    const t = er.rawintegrationparameters_softBodiesRecovery(this.__wbg_ptr);
    return jt.__wrap(t)
  }
  get softBodiesResweepStrain() {
    return er.rawintegrationparameters_softBodiesResweepStrain(this.__wbg_ptr)
  }
};
Symbol.dispose && (wt.prototype[Symbol.dispose] = wt.prototype.free);
var pt = class t {
  static __wrap(e) {
    const r = Object.create(t.prototype);
    return r.__wbg_ptr = e, ie.register(r, r.__wbg_ptr, r), r
  }
  __destroy_into_raw() {
    const t = this.__wbg_ptr;
    return this.__wbg_ptr = 0, ie.unregister(this), t
  }
  free() {
    const t = this.__destroy_into_raw();
    er.__wbg_rawislandmanager_free(t, 0)
  }
  forEachActiveRigidBodyHandle(t) {
    try {
      er.rawislandmanager_forEachActiveRigidBodyHandle(this.__wbg_ptr, Ie(t))
    } finally {
      Ue[Qe++] = void 0
    }
  }
  constructor() {
    const t = er.rawislandmanager_new();
    return this.__wbg_ptr = t, ie.register(this, this.__wbg_ptr, this), this
  }
};
Symbol.dispose && (pt.prototype[Symbol.dispose] = pt.prototype.free);
var ut = Object.freeze({
    LinX: 0,
    0: "LinX",
    LinY: 1,
    1: "LinY",
    LinZ: 2,
    2: "LinZ",
    AngX: 3,
    3: "AngX",
    AngY: 4,
    4: "AngY",
    AngZ: 5,
    5: "AngZ"
  }),
  gt = Object.freeze({
    Revolute: 0,
    0: "Revolute",
    Fixed: 1,
    1: "Fixed",
    Prismatic: 2,
    2: "Prismatic",
    Rope: 3,
    3: "Rope",
    Spring: 4,
    4: "Spring",
    Spherical: 5,
    5: "Spherical",
    Generic: 6,
    6: "Generic"
  }),
  bt = class {
    __destroy_into_raw() {
      const t = this.__wbg_ptr;
      return this.__wbg_ptr = 0, se.unregister(this), t
    }
    free() {
      const t = this.__destroy_into_raw();
      er.__wbg_rawkinematiccharactercontroller_free(t, 0)
    }
    autostepEnabled() {
      return 0 !== er.rawkinematiccharactercontroller_autostepEnabled(this.__wbg_ptr)
    }
    autostepIncludesDynamicBodies() {
      const t = er.rawkinematiccharactercontroller_autostepIncludesDynamicBodies(this.__wbg_ptr);
      return 16777215 === t ? void 0 : 0 !== t
    }
    autostepMaxHeight() {
      const t = er.rawkinematiccharactercontroller_autostepMaxHeight(this.__wbg_ptr);
      return t === Number.MAX_SAFE_INTEGER ? void 0 : t
    }
    autostepMinWidth() {
      const t = er.rawkinematiccharactercontroller_autostepMinWidth(this.__wbg_ptr);
      return t === Number.MAX_SAFE_INTEGER ? void 0 : t
    }
    computeColliderMovement(t, e, r, i, s, n, o, a, _, l, c, h) {
      try {
        xe(e, Q), xe(r, mt), xe(i, At), xe(s, et), xe(o, Lt), er.rawkinematiccharactercontroller_computeColliderMovement(this.__wbg_ptr, t, e.__wbg_ptr, r.__wbg_ptr, i.__wbg_ptr, s.__wbg_ptr, n, o.__wbg_ptr, a, qe(_) ? Number.MAX_SAFE_INTEGER : Math.fround(_), l, qe(c) ? Number.MAX_SAFE_INTEGER : c >>> 0, Ie(h))
      } finally {
        Ue[Qe++] = void 0
      }
    }
    computedCollision(t, e) {
      return xe(e, tt), 0 !== er.rawkinematiccharactercontroller_computedCollision(this.__wbg_ptr, t, e.__wbg_ptr)
    }
    computedGrounded() {
      return 0 !== er.rawkinematiccharactercontroller_computedGrounded(this.__wbg_ptr)
    }
    computedMovement(t) {
      try {
        er.rawkinematiccharactercontroller_computedMovement(this.__wbg_ptr, Ie(t))
      } finally {
        Ue[Qe++] = void 0
      }
    }
    disableAutostep() {
      er.rawkinematiccharactercontroller_disableAutostep(this.__wbg_ptr)
    }
    disableSnapToGround() {
      er.rawkinematiccharactercontroller_disableSnapToGround(this.__wbg_ptr)
    }
    enableAutostep(t, e, r) {
      er.rawkinematiccharactercontroller_enableAutostep(this.__wbg_ptr, t, e, r)
    }
    enableSnapToGround(t) {
      er.rawkinematiccharactercontroller_enableSnapToGround(this.__wbg_ptr, t)
    }
    maxSlopeClimbAngle() {
      return er.rawkinematiccharactercontroller_maxSlopeClimbAngle(this.__wbg_ptr)
    }
    minSlopeSlideAngle() {
      return er.rawkinematiccharactercontroller_minSlopeSlideAngle(this.__wbg_ptr)
    }
    constructor(t) {
      const e = er.rawkinematiccharactercontroller_new(t);
      return this.__wbg_ptr = e, se.register(this, this.__wbg_ptr, this), this
    }
    normalNudgeFactor() {
      return er.rawkinematiccharactercontroller_normalNudgeFactor(this.__wbg_ptr)
    }
    numComputedCollisions() {
      return er.rawkinematiccharactercontroller_numComputedCollisions(this.__wbg_ptr) >>> 0
    }
    offset() {
      return er.rawkinematiccharactercontroller_offset(this.__wbg_ptr)
    }
    setMaxSlopeClimbAngle(t) {
      er.rawkinematiccharactercontroller_setMaxSlopeClimbAngle(this.__wbg_ptr, t)
    }
    setMinSlopeSlideAngle(t) {
      er.rawkinematiccharactercontroller_setMinSlopeSlideAngle(this.__wbg_ptr, t)
    }
    setNormalNudgeFactor(t) {
      er.rawkinematiccharactercontroller_setNormalNudgeFactor(this.__wbg_ptr, t)
    }
    setOffset(t) {
      er.rawkinematiccharactercontroller_setOffset(this.__wbg_ptr, t)
    }
    setSlideEnabled(t) {
      er.rawkinematiccharactercontroller_setSlideEnabled(this.__wbg_ptr, t)
    }
    setUp(t) {
      xe(t, Lt), er.rawkinematiccharactercontroller_setUp(this.__wbg_ptr, t.__wbg_ptr)
    }
    slideEnabled() {
      return 0 !== er.rawkinematiccharactercontroller_slideEnabled(this.__wbg_ptr)
    }
    snapToGroundDistance() {
      const t = er.rawkinematiccharactercontroller_snapToGroundDistance(this.__wbg_ptr);
      return t === Number.MAX_SAFE_INTEGER ? void 0 : t
    }
    snapToGroundEnabled() {
      return 0 !== er.rawkinematiccharactercontroller_snapToGroundEnabled(this.__wbg_ptr)
    }
    up() {
      const t = er.rawkinematiccharactercontroller_up(this.__wbg_ptr);
      return Lt.__wrap(t)
    }
  };
Symbol.dispose && (bt.prototype[Symbol.dispose] = bt.prototype.free), Object.freeze({
  AccelerationBased: 0,
  0: "AccelerationBased",
  ForceBased: 1,
  1: "ForceBased"
});
var ft = class t {
  static __wrap(e) {
    const r = Object.create(t.prototype);
    return r.__wbg_ptr = e, ne.register(r, r.__wbg_ptr, r), r
  }
  __destroy_into_raw() {
    const t = this.__wbg_ptr;
    return this.__wbg_ptr = 0, ne.unregister(this), t
  }
  free() {
    const t = this.__destroy_into_raw();
    er.__wbg_rawmultibodyjointset_free(t, 0)
  }
  contains(t) {
    return 0 !== er.rawmultibodyjointset_contains(this.__wbg_ptr, t)
  }
  createJoint(t, e, r, i) {
    return xe(t, ht), er.rawmultibodyjointset_createJoint(this.__wbg_ptr, t.__wbg_ptr, e, r, i)
  }
  forEachJointAttachedToRigidBody(t, e) {
    try {
      er.rawmultibodyjointset_forEachJointAttachedToRigidBody(this.__wbg_ptr, t, Ie(e))
    } finally {
      Ue[Qe++] = void 0
    }
  }
  forEachJointHandle(t) {
    try {
      er.rawmultibodyjointset_forEachJointHandle(this.__wbg_ptr, Ie(t))
    } finally {
      Ue[Qe++] = void 0
    }
  }
  jointAnchor1(t) {
    const e = er.rawmultibodyjointset_jointAnchor1(this.__wbg_ptr, t);
    return Lt.__wrap(e)
  }
  jointAnchor2(t) {
    const e = er.rawmultibodyjointset_jointAnchor2(this.__wbg_ptr, t);
    return Lt.__wrap(e)
  }
  jointContactsEnabled(t) {
    return 0 !== er.rawmultibodyjointset_jointContactsEnabled(this.__wbg_ptr, t)
  }
  jointFrameX1(t) {
    const e = er.rawmultibodyjointset_jointFrameX1(this.__wbg_ptr, t);
    return xt.__wrap(e)
  }
  jointFrameX2(t) {
    const e = er.rawmultibodyjointset_jointFrameX2(this.__wbg_ptr, t);
    return xt.__wrap(e)
  }
  jointLimitsEnabled(t, e) {
    return 0 !== er.rawmultibodyjointset_jointLimitsEnabled(this.__wbg_ptr, t, e)
  }
  jointLimitsMax(t, e) {
    return er.rawmultibodyjointset_jointLimitsMax(this.__wbg_ptr, t, e)
  }
  jointLimitsMin(t, e) {
    return er.rawmultibodyjointset_jointLimitsMin(this.__wbg_ptr, t, e)
  }
  jointSetContactsEnabled(t, e) {
    er.rawmultibodyjointset_jointSetContactsEnabled(this.__wbg_ptr, t, e)
  }
  jointType(t) {
    return er.rawmultibodyjointset_jointType(this.__wbg_ptr, t)
  }
  constructor() {
    const t = er.rawmultibodyjointset_new();
    return this.__wbg_ptr = t, ne.register(this, this.__wbg_ptr, this), this
  }
  remove(t, e) {
    er.rawmultibodyjointset_remove(this.__wbg_ptr, t, e)
  }
};
Symbol.dispose && (ft.prototype[Symbol.dispose] = ft.prototype.free);
var mt = class t {
  static __wrap(e) {
    const r = Object.create(t.prototype);
    return r.__wbg_ptr = e, oe.register(r, r.__wbg_ptr, r), r
  }
  __destroy_into_raw() {
    const t = this.__wbg_ptr;
    return this.__wbg_ptr = 0, oe.unregister(this), t
  }
  free() {
    const t = this.__destroy_into_raw();
    er.__wbg_rawnarrowphase_free(t, 0)
  }
  contact_pair(t, e) {
    const r = er.rawnarrowphase_contact_pair(this.__wbg_ptr, t, e);
    return 0 === r ? void 0 : nt.__wrap(r)
  }
  contact_pairs_with(t, e) {
    er.rawnarrowphase_contact_pairs_with(this.__wbg_ptr, t, Ae(e))
  }
  intersection_pair(t, e) {
    return 0 !== er.rawnarrowphase_intersection_pair(this.__wbg_ptr, t, e)
  }
  intersection_pairs_with(t, e) {
    er.rawnarrowphase_intersection_pairs_with(this.__wbg_ptr, t, Ae(e))
  }
  constructor() {
    const t = er.rawnarrowphase_new();
    return this.__wbg_ptr = t, oe.register(this, this.__wbg_ptr, this), this
  }
};
Symbol.dispose && (mt.prototype[Symbol.dispose] = mt.prototype.free);
var yt = class {
  __destroy_into_raw() {
    const t = this.__wbg_ptr;
    return this.__wbg_ptr = 0, ae.unregister(this), t
  }
  free() {
    const t = this.__destroy_into_raw();
    er.__wbg_rawphysicspipeline_free(t, 0)
  }
  is_profiler_enabled() {
    return 0 !== er.rawphysicspipeline_is_profiler_enabled(this.__wbg_ptr)
  }
  constructor() {
    const t = er.rawphysicspipeline_new();
    return this.__wbg_ptr = t, ae.register(this, this.__wbg_ptr, this), this
  }
  set_profiler_enabled(t) {
    er.rawphysicspipeline_set_profiler_enabled(this.__wbg_ptr, t)
  }
  stepWithEvents(t, e, r, i, s, n, o, a, _, l, c, h, d, w, p) {
    xe(t, Lt), xe(e, wt), xe(r, pt), xe(i, Q), xe(s, mt), xe(n, At), xe(o, et), xe(a, kt), xe(_, dt), xe(l, ft), xe(c, $), xe(h, ct), er.rawphysicspipeline_stepWithEvents(this.__wbg_ptr, t.__wbg_ptr, e.__wbg_ptr, r.__wbg_ptr, i.__wbg_ptr, s.__wbg_ptr, n.__wbg_ptr, o.__wbg_ptr, a.__wbg_ptr, _.__wbg_ptr, l.__wbg_ptr, c.__wbg_ptr, h.__wbg_ptr, Ae(d), Ae(w), Ae(p))
  }
  step(t, e, r, i, s, n, o, a, _, l, c) {
    xe(t, Lt), xe(e, wt), xe(r, pt), xe(i, Q), xe(s, mt), xe(n, At), xe(o, et), xe(a, kt), xe(_, dt), xe(l, ft), xe(c, $), er.rawphysicspipeline_step(this.__wbg_ptr, t.__wbg_ptr, e.__wbg_ptr, r.__wbg_ptr, i.__wbg_ptr, s.__wbg_ptr, n.__wbg_ptr, o.__wbg_ptr, a.__wbg_ptr, _.__wbg_ptr, l.__wbg_ptr, c.__wbg_ptr)
  }
  timing_broad_phase() {
    return er.rawphysicspipeline_timing_broad_phase(this.__wbg_ptr)
  }
  timing_ccd() {
    return er.rawphysicspipeline_timing_ccd(this.__wbg_ptr)
  }
  timing_ccd_broad_phase() {
    return er.rawphysicspipeline_timing_ccd_broad_phase(this.__wbg_ptr)
  }
  timing_ccd_narrow_phase() {
    return er.rawphysicspipeline_timing_ccd_narrow_phase(this.__wbg_ptr)
  }
  timing_ccd_solver() {
    return er.rawphysicspipeline_timing_ccd_solver(this.__wbg_ptr)
  }
  timing_ccd_toi_computation() {
    return er.rawphysicspipeline_timing_ccd_toi_computation(this.__wbg_ptr)
  }
  timing_collision_detection() {
    return er.rawphysicspipeline_timing_collision_detection(this.__wbg_ptr)
  }
  timing_island_construction() {
    return er.rawphysicspipeline_timing_island_construction(this.__wbg_ptr)
  }
  timing_narrow_phase() {
    return er.rawphysicspipeline_timing_narrow_phase(this.__wbg_ptr)
  }
  timing_solver() {
    return er.rawphysicspipeline_timing_solver(this.__wbg_ptr)
  }
  timing_step() {
    return er.rawphysicspipeline_timing_step(this.__wbg_ptr)
  }
  timing_user_changes() {
    return er.rawphysicspipeline_timing_user_changes(this.__wbg_ptr)
  }
  timing_velocity_assembly() {
    return er.rawphysicspipeline_timing_velocity_assembly(this.__wbg_ptr)
  }
  timing_velocity_resolution() {
    return er.rawphysicspipeline_timing_velocity_resolution(this.__wbg_ptr)
  }
  timing_velocity_update() {
    return er.rawphysicspipeline_timing_velocity_update(this.__wbg_ptr)
  }
  timing_velocity_writeback() {
    return er.rawphysicspipeline_timing_velocity_writeback(this.__wbg_ptr)
  }
};
Symbol.dispose && (yt.prototype[Symbol.dispose] = yt.prototype.free);
var St = class {
  __destroy_into_raw() {
    const t = this.__wbg_ptr;
    return this.__wbg_ptr = 0, _e.unregister(this), t
  }
  free() {
    const t = this.__destroy_into_raw();
    er.__wbg_rawpidcontroller_free(t, 0)
  }
  angular_correction(t, e, r, i, s, n) {
    try {
      xe(e, At), xe(i, xt), xe(s, Lt), er.rawpidcontroller_angular_correction(this.__wbg_ptr, t, e.__wbg_ptr, r, i.__wbg_ptr, s.__wbg_ptr, Ie(n))
    } finally {
      Ue[Qe++] = void 0
    }
  }
  apply_angular_correction(t, e, r, i, s) {
    xe(e, At), xe(i, xt), xe(s, Lt), er.rawpidcontroller_apply_angular_correction(this.__wbg_ptr, t, e.__wbg_ptr, r, i.__wbg_ptr, s.__wbg_ptr)
  }
  apply_linear_correction(t, e, r, i, s) {
    xe(e, At), xe(i, Lt), xe(s, Lt), er.rawpidcontroller_apply_linear_correction(this.__wbg_ptr, t, e.__wbg_ptr, r, i.__wbg_ptr, s.__wbg_ptr)
  }
  linear_correction(t, e, r, i, s, n) {
    try {
      xe(e, At), xe(i, Lt), xe(s, Lt), er.rawpidcontroller_linear_correction(this.__wbg_ptr, t, e.__wbg_ptr, r, i.__wbg_ptr, s.__wbg_ptr, Ie(n))
    } finally {
      Ue[Qe++] = void 0
    }
  }
  constructor(t, e, r, i) {
    const s = er.rawpidcontroller_new(t, e, r, i);
    return this.__wbg_ptr = s, _e.register(this, this.__wbg_ptr, this), this
  }
  reset_integrals() {
    er.rawpidcontroller_reset_integrals(this.__wbg_ptr)
  }
  set_axes_mask(t) {
    er.rawpidcontroller_set_axes_mask(this.__wbg_ptr, t)
  }
  set_kd(t, e) {
    er.rawpidcontroller_set_kd(this.__wbg_ptr, t, e)
  }
  set_ki(t, e) {
    er.rawpidcontroller_set_ki(this.__wbg_ptr, t, e)
  }
  set_kp(t, e) {
    er.rawpidcontroller_set_kp(this.__wbg_ptr, t, e)
  }
};
Symbol.dispose && (St.prototype[Symbol.dispose] = St.prototype.free);
var vt = class t {
  static __wrap(e) {
    const r = Object.create(t.prototype);
    return r.__wbg_ptr = e, le.register(r, r.__wbg_ptr, r), r
  }
  __destroy_into_raw() {
    const t = this.__wbg_ptr;
    return this.__wbg_ptr = 0, le.unregister(this), t
  }
  free() {
    const t = this.__destroy_into_raw();
    er.__wbg_rawpointcolliderprojection_free(t, 0)
  }
  colliderHandle() {
    return er.rawpointcolliderprojection_colliderHandle(this.__wbg_ptr)
  }
  featureId() {
    const t = er.rawpointcolliderprojection_featureId(this.__wbg_ptr);
    return t === Number.MAX_SAFE_INTEGER ? void 0 : t
  }
  featureType() {
    return er.rawpointcolliderprojection_featureType(this.__wbg_ptr)
  }
  isInside() {
    return 0 !== er.rawpointcolliderprojection_isInside(this.__wbg_ptr)
  }
  point(t) {
    try {
      er.rawpointcolliderprojection_point(this.__wbg_ptr, Ie(t))
    } finally {
      Ue[Qe++] = void 0
    }
  }
};
Symbol.dispose && (vt.prototype[Symbol.dispose] = vt.prototype.free);
var Rt = class t {
  static __wrap(e) {
    const r = Object.create(t.prototype);
    return r.__wbg_ptr = e, ce.register(r, r.__wbg_ptr, r), r
  }
  __destroy_into_raw() {
    const t = this.__wbg_ptr;
    return this.__wbg_ptr = 0, ce.unregister(this), t
  }
  free() {
    const t = this.__destroy_into_raw();
    er.__wbg_rawpointprojection_free(t, 0)
  }
  isInside() {
    return 0 !== er.rawpointprojection_isInside(this.__wbg_ptr)
  }
  point(t) {
    try {
      er.rawpointprojection_point(this.__wbg_ptr, Ie(t))
    } finally {
      Ue[Qe++] = void 0
    }
  }
};
Symbol.dispose && (Rt.prototype[Symbol.dispose] = Rt.prototype.free);
var Ct = class t {
  static __wrap(e) {
    const r = Object.create(t.prototype);
    return r.__wbg_ptr = e, he.register(r, r.__wbg_ptr, r), r
  }
  __destroy_into_raw() {
    const t = this.__wbg_ptr;
    return this.__wbg_ptr = 0, he.unregister(this), t
  }
  free() {
    const t = this.__destroy_into_raw();
    er.__wbg_rawraycolliderhit_free(t, 0)
  }
  colliderHandle() {
    return er.rawraycolliderhit_colliderHandle(this.__wbg_ptr)
  }
  timeOfImpact() {
    return er.rawraycolliderhit_timeOfImpact(this.__wbg_ptr)
  }
};
Symbol.dispose && (Ct.prototype[Symbol.dispose] = Ct.prototype.free);
var Et = class t {
  static __wrap(e) {
    const r = Object.create(t.prototype);
    return r.__wbg_ptr = e, de.register(r, r.__wbg_ptr, r), r
  }
  __destroy_into_raw() {
    const t = this.__wbg_ptr;
    return this.__wbg_ptr = 0, de.unregister(this), t
  }
  free() {
    const t = this.__destroy_into_raw();
    er.__wbg_rawraycolliderintersection_free(t, 0)
  }
  colliderHandle() {
    return er.rawraycolliderintersection_colliderHandle(this.__wbg_ptr)
  }
  featureId() {
    const t = er.rawraycolliderintersection_featureId(this.__wbg_ptr);
    return t === Number.MAX_SAFE_INTEGER ? void 0 : t
  }
  featureType() {
    return er.rawraycolliderintersection_featureType(this.__wbg_ptr)
  }
  normal(t) {
    try {
      er.rawraycolliderintersection_normal(this.__wbg_ptr, Ie(t))
    } finally {
      Ue[Qe++] = void 0
    }
  }
  time_of_impact() {
    return er.rawraycolliderintersection_time_of_impact(this.__wbg_ptr)
  }
};
Symbol.dispose && (Et.prototype[Symbol.dispose] = Et.prototype.free);
var Pt = class t {
  static __wrap(e) {
    const r = Object.create(t.prototype);
    return r.__wbg_ptr = e, we.register(r, r.__wbg_ptr, r), r
  }
  __destroy_into_raw() {
    const t = this.__wbg_ptr;
    return this.__wbg_ptr = 0, we.unregister(this), t
  }
  free() {
    const t = this.__destroy_into_raw();
    er.__wbg_rawrayintersection_free(t, 0)
  }
  featureId() {
    const t = er.rawrayintersection_featureId(this.__wbg_ptr);
    return t === Number.MAX_SAFE_INTEGER ? void 0 : t
  }
  featureType() {
    return er.rawrayintersection_featureType(this.__wbg_ptr)
  }
  normal(t) {
    try {
      er.rawrayintersection_normal(this.__wbg_ptr, Ie(t))
    } finally {
      Ue[Qe++] = void 0
    }
  }
  time_of_impact() {
    return er.rawrayintersection_time_of_impact(this.__wbg_ptr)
  }
};
Symbol.dispose && (Pt.prototype[Symbol.dispose] = Pt.prototype.free);
var At = class t {
  static __wrap(e) {
    const r = Object.create(t.prototype);
    return r.__wbg_ptr = e, pe.register(r, r.__wbg_ptr, r), r
  }
  __destroy_into_raw() {
    const t = this.__wbg_ptr;
    return this.__wbg_ptr = 0, pe.unregister(this), t
  }
  free() {
    const t = this.__destroy_into_raw();
    er.__wbg_rawrigidbodyset_free(t, 0)
  }
  contains(t) {
    return 0 !== er.rawrigidbodyset_contains(this.__wbg_ptr, t)
  }
  createRigidBody(t, e, r, i, s, n, o, a, _, l, c, h, d, w, p, u, g, b, f, m, y, S, v, R, C, E, P) {
    return xe(e, Lt), xe(r, xt), xe(o, Lt), xe(a, Lt), xe(_, Lt), xe(l, Lt), xe(c, xt), er.rawrigidbodyset_createRigidBody(this.__wbg_ptr, t, e.__wbg_ptr, r.__wbg_ptr, i, s, n, o.__wbg_ptr, a.__wbg_ptr, _.__wbg_ptr, l.__wbg_ptr, c.__wbg_ptr, h, d, w, p, u, g, b, f, m, y, S, v, R, C, E, P)
  }
  forEachRigidBodyHandle(t) {
    try {
      er.rawrigidbodyset_forEachRigidBodyHandle(this.__wbg_ptr, Ie(t))
    } finally {
      Ue[Qe++] = void 0
    }
  }
  len() {
    return er.rawrigidbodyset_len(this.__wbg_ptr) >>> 0
  }
  constructor() {
    const t = er.rawrigidbodyset_new();
    return this.__wbg_ptr = t, pe.register(this, this.__wbg_ptr, this), this
  }
  propagateModifiedBodyPositionsToColliders(t) {
    xe(t, et), er.rawrigidbodyset_propagateModifiedBodyPositionsToColliders(this.__wbg_ptr, t.__wbg_ptr)
  }
  rbAddForceAtPoint(t, e, r, i) {
    xe(e, Lt), xe(r, Lt), er.rawrigidbodyset_rbAddForceAtPoint(this.__wbg_ptr, t, e.__wbg_ptr, r.__wbg_ptr, i)
  }
  rbAddForce(t, e, r) {
    xe(e, Lt), er.rawrigidbodyset_rbAddForce(this.__wbg_ptr, t, e.__wbg_ptr, r)
  }
  rbAddTorque(t, e, r) {
    xe(e, Lt), er.rawrigidbodyset_rbAddTorque(this.__wbg_ptr, t, e.__wbg_ptr, r)
  }
  rbAdditionalPgsIterations(t) {
    return er.rawrigidbodyset_rbAdditionalPgsIterations(this.__wbg_ptr, t) >>> 0
  }
  rbAdditionalSolverIterations(t) {
    return er.rawrigidbodyset_rbAdditionalSolverIterations(this.__wbg_ptr, t) >>> 0
  }
  rbAngularDamping(t) {
    return er.rawrigidbodyset_rbAngularDamping(this.__wbg_ptr, t)
  }
  rbAngvel(t, e) {
    try {
      er.rawrigidbodyset_rbAngvel(this.__wbg_ptr, t, Ie(e))
    } finally {
      Ue[Qe++] = void 0
    }
  }
  rbApplyImpulseAtPoint(t, e, r, i) {
    xe(e, Lt), xe(r, Lt), er.rawrigidbodyset_rbApplyImpulseAtPoint(this.__wbg_ptr, t, e.__wbg_ptr, r.__wbg_ptr, i)
  }
  rbApplyImpulse(t, e, r) {
    xe(e, Lt), er.rawrigidbodyset_rbApplyImpulse(this.__wbg_ptr, t, e.__wbg_ptr, r)
  }
  rbApplyTorqueImpulse(t, e, r) {
    xe(e, Lt), er.rawrigidbodyset_rbApplyTorqueImpulse(this.__wbg_ptr, t, e.__wbg_ptr, r)
  }
  rbBodyType(t) {
    return er.rawrigidbodyset_rbBodyType(this.__wbg_ptr, t)
  }
  rbCollider(t, e) {
    return er.rawrigidbodyset_rbCollider(this.__wbg_ptr, t, e)
  }
  rbDominanceGroup(t) {
    return er.rawrigidbodyset_rbDominanceGroup(this.__wbg_ptr, t)
  }
  rbEffectiveAngularInertia(t, e) {
    try {
      er.rawrigidbodyset_rbEffectiveAngularInertia(this.__wbg_ptr, t, Ie(e))
    } finally {
      Ue[Qe++] = void 0
    }
  }
  rbEffectiveInvMass(t, e) {
    try {
      er.rawrigidbodyset_rbEffectiveInvMass(this.__wbg_ptr, t, Ie(e))
    } finally {
      Ue[Qe++] = void 0
    }
  }
  rbEffectiveWorldInvInertia(t, e) {
    try {
      er.rawrigidbodyset_rbEffectiveWorldInvInertia(this.__wbg_ptr, t, Ie(e))
    } finally {
      Ue[Qe++] = void 0
    }
  }
  rbEnableCcd(t, e) {
    er.rawrigidbodyset_rbEnableCcd(this.__wbg_ptr, t, e)
  }
  rbGravityScale(t) {
    return er.rawrigidbodyset_rbGravityScale(this.__wbg_ptr, t)
  }
  rbInvMass(t) {
    return er.rawrigidbodyset_rbInvMass(this.__wbg_ptr, t)
  }
  rbInvPrincipalInertia(t, e) {
    try {
      er.rawrigidbodyset_rbInvPrincipalInertia(this.__wbg_ptr, t, Ie(e))
    } finally {
      Ue[Qe++] = void 0
    }
  }
  rbIsCcdEnabled(t) {
    return 0 !== er.rawrigidbodyset_rbIsCcdEnabled(this.__wbg_ptr, t)
  }
  rbIsDynamic(t) {
    return 0 !== er.rawrigidbodyset_rbIsDynamic(this.__wbg_ptr, t)
  }
  rbIsEnabled(t) {
    return 0 !== er.rawrigidbodyset_rbIsEnabled(this.__wbg_ptr, t)
  }
  rbIsFixed(t) {
    return 0 !== er.rawrigidbodyset_rbIsFixed(this.__wbg_ptr, t)
  }
  rbIsKinematic(t) {
    return 0 !== er.rawrigidbodyset_rbIsKinematic(this.__wbg_ptr, t)
  }
  rbIsMoving(t) {
    return 0 !== er.rawrigidbodyset_rbIsMoving(this.__wbg_ptr, t)
  }
  rbIsSleeping(t) {
    return 0 !== er.rawrigidbodyset_rbIsSleeping(this.__wbg_ptr, t)
  }
  rbIsSoftFrame(t) {
    return 0 !== er.rawrigidbodyset_rbIsSoftFrame(this.__wbg_ptr, t)
  }
  rbLinearDamping(t) {
    return er.rawrigidbodyset_rbLinearDamping(this.__wbg_ptr, t)
  }
  rbLinvel(t, e) {
    try {
      er.rawrigidbodyset_rbLinvel(this.__wbg_ptr, t, Ie(e))
    } finally {
      Ue[Qe++] = void 0
    }
  }
  rbLocalCom(t, e) {
    try {
      er.rawrigidbodyset_rbLocalCom(this.__wbg_ptr, t, Ie(e))
    } finally {
      Ue[Qe++] = void 0
    }
  }
  rbLockRotations(t, e, r) {
    er.rawrigidbodyset_rbLockRotations(this.__wbg_ptr, t, e, r)
  }
  rbLockTranslations(t, e, r) {
    er.rawrigidbodyset_rbLockTranslations(this.__wbg_ptr, t, e, r)
  }
  rbMass(t) {
    return er.rawrigidbodyset_rbMass(this.__wbg_ptr, t)
  }
  rbNextRotation(t, e) {
    try {
      er.rawrigidbodyset_rbNextRotation(this.__wbg_ptr, t, Ie(e))
    } finally {
      Ue[Qe++] = void 0
    }
  }
  rbNextTranslation(t, e) {
    try {
      er.rawrigidbodyset_rbNextTranslation(this.__wbg_ptr, t, Ie(e))
    } finally {
      Ue[Qe++] = void 0
    }
  }
  rbNumColliders(t) {
    return er.rawrigidbodyset_rbNumColliders(this.__wbg_ptr, t) >>> 0
  }
  rbPrincipalInertiaLocalFrame(t, e) {
    try {
      er.rawrigidbodyset_rbPrincipalInertiaLocalFrame(this.__wbg_ptr, t, Ie(e))
    } finally {
      Ue[Qe++] = void 0
    }
  }
  rbPrincipalInertia(t, e) {
    try {
      er.rawrigidbodyset_rbPrincipalInertia(this.__wbg_ptr, t, Ie(e))
    } finally {
      Ue[Qe++] = void 0
    }
  }
  rbRecomputeMassPropertiesFromColliders(t, e) {
    xe(e, et), er.rawrigidbodyset_rbRecomputeMassPropertiesFromColliders(this.__wbg_ptr, t, e.__wbg_ptr)
  }
  rbResetForces(t, e) {
    er.rawrigidbodyset_rbResetForces(this.__wbg_ptr, t, e)
  }
  rbResetTorques(t, e) {
    er.rawrigidbodyset_rbResetTorques(this.__wbg_ptr, t, e)
  }
  rbRotation(t, e) {
    try {
      er.rawrigidbodyset_rbRotation(this.__wbg_ptr, t, Ie(e))
    } finally {
      Ue[Qe++] = void 0
    }
  }
  rbSetAdditionalMassProperties(t, e, r, i, s, n) {
    xe(r, Lt), xe(i, Lt), xe(s, xt), er.rawrigidbodyset_rbSetAdditionalMassProperties(this.__wbg_ptr, t, e, r.__wbg_ptr, i.__wbg_ptr, s.__wbg_ptr, n)
  }
  rbSetAdditionalMass(t, e, r) {
    er.rawrigidbodyset_rbSetAdditionalMass(this.__wbg_ptr, t, e, r)
  }
  rbSetAdditionalPgsIterations(t, e) {
    er.rawrigidbodyset_rbSetAdditionalPgsIterations(this.__wbg_ptr, t, e)
  }
  rbSetAdditionalSolverIterations(t, e) {
    er.rawrigidbodyset_rbSetAdditionalSolverIterations(this.__wbg_ptr, t, e)
  }
  rbSetAngularDamping(t, e) {
    er.rawrigidbodyset_rbSetAngularDamping(this.__wbg_ptr, t, e)
  }
  rbSetAngvel(t, e, r) {
    xe(e, Lt), er.rawrigidbodyset_rbSetAngvel(this.__wbg_ptr, t, e.__wbg_ptr, r)
  }
  rbSetBodyType(t, e, r) {
    er.rawrigidbodyset_rbSetBodyType(this.__wbg_ptr, t, e, r)
  }
  rbSetDominanceGroup(t, e) {
    er.rawrigidbodyset_rbSetDominanceGroup(this.__wbg_ptr, t, e)
  }
  rbSetEnabledRotations(t, e, r, i, s) {
    er.rawrigidbodyset_rbSetEnabledRotations(this.__wbg_ptr, t, e, r, i, s)
  }
  rbSetEnabledTranslations(t, e, r, i, s) {
    er.rawrigidbodyset_rbSetEnabledTranslations(this.__wbg_ptr, t, e, r, i, s)
  }
  rbSetEnabled(t, e) {
    er.rawrigidbodyset_rbSetEnabled(this.__wbg_ptr, t, e)
  }
  rbSetGravityScale(t, e, r) {
    er.rawrigidbodyset_rbSetGravityScale(this.__wbg_ptr, t, e, r)
  }
  rbSetLinearDamping(t, e) {
    er.rawrigidbodyset_rbSetLinearDamping(this.__wbg_ptr, t, e)
  }
  rbSetLinvel(t, e, r) {
    xe(e, Lt), er.rawrigidbodyset_rbSetLinvel(this.__wbg_ptr, t, e.__wbg_ptr, r)
  }
  rbSetNextKinematicRotation(t, e, r, i, s) {
    er.rawrigidbodyset_rbSetNextKinematicRotation(this.__wbg_ptr, t, e, r, i, s)
  }
  rbSetNextKinematicTranslation(t, e, r, i) {
    er.rawrigidbodyset_rbSetNextKinematicTranslation(this.__wbg_ptr, t, e, r, i)
  }
  rbSetRotation(t, e, r, i, s, n) {
    er.rawrigidbodyset_rbSetRotation(this.__wbg_ptr, t, e, r, i, s, n)
  }
  rbSetSoftCcdPrediction(t, e) {
    er.rawrigidbodyset_rbSetSoftCcdPrediction(this.__wbg_ptr, t, e)
  }
  rbSetTranslation(t, e, r, i, s) {
    er.rawrigidbodyset_rbSetTranslation(this.__wbg_ptr, t, e, r, i, s)
  }
  rbSetUserData(t, e) {
    er.rawrigidbodyset_rbSetUserData(this.__wbg_ptr, t, e)
  }
  rbSleep(t) {
    er.rawrigidbodyset_rbSleep(this.__wbg_ptr, t)
  }
  rbSoftBody(t) {
    try {
      const i = er.__wbindgen_add_to_stack_pointer(-16);
      er.rawrigidbodyset_rbSoftBody(i, this.__wbg_ptr, t);
      var e = Ne().getInt32(i + 0, !0),
        r = Ne().getFloat64(i + 8, !0);
      return 0 === e ? void 0 : r
    } finally {
      er.__wbindgen_add_to_stack_pointer(16)
    }
  }
  rbSoftCcdPrediction(t) {
    return er.rawrigidbodyset_rbSoftCcdPrediction(this.__wbg_ptr, t)
  }
  rbSoftCluster(t) {
    const e = er.rawrigidbodyset_rbSoftCluster(this.__wbg_ptr, t);
    return e === Number.MAX_SAFE_INTEGER ? void 0 : e
  }
  rbTranslation(t, e) {
    try {
      er.rawrigidbodyset_rbTranslation(this.__wbg_ptr, t, Ie(e))
    } finally {
      Ue[Qe++] = void 0
    }
  }
  rbUserData(t) {
    return er.rawrigidbodyset_rbUserData(this.__wbg_ptr, t) >>> 0
  }
  rbUserForce(t, e) {
    try {
      er.rawrigidbodyset_rbUserForce(this.__wbg_ptr, t, Ie(e))
    } finally {
      Ue[Qe++] = void 0
    }
  }
  rbUserTorque(t, e) {
    try {
      er.rawrigidbodyset_rbUserTorque(this.__wbg_ptr, t, Ie(e))
    } finally {
      Ue[Qe++] = void 0
    }
  }
  rbVelocityAtPoint(t, e, r) {
    try {
      xe(e, Lt), er.rawrigidbodyset_rbVelocityAtPoint(this.__wbg_ptr, t, e.__wbg_ptr, Ie(r))
    } finally {
      Ue[Qe++] = void 0
    }
  }
  rbWakeUp(t) {
    er.rawrigidbodyset_rbWakeUp(this.__wbg_ptr, t)
  }
  rbWorldCom(t, e) {
    try {
      er.rawrigidbodyset_rbWorldCom(this.__wbg_ptr, t, Ie(e))
    } finally {
      Ue[Qe++] = void 0
    }
  }
  remove(t, e, r, i, s, n) {
    xe(e, pt), xe(r, et), xe(i, kt), xe(s, dt), xe(n, ft), er.rawrigidbodyset_remove(this.__wbg_ptr, t, e.__wbg_ptr, r.__wbg_ptr, i.__wbg_ptr, s.__wbg_ptr, n.__wbg_ptr)
  }
};
Symbol.dispose && (At.prototype[Symbol.dispose] = At.prototype.free), Object.freeze({
  Dynamic: 0,
  0: "Dynamic",
  Fixed: 1,
  1: "Fixed",
  KinematicPositionBased: 2,
  2: "KinematicPositionBased",
  KinematicVelocityBased: 3,
  3: "KinematicVelocityBased",
  SoftFrame: 4,
  4: "SoftFrame"
});
var xt = class t {
  static __wrap(e) {
    const r = Object.create(t.prototype);
    return r.__wbg_ptr = e, ue.register(r, r.__wbg_ptr, r), r
  }
  __destroy_into_raw() {
    const t = this.__wbg_ptr;
    return this.__wbg_ptr = 0, ue.unregister(this), t
  }
  free() {
    const t = this.__destroy_into_raw();
    er.__wbg_rawrotation_free(t, 0)
  }
  static identity() {
    const e = er.rawrotation_identity();
    return t.__wrap(e)
  }
  constructor(t, e, r, i) {
    const s = er.rawrotation_new(t, e, r, i);
    return this.__wbg_ptr = s, ue.register(this, this.__wbg_ptr, this), this
  }
  get w() {
    return er.rawrotation_w(this.__wbg_ptr)
  }
  get x() {
    return er.rawrotation_x(this.__wbg_ptr)
  }
  get y() {
    return er.rawrotation_y(this.__wbg_ptr)
  }
  get z() {
    return er.rawrotation_z(this.__wbg_ptr)
  }
};
Symbol.dispose && (xt.prototype[Symbol.dispose] = xt.prototype.free);
var It = class {
  __destroy_into_raw() {
    const t = this.__wbg_ptr;
    return this.__wbg_ptr = 0, ge.unregister(this), t
  }
  free() {
    const t = this.__destroy_into_raw();
    er.__wbg_rawserializationpipeline_free(t, 0)
  }
  deserializeAll(t) {
    const e = er.rawserializationpipeline_deserializeAll(this.__wbg_ptr, Ae(t));
    return 0 === e ? void 0 : _t.__wrap(e)
  }
  constructor() {
    const t = er.rawserializationpipeline_new();
    return this.__wbg_ptr = t, ge.register(this, this.__wbg_ptr, this), this
  }
  serializeAll(t, e, r, i, s, n, o, a, _, l) {
    return xe(t, Lt), xe(e, wt), xe(r, pt), xe(i, Q), xe(s, mt), xe(n, At), xe(o, et), xe(a, kt), xe(_, dt), xe(l, ft), $e(er.rawserializationpipeline_serializeAll(this.__wbg_ptr, t.__wbg_ptr, e.__wbg_ptr, r.__wbg_ptr, i.__wbg_ptr, s.__wbg_ptr, n.__wbg_ptr, o.__wbg_ptr, a.__wbg_ptr, _.__wbg_ptr, l.__wbg_ptr))
  }
};
Symbol.dispose && (It.prototype[Symbol.dispose] = It.prototype.free);
var Mt = class t {
  static __wrap(e) {
    const r = Object.create(t.prototype);
    return r.__wbg_ptr = e, be.register(r, r.__wbg_ptr, r), r
  }
  static __unwrap(e) {
    return e instanceof t ? e.__destroy_into_raw() : 0
  }
  __destroy_into_raw() {
    const t = this.__wbg_ptr;
    return this.__wbg_ptr = 0, be.unregister(this), t
  }
  free() {
    const t = this.__destroy_into_raw();
    er.__wbg_rawshape_free(t, 0)
  }
  static ball(e) {
    const r = er.rawshape_ball(e);
    return t.__wrap(r)
  }
  static capsule(e, r) {
    const i = er.rawshape_capsule(e, r);
    return t.__wrap(i)
  }
  castRayAndGetNormal(t, e, r, i, s, n) {
    xe(t, Lt), xe(e, xt), xe(r, Lt), xe(i, Lt);
    const o = er.rawshape_castRayAndGetNormal(this.__wbg_ptr, t.__wbg_ptr, e.__wbg_ptr, r.__wbg_ptr, i.__wbg_ptr, s, n);
    return 0 === o ? void 0 : Pt.__wrap(o)
  }
  castRay(t, e, r, i, s, n) {
    return xe(t, Lt), xe(e, xt), xe(r, Lt), xe(i, Lt), er.rawshape_castRay(this.__wbg_ptr, t.__wbg_ptr, e.__wbg_ptr, r.__wbg_ptr, i.__wbg_ptr, s, n)
  }
  castShape(e, r, i, s, n, o, a, _, l, c) {
    xe(e, Lt), xe(r, xt), xe(i, Lt), xe(s, t), xe(n, Lt), xe(o, xt), xe(a, Lt);
    const h = er.rawshape_castShape(this.__wbg_ptr, e.__wbg_ptr, r.__wbg_ptr, i.__wbg_ptr, s.__wbg_ptr, n.__wbg_ptr, o.__wbg_ptr, a.__wbg_ptr, _, l, c);
    return 0 === h ? void 0 : Ft.__wrap(h)
  }
  compoundFlags() {
    const t = er.rawshape_compoundFlags(this.__wbg_ptr);
    return t === Number.MAX_SAFE_INTEGER ? void 0 : t
  }
  compoundLen() {
    const t = er.rawshape_compoundLen(this.__wbg_ptr);
    return t === Number.MAX_SAFE_INTEGER ? void 0 : t
  }
  compoundRotation(t) {
    const e = er.rawshape_compoundRotation(this.__wbg_ptr, t);
    return 0 === e ? void 0 : xt.__wrap(e)
  }
  compoundShape(e) {
    const r = er.rawshape_compoundShape(this.__wbg_ptr, e);
    return 0 === r ? void 0 : t.__wrap(r)
  }
  compoundTranslation(t) {
    const e = er.rawshape_compoundTranslation(this.__wbg_ptr, t);
    return 0 === e ? void 0 : Lt.__wrap(e)
  }
  static compound(e, r, i, s) {
    const n = function(t) {
        const e = (0, er.__wbindgen_export3)(4 * t.length, 4) >>> 0,
          r = Ne();
        for (let i = 0; i < t.length; i++) r.setUint32(e + 4 * i, Ae(t[i]), !0);
        return Ar = t.length, e
      }(e),
      o = Ar,
      a = Ze(r, er.__wbindgen_export3),
      _ = Ar,
      l = Ze(i, er.__wbindgen_export3),
      c = er.rawshape_compound(n, o, a, _, l, Ar, s);
    return t.__wrap(c)
  }
  static cone(e, r) {
    const i = er.rawshape_cone(e, r);
    return t.__wrap(i)
  }
  contactShape(e, r, i, s, n, o) {
    xe(e, Lt), xe(r, xt), xe(i, t), xe(s, Lt), xe(n, xt);
    const a = er.rawshape_contactShape(this.__wbg_ptr, e.__wbg_ptr, r.__wbg_ptr, i.__wbg_ptr, s.__wbg_ptr, n.__wbg_ptr, o);
    return 0 === a ? void 0 : Tt.__wrap(a)
  }
  containsPoint(t, e, r) {
    return xe(t, Lt), xe(e, xt), xe(r, Lt), 0 !== er.rawshape_containsPoint(this.__wbg_ptr, t.__wbg_ptr, e.__wbg_ptr, r.__wbg_ptr)
  }
  static convexDecompositionWithParams(e, r, i, s) {
    const n = Ze(e, er.__wbindgen_export3),
      o = Ar,
      a = Ke(r, er.__wbindgen_export3),
      _ = Ar;
    xe(i, Gt);
    const l = er.rawshape_convexDecompositionWithParams(n, o, a, _, i.__wbg_ptr, s);
    return 0 === l ? void 0 : t.__wrap(l)
  }
  static convexDecomposition(e, r, i) {
    const s = Ze(e, er.__wbindgen_export3),
      n = Ar,
      o = Ke(r, er.__wbindgen_export3),
      a = er.rawshape_convexDecomposition(s, n, o, Ar, i);
    return 0 === a ? void 0 : t.__wrap(a)
  }
  static convexHull(e) {
    const r = Ze(e, er.__wbindgen_export3),
      i = er.rawshape_convexHull(r, Ar);
    return 0 === i ? void 0 : t.__wrap(i)
  }
  convexMeshData() {
    const t = er.rawshape_convexMeshData(this.__wbg_ptr);
    return 0 === t ? void 0 : ot.__wrap(t)
  }
  static convexMesh(e, r) {
    const i = Ze(e, er.__wbindgen_export3),
      s = Ar,
      n = Ke(r, er.__wbindgen_export3),
      o = er.rawshape_convexMesh(i, s, n, Ar);
    return 0 === o ? void 0 : t.__wrap(o)
  }
  static cuboid(e, r, i) {
    const s = er.rawshape_cuboid(e, r, i);
    return t.__wrap(s)
  }
  static cylinder(e, r) {
    const i = er.rawshape_cylinder(e, r);
    return t.__wrap(i)
  }
  halfExtents() {
    const t = er.rawshape_halfExtents(this.__wbg_ptr);
    return 0 === t ? void 0 : Lt.__wrap(t)
  }
  halfHeight() {
    const t = er.rawshape_halfHeight(this.__wbg_ptr);
    return t === Number.MAX_SAFE_INTEGER ? void 0 : t
  }
  halfspaceNormal() {
    const t = er.rawshape_halfspaceNormal(this.__wbg_ptr);
    return 0 === t ? void 0 : Lt.__wrap(t)
  }
  static halfspace(e) {
    xe(e, Lt);
    const r = er.rawshape_halfspace(e.__wbg_ptr);
    return t.__wrap(r)
  }
  heightFieldFlags() {
    const t = er.rawshape_heightFieldFlags(this.__wbg_ptr);
    return t === Number.MAX_SAFE_INTEGER ? void 0 : t
  }
  heightfieldHeights() {
    try {
      const r = er.__wbindgen_add_to_stack_pointer(-16);
      er.rawshape_heightfieldHeights(r, this.__wbg_ptr);
      var t = Ne().getInt32(r + 0, !0),
        e = Ne().getInt32(r + 4, !0);
      let i;
      return 0 !== t && (i = Me(t, e).slice(), er.__wbindgen_export2(t, 4 * e, 4)), i
    } finally {
      er.__wbindgen_add_to_stack_pointer(16)
    }
  }
  heightfieldNCols() {
    const t = er.rawshape_heightfieldNCols(this.__wbg_ptr);
    return t === Number.MAX_SAFE_INTEGER ? void 0 : t
  }
  heightfieldNRows() {
    const t = er.rawshape_heightfieldNRows(this.__wbg_ptr);
    return t === Number.MAX_SAFE_INTEGER ? void 0 : t
  }
  heightfieldScale() {
    const t = er.rawshape_heightfieldScale(this.__wbg_ptr);
    return 0 === t ? void 0 : Lt.__wrap(t)
  }
  static heightfield(e, r, i, s, n) {
    const o = Ze(i, er.__wbindgen_export3),
      a = Ar;
    xe(s, Lt);
    const _ = er.rawshape_heightfield(e, r, o, a, s.__wbg_ptr, n);
    return t.__wrap(_)
  }
  indices() {
    try {
      const r = er.__wbindgen_add_to_stack_pointer(-16);
      er.rawshape_indices(r, this.__wbg_ptr);
      var t = Ne().getInt32(r + 0, !0),
        e = Ne().getInt32(r + 4, !0);
      let i;
      return 0 !== t && (i = Te(t, e).slice(), er.__wbindgen_export2(t, 4 * e, 4)), i
    } finally {
      er.__wbindgen_add_to_stack_pointer(16)
    }
  }
  intersectsRay(t, e, r, i, s) {
    return xe(t, Lt), xe(e, xt), xe(r, Lt), xe(i, Lt), 0 !== er.rawshape_intersectsRay(this.__wbg_ptr, t.__wbg_ptr, e.__wbg_ptr, r.__wbg_ptr, i.__wbg_ptr, s)
  }
  intersectsShape(e, r, i, s, n) {
    return xe(e, Lt), xe(r, xt), xe(i, t), xe(s, Lt), xe(n, xt), 0 !== er.rawshape_intersectsShape(this.__wbg_ptr, e.__wbg_ptr, r.__wbg_ptr, i.__wbg_ptr, s.__wbg_ptr, n.__wbg_ptr)
  }
  polylineFlags() {
    const t = er.rawshape_polylineFlags(this.__wbg_ptr);
    return t === Number.MAX_SAFE_INTEGER ? void 0 : t
  }
  static polyline(e, r, i) {
    const s = Ze(e, er.__wbindgen_export3),
      n = Ar,
      o = Ke(r, er.__wbindgen_export3),
      a = er.rawshape_polyline(s, n, o, Ar, i);
    return t.__wrap(a)
  }
  projectPoint(t, e, r, i) {
    xe(t, Lt), xe(e, xt), xe(r, Lt);
    const s = er.rawshape_projectPoint(this.__wbg_ptr, t.__wbg_ptr, e.__wbg_ptr, r.__wbg_ptr, i);
    return Rt.__wrap(s)
  }
  radius() {
    const t = er.rawshape_radius(this.__wbg_ptr);
    return t === Number.MAX_SAFE_INTEGER ? void 0 : t
  }
  static roundCone(e, r, i) {
    const s = er.rawshape_roundCone(e, r, i);
    return t.__wrap(s)
  }
  static roundConvexHull(e, r) {
    const i = Ze(e, er.__wbindgen_export3),
      s = er.rawshape_roundConvexHull(i, Ar, r);
    return 0 === s ? void 0 : t.__wrap(s)
  }
  static roundConvexMesh(e, r, i) {
    const s = Ze(e, er.__wbindgen_export3),
      n = Ar,
      o = Ke(r, er.__wbindgen_export3),
      a = er.rawshape_roundConvexMesh(s, n, o, Ar, i);
    return 0 === a ? void 0 : t.__wrap(a)
  }
  static roundCuboid(e, r, i, s) {
    const n = er.rawshape_roundCuboid(e, r, i, s);
    return t.__wrap(n)
  }
  static roundCylinder(e, r, i) {
    const s = er.rawshape_roundCylinder(e, r, i);
    return t.__wrap(s)
  }
  roundRadius() {
    const t = er.rawshape_roundRadius(this.__wbg_ptr);
    return t === Number.MAX_SAFE_INTEGER ? void 0 : t
  }
  static roundTriangle(e, r, i, s) {
    xe(e, Lt), xe(r, Lt), xe(i, Lt);
    const n = er.rawshape_roundTriangle(e.__wbg_ptr, r.__wbg_ptr, i.__wbg_ptr, s);
    return t.__wrap(n)
  }
  static segment(e, r) {
    xe(e, Lt), xe(r, Lt);
    const i = er.rawshape_segment(e.__wbg_ptr, r.__wbg_ptr);
    return t.__wrap(i)
  }
  shapeType() {
    return er.rawshape_shapeType(this.__wbg_ptr)
  }
  triMeshFlags() {
    const t = er.rawshape_triMeshFlags(this.__wbg_ptr);
    return t === Number.MAX_SAFE_INTEGER ? void 0 : t
  }
  static triangle(e, r, i) {
    xe(e, Lt), xe(r, Lt), xe(i, Lt);
    const s = er.rawshape_triangle(e.__wbg_ptr, r.__wbg_ptr, i.__wbg_ptr);
    return t.__wrap(s)
  }
  static trimesh(e, r, i) {
    const s = Ze(e, er.__wbindgen_export3),
      n = Ar,
      o = Ke(r, er.__wbindgen_export3),
      a = er.rawshape_trimesh(s, n, o, Ar, i);
    return 0 === a ? void 0 : t.__wrap(a)
  }
  vertices() {
    try {
      const r = er.__wbindgen_add_to_stack_pointer(-16);
      er.rawshape_vertices(r, this.__wbg_ptr);
      var t = Ne().getInt32(r + 0, !0),
        e = Ne().getInt32(r + 4, !0);
      let i;
      return 0 !== t && (i = Me(t, e).slice(), er.__wbindgen_export2(t, 4 * e, 4)), i
    } finally {
      er.__wbindgen_add_to_stack_pointer(16)
    }
  }
  voxelData() {
    try {
      const r = er.__wbindgen_add_to_stack_pointer(-16);
      er.rawshape_voxelData(r, this.__wbg_ptr);
      var t = Ne().getInt32(r + 0, !0),
        e = Ne().getInt32(r + 4, !0);
      let i;
      return 0 !== t && (i = Fe(t, e).slice(), er.__wbindgen_export2(t, 4 * e, 4)), i
    } finally {
      er.__wbindgen_add_to_stack_pointer(16)
    }
  }
  voxelSize() {
    const t = er.rawshape_voxelSize(this.__wbg_ptr);
    return 0 === t ? void 0 : Lt.__wrap(t)
  }
  static voxelsFromPoints(e, r) {
    xe(e, Lt);
    const i = Ze(r, er.__wbindgen_export3),
      s = er.rawshape_voxelsFromPoints(e.__wbg_ptr, i, Ar);
    return t.__wrap(s)
  }
  static voxels(e, r) {
    xe(e, Lt);
    const i = Ke(r, er.__wbindgen_export3),
      s = er.rawshape_voxels(e.__wbg_ptr, i, Ar);
    return t.__wrap(s)
  }
};
Symbol.dispose && (Mt.prototype[Symbol.dispose] = Mt.prototype.free);
var Ft = class t {
  static __wrap(e) {
    const r = Object.create(t.prototype);
    return r.__wbg_ptr = e, fe.register(r, r.__wbg_ptr, r), r
  }
  __destroy_into_raw() {
    const t = this.__wbg_ptr;
    return this.__wbg_ptr = 0, fe.unregister(this), t
  }
  free() {
    const t = this.__destroy_into_raw();
    er.__wbg_rawshapecasthit_free(t, 0)
  }
  getComponents(t) {
    try {
      er.rawshapecasthit_getComponents(this.__wbg_ptr, Ie(t))
    } finally {
      Ue[Qe++] = void 0
    }
  }
};
Symbol.dispose && (Ft.prototype[Symbol.dispose] = Ft.prototype.free);
var Tt = class t {
  static __wrap(e) {
    const r = Object.create(t.prototype);
    return r.__wbg_ptr = e, me.register(r, r.__wbg_ptr, r), r
  }
  __destroy_into_raw() {
    const t = this.__wbg_ptr;
    return this.__wbg_ptr = 0, me.unregister(this), t
  }
  free() {
    const t = this.__destroy_into_raw();
    er.__wbg_rawshapecontact_free(t, 0)
  }
  getComponents(t) {
    try {
      er.rawshapecontact_getComponents(this.__wbg_ptr, Ie(t))
    } finally {
      Ue[Qe++] = void 0
    }
  }
};
Symbol.dispose && (Tt.prototype[Symbol.dispose] = Tt.prototype.free);
var Dt = Object.freeze({
    Ball: 0,
    0: "Ball",
    Cuboid: 1,
    1: "Cuboid",
    Capsule: 2,
    2: "Capsule",
    Segment: 3,
    3: "Segment",
    Polyline: 4,
    4: "Polyline",
    Triangle: 5,
    5: "Triangle",
    TriMesh: 6,
    6: "TriMesh",
    HeightField: 7,
    7: "HeightField",
    Compound: 8,
    8: "Compound",
    ConvexPolyhedron: 9,
    9: "ConvexPolyhedron",
    Cylinder: 10,
    10: "Cylinder",
    Cone: 11,
    11: "Cone",
    RoundCuboid: 12,
    12: "RoundCuboid",
    RoundTriangle: 13,
    13: "RoundTriangle",
    RoundCylinder: 14,
    14: "RoundCylinder",
    RoundCone: 15,
    15: "RoundCone",
    RoundConvexPolyhedron: 16,
    16: "RoundConvexPolyhedron",
    HalfSpace: 17,
    17: "HalfSpace",
    Voxels: 18,
    18: "Voxels"
  }),
  Bt = class t {
    static __wrap(e) {
      const r = Object.create(t.prototype);
      return r.__wbg_ptr = e, ye.register(r, r.__wbg_ptr, r), r
    }
    __destroy_into_raw() {
      const t = this.__wbg_ptr;
      return this.__wbg_ptr = 0, ye.unregister(this), t
    }
    free() {
      const t = this.__destroy_into_raw();
      er.__wbg_rawsoftbodybuilder_free(t, 0)
    }
    addEdges(t) {
      const e = Ke(t, er.__wbindgen_export3);
      er.rawsoftbodybuilder_addEdges(this.__wbg_ptr, e, Ar)
    }
    append(e) {
      xe(e, t), er.rawsoftbodybuilder_append(this.__wbg_ptr, e.__wbg_ptr)
    }
    cellEdges() {
      try {
        const i = er.__wbindgen_add_to_stack_pointer(-16);
        er.rawsoftbodybuilder_cellEdges(i, this.__wbg_ptr);
        var t = Ne().getInt32(i + 0, !0),
          e = Ne().getInt32(i + 4, !0),
          r = Te(t, e).slice();
        return er.__wbindgen_export2(t, 4 * e, 4), r
      } finally {
        er.__wbindgen_add_to_stack_pointer(16)
      }
    }
    static clothAnisotropic(e, r, i, s, n, o, a, _, l, c, h) {
      xe(e, Lt), xe(r, Lt), xe(i, Lt);
      const d = er.rawsoftbodybuilder_clothAnisotropic(e.__wbg_ptr, r.__wbg_ptr, i.__wbg_ptr, s, n, o, a, _, l, c, h);
      return t.__wrap(d)
    }
    static clothTube(e, r, i, s, n, o) {
      xe(e, Lt), xe(r, Lt);
      const a = er.rawsoftbodybuilder_clothTube(e.__wbg_ptr, r.__wbg_ptr, i, s, n, o);
      return t.__wrap(a)
    }
    static cloth(e, r, i, s, n) {
      xe(e, Lt), xe(r, Lt), xe(i, Lt);
      const o = er.rawsoftbodybuilder_cloth(e.__wbg_ptr, r.__wbg_ptr, i.__wbg_ptr, s, n);
      return t.__wrap(o)
    }
    static cuboid(e, r, i, s, n) {
      xe(e, Lt), xe(r, Lt);
      const o = er.rawsoftbodybuilder_cuboid(e.__wbg_ptr, r.__wbg_ptr, i, s, n);
      return t.__wrap(o)
    }
    material() {
      const t = er.rawsoftbodybuilder_material(this.__wbg_ptr);
      return Nt.__wrap(t)
    }
    constructor(t) {
      const e = Ze(t, er.__wbindgen_export3),
        r = er.rawsoftbodybuilder_new(e, Ar);
      return this.__wbg_ptr = r, ye.register(this, this.__wbg_ptr, this), this
    }
    numParticles() {
      return er.rawsoftbodybuilder_numParticles(this.__wbg_ptr) >>> 0
    }
    particlePositions() {
      try {
        const i = er.__wbindgen_add_to_stack_pointer(-16);
        er.rawsoftbodybuilder_particlePositions(i, this.__wbg_ptr);
        var t = Ne().getInt32(i + 0, !0),
          e = Ne().getInt32(i + 4, !0),
          r = Me(t, e).slice();
        return er.__wbindgen_export2(t, 4 * e, 4), r
      } finally {
        er.__wbindgen_add_to_stack_pointer(16)
      }
    }
    static rope(e, r, i) {
      xe(e, Lt), xe(r, Lt);
      const s = er.rawsoftbodybuilder_rope(e.__wbg_ptr, r.__wbg_ptr, i);
      return t.__wrap(s)
    }
    setAdditionalPgsIterations(t) {
      er.rawsoftbodybuilder_setAdditionalPgsIterations(this.__wbg_ptr, t)
    }
    setAdditionalSolverIterations(t) {
      er.rawsoftbodybuilder_setAdditionalSolverIterations(this.__wbg_ptr, t)
    }
    setBendEdges(t) {
      const e = Ke(t, er.__wbindgen_export3);
      er.rawsoftbodybuilder_setBendEdges(this.__wbg_ptr, e, Ar)
    }
    setCanSleep(t) {
      er.rawsoftbodybuilder_setCanSleep(this.__wbg_ptr, t)
    }
    setCellModel(t) {
      er.rawsoftbodybuilder_setCellModel(this.__wbg_ptr, t)
    }
    setCells(t) {
      const e = Ke(t, er.__wbindgen_export3);
      er.rawsoftbodybuilder_setCells(this.__wbg_ptr, e, Ar)
    }
    setDihedrals(t) {
      const e = Ke(t, er.__wbindgen_export3);
      er.rawsoftbodybuilder_setDihedrals(this.__wbg_ptr, e, Ar)
    }
    setDominanceGroup(t) {
      er.rawsoftbodybuilder_setDominanceGroup(this.__wbg_ptr, t)
    }
    setEdgeSoftness(t, e, r) {
      const i = Ke(t, er.__wbindgen_export3),
        s = Ar,
        n = Ze(e, er.__wbindgen_export3),
        o = Ar,
        a = Ze(r, er.__wbindgen_export3);
      er.rawsoftbodybuilder_setEdgeSoftness(this.__wbg_ptr, i, s, n, o, a, Ar)
    }
    setEdgeTearResistance(t, e) {
      const r = Ke(t, er.__wbindgen_export3),
        i = Ar,
        s = Ze(e, er.__wbindgen_export3);
      er.rawsoftbodybuilder_setEdgeTearResistance(this.__wbg_ptr, r, i, s, Ar)
    }
    setEdges(t) {
      const e = Ke(t, er.__wbindgen_export3);
      er.rawsoftbodybuilder_setEdges(this.__wbg_ptr, e, Ar)
    }
    setGravityScale(t) {
      er.rawsoftbodybuilder_setGravityScale(this.__wbg_ptr, t)
    }
    setLinearDamping(t) {
      er.rawsoftbodybuilder_setLinearDamping(this.__wbg_ptr, t)
    }
    setMass(t) {
      er.rawsoftbodybuilder_setMass(this.__wbg_ptr, t)
    }
    setMasses(t) {
      const e = Ze(t, er.__wbindgen_export3);
      er.rawsoftbodybuilder_setMasses(this.__wbg_ptr, e, Ar)
    }
    setMaterial(t) {
      xe(t, Nt), er.rawsoftbodybuilder_setMaterial(this.__wbg_ptr, t.__wbg_ptr)
    }
    setNoSurfaceCollider() {
      er.rawsoftbodybuilder_setNoSurfaceCollider(this.__wbg_ptr)
    }
    setOriented(t) {
      er.rawsoftbodybuilder_setOriented(this.__wbg_ptr, t)
    }
    setParticleMass(t) {
      er.rawsoftbodybuilder_setParticleMass(this.__wbg_ptr, t)
    }
    setParticleRadius(t) {
      er.rawsoftbodybuilder_setParticleRadius(this.__wbg_ptr, t)
    }
    setPinnedParticles(t) {
      const e = Ke(t, er.__wbindgen_export3);
      er.rawsoftbodybuilder_setPinnedParticles(this.__wbg_ptr, e, Ar)
    }
    setPositions(t) {
      const e = Ze(t, er.__wbindgen_export3);
      er.rawsoftbodybuilder_setPositions(this.__wbg_ptr, e, Ar)
    }
    setSelfContacts(t) {
      er.rawsoftbodybuilder_setSelfContacts(this.__wbg_ptr, t)
    }
    setShapeMatching(t) {
      er.rawsoftbodybuilder_setShapeMatching(this.__wbg_ptr, t)
    }
    setSkinCollision(t) {
      er.rawsoftbodybuilder_setSkinCollision(this.__wbg_ptr, t)
    }
    setSkin(t, e) {
      const r = Ze(t, er.__wbindgen_export3),
        i = Ar,
        s = Ke(e, er.__wbindgen_export3);
      er.rawsoftbodybuilder_setSkin(this.__wbg_ptr, r, i, s, Ar)
    }
    setSoftness(t, e) {
      er.rawsoftbodybuilder_setSoftness(this.__wbg_ptr, t, e)
    }
    setSolver(t) {
      er.rawsoftbodybuilder_setSolver(this.__wbg_ptr, t)
    }
    setSurfaceCollider(t, e, r, i, s, n, o, a, _, l, c, h) {
      er.rawsoftbodybuilder_setSurfaceCollider(this.__wbg_ptr, t, e, r, i, s, n, o, a, _, l, c, h)
    }
    setSurface(t) {
      const e = Ke(t, er.__wbindgen_export3);
      er.rawsoftbodybuilder_setSurface(this.__wbg_ptr, e, Ar)
    }
    setTensionOnly() {
      er.rawsoftbodybuilder_setTensionOnly(this.__wbg_ptr)
    }
    setVolumeFactor(t) {
      er.rawsoftbodybuilder_setVolumeFactor(this.__wbg_ptr, t)
    }
    setVolumePreservation(t) {
      er.rawsoftbodybuilder_setVolumePreservation(this.__wbg_ptr, t)
    }
    setWire(t) {
      const e = Ke(t, er.__wbindgen_export3);
      er.rawsoftbodybuilder_setWire(this.__wbg_ptr, e, Ar)
    }
    static sphere(e, r, i) {
      xe(e, Lt);
      const s = er.rawsoftbodybuilder_sphere(e.__wbg_ptr, r, i);
      return t.__wrap(s)
    }
    surfaceDihedrals() {
      try {
        const i = er.__wbindgen_add_to_stack_pointer(-16);
        er.rawsoftbodybuilder_surfaceDihedrals(i, this.__wbg_ptr);
        var t = Ne().getInt32(i + 0, !0),
          e = Ne().getInt32(i + 4, !0),
          r = Te(t, e).slice();
        return er.__wbindgen_export2(t, 4 * e, 4), r
      } finally {
        er.__wbindgen_add_to_stack_pointer(16)
      }
    }
    surfaceEdges() {
      try {
        const i = er.__wbindgen_add_to_stack_pointer(-16);
        er.rawsoftbodybuilder_surfaceEdges(i, this.__wbg_ptr);
        var t = Ne().getInt32(i + 0, !0),
          e = Ne().getInt32(i + 4, !0),
          r = Te(t, e).slice();
        return er.__wbindgen_export2(t, 4 * e, 4), r
      } finally {
        er.__wbindgen_add_to_stack_pointer(16)
      }
    }
    translated(t) {
      xe(t, Lt), er.rawsoftbodybuilder_translated(this.__wbg_ptr, t.__wbg_ptr)
    }
    static trimesh(e, r) {
      const i = Ze(e, er.__wbindgen_export3),
        s = Ar,
        n = Ke(r, er.__wbindgen_export3),
        o = er.rawsoftbodybuilder_trimesh(i, s, n, Ar);
      return 0 === o ? void 0 : t.__wrap(o)
    }
    static volumetric(e, r, i, s) {
      const n = Ze(e, er.__wbindgen_export3),
        o = Ar,
        a = Ke(r, er.__wbindgen_export3),
        _ = er.rawsoftbodybuilder_volumetric(n, o, a, Ar, i, s);
      return 0 === _ ? void 0 : t.__wrap(_)
    }
  };
Symbol.dispose && (Bt.prototype[Symbol.dispose] = Bt.prototype.free), Object.freeze({
  Volume: 0,
  0: "Volume",
  Corotational: 1,
  1: "Corotational",
  NeoHookean: 2,
  2: "NeoHookean"
});
var Nt = class t {
  static __wrap(e) {
    const r = Object.create(t.prototype);
    return r.__wbg_ptr = e, Se.register(r, r.__wbg_ptr, r), r
  }
  __destroy_into_raw() {
    const t = this.__wbg_ptr;
    return this.__wbg_ptr = 0, Se.unregister(this), t
  }
  free() {
    const t = this.__destroy_into_raw();
    er.__wbg_rawsoftbodymaterial_free(t, 0)
  }
  get bendDampingRatio() {
    return er.rawsoftbodymaterial_bendDampingRatio(this.__wbg_ptr)
  }
  get bendFrequency() {
    return er.rawsoftbodymaterial_bendFrequency(this.__wbg_ptr)
  }
  get deformationDamping() {
    return er.rawsoftbodymaterial_deformationDamping(this.__wbg_ptr)
  }
  get edgeDampingRatio() {
    return er.rawsoftbodymaterial_edgeDampingRatio(this.__wbg_ptr)
  }
  get edgeFrequency() {
    return er.rawsoftbodymaterial_edgeFrequency(this.__wbg_ptr)
  }
  get edgePlasticCreep() {
    return er.rawsoftbodymaterial_edgePlasticCreep(this.__wbg_ptr)
  }
  get edgePlasticFlow() {
    return er.rawsoftbodymaterial_edgePlasticFlow(this.__wbg_ptr)
  }
  get edgePlasticMax() {
    return er.rawsoftbodymaterial_edgePlasticMax(this.__wbg_ptr)
  }
  get edgePlasticYield() {
    return er.rawsoftbodymaterial_edgePlasticYield(this.__wbg_ptr)
  }
  get elasticDampingRatio() {
    return er.rawsoftbodymaterial_elasticDampingRatio(this.__wbg_ptr)
  }
  get interiorStrength() {
    return er.rawsoftbodymaterial_interiorStrength(this.__wbg_ptr)
  }
  get maxTearsPerStep() {
    return er.rawsoftbodymaterial_maxTearsPerStep(this.__wbg_ptr) >>> 0
  }
  get minPiece() {
    const t = er.rawsoftbodymaterial_minPiece(this.__wbg_ptr);
    return t === Number.MAX_SAFE_INTEGER ? void 0 : t
  }
  constructor() {
    const t = er.rawsoftbodymaterial_new();
    return this.__wbg_ptr = t, Se.register(this, this.__wbg_ptr, this), this
  }
  get plasticCreep() {
    return er.rawsoftbodymaterial_plasticCreep(this.__wbg_ptr)
  }
  get plasticMax() {
    return er.rawsoftbodymaterial_plasticMax(this.__wbg_ptr)
  }
  get plasticYield() {
    return er.rawsoftbodymaterial_plasticYield(this.__wbg_ptr)
  }
  get poissonRatio() {
    return er.rawsoftbodymaterial_poissonRatio(this.__wbg_ptr)
  }
  set bendDampingRatio(t) {
    er.rawsoftbodymaterial_set_bendDampingRatio(this.__wbg_ptr, t)
  }
  set bendFrequency(t) {
    er.rawsoftbodymaterial_set_bendFrequency(this.__wbg_ptr, t)
  }
  set deformationDamping(t) {
    er.rawsoftbodymaterial_set_deformationDamping(this.__wbg_ptr, t)
  }
  set edgeDampingRatio(t) {
    er.rawsoftbodymaterial_set_edgeDampingRatio(this.__wbg_ptr, t)
  }
  set edgeFrequency(t) {
    er.rawsoftbodymaterial_set_edgeFrequency(this.__wbg_ptr, t)
  }
  set edgePlasticCreep(t) {
    er.rawsoftbodymaterial_set_edgePlasticCreep(this.__wbg_ptr, t)
  }
  set edgePlasticFlow(t) {
    er.rawsoftbodymaterial_set_edgePlasticFlow(this.__wbg_ptr, t)
  }
  set edgePlasticMax(t) {
    er.rawsoftbodymaterial_set_edgePlasticMax(this.__wbg_ptr, t)
  }
  set edgePlasticYield(t) {
    er.rawsoftbodymaterial_set_edgePlasticYield(this.__wbg_ptr, t)
  }
  set elasticDampingRatio(t) {
    er.rawsoftbodymaterial_set_elasticDampingRatio(this.__wbg_ptr, t)
  }
  set interiorStrength(t) {
    er.rawsoftbodymaterial_set_interiorStrength(this.__wbg_ptr, t)
  }
  set maxTearsPerStep(t) {
    er.rawsoftbodymaterial_set_maxTearsPerStep(this.__wbg_ptr, t)
  }
  set minPiece(t) {
    er.rawsoftbodymaterial_set_minPiece(this.__wbg_ptr, qe(t) ? Number.MAX_SAFE_INTEGER : t >>> 0)
  }
  set plasticCreep(t) {
    er.rawsoftbodymaterial_set_plasticCreep(this.__wbg_ptr, t)
  }
  set plasticMax(t) {
    er.rawsoftbodymaterial_set_plasticMax(this.__wbg_ptr, t)
  }
  set plasticYield(t) {
    er.rawsoftbodymaterial_set_plasticYield(this.__wbg_ptr, t)
  }
  set poissonRatio(t) {
    er.rawsoftbodymaterial_set_poissonRatio(this.__wbg_ptr, t)
  }
  set shapeMatchingDampingRatio(t) {
    er.rawsoftbodymaterial_set_shapeMatchingDampingRatio(this.__wbg_ptr, t)
  }
  set shapeMatchingFrequency(t) {
    er.rawsoftbodymaterial_set_shapeMatchingFrequency(this.__wbg_ptr, t)
  }
  set tearForce(t) {
    er.rawsoftbodymaterial_set_tearForce(this.__wbg_ptr, qe(t) ? Number.MAX_SAFE_INTEGER : Math.fround(t))
  }
  set tearSmoothing(t) {
    er.rawsoftbodymaterial_set_tearSmoothing(this.__wbg_ptr, t)
  }
  set tearStrain(t) {
    er.rawsoftbodymaterial_set_tearStrain(this.__wbg_ptr, qe(t) ? Number.MAX_SAFE_INTEGER : Math.fround(t))
  }
  set volumeDampingRatio(t) {
    er.rawsoftbodymaterial_set_volumeDampingRatio(this.__wbg_ptr, t)
  }
  set volumeFrequency(t) {
    er.rawsoftbodymaterial_set_volumeFrequency(this.__wbg_ptr, t)
  }
  set youngModulus(t) {
    er.rawsoftbodymaterial_set_youngModulus(this.__wbg_ptr, t)
  }
  get shapeMatchingDampingRatio() {
    return er.rawsoftbodymaterial_shapeMatchingDampingRatio(this.__wbg_ptr)
  }
  get shapeMatchingFrequency() {
    return er.rawsoftbodymaterial_shapeMatchingFrequency(this.__wbg_ptr)
  }
  get tearForce() {
    const t = er.rawsoftbodymaterial_tearForce(this.__wbg_ptr);
    return t === Number.MAX_SAFE_INTEGER ? void 0 : t
  }
  get tearSmoothing() {
    return er.rawsoftbodymaterial_tearSmoothing(this.__wbg_ptr)
  }
  get tearStrain() {
    const t = er.rawsoftbodymaterial_tearStrain(this.__wbg_ptr);
    return t === Number.MAX_SAFE_INTEGER ? void 0 : t
  }
  tears() {
    return 0 !== er.rawsoftbodymaterial_tears(this.__wbg_ptr)
  }
  static uniform(e, r) {
    const i = er.rawsoftbodymaterial_uniform(e, r);
    return t.__wrap(i)
  }
  get volumeDampingRatio() {
    return er.rawsoftbodymaterial_volumeDampingRatio(this.__wbg_ptr)
  }
  get volumeFrequency() {
    return er.rawsoftbodymaterial_volumeFrequency(this.__wbg_ptr)
  }
  get youngModulus() {
    return er.rawsoftbodymaterial_youngModulus(this.__wbg_ptr)
  }
};
Symbol.dispose && (Nt.prototype[Symbol.dispose] = Nt.prototype.free);
var kt = class t {
  static __wrap(e) {
    const r = Object.create(t.prototype);
    return r.__wbg_ptr = e, ve.register(r, r.__wbg_ptr, r), r
  }
  __destroy_into_raw() {
    const t = this.__wbg_ptr;
    return this.__wbg_ptr = 0, ve.unregister(this), t
  }
  free() {
    const t = this.__destroy_into_raw();
    er.__wbg_rawsoftbodyset_free(t, 0)
  }
  addCluster(t, e, r, i) {
    const s = Ke(e, er.__wbindgen_export3),
      n = Ar;
    xe(r, At), xe(i, et);
    const o = er.rawsoftbodyset_addCluster(this.__wbg_ptr, t, s, n, r.__wbg_ptr, i.__wbg_ptr);
    return o === Number.MAX_SAFE_INTEGER ? void 0 : o
  }
  contains(t) {
    return 0 !== er.rawsoftbodyset_contains(this.__wbg_ptr, t)
  }
  cut(t, e, r, i, s, n, o) {
    const a = Ze(e, er.__wbindgen_export3),
      _ = Ar;
    xe(r, pt), xe(i, At), xe(s, et), xe(n, dt), xe(o, ft);
    const l = er.rawsoftbodyset_cut(this.__wbg_ptr, t, a, _, r.__wbg_ptr, i.__wbg_ptr, s.__wbg_ptr, n.__wbg_ptr, o.__wbg_ptr);
    return 0 === l ? void 0 : zt.__wrap(l)
  }
  forEachSoftBodyHandle(t) {
    try {
      er.rawsoftbodyset_forEachSoftBodyHandle(this.__wbg_ptr, Ie(t))
    } finally {
      Ue[Qe++] = void 0
    }
  }
  insert(t, e, r) {
    return xe(t, Bt), xe(e, At), xe(r, et), er.rawsoftbodyset_insert(this.__wbg_ptr, t.__wbg_ptr, e.__wbg_ptr, r.__wbg_ptr)
  }
  len() {
    return er.rawsoftbodyset_len(this.__wbg_ptr) >>> 0
  }
  constructor() {
    const t = er.rawsoftbodyset_new();
    return this.__wbg_ptr = t, ve.register(this, this.__wbg_ptr, this), this
  }
  removeCluster(t, e, r, i, s, n, o) {
    return xe(r, pt), xe(i, At), xe(s, et), xe(n, dt), xe(o, ft), 0 !== er.rawsoftbodyset_removeCluster(this.__wbg_ptr, t, e, r.__wbg_ptr, i.__wbg_ptr, s.__wbg_ptr, n.__wbg_ptr, o.__wbg_ptr)
  }
  remove(t, e, r, i, s, n) {
    xe(e, pt), xe(r, At), xe(i, et), xe(s, dt), xe(n, ft), er.rawsoftbodyset_remove(this.__wbg_ptr, t, e.__wbg_ptr, r.__wbg_ptr, i.__wbg_ptr, s.__wbg_ptr, n.__wbg_ptr)
  }
  sbAddForce(t, e, r) {
    xe(e, Lt), er.rawsoftbodyset_sbAddForce(this.__wbg_ptr, t, e.__wbg_ptr, r)
  }
  sbAddParticleForce(t, e, r, i) {
    xe(r, Lt), er.rawsoftbodyset_sbAddParticleForce(this.__wbg_ptr, t, e, r.__wbg_ptr, i)
  }
  sbApplyImpulseAtPoint(t, e, r, i, s) {
    xe(e, Lt), xe(r, Lt), er.rawsoftbodyset_sbApplyImpulseAtPoint(this.__wbg_ptr, t, e.__wbg_ptr, r.__wbg_ptr, i, s)
  }
  sbApplyImpulse(t, e, r) {
    xe(e, Lt), er.rawsoftbodyset_sbApplyImpulse(this.__wbg_ptr, t, e.__wbg_ptr, r)
  }
  sbApplyParticleImpulse(t, e, r, i) {
    xe(r, Lt), er.rawsoftbodyset_sbApplyParticleImpulse(this.__wbg_ptr, t, e, r.__wbg_ptr, i)
  }
  sbApplyRadialImpulse(t, e, r, i, s) {
    xe(e, Lt), er.rawsoftbodyset_sbApplyRadialImpulse(this.__wbg_ptr, t, e.__wbg_ptr, r, i, s)
  }
  sbAttachParticle(t, e, r, i) {
    xe(i, At), er.rawsoftbodyset_sbAttachParticle(this.__wbg_ptr, t, e, r, i.__wbg_ptr)
  }
  sbAttachmentBody(t, e) {
    return er.rawsoftbodyset_sbAttachmentBody(this.__wbg_ptr, t, e)
  }
  sbAttachmentParticle(t, e) {
    return er.rawsoftbodyset_sbAttachmentParticle(this.__wbg_ptr, t, e) >>> 0
  }
  sbBoundary(t) {
    try {
      const s = er.__wbindgen_add_to_stack_pointer(-16);
      er.rawsoftbodyset_sbBoundary(s, this.__wbg_ptr, t);
      var e = Ne().getInt32(s + 0, !0),
        r = Ne().getInt32(s + 4, !0),
        i = Te(e, r).slice();
      return er.__wbindgen_export2(e, 4 * r, 4), i
    } finally {
      er.__wbindgen_add_to_stack_pointer(16)
    }
  }
  sbCellModel(t) {
    return er.rawsoftbodyset_sbCellModel(this.__wbg_ptr, t)
  }
  sbCellRestVolume(t, e) {
    return er.rawsoftbodyset_sbCellRestVolume(this.__wbg_ptr, t, e)
  }
  sbCellStiffnessScale(t, e) {
    return er.rawsoftbodyset_sbCellStiffnessScale(this.__wbg_ptr, t, e)
  }
  sbCellStress(t, e) {
    return er.rawsoftbodyset_sbCellStress(this.__wbg_ptr, t, e)
  }
  sbCellTearResistance(t, e) {
    return er.rawsoftbodyset_sbCellTearResistance(this.__wbg_ptr, t, e)
  }
  sbCells(t) {
    try {
      const s = er.__wbindgen_add_to_stack_pointer(-16);
      er.rawsoftbodyset_sbCells(s, this.__wbg_ptr, t);
      var e = Ne().getInt32(s + 0, !0),
        r = Ne().getInt32(s + 4, !0),
        i = Te(e, r).slice();
      return er.__wbindgen_export2(e, 4 * r, 4), i
    } finally {
      er.__wbindgen_add_to_stack_pointer(16)
    }
  }
  sbCenterOfMass(t, e) {
    try {
      er.rawsoftbodyset_sbCenterOfMass(this.__wbg_ptr, t, Ie(e))
    } finally {
      Ue[Qe++] = void 0
    }
  }
  sbClusterParticles(t, e) {
    try {
      const n = er.__wbindgen_add_to_stack_pointer(-16);
      er.rawsoftbodyset_sbClusterParticles(n, this.__wbg_ptr, t, e);
      var r = Ne().getInt32(n + 0, !0),
        i = Ne().getInt32(n + 4, !0),
        s = Te(r, i).slice();
      return er.__wbindgen_export2(r, 4 * i, 4), s
    } finally {
      er.__wbindgen_add_to_stack_pointer(16)
    }
  }
  sbClusterProxy(t, e) {
    try {
      const s = er.__wbindgen_add_to_stack_pointer(-16);
      er.rawsoftbodyset_sbClusterProxy(s, this.__wbg_ptr, t, e);
      var r = Ne().getInt32(s + 0, !0),
        i = Ne().getFloat64(s + 8, !0);
      return 0 === r ? void 0 : i
    } finally {
      er.__wbindgen_add_to_stack_pointer(16)
    }
  }
  sbClusterShapeMatchingEnabled(t, e) {
    return 0 !== er.rawsoftbodyset_sbClusterShapeMatchingEnabled(this.__wbg_ptr, t, e)
  }
  sbDetachParticle(t, e) {
    return 0 !== er.rawsoftbodyset_sbDetachParticle(this.__wbg_ptr, t, e)
  }
  sbDihedralRestAngle(t, e) {
    return er.rawsoftbodyset_sbDihedralRestAngle(this.__wbg_ptr, t, e)
  }
  sbDihedrals(t) {
    try {
      const s = er.__wbindgen_add_to_stack_pointer(-16);
      er.rawsoftbodyset_sbDihedrals(s, this.__wbg_ptr, t);
      var e = Ne().getInt32(s + 0, !0),
        r = Ne().getInt32(s + 4, !0),
        i = Te(e, r).slice();
      return er.__wbindgen_export2(e, 4 * r, 4), i
    } finally {
      er.__wbindgen_add_to_stack_pointer(16)
    }
  }
  sbEdgeImpulse(t, e) {
    return er.rawsoftbodyset_sbEdgeImpulse(this.__wbg_ptr, t, e)
  }
  sbEdgeIsBend(t, e) {
    return 0 !== er.rawsoftbodyset_sbEdgeIsBend(this.__wbg_ptr, t, e)
  }
  sbEdgePlasticStrain(t, e) {
    return er.rawsoftbodyset_sbEdgePlasticStrain(this.__wbg_ptr, t, e)
  }
  sbEdgeRestLength(t, e) {
    return er.rawsoftbodyset_sbEdgeRestLength(this.__wbg_ptr, t, e)
  }
  sbEdgeStress(t, e) {
    return er.rawsoftbodyset_sbEdgeStress(this.__wbg_ptr, t, e)
  }
  sbEdgeTearResistance(t, e) {
    return er.rawsoftbodyset_sbEdgeTearResistance(this.__wbg_ptr, t, e)
  }
  sbEdges(t) {
    try {
      const s = er.__wbindgen_add_to_stack_pointer(-16);
      er.rawsoftbodyset_sbEdges(s, this.__wbg_ptr, t);
      var e = Ne().getInt32(s + 0, !0),
        r = Ne().getInt32(s + 4, !0),
        i = Te(e, r).slice();
      return er.__wbindgen_export2(e, 4 * r, 4), i
    } finally {
      er.__wbindgen_add_to_stack_pointer(16)
    }
  }
  sbEnableClusterShapeMatching(t, e, r) {
    er.rawsoftbodyset_sbEnableClusterShapeMatching(this.__wbg_ptr, t, e, r)
  }
  sbEnableVolumePreservation(t, e) {
    er.rawsoftbodyset_sbEnableVolumePreservation(this.__wbg_ptr, t, e)
  }
  sbGravityScale(t) {
    return er.rawsoftbodyset_sbGravityScale(this.__wbg_ptr, t)
  }
  sbHasPendingTears(t) {
    return 0 !== er.rawsoftbodyset_sbHasPendingTears(this.__wbg_ptr, t)
  }
  sbIsClusterLive(t, e) {
    return 0 !== er.rawsoftbodyset_sbIsClusterLive(this.__wbg_ptr, t, e)
  }
  sbIsEnabled(t) {
    return 0 !== er.rawsoftbodyset_sbIsEnabled(this.__wbg_ptr, t)
  }
  sbIsParticleDamaged(t, e) {
    return 0 !== er.rawsoftbodyset_sbIsParticleDamaged(this.__wbg_ptr, t, e)
  }
  sbIsParticleOnSurface(t, e) {
    return 0 !== er.rawsoftbodyset_sbIsParticleOnSurface(this.__wbg_ptr, t, e)
  }
  sbIsParticlePinned(t, e) {
    return 0 !== er.rawsoftbodyset_sbIsParticlePinned(this.__wbg_ptr, t, e)
  }
  sbIsSleeping(t) {
    return 0 !== er.rawsoftbodyset_sbIsSleeping(this.__wbg_ptr, t)
  }
  sbLinearDamping(t) {
    return er.rawsoftbodyset_sbLinearDamping(this.__wbg_ptr, t)
  }
  sbMass(t) {
    return er.rawsoftbodyset_sbMass(this.__wbg_ptr, t)
  }
  sbMaterial(t) {
    const e = er.rawsoftbodyset_sbMaterial(this.__wbg_ptr, t);
    return Nt.__wrap(e)
  }
  sbMeshCluster(t, e) {
    const r = er.rawsoftbodyset_sbMeshCluster(this.__wbg_ptr, t, e);
    return r === Number.MAX_SAFE_INTEGER ? void 0 : r
  }
  sbMeshCollider(t, e) {
    try {
      const s = er.__wbindgen_add_to_stack_pointer(-16);
      er.rawsoftbodyset_sbMeshCollider(s, this.__wbg_ptr, t, e);
      var r = Ne().getInt32(s + 0, !0),
        i = Ne().getFloat64(s + 8, !0);
      return 0 === r ? void 0 : i
    } finally {
      er.__wbindgen_add_to_stack_pointer(16)
    }
  }
  sbMeshCollisionEnabled(t, e) {
    return 0 !== er.rawsoftbodyset_sbMeshCollisionEnabled(this.__wbg_ptr, t, e)
  }
  sbMeshIndices(t, e) {
    try {
      const n = er.__wbindgen_add_to_stack_pointer(-16);
      er.rawsoftbodyset_sbMeshIndices(n, this.__wbg_ptr, t, e);
      var r = Ne().getInt32(n + 0, !0),
        i = Ne().getInt32(n + 4, !0),
        s = Te(r, i).slice();
      return er.__wbindgen_export2(r, 4 * i, 4), s
    } finally {
      er.__wbindgen_add_to_stack_pointer(16)
    }
  }
  sbMeshIsOriented(t, e) {
    return 0 !== er.rawsoftbodyset_sbMeshIsOriented(this.__wbg_ptr, t, e)
  }
  sbMeshIsSkinned(t, e) {
    return 0 !== er.rawsoftbodyset_sbMeshIsSkinned(this.__wbg_ptr, t, e)
  }
  sbMeshOfCollider(t, e) {
    const r = er.rawsoftbodyset_sbMeshOfCollider(this.__wbg_ptr, t, e);
    return r === Number.MAX_SAFE_INTEGER ? void 0 : r
  }
  sbMeshVertices(t, e) {
    try {
      const n = er.__wbindgen_add_to_stack_pointer(-16);
      er.rawsoftbodyset_sbMeshVertices(n, this.__wbg_ptr, t, e);
      var r = Ne().getInt32(n + 0, !0),
        i = Ne().getInt32(n + 4, !0),
        s = Me(r, i).slice();
      return er.__wbindgen_export2(r, 4 * i, 4), s
    } finally {
      er.__wbindgen_add_to_stack_pointer(16)
    }
  }
  sbNumAttachments(t) {
    return er.rawsoftbodyset_sbNumAttachments(this.__wbg_ptr, t) >>> 0
  }
  sbNumCells(t) {
    return er.rawsoftbodyset_sbNumCells(this.__wbg_ptr, t) >>> 0
  }
  sbNumClusters(t) {
    return er.rawsoftbodyset_sbNumClusters(this.__wbg_ptr, t) >>> 0
  }
  sbNumDihedrals(t) {
    return er.rawsoftbodyset_sbNumDihedrals(this.__wbg_ptr, t) >>> 0
  }
  sbNumEdges(t) {
    return er.rawsoftbodyset_sbNumEdges(this.__wbg_ptr, t) >>> 0
  }
  sbNumMeshes(t) {
    return er.rawsoftbodyset_sbNumMeshes(this.__wbg_ptr, t) >>> 0
  }
  sbNumParticles(t) {
    return er.rawsoftbodyset_sbNumParticles(this.__wbg_ptr, t) >>> 0
  }
  sbOrigin(t) {
    try {
      const i = er.__wbindgen_add_to_stack_pointer(-16);
      er.rawsoftbodyset_sbOrigin(i, this.__wbg_ptr, t);
      var e = Ne().getInt32(i + 0, !0),
        r = Ne().getFloat64(i + 8, !0);
      return 0 === e ? void 0 : r
    } finally {
      er.__wbindgen_add_to_stack_pointer(16)
    }
  }
  sbParticleMass(t, e) {
    return er.rawsoftbodyset_sbParticleMass(this.__wbg_ptr, t, e)
  }
  sbParticlePosition(t, e, r) {
    try {
      er.rawsoftbodyset_sbParticlePosition(this.__wbg_ptr, t, e, Ie(r))
    } finally {
      Ue[Qe++] = void 0
    }
  }
  sbParticlePositions(t) {
    try {
      const s = er.__wbindgen_add_to_stack_pointer(-16);
      er.rawsoftbodyset_sbParticlePositions(s, this.__wbg_ptr, t);
      var e = Ne().getInt32(s + 0, !0),
        r = Ne().getInt32(s + 4, !0),
        i = Me(e, r).slice();
      return er.__wbindgen_export2(e, 4 * r, 4), i
    } finally {
      er.__wbindgen_add_to_stack_pointer(16)
    }
  }
  sbParticleRadius(t) {
    return er.rawsoftbodyset_sbParticleRadius(this.__wbg_ptr, t)
  }
  sbParticleRestPosition(t, e, r) {
    try {
      er.rawsoftbodyset_sbParticleRestPosition(this.__wbg_ptr, t, e, Ie(r))
    } finally {
      Ue[Qe++] = void 0
    }
  }
  sbParticleVelocities(t) {
    try {
      const s = er.__wbindgen_add_to_stack_pointer(-16);
      er.rawsoftbodyset_sbParticleVelocities(s, this.__wbg_ptr, t);
      var e = Ne().getInt32(s + 0, !0),
        r = Ne().getInt32(s + 4, !0),
        i = Me(e, r).slice();
      return er.__wbindgen_export2(e, 4 * r, 4), i
    } finally {
      er.__wbindgen_add_to_stack_pointer(16)
    }
  }
  sbParticleVelocity(t, e, r) {
    try {
      er.rawsoftbodyset_sbParticleVelocity(this.__wbg_ptr, t, e, Ie(r))
    } finally {
      Ue[Qe++] = void 0
    }
  }
  sbPieces(t) {
    try {
      const s = er.__wbindgen_add_to_stack_pointer(-16);
      er.rawsoftbodyset_sbPieces(s, this.__wbg_ptr, t);
      var e = Ne().getInt32(s + 0, !0),
        r = Ne().getInt32(s + 4, !0),
        i = function(t, e) {
          return t >>>= 0, (null !== je && 0 !== je.byteLength || (je = new Float64Array(er.memory.buffer)), je).subarray(t / 8, t / 8 + e)
        }(e, r).slice();
      return er.__wbindgen_export2(e, 8 * r, 8), i
    } finally {
      er.__wbindgen_add_to_stack_pointer(16)
    }
  }
  sbResetForces(t, e) {
    er.rawsoftbodyset_sbResetForces(this.__wbg_ptr, t, e)
  }
  sbResetPlasticity(t) {
    er.rawsoftbodyset_sbResetPlasticity(this.__wbg_ptr, t)
  }
  sbRestVolume(t) {
    return er.rawsoftbodyset_sbRestVolume(this.__wbg_ptr, t)
  }
  sbRootBody(t) {
    return er.rawsoftbodyset_sbRootBody(this.__wbg_ptr, t)
  }
  sbSetAdditionalPgsIterations(t, e) {
    er.rawsoftbodyset_sbSetAdditionalPgsIterations(this.__wbg_ptr, t, e)
  }
  sbSetClusterEdgeSoftness(t, e, r, i) {
    er.rawsoftbodyset_sbSetClusterEdgeSoftness(this.__wbg_ptr, t, e, qe(r) ? Number.MAX_SAFE_INTEGER : Math.fround(r), qe(i) ? Number.MAX_SAFE_INTEGER : Math.fround(i))
  }
  sbSetClusterKinematicTarget(t, e, r, i) {
    xe(r, Lt), xe(i, xt), er.rawsoftbodyset_sbSetClusterKinematicTarget(this.__wbg_ptr, t, e, r.__wbg_ptr, i.__wbg_ptr)
  }
  sbSetClusterPinned(t, e, r) {
    er.rawsoftbodyset_sbSetClusterPinned(this.__wbg_ptr, t, e, r)
  }
  sbSetClusterStiffnessScale(t, e, r) {
    er.rawsoftbodyset_sbSetClusterStiffnessScale(this.__wbg_ptr, t, e, r)
  }
  sbSetClusterTearResistance(t, e, r) {
    er.rawsoftbodyset_sbSetClusterTearResistance(this.__wbg_ptr, t, e, r)
  }
  sbSetEnabled(t, e) {
    er.rawsoftbodyset_sbSetEnabled(this.__wbg_ptr, t, e)
  }
  sbSetMaterial(t, e) {
    xe(e, Nt), er.rawsoftbodyset_sbSetMaterial(this.__wbg_ptr, t, e.__wbg_ptr)
  }
  sbSetParticleKinematicTarget(t, e, r) {
    xe(r, Lt), er.rawsoftbodyset_sbSetParticleKinematicTarget(this.__wbg_ptr, t, e, r.__wbg_ptr)
  }
  sbSetParticlePinned(t, e, r) {
    er.rawsoftbodyset_sbSetParticlePinned(this.__wbg_ptr, t, e, r)
  }
  sbSetParticlePosition(t, e, r) {
    xe(r, Lt), er.rawsoftbodyset_sbSetParticlePosition(this.__wbg_ptr, t, e, r.__wbg_ptr)
  }
  sbSetParticleVelocity(t, e, r) {
    xe(r, Lt), er.rawsoftbodyset_sbSetParticleVelocity(this.__wbg_ptr, t, e, r.__wbg_ptr)
  }
  sbSetSolver(t, e) {
    er.rawsoftbodyset_sbSetSolver(this.__wbg_ptr, t, e)
  }
  sbSetUserData(t, e) {
    er.rawsoftbodyset_sbSetUserData(this.__wbg_ptr, t, e)
  }
  sbSetVolumeFactor(t, e) {
    er.rawsoftbodyset_sbSetVolumeFactor(this.__wbg_ptr, t, e)
  }
  sbSolver(t) {
    return er.rawsoftbodyset_sbSolver(this.__wbg_ptr, t)
  }
  sbTearCell(t, e) {
    er.rawsoftbodyset_sbTearCell(this.__wbg_ptr, t, e)
  }
  sbTearEdge(t, e) {
    er.rawsoftbodyset_sbTearEdge(this.__wbg_ptr, t, e)
  }
  sbTopologyVersion(t) {
    return er.rawsoftbodyset_sbTopologyVersion(this.__wbg_ptr, t) >>> 0
  }
  sbUserData(t) {
    return er.rawsoftbodyset_sbUserData(this.__wbg_ptr, t)
  }
  sbVolumeFactor(t) {
    return er.rawsoftbodyset_sbVolumeFactor(this.__wbg_ptr, t)
  }
  sbVolumePreservationEnabled(t) {
    return 0 !== er.rawsoftbodyset_sbVolumePreservationEnabled(this.__wbg_ptr, t)
  }
  sbVolume(t) {
    return er.rawsoftbodyset_sbVolume(this.__wbg_ptr, t)
  }
  sbWakeUp(t) {
    er.rawsoftbodyset_sbWakeUp(this.__wbg_ptr, t)
  }
  tear(t, e, r, i, s, n, o, a) {
    const _ = Ke(e, er.__wbindgen_export3),
      l = Ar,
      c = Ke(r, er.__wbindgen_export3),
      h = Ar;
    xe(i, pt), xe(s, At), xe(n, et), xe(o, dt), xe(a, ft);
    const d = er.rawsoftbodyset_tear(this.__wbg_ptr, t, _, l, c, h, i.__wbg_ptr, s.__wbg_ptr, n.__wbg_ptr, o.__wbg_ptr, a.__wbg_ptr);
    return 0 === d ? void 0 : zt.__wrap(d)
  }
  wakeUp(t, e, r) {
    xe(e, At), er.rawsoftbodyset_wakeUp(this.__wbg_ptr, t, e.__wbg_ptr, r)
  }
};
Symbol.dispose && (kt.prototype[Symbol.dispose] = kt.prototype.free), Object.freeze({
  Constraints: 0,
  0: "Constraints",
  Fem: 1,
  1: "Fem"
});
var zt = class t {
  static __wrap(e) {
    const r = Object.create(t.prototype);
    return r.__wbg_ptr = e, Re.register(r, r.__wbg_ptr, r), r
  }
  __destroy_into_raw() {
    const t = this.__wbg_ptr;
    return this.__wbg_ptr = 0, Re.unregister(this), t
  }
  free() {
    const t = this.__destroy_into_raw();
    er.__wbg_rawsoftbodytearevent_free(t, 0)
  }
  clusterSplitCluster(t) {
    return er.rawsoftbodytearevent_clusterSplitCluster(this.__wbg_ptr, t) >>> 0
  }
  clusterSplitKeepsProxy(t) {
    return 0 !== er.rawsoftbodytearevent_clusterSplitKeepsProxy(this.__wbg_ptr, t)
  }
  clusterSplitProxy(t) {
    return er.rawsoftbodytearevent_clusterSplitProxy(this.__wbg_ptr, t)
  }
  clusterSplitSoftBody(t) {
    return er.rawsoftbodytearevent_clusterSplitSoftBody(this.__wbg_ptr, t)
  }
  clusterSplitSource(t) {
    return er.rawsoftbodytearevent_clusterSplitSource(this.__wbg_ptr, t) >>> 0
  }
  insertedParticles() {
    try {
      const i = er.__wbindgen_add_to_stack_pointer(-16);
      er.rawsoftbodytearevent_insertedParticles(i, this.__wbg_ptr);
      var t = Ne().getInt32(i + 0, !0),
        e = Ne().getInt32(i + 4, !0),
        r = Te(t, e).slice();
      return er.__wbindgen_export2(t, 4 * e, 4), r
    } finally {
      er.__wbindgen_add_to_stack_pointer(16)
    }
  }
  movedJointFrom(t) {
    return er.rawsoftbodytearevent_movedJointFrom(this.__wbg_ptr, t)
  }
  movedJointTo(t) {
    return er.rawsoftbodytearevent_movedJointTo(this.__wbg_ptr, t)
  }
  movedJoint(t) {
    return er.rawsoftbodytearevent_movedJoint(this.__wbg_ptr, t)
  }
  numClusterSplits() {
    return er.rawsoftbodytearevent_numClusterSplits(this.__wbg_ptr) >>> 0
  }
  numMovedJoints() {
    return er.rawsoftbodytearevent_numMovedJoints(this.__wbg_ptr) >>> 0
  }
  numPieces() {
    return er.rawsoftbodytearevent_numPieces(this.__wbg_ptr) >>> 0
  }
  particleDestinationBody(t) {
    try {
      const i = er.__wbindgen_add_to_stack_pointer(-16);
      er.rawsoftbodytearevent_particleDestinationBody(i, this.__wbg_ptr, t);
      var e = Ne().getInt32(i + 0, !0),
        r = Ne().getFloat64(i + 8, !0);
      return 0 === e ? void 0 : r
    } finally {
      er.__wbindgen_add_to_stack_pointer(16)
    }
  }
  particleDestinationIndex(t) {
    const e = er.rawsoftbodytearevent_particleDestinationIndex(this.__wbg_ptr, t);
    return e === Number.MAX_SAFE_INTEGER ? void 0 : e
  }
  pieceClusters(t) {
    try {
      const s = er.__wbindgen_add_to_stack_pointer(-16);
      er.rawsoftbodytearevent_pieceClusters(s, this.__wbg_ptr, t);
      var e = Ne().getInt32(s + 0, !0),
        r = Ne().getInt32(s + 4, !0),
        i = Te(e, r).slice();
      return er.__wbindgen_export2(e, 4 * r, 4), i
    } finally {
      er.__wbindgen_add_to_stack_pointer(16)
    }
  }
  pieceParticles(t) {
    try {
      const s = er.__wbindgen_add_to_stack_pointer(-16);
      er.rawsoftbodytearevent_pieceParticles(s, this.__wbg_ptr, t);
      var e = Ne().getInt32(s + 0, !0),
        r = Ne().getInt32(s + 4, !0),
        i = Te(e, r).slice();
      return er.__wbindgen_export2(e, 4 * r, 4), i
    } finally {
      er.__wbindgen_add_to_stack_pointer(16)
    }
  }
  pieceSoftBody(t) {
    return er.rawsoftbodytearevent_pieceSoftBody(this.__wbg_ptr, t)
  }
  removedEdges() {
    try {
      const i = er.__wbindgen_add_to_stack_pointer(-16);
      er.rawsoftbodytearevent_removedEdges(i, this.__wbg_ptr);
      var t = Ne().getInt32(i + 0, !0),
        e = Ne().getInt32(i + 4, !0),
        r = Te(t, e).slice();
      return er.__wbindgen_export2(t, 4 * e, 4), r
    } finally {
      er.__wbindgen_add_to_stack_pointer(16)
    }
  }
  seeds() {
    try {
      const i = er.__wbindgen_add_to_stack_pointer(-16);
      er.rawsoftbodytearevent_seeds(i, this.__wbg_ptr);
      var t = Ne().getInt32(i + 0, !0),
        e = Ne().getInt32(i + 4, !0),
        r = Te(t, e).slice();
      return er.__wbindgen_export2(t, 4 * e, 4), r
    } finally {
      er.__wbindgen_add_to_stack_pointer(16)
    }
  }
  softBody() {
    return er.rawsoftbodytearevent_softBody(this.__wbg_ptr)
  }
  splitParticles() {
    try {
      const i = er.__wbindgen_add_to_stack_pointer(-16);
      er.rawsoftbodytearevent_splitParticles(i, this.__wbg_ptr);
      var t = Ne().getInt32(i + 0, !0),
        e = Ne().getInt32(i + 4, !0),
        r = Te(t, e).slice();
      return er.__wbindgen_export2(t, 4 * e, 4), r
    } finally {
      er.__wbindgen_add_to_stack_pointer(16)
    }
  }
  tornCells() {
    try {
      const i = er.__wbindgen_add_to_stack_pointer(-16);
      er.rawsoftbodytearevent_tornCells(i, this.__wbg_ptr);
      var t = Ne().getInt32(i + 0, !0),
        e = Ne().getInt32(i + 4, !0),
        r = Te(t, e).slice();
      return er.__wbindgen_export2(t, 4 * e, 4), r
    } finally {
      er.__wbindgen_add_to_stack_pointer(16)
    }
  }
  tornEdges() {
    try {
      const i = er.__wbindgen_add_to_stack_pointer(-16);
      er.rawsoftbodytearevent_tornEdges(i, this.__wbg_ptr);
      var t = Ne().getInt32(i + 0, !0),
        e = Ne().getInt32(i + 4, !0),
        r = Te(t, e).slice();
      return er.__wbindgen_export2(t, 4 * e, 4), r
    } finally {
      er.__wbindgen_add_to_stack_pointer(16)
    }
  }
};
Symbol.dispose && (zt.prototype[Symbol.dispose] = zt.prototype.free), Object.freeze({
  Both: 0,
  0: "Both",
  Compression: 1,
  1: "Compression",
  Tension: 2,
  2: "Tension"
}), Object.freeze({
  Direct: 0,
  0: "Direct",
  DirectByPosition: 1,
  1: "DirectByPosition",
  Skinned: 2,
  2: "Skinned"
}), Object.freeze({
  Keep: 0,
  0: "Keep",
  StandDown: 1,
  1: "StandDown",
  AlongNormal: 2,
  2: "AlongNormal"
});
var jt = class t {
  static __wrap(e) {
    const r = Object.create(t.prototype);
    return r.__wbg_ptr = e, Ce.register(r, r.__wbg_ptr, r), r
  }
  __destroy_into_raw() {
    const t = this.__wbg_ptr;
    return this.__wbg_ptr = 0, Ce.unregister(this), t
  }
  free() {
    const t = this.__destroy_into_raw();
    er.__wbg_rawsoftrecoverysettings_free(t, 0)
  }
  get authoredVelocityMargin() {
    return 0 !== er.rawsoftrecoverysettings_authoredVelocityMargin(this.__wbg_ptr)
  }
  get crossBodyDetection() {
    return 0 !== er.rawsoftrecoverysettings_crossBodyDetection(this.__wbg_ptr)
  }
  get crossBodyExpelGate() {
    return 0 !== er.rawsoftrecoverysettings_crossBodyExpelGate(this.__wbg_ptr)
  }
  get crossingRepulsionGuide() {
    return 0 !== er.rawsoftrecoverysettings_crossingRepulsionGuide(this.__wbg_ptr)
  }
  get crossingRepulsionSelfGuide() {
    return 0 !== er.rawsoftrecoverysettings_crossingRepulsionSelfGuide(this.__wbg_ptr)
  }
  get crossingRepulsion() {
    return 0 !== er.rawsoftrecoverysettings_crossingRepulsion(this.__wbg_ptr)
  }
  get detectionMotionGating() {
    return 0 !== er.rawsoftrecoverysettings_detectionMotionGating(this.__wbg_ptr)
  }
  get edgeSpeculation() {
    return 0 !== er.rawsoftrecoverysettings_edgeSpeculation(this.__wbg_ptr)
  }
  get edgeStandDown() {
    return 0 !== er.rawsoftrecoverysettings_edgeStandDown(this.__wbg_ptr)
  }
  get invertedCellDetection() {
    return 0 !== er.rawsoftrecoverysettings_invertedCellDetection(this.__wbg_ptr)
  }
  constructor() {
    const t = er.rawsoftrecoverysettings_new();
    return this.__wbg_ptr = t, Ce.register(this, this.__wbg_ptr, this), this
  }
  get overlapConstraintPace() {
    return er.rawsoftrecoverysettings_overlapConstraintPace(this.__wbg_ptr)
  }
  get overlapConstraints() {
    return 0 !== er.rawsoftrecoverysettings_overlapConstraints(this.__wbg_ptr)
  }
  get overlapEdgeStandDown() {
    return 0 !== er.rawsoftrecoverysettings_overlapEdgeStandDown(this.__wbg_ptr)
  }
  get overlapKeptDepth() {
    return er.rawsoftrecoverysettings_overlapKeptDepth(this.__wbg_ptr)
  }
  get overlapMultiVolume() {
    return 0 !== er.rawsoftrecoverysettings_overlapMultiVolume(this.__wbg_ptr)
  }
  get overlapNormalPush() {
    return 0 !== er.rawsoftrecoverysettings_overlapNormalPush(this.__wbg_ptr)
  }
  get overlapPatchConstraints() {
    return er.rawsoftrecoverysettings_overlapPatchConstraints(this.__wbg_ptr)
  }
  get overlapPatience() {
    return er.rawsoftrecoverysettings_overlapPatience(this.__wbg_ptr) >>> 0
  }
  get overlapProgressMargin() {
    return er.rawsoftrecoverysettings_overlapProgressMargin(this.__wbg_ptr)
  }
  get overlapRigid() {
    return 0 !== er.rawsoftrecoverysettings_overlapRigid(this.__wbg_ptr)
  }
  get overlapSelfRegions() {
    return 0 !== er.rawsoftrecoverysettings_overlapSelfRegions(this.__wbg_ptr)
  }
  get overlapSkinVolume() {
    return 0 !== er.rawsoftrecoverysettings_overlapSkinVolume(this.__wbg_ptr)
  }
  get overlapSkipSelfTangled() {
    return 0 !== er.rawsoftrecoverysettings_overlapSkipSelfTangled(this.__wbg_ptr)
  }
  get overlapSplit() {
    return er.rawsoftrecoverysettings_overlapSplit(this.__wbg_ptr) >>> 0
  }
  get recoveryPace() {
    return er.rawsoftrecoverysettings_recoveryPace(this.__wbg_ptr)
  }
  get selfCrossingDetection() {
    return 0 !== er.rawsoftrecoverysettings_selfCrossingDetection(this.__wbg_ptr)
  }
  get selfStandDown() {
    return 0 !== er.rawsoftrecoverysettings_selfStandDown(this.__wbg_ptr)
  }
  set authoredVelocityMargin(t) {
    er.rawsoftrecoverysettings_set_authoredVelocityMargin(this.__wbg_ptr, t)
  }
  set crossBodyDetection(t) {
    er.rawsoftrecoverysettings_set_crossBodyDetection(this.__wbg_ptr, t)
  }
  set crossBodyExpelGate(t) {
    er.rawsoftrecoverysettings_set_crossBodyExpelGate(this.__wbg_ptr, t)
  }
  set crossingRepulsionGuide(t) {
    er.rawsoftrecoverysettings_set_crossingRepulsionGuide(this.__wbg_ptr, t)
  }
  set crossingRepulsionSelfGuide(t) {
    er.rawsoftrecoverysettings_set_crossingRepulsionSelfGuide(this.__wbg_ptr, t)
  }
  set crossingRepulsion(t) {
    er.rawsoftrecoverysettings_set_crossingRepulsion(this.__wbg_ptr, t)
  }
  set detectionMotionGating(t) {
    er.rawsoftrecoverysettings_set_detectionMotionGating(this.__wbg_ptr, t)
  }
  set edgeSpeculation(t) {
    er.rawsoftrecoverysettings_set_edgeSpeculation(this.__wbg_ptr, t)
  }
  set edgeStandDown(t) {
    er.rawsoftrecoverysettings_set_edgeStandDown(this.__wbg_ptr, t)
  }
  set invertedCellDetection(t) {
    er.rawsoftrecoverysettings_set_invertedCellDetection(this.__wbg_ptr, t)
  }
  set overlapConstraintPace(t) {
    er.rawsoftrecoverysettings_set_overlapConstraintPace(this.__wbg_ptr, t)
  }
  set overlapConstraints(t) {
    er.rawsoftrecoverysettings_set_overlapConstraints(this.__wbg_ptr, t)
  }
  set overlapEdgeStandDown(t) {
    er.rawsoftrecoverysettings_set_overlapEdgeStandDown(this.__wbg_ptr, t)
  }
  set overlapKeptDepth(t) {
    er.rawsoftrecoverysettings_set_overlapKeptDepth(this.__wbg_ptr, t)
  }
  set overlapMultiVolume(t) {
    er.rawsoftrecoverysettings_set_overlapMultiVolume(this.__wbg_ptr, t)
  }
  set overlapNormalPush(t) {
    er.rawsoftrecoverysettings_set_overlapNormalPush(this.__wbg_ptr, t)
  }
  set overlapPatchConstraints(t) {
    er.rawsoftrecoverysettings_set_overlapPatchConstraints(this.__wbg_ptr, t)
  }
  set overlapPatience(t) {
    er.rawsoftrecoverysettings_set_overlapPatience(this.__wbg_ptr, t)
  }
  set overlapProgressMargin(t) {
    er.rawsoftrecoverysettings_set_overlapProgressMargin(this.__wbg_ptr, t)
  }
  set overlapRigid(t) {
    er.rawsoftrecoverysettings_set_overlapRigid(this.__wbg_ptr, t)
  }
  set overlapSelfRegions(t) {
    er.rawsoftrecoverysettings_set_overlapSelfRegions(this.__wbg_ptr, t)
  }
  set overlapSkinVolume(t) {
    er.rawsoftrecoverysettings_set_overlapSkinVolume(this.__wbg_ptr, t)
  }
  set overlapSkipSelfTangled(t) {
    er.rawsoftrecoverysettings_set_overlapSkipSelfTangled(this.__wbg_ptr, t)
  }
  set overlapSplit(t) {
    er.rawsoftrecoverysettings_set_overlapSplit(this.__wbg_ptr, t)
  }
  set recoveryPace(t) {
    er.rawsoftrecoverysettings_set_recoveryPace(this.__wbg_ptr, t)
  }
  set selfCrossingDetection(t) {
    er.rawsoftrecoverysettings_set_selfCrossingDetection(this.__wbg_ptr, t)
  }
  set selfStandDown(t) {
    er.rawsoftrecoverysettings_set_selfStandDown(this.__wbg_ptr, t)
  }
};
Symbol.dispose && (jt.prototype[Symbol.dispose] = jt.prototype.free);
var Gt = class {
  __destroy_into_raw() {
    const t = this.__wbg_ptr;
    return this.__wbg_ptr = 0, Ee.unregister(this), t
  }
  free() {
    const t = this.__destroy_into_raw();
    er.__wbg_rawvhacdparameters_free(t, 0)
  }
  get alpha() {
    return er.rawvhacdparameters_alpha(this.__wbg_ptr)
  }
  get beta() {
    return er.rawvhacdparameters_beta(this.__wbg_ptr)
  }
  get concavity() {
    return er.rawvhacdparameters_concavity(this.__wbg_ptr)
  }
  get convex_hull_approximation() {
    return 0 !== er.rawvhacdparameters_convex_hull_approximation(this.__wbg_ptr)
  }
  get convex_hull_downsampling() {
    return er.rawvhacdparameters_convex_hull_downsampling(this.__wbg_ptr) >>> 0
  }
  get max_convex_hulls() {
    return er.rawvhacdparameters_max_convex_hulls(this.__wbg_ptr) >>> 0
  }
  constructor() {
    const t = er.rawvhacdparameters_new();
    return this.__wbg_ptr = t, Ee.register(this, this.__wbg_ptr, this), this
  }
  get plane_downsampling() {
    return er.rawvhacdparameters_plane_downsampling(this.__wbg_ptr) >>> 0
  }
  get resolution() {
    return er.rawvhacdparameters_resolution(this.__wbg_ptr) >>> 0
  }
  set alpha(t) {
    er.rawvhacdparameters_set_alpha(this.__wbg_ptr, t)
  }
  set beta(t) {
    er.rawvhacdparameters_set_beta(this.__wbg_ptr, t)
  }
  set concavity(t) {
    er.rawvhacdparameters_set_concavity(this.__wbg_ptr, t)
  }
  set convex_hull_approximation(t) {
    er.rawvhacdparameters_set_convex_hull_approximation(this.__wbg_ptr, t)
  }
  set convex_hull_downsampling(t) {
    er.rawvhacdparameters_set_convex_hull_downsampling(this.__wbg_ptr, t)
  }
  set max_convex_hulls(t) {
    er.rawvhacdparameters_set_max_convex_hulls(this.__wbg_ptr, t)
  }
  set plane_downsampling(t) {
    er.rawvhacdparameters_set_plane_downsampling(this.__wbg_ptr, t)
  }
  set resolution(t) {
    er.rawvhacdparameters_set_resolution(this.__wbg_ptr, t)
  }
};
Symbol.dispose && (Gt.prototype[Symbol.dispose] = Gt.prototype.free);
var Lt = class t {
  static __wrap(e) {
    const r = Object.create(t.prototype);
    return r.__wbg_ptr = e, Pe.register(r, r.__wbg_ptr, r), r
  }
  __destroy_into_raw() {
    const t = this.__wbg_ptr;
    return this.__wbg_ptr = 0, Pe.unregister(this), t
  }
  free() {
    const t = this.__destroy_into_raw();
    er.__wbg_rawvector_free(t, 0)
  }
  constructor(t, e, r) {
    const i = er.rawvector_new(t, e, r);
    return this.__wbg_ptr = i, Pe.register(this, this.__wbg_ptr, this), this
  }
  set x(t) {
    er.rawvector_set_x(this.__wbg_ptr, t)
  }
  set y(t) {
    er.rawvector_set_y(this.__wbg_ptr, t)
  }
  set z(t) {
    er.rawvector_set_z(this.__wbg_ptr, t)
  }
  get x() {
    return er.rawvector_x(this.__wbg_ptr)
  }
  xyz() {
    const e = er.rawvector_xyz(this.__wbg_ptr);
    return t.__wrap(e)
  }
  xzy() {
    const e = er.rawvector_xzy(this.__wbg_ptr);
    return t.__wrap(e)
  }
  get y() {
    return er.rawvector_y(this.__wbg_ptr)
  }
  yxz() {
    const e = er.rawvector_yxz(this.__wbg_ptr);
    return t.__wrap(e)
  }
  yzx() {
    const e = er.rawvector_yzx(this.__wbg_ptr);
    return t.__wrap(e)
  }
  get z() {
    return er.rawvector_z(this.__wbg_ptr)
  }
  static zero() {
    const e = er.rawvector_zero();
    return t.__wrap(e)
  }
  zxy() {
    const e = er.rawvector_zxy(this.__wbg_ptr);
    return t.__wrap(e)
  }
  zyx() {
    const e = er.rawvector_zyx(this.__wbg_ptr);
    return t.__wrap(e)
  }
};
Symbol.dispose && (Lt.prototype[Symbol.dispose] = Lt.prototype.free);
var Ht = "undefined" == typeof FinalizationRegistry ? {
    register: () => {},
    unregister: () => {}
  } : new FinalizationRegistry(t => er.__wbg_rawbroadphase_free(t, 1)),
  Vt = "undefined" == typeof FinalizationRegistry ? {
    register: () => {},
    unregister: () => {}
  } : new FinalizationRegistry(t => er.__wbg_rawccdsolver_free(t, 1)),
  Ot = "undefined" == typeof FinalizationRegistry ? {
    register: () => {},
    unregister: () => {}
  } : new FinalizationRegistry(t => er.__wbg_rawcharactercollision_free(t, 1)),
  Xt = "undefined" == typeof FinalizationRegistry ? {
    register: () => {},
    unregister: () => {}
  } : new FinalizationRegistry(t => er.__wbg_rawcolliderset_free(t, 1)),
  Wt = "undefined" == typeof FinalizationRegistry ? {
    register: () => {},
    unregister: () => {}
  } : new FinalizationRegistry(t => er.__wbg_rawcollidershapecasthit_free(t, 1)),
  Jt = "undefined" == typeof FinalizationRegistry ? {
    register: () => {},
    unregister: () => {}
  } : new FinalizationRegistry(t => er.__wbg_rawcontactforceevent_free(t, 1)),
  Ut = "undefined" == typeof FinalizationRegistry ? {
    register: () => {},
    unregister: () => {}
  } : new FinalizationRegistry(t => er.__wbg_rawcontactmanifold_free(t, 1)),
  Yt = "undefined" == typeof FinalizationRegistry ? {
    register: () => {},
    unregister: () => {}
  } : new FinalizationRegistry(t => er.__wbg_rawcontactpair_free(t, 1)),
  qt = "undefined" == typeof FinalizationRegistry ? {
    register: () => {},
    unregister: () => {}
  } : new FinalizationRegistry(t => er.__wbg_rawconvexmeshdata_free(t, 1)),
  Kt = "undefined" == typeof FinalizationRegistry ? {
    register: () => {},
    unregister: () => {}
  } : new FinalizationRegistry(t => er.__wbg_rawdebugrenderpipeline_free(t, 1)),
  Zt = "undefined" == typeof FinalizationRegistry ? {
    register: () => {},
    unregister: () => {}
  } : new FinalizationRegistry(t => er.__wbg_rawdeserializedworld_free(t, 1)),
  Qt = "undefined" == typeof FinalizationRegistry ? {
    register: () => {},
    unregister: () => {}
  } : new FinalizationRegistry(t => er.__wbg_rawdynamicraycastvehiclecontroller_free(t, 1)),
  $t = "undefined" == typeof FinalizationRegistry ? {
    register: () => {},
    unregister: () => {}
  } : new FinalizationRegistry(t => er.__wbg_raweventqueue_free(t, 1)),
  te = "undefined" == typeof FinalizationRegistry ? {
    register: () => {},
    unregister: () => {}
  } : new FinalizationRegistry(t => er.__wbg_rawgenericjoint_free(t, 1)),
  ee = "undefined" == typeof FinalizationRegistry ? {
    register: () => {},
    unregister: () => {}
  } : new FinalizationRegistry(t => er.__wbg_rawimpulsejointset_free(t, 1)),
  re = "undefined" == typeof FinalizationRegistry ? {
    register: () => {},
    unregister: () => {}
  } : new FinalizationRegistry(t => er.__wbg_rawintegrationparameters_free(t, 1)),
  ie = "undefined" == typeof FinalizationRegistry ? {
    register: () => {},
    unregister: () => {}
  } : new FinalizationRegistry(t => er.__wbg_rawislandmanager_free(t, 1)),
  se = "undefined" == typeof FinalizationRegistry ? {
    register: () => {},
    unregister: () => {}
  } : new FinalizationRegistry(t => er.__wbg_rawkinematiccharactercontroller_free(t, 1)),
  ne = "undefined" == typeof FinalizationRegistry ? {
    register: () => {},
    unregister: () => {}
  } : new FinalizationRegistry(t => er.__wbg_rawmultibodyjointset_free(t, 1)),
  oe = "undefined" == typeof FinalizationRegistry ? {
    register: () => {},
    unregister: () => {}
  } : new FinalizationRegistry(t => er.__wbg_rawnarrowphase_free(t, 1)),
  ae = "undefined" == typeof FinalizationRegistry ? {
    register: () => {},
    unregister: () => {}
  } : new FinalizationRegistry(t => er.__wbg_rawphysicspipeline_free(t, 1)),
  _e = "undefined" == typeof FinalizationRegistry ? {
    register: () => {},
    unregister: () => {}
  } : new FinalizationRegistry(t => er.__wbg_rawpidcontroller_free(t, 1)),
  le = "undefined" == typeof FinalizationRegistry ? {
    register: () => {},
    unregister: () => {}
  } : new FinalizationRegistry(t => er.__wbg_rawpointcolliderprojection_free(t, 1)),
  ce = "undefined" == typeof FinalizationRegistry ? {
    register: () => {},
    unregister: () => {}
  } : new FinalizationRegistry(t => er.__wbg_rawpointprojection_free(t, 1)),
  he = "undefined" == typeof FinalizationRegistry ? {
    register: () => {},
    unregister: () => {}
  } : new FinalizationRegistry(t => er.__wbg_rawraycolliderhit_free(t, 1)),
  de = "undefined" == typeof FinalizationRegistry ? {
    register: () => {},
    unregister: () => {}
  } : new FinalizationRegistry(t => er.__wbg_rawraycolliderintersection_free(t, 1)),
  we = "undefined" == typeof FinalizationRegistry ? {
    register: () => {},
    unregister: () => {}
  } : new FinalizationRegistry(t => er.__wbg_rawrayintersection_free(t, 1)),
  pe = "undefined" == typeof FinalizationRegistry ? {
    register: () => {},
    unregister: () => {}
  } : new FinalizationRegistry(t => er.__wbg_rawrigidbodyset_free(t, 1)),
  ue = "undefined" == typeof FinalizationRegistry ? {
    register: () => {},
    unregister: () => {}
  } : new FinalizationRegistry(t => er.__wbg_rawrotation_free(t, 1));
"undefined" == typeof FinalizationRegistry || new FinalizationRegistry(t => er.__wbg_rawsdpmatrix3_free(t, 1));
var ge = "undefined" == typeof FinalizationRegistry ? {
    register: () => {},
    unregister: () => {}
  } : new FinalizationRegistry(t => er.__wbg_rawserializationpipeline_free(t, 1)),
  be = "undefined" == typeof FinalizationRegistry ? {
    register: () => {},
    unregister: () => {}
  } : new FinalizationRegistry(t => er.__wbg_rawshape_free(t, 1)),
  fe = "undefined" == typeof FinalizationRegistry ? {
    register: () => {},
    unregister: () => {}
  } : new FinalizationRegistry(t => er.__wbg_rawshapecasthit_free(t, 1)),
  me = "undefined" == typeof FinalizationRegistry ? {
    register: () => {},
    unregister: () => {}
  } : new FinalizationRegistry(t => er.__wbg_rawshapecontact_free(t, 1)),
  ye = "undefined" == typeof FinalizationRegistry ? {
    register: () => {},
    unregister: () => {}
  } : new FinalizationRegistry(t => er.__wbg_rawsoftbodybuilder_free(t, 1)),
  Se = "undefined" == typeof FinalizationRegistry ? {
    register: () => {},
    unregister: () => {}
  } : new FinalizationRegistry(t => er.__wbg_rawsoftbodymaterial_free(t, 1)),
  ve = "undefined" == typeof FinalizationRegistry ? {
    register: () => {},
    unregister: () => {}
  } : new FinalizationRegistry(t => er.__wbg_rawsoftbodyset_free(t, 1)),
  Re = "undefined" == typeof FinalizationRegistry ? {
    register: () => {},
    unregister: () => {}
  } : new FinalizationRegistry(t => er.__wbg_rawsoftbodytearevent_free(t, 1)),
  Ce = "undefined" == typeof FinalizationRegistry ? {
    register: () => {},
    unregister: () => {}
  } : new FinalizationRegistry(t => er.__wbg_rawsoftrecoverysettings_free(t, 1)),
  Ee = "undefined" == typeof FinalizationRegistry ? {
    register: () => {},
    unregister: () => {}
  } : new FinalizationRegistry(t => er.__wbg_rawvhacdparameters_free(t, 1)),
  Pe = "undefined" == typeof FinalizationRegistry ? {
    register: () => {},
    unregister: () => {}
  } : new FinalizationRegistry(t => er.__wbg_rawvector_free(t, 1));

function Ae(t) {
  Ye === Ue.length && Ue.push(Ue.length + 1);
  const e = Ye;
  return Ye = Ue[e], Ue[e] = t, e
}

function xe(t, e) {
  if (!(t instanceof e)) throw new Error(`expected instance of ${e.name}`)
}

function Ie(t) {
  if (1 == Qe) throw new Error("out of js stack");
  return Ue[--Qe] = t, Qe
}

function Me(t, e) {
  return t >>>= 0, ze().subarray(t / 4, t / 4 + e)
}

function Fe(t, e) {
  return t >>>= 0, (null !== Ge && 0 !== Ge.byteLength || (Ge = new Int32Array(er.memory.buffer)), Ge).subarray(t / 4, t / 4 + e)
}

function Te(t, e) {
  return t >>>= 0, Ve().subarray(t / 4, t / 4 + e)
}

function De(t, e) {
  return t >>>= 0, Xe().subarray(t / 1, t / 1 + e)
}
var Be = null;

function Ne() {
  return (null === Be || !0 === Be.buffer.detached || void 0 === Be.buffer.detached && Be.buffer !== er.memory.buffer) && (Be = new DataView(er.memory.buffer)), Be
}
var ke = null;

function ze() {
  return null !== ke && 0 !== ke.byteLength || (ke = new Float32Array(er.memory.buffer)), ke
}
var je = null,
  Ge = null;

function Le(t, e) {
  return function(t, e) {
    return (Pr += e) >= 2146435072 && ((tr = new TextDecoder("utf-8", {
      ignoreBOM: !0,
      fatal: !0
    })).decode(), Pr = e), tr.decode(Xe().subarray(t, t + e))
  }(t >>> 0, e)
}
var He = null;

function Ve() {
  return null !== He && 0 !== He.byteLength || (He = new Uint32Array(er.memory.buffer)), He
}
var Oe = null;

function Xe() {
  return null !== Oe && 0 !== Oe.byteLength || (Oe = new Uint8Array(er.memory.buffer)), Oe
}

function We(t) {
  return Ue[t]
}

function Je(t, e) {
  try {
    return t.apply(this, e)
  } catch (t) {
    er.__wbindgen_export(Ae(t))
  }
}
var Ue = new Array(1024).fill(void 0);
Ue.push(void 0, null, !0, !1);
var Ye = Ue.length;

function qe(t) {
  return null == t
}

function Ke(t, e) {
  const r = e(4 * t.length, 4) >>> 0;
  return Ve().set(t, r / 4), Ar = t.length, r
}

function Ze(t, e) {
  const r = e(4 * t.length, 4) >>> 0;
  return ze().set(t, r / 4), Ar = t.length, r
}
var Qe = 1024;

function $e(t) {
  const e = We(t);
  return function(t) {
    t < 1028 || (Ue[t] = Ye, Ye = t)
  }(t), e
}
var tr = new TextDecoder("utf-8", {
  ignoreBOM: !0,
  fatal: !0
});
tr.decode();
var er, rr, ir, sr, nr, or, ar, _r, lr, cr, hr, dr, wr, pr, ur, gr, br, fr, mr, yr, Sr, vr, Rr, Cr, Er, Pr = 0,
  Ar = 0,
  xr = new Float32Array(16),
  Ir = class {
    constructor(t, e, r) {
      this.x = t, this.y = e, this.z = r
    }
  },
  Mr = class t {
    static new(t, e, r) {
      return new Ir(t, e, r)
    }
    static intoRaw(t) {
      return new Lt(t.x, t.y, t.z)
    }
    static zeros() {
      return t.new(0, 0, 0)
    }
    static fromBuffer(e, r) {
      return e ? (r ?? (r = t.zeros()), r.x = e[0], r.y = e[1], r.z = e[2], r) : null
    }
    static fromRaw(e) {
      if (!e) return null;
      let r = t.new(e.x, e.y, e.z);
      return e.free(), r
    }
    static copy(t, e) {
      t.x = e.x, t.y = e.y, t.z = e.z
    }
  },
  Fr = class {
    constructor(t, e, r, i) {
      this.x = t, this.y = e, this.z = r, this.w = i
    }
  },
  Tr = class t {
    static identity() {
      return new Fr(0, 0, 0, 1)
    }
    static fromBuffer(e, r) {
      return e ? (r ?? (r = t.identity()), r.x = e[0], r.y = e[1], r.z = e[2], r.w = e[3], r) : null
    }
    static fromRaw(t) {
      if (!t) return null;
      let e = new Fr(t.x, t.y, t.z, t.w);
      return t.free(), e
    }
    static intoRaw(t) {
      return new xt(t.x, t.y, t.z, t.w)
    }
    static copy(t, e) {
      t.x = e.x, t.y = e.y, t.z = e.z, t.w = e.w
    }
  },
  Dr = class {
    constructor(t) {
      this.elements = t
    }
    get m11() {
      return this.elements[0]
    }
    get m12() {
      return this.elements[1]
    }
    get m21() {
      return this.m12
    }
    get m13() {
      return this.elements[2]
    }
    get m31() {
      return this.m13
    }
    get m22() {
      return this.elements[3]
    }
    get m23() {
      return this.elements[4]
    }
    get m32() {
      return this.m23
    }
    get m33() {
      return this.elements[5]
    }
  },
  Br = class {
    static fromBuffer(t, e) {
      return t ? (e ?? (e = new Dr(t)), e.elements[0] = t[0], e.elements[1] = t[1], e.elements[2] = t[2], e.elements[3] = t[3], e.elements[4] = t[4], e.elements[5] = t[5], e) : null
    }
    static fromRaw(t) {
      const e = new Dr(t.elements());
      return t.free(), e
    }
  };
! function(t) {
  t[t.Dynamic = 0] = "Dynamic", t[t.Fixed = 1] = "Fixed", t[t.KinematicPositionBased = 2] = "KinematicPositionBased", t[t.KinematicVelocityBased = 3] = "KinematicVelocityBased", t[t.SoftFrame = 4] = "SoftFrame"
}(rr || (rr = {}));
var Nr = class {
    constructor(t, e, r) {
      this.rawSet = t, this.colliderSet = e, this.handle = r
    }
    finalizeDeserialization(t) {
      this.colliderSet = t
    }
    isValid() {
      return this.rawSet.contains(this.handle)
    }
    lockTranslations(t, e) {
      return this.rawSet.rbLockTranslations(this.handle, t, e)
    }
    lockRotations(t, e) {
      return this.rawSet.rbLockRotations(this.handle, t, e)
    }
    setEnabledTranslations(t, e, r, i) {
      return this.rawSet.rbSetEnabledTranslations(this.handle, t, e, r, i)
    }
    restrictTranslations(t, e, r, i) {
      this.setEnabledTranslations(t, e, r, i)
    }
    setEnabledRotations(t, e, r, i) {
      return this.rawSet.rbSetEnabledRotations(this.handle, t, e, r, i)
    }
    restrictRotations(t, e, r, i) {
      this.setEnabledRotations(t, e, r, i)
    }
    dominanceGroup() {
      return this.rawSet.rbDominanceGroup(this.handle)
    }
    setDominanceGroup(t) {
      this.rawSet.rbSetDominanceGroup(this.handle, t)
    }
    additionalSolverIterations() {
      return this.rawSet.rbAdditionalSolverIterations(this.handle)
    }
    additionalPgsIterations() {
      return this.rawSet.rbAdditionalPgsIterations(this.handle)
    }
    setAdditionalPgsIterations(t) {
      this.rawSet.rbSetAdditionalPgsIterations(this.handle, t)
    }
    isSoftFrame() {
      return this.rawSet.rbIsSoftFrame(this.handle)
    }
    softBody() {
      let t = this.rawSet.rbSoftBody(this.handle);
      return void 0 === t ? null : t
    }
    softCluster() {
      let t = this.rawSet.rbSoftCluster(this.handle);
      return void 0 === t ? null : t
    }
    setAdditionalSolverIterations(t) {
      this.rawSet.rbSetAdditionalSolverIterations(this.handle, t)
    }
    enableCcd(t) {
      this.rawSet.rbEnableCcd(this.handle, t)
    }
    setSoftCcdPrediction(t) {
      this.rawSet.rbSetSoftCcdPrediction(this.handle, t)
    }
    softCcdPrediction() {
      return this.rawSet.rbSoftCcdPrediction(this.handle)
    }
    translation(t) {
      return this.rawSet.rbTranslation(this.handle, xr), Mr.fromBuffer(xr, t)
    }
    rotation(t) {
      return this.rawSet.rbRotation(this.handle, xr), Tr.fromBuffer(xr, t)
    }
    nextTranslation(t) {
      return this.rawSet.rbNextTranslation(this.handle, xr), Mr.fromBuffer(xr, t)
    }
    nextRotation(t) {
      return this.rawSet.rbNextRotation(this.handle, xr), Tr.fromBuffer(xr, t)
    }
    setTranslation(t, e) {
      this.rawSet.rbSetTranslation(this.handle, t.x, t.y, t.z, e)
    }
    setLinvel(t, e) {
      let r = Mr.intoRaw(t);
      this.rawSet.rbSetLinvel(this.handle, r, e), r.free()
    }
    gravityScale() {
      return this.rawSet.rbGravityScale(this.handle)
    }
    setGravityScale(t, e) {
      this.rawSet.rbSetGravityScale(this.handle, t, e)
    }
    setRotation(t, e) {
      this.rawSet.rbSetRotation(this.handle, t.x, t.y, t.z, t.w, e)
    }
    setAngvel(t, e) {
      let r = Mr.intoRaw(t);
      this.rawSet.rbSetAngvel(this.handle, r, e), r.free()
    }
    setNextKinematicTranslation(t) {
      this.rawSet.rbSetNextKinematicTranslation(this.handle, t.x, t.y, t.z)
    }
    setNextKinematicRotation(t) {
      this.rawSet.rbSetNextKinematicRotation(this.handle, t.x, t.y, t.z, t.w)
    }
    linvel(t) {
      return this.rawSet.rbLinvel(this.handle, xr), Mr.fromBuffer(xr, t)
    }
    velocityAtPoint(t, e) {
      const r = Mr.intoRaw(t);
      return this.rawSet.rbVelocityAtPoint(this.handle, r, xr), r.free(), Mr.fromBuffer(xr, e)
    }
    angvel(t) {
      return this.rawSet.rbAngvel(this.handle, xr), Mr.fromBuffer(xr, t)
    }
    mass() {
      return this.rawSet.rbMass(this.handle)
    }
    effectiveInvMass(t) {
      return this.rawSet.rbEffectiveInvMass(this.handle, xr), Mr.fromBuffer(xr, t)
    }
    invMass() {
      return this.rawSet.rbInvMass(this.handle)
    }
    localCom(t) {
      return this.rawSet.rbLocalCom(this.handle, xr), Mr.fromBuffer(xr, t)
    }
    worldCom(t) {
      return this.rawSet.rbWorldCom(this.handle, xr), Mr.fromBuffer(xr, t)
    }
    invPrincipalInertia(t) {
      return this.rawSet.rbInvPrincipalInertia(this.handle, xr), Mr.fromBuffer(xr, t)
    }
    principalInertia(t) {
      return this.rawSet.rbPrincipalInertia(this.handle, xr), Mr.fromBuffer(xr, t)
    }
    principalInertiaLocalFrame(t) {
      return this.rawSet.rbPrincipalInertiaLocalFrame(this.handle, xr), Tr.fromBuffer(xr, t)
    }
    effectiveWorldInvInertia(t) {
      return this.rawSet.rbEffectiveWorldInvInertia(this.handle, xr), Br.fromBuffer(xr, t)
    }
    effectiveAngularInertia(t) {
      return this.rawSet.rbEffectiveAngularInertia(this.handle, xr), Br.fromBuffer(xr, t)
    }
    sleep() {
      this.rawSet.rbSleep(this.handle)
    }
    wakeUp() {
      this.rawSet.rbWakeUp(this.handle)
    }
    isCcdEnabled() {
      return this.rawSet.rbIsCcdEnabled(this.handle)
    }
    numColliders() {
      return this.rawSet.rbNumColliders(this.handle)
    }
    collider(t) {
      return this.colliderSet.get(this.rawSet.rbCollider(this.handle, t))
    }
    setEnabled(t) {
      this.rawSet.rbSetEnabled(this.handle, t)
    }
    isEnabled() {
      return this.rawSet.rbIsEnabled(this.handle)
    }
    bodyType() {
      return this.rawSet.rbBodyType(this.handle)
    }
    setBodyType(t, e) {
      return this.rawSet.rbSetBodyType(this.handle, t, e)
    }
    isSleeping() {
      return this.rawSet.rbIsSleeping(this.handle)
    }
    isMoving() {
      return this.rawSet.rbIsMoving(this.handle)
    }
    isFixed() {
      return this.rawSet.rbIsFixed(this.handle)
    }
    isKinematic() {
      return this.rawSet.rbIsKinematic(this.handle)
    }
    isDynamic() {
      return this.rawSet.rbIsDynamic(this.handle)
    }
    linearDamping() {
      return this.rawSet.rbLinearDamping(this.handle)
    }
    angularDamping() {
      return this.rawSet.rbAngularDamping(this.handle)
    }
    setLinearDamping(t) {
      this.rawSet.rbSetLinearDamping(this.handle, t)
    }
    recomputeMassPropertiesFromColliders() {
      this.rawSet.rbRecomputeMassPropertiesFromColliders(this.handle, this.colliderSet.raw)
    }
    setAdditionalMass(t, e) {
      this.rawSet.rbSetAdditionalMass(this.handle, t, e)
    }
    setAdditionalMassProperties(t, e, r, i, s) {
      let n = Mr.intoRaw(e),
        o = Mr.intoRaw(r),
        a = Tr.intoRaw(i);
      this.rawSet.rbSetAdditionalMassProperties(this.handle, t, n, o, a, s), n.free(), o.free(), a.free()
    }
    setAngularDamping(t) {
      this.rawSet.rbSetAngularDamping(this.handle, t)
    }
    resetForces(t) {
      this.rawSet.rbResetForces(this.handle, t)
    }
    resetTorques(t) {
      this.rawSet.rbResetTorques(this.handle, t)
    }
    addForce(t, e) {
      const r = Mr.intoRaw(t);
      this.rawSet.rbAddForce(this.handle, r, e), r.free()
    }
    applyImpulse(t, e) {
      const r = Mr.intoRaw(t);
      this.rawSet.rbApplyImpulse(this.handle, r, e), r.free()
    }
    addTorque(t, e) {
      const r = Mr.intoRaw(t);
      this.rawSet.rbAddTorque(this.handle, r, e), r.free()
    }
    applyTorqueImpulse(t, e) {
      const r = Mr.intoRaw(t);
      this.rawSet.rbApplyTorqueImpulse(this.handle, r, e), r.free()
    }
    addForceAtPoint(t, e, r) {
      const i = Mr.intoRaw(t),
        s = Mr.intoRaw(e);
      this.rawSet.rbAddForceAtPoint(this.handle, i, s, r), i.free(), s.free()
    }
    applyImpulseAtPoint(t, e, r) {
      const i = Mr.intoRaw(t),
        s = Mr.intoRaw(e);
      this.rawSet.rbApplyImpulseAtPoint(this.handle, i, s, r), i.free(), s.free()
    }
    userForce(t) {
      return this.rawSet.rbUserForce(this.handle, xr), Mr.fromBuffer(xr, t)
    }
    userTorque(t) {
      return this.rawSet.rbUserTorque(this.handle, xr), Mr.fromBuffer(xr, t)
    }
  },
  kr = class {
    constructor() {
      this.fconv = new Float64Array(1), this.uconv = new Uint32Array(this.fconv.buffer), this.data = new Array, this.size = 0
    }
    set(t, e) {
      let r = this.index(t);
      for (; this.data.length <= r;) this.data.push(null);
      this.data[r] ?? (this.size += 1), this.data[r] = e
    }
    len() {
      return this.size
    }
    delete(t) {
      let e = this.index(t);
      e < this.data.length && (null != this.data[e] && (this.size -= 1), this.data[e] = null)
    }
    clear() {
      this.data = new Array
    }
    get(t) {
      let e = this.index(t);
      return e < this.data.length ? this.data[e] : null
    }
    forEach(t) {
      for (const e of this.data) null != e && t(e)
    }
    getAll() {
      return this.data.filter(t => null != t)
    }
    index(t) {
      return this.fconv[0] = t, this.uconv[0]
    }
  },
  zr = class {
    constructor(t) {
      this.raw = t || new At, this.map = new kr, t && t.forEachRigidBodyHandle(e => {
        this.map.set(e, new Nr(t, null, e))
      })
    }
    free() {
      this.raw && this.raw.free(), this.raw = void 0, this.map && this.map.clear(), this.map = void 0
    }
    finalizeDeserialization(t) {
      this.map.forEach(e => e.finalizeDeserialization(t))
    }
    createRigidBody(t, e) {
      let r = Mr.intoRaw(e.translation),
        i = Tr.intoRaw(e.rotation),
        s = Mr.intoRaw(e.linvel),
        n = Mr.intoRaw(e.centerOfMass),
        o = Mr.intoRaw(e.angvel),
        a = Mr.intoRaw(e.principalAngularInertia),
        _ = Tr.intoRaw(e.angularInertiaLocalFrame),
        l = this.raw.createRigidBody(e.enabled, r, i, e.gravityScale, e.mass, e.massOnly, n, s, o, a, _, e.translationsEnabledX, e.translationsEnabledY, e.translationsEnabledZ, e.rotationsEnabledX, e.rotationsEnabledY, e.rotationsEnabledZ, e.linearDamping, e.angularDamping, e.status, e.canSleep, e.sleeping, e.softCcdPrediction, e.ccdEnabled, e.dominanceGroup, e.additionalSolverIterations, e.additionalPgsIterations);
      r.free(), i.free(), s.free(), n.free(), o.free(), a.free(), _.free();
      const c = new Nr(this.raw, t, l);
      return c.userData = e.userData, this.map.set(l, c), c
    }
    remove(t, e, r, i, s, n) {
      for (let o = 0; o < this.raw.rbNumColliders(t); o += 1) r.unmap(this.raw.rbCollider(t, o));
      s.forEachJointHandleAttachedToRigidBody(t, t => s.unmap(t)), n.forEachJointHandleAttachedToRigidBody(t, t => n.unmap(t)), this.raw.remove(t, e.raw, r.raw, i.raw, s.raw, n.raw), this.map.delete(t), r.unmapRemovedColliders()
    }
    mapNewBodies(t) {
      this.raw.forEachRigidBodyHandle(e => {
        this.map.get(e) || this.map.set(e, new Nr(this.raw, t, e))
      })
    }
    unmapRemovedBodies() {
      for (let t of this.map.getAll()) this.raw.contains(t.handle) || this.map.delete(t.handle)
    }
    len() {
      return this.map.len()
    }
    contains(t) {
      return null != this.get(t)
    }
    get(t) {
      return this.map.get(t)
    }
    forEach(t) {
      this.map.forEach(t)
    }
    forEachActiveRigidBody(t, e) {
      t.forEachActiveRigidBodyHandle(t => {
        e(this.get(t))
      })
    }
    getAll() {
      return this.map.getAll()
    }
  };
! function(t) {
  t[t.Vertex = 0] = "Vertex", t[t.Edge = 1] = "Edge", t[t.Face = 2] = "Face", t[t.Unknown = 3] = "Unknown"
}(ir || (ir = {}));
var jr = class t {
    constructor(t, e, r, i) {
      this.featureType = ir.Unknown, this.featureId = void 0, this.timeOfImpact = t, this.normal = e, void 0 !== i && (this.featureId = i), void 0 !== r && (this.featureType = r)
    }
    static fromBuffer(e, r) {
      return e ? (e.normal(xr), r ?? (r = new t(0, Mr.zeros())), r.timeOfImpact = e.time_of_impact(), r.normal = Mr.fromBuffer(xr, r.normal), r.featureType = e.featureType(), r.featureId = e.featureId(), e.free(), r) : null
    }
  },
  Gr = class t {
    constructor(t, e, r, i, s) {
      this.featureType = ir.Unknown, this.featureId = void 0, this.collider = t, this.timeOfImpact = e, this.normal = r, void 0 !== s && (this.featureId = s), void 0 !== i && (this.featureType = i)
    }
    static fromBuffer(e, r, i) {
      return r ? (r.normal(xr), i ?? (i = new t(null, 0, Mr.zeros())), i.collider = e.get(r.colliderHandle()), i.timeOfImpact = r.time_of_impact(), i.normal = Mr.fromBuffer(xr, i.normal), i.featureType = r.featureType(), i.featureId = r.featureId(), r.free(), i) : null
    }
  },
  Lr = class t {
    constructor(t, e) {
      this.collider = t, this.timeOfImpact = e
    }
    static fromRaw(e, r) {
      if (!r) return null;
      const i = new t(e.get(r.colliderHandle()), r.timeOfImpact());
      return r.free(), i
    }
  },
  Hr = class t {
    constructor(t, e) {
      this.point = t, this.isInside = e
    }
    static fromBuffer(e, r) {
      return e ? (e.point(xr), r ?? (r = new t(Mr.zeros(), !1)), r.point = Mr.fromBuffer(xr, r.point), r.isInside = e.isInside(), e.free(), r) : null
    }
  },
  Vr = class t {
    constructor(t, e, r, i, s) {
      this.featureType = ir.Unknown, this.featureId = void 0, this.collider = t, this.point = e, this.isInside = r, void 0 !== s && (this.featureId = s), void 0 !== i && (this.featureType = i)
    }
    static fromBuffer(e, r, i) {
      return r ? (r.point(xr), i ?? (i = new t(null, Mr.zeros(), !1)), i.collider = e.get(r.colliderHandle()), i.point = Mr.fromBuffer(xr, i.point), i.isInside = r.isInside(), i.featureType = r.featureType(), i.featureId = r.featureId(), r.free(), i) : null
    }
  },
  Or = class t {
    constructor(t, e, r, i, s) {
      this.time_of_impact = t, this.witness1 = e, this.witness2 = r, this.normal1 = i, this.normal2 = s
    }
    static fromBuffer(e, r, i) {
      return r ? (i ?? (i = new t(0, Mr.zeros(), Mr.zeros(), Mr.zeros(), Mr.zeros())), i.time_of_impact = r[0], i.witness1.x = r[1], i.witness1.y = r[2], i.witness1.z = r[3], i.witness2.x = r[4], i.witness2.y = r[5], i.witness2.z = r[6], i.normal1.x = r[7], i.normal1.y = r[8], i.normal1.z = r[9], i.normal2.x = r[10], i.normal2.y = r[11], i.normal2.z = r[12], i) : null
    }
  },
  Xr = class t extends Or {
    constructor(t, e, r, i, s, n) {
      super(e, r, i, s, n), this.collider = t
    }
    static fromBuffer(e, r, i) {
      return r ? (i ?? (i = new t(null, 0, Mr.zeros(), Mr.zeros(), Mr.zeros(), Mr.zeros())), i.collider = e, i.time_of_impact = r[0], i.witness1.x = r[1], i.witness1.y = r[2], i.witness1.z = r[3], i.witness2.x = r[4], i.witness2.y = r[5], i.witness2.z = r[6], i.normal1.x = r[7], i.normal1.y = r[8], i.normal1.z = r[9], i.normal2.x = r[10], i.normal2.y = r[11], i.normal2.z = r[12], i) : null
    }
  },
  Wr = class {
    constructor(t) {
      this.raw = t || new Q
    }
    free() {
      this.raw && this.raw.free(), this.raw = void 0
    }
    castRay(t, e, r, i, s, n, o, a, _, l, c) {
      let h = Mr.intoRaw(i.origin),
        d = Mr.intoRaw(i.dir),
        w = Lr.fromRaw(r, this.raw.castRay(t.raw, e.raw, r.raw, h, d, s, n, o, a, _, l, c));
      return h.free(), d.free(), w
    }
    castRayAndGetNormal(t, e, r, i, s, n, o, a, _, l, c, h) {
      let d = Mr.intoRaw(i.origin),
        w = Mr.intoRaw(i.dir),
        p = Gr.fromBuffer(r, this.raw.castRayAndGetNormal(t.raw, e.raw, r.raw, d, w, s, n, o, a, _, l, c), h);
      return d.free(), w.free(), p
    }
    intersectionsWithRay(t, e, r, i, s, n, o, a, _, l, c, h) {
      let d = Mr.intoRaw(i.origin),
        w = Mr.intoRaw(i.dir);
      this.raw.intersectionsWithRay(t.raw, e.raw, r.raw, d, w, s, n, t => o(Gr.fromBuffer(r, t)), a, _, l, c, h), d.free(), w.free()
    }
    intersectionWithShape(t, e, r, i, s, n, o, a, _, l, c) {
      let h = Mr.intoRaw(i),
        d = Tr.intoRaw(s),
        w = n.intoRaw(),
        p = this.raw.intersectionWithShape(t.raw, e.raw, r.raw, h, d, w, o, a, _, l, c);
      return h.free(), d.free(), w.free(), p
    }
    projectPoint(t, e, r, i, s, n, o, a, _, l, c) {
      let h = Mr.intoRaw(i),
        d = Vr.fromBuffer(r, this.raw.projectPoint(t.raw, e.raw, r.raw, h, s, n, o, a, _, l), c);
      return h.free(), d
    }
    projectPointAndGetFeature(t, e, r, i, s, n, o, a, _, l) {
      let c = Mr.intoRaw(i),
        h = Vr.fromBuffer(r, this.raw.projectPointAndGetFeature(t.raw, e.raw, r.raw, c, s, n, o, a, _), l);
      return c.free(), h
    }
    intersectionsWithPoint(t, e, r, i, s, n, o, a, _, l) {
      let c = Mr.intoRaw(i);
      this.raw.intersectionsWithPoint(t.raw, e.raw, r.raw, c, s, n, o, a, _, l), c.free()
    }
    castShape(t, e, r, i, s, n, o, a, _, l, c, h, d, w, p, u) {
      let g = Mr.intoRaw(i),
        b = Tr.intoRaw(s),
        f = Mr.intoRaw(n),
        m = o.intoRaw();
      const y = this.raw.castShape(t.raw, e.raw, r.raw, g, b, f, m, a, _, l, c, h, d, w, p);
      let S = null;
      if (y) {
        const t = y.colliderHandle();
        y.getComponents(xr), S = Xr.fromBuffer(r.get(t), xr, u), y.free()
      }
      return g.free(), b.free(), f.free(), m.free(), S
    }
    intersectionsWithShape(t, e, r, i, s, n, o, a, _, l, c, h) {
      let d = Mr.intoRaw(i),
        w = Tr.intoRaw(s),
        p = n.intoRaw();
      this.raw.intersectionsWithShape(t.raw, e.raw, r.raw, d, w, p, o, a, _, l, c, h), d.free(), w.free(), p.free()
    }
    collidersWithAabbIntersectingAabb(t, e, r, i, s, n) {
      let o = Mr.intoRaw(i),
        a = Mr.intoRaw(s);
      this.raw.collidersWithAabbIntersectingAabb(t.raw, e.raw, r.raw, o, a, n), o.free(), a.free()
    }
  },
  Jr = class {
    constructor(t) {
      this.raw = t || new mt, this.tempManifold = new Ur(null)
    }
    free() {
      this.raw && this.raw.free(), this.raw = void 0
    }
    contactPairsWith(t, e) {
      this.raw.contact_pairs_with(t, e)
    }
    intersectionPairsWith(t, e) {
      this.raw.intersection_pairs_with(t, e)
    }
    contactPair(t, e, r, i) {
      const s = this.raw.contact_pair(t, e);
      if (s) {
        const e = s.collider1() != t;
        let n = 0;
        for (; n < s.numContactManifolds(); ++n) this.tempManifold.bodies = r, this.tempManifold.raw = s.contactManifold(n), this.tempManifold.raw && i(this.tempManifold, e), this.tempManifold.free();
        s.free()
      }
    }
    intersectionPair(t, e) {
      return this.raw.intersection_pair(t, e)
    }
  },
  Ur = class {
    constructor(t, e) {
      this.raw = t, this.bodies = e
    }
    free() {
      this.raw && this.raw.free(), this.raw = void 0
    }
    normal(t) {
      return this.raw.normal(xr), Mr.fromBuffer(xr, t)
    }
    localNormal1(t) {
      return this.raw.local_n1(xr), Mr.fromBuffer(xr, t)
    }
    localNormal2(t) {
      return this.raw.local_n2(xr), Mr.fromBuffer(xr, t)
    }
    subshape1() {
      return this.raw.subshape1()
    }
    subshape2() {
      return this.raw.subshape2()
    }
    numContacts() {
      return this.raw.num_contacts()
    }
    localContactPoint1(t, e) {
      return this.raw.contact_local_p1(t, xr) ? Mr.fromBuffer(xr, e) : null
    }
    localContactPoint2(t, e) {
      return this.raw.contact_local_p2(t, xr) ? Mr.fromBuffer(xr, e) : null
    }
    contactDist(t) {
      return this.raw.contact_dist(t)
    }
    contactFid1(t) {
      return this.raw.contact_fid1(t)
    }
    contactFid2(t) {
      return this.raw.contact_fid2(t)
    }
    contactImpulse(t) {
      return this.raw.contact_impulse(t)
    }
    contactTangentImpulseX(t) {
      return this.raw.contact_tangent_impulse_x(t)
    }
    contactTangentImpulseY(t) {
      return this.raw.contact_tangent_impulse_y(t)
    }
    numSolverContacts() {
      return this.raw.num_solver_contacts()
    }
    solverContactPoint(t, e) {
      return this.raw.solver_contact_point(this.bodies.raw, t, xr) ? Mr.fromBuffer(xr, e) : null
    }
    solverContactDist(t) {
      return this.raw.solver_contact_dist(t)
    }
    friction() {
      return this.raw.friction()
    }
    restitution() {
      return this.raw.restitution()
    }
    solverContactTangentVelocity(t, e) {
      return this.raw.solver_contact_tangent_velocity(t, xr), Mr.fromBuffer(xr, e)
    }
  },
  Yr = class t {
    constructor(t, e, r, i, s) {
      this.distance = t, this.point1 = e, this.point2 = r, this.normal1 = i, this.normal2 = s
    }
    static fromBuffer(e, r) {
      return e ? (e.getComponents(xr), e.free(), r ?? (r = new t(0, Mr.zeros(), Mr.zeros(), Mr.zeros(), Mr.zeros())), r.distance = xr[0], r.point1.x = xr[1], r.point1.y = xr[2], r.point1.z = xr[3], r.point2.x = xr[4], r.point2.y = xr[5], r.point2.z = xr[6], r.normal1.x = xr[7], r.normal1.y = xr[8], r.normal1.z = xr[9], r.normal2.x = xr[10], r.normal2.y = xr[11], r.normal2.z = xr[12], r) : null
    }
  },
  qr = class {
    static fromRaw(t, e) {
      const r = t.coShapeType(e);
      if (r === Dt.Compound) return oi.fromRawShape(t.coShape(e));
      let i, s, n, o, a, _;
      switch (r) {
        case Dt.Ball:
          return new Kr(t.coRadius(e));
        case Dt.Cuboid:
          return t.coHalfExtents(e, xr), new Qr(xr[0], xr[1], xr[2]);
        case Dt.RoundCuboid:
          return i = t.coRoundRadius(e), t.coHalfExtents(e, xr), new $r(xr[0], xr[1], xr[2], i);
        case Dt.Capsule:
          return o = t.coHalfHeight(e), a = t.coRadius(e), new ti(o, a);
        case Dt.Segment:
          return s = t.coVertices(e), new ei(Mr.new(s[0], s[1], s[2]), Mr.new(s[3], s[4], s[5]));
        case Dt.Polyline:
          return s = t.coVertices(e), n = t.coIndices(e), new si(s, n, t.coPolylineFlags(e));
        case Dt.Triangle:
          return s = t.coVertices(e), new ri(Mr.new(s[0], s[1], s[2]), Mr.new(s[3], s[4], s[5]), Mr.new(s[6], s[7], s[8]));
        case Dt.RoundTriangle:
          return s = t.coVertices(e), i = t.coRoundRadius(e), new ii(Mr.new(s[0], s[1], s[2]), Mr.new(s[3], s[4], s[5]), Mr.new(s[6], s[7], s[8]), i);
        case Dt.HalfSpace:
          return t.coHalfspaceNormal(e, xr), _ = Mr.fromBuffer(xr), new Zr(_);
        case Dt.Voxels:
          const l = t.coVoxelData(e),
            c = t.coVoxelSize(e);
          return new ni(l, c);
        case Dt.TriMesh:
          s = t.coVertices(e), n = t.coIndices(e);
          const h = t.coTriMeshFlags(e);
          return new ai(s, n, h);
        case Dt.HeightField:
          const d = t.coHeightfieldHeights(e);
          t.coHeightfieldScale(e, xr);
          const w = {
              x: xr[0],
              y: xr[1],
              z: xr[2]
            },
            p = t.coHeightfieldNRows(e),
            u = t.coHeightfieldNCols(e),
            g = t.coHeightFieldFlags(e);
          return new ci(p, u, d, w, g);
        case Dt.ConvexPolyhedron:
          return s = t.coVertices(e), n = t.coIndices(e), new _i(s, n);
        case Dt.RoundConvexPolyhedron:
          return s = t.coVertices(e), n = t.coIndices(e), i = t.coRoundRadius(e), new li(s, n, i);
        case Dt.Cylinder:
          return o = t.coHalfHeight(e), a = t.coRadius(e), new hi(o, a);
        case Dt.RoundCylinder:
          return o = t.coHalfHeight(e), a = t.coRadius(e), i = t.coRoundRadius(e), new di(o, a, i);
        case Dt.Cone:
          return o = t.coHalfHeight(e), a = t.coRadius(e), new wi(o, a);
        case Dt.RoundCone:
          return o = t.coHalfHeight(e), a = t.coRadius(e), i = t.coRoundRadius(e), new pi(o, a, i);
        default:
          throw new Error("unknown shape type: " + r)
      }
    }
    static fromRawShape(t) {
      if (!t) return null;
      let e, r, i, s, n, o, a;
      const _ = t.shapeType();
      try {
        switch (_) {
          case Dt.Ball:
            return new Kr(t.radius());
          case Dt.Cuboid:
            return e = Mr.fromRaw(t.halfExtents()), new Qr(e.x, e.y, e.z);
          case Dt.RoundCuboid:
            return e = Mr.fromRaw(t.halfExtents()), r = t.roundRadius(), new $r(e.x, e.y, e.z, r);
          case Dt.Capsule:
            return n = t.halfHeight(), o = t.radius(), new ti(n, o);
          case Dt.Segment:
            return i = t.vertices(), new ei(Mr.new(i[0], i[1], i[2]), Mr.new(i[3], i[4], i[5]));
          case Dt.Polyline:
            return i = t.vertices(), s = t.indices(), new si(i, s, t.polylineFlags());
          case Dt.Triangle:
            return i = t.vertices(), new ri(Mr.new(i[0], i[1], i[2]), Mr.new(i[3], i[4], i[5]), Mr.new(i[6], i[7], i[8]));
          case Dt.RoundTriangle:
            return i = t.vertices(), r = t.roundRadius(), new ii(Mr.new(i[0], i[1], i[2]), Mr.new(i[3], i[4], i[5]), Mr.new(i[6], i[7], i[8]), r);
          case Dt.HalfSpace:
            return a = Mr.fromRaw(t.halfspaceNormal()), new Zr(a);
          case Dt.Voxels:
            const l = t.voxelData(),
              c = Mr.fromRaw(t.voxelSize());
            return new ni(l, c);
          case Dt.TriMesh:
            i = t.vertices(), s = t.indices();
            const h = t.triMeshFlags();
            return new ai(i, s, h);
          case Dt.HeightField:
            const d = Mr.fromRaw(t.heightfieldScale()),
              w = t.heightfieldHeights(),
              p = t.heightfieldNRows(),
              u = t.heightfieldNCols(),
              g = t.heightFieldFlags();
            return new ci(p, u, w, d, g);
          case Dt.ConvexPolyhedron: {
            const e = t.convexMeshData();
            if (!e) throw new Error("Failed to compute the convex hull of a convex polyhedron shape.");
            return i = e.vertices, s = e.indices, e.free(), new _i(i, s)
          }
          case Dt.RoundConvexPolyhedron: {
            const e = t.convexMeshData();
            if (!e) throw new Error("Failed to compute the convex hull of a convex polyhedron shape.");
            return i = e.vertices, s = e.indices, e.free(), r = t.roundRadius(), new li(i, s, r)
          }
          case Dt.Cylinder:
            return n = t.halfHeight(), o = t.radius(), new hi(n, o);
          case Dt.RoundCylinder:
            return n = t.halfHeight(), o = t.radius(), r = t.roundRadius(), new di(n, o, r);
          case Dt.Cone:
            return n = t.halfHeight(), o = t.radius(), new wi(n, o);
          case Dt.RoundCone:
            return n = t.halfHeight(), o = t.radius(), r = t.roundRadius(), new pi(n, o, r);
          case Dt.Compound:
            return oi.fromRawShape(t);
          default:
            throw new Error("unknown shape type: " + _)
        }
      } finally {
        _ !== Dt.Compound && t.free()
      }
    }
    castShape(t, e, r, i, s, n, o, a, _, l, c) {
      let h = Mr.intoRaw(t),
        d = Tr.intoRaw(e),
        w = Mr.intoRaw(r),
        p = Mr.intoRaw(s),
        u = Tr.intoRaw(n),
        g = Mr.intoRaw(o),
        b = this.intoRaw(),
        f = i.intoRaw();
      const m = b.castShape(h, d, w, f, p, u, g, a, _, l);
      let y = null;
      return m && (m.getComponents(xr), y = Or.fromBuffer(null, xr, c), m.free()), h.free(), d.free(), w.free(), p.free(), u.free(), g.free(), b.free(), f.free(), y
    }
    intersectsShape(t, e, r, i, s) {
      let n = Mr.intoRaw(t),
        o = Tr.intoRaw(e),
        a = Mr.intoRaw(i),
        _ = Tr.intoRaw(s),
        l = this.intoRaw(),
        c = r.intoRaw(),
        h = l.intersectsShape(n, o, c, a, _);
      return n.free(), o.free(), a.free(), _.free(), l.free(), c.free(), h
    }
    contactShape(t, e, r, i, s, n, o) {
      let a = Mr.intoRaw(t),
        _ = Tr.intoRaw(e),
        l = Mr.intoRaw(i),
        c = Tr.intoRaw(s),
        h = this.intoRaw(),
        d = r.intoRaw(),
        w = Yr.fromBuffer(h.contactShape(a, _, d, l, c, n), o);
      return a.free(), _.free(), l.free(), c.free(), h.free(), d.free(), w
    }
    containsPoint(t, e, r) {
      let i = Mr.intoRaw(t),
        s = Tr.intoRaw(e),
        n = Mr.intoRaw(r),
        o = this.intoRaw(),
        a = o.containsPoint(i, s, n);
      return i.free(), s.free(), n.free(), o.free(), a
    }
    projectPoint(t, e, r, i, s) {
      let n = Mr.intoRaw(t),
        o = Tr.intoRaw(e),
        a = Mr.intoRaw(r),
        _ = this.intoRaw(),
        l = Hr.fromBuffer(_.projectPoint(n, o, a, i), s);
      return n.free(), o.free(), a.free(), _.free(), l
    }
    intersectsRay(t, e, r, i) {
      let s = Mr.intoRaw(e),
        n = Tr.intoRaw(r),
        o = Mr.intoRaw(t.origin),
        a = Mr.intoRaw(t.dir),
        _ = this.intoRaw(),
        l = _.intersectsRay(s, n, o, a, i);
      return s.free(), n.free(), o.free(), a.free(), _.free(), l
    }
    castRay(t, e, r, i, s) {
      let n = Mr.intoRaw(e),
        o = Tr.intoRaw(r),
        a = Mr.intoRaw(t.origin),
        _ = Mr.intoRaw(t.dir),
        l = this.intoRaw(),
        c = l.castRay(n, o, a, _, i, s);
      return n.free(), o.free(), a.free(), _.free(), l.free(), c
    }
    castRayAndGetNormal(t, e, r, i, s, n) {
      let o = Mr.intoRaw(e),
        a = Tr.intoRaw(r),
        _ = Mr.intoRaw(t.origin),
        l = Mr.intoRaw(t.dir),
        c = this.intoRaw(),
        h = jr.fromBuffer(c.castRayAndGetNormal(o, a, _, l, i, s), n);
      return o.free(), a.free(), _.free(), l.free(), c.free(), h
    }
  };
(function(t) {
  t[t.Ball = 0] = "Ball", t[t.Cuboid = 1] = "Cuboid", t[t.Capsule = 2] = "Capsule", t[t.Segment = 3] = "Segment", t[t.Polyline = 4] = "Polyline", t[t.Triangle = 5] = "Triangle", t[t.TriMesh = 6] = "TriMesh", t[t.HeightField = 7] = "HeightField", t[t.Compound = 8] = "Compound", t[t.ConvexPolyhedron = 9] = "ConvexPolyhedron", t[t.Cylinder = 10] = "Cylinder", t[t.Cone = 11] = "Cone", t[t.RoundCuboid = 12] = "RoundCuboid", t[t.RoundTriangle = 13] = "RoundTriangle", t[t.RoundCylinder = 14] = "RoundCylinder", t[t.RoundCone = 15] = "RoundCone", t[t.RoundConvexPolyhedron = 16] = "RoundConvexPolyhedron", t[t.HalfSpace = 17] = "HalfSpace", t[t.Voxels = 18] = "Voxels"
})(sr || (sr = {})),
function(t) {
  t[t.FIX_INTERNAL_EDGES = 1] = "FIX_INTERNAL_EDGES"
}(nr || (nr = {})),
function(t) {
  t[t.DEFORMABLE = 2] = "DEFORMABLE"
}(or || (or = {})),
function(t) {
  t[t.FIX_INTERNAL_EDGES = 1] = "FIX_INTERNAL_EDGES"
}(ar || (ar = {})),
function(t) {
  t[t.DELETE_BAD_TOPOLOGY_TRIANGLES = 4] = "DELETE_BAD_TOPOLOGY_TRIANGLES", t[t.ORIENTED = 8] = "ORIENTED", t[t.MERGE_DUPLICATE_VERTICES = 16] = "MERGE_DUPLICATE_VERTICES", t[t.DELETE_DEGENERATE_TRIANGLES = 32] = "DELETE_DEGENERATE_TRIANGLES", t[t.DELETE_DUPLICATE_TRIANGLES = 64] = "DELETE_DUPLICATE_TRIANGLES", t[t.FIX_INTERNAL_EDGES = 144] = "FIX_INTERNAL_EDGES", t[t.DEFORMABLE = 256] = "DEFORMABLE", t[t.FIX_INTERNAL_EDGES_TWO_SIDED = 656] = "FIX_INTERNAL_EDGES_TWO_SIDED"
}(_r || (_r = {}));
var Kr = class extends qr {
    constructor(t) {
      super(), this.type = sr.Ball, this.radius = t
    }
    intoRaw() {
      return Mt.ball(this.radius)
    }
  },
  Zr = class extends qr {
    constructor(t) {
      super(), this.type = sr.HalfSpace, this.normal = t
    }
    intoRaw() {
      let t = Mr.intoRaw(this.normal),
        e = Mt.halfspace(t);
      return t.free(), e
    }
  },
  Qr = class extends qr {
    constructor(t, e, r) {
      super(), this.type = sr.Cuboid, this.halfExtents = Mr.new(t, e, r)
    }
    intoRaw() {
      return Mt.cuboid(this.halfExtents.x, this.halfExtents.y, this.halfExtents.z)
    }
  },
  $r = class extends qr {
    constructor(t, e, r, i) {
      super(), this.type = sr.RoundCuboid, this.halfExtents = Mr.new(t, e, r), this.borderRadius = i
    }
    intoRaw() {
      return Mt.roundCuboid(this.halfExtents.x, this.halfExtents.y, this.halfExtents.z, this.borderRadius)
    }
  },
  ti = class extends qr {
    constructor(t, e) {
      super(), this.type = sr.Capsule, this.halfHeight = t, this.radius = e
    }
    intoRaw() {
      return Mt.capsule(this.halfHeight, this.radius)
    }
  },
  ei = class extends qr {
    constructor(t, e) {
      super(), this.type = sr.Segment, this.a = t, this.b = e
    }
    intoRaw() {
      let t = Mr.intoRaw(this.a),
        e = Mr.intoRaw(this.b),
        r = Mt.segment(t, e);
      return t.free(), e.free(), r
    }
  },
  ri = class extends qr {
    constructor(t, e, r) {
      super(), this.type = sr.Triangle, this.a = t, this.b = e, this.c = r
    }
    intoRaw() {
      let t = Mr.intoRaw(this.a),
        e = Mr.intoRaw(this.b),
        r = Mr.intoRaw(this.c),
        i = Mt.triangle(t, e, r);
      return t.free(), e.free(), r.free(), i
    }
  },
  ii = class extends qr {
    constructor(t, e, r, i) {
      super(), this.type = sr.RoundTriangle, this.a = t, this.b = e, this.c = r, this.borderRadius = i
    }
    intoRaw() {
      let t = Mr.intoRaw(this.a),
        e = Mr.intoRaw(this.b),
        r = Mr.intoRaw(this.c),
        i = Mt.roundTriangle(t, e, r, this.borderRadius);
      return t.free(), e.free(), r.free(), i
    }
  },
  si = class extends qr {
    constructor(t, e, r) {
      super(), this.type = sr.Polyline, this.vertices = t, this.indices = null != e ? e : new Uint32Array(0), this.flags = null != r ? r : 0
    }
    intoRaw() {
      return Mt.polyline(this.vertices, this.indices, this.flags)
    }
  },
  ni = class extends qr {
    constructor(t, e) {
      super(), this.type = sr.Voxels, this.data = t, this.voxelSize = e
    }
    intoRaw() {
      let t, e = Mr.intoRaw(this.voxelSize);
      return t = this.data instanceof Int32Array ? Mt.voxels(e, this.data) : Mt.voxelsFromPoints(e, this.data), e.free(), t
    }
  },
  oi = class t extends qr {
    constructor(t, e, r, i) {
      if (super(), this.type = sr.Compound, t.length !== e.length || t.length !== r.length) throw new Error("shapes, positions, and rotations arrays must have the same length");
      if (0 === t.length) throw new Error("a compound shape must contain at least one shape");
      if (t.some(t => t.type === sr.Compound)) throw new Error("nested compound shapes are not allowed");
      this.shapes = t, this.positions = e, this.rotations = r, this.flags = null != i ? i : 0
    }
    static fromRawShape(e) {
      try {
        const r = e.compoundLen();
        if (null == r) throw new Error("Expected a raw compound shape.");
        const i = new Array(r),
          s = new Array(r),
          n = new Array(r);
        for (let t = 0; t < r; t++) i[t] = qr.fromRawShape(e.compoundShape(t)), s[t] = Mr.fromRaw(e.compoundTranslation(t)), n[t] = Tr.fromRaw(e.compoundRotation(t));
        return new t(i, s, n, e.compoundFlags())
      } finally {
        e.free()
      }
    }
    intoRaw() {
      const t = this.shapes.map(t => t.intoRaw()),
        e = new Float32Array(3 * this.positions.length);
      this.positions.forEach((t, r) => {
        e[3 * r] = t.x, e[3 * r + 1] = t.y, e[3 * r + 2] = t.z
      });
      const r = new Float32Array(4 * this.rotations.length);
      return this.rotations.forEach((t, e) => {
        r[4 * e] = t.x, r[4 * e + 1] = t.y, r[4 * e + 2] = t.z, r[4 * e + 3] = t.w
      }), Mt.compound(t, e, r, this.flags)
    }
  },
  ai = class extends qr {
    constructor(t, e, r) {
      super(), this.type = sr.TriMesh, this.vertices = t, this.indices = e, this.flags = r
    }
    intoRaw() {
      return Mt.trimesh(this.vertices, this.indices, this.flags)
    }
  },
  _i = class extends qr {
    constructor(t, e) {
      super(), this.type = sr.ConvexPolyhedron, this.vertices = t, this.indices = e
    }
    intoRaw() {
      return this.indices ? Mt.convexMesh(this.vertices, this.indices) : Mt.convexHull(this.vertices)
    }
  },
  li = class extends qr {
    constructor(t, e, r) {
      super(), this.type = sr.RoundConvexPolyhedron, this.vertices = t, this.indices = e, this.borderRadius = r
    }
    intoRaw() {
      return this.indices ? Mt.roundConvexMesh(this.vertices, this.indices, this.borderRadius) : Mt.roundConvexHull(this.vertices, this.borderRadius)
    }
  },
  ci = class extends qr {
    constructor(t, e, r, i, s) {
      super(), this.type = sr.HeightField, this.nrows = t, this.ncols = e, this.heights = r, this.scale = i, this.flags = s
    }
    intoRaw() {
      let t = Mr.intoRaw(this.scale),
        e = Mt.heightfield(this.nrows, this.ncols, this.heights, t, this.flags);
      return t.free(), e
    }
  },
  hi = class extends qr {
    constructor(t, e) {
      super(), this.type = sr.Cylinder, this.halfHeight = t, this.radius = e
    }
    intoRaw() {
      return Mt.cylinder(this.halfHeight, this.radius)
    }
  },
  di = class extends qr {
    constructor(t, e, r) {
      super(), this.type = sr.RoundCylinder, this.borderRadius = r, this.halfHeight = t, this.radius = e
    }
    intoRaw() {
      return Mt.roundCylinder(this.halfHeight, this.radius, this.borderRadius)
    }
  },
  wi = class extends qr {
    constructor(t, e) {
      super(), this.type = sr.Cone, this.halfHeight = t, this.radius = e
    }
    intoRaw() {
      return Mt.cone(this.halfHeight, this.radius)
    }
  },
  pi = class extends qr {
    constructor(t, e, r) {
      super(), this.type = sr.RoundCone, this.halfHeight = t, this.radius = e, this.borderRadius = r
    }
    intoRaw() {
      return Mt.roundCone(this.halfHeight, this.radius, this.borderRadius)
    }
  },
  ui = class {
    constructor(t) {
      this.raw = t || new yt
    }
    free() {
      this.raw && this.raw.free(), this.raw = void 0
    }
    step(t, e, r, i, s, n, o, a, _, l, c, h, d) {
      let w = Mr.intoRaw(t);
      h ? this.raw.stepWithEvents(w, e.raw, r.raw, i.raw, s.raw, n.raw, o.raw, a.raw, _.raw, l.raw, c.raw, h.raw, d, d ? d.filterContactPair : null, d ? d.filterIntersectionPair : null) : this.raw.step(w, e.raw, r.raw, i.raw, s.raw, n.raw, o.raw, a.raw, _.raw, l.raw, c.raw), w.free()
    }
  },
  gi = class {
    constructor(t) {
      this.raw = t || new It
    }
    free() {
      this.raw && this.raw.free(), this.raw = void 0
    }
    serializeAll(t, e, r, i, s, n, o, a, _, l) {
      let c = Mr.intoRaw(t);
      const h = this.raw.serializeAll(c, e.raw, r.raw, i.raw, s.raw, n.raw, o.raw, a.raw, _.raw, l.raw);
      return c.free(), h
    }
    deserializeAll(t) {
      return Ri.fromRaw(this.raw.deserializeAll(t))
    }
  },
  bi = class {
    constructor(t, e) {
      this.vertices = t, this.colors = e
    }
  },
  fi = class {
    constructor(t) {
      this.raw = t || new at
    }
    free() {
      this.raw && this.raw.free(), this.raw = void 0, this.vertices = void 0, this.colors = void 0
    }
    render(t, e, r, i, s, n, o, a) {
      this.raw.render(t.raw, e.raw, r.raw, i.raw, s.raw, n.raw, o, e.castClosure(a)), this.vertices = this.raw.vertices(), this.colors = this.raw.colors()
    }
  },
  mi = class {},
  yi = class {
    constructor(t, e, r, i, s, n) {
      this.params = e, this.bodies = s, this.colliders = n, this.broadPhase = r, this.narrowPhase = i, this.raw = new bt(t), this.rawCharacterCollision = new tt, this._applyImpulsesToDynamicBodies = !1, this._characterMass = null
    }
    free() {
      this.raw && (this.raw.free(), this.rawCharacterCollision.free()), this.raw = void 0, this.rawCharacterCollision = void 0
    }
    up() {
      return this.raw.up()
    }
    setUp(t) {
      let e = Mr.intoRaw(t);
      return this.raw.setUp(e)
    }
    applyImpulsesToDynamicBodies() {
      return this._applyImpulsesToDynamicBodies
    }
    setApplyImpulsesToDynamicBodies(t) {
      this._applyImpulsesToDynamicBodies = t
    }
    characterMass() {
      return this._characterMass
    }
    setCharacterMass(t) {
      this._characterMass = t
    }
    offset() {
      return this.raw.offset()
    }
    setOffset(t) {
      this.raw.setOffset(t)
    }
    normalNudgeFactor() {
      return this.raw.normalNudgeFactor()
    }
    setNormalNudgeFactor(t) {
      this.raw.setNormalNudgeFactor(t)
    }
    slideEnabled() {
      return this.raw.slideEnabled()
    }
    setSlideEnabled(t) {
      this.raw.setSlideEnabled(t)
    }
    autostepMaxHeight() {
      return this.raw.autostepMaxHeight()
    }
    autostepMinWidth() {
      return this.raw.autostepMinWidth()
    }
    autostepIncludesDynamicBodies() {
      return this.raw.autostepIncludesDynamicBodies()
    }
    autostepEnabled() {
      return this.raw.autostepEnabled()
    }
    enableAutostep(t, e, r) {
      this.raw.enableAutostep(t, e, r)
    }
    disableAutostep() {
      return this.raw.disableAutostep()
    }
    maxSlopeClimbAngle() {
      return this.raw.maxSlopeClimbAngle()
    }
    setMaxSlopeClimbAngle(t) {
      this.raw.setMaxSlopeClimbAngle(t)
    }
    minSlopeSlideAngle() {
      return this.raw.minSlopeSlideAngle()
    }
    setMinSlopeSlideAngle(t) {
      this.raw.setMinSlopeSlideAngle(t)
    }
    snapToGroundDistance() {
      return this.raw.snapToGroundDistance()
    }
    enableSnapToGround(t) {
      this.raw.enableSnapToGround(t)
    }
    disableSnapToGround() {
      this.raw.disableSnapToGround()
    }
    snapToGroundEnabled() {
      return this.raw.snapToGroundEnabled()
    }
    computeColliderMovement(t, e, r, i, s) {
      let n = Mr.intoRaw(e);
      this.raw.computeColliderMovement(this.params.dt, this.broadPhase.raw, this.narrowPhase.raw, this.bodies.raw, this.colliders.raw, t.handle, n, this._applyImpulsesToDynamicBodies, this._characterMass, r, i, this.colliders.castClosure(s)), n.free()
    }
    computedMovement(t) {
      return this.raw.computedMovement(xr), Mr.fromBuffer(xr, t)
    }
    computedGrounded() {
      return this.raw.computedGrounded()
    }
    numComputedCollisions() {
      return this.raw.numComputedCollisions()
    }
    computedCollision(t, e) {
      if (this.raw.computedCollision(t, this.rawCharacterCollision)) {
        let t = this.rawCharacterCollision;
        return e = null != e ? e : new mi, t.translationDeltaApplied(xr), e.translationDeltaApplied = Mr.fromBuffer(xr, e.translationDeltaApplied), t.translationDeltaRemaining(xr), e.translationDeltaRemaining = Mr.fromBuffer(xr, e.translationDeltaRemaining), e.toi = t.toi(), t.worldWitness1(xr), e.witness1 = Mr.fromBuffer(xr, e.witness1), t.worldWitness2(xr), e.witness2 = Mr.fromBuffer(xr, e.witness2), t.worldNormal1(xr), e.normal1 = Mr.fromBuffer(xr, e.normal1), t.worldNormal2(xr), e.normal2 = Mr.fromBuffer(xr, e.normal2), e.collider = this.colliders.get(t.handle()), e
      }
      return null
    }
  };
! function(t) {
  t[t.None = 0] = "None", t[t.LinX = 1] = "LinX", t[t.LinY = 2] = "LinY", t[t.LinZ = 4] = "LinZ", t[t.AngX = 8] = "AngX", t[t.AngY = 16] = "AngY", t[t.AngZ = 32] = "AngZ", t[t.AllLin = 7] = "AllLin", t[t.AllAng = 56] = "AllAng", t[t.All = 63] = "All"
}(lr || (lr = {}));
var Si = class {
    constructor(t, e, r, i, s, n) {
      this.params = t, this.bodies = e, this.raw = new St(r, i, s, n)
    }
    free() {
      this.raw && this.raw.free(), this.raw = void 0
    }
    setKp(t, e) {
      this.raw.set_kp(t, e)
    }
    setKi(t, e) {
      this.raw.set_kp(t, e)
    }
    setKd(t, e) {
      this.raw.set_kp(t, e)
    }
    setAxes(t) {
      this.raw.set_axes_mask(t)
    }
    resetIntegrals() {
      this.raw.reset_integrals()
    }
    applyLinearCorrection(t, e, r) {
      let i = Mr.intoRaw(e),
        s = Mr.intoRaw(r);
      this.raw.apply_linear_correction(this.params.dt, this.bodies.raw, t.handle, i, s), i.free(), s.free()
    }
    applyAngularCorrection(t, e, r) {
      let i = Tr.intoRaw(e),
        s = Mr.intoRaw(r);
      this.raw.apply_angular_correction(this.params.dt, this.bodies.raw, t.handle, i, s), i.free(), s.free()
    }
    linearCorrection(t, e, r, i) {
      let s = Mr.intoRaw(e),
        n = Mr.intoRaw(r);
      return this.raw.linear_correction(this.params.dt, this.bodies.raw, t.handle, s, n, xr), s.free(), n.free(), Mr.fromBuffer(xr, i)
    }
    angularCorrection(t, e, r, i) {
      let s = Tr.intoRaw(e),
        n = Mr.intoRaw(r);
      return this.raw.angular_correction(this.params.dt, this.bodies.raw, t.handle, s, n, xr), s.free(), n.free(), Mr.fromBuffer(xr, i)
    }
  },
  vi = class {
    constructor(t, e, r, i, s) {
      this.raw = new lt(t.handle), this.broadPhase = e, this.narrowPhase = r, this.bodies = i, this.colliders = s, this._chassis = t
    }
    free() {
      this.raw && this.raw.free(), this.raw = void 0
    }
    updateVehicle(t, e, r, i) {
      this.raw.update_vehicle(t, this.broadPhase.raw, this.narrowPhase.raw, this.bodies.raw, this.colliders.raw, e, r, this.colliders.castClosure(i))
    }
    currentVehicleSpeed() {
      return this.raw.current_vehicle_speed()
    }
    chassis() {
      return this._chassis
    }
    get indexUpAxis() {
      return this.raw.index_up_axis()
    }
    set indexUpAxis(t) {
      this.raw.set_index_up_axis(t)
    }
    get indexForwardAxis() {
      return this.raw.index_forward_axis()
    }
    set setIndexForwardAxis(t) {
      this.raw.set_index_forward_axis(t)
    }
    addWheel(t, e, r, i, s) {
      let n = Mr.intoRaw(t),
        o = Mr.intoRaw(e),
        a = Mr.intoRaw(r);
      this.raw.add_wheel(n, o, a, i, s), n.free(), o.free(), a.free()
    }
    numWheels() {
      return this.raw.num_wheels()
    }
    wheelChassisConnectionPointCs(t, e) {
      return this.raw.wheel_chassis_connection_point_cs(t, xr) ? Mr.fromBuffer(xr, e) : null
    }
    setWheelChassisConnectionPointCs(t, e) {
      let r = Mr.intoRaw(e);
      this.raw.set_wheel_chassis_connection_point_cs(t, r), r.free()
    }
    wheelSuspensionRestLength(t) {
      return this.raw.wheel_suspension_rest_length(t)
    }
    setWheelSuspensionRestLength(t, e) {
      this.raw.set_wheel_suspension_rest_length(t, e)
    }
    wheelMaxSuspensionTravel(t) {
      return this.raw.wheel_max_suspension_travel(t)
    }
    setWheelMaxSuspensionTravel(t, e) {
      this.raw.set_wheel_max_suspension_travel(t, e)
    }
    wheelRadius(t) {
      return this.raw.wheel_radius(t)
    }
    setWheelRadius(t, e) {
      this.raw.set_wheel_radius(t, e)
    }
    wheelSuspensionStiffness(t) {
      return this.raw.wheel_suspension_stiffness(t)
    }
    setWheelSuspensionStiffness(t, e) {
      this.raw.set_wheel_suspension_stiffness(t, e)
    }
    wheelSuspensionCompression(t) {
      return this.raw.wheel_suspension_compression(t)
    }
    setWheelSuspensionCompression(t, e) {
      this.raw.set_wheel_suspension_compression(t, e)
    }
    wheelSuspensionRelaxation(t) {
      return this.raw.wheel_suspension_relaxation(t)
    }
    setWheelSuspensionRelaxation(t, e) {
      this.raw.set_wheel_suspension_relaxation(t, e)
    }
    wheelMaxSuspensionForce(t) {
      return this.raw.wheel_max_suspension_force(t)
    }
    setWheelMaxSuspensionForce(t, e) {
      this.raw.set_wheel_max_suspension_force(t, e)
    }
    wheelBrake(t) {
      return this.raw.wheel_brake(t)
    }
    setWheelBrake(t, e) {
      this.raw.set_wheel_brake(t, e)
    }
    wheelSteering(t) {
      return this.raw.wheel_steering(t)
    }
    setWheelSteering(t, e) {
      this.raw.set_wheel_steering(t, e)
    }
    wheelEngineForce(t) {
      return this.raw.wheel_engine_force(t)
    }
    setWheelEngineForce(t, e) {
      this.raw.set_wheel_engine_force(t, e)
    }
    wheelDirectionCs(t, e) {
      return this.raw.wheel_direction_cs(t, xr) ? Mr.fromBuffer(xr, e) : null
    }
    setWheelDirectionCs(t, e) {
      let r = Mr.intoRaw(e);
      this.raw.set_wheel_direction_cs(t, r), r.free()
    }
    wheelAxleCs(t, e) {
      return this.raw.wheel_axle_cs(t, xr) ? Mr.fromBuffer(xr, e) : null
    }
    setWheelAxleCs(t, e) {
      let r = Mr.intoRaw(e);
      this.raw.set_wheel_axle_cs(t, r), r.free()
    }
    wheelFrictionSlip(t) {
      return this.raw.wheel_friction_slip(t)
    }
    setWheelFrictionSlip(t, e) {
      this.raw.set_wheel_friction_slip(t, e)
    }
    wheelSideFrictionStiffness(t) {
      return this.raw.wheel_side_friction_stiffness(t)
    }
    setWheelSideFrictionStiffness(t, e) {
      this.raw.set_wheel_side_friction_stiffness(t, e)
    }
    wheelRotation(t) {
      return this.raw.wheel_rotation(t)
    }
    wheelForwardImpulse(t) {
      return this.raw.wheel_forward_impulse(t)
    }
    wheelSideImpulse(t) {
      return this.raw.wheel_side_impulse(t)
    }
    wheelSuspensionForce(t) {
      return this.raw.wheel_suspension_force(t)
    }
    wheelContactNormal(t, e) {
      return this.raw.wheel_contact_normal_ws(t, xr) ? Mr.fromBuffer(xr, e) : null
    }
    wheelContactPoint(t, e) {
      return this.raw.wheel_contact_point_ws(t, xr) ? Mr.fromBuffer(xr, e) : null
    }
    wheelSuspensionLength(t) {
      return this.raw.wheel_suspension_length(t)
    }
    wheelHardPoint(t, e) {
      return this.raw.wheel_hard_point_ws(t, xr) ? Mr.fromBuffer(xr, e) : null
    }
    wheelIsInContact(t) {
      return this.raw.wheel_is_in_contact(t)
    }
    wheelGroundObject(t) {
      return this.colliders.get(this.raw.wheel_ground_object(t))
    }
  },
  Ri = class t {
    constructor(t, e, r, i, s, n, o, a, _, l, c, h, d, w) {
      this.gravity = t, this.integrationParameters = new Ti(e), this.islands = new Zi(r), this.broadPhase = new Wr(i), this.narrowPhase = new Jr(s), this.bodies = new zr(n), this.colliders = new Ai(o), this.impulseJoints = new Vi(_), this.multibodyJoints = new qi(l), this.softBodies = new Qi(a), this.ccdSolver = new Ki(c), this.physicsPipeline = new ui(h), this.serializationPipeline = new gi(d), this.debugRenderPipeline = new fi(w), this.characterControllers = new Set, this.pidControllers = new Set, this.vehicleControllers = new Set, this.impulseJoints.finalizeDeserialization(this.bodies), this.bodies.finalizeDeserialization(this.colliders), this.colliders.finalizeDeserialization(this.bodies), this.softBodies.finalizeDeserialization(this.bodies, this.colliders)
    }
    free() {
      this.integrationParameters.free(), this.islands.free(), this.broadPhase.free(), this.narrowPhase.free(), this.bodies.free(), this.colliders.free(), this.impulseJoints.free(), this.multibodyJoints.free(), this.softBodies.free(), this.ccdSolver.free(), this.physicsPipeline.free(), this.serializationPipeline.free(), this.debugRenderPipeline.free(), this.characterControllers.forEach(t => t.free()), this.pidControllers.forEach(t => t.free()), this.vehicleControllers.forEach(t => t.free()), this.integrationParameters = void 0, this.islands = void 0, this.broadPhase = void 0, this.narrowPhase = void 0, this.bodies = void 0, this.colliders = void 0, this.ccdSolver = void 0, this.impulseJoints = void 0, this.multibodyJoints = void 0, this.softBodies = void 0, this.physicsPipeline = void 0, this.serializationPipeline = void 0, this.debugRenderPipeline = void 0, this.characterControllers = void 0, this.pidControllers = void 0, this.vehicleControllers = void 0
    }
    static fromRaw(e) {
      return e ? new t(Mr.fromRaw(e.takeGravity()), e.takeIntegrationParameters(), e.takeIslandManager(), e.takeBroadPhase(), e.takeNarrowPhase(), e.takeBodies(), e.takeColliders(), e.takeSoftBodies(), e.takeImpulseJoints(), e.takeMultibodyJoints()) : null
    }
    takeSnapshot() {
      return this.serializationPipeline.serializeAll(this.gravity, this.integrationParameters, this.islands, this.broadPhase, this.narrowPhase, this.bodies, this.colliders, this.softBodies, this.impulseJoints, this.multibodyJoints)
    }
    static restoreSnapshot(t) {
      return (new gi).deserializeAll(t)
    }
    debugRender(t, e) {
      return this.debugRenderPipeline.render(this.bodies, this.colliders, this.softBodies, this.impulseJoints, this.multibodyJoints, this.narrowPhase, t, e), new bi(this.debugRenderPipeline.vertices, this.debugRenderPipeline.colors)
    }
    step(t, e) {
      this.physicsPipeline.step(this.gravity, this.integrationParameters, this.islands, this.broadPhase, this.narrowPhase, this.bodies, this.colliders, this.softBodies, this.impulseJoints, this.multibodyJoints, this.ccdSolver, t, e), this.mapNewSoftBodies()
    }
    mapNewSoftBodies() {
      this.softBodies.mapNewSoftBodies(this.bodies, this.colliders), this.bodies.mapNewBodies(this.colliders), this.colliders.mapNewColliders(this.bodies), this.bodies.unmapRemovedBodies(), this.colliders.unmapRemovedColliders(), this.impulseJoints.unmapRemovedJoints(), this.multibodyJoints.unmapRemovedJoints()
    }
    propagateModifiedBodyPositionsToColliders() {
      this.bodies.raw.propagateModifiedBodyPositionsToColliders(this.colliders.raw)
    }
    get timestep() {
      return this.integrationParameters.dt
    }
    set timestep(t) {
      this.integrationParameters.dt = t
    }
    get lengthUnit() {
      return this.integrationParameters.lengthUnit
    }
    set lengthUnit(t) {
      this.integrationParameters.lengthUnit = t
    }
    get numSolverIterations() {
      return this.integrationParameters.numSolverIterations
    }
    set numSolverIterations(t) {
      this.integrationParameters.numSolverIterations = t
    }
    get numInternalPgsIterations() {
      return this.integrationParameters.numInternalPgsIterations
    }
    set numInternalPgsIterations(t) {
      this.integrationParameters.numInternalPgsIterations = t
    }
    get maxCcdSubsteps() {
      return this.integrationParameters.maxCcdSubsteps
    }
    set maxCcdSubsteps(t) {
      this.integrationParameters.maxCcdSubsteps = t
    }
    createRigidBody(t) {
      return this.bodies.createRigidBody(this.colliders, t)
    }
    createCharacterController(t) {
      let e = new yi(t, this.integrationParameters, this.broadPhase, this.narrowPhase, this.bodies, this.colliders);
      return this.characterControllers.add(e), e
    }
    removeCharacterController(t) {
      this.characterControllers.delete(t), t.free()
    }
    createPidController(t, e, r, i) {
      let s = new Si(this.integrationParameters, this.bodies, t, e, r, i);
      return this.pidControllers.add(s), s
    }
    removePidController(t) {
      this.pidControllers.delete(t), t.free()
    }
    createVehicleController(t) {
      let e = new vi(t, this.broadPhase, this.narrowPhase, this.bodies, this.colliders);
      return this.vehicleControllers.add(e), e
    }
    removeVehicleController(t) {
      this.vehicleControllers.delete(t), t.free()
    }
    createCollider(t, e) {
      return this.colliders.createCollider(this.bodies, t, e ? e.handle : void 0)
    }
    createSoftBody(t) {
      return this.softBodies.createSoftBody(this.bodies, this.colliders, t)
    }
    createDeformableCollider(t, e, r) {
      return this.colliders.createDeformableCollider(this.bodies, this.softBodies, t, e, r.handle)
    }
    addSoftBodyCluster(t, e) {
      return this.softBodies.addCluster(t.handle, e, this.bodies, this.colliders)
    }
    removeSoftBodyCluster(t, e) {
      return this.softBodies.removeCluster(t.handle, e, this.islands, this.bodies, this.colliders, this.impulseJoints, this.multibodyJoints)
    }
    tearSoftBody(t, e, r) {
      return this.softBodies.tear(t.handle, e, r, this.islands, this.bodies, this.colliders, this.impulseJoints, this.multibodyJoints)
    }
    cutSoftBody(t, e) {
      return this.softBodies.cut(t.handle, e, this.islands, this.bodies, this.colliders, this.impulseJoints, this.multibodyJoints)
    }
    wakeUpSoftBody(t, e) {
      this.softBodies.wakeUp(t.handle, this.bodies, e)
    }
    createImpulseJoint(t, e, r, i) {
      return this.impulseJoints.createJoint(this.bodies, t, e.handle, r.handle, i)
    }
    createMultibodyJoint(t, e, r, i) {
      return this.multibodyJoints.createJoint(t, e.handle, r.handle, i)
    }
    getRigidBody(t) {
      return this.bodies.get(t)
    }
    getCollider(t) {
      return this.colliders.get(t)
    }
    getImpulseJoint(t) {
      return this.impulseJoints.get(t)
    }
    getMultibodyJoint(t) {
      return this.multibodyJoints.get(t)
    }
    getSoftBody(t) {
      return this.softBodies.get(t)
    }
    removeRigidBody(t) {
      this.bodies && this.bodies.remove(t.handle, this.islands, this.colliders, this.softBodies, this.impulseJoints, this.multibodyJoints)
    }
    removeSoftBody(t) {
      this.softBodies && this.softBodies.remove(t.handle, this.islands, this.bodies, this.colliders, this.impulseJoints, this.multibodyJoints)
    }
    removeCollider(t, e) {
      this.colliders && this.colliders.remove(t.handle, this.islands, this.bodies, this.softBodies, e)
    }
    removeImpulseJoint(t, e) {
      this.impulseJoints && this.impulseJoints.remove(t.handle, e)
    }
    removeMultibodyJoint(t, e) {
      this.impulseJoints && this.multibodyJoints.remove(t.handle, e)
    }
    forEachCollider(t) {
      this.colliders.forEach(t)
    }
    forEachRigidBody(t) {
      this.bodies.forEach(t)
    }
    forEachActiveRigidBody(t) {
      this.bodies.forEachActiveRigidBody(this.islands, t)
    }
    forEachSoftBody(t) {
      this.softBodies.forEach(t)
    }
    castRay(t, e, r, i, s, n, o, a) {
      return this.broadPhase.castRay(this.narrowPhase, this.bodies, this.colliders, t, e, r, i, s, n ? n.handle : null, o ? o.handle : null, this.colliders.castClosure(a))
    }
    castRayAndGetNormal(t, e, r, i, s, n, o, a) {
      return this.broadPhase.castRayAndGetNormal(this.narrowPhase, this.bodies, this.colliders, t, e, r, i, s, n ? n.handle : null, o ? o.handle : null, this.colliders.castClosure(a))
    }
    intersectionsWithRay(t, e, r, i, s, n, o, a, _) {
      this.broadPhase.intersectionsWithRay(this.narrowPhase, this.bodies, this.colliders, t, e, r, i, s, n, o ? o.handle : null, a ? a.handle : null, this.colliders.castClosure(_))
    }
    intersectionWithShape(t, e, r, i, s, n, o, a) {
      let _ = this.broadPhase.intersectionWithShape(this.narrowPhase, this.bodies, this.colliders, t, e, r, i, s, n ? n.handle : null, o ? o.handle : null, this.colliders.castClosure(a));
      return null != _ ? this.colliders.get(_) : null
    }
    projectPoint(t, e, r, i, s, n, o) {
      return this.broadPhase.projectPoint(this.narrowPhase, this.bodies, this.colliders, t, e, r, i, s ? s.handle : null, n ? n.handle : null, this.colliders.castClosure(o))
    }
    projectPointAndGetFeature(t, e, r, i, s, n) {
      return this.broadPhase.projectPointAndGetFeature(this.narrowPhase, this.bodies, this.colliders, t, e, r, i ? i.handle : null, s ? s.handle : null, this.colliders.castClosure(n))
    }
    intersectionsWithPoint(t, e, r, i, s, n, o) {
      this.broadPhase.intersectionsWithPoint(this.narrowPhase, this.bodies, this.colliders, t, this.colliders.castClosure(e), r, i, s ? s.handle : null, n ? n.handle : null, this.colliders.castClosure(o))
    }
    castShape(t, e, r, i, s, n, o, a, _, l, c, h) {
      return this.broadPhase.castShape(this.narrowPhase, this.bodies, this.colliders, t, e, r, i, s, n, o, a, _, l ? l.handle : null, c ? c.handle : null, this.colliders.castClosure(h))
    }
    intersectionsWithShape(t, e, r, i, s, n, o, a, _) {
      this.broadPhase.intersectionsWithShape(this.narrowPhase, this.bodies, this.colliders, t, e, r, this.colliders.castClosure(i), s, n, o ? o.handle : null, a ? a.handle : null, this.colliders.castClosure(_))
    }
    collidersWithAabbIntersectingAabb(t, e, r) {
      this.broadPhase.collidersWithAabbIntersectingAabb(this.narrowPhase, this.bodies, this.colliders, t, e, this.colliders.castClosure(r))
    }
    contactPairsWith(t, e) {
      this.narrowPhase.contactPairsWith(t.handle, this.colliders.castClosure(e))
    }
    intersectionPairsWith(t, e) {
      this.narrowPhase.intersectionPairsWith(t.handle, this.colliders.castClosure(e))
    }
    contactPair(t, e, r) {
      this.narrowPhase.contactPair(t.handle, e.handle, this.bodies, r)
    }
    intersectionPair(t, e) {
      return this.narrowPhase.intersectionPair(t.handle, e.handle)
    }
    set profilerEnabled(t) {
      this.physicsPipeline.raw.set_profiler_enabled(t)
    }
    get profilerEnabled() {
      return this.physicsPipeline.raw.is_profiler_enabled()
    }
    timingStep() {
      return this.physicsPipeline.raw.timing_step()
    }
    timingCollisionDetection() {
      return this.physicsPipeline.raw.timing_collision_detection()
    }
    timingBroadPhase() {
      return this.physicsPipeline.raw.timing_broad_phase()
    }
    timingNarrowPhase() {
      return this.physicsPipeline.raw.timing_narrow_phase()
    }
    timingSolver() {
      return this.physicsPipeline.raw.timing_solver()
    }
    timingVelocityAssembly() {
      return this.physicsPipeline.raw.timing_velocity_assembly()
    }
    timingVelocityResolution() {
      return this.physicsPipeline.raw.timing_velocity_resolution()
    }
    timingVelocityUpdate() {
      return this.physicsPipeline.raw.timing_velocity_update()
    }
    timingVelocityWriteback() {
      return this.physicsPipeline.raw.timing_velocity_writeback()
    }
    timingCcd() {
      return this.physicsPipeline.raw.timing_ccd()
    }
    timingCcdToiComputation() {
      return this.physicsPipeline.raw.timing_ccd_toi_computation()
    }
    timingCcdBroadPhase() {
      return this.physicsPipeline.raw.timing_ccd_broad_phase()
    }
    timingCcdNarrowPhase() {
      return this.physicsPipeline.raw.timing_ccd_narrow_phase()
    }
    timingCcdSolver() {
      return this.physicsPipeline.raw.timing_ccd_solver()
    }
    timingIslandConstruction() {
      return this.physicsPipeline.raw.timing_island_construction()
    }
    timingUserChanges() {
      return this.physicsPipeline.raw.timing_user_changes()
    }
  };
! function(t) {
  t[t.NONE = 0] = "NONE", t[t.COLLISION_EVENTS = 1] = "COLLISION_EVENTS", t[t.CONTACT_FORCE_EVENTS = 2] = "CONTACT_FORCE_EVENTS"
}(cr || (cr = {}));
var Ci = class {
  free() {
    this.raw && this.raw.free(), this.raw = void 0
  }
  collider1() {
    return this.raw.collider1()
  }
  collider2() {
    return this.raw.collider2()
  }
  totalForce(t) {
    return this.raw.total_force(xr), Mr.fromBuffer(xr, t)
  }
  totalForceMagnitude() {
    return this.raw.total_force_magnitude()
  }
  maxForceDirection(t) {
    return this.raw.max_force_direction(xr), Mr.fromBuffer(xr, t)
  }
  maxForceMagnitude() {
    return this.raw.max_force_magnitude()
  }
};
(function(t) {
  t[t.NONE = 0] = "NONE", t[t.FILTER_CONTACT_PAIRS = 1] = "FILTER_CONTACT_PAIRS", t[t.FILTER_INTERSECTION_PAIRS = 2] = "FILTER_INTERSECTION_PAIRS"
})(hr || (hr = {})),
function(t) {
  t[t.EMPTY = 0] = "EMPTY", t[t.COMPUTE_IMPULSE = 1] = "COMPUTE_IMPULSE"
}(dr || (dr = {})),
function(t) {
  t[t.EXCLUDE_FIXED = 1] = "EXCLUDE_FIXED", t[t.EXCLUDE_KINEMATIC = 2] = "EXCLUDE_KINEMATIC", t[t.EXCLUDE_DYNAMIC = 4] = "EXCLUDE_DYNAMIC", t[t.EXCLUDE_SENSORS = 8] = "EXCLUDE_SENSORS", t[t.EXCLUDE_SOLIDS = 16] = "EXCLUDE_SOLIDS", t[t.ONLY_DYNAMIC = 3] = "ONLY_DYNAMIC", t[t.ONLY_KINEMATIC = 5] = "ONLY_KINEMATIC", t[t.ONLY_FIXED = 6] = "ONLY_FIXED"
}(wr || (wr = {})),
function(t) {
  t[t.DYNAMIC_DYNAMIC = 1] = "DYNAMIC_DYNAMIC", t[t.DYNAMIC_KINEMATIC = 12] = "DYNAMIC_KINEMATIC", t[t.DYNAMIC_FIXED = 2] = "DYNAMIC_FIXED", t[t.KINEMATIC_KINEMATIC = 52224] = "KINEMATIC_KINEMATIC", t[t.KINEMATIC_FIXED = 8704] = "KINEMATIC_FIXED", t[t.FIXED_FIXED = 32] = "FIXED_FIXED", t[t.DEFAULT = 15] = "DEFAULT", t[t.ALL = 60943] = "ALL"
}(pr || (pr = {}));
var Ei = class {
  constructor(t, e, r, i) {
    this.colliderSet = t, this.handle = e, this._parent = r, this._shape = i
  }
  finalizeDeserialization(t) {
    null != this.handle && (this._parent = t.get(this.colliderSet.raw.coParent(this.handle)))
  }
  ensureShapeIsCached() {
    this._shape || (this._shape = qr.fromRaw(this.colliderSet.raw, this.handle))
  }
  get shape() {
    return this.ensureShapeIsCached(), this._shape
  }
  clearShapeCache() {
    this._shape = null
  }
  isValid() {
    return this.colliderSet.raw.contains(this.handle)
  }
  translation(t) {
    return this.colliderSet.raw.coTranslation(this.handle, xr), Mr.fromBuffer(xr, t)
  }
  translationWrtParent(t) {
    return this.colliderSet.raw.coTranslationWrtParent(this.handle, xr) ? Mr.fromBuffer(xr, t) : null
  }
  rotation(t) {
    return this.colliderSet.raw.coRotation(this.handle, xr), Tr.fromBuffer(xr, t)
  }
  rotationWrtParent(t) {
    return this.colliderSet.raw.coRotationWrtParent(this.handle, xr) ? Tr.fromBuffer(xr, t) : null
  }
  isSensor() {
    return this.colliderSet.raw.coIsSensor(this.handle)
  }
  setSensor(t) {
    this.colliderSet.raw.coSetSensor(this.handle, t)
  }
  setShape(t) {
    let e = t.intoRaw();
    this.colliderSet.raw.coSetShape(this.handle, e), e.free(), this._shape = t
  }
  setEnabled(t) {
    this.colliderSet.raw.coSetEnabled(this.handle, t)
  }
  isEnabled() {
    return this.colliderSet.raw.coIsEnabled(this.handle)
  }
  setRestitution(t) {
    this.colliderSet.raw.coSetRestitution(this.handle, t)
  }
  setFriction(t) {
    this.colliderSet.raw.coSetFriction(this.handle, t)
  }
  frictionCombineRule() {
    return this.colliderSet.raw.coFrictionCombineRule(this.handle)
  }
  setFrictionCombineRule(t) {
    this.colliderSet.raw.coSetFrictionCombineRule(this.handle, t)
  }
  restitutionCombineRule() {
    return this.colliderSet.raw.coRestitutionCombineRule(this.handle)
  }
  setRestitutionCombineRule(t) {
    this.colliderSet.raw.coSetRestitutionCombineRule(this.handle, t)
  }
  setCollisionGroups(t) {
    this.colliderSet.raw.coSetCollisionGroups(this.handle, t)
  }
  setSolverGroups(t) {
    this.colliderSet.raw.coSetSolverGroups(this.handle, t)
  }
  contactSkin() {
    return this.colliderSet.raw.coContactSkin(this.handle)
  }
  setContactSkin(t) {
    return this.colliderSet.raw.coSetContactSkin(this.handle, t)
  }
  activeHooks() {
    return this.colliderSet.raw.coActiveHooks(this.handle)
  }
  setActiveHooks(t) {
    this.colliderSet.raw.coSetActiveHooks(this.handle, t)
  }
  activeEvents() {
    return this.colliderSet.raw.coActiveEvents(this.handle)
  }
  setActiveEvents(t) {
    this.colliderSet.raw.coSetActiveEvents(this.handle, t)
  }
  activeCollisionTypes() {
    return this.colliderSet.raw.coActiveCollisionTypes(this.handle)
  }
  setContactForceEventThreshold(t) {
    return this.colliderSet.raw.coSetContactForceEventThreshold(this.handle, t)
  }
  contactForceEventThreshold() {
    return this.colliderSet.raw.coContactForceEventThreshold(this.handle)
  }
  setActiveCollisionTypes(t) {
    this.colliderSet.raw.coSetActiveCollisionTypes(this.handle, t)
  }
  setDensity(t) {
    this.colliderSet.raw.coSetDensity(this.handle, t)
  }
  setMass(t) {
    this.colliderSet.raw.coSetMass(this.handle, t)
  }
  setMassProperties(t, e, r, i) {
    let s = Mr.intoRaw(e),
      n = Mr.intoRaw(r),
      o = Tr.intoRaw(i);
    this.colliderSet.raw.coSetMassProperties(this.handle, t, s, n, o), s.free(), n.free(), o.free()
  }
  setTranslation(t) {
    this.colliderSet.raw.coSetTranslation(this.handle, t.x, t.y, t.z)
  }
  setTranslationWrtParent(t) {
    this.colliderSet.raw.coSetTranslationWrtParent(this.handle, t.x, t.y, t.z)
  }
  setRotation(t) {
    this.colliderSet.raw.coSetRotation(this.handle, t.x, t.y, t.z, t.w)
  }
  setRotationWrtParent(t) {
    this.colliderSet.raw.coSetRotationWrtParent(this.handle, t.x, t.y, t.z, t.w)
  }
  shapeType() {
    return this.colliderSet.raw.coShapeType(this.handle)
  }
  halfExtents(t) {
    return this.colliderSet.raw.coHalfExtents(this.handle, xr) ? Mr.fromBuffer(xr, t) : null
  }
  setHalfExtents(t) {
    const e = Mr.intoRaw(t);
    this.colliderSet.raw.coSetHalfExtents(this.handle, e)
  }
  radius() {
    return this.colliderSet.raw.coRadius(this.handle)
  }
  setRadius(t) {
    this.colliderSet.raw.coSetRadius(this.handle, t)
  }
  roundRadius() {
    return this.colliderSet.raw.coRoundRadius(this.handle)
  }
  setRoundRadius(t) {
    this.colliderSet.raw.coSetRoundRadius(this.handle, t)
  }
  halfHeight() {
    return this.colliderSet.raw.coHalfHeight(this.handle)
  }
  setHalfHeight(t) {
    this.colliderSet.raw.coSetHalfHeight(this.handle, t)
  }
  setVoxel(t, e, r, i) {
    this.colliderSet.raw.coSetVoxel(this.handle, t, e, r, i), this._shape = null
  }
  propagateVoxelChange(t, e, r, i, s, n, o) {
    this.colliderSet.raw.coPropagateVoxelChange(this.handle, t.handle, e, r, i, s, n, o), this._shape = null
  }
  combineVoxelStates(t, e, r, i) {
    this.colliderSet.raw.coCombineVoxelStates(this.handle, t.handle, e, r, i), this._shape = null
  }
  vertices() {
    return this.colliderSet.raw.coVertices(this.handle)
  }
  indices() {
    return this.colliderSet.raw.coIndices(this.handle)
  }
  heightfieldHeights() {
    return this.colliderSet.raw.coHeightfieldHeights(this.handle)
  }
  heightfieldScale(t) {
    return this.colliderSet.raw.coHeightfieldScale(this.handle, xr) ? Mr.fromBuffer(xr, t) : null
  }
  heightfieldNRows() {
    return this.colliderSet.raw.coHeightfieldNRows(this.handle)
  }
  heightfieldNCols() {
    return this.colliderSet.raw.coHeightfieldNCols(this.handle)
  }
  parent() {
    return this._parent
  }
  softBody() {
    let t = this.colliderSet.raw.coSoftBody(this.handle);
    return void 0 === t ? null : t
  }
  isDeformable() {
    return this.colliderSet.raw.coIsDeformable(this.handle)
  }
  friction() {
    return this.colliderSet.raw.coFriction(this.handle)
  }
  restitution() {
    return this.colliderSet.raw.coRestitution(this.handle)
  }
  density() {
    return this.colliderSet.raw.coDensity(this.handle)
  }
  mass() {
    return this.colliderSet.raw.coMass(this.handle)
  }
  volume() {
    return this.colliderSet.raw.coVolume(this.handle)
  }
  collisionGroups() {
    return this.colliderSet.raw.coCollisionGroups(this.handle)
  }
  solverGroups() {
    return this.colliderSet.raw.coSolverGroups(this.handle)
  }
  containsPoint(t) {
    let e = Mr.intoRaw(t),
      r = this.colliderSet.raw.coContainsPoint(this.handle, e);
    return e.free(), r
  }
  projectPoint(t, e, r) {
    let i = Mr.intoRaw(t),
      s = Hr.fromBuffer(this.colliderSet.raw.coProjectPoint(this.handle, i, e), r);
    return i.free(), s
  }
  intersectsRay(t, e) {
    let r = Mr.intoRaw(t.origin),
      i = Mr.intoRaw(t.dir),
      s = this.colliderSet.raw.coIntersectsRay(this.handle, r, i, e);
    return r.free(), i.free(), s
  }
  castShape(t, e, r, i, s, n, o, a, _) {
    let l = Mr.intoRaw(t),
      c = Mr.intoRaw(r),
      h = Tr.intoRaw(i),
      d = Mr.intoRaw(s),
      w = e.intoRaw();
    const p = this.colliderSet.raw.coCastShape(this.handle, l, w, c, h, d, n, o, a);
    let u = null;
    return p && (p.getComponents(xr), u = Or.fromBuffer(null, xr, _), p.free()), l.free(), c.free(), h.free(), d.free(), w.free(), u
  }
  castCollider(t, e, r, i, s, n, o) {
    let a = Mr.intoRaw(t),
      _ = Mr.intoRaw(r);
    const l = this.colliderSet.raw.coCastCollider(this.handle, a, e.handle, _, i, s, n);
    let c = null;
    if (l) {
      const t = l.colliderHandle();
      l.getComponents(xr), c = Xr.fromBuffer(this.colliderSet.get(t), xr, o), l.free()
    }
    return a.free(), _.free(), c
  }
  intersectsShape(t, e, r) {
    let i = Mr.intoRaw(e),
      s = Tr.intoRaw(r),
      n = t.intoRaw(),
      o = this.colliderSet.raw.coIntersectsShape(this.handle, n, i, s);
    return i.free(), s.free(), n.free(), o
  }
  contactShape(t, e, r, i, s) {
    let n = Mr.intoRaw(e),
      o = Tr.intoRaw(r),
      a = t.intoRaw(),
      _ = Yr.fromBuffer(this.colliderSet.raw.coContactShape(this.handle, a, n, o, i), s);
    return n.free(), o.free(), a.free(), _
  }
  contactCollider(t, e, r) {
    return Yr.fromBuffer(this.colliderSet.raw.coContactCollider(this.handle, t.handle, e), r)
  }
  castRay(t, e, r) {
    let i = Mr.intoRaw(t.origin),
      s = Mr.intoRaw(t.dir),
      n = this.colliderSet.raw.coCastRay(this.handle, i, s, e, r);
    return i.free(), s.free(), n
  }
  castRayAndGetNormal(t, e, r, i) {
    let s = Mr.intoRaw(t.origin),
      n = Mr.intoRaw(t.dir),
      o = jr.fromBuffer(this.colliderSet.raw.coCastRayAndGetNormal(this.handle, s, n, e, r), i);
    return s.free(), n.free(), o
  }
};
! function(t) {
  t[t.Density = 0] = "Density", t[t.Mass = 1] = "Mass", t[t.MassProps = 2] = "MassProps"
}(ur || (ur = {}));
var Pi = class t {
    constructor(t) {
      this.enabled = !0, this.shape = t, this.massPropsMode = ur.Density, this.density = 1, this.friction = .5, this.restitution = 0, this.rotation = Tr.identity(), this.translation = Mr.zeros(), this.isSensor = !1, this.collisionGroups = 4294967295, this.solverGroups = 4294967295, this.frictionCombineRule = Er.Average, this.restitutionCombineRule = Er.Average, this.activeCollisionTypes = pr.DEFAULT, this.activeEvents = cr.NONE, this.activeHooks = hr.NONE, this.mass = 0, this.centerOfMass = Mr.zeros(), this.contactForceEventThreshold = 0, this.contactSkin = 0, this.principalAngularInertia = Mr.zeros(), this.angularInertiaLocalFrame = Tr.identity()
    }
    static ball(e) {
      const r = new Kr(e);
      return new t(r)
    }
    static capsule(e, r) {
      const i = new ti(e, r);
      return new t(i)
    }
    static segment(e, r) {
      const i = new ei(e, r);
      return new t(i)
    }
    static triangle(e, r, i) {
      const s = new ri(e, r, i);
      return new t(s)
    }
    static roundTriangle(e, r, i, s) {
      const n = new ii(e, r, i, s);
      return new t(n)
    }
    static polyline(e, r, i) {
      const s = new si(e, r, i);
      return new t(s)
    }
    static voxels(e, r) {
      const i = new ni(e, r);
      return new t(i)
    }
    static trimesh(e, r, i) {
      const s = new ai(e, r, i);
      return new t(s)
    }
    static cuboid(e, r, i) {
      const s = new Qr(e, r, i);
      return new t(s)
    }
    static roundCuboid(e, r, i, s) {
      const n = new $r(e, r, i, s);
      return new t(n)
    }
    static heightfield(e, r, i, s, n) {
      const o = new ci(e, r, i, s, n);
      return new t(o)
    }
    static cylinder(e, r) {
      const i = new hi(e, r);
      return new t(i)
    }
    static roundCylinder(e, r, i) {
      const s = new di(e, r, i);
      return new t(s)
    }
    static cone(e, r) {
      const i = new wi(e, r);
      return new t(i)
    }
    static roundCone(e, r, i) {
      const s = new pi(e, r, i);
      return new t(s)
    }
    static convexHull(e) {
      const r = new _i(e, null);
      return new t(r)
    }
    static convexMesh(e, r) {
      const i = new _i(e, r);
      return new t(i)
    }
    static roundConvexHull(e, r) {
      const i = new li(e, null, r);
      return new t(i)
    }
    static roundConvexMesh(e, r, i) {
      const s = new li(e, r, i);
      return new t(s)
    }
    static compound(e, r, i, s) {
      const n = new oi(e, r, i, s);
      return new t(n)
    }
    static convexDecomposition(e, r, i, s) {
      let n;
      const o = null != s ? s : 0;
      if (i) {
        const t = new Gt;
        void 0 !== i.alpha && (t.alpha = i.alpha), void 0 !== i.beta && (t.beta = i.beta), void 0 !== i.concavity && (t.concavity = i.concavity), void 0 !== i.planeDownsampling && (t.plane_downsampling = i.planeDownsampling), void 0 !== i.convexHullDownsampling && (t.convex_hull_downsampling = i.convexHullDownsampling), void 0 !== i.maxConvexHulls && (t.max_convex_hulls = i.maxConvexHulls), void 0 !== i.resolution && (t.resolution = i.resolution), void 0 !== i.convexHullApproximation && (t.convex_hull_approximation = i.convexHullApproximation), n = Mt.convexDecompositionWithParams(e, r, t, o), t.free()
      } else n = Mt.convexDecomposition(e, r, o);
      if (!n) return null;
      const a = qr.fromRawShape(n);
      return new t(a)
    }
    setTranslation(t, e, r) {
      if ("number" != typeof t || "number" != typeof e || "number" != typeof r) throw TypeError("The translation components must be numbers.");
      return this.translation = {
        x: t,
        y: e,
        z: r
      }, this
    }
    setRotation(t) {
      return Tr.copy(this.rotation, t), this
    }
    setSensor(t) {
      return this.isSensor = t, this
    }
    setEnabled(t) {
      return this.enabled = t, this
    }
    setContactSkin(t) {
      return this.contactSkin = t, this
    }
    setDensity(t) {
      return this.massPropsMode = ur.Density, this.density = t, this
    }
    setMass(t) {
      return this.massPropsMode = ur.Mass, this.mass = t, this
    }
    setMassProperties(t, e, r, i) {
      return this.massPropsMode = ur.MassProps, this.mass = t, Mr.copy(this.centerOfMass, e), Mr.copy(this.principalAngularInertia, r), Tr.copy(this.angularInertiaLocalFrame, i), this
    }
    setRestitution(t) {
      return this.restitution = t, this
    }
    setFriction(t) {
      return this.friction = t, this
    }
    setFrictionCombineRule(t) {
      return this.frictionCombineRule = t, this
    }
    setRestitutionCombineRule(t) {
      return this.restitutionCombineRule = t, this
    }
    setCollisionGroups(t) {
      return this.collisionGroups = t, this
    }
    setSolverGroups(t) {
      return this.solverGroups = t, this
    }
    setActiveHooks(t) {
      return this.activeHooks = t, this
    }
    setActiveEvents(t) {
      return this.activeEvents = t, this
    }
    setActiveCollisionTypes(t) {
      return this.activeCollisionTypes = t, this
    }
    setContactForceEventThreshold(t) {
      return this.contactForceEventThreshold = t, this
    }
  },
  Ai = class {
    constructor(t) {
      this.raw = t || new et, this.map = new kr, t && t.forEachColliderHandle(t => {
        this.map.set(t, new Ei(this, t, null))
      })
    }
    free() {
      this.raw && this.raw.free(), this.raw = void 0, this.map && this.map.clear(), this.map = void 0
    }
    castClosure(t) {
      return e => t ? t(this.get(e)) : void 0
    }
    finalizeDeserialization(t) {
      this.map.forEach(e => e.finalizeDeserialization(t))
    }
    createCollider(t, e, r) {
      let i = null != r && null != r;
      if (i && isNaN(r)) throw Error("Cannot create a collider with a parent rigid-body handle that is not a number.");
      let s = e.shape.intoRaw(),
        n = Mr.intoRaw(e.translation),
        o = Tr.intoRaw(e.rotation),
        a = Mr.intoRaw(e.centerOfMass),
        _ = Mr.intoRaw(e.principalAngularInertia),
        l = Tr.intoRaw(e.angularInertiaLocalFrame),
        c = this.raw.createCollider(e.enabled, s, n, o, e.massPropsMode, e.mass, a, _, l, e.density, e.friction, e.restitution, e.frictionCombineRule, e.restitutionCombineRule, e.isSensor, e.collisionGroups, e.solverGroups, e.activeCollisionTypes, e.activeHooks, e.activeEvents, e.contactForceEventThreshold, e.contactSkin, i, i ? r : 0, t.raw);
      s.free(), n.free(), o.free(), a.free(), _.free(), l.free();
      let h = i ? t.get(r) : null,
        d = new Ei(this, c, h, e.shape);
      return this.map.set(c, d), d
    }
    createDeformableCollider(t, e, r, i, s) {
      let n = r.shape.intoRaw(),
        o = Mr.intoRaw(r.translation),
        a = Tr.intoRaw(r.rotation),
        _ = Mr.intoRaw(r.centerOfMass),
        l = Mr.intoRaw(r.principalAngularInertia),
        c = Tr.intoRaw(r.angularInertiaLocalFrame),
        h = this.raw.createDeformableCollider(r.enabled, n, o, a, r.massPropsMode, r.mass, _, l, c, r.density, r.friction, r.restitution, r.frictionCombineRule, r.restitutionCombineRule, r.isSensor, r.collisionGroups, r.solverGroups, r.activeCollisionTypes, r.activeHooks, r.activeEvents, r.contactForceEventThreshold, r.contactSkin, i.rawMode(), i.particles, i.eps, i.selfContacts, s, t.raw, e.raw);
      if (n.free(), o.free(), a.free(), _.free(), l.free(), c.free(), void 0 === h) return null;
      let d = t.get(s),
        w = new Ei(this, h, d, r.shape);
      return this.map.set(h, w), w
    }
    mapNewColliders(t) {
      this.raw.forEachColliderHandle(e => {
        if (!this.map.get(e)) {
          let r = this.raw.coParent(e),
            i = void 0 === r ? null : t.get(r);
          this.map.set(e, new Ei(this, e, i))
        }
      })
    }
    unmapRemovedColliders() {
      for (let t of this.map.getAll()) this.raw.contains(t.handle) || this.map.delete(t.handle)
    }
    remove(t, e, r, i, s) {
      this.raw.remove(t, e.raw, r.raw, i.raw, s), this.unmap(t)
    }
    unmap(t) {
      this.map.delete(t)
    }
    get(t) {
      return this.map.get(t)
    }
    len() {
      return this.map.len()
    }
    contains(t) {
      return null != this.get(t)
    }
    forEach(t) {
      this.map.forEach(t)
    }
    getAll() {
      return this.map.getAll()
    }
  };
(function(t) {
  t[t.Volume = 0] = "Volume", t[t.Corotational = 1] = "Corotational", t[t.NeoHookean = 2] = "NeoHookean"
})(gr || (gr = {})),
function(t) {
  t[t.Both = 0] = "Both", t[t.Compression = 1] = "Compression", t[t.Tension = 2] = "Tension"
}(br || (br = {})),
function(t) {
  t[t.Constraints = 0] = "Constraints", t[t.Fem = 1] = "Fem"
}(fr || (fr = {})),
function(t) {
  t[t.Keep = 0] = "Keep", t[t.StandDown = 1] = "StandDown", t[t.AlongNormal = 2] = "AlongNormal"
}(mr || (mr = {}));
var xi = class t {
  constructor() {
    t.copyFromRaw(this, new jt, !0)
  }
  static fromRaw(e) {
    let r = new t;
    return t.copyFromRaw(r, e, !0), r
  }
  static copyFromRaw(t, e, r) {
    t.authoredVelocityMargin = e.authoredVelocityMargin, t.edgeSpeculation = e.edgeSpeculation, t.invertedCellDetection = e.invertedCellDetection, t.selfCrossingDetection = e.selfCrossingDetection, t.detectionMotionGating = e.detectionMotionGating, t.crossBodyDetection = e.crossBodyDetection, t.selfStandDown = e.selfStandDown, t.crossBodyExpelGate = e.crossBodyExpelGate, t.edgeStandDown = e.edgeStandDown, t.crossingRepulsion = e.crossingRepulsion, t.crossingRepulsionGuide = e.crossingRepulsionGuide, t.crossingRepulsionSelfGuide = e.crossingRepulsionSelfGuide, t.overlapConstraints = e.overlapConstraints, t.overlapRigid = e.overlapRigid, t.overlapSkipSelfTangled = e.overlapSkipSelfTangled, t.overlapEdgeStandDown = e.overlapEdgeStandDown, t.overlapSkinVolume = e.overlapSkinVolume, t.overlapSelfRegions = e.overlapSelfRegions, t.overlapNormalPush = e.overlapNormalPush, t.overlapMultiVolume = e.overlapMultiVolume, t.recoveryPace = e.recoveryPace, t.overlapConstraintPace = e.overlapConstraintPace, t.overlapKeptDepth = e.overlapKeptDepth, t.overlapProgressMargin = e.overlapProgressMargin, t.overlapSplit = e.overlapSplit, t.overlapPatience = e.overlapPatience, t.overlapPatchConstraints = e.overlapPatchConstraints, r && e.free()
  }
  intoRaw() {
    let t = new jt;
    return t.authoredVelocityMargin = this.authoredVelocityMargin, t.edgeSpeculation = this.edgeSpeculation, t.invertedCellDetection = this.invertedCellDetection, t.selfCrossingDetection = this.selfCrossingDetection, t.detectionMotionGating = this.detectionMotionGating, t.crossBodyDetection = this.crossBodyDetection, t.selfStandDown = this.selfStandDown, t.crossBodyExpelGate = this.crossBodyExpelGate, t.edgeStandDown = this.edgeStandDown, t.crossingRepulsion = this.crossingRepulsion, t.crossingRepulsionGuide = this.crossingRepulsionGuide, t.crossingRepulsionSelfGuide = this.crossingRepulsionSelfGuide, t.overlapConstraints = this.overlapConstraints, t.overlapRigid = this.overlapRigid, t.overlapSkipSelfTangled = this.overlapSkipSelfTangled, t.overlapEdgeStandDown = this.overlapEdgeStandDown, t.overlapSkinVolume = this.overlapSkinVolume, t.overlapSelfRegions = this.overlapSelfRegions, t.overlapNormalPush = this.overlapNormalPush, t.overlapMultiVolume = this.overlapMultiVolume, t.recoveryPace = this.recoveryPace, t.overlapConstraintPace = this.overlapConstraintPace, t.overlapKeptDepth = this.overlapKeptDepth, t.overlapProgressMargin = this.overlapProgressMargin, t.overlapSplit = this.overlapSplit, t.overlapPatience = this.overlapPatience, t.overlapPatchConstraints = this.overlapPatchConstraints, t
  }
};
! function(t) {
  t[t.Direct = 0] = "Direct", t[t.DirectByPosition = 1] = "DirectByPosition", t[t.Skinned = 2] = "Skinned"
}(yr || (yr = {}));
var Ii = class t {
    constructor() {
      t.copyFromRaw(this, new Nt, !0)
    }
    static uniform(e, r) {
      let i = new t,
        s = Nt.uniform(e, r);
      return t.copyFromRaw(i, s, !0), i
    }
    static fromRaw(e) {
      let r = new t;
      return t.copyFromRaw(r, e, !0), r
    }
    static copyFromRaw(t, e, r) {
      var i, s, n;
      t.edgeSoftness = {
        naturalFrequency: e.edgeFrequency,
        dampingRatio: e.edgeDampingRatio
      }, t.bendSoftness = {
        naturalFrequency: e.bendFrequency,
        dampingRatio: e.bendDampingRatio
      }, t.volumeSoftness = {
        naturalFrequency: e.volumeFrequency,
        dampingRatio: e.volumeDampingRatio
      }, t.shapeMatchingSoftness = {
        naturalFrequency: e.shapeMatchingFrequency,
        dampingRatio: e.shapeMatchingDampingRatio
      }, t.youngModulus = e.youngModulus, t.poissonRatio = e.poissonRatio, t.elasticDampingRatio = e.elasticDampingRatio, t.plasticYield = e.plasticYield, t.plasticCreep = e.plasticCreep, t.plasticMax = e.plasticMax, t.deformationDamping = e.deformationDamping, t.edgePlasticYield = e.edgePlasticYield, t.edgePlasticCreep = e.edgePlasticCreep, t.edgePlasticMax = e.edgePlasticMax, t.edgePlasticFlow = e.edgePlasticFlow, t.tearStrain = null !== (i = e.tearStrain) && void 0 !== i ? i : null, t.tearForce = null !== (s = e.tearForce) && void 0 !== s ? s : null, t.tearSmoothing = e.tearSmoothing, t.interiorStrength = e.interiorStrength, t.maxTearsPerStep = e.maxTearsPerStep, t.minPiece = null !== (n = e.minPiece) && void 0 !== n ? n : null, r && e.free()
    }
    intoRaw() {
      var t, e, r;
      let i = new Nt;
      return i.edgeFrequency = this.edgeSoftness.naturalFrequency, i.edgeDampingRatio = this.edgeSoftness.dampingRatio, i.bendFrequency = this.bendSoftness.naturalFrequency, i.bendDampingRatio = this.bendSoftness.dampingRatio, i.volumeFrequency = this.volumeSoftness.naturalFrequency, i.volumeDampingRatio = this.volumeSoftness.dampingRatio, i.shapeMatchingFrequency = this.shapeMatchingSoftness.naturalFrequency, i.shapeMatchingDampingRatio = this.shapeMatchingSoftness.dampingRatio, i.youngModulus = this.youngModulus, i.poissonRatio = this.poissonRatio, i.elasticDampingRatio = this.elasticDampingRatio, i.plasticYield = this.plasticYield, i.plasticCreep = this.plasticCreep, i.plasticMax = this.plasticMax, i.deformationDamping = this.deformationDamping, i.edgePlasticYield = this.edgePlasticYield, i.edgePlasticCreep = this.edgePlasticCreep, i.edgePlasticMax = this.edgePlasticMax, i.edgePlasticFlow = this.edgePlasticFlow, i.tearStrain = null !== (t = this.tearStrain) && void 0 !== t ? t : void 0, i.tearForce = null !== (e = this.tearForce) && void 0 !== e ? e : void 0, i.tearSmoothing = this.tearSmoothing, i.interiorStrength = this.interiorStrength, i.maxTearsPerStep = this.maxTearsPerStep, i.minPiece = null !== (r = this.minPiece) && void 0 !== r ? r : void 0, i
    }
  },
  Mi = class {
    constructor(t, e, r, i) {
      this.rawSet = t, this.bodies = e, this.colliders = r, this.handle = i
    }
    finalizeDeserialization(t, e) {
      this.bodies = t, this.colliders = e
    }
    isValid() {
      return this.rawSet.contains(this.handle)
    }
    topologyVersion() {
      return this.rawSet.sbTopologyVersion(this.handle)
    }
    numParticles() {
      return this.rawSet.sbNumParticles(this.handle)
    }
    particlePosition(t, e) {
      return this.rawSet.sbParticlePosition(this.handle, t, xr), Mr.fromBuffer(xr, e)
    }
    particlePositions() {
      return this.rawSet.sbParticlePositions(this.handle)
    }
    particleVelocity(t, e) {
      return this.rawSet.sbParticleVelocity(this.handle, t, xr), Mr.fromBuffer(xr, e)
    }
    particleVelocities() {
      return this.rawSet.sbParticleVelocities(this.handle)
    }
    particleRestPosition(t, e) {
      return this.rawSet.sbParticleRestPosition(this.handle, t, xr), Mr.fromBuffer(xr, e)
    }
    particleMass(t) {
      return this.rawSet.sbParticleMass(this.handle, t)
    }
    isParticlePinned(t) {
      return this.rawSet.sbIsParticlePinned(this.handle, t)
    }
    isParticleOnSurface(t) {
      return this.rawSet.sbIsParticleOnSurface(this.handle, t)
    }
    isParticleDamaged(t) {
      return this.rawSet.sbIsParticleDamaged(this.handle, t)
    }
    setParticlePosition(t, e) {
      let r = Mr.intoRaw(e);
      this.rawSet.sbSetParticlePosition(this.handle, t, r), r.free()
    }
    setParticleVelocity(t, e) {
      let r = Mr.intoRaw(e);
      this.rawSet.sbSetParticleVelocity(this.handle, t, r), r.free()
    }
    setParticleKinematicTarget(t, e) {
      let r = Mr.intoRaw(e);
      this.rawSet.sbSetParticleKinematicTarget(this.handle, t, r), r.free()
    }
    setParticlePinned(t, e) {
      this.rawSet.sbSetParticlePinned(this.handle, t, e)
    }
    attachParticle(t, e) {
      this.rawSet.sbAttachParticle(this.handle, t, e.handle, this.bodies.raw)
    }
    detachParticle(t) {
      return this.rawSet.sbDetachParticle(this.handle, t)
    }
    numAttachments() {
      return this.rawSet.sbNumAttachments(this.handle)
    }
    attachmentParticle(t) {
      return this.rawSet.sbAttachmentParticle(this.handle, t)
    }
    attachmentBody(t) {
      return this.bodies.get(this.rawSet.sbAttachmentBody(this.handle, t))
    }
    numEdges() {
      return this.rawSet.sbNumEdges(this.handle)
    }
    edges() {
      return this.rawSet.sbEdges(this.handle)
    }
    edgeRestLength(t) {
      return this.rawSet.sbEdgeRestLength(this.handle, t)
    }
    isEdgeBend(t) {
      return this.rawSet.sbEdgeIsBend(this.handle, t)
    }
    edgeImpulse(t) {
      return this.rawSet.sbEdgeImpulse(this.handle, t)
    }
    edgeStress(t) {
      return this.rawSet.sbEdgeStress(this.handle, t)
    }
    edgePlasticStrain(t) {
      return this.rawSet.sbEdgePlasticStrain(this.handle, t)
    }
    edgeTearResistance(t) {
      return this.rawSet.sbEdgeTearResistance(this.handle, t)
    }
    numCells() {
      return this.rawSet.sbNumCells(this.handle)
    }
    cells() {
      return this.rawSet.sbCells(this.handle)
    }
    cellRestVolume(t) {
      return this.rawSet.sbCellRestVolume(this.handle, t)
    }
    cellStress(t) {
      return this.rawSet.sbCellStress(this.handle, t)
    }
    cellStiffnessScale(t) {
      return this.rawSet.sbCellStiffnessScale(this.handle, t)
    }
    cellTearResistance(t) {
      return this.rawSet.sbCellTearResistance(this.handle, t)
    }
    numDihedrals() {
      return this.rawSet.sbNumDihedrals(this.handle)
    }
    dihedrals() {
      return this.rawSet.sbDihedrals(this.handle)
    }
    dihedralRestAngle(t) {
      return this.rawSet.sbDihedralRestAngle(this.handle, t)
    }
    boundary() {
      return this.rawSet.sbBoundary(this.handle)
    }
    material() {
      return Ii.fromRaw(this.rawSet.sbMaterial(this.handle))
    }
    setMaterial(t) {
      let e = t.intoRaw();
      this.rawSet.sbSetMaterial(this.handle, e), e.free()
    }
    cellModel() {
      return this.rawSet.sbCellModel(this.handle)
    }
    solver() {
      return this.rawSet.sbSolver(this.handle)
    }
    setSolver(t) {
      this.rawSet.sbSetSolver(this.handle, t)
    }
    volumePreservationEnabled() {
      return this.rawSet.sbVolumePreservationEnabled(this.handle)
    }
    enableVolumePreservation(t) {
      this.rawSet.sbEnableVolumePreservation(this.handle, t)
    }
    restVolume() {
      return this.rawSet.sbRestVolume(this.handle)
    }
    volume() {
      return this.rawSet.sbVolume(this.handle)
    }
    volumeFactor() {
      return this.rawSet.sbVolumeFactor(this.handle)
    }
    setVolumeFactor(t) {
      this.rawSet.sbSetVolumeFactor(this.handle, t)
    }
    particleRadius() {
      return this.rawSet.sbParticleRadius(this.handle)
    }
    resetPlasticity() {
      this.rawSet.sbResetPlasticity(this.handle)
    }
    rootBody() {
      return this.bodies.get(this.rawSet.sbRootBody(this.handle))
    }
    origin() {
      let t = this.rawSet.sbOrigin(this.handle);
      return void 0 === t ? null : t
    }
    pieces() {
      return Array.from(this.rawSet.sbPieces(this.handle))
    }
    centerOfMass(t) {
      return this.rawSet.sbCenterOfMass(this.handle, xr), Mr.fromBuffer(xr, t)
    }
    mass() {
      return this.rawSet.sbMass(this.handle)
    }
    isSleeping() {
      return this.rawSet.sbIsSleeping(this.handle)
    }
    wakeUp() {
      this.rawSet.sbWakeUp(this.handle)
    }
    isEnabled() {
      return this.rawSet.sbIsEnabled(this.handle)
    }
    setEnabled(t) {
      this.rawSet.sbSetEnabled(this.handle, t)
    }
    setAdditionalPgsIterations(t) {
      this.rawSet.sbSetAdditionalPgsIterations(this.handle, t)
    }
    linearDamping() {
      return this.rawSet.sbLinearDamping(this.handle)
    }
    gravityScale() {
      return this.rawSet.sbGravityScale(this.handle)
    }
    addForce(t, e) {
      let r = Mr.intoRaw(t);
      this.rawSet.sbAddForce(this.handle, r, e), r.free()
    }
    addParticleForce(t, e, r) {
      let i = Mr.intoRaw(e);
      this.rawSet.sbAddParticleForce(this.handle, t, i, r), i.free()
    }
    resetForces(t) {
      this.rawSet.sbResetForces(this.handle, t)
    }
    applyImpulse(t, e) {
      let r = Mr.intoRaw(t);
      this.rawSet.sbApplyImpulse(this.handle, r, e), r.free()
    }
    applyParticleImpulse(t, e, r) {
      let i = Mr.intoRaw(e);
      this.rawSet.sbApplyParticleImpulse(this.handle, t, i, r), i.free()
    }
    applyImpulseAtPoint(t, e, r, i) {
      let s = Mr.intoRaw(t),
        n = Mr.intoRaw(e);
      this.rawSet.sbApplyImpulseAtPoint(this.handle, s, n, r, i), s.free(), n.free()
    }
    applyRadialImpulse(t, e, r, i) {
      let s = Mr.intoRaw(t);
      this.rawSet.sbApplyRadialImpulse(this.handle, s, e, r, i), s.free()
    }
    tearEdge(t) {
      this.rawSet.sbTearEdge(this.handle, t)
    }
    tearCell(t) {
      this.rawSet.sbTearCell(this.handle, t)
    }
    hasPendingTears() {
      return this.rawSet.sbHasPendingTears(this.handle)
    }
    numClusters() {
      return this.rawSet.sbNumClusters(this.handle)
    }
    isClusterLive(t) {
      return this.rawSet.sbIsClusterLive(this.handle, t)
    }
    clusterProxy(t) {
      let e = this.rawSet.sbClusterProxy(this.handle, t);
      return void 0 === e ? null : this.bodies.get(e)
    }
    clusterParticles(t) {
      return this.rawSet.sbClusterParticles(this.handle, t)
    }
    clusterShapeMatchingEnabled(t) {
      return this.rawSet.sbClusterShapeMatchingEnabled(this.handle, t)
    }
    enableClusterShapeMatching(t, e) {
      this.rawSet.sbEnableClusterShapeMatching(this.handle, t, e)
    }
    setClusterStiffnessScale(t, e) {
      this.rawSet.sbSetClusterStiffnessScale(this.handle, t, e)
    }
    setClusterEdgeSoftness(t, e) {
      this.rawSet.sbSetClusterEdgeSoftness(this.handle, t, e ? e.naturalFrequency : void 0, e ? e.dampingRatio : void 0)
    }
    setClusterTearResistance(t, e) {
      this.rawSet.sbSetClusterTearResistance(this.handle, t, e)
    }
    setClusterPinned(t, e) {
      this.rawSet.sbSetClusterPinned(this.handle, t, e)
    }
    setClusterKinematicTarget(t, e, r) {
      let i = Mr.intoRaw(e),
        s = Tr.intoRaw(r);
      this.rawSet.sbSetClusterKinematicTarget(this.handle, t, i, s), i.free(), s.free()
    }
    numMeshes() {
      return this.rawSet.sbNumMeshes(this.handle)
    }
    meshCluster(t) {
      let e = this.rawSet.sbMeshCluster(this.handle, t);
      return void 0 === e ? null : e
    }
    meshCollider(t) {
      let e = this.rawSet.sbMeshCollider(this.handle, t);
      return void 0 === e ? null : this.colliders.get(e)
    }
    isMeshSkinned(t) {
      return this.rawSet.sbMeshIsSkinned(this.handle, t)
    }
    meshCollisionEnabled(t) {
      return this.rawSet.sbMeshCollisionEnabled(this.handle, t)
    }
    isMeshOriented(t) {
      return this.rawSet.sbMeshIsOriented(this.handle, t)
    }
    meshVertices(t) {
      return this.rawSet.sbMeshVertices(this.handle, t)
    }
    meshIndices(t) {
      return this.rawSet.sbMeshIndices(this.handle, t)
    }
    meshOfCollider(t) {
      let e = this.rawSet.sbMeshOfCollider(this.handle, t.handle);
      return void 0 === e ? null : e
    }
  },
  Fi = class {
    constructor(t) {
      this.raw = t
    }
    free() {
      this.raw && this.raw.free(), this.raw = void 0
    }
    softBody() {
      return this.raw.softBody()
    }
    tornEdges() {
      return this.raw.tornEdges()
    }
    tornCells() {
      return this.raw.tornCells()
    }
    removedEdges() {
      return this.raw.removedEdges()
    }
    splitParticles() {
      return this.raw.splitParticles()
    }
    insertedParticles() {
      return this.raw.insertedParticles()
    }
    seeds() {
      return this.raw.seeds()
    }
    numPieces() {
      return this.raw.numPieces()
    }
    pieceSoftBody(t) {
      return this.raw.pieceSoftBody(t)
    }
    pieceParticles(t) {
      return this.raw.pieceParticles(t)
    }
    pieceClusters(t) {
      return this.raw.pieceClusters(t)
    }
    numClusterSplits() {
      return this.raw.numClusterSplits()
    }
    clusterSplitSource(t) {
      return this.raw.clusterSplitSource(t)
    }
    clusterSplitSoftBody(t) {
      return this.raw.clusterSplitSoftBody(t)
    }
    clusterSplitCluster(t) {
      return this.raw.clusterSplitCluster(t)
    }
    clusterSplitProxy(t) {
      return this.raw.clusterSplitProxy(t)
    }
    clusterSplitKeepsProxy(t) {
      return this.raw.clusterSplitKeepsProxy(t)
    }
    numMovedJoints() {
      return this.raw.numMovedJoints()
    }
    movedJoint(t) {
      return this.raw.movedJoint(t)
    }
    movedJointFrom(t) {
      return this.raw.movedJointFrom(t)
    }
    movedJointTo(t) {
      return this.raw.movedJointTo(t)
    }
    particleDestination(t) {
      let e = this.raw.particleDestinationBody(t),
        r = this.raw.particleDestinationIndex(t);
      return void 0 === e || void 0 === r ? null : {
        softBody: e,
        particle: r
      }
    }
  },
  Ti = class {
    constructor(t) {
      this.raw = t || new wt
    }
    free() {
      this.raw && this.raw.free(), this.raw = void 0
    }
    get dt() {
      return this.raw.dt
    }
    get contact_erp() {
      return this.raw.contact_erp
    }
    get lengthUnit() {
      return this.raw.lengthUnit
    }
    get normalizedAllowedLinearError() {
      return this.raw.normalizedAllowedLinearError
    }
    get normalizedPredictionDistance() {
      return this.raw.normalizedPredictionDistance
    }
    get numSolverIterations() {
      return this.raw.numSolverIterations
    }
    get numInternalPgsIterations() {
      return this.raw.numInternalPgsIterations
    }
    get maxCcdSubsteps() {
      return this.raw.maxCcdSubsteps
    }
    get softBodiesResweepStrain() {
      return this.raw.softBodiesResweepStrain
    }
    get softBodiesMaxExtraSubsteps() {
      return this.raw.softBodiesMaxExtraSubsteps
    }
    get softBodiesContactStiffening() {
      return this.raw.softBodiesContactStiffening
    }
    get softBodiesRecovery() {
      return xi.fromRaw(this.raw.softBodiesRecovery)
    }
    get softBodiesFemLinearTolerance() {
      return this.raw.softBodiesFemLinearTolerance
    }
    get softBodiesFemMaxLinearIterations() {
      return this.raw.softBodiesFemMaxLinearIterations
    }
    get softBodiesFemMaxDenseDofs() {
      return this.raw.softBodiesFemMaxDenseDofs
    }
    set dt(t) {
      this.raw.dt = t
    }
    set softBodiesResweepStrain(t) {
      this.raw.softBodiesResweepStrain = t
    }
    set softBodiesMaxExtraSubsteps(t) {
      this.raw.softBodiesMaxExtraSubsteps = t
    }
    set softBodiesContactStiffening(t) {
      this.raw.softBodiesContactStiffening = t
    }
    set softBodiesRecovery(t) {
      let e = t.intoRaw();
      this.raw.softBodiesRecovery = e, e.free()
    }
    set softBodiesFemLinearTolerance(t) {
      this.raw.softBodiesFemLinearTolerance = t
    }
    set softBodiesFemMaxLinearIterations(t) {
      this.raw.softBodiesFemMaxLinearIterations = t
    }
    set softBodiesFemMaxDenseDofs(t) {
      this.raw.softBodiesFemMaxDenseDofs = t
    }
    set contact_natural_frequency(t) {
      this.raw.contact_natural_frequency = t
    }
    set lengthUnit(t) {
      this.raw.lengthUnit = t
    }
    set normalizedAllowedLinearError(t) {
      this.raw.normalizedAllowedLinearError = t
    }
    set normalizedPredictionDistance(t) {
      this.raw.normalizedPredictionDistance = t
    }
    set numSolverIterations(t) {
      this.raw.numSolverIterations = t
    }
    set numInternalPgsIterations(t) {
      this.raw.numInternalPgsIterations = t
    }
    set maxCcdSubsteps(t) {
      this.raw.maxCcdSubsteps = t
    }
  };
(function(t) {
  t[t.Revolute = 0] = "Revolute", t[t.Fixed = 1] = "Fixed", t[t.Prismatic = 2] = "Prismatic", t[t.Rope = 3] = "Rope", t[t.Spring = 4] = "Spring", t[t.Spherical = 5] = "Spherical", t[t.Generic = 6] = "Generic"
})(Sr || (Sr = {})),
function(t) {
  t[t.AccelerationBased = 0] = "AccelerationBased", t[t.ForceBased = 1] = "ForceBased"
}(vr || (vr = {})),
function(t) {
  t[t.LinX = 0] = "LinX", t[t.LinY = 1] = "LinY", t[t.LinZ = 2] = "LinZ", t[t.AngX = 3] = "AngX", t[t.AngY = 4] = "AngY", t[t.AngZ = 5] = "AngZ"
}(Rr || (Rr = {})),
function(t) {
  t[t.LinX = 1] = "LinX", t[t.LinY = 2] = "LinY", t[t.LinZ = 4] = "LinZ", t[t.AngX = 8] = "AngX", t[t.AngY = 16] = "AngY", t[t.AngZ = 32] = "AngZ"
}(Cr || (Cr = {}));
var Di = class t {
    constructor(t, e, r) {
      this.rawSet = t, this.bodySet = e, this.handle = r
    }
    static newTyped(e, r, i) {
      switch (e.jointType(i)) {
        case gt.Revolute:
          return new Gi(e, r, i);
        case gt.Prismatic:
          return new ji(e, r, i);
        case gt.Fixed:
          return new Ni(e, r, i);
        case gt.Spring:
          return new zi(e, r, i);
        case gt.Rope:
          return new ki(e, r, i);
        case gt.Spherical:
          return new Hi(e, r, i);
        case gt.Generic:
          return new Li(e, r, i);
        default:
          return new t(e, r, i)
      }
    }
    finalizeDeserialization(t) {
      this.bodySet = t
    }
    isValid() {
      return this.rawSet.contains(this.handle)
    }
    body1() {
      return this.bodySet.get(this.rawSet.jointBodyHandle1(this.handle))
    }
    body2() {
      return this.bodySet.get(this.rawSet.jointBodyHandle2(this.handle))
    }
    type() {
      return this.rawSet.jointType(this.handle)
    }
    frameX1(t) {
      return this.rawSet.jointFrameX1(this.handle, xr), Tr.fromBuffer(xr, t)
    }
    frameX2(t) {
      return this.rawSet.jointFrameX2(this.handle, xr), Tr.fromBuffer(xr, t)
    }
    anchor1(t) {
      return this.rawSet.jointAnchor1(this.handle, xr), Mr.fromBuffer(xr, t)
    }
    anchor2(t) {
      return this.rawSet.jointAnchor2(this.handle, xr), Mr.fromBuffer(xr, t)
    }
    setAnchor1(t) {
      const e = Mr.intoRaw(t);
      this.rawSet.jointSetAnchor1(this.handle, e), e.free()
    }
    setAnchor2(t) {
      const e = Mr.intoRaw(t);
      this.rawSet.jointSetAnchor2(this.handle, e), e.free()
    }
    setFrameX1(t) {
      const e = Tr.intoRaw(t);
      this.rawSet.jointSetFrameX1(this.handle, e), e.free()
    }
    setFrameX2(t) {
      const e = Tr.intoRaw(t);
      this.rawSet.jointSetFrameX2(this.handle, e), e.free()
    }
    setLocalFrame1(t, e) {
      const r = Mr.intoRaw(t),
        i = Tr.intoRaw(e);
      this.rawSet.jointSetLocalFrame1(this.handle, r, i), r.free(), i.free()
    }
    setLocalFrame2(t, e) {
      const r = Mr.intoRaw(t),
        i = Tr.intoRaw(e);
      this.rawSet.jointSetLocalFrame2(this.handle, r, i), r.free(), i.free()
    }
    setContactsEnabled(t) {
      this.rawSet.jointSetContactsEnabled(this.handle, t)
    }
    contactsEnabled() {
      return this.rawSet.jointContactsEnabled(this.handle)
    }
  },
  Bi = class extends Di {
    limitsEnabled() {
      return this.rawSet.jointLimitsEnabled(this.handle, this.rawAxis())
    }
    limitsMin() {
      return this.rawSet.jointLimitsMin(this.handle, this.rawAxis())
    }
    limitsMax() {
      return this.rawSet.jointLimitsMax(this.handle, this.rawAxis())
    }
    setLimits(t, e) {
      this.rawSet.jointSetLimits(this.handle, this.rawAxis(), t, e)
    }
    configureMotorModel(t) {
      this.rawSet.jointConfigureMotorModel(this.handle, this.rawAxis(), t)
    }
    setMotorMaxForce(t) {
      this.rawSet.jointSetMotorMaxForce(this.handle, this.rawAxis(), t)
    }
    configureMotorVelocity(t, e) {
      this.rawSet.jointConfigureMotorVelocity(this.handle, this.rawAxis(), t, e)
    }
    configureMotorPosition(t, e, r) {
      this.rawSet.jointConfigureMotorPosition(this.handle, this.rawAxis(), t, e, r)
    }
    configureMotor(t, e, r, i) {
      this.rawSet.jointConfigureMotor(this.handle, this.rawAxis(), t, e, r, i)
    }
  },
  Ni = class extends Di {},
  ki = class extends Di {},
  zi = class extends Di {},
  ji = class extends Bi {
    rawAxis() {
      return ut.LinX
    }
  },
  Gi = class extends Bi {
    rawAxis() {
      return ut.AngX
    }
  },
  Li = class extends Di {},
  Hi = class extends Di {
    configureMotorModel(t, e) {
      this.rawSet.jointConfigureMotorModel(this.handle, t, e)
    }
    setMotorMaxForce(t, e) {
      this.rawSet.jointSetMotorMaxForce(this.handle, t, e)
    }
    configureMotorVelocity(t, e, r) {
      this.rawSet.jointConfigureMotorVelocity(this.handle, t, e, r)
    }
    configureMotorPosition(t, e, r, i) {
      this.rawSet.jointConfigureMotorPosition(this.handle, t, e, r, i)
    }
    configureMotor(t, e, r, i, s) {
      this.rawSet.jointConfigureMotor(this.handle, t, e, r, i, s)
    }
  },
  Vi = class {
    constructor(t) {
      this.raw = t || new dt, this.map = new kr, t && t.forEachJointHandle(e => {
        this.map.set(e, Di.newTyped(t, null, e))
      })
    }
    free() {
      this.raw && this.raw.free(), this.raw = void 0, this.map && this.map.clear(), this.map = void 0
    }
    finalizeDeserialization(t) {
      this.map.forEach(e => e.finalizeDeserialization(t))
    }
    createJoint(t, e, r, i, s) {
      const n = e.intoRaw(),
        o = this.raw.createJoint(n, r, i, s);
      n.free();
      let a = Di.newTyped(this.raw, t, o);
      return this.map.set(o, a), a
    }
    remove(t, e) {
      this.raw.remove(t, e), this.unmap(t)
    }
    forEachJointHandleAttachedToRigidBody(t, e) {
      this.raw.forEachJointAttachedToRigidBody(t, e)
    }
    unmap(t) {
      this.map.delete(t)
    }
    unmapRemovedJoints() {
      for (let t of this.map.getAll()) this.raw.contains(t.handle) || this.map.delete(t.handle)
    }
    len() {
      return this.map.len()
    }
    contains(t) {
      return null != this.get(t)
    }
    get(t) {
      return this.map.get(t)
    }
    forEach(t) {
      this.map.forEach(t)
    }
    getAll() {
      return this.map.getAll()
    }
  },
  Oi = class t {
    constructor(t, e) {
      this.rawSet = t, this.handle = e
    }
    static newTyped(e, r) {
      switch (e.jointType(r)) {
        case gt.Revolute:
          return new Ui(e, r);
        case gt.Prismatic:
          return new Ji(e, r);
        case gt.Fixed:
          return new Wi(e, r);
        case gt.Spherical:
          return new Yi(e, r);
        default:
          return new t(e, r)
      }
    }
    isValid() {
      return this.rawSet.contains(this.handle)
    }
    setContactsEnabled(t) {
      this.rawSet.jointSetContactsEnabled(this.handle, t)
    }
    contactsEnabled() {
      return this.rawSet.jointContactsEnabled(this.handle)
    }
  },
  Xi = class extends Oi {},
  Wi = class extends Oi {},
  Ji = class extends Xi {
    rawAxis() {
      return ut.LinX
    }
  },
  Ui = class extends Xi {
    rawAxis() {
      return ut.AngX
    }
  },
  Yi = class extends Oi {},
  qi = class {
    constructor(t) {
      this.raw = t || new ft, this.map = new kr, t && t.forEachJointHandle(t => {
        this.map.set(t, Oi.newTyped(this.raw, t))
      })
    }
    free() {
      this.raw && this.raw.free(), this.raw = void 0, this.map && this.map.clear(), this.map = void 0
    }
    createJoint(t, e, r, i) {
      const s = t.intoRaw(),
        n = this.raw.createJoint(s, e, r, i);
      s.free();
      let o = Oi.newTyped(this.raw, n);
      return this.map.set(n, o), o
    }
    remove(t, e) {
      this.raw.remove(t, e), this.map.delete(t)
    }
    unmap(t) {
      this.map.delete(t)
    }
    unmapRemovedJoints() {
      for (let t of this.map.getAll()) this.raw.contains(t.handle) || this.map.delete(t.handle)
    }
    len() {
      return this.map.len()
    }
    contains(t) {
      return null != this.get(t)
    }
    get(t) {
      return this.map.get(t)
    }
    forEach(t) {
      this.map.forEach(t)
    }
    forEachJointHandleAttachedToRigidBody(t, e) {
      this.raw.forEachJointAttachedToRigidBody(t, e)
    }
    getAll() {
      return this.map.getAll()
    }
  };
! function(t) {
  t[t.Average = 0] = "Average", t[t.Min = 1] = "Min", t[t.Multiply = 2] = "Multiply", t[t.Max = 3] = "Max"
}(Er || (Er = {}));
for (var Ki = class {
    constructor(t) {
      this.raw = t || new $
    }
    free() {
      this.raw && this.raw.free(), this.raw = void 0
    }
  }, Zi = class {
    constructor(t) {
      this.raw = t || new pt
    }
    free() {
      this.raw && this.raw.free(), this.raw = void 0
    }
    forEachActiveRigidBodyHandle(t) {
      this.raw.forEachActiveRigidBodyHandle(t)
    }
  }, Qi = class {
    constructor(t) {
      this.raw = t || new kt, this.map = new kr, t && t.forEachSoftBodyHandle(e => {
        this.map.set(e, new Mi(t, null, null, e))
      })
    }
    free() {
      this.raw && this.raw.free(), this.raw = void 0, this.map && this.map.clear(), this.map = void 0
    }
    finalizeDeserialization(t, e) {
      this.map.forEach(r => r.finalizeDeserialization(t, e))
    }
    createSoftBody(t, e, r) {
      let i = r.intoRaw(),
        s = this.raw.insert(i, t.raw, e.raw);
      i.free(), t.mapNewBodies(e), e.mapNewColliders(t);
      const n = new Mi(this.raw, t, e, s);
      return n.userData = r.userData, this.map.set(s, n), n
    }
    remove(t, e, r, i, s, n) {
      this.raw.remove(t, e.raw, r.raw, i.raw, s.raw, n.raw), this.map.delete(t), r.unmapRemovedBodies(), i.unmapRemovedColliders(), s.unmapRemovedJoints(), n.unmapRemovedJoints()
    }
    addCluster(t, e, r, i) {
      let s = this.raw.addCluster(t, Uint32Array.from(e), r.raw, i.raw);
      return r.mapNewBodies(i), void 0 === s ? null : s
    }
    removeCluster(t, e, r, i, s, n, o) {
      let a = this.raw.removeCluster(t, e, r.raw, i.raw, s.raw, n.raw, o.raw);
      return i.unmapRemovedBodies(), s.unmapRemovedColliders(), n.unmapRemovedJoints(), o.unmapRemovedJoints(), a
    }
    tear(t, e, r, i, s, n, o, a) {
      let _ = this.raw.tear(t, Uint32Array.from(e), Uint32Array.from(r), i.raw, s.raw, n.raw, o.raw, a.raw);
      return this.finishTopologyChange(_, s, n, o, a)
    }
    cut(t, e, r, i, s, n, o) {
      let a = [];
      for (let l of e) a.push(l.x, l.y), a.push(l.z);
      let _ = this.raw.cut(t, Float32Array.from(a), r.raw, i.raw, s.raw, n.raw, o.raw);
      return this.finishTopologyChange(_, i, s, n, o)
    }
    finishTopologyChange(t, e, r, i, s) {
      return t ? (this.mapNewSoftBodies(e, r), e.mapNewBodies(r), r.mapNewColliders(e), e.unmapRemovedBodies(), r.unmapRemovedColliders(), i.unmapRemovedJoints(), s.unmapRemovedJoints(), new Fi(t)) : null
    }
    mapNewSoftBodies(t, e) {
      this.raw.forEachSoftBodyHandle(r => {
        this.map.get(r) || this.map.set(r, new Mi(this.raw, t, e, r))
      })
    }
    wakeUp(t, e, r) {
      this.raw.wakeUp(t, e.raw, r)
    }
    len() {
      return this.map.len()
    }
    contains(t) {
      return null != this.get(t)
    }
    get(t) {
      return this.map.get(t)
    }
    forEach(t) {
      this.map.forEach(t)
    }
    getAll() {
      return this.map.getAll()
    }
  }, $i = [], ts = [], es = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/", rs = 0; rs < 64; ++rs) $i[rs] = es[rs], ts[es.charCodeAt(rs)] = rs;
ts["-".charCodeAt(0)] = 62, ts["_".charCodeAt(0)] = 63;
var is = Object.freeze({
    __proto__: null,
    version: function() {
      return function() {
        let t, e;
        try {
          const s = er.__wbindgen_add_to_stack_pointer(-16);
          er.version(s);
          var r = Ne().getInt32(s + 0, !0),
            i = Ne().getInt32(s + 4, !0);
          return t = r, e = i, Le(r, i)
        } finally {
          er.__wbindgen_add_to_stack_pointer(16), er.__wbindgen_export2(t, e, 1)
        }
      }()
    },
    reserveMemory: function(t) {
      er.reserve_memory(t)
    },
    scratchBuffer: xr,
    Vector3: Ir,
    VectorOps: Mr,
    Quaternion: Fr,
    RotationOps: Tr,
    SdpMatrix3: Dr,
    SdpMatrix3Ops: Br,
    get RigidBodyType() {
      return rr
    },
    RigidBody: Nr,
    RigidBodyDesc: class t {
      constructor(t) {
        this.enabled = !0, this.status = t, this.translation = Mr.zeros(), this.rotation = Tr.identity(), this.gravityScale = 1, this.linvel = Mr.zeros(), this.mass = 0, this.massOnly = !1, this.centerOfMass = Mr.zeros(), this.translationsEnabledX = !0, this.translationsEnabledY = !0, this.angvel = Mr.zeros(), this.principalAngularInertia = Mr.zeros(), this.angularInertiaLocalFrame = Tr.identity(), this.translationsEnabledZ = !0, this.rotationsEnabledX = !0, this.rotationsEnabledY = !0, this.rotationsEnabledZ = !0, this.linearDamping = 0, this.angularDamping = 0, this.canSleep = !0, this.sleeping = !1, this.ccdEnabled = !1, this.softCcdPrediction = 0, this.dominanceGroup = 0, this.additionalSolverIterations = 0, this.additionalPgsIterations = 0
      }
      static dynamic() {
        return new t(rr.Dynamic)
      }
      static kinematicPositionBased() {
        return new t(rr.KinematicPositionBased)
      }
      static kinematicVelocityBased() {
        return new t(rr.KinematicVelocityBased)
      }
      static fixed() {
        return new t(rr.Fixed)
      }
      static newDynamic() {
        return new t(rr.Dynamic)
      }
      static newKinematicPositionBased() {
        return new t(rr.KinematicPositionBased)
      }
      static newKinematicVelocityBased() {
        return new t(rr.KinematicVelocityBased)
      }
      static newStatic() {
        return new t(rr.Fixed)
      }
      setDominanceGroup(t) {
        return this.dominanceGroup = t, this
      }
      setAdditionalSolverIterations(t) {
        return this.additionalSolverIterations = t, this
      }
      setAdditionalPgsIterations(t) {
        return this.additionalPgsIterations = t, this
      }
      setEnabled(t) {
        return this.enabled = t, this
      }
      setTranslation(t, e, r) {
        if ("number" != typeof t || "number" != typeof e || "number" != typeof r) throw TypeError("The translation components must be numbers.");
        return this.translation = {
          x: t,
          y: e,
          z: r
        }, this
      }
      setRotation(t) {
        return Tr.copy(this.rotation, t), this
      }
      setGravityScale(t) {
        return this.gravityScale = t, this
      }
      setAdditionalMass(t) {
        return this.mass = t, this.massOnly = !0, this
      }
      setLinvel(t, e, r) {
        if ("number" != typeof t || "number" != typeof e || "number" != typeof r) throw TypeError("The linvel components must be numbers.");
        return this.linvel = {
          x: t,
          y: e,
          z: r
        }, this
      }
      setAngvel(t) {
        return Mr.copy(this.angvel, t), this
      }
      setAdditionalMassProperties(t, e, r, i) {
        return this.mass = t, Mr.copy(this.centerOfMass, e), Mr.copy(this.principalAngularInertia, r), Tr.copy(this.angularInertiaLocalFrame, i), this.massOnly = !1, this
      }
      enabledTranslations(t, e, r) {
        return this.translationsEnabledX = t, this.translationsEnabledY = e, this.translationsEnabledZ = r, this
      }
      restrictTranslations(t, e, r) {
        return this.enabledTranslations(t, e, r)
      }
      lockTranslations() {
        return this.enabledTranslations(!1, !1, !1)
      }
      enabledRotations(t, e, r) {
        return this.rotationsEnabledX = t, this.rotationsEnabledY = e, this.rotationsEnabledZ = r, this
      }
      restrictRotations(t, e, r) {
        return this.enabledRotations(t, e, r)
      }
      lockRotations() {
        return this.restrictRotations(!1, !1, !1)
      }
      setLinearDamping(t) {
        return this.linearDamping = t, this
      }
      setAngularDamping(t) {
        return this.angularDamping = t, this
      }
      setCanSleep(t) {
        return this.canSleep = t, this
      }
      setSleeping(t) {
        return this.sleeping = t, this
      }
      setCcdEnabled(t) {
        return this.ccdEnabled = t, this
      }
      setSoftCcdPrediction(t) {
        return this.softCcdPrediction = t, this
      }
      setUserData(t) {
        return this.userData = t, this
      }
    },
    RigidBodySet: zr,
    IntegrationParameters: Ti,
    get JointType() {
      return Sr
    },
    get MotorModel() {
      return vr
    },
    get JointAxis() {
      return Rr
    },
    get JointAxesMask() {
      return Cr
    },
    ImpulseJoint: Di,
    UnitImpulseJoint: Bi,
    FixedImpulseJoint: Ni,
    RopeImpulseJoint: ki,
    SpringImpulseJoint: zi,
    PrismaticImpulseJoint: ji,
    RevoluteImpulseJoint: Gi,
    GenericImpulseJoint: Li,
    SphericalImpulseJoint: Hi,
    JointData: class t {
      constructor() {}
      static fixed(e, r, i, s) {
        let n = new t;
        return n.anchor1 = e, n.anchor2 = i, n.frame1 = r, n.frame2 = s, n.jointType = Sr.Fixed, n
      }
      static spring(e, r, i, s, n) {
        let o = new t;
        return o.anchor1 = s, o.anchor2 = n, o.length = e, o.stiffness = r, o.damping = i, o.jointType = Sr.Spring, o
      }
      static rope(e, r, i) {
        let s = new t;
        return s.anchor1 = r, s.anchor2 = i, s.length = e, s.jointType = Sr.Rope, s
      }
      static generic(e, r, i, s) {
        let n = new t;
        return n.anchor1 = e, n.anchor2 = r, n.axis = i, n.axesMask = s, n.jointType = Sr.Generic, n
      }
      static spherical(e, r) {
        let i = new t;
        return i.anchor1 = e, i.anchor2 = r, i.jointType = Sr.Spherical, i
      }
      static prismatic(e, r, i) {
        let s = new t;
        return s.anchor1 = e, s.anchor2 = r, s.axis = i, s.jointType = Sr.Prismatic, s
      }
      static revolute(e, r, i) {
        let s = new t;
        return s.anchor1 = e, s.anchor2 = r, s.axis = i, s.jointType = Sr.Revolute, s
      }
      static revoluteWithAxes(e, r, i, s) {
        let n = new t;
        return n.anchor1 = e, n.anchor2 = r, n.axis = i, n.axis1 = i, n.axis2 = s, n.jointType = Sr.Revolute, n
      }
      intoRaw() {
        let t, e, r = Mr.intoRaw(this.anchor1),
          i = Mr.intoRaw(this.anchor2),
          s = !1,
          n = 0,
          o = 0;
        switch (this.jointType) {
          case Sr.Fixed:
            let a = Tr.intoRaw(this.frame1),
              _ = Tr.intoRaw(this.frame2);
            e = ht.fixed(r, a, i, _), a.free(), _.free();
            break;
          case Sr.Spring:
            e = ht.spring(this.length, this.stiffness, this.damping, r, i);
            break;
          case Sr.Rope:
            e = ht.rope(this.length, r, i);
            break;
          case Sr.Prismatic:
            t = Mr.intoRaw(this.axis), this.limitsEnabled && (s = !0, n = this.limits[0], o = this.limits[1]), e = ht.prismatic(r, i, t, s, n, o), t.free();
            break;
          case Sr.Generic:
            t = Mr.intoRaw(this.axis), e = ht.generic(r, i, t, this.axesMask);
            break;
          case Sr.Spherical:
            e = ht.spherical(r, i);
            break;
          case Sr.Revolute:
            if (this.axis1 && this.axis2) {
              let t = Mr.intoRaw(this.axis1),
                s = Mr.intoRaw(this.axis2);
              e = ht.revoluteWithAxes(r, i, t, s), t.free(), s.free()
            } else t = Mr.intoRaw(this.axis), e = ht.revolute(r, i, t), t.free()
        }
        return r.free(), i.free(), e
      }
    },
    ImpulseJointSet: Vi,
    MultibodyJoint: Oi,
    UnitMultibodyJoint: Xi,
    FixedMultibodyJoint: Wi,
    PrismaticMultibodyJoint: Ji,
    RevoluteMultibodyJoint: Ui,
    SphericalMultibodyJoint: Yi,
    MultibodyJointSet: qi,
    get CoefficientCombineRule() {
      return Er
    },
    CCDSolver: Ki,
    IslandManager: Zi,
    get SoftBodyCellModel() {
      return gr
    },
    get SoftEdgePlasticFlow() {
      return br
    },
    get SoftBodySolver() {
      return fr
    },
    get SoftPatchConstraints() {
      return mr
    },
    SoftRecoverySettings: xi,
    get SoftMeshBindingMode() {
      return yr
    },
    SoftMeshBinding: class t {
      constructor(t) {
        this.mode = t, this.particles = new Uint32Array(0), this.eps = 0, this.selfContacts = !1
      }
      static direct(e) {
        let r = new t(yr.Direct);
        return r.particles = Uint32Array.from(e), r
      }
      static directByPosition(e) {
        let r = new t(yr.DirectByPosition);
        return r.eps = e, r
      }
      static skinned() {
        return new t(yr.Skinned)
      }
      setSelfContacts(t) {
        return this.selfContacts = t, this
      }
      rawMode() {
        return this.mode
      }
    },
    SoftBodyMaterial: Ii,
    SoftBody: Mi,
    SoftBodyDesc: class t {
      constructor(t) {
        let e = t ? Float32Array.from(t) : new Float32Array(0);
        this.generator = () => new Bt(e), this.setters = [], this.material = null, this.softness = null, this.particleMass = 1, this.mass = null, this.masses = null, this.pinnedParticles = new Uint32Array(0), this.cellModel = gr.Volume, this.solver = fr.Constraints, this.volumePreservation = null, this.volumeFactor = 1, this.shapeMatching = null, this.selfContacts = !1, this.oriented = null, this.particleRadius = null, this.surfaceCollider = Pi.ball(.05), this.skinCollision = !1, this.translation = null, this.linearDamping = 0, this.gravityScale = 1, this.additionalSolverIterations = 0, this.additionalPgsIterations = 3, this.canSleep = !0, this.dominanceGroup = 0
      }
      static withGenerator(e) {
        let r = e();
        if (!r) return null;
        r.free();
        let i = new t;
        return i.generator = e, i
      }
      static rope(e, r, i) {
        return t.withGenerator(() => {
          let t = Mr.intoRaw(e),
            s = Mr.intoRaw(r),
            n = Bt.rope(t, s, i);
          return t.free(), s.free(), n
        })
      }
      static volumetric(e, r, i, s = !1) {
        return t.withGenerator(() => Bt.volumetric(e, r, i, s))
      }
      static trimesh(e, r) {
        return t.withGenerator(() => Bt.trimesh(e, r))
      }
      static cloth(e, r, i, s, n) {
        return t.withGenerator(() => {
          let t = Mr.intoRaw(e),
            o = Mr.intoRaw(r),
            a = Mr.intoRaw(i),
            _ = Bt.cloth(t, o, a, s, n);
          return t.free(), o.free(), a.free(), _
        })
      }
      static clothTube(e, r, i, s, n, o) {
        return t.withGenerator(() => {
          let t = Mr.intoRaw(e),
            a = Mr.intoRaw(r),
            _ = Bt.clothTube(t, a, i, s, n, o);
          return t.free(), a.free(), _
        })
      }
      static clothAnisotropic(e, r, i, s, n, o, a, _) {
        return t.withGenerator(() => {
          let t = Mr.intoRaw(e),
            l = Mr.intoRaw(r),
            c = Mr.intoRaw(i),
            h = Bt.clothAnisotropic(t, l, c, s, n, o.naturalFrequency, o.dampingRatio, a.naturalFrequency, a.dampingRatio, _.naturalFrequency, _.dampingRatio);
          return t.free(), l.free(), c.free(), h
        })
      }
      static cuboid(e, r, i, s, n) {
        return t.withGenerator(() => {
          let t = Mr.intoRaw(e),
            o = Mr.intoRaw(r),
            a = Bt.cuboid(t, o, i, s, n);
          return t.free(), o.free(), a
        })
      }
      static sphere(e, r, i) {
        return t.withGenerator(() => {
          let t = Mr.intoRaw(e),
            s = Bt.sphere(t, r, i);
          return t.free(), s
        })
      }
      setMaterial(t) {
        return this.material = t, this
      }
      setSoftness(t, e) {
        return this.softness = {
          naturalFrequency: t,
          dampingRatio: e
        }, this
      }
      setParticleMass(t) {
        return this.particleMass = t, this.masses = null, this
      }
      setMass(t) {
        return this.mass = t, this
      }
      setMasses(t) {
        return this.masses = Float32Array.from(t), this
      }
      setPinnedParticles(t) {
        return this.pinnedParticles = Uint32Array.from(t), this
      }
      setEdges(t) {
        let e = Uint32Array.from(t);
        return this.setters.push(t => t.setEdges(e)), this
      }
      addEdges(t) {
        let e = Uint32Array.from(t);
        return this.setters.push(t => t.addEdges(e)), this
      }
      setBendEdges(t) {
        let e = Uint32Array.from(t);
        return this.setters.push(t => t.setBendEdges(e)), this
      }
      setTensionOnly() {
        return this.setters.push(t => t.setTensionOnly()), this
      }
      setDihedrals(t) {
        let e = Uint32Array.from(t);
        return this.setters.push(t => t.setDihedrals(e)), this
      }
      setWire(t) {
        let e = Uint32Array.from(t);
        return this.setters.push(t => t.setWire(e)), this
      }
      setCells(t) {
        let e = Uint32Array.from(t);
        return this.setters.push(t => t.setCells(e)), this
      }
      setSurface(t) {
        let e = Uint32Array.from(t);
        return this.setters.push(t => t.setSurface(e)), this
      }
      setSkin(t, e) {
        let r = Float32Array.from(t),
          i = Uint32Array.from(e);
        return this.setters.push(t => t.setSkin(r, i)), this
      }
      setSkinCollision(t) {
        return this.skinCollision = t, this
      }
      setEdgeSoftness(t, e) {
        let r = Uint32Array.from(t),
          i = Float32Array.from(e.map(t => t.naturalFrequency)),
          s = Float32Array.from(e.map(t => t.dampingRatio));
        return this.setters.push(t => t.setEdgeSoftness(r, i, s)), this
      }
      setEdgeTearResistance(t, e) {
        let r = Uint32Array.from(t),
          i = Float32Array.from(e);
        return this.setters.push(t => t.setEdgeTearResistance(r, i)), this
      }
      setCellModel(t) {
        return this.cellModel = t, this
      }
      setSolver(t) {
        return this.solver = t, this
      }
      setVolumePreservation(t) {
        return this.volumePreservation = t, this
      }
      setVolumeFactor(t) {
        return this.volumeFactor = t, this.volumePreservation = !0, this
      }
      setShapeMatching(t) {
        return this.shapeMatching = t, this
      }
      setSelfContacts(t) {
        return this.selfContacts = t, this
      }
      setOriented(t) {
        return this.oriented = t, this
      }
      setParticleRadius(t) {
        return this.particleRadius = t, this
      }
      setSurfaceCollider(t) {
        return this.surfaceCollider = t, this
      }
      setNoSurfaceCollider() {
        return this.surfaceCollider = null, this
      }
      setTranslation(t) {
        return this.translation = t, this
      }
      setLinearDamping(t) {
        return this.linearDamping = t, this
      }
      setGravityScale(t) {
        return this.gravityScale = t, this
      }
      setAdditionalSolverIterations(t) {
        return this.additionalSolverIterations = t, this
      }
      setAdditionalPgsIterations(t) {
        return this.additionalPgsIterations = t, this
      }
      setCanSleep(t) {
        return this.canSleep = t, this
      }
      setDominanceGroup(t) {
        return this.dominanceGroup = t, this
      }
      setUserData(t) {
        return this.userData = t, this
      }
      append(t) {
        return this.setters.push(e => {
          let r = t.intoRaw();
          e.append(r), r.free()
        }), this
      }
      intoRaw() {
        let t = this.generator();
        for (let e of this.setters) e(t);
        if (this.material) {
          let e = this.material.intoRaw();
          t.setMaterial(e), e.free()
        }
        if (this.softness && t.setSoftness(this.softness.naturalFrequency, this.softness.dampingRatio), this.masses ? t.setMasses(this.masses) : t.setParticleMass(this.particleMass), null !== this.mass && t.setMass(this.mass), t.setPinnedParticles(this.pinnedParticles), t.setCellModel(this.cellModel), t.setSolver(this.solver), null !== this.volumePreservation && t.setVolumePreservation(this.volumePreservation), t.setVolumeFactor(this.volumeFactor), null !== this.shapeMatching && t.setShapeMatching(this.shapeMatching), t.setSelfContacts(this.selfContacts), null !== this.oriented && t.setOriented(this.oriented), null !== this.particleRadius && t.setParticleRadius(this.particleRadius), t.setSkinCollision(this.skinCollision), this.surfaceCollider) {
          let e = this.surfaceCollider;
          t.setSurfaceCollider(e.friction, e.restitution, e.frictionCombineRule, e.restitutionCombineRule, e.isSensor, e.collisionGroups, e.solverGroups, e.activeCollisionTypes, e.activeHooks, e.activeEvents, e.contactForceEventThreshold, e.contactSkin)
        } else t.setNoSurfaceCollider();
        if (this.translation) {
          let e = Mr.intoRaw(this.translation);
          t.translated(e), e.free()
        }
        return t.setLinearDamping(this.linearDamping), t.setGravityScale(this.gravityScale), t.setAdditionalSolverIterations(this.additionalSolverIterations), t.setAdditionalPgsIterations(this.additionalPgsIterations), t.setCanSleep(this.canSleep), t.setDominanceGroup(this.dominanceGroup), t
      }
      numParticles() {
        let t = this.intoRaw(),
          e = t.numParticles();
        return t.free(), e
      }
      particlePositions() {
        let t = this.intoRaw(),
          e = t.particlePositions();
        return t.free(), e
      }
    },
    SoftBodyTearEvent: Fi,
    SoftBodySet: Qi,
    BroadPhase: Wr,
    NarrowPhase: Jr,
    TempContactManifold: Ur,
    Shape: qr,
    get ShapeType() {
      return sr
    },
    get HeightFieldFlags() {
      return nr
    },
    get PolylineFlags() {
      return or
    },
    get CompoundFlags() {
      return ar
    },
    get TriMeshFlags() {
      return _r
    },
    Ball: Kr,
    HalfSpace: Zr,
    Cuboid: Qr,
    RoundCuboid: $r,
    Capsule: ti,
    Segment: ei,
    Triangle: ri,
    RoundTriangle: ii,
    Polyline: si,
    Voxels: ni,
    Compound: oi,
    TriMesh: ai,
    ConvexPolyhedron: _i,
    RoundConvexPolyhedron: li,
    Heightfield: ci,
    Cylinder: hi,
    RoundCylinder: di,
    Cone: wi,
    RoundCone: pi,
    get ActiveCollisionTypes() {
      return pr
    },
    Collider: Ei,
    get MassPropsMode() {
      return ur
    },
    ColliderDesc: Pi,
    ColliderSet: Ai,
    get FeatureType() {
      return ir
    },
    Ray: class {
      constructor(t, e) {
        this.origin = t, this.dir = e
      }
      pointAt(t) {
        return {
          x: this.origin.x + this.dir.x * t,
          y: this.origin.y + this.dir.y * t,
          z: this.origin.z + this.dir.z * t
        }
      }
    },
    RayIntersection: jr,
    RayColliderIntersection: Gr,
    RayColliderHit: Lr,
    PointProjection: Hr,
    PointColliderProjection: Vr,
    ShapeCastHit: Or,
    ColliderShapeCastHit: Xr,
    ShapeContact: Yr,
    World: Ri,
    PhysicsPipeline: ui,
    SerializationPipeline: gi,
    get ActiveEvents() {
      return cr
    },
    TempContactForceEvent: Ci,
    EventQueue: class {
      constructor(t, e) {
        this.raw = e || new ct(t)
      }
      free() {
        this.raw && this.raw.free(), this.raw = void 0
      }
      drainCollisionEvents(t) {
        this.raw.drainCollisionEvents(t)
      }
      drainContactForceEvents(t) {
        let e = new Ci;
        this.raw.drainContactForceEvents(r => {
          e.raw = r, t(e), e.free()
        })
      }
      drainSoftBodyTearEvents(t) {
        let e = new Fi;
        this.raw.drainSoftBodyTearEvents(r => {
          e.raw = r, t(e), e.free()
        })
      }
      clear() {
        this.raw.clear()
      }
    },
    get ActiveHooks() {
      return hr
    },
    get SolverFlags() {
      return dr
    },
    DebugRenderBuffers: bi,
    DebugRenderPipeline: fi,
    get QueryFilterFlags() {
      return wr
    },
    init: function() {
      return function(t, e, r, i) {
        return new(r || (r = Promise))(function(e, s) {
          function n(t) {
            try {
              a(i.next(t))
            } catch (t) {
              s(t)
            }
          }

          function o(t) {
            try {
              a(i.throw(t))
            } catch (t) {
              s(t)
            }
          }

          function a(t) {
            var i;
            t.done ? e(t.value) : (i = t.value, i instanceof r ? i : new r(function(t) {
              t(i)
            })).then(n, o)
          }
          a((i = i.apply(t, [])).next())
        })
      }(this, 0, void 0, function*() {
        yield async function(t) {
          if (void 0 !== er) return er;
          void 0 !== t && (Object.getPrototypeOf(t) === Object.prototype ? ({
            module_or_path: t
          } = t) : console.warn("using deprecated parameters for the initialization function; pass a single object instead")), void 0 === t && (t = new URL("rapier_wasm3d_bg.wasm", "<deleted>"));
          const e = {
            __proto__: null,
            "./rapier_wasm3d_bg.js": {
              __proto__: null,
              __wbg___wbindgen_boolean_get_5b446f51afd21013: function(t) {
                const e = We(t),
                  r = "boolean" == typeof e ? e : void 0;
                return qe(r) ? 16777215 : r ? 1 : 0
              },
              __wbg___wbindgen_is_function_1f9d30630b8b1d3d: function(t) {
                return "function" == typeof We(t)
              },
              __wbg___wbindgen_is_undefined_8865fb403f8fe9d8: function(t) {
                return void 0 === We(t)
              },
              __wbg___wbindgen_number_get_2e0e7dee9f701a71: function(t, e) {
                const r = We(e),
                  i = "number" == typeof r ? r : void 0;
                Ne().setFloat64(t + 8, qe(i) ? 0 : i, !0), Ne().setInt32(t + 0, !qe(i), !0)
              },
              __wbg___wbindgen_throw_41e9ee4f547fc59a: function(t, e) {
                throw new Error(Le(t, e))
              },
              __wbg_bind_e7f12e49a3040c89: function(t, e, r, i) {
                return Ae(We(t).bind(We(e), We(r), We(i)))
              },
              __wbg_call_1875a20c43a36133: function() {
                return Je(function(t, e, r, i) {
                  return Ae(We(t).call(We(e), We(r), We(i)))
                }, arguments)
              },
              __wbg_call_187d372bd5fdd4aa: function() {
                return Je(function(t, e, r) {
                  return Ae(We(t).call(We(e), We(r)))
                }, arguments)
              },
              __wbg_call_939a2607c4484b0b: function() {
                return Je(function(t, e, r, i, s) {
                  return Ae(We(t).call(We(e), We(r), We(i), We(s)))
                }, arguments)
              },
              __wbg_length_58572db4c38f3c3e: function(t) {
                return We(t).length
              },
              __wbg_length_7f3c00c40364105e: function(t) {
                return We(t).length
              },
              __wbg_new_from_slice_9a868026ffa4208a: function(t, e) {
                return Ae(new Uint8Array(De(t, e)))
              },
              __wbg_new_with_length_cc0362bfe8499e5a: function(t) {
                return Ae(new Float32Array(t >>> 0))
              },
              __wbg_now_e7c6795a7f81e10f: function(t) {
                return We(t).now()
              },
              __wbg_performance_3fcf6e32a7e1ed0a: function(t) {
                return Ae(We(t).performance)
              },
              __wbg_prototypesetcall_bc27214492979395: function(t, e, r) {
                Uint8Array.prototype.set.call(De(t, e), We(r))
              },
              __wbg_rawcontactforceevent_new: function(t) {
                return Ae(it.__wrap(t))
              },
              __wbg_rawraycolliderintersection_new: function(t) {
                return Ae(Et.__wrap(t))
              },
              __wbg_rawshape_unwrap: function(t) {
                return Mt.__unwrap(We(t))
              },
              __wbg_rawsoftbodytearevent_new: function(t) {
                return Ae(zt.__wrap(t))
              },
              __wbg_set_070bd465f1c195a4: function(t, e, r) {
                We(t).set(Me(e, r))
              },
              __wbg_set_index_3a9fd81ba7ece0c0: function(t, e, r) {
                We(t)[e >>> 0] = r
              },
              __wbg_static_accessor_GLOBAL_266715b9d96ba635: function() {
                const t = "undefined" == typeof global ? null : global;
                return qe(t) ? 0 : Ae(t)
              },
              __wbg_static_accessor_GLOBAL_THIS_10fb7dc1ae063179: function() {
                const t = "undefined" == typeof globalThis ? null : globalThis;
                return qe(t) ? 0 : Ae(t)
              },
              __wbg_static_accessor_SELF_0b583911f537483a: function() {
                const t = "undefined" == typeof self ? null : self;
                return qe(t) ? 0 : Ae(t)
              },
              __wbg_static_accessor_WINDOW_d7f903d1508cbdc4: function() {
                const t = "undefined" == typeof window ? null : window;
                return qe(t) ? 0 : Ae(t)
              },
              __wbindgen_generic_0000000000000001: function(t) {
                return Ae(t)
              },
              __wbindgen_object_clone_ref: function(t) {
                return Ae(We(t))
              },
              __wbindgen_object_drop_ref: function(t) {
                $e(t)
              }
            }
          };
          ("string" == typeof t || "function" == typeof Request && t instanceof Request || "function" == typeof URL && t instanceof URL) && (t = fetch(t));
          const {
            instance: r
          } = await async function(t, e) {
            if ("function" == typeof Response && t instanceof Response) {
              if (!t.ok) throw new Error(`failed to fetch Wasm: ${t.status} ${t.statusText} fetching '${t.url}'`);
              if ("function" == typeof WebAssembly.instantiateStreaming) try {
                return await WebAssembly.instantiateStreaming(t, e)
              } catch (e) {
                if (! function(t) {
                    switch (t) {
                      case "basic":
                      case "cors":
                      case "default":
                        return !0
                    }
                    return !1
                  }(t.type) || "application/wasm" === t.headers.get("Content-Type")) throw e;
                console.warn("`WebAssembly.instantiateStreaming` failed because your server does not serve Wasm with `application/wasm` MIME type. Falling back to `WebAssembly.instantiate` which is slower. Original error:\n", e)
              }
              const r = await t.arrayBuffer();
              return await WebAssembly.instantiate(r, e)
            } {
              const r = await WebAssembly.instantiate(t, e);
              return r instanceof WebAssembly.Instance ? {
                instance: r,
                module: t
              } : r
            }
          }(await t, e);
          return function(t) {
            return Be = null, ke = null, je = null, Ge = null, He = null, Oe = null, er = t.exports
          }(r)
        }({
          module_or_path: fetch(new URL("rapier-C6GCbKVJ.wasm", import.meta.url).href).then(t => t.arrayBuffer())
        })
      })
    },
    CharacterCollision: mi,
    KinematicCharacterController: yi,
    get PidAxesMask() {
      return lr
    },
    PidController: Si,
    DynamicRayCastVehicleController: vi
  }),
  ss = null,
  ns = null,
  os = {
    WORLD: 1,
    PLAYER: 2,
    ENEMY_A: 4,
    ENEMY_B: 8,
    PROP: 16,
    DEBRIS: 32,
    TRAP: 64,
    RAIL: 128,
    FENCE: 256
  };

function as(t, e) {
  return t << 16 | e
}
var _s = {
  world: as(os.WORLD, 65535),
  player: as(os.PLAYER, os.WORLD | os.ENEMY_A | os.ENEMY_B | os.PROP | os.DEBRIS | os.RAIL | os.FENCE),
  rail: as(os.RAIL, os.PLAYER),
  fence: as(os.FENCE, os.PLAYER | os.ENEMY_A | os.ENEMY_B),
  enemyA: as(os.ENEMY_A, os.WORLD | os.PLAYER | os.ENEMY_B | os.PROP | os.DEBRIS | os.FENCE),
  enemyB: as(os.ENEMY_B, os.WORLD | os.PLAYER | os.ENEMY_A | os.PROP | os.DEBRIS | os.FENCE),
  prop: as(os.PROP, 65535),
  debris: as(os.DEBRIS, os.WORLD | os.PROP | os.DEBRIS | os.PLAYER | os.ENEMY_A | os.ENEMY_B),
  groundRay: as(65535, os.WORLD | os.PROP),
  splatRay: as(65535, os.WORLD | os.PROP)
};
async function ls() {
  return ss || (await is.init(), function(t) {
    "undefined" != typeof window && (window.__physGuard = cs);
    const e = t.RigidBody && t.RigidBody.prototype;
    if (!e || e.__guarded) return;
    e.__guarded = !0;
    const r = (t, e) => {
        cs[t]++, cs.first || (cs.first = t + ":" + e, console.warn("physguard " + t + " " + e, (new Error).stack.split("\n").slice(2, 6).join(" | ")))
      },
      i = t => null == t || "object" != typeof t || Number.isFinite(t.x) && Number.isFinite(t.y) && Number.isFinite(t.z) && (void 0 === t.w || Number.isFinite(t.w)),
      s = ["applyImpulse", "applyTorqueImpulse", "applyImpulseAtPoint", "addForce", "addTorque", "addForceAtPoint", "setLinvel", "setAngvel", "setTranslation", "setRotation", "setNextKinematicTranslation", "setNextKinematicRotation", "resetForces", "resetTorques", "setLinearDamping", "setAngularDamping", "setGravityScale", "wakeUp", "sleep", "setEnabled", "lockRotations", "lockTranslations", "setEnabledRotations", "setBodyType", "setAdditionalMass", "enableCcd", "setDominanceGroup", "setSoftCcdPrediction"],
      n = t => "number" == typeof t ? Number.isFinite(t) : i(t);
    for (const w of s) {
      const t = e[w];
      "function" == typeof t && (e[w] = function(e, i, s) {
        if (this.__dead) return void r("deadUse", w);
        const o = arguments.length;
        if (o > 3) {
          for (let t = 0; t < o; t++)
            if (!n(arguments[t])) return void r("nonFinite", w);
          return t.apply(this, arguments)
        }
        if (!(o > 0 && !n(e) || o > 1 && !n(i) || o > 2 && !n(s))) return 0 === o ? t.call(this) : 1 === o ? t.call(this, e) : 2 === o ? t.call(this, e, i) : t.call(this, e, i, s);
        r("nonFinite", w)
      })
    }
    const o = {
        x: 0,
        y: 0,
        z: 0
      },
      a = {
        x: 0,
        y: 0,
        z: 0,
        w: 1
      },
      _ = {
        translation: t => t.__lastT || o,
        rotation: t => t.__lastR || a,
        linvel: () => o,
        angvel: () => o,
        mass: () => 1,
        isSleeping: () => !0,
        isEnabled: () => !1,
        linearDamping: () => 0,
        angularDamping: () => 0,
        gravityScale: () => 1,
        isDynamic: () => !1,
        isFixed: () => !0,
        isKinematic: () => !1,
        bodyType: () => 1,
        numColliders: () => 0,
        isMoving: () => !1
      };
    for (const w in _) {
      const t = e[w],
        i = _[w];
      "function" == typeof t && (e[w] = function() {
        return this.__dead ? (r("deadUse", w), i(this)) : arguments.length ? t.apply(this, arguments) : t.call(this)
      })
    }
    const l = t.World.prototype,
      c = l.removeRigidBody,
      h = l.mapNewSoftBodies;
    if ("function" == typeof h && !l.__mapThrottle) {
      l.__mapThrottle = !0;
      let t = 0;
      l.mapNewSoftBodies = function() {
        ++t >= 120 && (t = 0, h.call(this))
      }
    }
    l.removeRigidBody = function(t) {
      if (t && !t.__dead) {
        try {
          t.__lastT = {
            ...t.translation()
          }, t.__lastR = {
            ...t.rotation()
          }
        } catch (Tt) {}
        return t.__dead = !0, c.call(this, t)
      }
    };
    const d = l.createRigidBody;
    l.createRigidBody = function(t) {
      return !t || i(t.translation) && i(t.rotation) && i(t.linvel) || (r("nonFinite", "createRigidBody"), i(t.translation) || (t.translation = {
        x: 0,
        y: 5,
        z: 0
      }), i(t.linvel) || (t.linvel = {
        x: 0,
        y: 0,
        z: 0
      }), i(t.rotation) || (t.rotation = {
        ...a
      })), d.call(this, t)
    }
  }(ss = is)), ss
}
var cs = {
    deadUse: 0,
    nonFinite: 0,
    first: null
  },
  hs = {
    iters: 12
  };

function ds(t) {
  hs.iters = t, ns && (ns.integrationParameters.numSolverIterations = t)
}

function ws() {
  return ns && ns.free(), (ns = new ss.World({
    x: 0,
    y: -22,
    z: 0
  })).timestep = 1 / 60, ns.integrationParameters.numSolverIterations = hs.iters, ns.integrationParameters.numInternalPgsIterations = 2, ns
}
"undefined" != typeof window && (window.__rw = () => ns);
export {
  X as _, as as a, ns as c, K as d, Z as f, N as g, k as h, ws as i, J as l, B as m, os as n, ls as o, g as p, ss as r, ds as s, _s as t, q as u, j as v, D as y
};