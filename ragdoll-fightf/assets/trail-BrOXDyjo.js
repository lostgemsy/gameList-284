import {
  A as t,
  Dt as e,
  U as a,
  ar as s,
  j as r,
  mr as i,
  ro as n,
  ta as o
} from "./three.core-D9dzpl3p.js";
var l = new Map,
  m = t => {
    let e = l.get(t);
    return e || (e = (t => new o({
      uniforms: {
        col: {
          value: new a(t)
        }
      },
      transparent: !0,
      depthWrite: !1,
      blending: 2,
      side: 2,
      forceSinglePass: !0,
      vertexShader: "attribute float a; attribute float v; varying float va; varying float vv; void main(){ va = a; vv = v; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }",
      fragmentShader: "uniform vec3 col; varying float va; varying float vv; void main(){ float e = pow(vv, 1.6); vec3 c = mix(col, vec3(1.0), smoothstep(0.75, 1.0, vv) * 0.85); float al = va * e; gl_FragColor = vec4(c * al * 1.4, al); }"
    }))(t), l.set(t, e)), e
  },
  h = (t, e, a, s, r, i) => {
    const n = r * r,
      o = n * r;
    return i.set(.5 * (2 * e.x + (-t.x + a.x) * r + (2 * t.x - 5 * e.x + 4 * a.x - s.x) * n + (3 * e.x - t.x - 3 * a.x + s.x) * o), .5 * (2 * e.y + (-t.y + a.y) * r + (2 * t.y - 5 * e.y + 4 * a.y - s.y) * n + (3 * e.y - t.y - 3 * a.y + s.y) * o), .5 * (2 * e.z + (-t.z + a.z) * r + (2 * t.z - 5 * e.z + 4 * a.z - s.z) * n + (3 * e.z - t.z - 3 * a.z + s.z) * o))
  },
  c = class {
    constructor(t) {
      this.scene = t, this.warmMat = m(10476799), this.map = new Map, this.t = 0, this._a = new n, this._b = new n
    }
    _make(a) {
      const i = new r;
      i.setAttribute("position", new t(new Float32Array(1296), 3).setUsage(e)), i.setAttribute("a", new t(new Float32Array(432), 1)), i.setAttribute("v", new t(new Float32Array(432), 1));
      const n = [];
      for (let t = 0; t < 143; t++)
        for (let e = 0; e < 2; e++) {
          const a = 3 * t + e,
            s = a + 1,
            r = a + 3;
          n.push(a, r, s, s, r, r + 1)
        }
      i.setIndex(n);
      const o = new s(i, m(a));
      return o.frustumCulled = !1, o.renderOrder = 3, this.scene.add(o), {
        m: o,
        g: i,
        s: [],
        seen: 0
      }
    }
    track(t, e, a, s, r = 10476799) {
      let i = this.map.get(t);
      i || (i = this._make(r), this.map.set(t, i)), i.seen = this.t;
      const n = Math.min(1, Math.max(0, (s - 3.5) / 7)),
        o = i.s,
        l = o[o.length - 1];
      if (l && l.time === this.t) return l.g.copy(e), l.T.copy(a), void(l.k = n);
      o.push({
        g: e.clone(),
        T: a.clone(),
        time: this.t,
        k: n
      }), o.length > 48 && o.shift()
    }
    update(t) {
      this.t += t;
      for (const [e, a] of this.map) {
        if (this.t - a.seen > .6) {
          this.scene.remove(a.m), a.g.dispose(), this.map.delete(e);
          continue
        }
        const t = a.s;
        for (; t.length && this.t - t[0].time > .15;) t.shift();
        const s = a.g.attributes.position.array,
          r = a.g.attributes.a.array,
          i = a.g.attributes.v.array;
        let n = 0;
        for (let e = 0; e < t.length - 1; e++) {
          const a = t[Math.max(0, e - 1)],
            o = t[e],
            l = t[e + 1],
            m = t[Math.min(t.length - 1, e + 2)];
          for (let t = 0; t < 3; t++) {
            const e = t / 3;
            h(a.g, o.g, l.g, m.g, e, this._a), h(a.T, o.T, l.T, m.T, e, this._b);
            const c = Math.pow(Math.max(0, 1 - (this.t - (o.time + (l.time - o.time) * e)) / .15), 1.5) * (o.k + (l.k - o.k) * e);
            for (let t = 0; t < 3; t++) {
              const e = 0 === t ? .25 : 1 === t ? .65 : 1,
                a = 3 * n;
              s[a] = this._a.x + (this._b.x - this._a.x) * e, s[a + 1] = this._a.y + (this._b.y - this._a.y) * e, s[a + 2] = this._a.z + (this._b.z - this._a.z) * e, r[n] = c, i[n] = e, n++
            }
          }
        }
        a.g.setDrawRange(0, Math.max(0, 12 * (n / 3 - 1))), a.g.attributes.position.needsUpdate = !0, a.g.attributes.a.needsUpdate = !0, a.g.attributes.v.needsUpdate = !0
      }
    }
    clear() {
      for (const t of this.map.values()) this.scene.remove(t.m), t.g.dispose();
      this.map.clear()
    }
  },
  v = null,
  u = new Map;

function g(t) {
  v = t
}
var p = () => v;

function f(t) {
  return t ? (t.traverse(t => {
    if (!t.isMesh) return;
    const e = (Array.isArray(t.material) ? t.material : [t.material]).map(t => {
      if (!t || !t.color || t.userData?.blade) return t;
      const e = {};
      if (t.color.getHSL(e), !(/steel|metal|silver|blade|iron|chrome/i.test(t.name || "") || e.s < .22 && e.l > .4) || t.emissive && 0 !== t.emissive.getHex()) return t;
      let s = u.get(t.uuid);
      return s || (s = new i({
        color: t.color.clone().lerp(new a(15660026), .35),
        map: t.map || null,
        metalness: .92,
        roughness: .17,
        envMap: v,
        envMapIntensity: 1.25
      }), s.userData.blade = !0, s.onBeforeCompile = t => {
        t.fragmentShader = t.fragmentShader.replace("#include <emissivemap_fragment>", "#include <emissivemap_fragment>\n { float fr = 1.0 - abs(dot(normalize(normal), normalize(vViewPosition))); totalEmissiveRadiance += vec3(0.78, 0.9, 1.0) * pow(fr, 2.5) * 0.85; }")
      }, u.set(t.uuid, s)), s
    });
    t.material = Array.isArray(t.material) ? e : e[0]
  }), t) : t
}
export {
  f as i, p as n, g as r, c as t
};