import {
  A as e,
  B as t,
  Ma as n,
  O as r,
  Qi as o,
  Qt as s,
  R as a,
  U as i,
  V as l,
  Wi as u,
  Wr as c,
  ar as f,
  ir as m,
  j as h,
  mr as d,
  no as g,
  or as p,
  pa as y,
  qt as w,
  ro as b
} from "./three.core-D9dzpl3p.js";
import {
  n as v,
  o as x,
  u as A
} from "./bootn-fnIuvHz5.js";
import {
  t as M
} from "./assetv-Bh2W2qzb.js";

function E(e, t = !1) {
  const n = null !== e[0].index,
    r = new Set(Object.keys(e[0].attributes)),
    o = new Set(Object.keys(e[0].morphAttributes)),
    s = {},
    a = {},
    i = e[0].morphTargetsRelative,
    l = new h;
  let u = 0;
  for (let c = 0; c < e.length; ++c) {
    const f = e[c];
    let m = 0;
    if (n !== (null !== f.index)) return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index " + c + ". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."), null;
    for (const e in f.attributes) {
      if (!r.has(e)) return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index " + c + '. All geometries must have compatible attributes; make sure "' + e + '" attribute exists among all geometries, or in none of them.'), null;
      void 0 === s[e] && (s[e] = []), s[e].push(f.attributes[e]), m++
    }
    if (m !== r.size) return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index " + c + ". Make sure all geometries have the same number of attributes."), null;
    if (i !== f.morphTargetsRelative) return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index " + c + ". .morphTargetsRelative must be consistent throughout all geometries."), null;
    for (const e in f.morphAttributes) {
      if (!o.has(e)) return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index " + c + ".  .morphAttributes must be consistent throughout all geometries."), null;
      void 0 === a[e] && (a[e] = []), a[e].push(f.morphAttributes[e])
    }
    if (t) {
      let e;
      if (n) e = f.index.count;
      else {
        if (void 0 === f.attributes.position) return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index " + c + ". The geometry must have either an index or a position attribute"), null;
        e = f.attributes.position.count
      }
      l.addGroup(u, e, c), u += e
    }
  }
  if (n) {
    let t = 0;
    const n = [];
    for (let r = 0; r < e.length; ++r) {
      const o = e[r].index;
      for (let e = 0; e < o.count; ++e) n.push(o.getX(e) + t);
      t += e[r].attributes.position.count
    }
    l.setIndex(n)
  }
  for (const c in s) {
    const e = T(s[c]);
    if (!e) return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the " + c + " attribute."), null;
    l.setAttribute(c, e)
  }
  for (const c in a) {
    const e = a[c][0].length;
    if (0 !== e) {
      l.morphAttributes = l.morphAttributes || {}, l.morphAttributes[c] = [];
      for (let t = 0; t < e; ++t) {
        const e = [];
        for (let r = 0; r < a[c].length; ++r) e.push(a[c][r][t]);
        const n = T(e);
        if (!n) return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the " + c + " morphAttribute."), null;
        l.morphAttributes[c].push(n)
      }
    }
  }
  return l
}

function T(t) {
  let n, r, o, s = -1,
    a = 0;
  for (let e = 0; e < t.length; ++e) {
    const i = t[e];
    if (void 0 === n && (n = i.array.constructor), n !== i.array.constructor) return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."), null;
    if (void 0 === r && (r = i.itemSize), r !== i.itemSize) return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."), null;
    if (void 0 === o && (o = i.normalized), o !== i.normalized) return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."), null;
    if (-1 === s && (s = i.gpuType), s !== i.gpuType) return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."), null;
    a += i.count * r
  }
  const i = new n(a),
    l = new e(i, r, o);
  let u = 0;
  for (let e = 0; e < t.length; ++e) {
    const n = t[e];
    if (n.isInterleavedBufferAttribute) {
      const e = u / r;
      for (let t = 0, o = n.count; t < o; t++)
        for (let s = 0; s < r; s++) {
          const r = n.getComponent(t, s);
          l.setComponent(t + e, s, r)
        }
    } else i.set(n.array, u);
    u += n.count * r
  }
  return void 0 !== s && (l.gpuType = s), l
}

function B(e, t = 1e-4) {
  t = Math.max(t, Number.EPSILON);
  const n = {},
    r = e.getIndex(),
    o = e.getAttribute("position"),
    s = r ? r.count : o.count;
  let a = 0;
  const i = Object.keys(e.attributes),
    l = {},
    u = {},
    c = [],
    f = ["getX", "getY", "getZ", "getW"],
    m = ["setX", "setY", "setZ", "setW"];
  for (let w = 0, b = i.length; w < b; w++) {
    const t = i[w],
      n = e.attributes[t];
    l[t] = new n.constructor(new n.array.constructor(n.count * n.itemSize), n.itemSize, n.normalized);
    const r = e.morphAttributes[t];
    r && (u[t] || (u[t] = []), r.forEach((e, n) => {
      const r = new e.array.constructor(e.count * e.itemSize);
      u[t][n] = new e.constructor(r, e.itemSize, e.normalized)
    }))
  }
  const h = .5 * t,
    d = Math.log10(1 / t),
    g = Math.pow(10, d),
    p = h * g;
  for (let w = 0; w < s; w++) {
    const t = r ? r.getX(w) : w;
    let o = "";
    for (let n = 0, r = i.length; n < r; n++) {
      const r = e.getAttribute(i[n]),
        s = r.itemSize;
      for (let e = 0; e < s; e++) o += `${Math.trunc(r[f[e]](t)*g+p)},`
    }
    if (o in n) c.push(n[o]);
    else {
      for (let n = 0, r = i.length; n < r; n++) {
        const r = i[n],
          o = e.getAttribute(r),
          s = e.morphAttributes[r],
          c = o.itemSize,
          h = l[r],
          d = u[r];
        for (let e = 0; e < c; e++) {
          const n = f[e],
            r = m[e];
          if (h[r](a, o[n](t)), s)
            for (let e = 0, o = s.length; e < o; e++) d[e][r](a, s[e][n](t))
        }
      }
      n[o] = a, c.push(a), a++
    }
  }
  const y = e.clone();
  for (const w in e.attributes) {
    const e = l[w];
    if (y.setAttribute(w, new e.constructor(e.array.slice(0, a * e.itemSize), e.itemSize, e.normalized)), w in u)
      for (let t = 0; t < u[w].length; t++) {
        const e = u[w][t];
        y.morphAttributes[w][t] = new e.constructor(e.array.slice(0, a * e.itemSize), e.itemSize, e.normalized)
      }
  }
  return y.setIndex(c), y
}

function S(e, t) {
  if (0 === t) return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."), e;
  if (2 === t || 1 === t) {
    let n = e.getIndex();
    if (null === n) {
      const t = [],
        r = e.getAttribute("position");
      if (void 0 === r) return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."), e;
      for (let e = 0; e < r.count; e++) t.push(e);
      e.setIndex(t), n = e.getIndex()
    }
    const r = n.count - 2,
      o = [];
    if (2 === t)
      for (let e = 1; e <= r; e++) o.push(n.getX(0)), o.push(n.getX(e)), o.push(n.getX(e + 1));
    else
      for (let e = 0; e < r; e++) e % 2 == 0 ? (o.push(n.getX(e)), o.push(n.getX(e + 1)), o.push(n.getX(e + 2))) : (o.push(n.getX(e + 2)), o.push(n.getX(e + 1)), o.push(n.getX(e)));
    return o.length / 3 !== r && console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."), e.setIndex(o), e.clearGroups(), e
  }
  return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:", t), e
}
var U = {
    mannequin: null,
    gorilla: null,
    weapons: {},
    scenes: {},
    ready: !1
  },
  z = "./models/",
  R = e => {
    const t = atob(e),
      n = new Uint8Array(t.length);
    for (let r = 0; r < t.length; r++) n[r] = t.charCodeAt(r);
    return n.buffer
  },
  G = o;

function D(t) {
  let n = new h;
  n.setAttribute("position", new e(function(e) {
    if (e.vq) {
      const t = new Int16Array(R(e.vq)),
        n = e.vb,
        r = new Float32Array(t.length);
      for (let e = 0; e < t.length; e += 3) r[e] = n[0] + (t[e] + 32768) * n[3], r[e + 1] = n[1] + (t[e + 1] + 32768) * n[4], r[e + 2] = n[2] + (t[e + 2] + 32768) * n[5];
      return r
    }
    return new Float32Array(R(e.v))
  }(t), 3));
  {
    const r = function(e) {
      if (e.uq) {
        const t = new Uint16Array(R(e.uq)),
          n = e.ub,
          r = new Float32Array(t.length);
        for (let e = 0; e < t.length; e += 2) r[e] = n[0] + t[e] * n[2], r[e + 1] = n[1] + t[e + 1] * n[3];
        return r
      }
      return e.uv ? new Float32Array(R(e.uv)) : null
    }(t);
    r && n.setAttribute("uv", new e(r, 2))
  }
  return n.setIndex(new e(new Uint16Array(R(t.i)), 1)),
    function(t) {
      const n = t.attributes.position,
        r = n.array,
        o = t.index;
      if (!o || 3 !== n.itemSize || n.isInterleavedBufferAttribute || n.normalized) return F(t);
      const s = o.array,
        a = o.count,
        i = n.count,
        l = Math.max(1e-4, Number.EPSILON),
        u = Math.pow(10, Math.log10(1 / l)),
        c = .5 * l * u,
        f = 65535,
        m = 131071;
      let h = !1;
      const d = new Map,
        g = new Int32Array(a),
        p = [];
      for (let e = 0; e < a; e++) {
        const t = s[e],
          n = Math.trunc(r[3 * t] * u + c),
          o = Math.trunc(r[3 * t + 1] * u + c),
          a = Math.trunc(r[3 * t + 2] * u + c);
        if (n > f || n < -65535 || o > f || o < -65535 || a > f || a < -65535) {
          h = !0;
          break
        }
        const i = ((n + f) * m + (o + f)) * m + (a + f);
        let l = d.get(i);
        void 0 === l && (l = p.length, d.set(i, l), p.push(t)), g[e] = l
      }
      if (h) return F(t);
      const y = p.length,
        w = new Float32Array(3 * y),
        b = new Float32Array(3 * y);
      for (let e = 0; e < y; e++) {
        const t = p[e];
        w[3 * e] = r[3 * t], w[3 * e + 1] = r[3 * t + 1], w[3 * e + 2] = r[3 * t + 2]
      }
      for (let e = 0; e + 2 < a; e += 3) {
        const t = 3 * g[e],
          n = 3 * g[e + 1],
          r = 3 * g[e + 2],
          o = w[r] - w[n],
          s = w[r + 1] - w[n + 1],
          a = w[r + 2] - w[n + 2],
          i = w[t] - w[n],
          l = w[t + 1] - w[n + 1],
          u = w[t + 2] - w[n + 2],
          c = s * u - a * l,
          f = a * i - o * u,
          m = o * l - s * i;
        b[t] += c, b[t + 1] += f, b[t + 2] += m, b[n] += c, b[n + 1] += f, b[n + 2] += m, b[r] += c, b[r + 1] += f, b[r + 2] += m
      }
      for (let e = 0; e < 3 * y; e += 3) {
        const t = b[e],
          n = b[e + 1],
          r = b[e + 2],
          o = Math.sqrt(t * t + n * n + r * r) || 1;
        b[e] = t * (1 / o), b[e + 1] = n * (1 / o), b[e + 2] = r * (1 / o)
      }
      const v = (e, t, n) => {
          const r = Math.round(1e4 * e),
            o = Math.round(1e4 * t),
            s = Math.round(1e4 * n);
          return r > f || r < -65535 || o > f || o < -65535 || s > f || s < -65535 ? null : ((r + f) * m + (o + f)) * m + (s + f)
        },
        x = new Map;
      for (let e = 0; e < y; e++) {
        const n = v(w[3 * e], w[3 * e + 1], w[3 * e + 2]);
        if (null === n) return F(t);
        x.set(n, e)
      }
      const A = new Float32Array(3 * i);
      for (let e = 0; e < i; e++) {
        const n = v(r[3 * e], r[3 * e + 1], r[3 * e + 2]);
        if (null === n) return F(t);
        const o = x.get(n);
        null != o && (A[3 * e] = b[3 * o], A[3 * e + 1] = b[3 * o + 1], A[3 * e + 2] = b[3 * o + 2])
      }
      t.setAttribute("normal", new e(A, 3))
    }(n), n.computeBoundingSphere(), n.userData.shared = !0, n
}

function I(t, n = 62) {
  const r = t.attributes.position,
    o = r.count,
    s = t.index,
    a = (s ? s.count : o - o % 3) / 3 | 0;
  if (!a) return t;
  const i = Math.cos(n * Math.PI / 180),
    l = new Float64Array(3 * o);
  let u = 1 / 0,
    c = 1 / 0,
    f = 1 / 0,
    m = -1 / 0,
    h = -1 / 0,
    d = -1 / 0;
  for (let e = 0; e < o; e++) {
    const t = r.getX(e),
      n = r.getY(e),
      o = r.getZ(e);
    l[3 * e] = t, l[3 * e + 1] = n, l[3 * e + 2] = o, t < u && (u = t), t > m && (m = t), n < c && (c = n), n > h && (h = n), o < f && (f = o), o > d && (d = o)
  }
  const g = 131071,
    p = g / Math.max(m - u, 1e-9),
    y = g / Math.max(h - c, 1e-9),
    w = g / Math.max(d - f, 1e-9),
    b = new Map,
    v = new Int32Array(o);
  let x = 0;
  for (let e = 0; e < o; e++) {
    const t = 131072 * (131072 * Math.round((l[3 * e] - u) * p) + Math.round((l[3 * e + 1] - c) * y)) + Math.round((l[3 * e + 2] - f) * w);
    let n = b.get(t);
    void 0 === n && (n = x++, b.set(t, n)), v[e] = n
  }
  const A = s ? s.array : null,
    M = e => A ? A[e] : e,
    E = new Float32Array(3 * a),
    T = new Float32Array(3 * a),
    B = new Float32Array(3 * o),
    S = new Int32Array(x + 1);
  for (let e = 0; e < a; e++) {
    const t = 3 * M(3 * e),
      n = 3 * M(3 * e + 1),
      r = 3 * M(3 * e + 2),
      o = l[n] - l[t],
      s = l[n + 1] - l[t + 1],
      a = l[n + 2] - l[t + 2],
      i = l[r] - l[t],
      u = l[r + 1] - l[t + 1],
      c = l[r + 2] - l[t + 2],
      f = s * c - a * u,
      m = a * i - o * c,
      h = o * u - s * i,
      d = Math.sqrt(f * f + m * m + h * h);
    E[3 * e] = f, E[3 * e + 1] = m, E[3 * e + 2] = h, d > 0 && (T[3 * e] = f / d, T[3 * e + 1] = m / d, T[3 * e + 2] = h / d);
    for (let l = 0; l < 3; l++) {
      const t = M(3 * e + l);
      B[3 * t] += T[3 * e], B[3 * t + 1] += T[3 * e + 1], B[3 * t + 2] += T[3 * e + 2], S[v[t] + 1]++
    }
  }
  for (let e = 0; e < x; e++) S[e + 1] += S[e];
  const U = S.slice(0, x),
    z = new Int32Array(3 * a);
  for (let e = 0; e < a; e++)
    for (let t = 0; t < 3; t++) z[U[v[M(3 * e + t)]]++] = e;
  const R = new Float32Array(3 * o);
  for (let e = 0; e < o; e++) {
    let t = B[3 * e],
      n = B[3 * e + 1],
      r = B[3 * e + 2];
    const o = Math.sqrt(t * t + n * n + r * r);
    o > 0 ? (t /= o, n /= o, r /= o) : (t = 0, n = 1, r = 0);
    let s = 0,
      a = 0,
      l = 0,
      u = -1;
    const c = v[e];
    for (let e = S[c]; e < S[c + 1]; e++) {
      const o = z[e];
      o !== u && (u = o, T[3 * o] * t + T[3 * o + 1] * n + T[3 * o + 2] * r >= i && (s += E[3 * o], a += E[3 * o + 1], l += E[3 * o + 2]))
    }
    const f = Math.sqrt(s * s + a * a + l * l);
    f > 0 ? (R[3 * e] = s / f, R[3 * e + 1] = a / f, R[3 * e + 2] = l / f) : (R[3 * e] = t, R[3 * e + 1] = n, R[3 * e + 2] = r)
  }
  return t.setAttribute("normal", new e(R, 3)), t
}

function F(t) {
  const n = t.attributes.position,
    r = new h;
  r.setAttribute("position", n.clone()), r.setIndex(t.index.clone());
  const o = B(r, 1e-4);
  o.computeVertexNormals();
  const s = (e, t, n) => `${Math.round(1e4*e)},${Math.round(1e4*t)},${Math.round(1e4*n)}`,
    a = new Map,
    i = o.attributes.position,
    l = o.attributes.normal;
  for (let e = 0; e < i.count; e++) a.set(s(i.getX(e), i.getY(e), i.getZ(e)), e);
  const u = new Float32Array(3 * n.count);
  for (let e = 0; e < n.count; e++) {
    const t = a.get(s(n.getX(e), n.getY(e), n.getZ(e)));
    null != t && (u[3 * e] = l.getX(t), u[3 * e + 1] = l.getY(t), u[3 * e + 2] = l.getZ(t))
  }
  t.setAttribute("normal", new e(u, 3))
}
var q = {},
  C = new n,
  X = null;
async function k(e = {}) {
  A() || v();
  const t = await async function() {
    try {
      const e = await fetch(M(z + "mannequin.json"));
      return e.ok ? await e.json() : null
    } catch {
      return null
    }
  }();
  if (t && 2 === t.version) {
    U.rig = t, U.mannequin = {
      color: t.color,
      parts: {},
      eyes: {}
    };
    for (const [e, n] of Object.entries(t.parts)) n.geo.body && (U.mannequin.parts[e] = D(n.geo.body)), n.geo.eye && (U.mannequin.eyes[e] = D(n.geo.eye))
  }
  U.ready = !0
}
new m, new p({
  visible: !1
});
var H = new Map,
  _ = {
    "tx-lava": {
      emit: "tx-lava-emit",
      intensity: 1.28,
      color: 16730632,
      rough: .36,
      metal: .16
    },
    "tx-fel": {
      emit: "tx-fel-emit",
      intensity: 2.7,
      color: 11992878,
      rough: .32,
      metal: 0
    }
  };

function O(e) {
  const t = function(e, t = "tex/") {
    const n = t + e;
    if (q[n]) return q[n];
    const r = "tex/" === t ? e.replace(/[^A-Za-z0-9]+/g, "_").replace(/^_+|_+$/g, "") : e,
      o = M(z + t + encodeURIComponent(r) + ".webp"),
      s = C.load(o, void 0, void 0, () => {
        ! function(e) {
          try {
            if (!X) {
              (X = document.createElement("canvas")).width = X.height = 1;
              const e = X.getContext("2d");
              e.fillStyle = "#b4b4b4", e.fillRect(0, 0, 1, 1)
            }
            e.image = X, e.needsUpdate = !0
          } catch (t) {}
        }(s), x(12e3).then(() => C.load(o, e => {
          s.image = e.image, s.needsUpdate = !0
        }, void 0, () => {}))
      });
    return s.colorSpace = G, s.wrapS = s.wrapT = u, s.anisotropy = 4, q[n] = s
  }(e, "skins/");
  return t.flipY = !1, t.wrapS = t.wrapT = l, t
}
var j = [new g(0, 0), new g(.5, 0), new g(0, .5), new g(.5, .5)],
  N = {
    value: j[0]
  };

function P(e) {
  e.uniforms.uEyeOff = N, e.fragmentShader = "uniform vec2 uEyeOff;\n" + e.fragmentShader.replace("#include <map_fragment>", "vec2 eyeUv = vMapUv * 0.5 + uEyeOff;\n\tvec4 sampledDiffuseColor = texture2D(map, eyeUv);\n\t#ifdef DECODE_VIDEO_TEXTURE\n\t\tsampledDiffuseColor = sRGBTransferEOTF(sampledDiffuseColor);\n\t#endif\n\tdiffuseColor *= sampledDiffuseColor;")
}
var W = {
  value: 0
};

function L(e) {
  e.uniforms.uFelT = W, e.fragmentShader = "uniform float uFelT;\n" + e.fragmentShader.replace("#include <emissivemap_fragment>", "float felG = sampledDiffuseColor.g;\n\tfloat felRB = max(sampledDiffuseColor.r, sampledDiffuseColor.b);\n\tfloat felMask = smoothstep(0.05, 0.28, felG - felRB);\n\tfloat felN = sin(vMapUv.x * 42.0 + uFelT * 2.2) * sin(vMapUv.y * 27.0 - uFelT * 1.6);\n\tfelN = felN * 0.5 + 0.5;\n\tfloat felN2 = sin((vMapUv.x + vMapUv.y) * 18.0 + uFelT * 3.4);\n\tfloat felP = 0.4 + 0.6 * sin(uFelT * 3.1 + felN2);\n\ttotalEmissiveRadiance = emissive * felMask * (0.25 + 1.05 * felN) * felP;")
}

function Y(e) {
  const t = (("undefined" != typeof window && null != window.__eyeFrame ? 0 | window.__eyeFrame : Math.floor(e / 500) % 4) % 4 + 4) % 4;
  N.value !== j[t] && (N.value = j[t]);
  const n = "undefined" != typeof document ? document.documentElement : null;
  n && n.dataset.eye !== String(t) && (n.dataset.eye = String(t));
  const r = "undefined" != typeof window && null != window.__felT ? +window.__felT : e / 1e3;
  W.value = r
}

function Z(e, t, n) {
  if (n) {
    const t = new i(e);
    return {
      mat: new d({
        color: t,
        roughness: .8,
        metalness: .02
      }),
      matDark: new d({
        color: t.clone().multiplyScalar(.72),
        roughness: .85
      })
    }
  }
  if (t) {
    let e = H.get(t);
    if (!e) {
      const n = _[t],
        r = "tx-eyes" === t,
        o = {
          map: O(r ? "tx-eyes-blink" : t),
          roughness: n ? n.rough : .5,
          metalness: n ? n.metal : 0
        };
      n && (o.emissive = new i(null == n.color ? 16777215 : n.color), o.emissiveMap = O(n.emit), o.emissiveIntensity = n.intensity), e = new d(o), r ? (e.onBeforeCompile = P, e.customProgramCacheKey = () => "heroBodyEyes") : "tx-fel" === t && (e.onBeforeCompile = L, e.customProgramCacheKey = () => "heroBodyFel"), H.set(t, e)
    }
    return {
      mat: e,
      matDark: e
    }
  }
  const r = new i(e);
  return {
    mat: new d({
      color: r,
      roughness: .55,
      metalness: .05
    }),
    matDark: new d({
      color: r.clone().multiplyScalar(.8),
      roughness: .55
    })
  }
}
var $ = new d({
    color: 16777215,
    roughness: .35
  }),
  V = new p({
    color: 1118481
  }),
  Q = .2275;

function K(e) {
  const t = e.boundingBox || (e.computeBoundingBox(), e.boundingBox);
  return (t.max.z - t.min.z) * Q
}
var J = new t(.021, 20);
J.userData.shared = !0;
var ee = new Map,
  te = {
    pelvis: [1.18, 1, 1.22],
    chest: [1.22, 1.04, 1.3],
    head: [1.08, 1.06, 1.08],
    uarmL: [1.5, 1, 1.5],
    uarmR: [1.5, 1, 1.5],
    larmL: [1.55, 1, 1.55],
    larmR: [1.55, 1, 1.55],
    thighL: [1.3, 1, 1.3],
    thighR: [1.3, 1, 1.3],
    shinL: [1.22, 1, 1.22],
    shinR: [1.22, 1, 1.22]
  },
  ne = new s(1, 2);

function re(e, t, n, o, s) {
  const i = new w,
    l = U.mannequin,
    u = Array.isArray(s) ? s : null;
  if (u && (s = !1), l && l.parts[e.n]) {
    const a = s ? te[e.n] || [1, 1, 1] : u && "head" !== e.n ? u : [1, 1, 1],
      c = new f(l.parts[e.n], s && (e.n.startsWith("larm") || e.n.startsWith("shin")) ? o : n);
    if (c.scale.set(t * a[0], t * a[1], t * a[2]), c.castShadow = !0, i.add(c), "head" === e.n && U.mannequin.eyes && U.mannequin.eyes.head) {
      const n = U.mannequin.eyes.head,
        l = new f(n, $);
      l.userData.eye = 1, l.scale.set(t * a[0], t * a[1], t * a[2]), i.add(l);
      const u = n.boundingBox || (n.computeBoundingBox(), n.boundingBox),
        c = (u.max.z - u.min.z) * Q * t * a[2];
      l.position.z = -c, l.userData.eyeIn = c;
      const m = U.rig && U.rig.pupils;
      if (m) {
        {
          const n = [t, a[0], a[1], a[2], s ? 1 : 0].join("|");
          let r = ee.get(n);
          r || (r = E(m.map(n => J.clone().scale(t * (s ? 1.15 : 1), t * (s ? 1.15 : 1), t * (s ? 1.15 : 1)).translate((n[0] - e.c[0]) * t * a[0], (n[1] - e.c[1]) * t * a[1], (u.max.z * a[2] + .003) * t))), r.userData.shared = !0, ee.set(n, r));
          const o = new f(r, V);
          o.userData.eye = 1, o.position.z = -c, o.userData.eyeIn = c, i.add(o)
        }
        if (s) {
          const n = new f(new r(.17, .035, .05), o);
          n.userData.eye = 1, n.userData.eyeIn = c, n.position.set(0, (m[0][1] - e.c[1] + .045) * t * a[1], (u.max.z * a[2] - .005) * t - c), n.rotation.x = -.25, n.scale.setScalar(t), i.add(n)
        }
      }
    }
    if (s && ("larmL" === e.n || "larmR" === e.n) && e.axis) {
      const n = new b(...e.axis).normalize(),
        r = new f(ne, o);
      r.position.copy(n).multiplyScalar((e.hh + .04) * t), r.scale.set(.105 * t, .095 * t, .11 * t), r.castShadow = !0, i.add(r)
    }
    return i
  }
  let m;
  "box" === e.s ? m = new r(2 * e.h[0] * t, 2 * e.h[1] * t, 2 * e.h[2] * t) : "ball" === e.s ? m = new y(e.r * t, 16, 12) : (m = new a(e.r * t * (s && e.n.includes("arm") ? 1.5 : 1), 2 * e.hh * t, 4, 10), m.applyQuaternion((new c).setFromUnitVectors(new b(0, 1, 0), new b(...e.axis).normalize())));
  const h = new f(m, e.n.startsWith("shin") || e.n.startsWith("larm") ? o : n);
  return h.castShadow = !0, i.add(h), i
}
ne.userData.shared = !0;
export {
  K as a, Z as c, S as d, I as i, E as l, U as n, k as o, re as r, Y as s, te as t, B as u
};