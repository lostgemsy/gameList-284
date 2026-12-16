import {
  Dt as e,
  L as s,
  Lt as t,
  O as i,
  Qi as a,
  Qt as o,
  U as n,
  Wr as r,
  ar as c,
  ba as l,
  ct as h,
  ir as d,
  j as p,
  mr as m,
  or as u,
  qt as k,
  ro as f,
  sn as g,
  ya as v
} from "./three.core-D9dzpl3p.js";
import {
  t as b
} from "./audio-C6NL-a0x.js";
import {
  c as x,
  f as w,
  g as y,
  h as M,
  m as S,
  n as z,
  p as A,
  r as j,
  t as q,
  y as C
} from "./physics-Cfqdypo-.js";
import {
  r as P
} from "./i18n-B4b4EQOh.js";
var F = new f,
  _ = new f,
  V = new r,
  G = new r,
  N = new f,
  O = new d,
  L = new n,
  U = (new d).makeScale(0, 0, 0),
  D = class {
    constructor(n, r) {
      this.scene = n, this.ground = r;
      const d = function() {
          const e = [],
            s = [],
            i = [],
            a = [1, .95, .58],
            n = [1, .62, .05],
            r = [1, .24, .01],
            c = (t, i, a, o) => (e.push(t, i, a), s.push(o[0], o[1], o[2]), e.length / 3 - 1),
            l = [
              [.16, 0, n],
              [.62, .18, r],
              [.3, .4, n],
              [.8, .78, r],
              [.3, .92, n],
              [.5, 1.32, r],
              [.14, 1.36, n]
            ];
          for (let t = 0; t < 3; t++) {
            const e = t / 3 * Math.PI + .3,
              s = Math.cos(e),
              o = Math.sin(e),
              n = 1 === t ? .8 : 1,
              h = c(0, 0, .62, a),
              d = [];
            for (const [t, i, a] of l) d.push(c(s * t * n, o * t * n, i, a));
            d.push(c(0, 0, 1 === t ? 1.7 : 1.95, r));
            for (let t = l.length - 1; t >= 0; t--) {
              const [e, i, a] = l[t];
              d.push(c(-s * e * n, -o * e * n, i, a))
            }
            for (let t = 0; t < d.length; t++) i.push(h, d[t], d[(t + 1) % d.length])
          }
          const h = c(0, 0, .12, a),
            d = e.length / 3;
          for (let t = 0; t < 16; t++) {
            const e = t / 16 * Math.PI * 2,
              s = t % 2 ? .4 : t % 4 ? .72 : .95;
            c(Math.cos(e) * s, Math.sin(e) * s, .12, t % 2 ? n : r)
          }
          for (let t = 0; t < 16; t++) i.push(h, d + t, d + (t + 1) % 16);
          const m = new o(.32, 1),
            u = m.attributes.position,
            k = e.length / 3;
          for (let t = 0; t < u.count; t++) c(u.getX(t), u.getY(t), .5 + 1.5 * u.getZ(t), a), i.push(k + t);
          m.dispose();
          const f = new p;
          return f.setAttribute("position", new t(e, 3)), f.setAttribute("color", new t(s, 3)), f.setIndex(i), f
        }(),
        k = function() {
          const e = document.createElement("canvas");
          e.width = e.height = 64;
          const t = e.getContext("2d"),
            i = t.createRadialGradient(32, 32, 0, 32, 32, 32);
          i.addColorStop(0, "rgba(255,240,190,1)"), i.addColorStop(.25, "rgba(255,190,80,0.75)"), i.addColorStop(.6, "rgba(255,120,30,0.22)"), i.addColorStop(1, "rgba(255,90,20,0)"), t.fillStyle = i, t.fillRect(0, 0, 64, 64);
          const o = new s(e);
          return o.colorSpace = a, o
        }();
      this.flashes = [];
      for (let e = 0; e < 4; e++) {
        const e = new c(d, new u({
            vertexColors: !0,
            transparent: !0,
            depthWrite: !1,
            side: 2,
            toneMapped: !1,
            fog: !1
          })),
          s = new v(new l({
            map: k,
            transparent: !0,
            blending: 2,
            depthWrite: !1,
            depthTest: !1,
            toneMapped: !1,
            fog: !1
          }));
        e.visible = !0, e.scale.setScalar(0), e.frustumCulled = !1, e.renderOrder = 5, n.add(e), this.flashes.push({
          m: e,
          gl: s,
          t: 0,
          life: 0,
          k: 1,
          roll: 0,
          obj: null,
          loc: null
        })
      }
      this.fi = 0;
      const f = this.N = 72,
        b = new h(1, 1, 1, 7, 1);
      b.rotateX(Math.PI / 2);
      const x = new m({
        color: 16777215,
        metalness: .55,
        roughness: .3,
        emissive: 2759168
      });
      this.cas = new g(b, x, f), this.cas.instanceMatrix.setUsage(e), this.cas.frustumCulled = !1, this.cas.castShadow = !1;
      for (let e = 0; e < f; e++) this.cas.setMatrixAt(e, U), this.cas.setColorAt(e, L.set(14263872));
      n.add(this.cas), this.cp = new Float32Array(3 * f), this.cv = new Float32Array(3 * f), this.cq = new Float32Array(4 * f), this.cw = new Float32Array(3 * f), this.cs = new Float32Array(3 * f), this.ct = new Float32Array(f).fill(-1), this.cb = new Uint8Array(f), this.ci = 0, this.cLive = 0;
      const w = this.SN = 96,
        y = new i(1, 1, 1);
      y.translate(0, 0, -.5), this.spk = new g(y, new u({
        color: 16765802,
        transparent: !0,
        blending: 2,
        depthWrite: !1,
        toneMapped: !1,
        fog: !1
      }), w), this.spk.instanceMatrix.setUsage(e), this.spk.frustumCulled = !1;
      for (let e = 0; e < w; e++) this.spk.setMatrixAt(e, U);
      n.add(this.spk), this.sp = new Float32Array(3 * w), this.sv = new Float32Array(3 * w), this.st = new Float32Array(w).fill(-1), this.sl = new Float32Array(w), this.si = 0, this.sLive = 0, this.kick = 0, this.kickV = 0, this.rg = null, this.rk = this.rv = this.dk = this.dv = this.pk = this.pv = this.ds = this.dsT = 0
    }
    flash(e, s, t = 1) {
      const i = this.flashes[this.fi = (this.fi + 1) % this.flashes.length];
      i.t = 0, i.life = .06 + .025 * Math.min(1.5, t), i.k = t * (.85 + .3 * Math.random()), i.obj = null, i.roll = Math.random() * Math.PI, i.len = .8 + .4 * Math.random(), i.m.position.copy(e).addScaledVector(s, .01), this._aim(i, s), i.m.visible = i.gl.visible = !0, this._flashPose(i)
    }
    attach(e, s) {
      const t = this.flashes[this.fi];
      t && 0 === t.t && (t.obj = e, t.loc = s)
    }
    _aim(e, s) {
      V.setFromUnitVectors(F.set(0, 0, 1), s), G.setFromAxisAngle(F.set(0, 0, 1), e.roll), e.m.quaternion.copy(V).multiply(G)
    }
    _flashPose(e) {
      const s = e.t / e.life,
        t = .15 * e.k * (s < .2 ? .7 + s / .2 * .6 : 1.3 - .75 * (s - .2)),
        i = s < .35 ? 1 : Math.max(0, 1 - (s - .35) / .65);
      e.m.scale.set(t, t, t * e.len), e.m.material.opacity = i, e.obj && (e.obj.updateWorldMatrix(!0, !1), e.m.position.fromArray(e.loc).applyMatrix4(e.obj.matrixWorld)), e.gl.position.copy(e.m.position), F.set(0, 0, .06 * e.k).applyQuaternion(e.m.quaternion), e.gl.position.add(F), e.gl.scale.setScalar(.5 * e.k * (s < .15 ? .6 + s / .15 * .4 : 1)), e.gl.material.opacity = .9 * i
    }
    eject(e, s, t, i, a = 0, o) {
      const n = this.ci = (this.ci + 1) % this.N;
      this.ct[n] < 0 && this.cLive++, this.ct[n] = 0, this.cb[n] = 0, this.cas.visible = !0;
      const r = 3 * n,
        c = 1 === a ? 1.6 : 2.1 + .7 * Math.random();
      this.cp[r] = e.x, this.cp[r + 1] = e.y, this.cp[r + 2] = e.z, F.copy(s).multiplyScalar(c).addScaledVector(t, 1.7 + .9 * Math.random()).addScaledVector(i, .4 * Math.random() - .5), o && F.add(o), this.cv[r] = F.x, this.cv[r + 1] = F.y, this.cv[r + 2] = F.z, V.setFromUnitVectors(_.set(0, 0, 1), s), this.cq[4 * n] = V.x, this.cq[4 * n + 1] = V.y, this.cq[4 * n + 2] = V.z, this.cq[4 * n + 3] = V.w, this.cw[r] = 40 * (Math.random() - .5), this.cw[r + 1] = 40 * (Math.random() - .5), this.cw[r + 2] = 20 * (Math.random() - .5), 1 === a ? (this.cs[r] = this.cs[r + 1] = .015, this.cs[r + 2] = .066) : 2 === a ? (this.cs[r] = this.cs[r + 1] = .0105, this.cs[r + 2] = .07) : (this.cs[r] = this.cs[r + 1] = .0085, this.cs[r + 2] = .032), this.cas.setColorAt(n, L.set(1 === a ? 13772332 : 2 === a ? 13210676 : 14724680)), this.cas.instanceColor.needsUpdate = !0
    }
    sparks(e, s, t = 8, i = 6) {
      for (let a = 0; a < t; a++) {
        const t = this.si = (this.si + 1) % this.SN;
        this.st[t] < 0 && this.sLive++, this.spk.visible = !0, this.st[t] = 0, this.sl[t] = .12 + .16 * Math.random();
        const a = 3 * t;
        this.sp[a] = e.x, this.sp[a + 1] = e.y, this.sp[a + 2] = e.z, F.set(Math.random() - .5, Math.random() - .5, Math.random() - .5).multiplyScalar(1.3).add(s).normalize().multiplyScalar(i * (.45 + .75 * Math.random())), this.sv[a] = F.x, this.sv[a + 1] = F.y, this.sv[a + 2] = F.z
      }
    }
    recoil(e, s) {
      this._own(e), this.rv += 9 * s
    }
    dry(e) {
      this._own(e), this.dv += 13
    }
    dip(e, s) {
      this._own(e), this.dsT = s
    }
    pop(e) {
      this._own(e), this.pv += 10
    }
    _own(e) {
      this.rg !== e && (this.rg && this._rest(this.rg), this.rk = this.rv = this.dk = this.dv = this.pk = this.pv = this.ds = this.dsT = 0), this.rg = e
    }
    _rest(e) {
      e.position.set(0, 0, 0), e.rotation.set(0, 0, 0), e.scale.set(1, 1, 1)
    }
    punch(e) {
      this.kickV += 26 * e
    }
    update(e) {
      this.cas.visible = this.cLive > 0, this.spk.visible = this.sLive > 0;
      for (const s of this.flashes) s.m.visible && (s.t += e, s.t >= s.life ? (s.m.visible = s.gl.visible = !1, s.obj = null) : this._flashPose(s));
      if (this.rg) {
        const s = Math.min(e, 1 / 30);
        this.rv += (330 * -this.rk - 21 * this.rv) * s, this.rk += this.rv * s, this.dv += (420 * -this.dk - 19 * this.dv) * s, this.dk += this.dv * s, this.pv += (380 * -this.pk - 15 * this.pv) * s, this.pk += this.pv * s, this.ds += (this.dsT - this.ds) * Math.min(1, 12 * s), this.dsT = 0;
        const t = this.rk,
          i = this.dk,
          a = this.pk,
          o = this.ds,
          n = this.rg;
        if (Math.abs(t) + Math.abs(i) + Math.abs(a) + o < 1e-4 && Math.abs(this.rv) + Math.abs(this.dv) + Math.abs(this.pv) < .001) this._rest(n), this.rg = null, this.rk = this.rv = this.dk = this.dv = this.pk = this.pv = this.ds = 0;
        else {
          n.position.set(0, .016 * t - .05 * i - .05 * o + .02 * a, .085 * -t - .04 * o), n.rotation.set(.3 * -t + .8 * i + .65 * o - .5 * a, 0, .5 * o);
          const e = 1 + .04 * t + .15 * a;
          n.scale.set(e, e, e - .1 * t)
        }
      }
      if (this.kickV += (260 * -this.kick - 22 * this.kickV) * e, this.kick += this.kickV * e, Math.abs(this.kick) < 1e-4 && Math.abs(this.kickV) < .001 && (this.kick = 0, this.kickV = 0), this.cLive > 0) {
        const s = this.ground;
        let t = 0;
        for (let i = 0; i < this.N; i++) {
          let a = this.ct[i];
          if (a < 0) continue;
          a = this.ct[i] = a + e;
          const o = 3 * i;
          if (a > 4.2) {
            this.ct[i] = -1, this.cas.setMatrixAt(i, U);
            continue
          }
          if (t++, !(this.cb[i] >= 4)) {
            this.cv[o + 1] -= 9.8 * e, this.cp[o] += this.cv[o] * e, this.cp[o + 1] += this.cv[o + 1] * e, this.cp[o + 2] += this.cv[o + 2] * e;
            const t = s(this.cp[o], this.cp[o + 2]) + this.cs[o];
            if (this.cp[o + 1] < t) {
              this.cp[o + 1] = t;
              const e = -this.cv[o + 1];
              e > .7 ? (this.cv[o + 1] = .36 * e, this.cv[o] *= .55, this.cv[o + 2] *= .55, this.cw[o] *= .55, this.cw[o + 1] *= .55, this.cw[o + 2] *= .55, this.cb[i]++) : (this.cb[i] = 4, this.cv[o] = this.cv[o + 1] = this.cv[o + 2] = 0, V.set(this.cq[4 * i], this.cq[4 * i + 1], this.cq[4 * i + 2], this.cq[4 * i + 3]), F.set(0, 0, 1).applyQuaternion(V), F.y = 0, F.lengthSq() < 1e-4 && F.set(1, 0, 0), F.normalize(), V.setFromUnitVectors(_.set(0, 0, 1), F), this.cq[4 * i] = V.x, this.cq[4 * i + 1] = V.y, this.cq[4 * i + 2] = V.z, this.cq[4 * i + 3] = V.w)
            }
            const a = this.cw[o],
              n = this.cw[o + 1],
              r = this.cw[o + 2],
              c = Math.hypot(a, n, r);
            c > .001 && this.cb[i] < 4 && (G.setFromAxisAngle(F.set(a / c, n / c, r / c), c * e), V.set(this.cq[4 * i], this.cq[4 * i + 1], this.cq[4 * i + 2], this.cq[4 * i + 3]).premultiply(G), this.cq[4 * i] = V.x, this.cq[4 * i + 1] = V.y, this.cq[4 * i + 2] = V.z, this.cq[4 * i + 3] = V.w)
          }
          const n = a > 3.6 ? Math.max(0, 1 - (a - 3.6) / .6) : 1;
          V.set(this.cq[4 * i], this.cq[4 * i + 1], this.cq[4 * i + 2], this.cq[4 * i + 3]), N.set(this.cs[o] * n, this.cs[o + 1] * n, this.cs[o + 2] * n), this.cas.setMatrixAt(i, O.compose(F.set(this.cp[o], this.cp[o + 1], this.cp[o + 2]), V, N))
        }
        this.cLive = t, this.cas.instanceMatrix.needsUpdate = !0
      }
      if (this.sLive > 0) {
        let s = 0;
        for (let t = 0; t < this.SN; t++) {
          let i = this.st[t];
          if (i < 0) continue;
          i = this.st[t] = i + e;
          const a = 3 * t;
          if (i > this.sl[t]) {
            this.st[t] = -1, this.spk.setMatrixAt(t, U);
            continue
          }
          s++, this.sv[a + 1] -= 14 * e, this.sv[a] *= .96, this.sv[a + 2] *= .96, this.sp[a] += this.sv[a] * e, this.sp[a + 1] += this.sv[a + 1] * e, this.sp[a + 2] += this.sv[a + 2] * e, _.set(this.sv[a], this.sv[a + 1], this.sv[a + 2]);
          const o = _.length() || 1;
          _.divideScalar(o), V.setFromUnitVectors(F.set(0, 0, 1), _);
          const n = 1 - i / this.sl[t],
            r = .006 + .006 * n;
          N.set(r, r, Math.min(.32, .028 * o) * (.4 + .6 * n)), this.spk.setMatrixAt(t, O.compose(F.set(this.sp[a], this.sp[a + 1], this.sp[a + 2]), V, N))
        }
        this.sLive = s, this.spk.instanceMatrix.needsUpdate = !0
      }
    }
    clear() {
      for (const e of this.flashes) e.m.visible = e.gl.visible = !1, e.obj = null;
      for (let e = 0; e < this.N; e++) this.ct[e] = -1, this.cas.setMatrixAt(e, U);
      for (let e = 0; e < this.SN; e++) this.st[e] = -1, this.spk.setMatrixAt(e, U);
      this.cLive = this.sLive = 0, this.cas.instanceMatrix.needsUpdate = this.spk.instanceMatrix.needsUpdate = !0, this.kick = this.kickV = 0, this.rg && (this._rest(this.rg), this.rg = null), this.rk = this.rv = this.dk = this.dv = this.pk = this.pv = this.ds = this.dsT = 0
    }
    dispose() {
      this.clear();
      for (const s of this.flashes) this.scene.remove(s.m), this.scene.remove(s.gl), s.m.material.dispose(), s.gl.material.dispose();
      const e = this.flashes[0];
      e && (e.m.geometry.dispose(), e.gl.material.map.dispose()), this.scene.remove(this.cas), this.scene.remove(this.spk), this.cas.geometry.dispose(), this.cas.material.dispose(), this.spk.geometry.dispose(), this.spk.material.dispose(), this.cas.dispose(), this.spk.dispose()
    }
  },
  T = "./models/guns/",
  E = ["обычное", "необычное", "редкое", "эпическое", "легендарное"],
  R = {
    fdir: [0, 0, 1]
  },
  I = {
    long: 1,
    fdir: [.5, .2, .84]
  },
  Y = [
    ["knife", "Knife_01", "Боевой нож", 0, "knife", {
      k: 1.3,
      tip: .329
    }, {
      len: .46,
      dmg: 30,
      knock: 45,
      slice: .6,
      speed: .27,
      mass: .6,
      price: 2200
    }],
    ["pistol2", "Pistol1", "Служебный пистолет", 0, R, {
      k: 1.1,
      muz: [0, .124, .278],
      ej: [-.025, .119, .073],
      z: [-.068, .268]
    }, {
      dmg: 24,
      knock: 85,
      speed: .3,
      mass: .9,
      price: 5500,
      mag: 12,
      reload: 1,
      fireCd: .2,
      pellets: 1,
      spread: .014,
      vel: 75,
      recoil: .32,
      range: 40,
      sever: {
        dist: 16,
        chance: .85
      },
      cls: "pistol",
      kick: .012,
      cas: 0,
      flash: .8
    }],
    ["knife2", "Knife_04", "Тактический нож", 1, "knife", {
      k: 1.35,
      tip: .251
    }, {
      len: .4,
      dmg: 36,
      knock: 50,
      slice: .7,
      speed: .25,
      mass: .6,
      price: 6500
    }],
    ["smg", "SMG1", "Штурмовой ПП", 0, I, {
      k: .92,
      muz: [0, .107, .632],
      butt: [0, .07, -.274],
      off: [0, .03, .27],
      ej: [.016, .127, .104],
      z: [-.274, .632]
    }, {
      dmg: 11,
      knock: 55,
      speed: .35,
      mass: 1.6,
      price: 10900,
      mag: 30,
      reload: 1.5,
      fireCd: .085,
      pellets: 1,
      spread: .03,
      bloom: .006,
      bloomMax: .05,
      vel: 72,
      recoil: .11,
      range: 28,
      sever: {
        dist: 7,
        chance: .22
      },
      auto: !0,
      cls: "smg",
      kick: .006,
      cas: 0,
      flash: .75
    }],
    ["sawnoff", "Shotgun2", "Обрез", 0, I, {
      k: 1,
      muz: [0, .163, .454],
      butt: [0, .12, -.238],
      off: [0, .06, .225],
      ej: [-.046, .114, .259],
      z: [-.238, .454]
    }, {
      dmg: 11,
      knock: 95,
      speed: .4,
      mass: 2,
      price: 13900,
      mag: 2,
      reload: 1.5,
      fireCd: .28,
      pellets: 9,
      spread: .11,
      vel: 50,
      recoil: 1.15,
      range: 12,
      sever: {
        dist: 7,
        chance: 1
      },
      cls: "shotgun",
      kick: .05,
      cas: 1,
      flash: 1.5
    }],
    ["revolver", "Pistol5", "Бронебойный револьвер", 1, R, {
      k: 1.1,
      o: [0, .026, .006],
      muz: [0, .129, .335],
      ej: null,
      z: [-.053, .325]
    }, {
      dmg: 55,
      knock: 135,
      speed: .32,
      mass: 1.2,
      price: 19e3,
      mag: 6,
      reload: 1.9,
      fireCd: .45,
      pellets: 1,
      spread: .006,
      vel: 90,
      recoil: .85,
      range: 45,
      sever: {
        dist: 24,
        chance: 1
      },
      cls: "pistol",
      kick: .035,
      cas: -1,
      flash: 1.15
    }],
    ["smg2", "SMG10", "Спецназовский ПП", 2, I, {
      k: .95,
      muz: [0, .124, .478],
      butt: [0, .03, -.385],
      off: [0, -.01, .19],
      ej: [-.047, .109, .063],
      z: [-.385, .478]
    }, {
      dmg: 13,
      knock: 60,
      speed: .35,
      mass: 1.7,
      price: 24300,
      mag: 35,
      reload: 1.6,
      fireCd: .07,
      pellets: 1,
      spread: .024,
      bloom: .005,
      bloomMax: .045,
      vel: 78,
      recoil: .1,
      range: 30,
      sever: {
        dist: 8,
        chance: .25
      },
      auto: !0,
      cls: "smg",
      kick: .006,
      cas: 0,
      flash: .75
    }],
    ["pump", "Shotgun3", "Помповое ружьё", 1, I, {
      k: .9,
      muz: [0, .122, .797],
      butt: [0, .03, -.344],
      off: [0, .07, .28],
      ej: [-.054, .122, .254],
      z: [-.344, .797]
    }, {
      dmg: 14,
      knock: 85,
      speed: .42,
      mass: 2.6,
      price: 25800,
      mag: 5,
      reload: 2.2,
      fireCd: .65,
      pellets: 8,
      spread: .065,
      vel: 58,
      recoil: 1.05,
      range: 20,
      sever: {
        dist: 11,
        chance: 1
      },
      cls: "shotgun",
      kick: .045,
      cas: 1,
      flash: 1.35
    }],
    ["ar", "AR2", "Штурмовка с прицелом", 1, I, {
      k: .85,
      muz: [0, .129, .84],
      butt: [0, .058, -.333],
      off: [0, 0, .296],
      ej: [-.013, .156, -.019],
      z: [-.333, .84]
    }, {
      dmg: 18,
      knock: 75,
      speed: .42,
      mass: 2.6,
      price: 34500,
      mag: 30,
      reload: 1.9,
      fireCd: .11,
      pellets: 1,
      spread: .012,
      bloom: .004,
      bloomMax: .03,
      vel: 95,
      recoil: .2,
      range: 50,
      sever: {
        dist: 14,
        chance: .35
      },
      auto: !0,
      cls: "ar",
      kick: .01,
      cas: 2,
      flash: .95,
      metal: 40
    }],
    ["autoshot", "Shotgun6", "Тяжёлый дробовик", 3, I, {
      k: .92,
      muz: [0, .142, .501],
      butt: [0, .088, -.353],
      off: [0, .023, .22],
      ej: [-.024, .094, .258],
      z: [-.353, .501]
    }, {
      dmg: 12,
      knock: 80,
      speed: .45,
      mass: 3.2,
      price: 43500,
      mag: 12,
      reload: 2.6,
      fireCd: .24,
      pellets: 7,
      spread: .08,
      bloom: .008,
      bloomMax: .03,
      vel: 55,
      recoil: .7,
      range: 16,
      sever: {
        dist: 9,
        chance: .9
      },
      auto: !0,
      cls: "shotgun",
      kick: .03,
      cas: 1,
      flash: 1.3,
      metal: 60
    }],
    ["ar2", "AR9", "Ударная штурмовка", 4, I, {
      k: .88,
      muz: [0, .116, .628],
      butt: [0, .056, -.373],
      off: [0, .003, .206],
      ej: [.004, .142, .087],
      z: [-.373, .628]
    }, {
      dmg: 22,
      knock: 85,
      speed: .42,
      mass: 2.8,
      price: 54e3,
      mag: 30,
      reload: 1.8,
      fireCd: .095,
      pellets: 1,
      spread: .01,
      bloom: .0035,
      bloomMax: .026,
      vel: 100,
      recoil: .22,
      range: 55,
      sever: {
        dist: 16,
        chance: .4
      },
      auto: !0,
      cls: "ar",
      kick: .011,
      cas: 2,
      flash: 1,
      metal: 80
    }],
    ["mg", "MG4", "Тяжёлый пулемёт", 4, I, {
      k: .8,
      muz: [0, .153, .897],
      butt: [0, .087, -.346],
      off: [0, 0, .3],
      ej: [.006, .14, .222],
      z: [-.346, .897]
    }, {
      dmg: 20,
      knock: 105,
      speed: .55,
      mass: 5,
      price: 66e3,
      mag: 80,
      reload: 3.6,
      fireCd: .075,
      pellets: 1,
      spread: .022,
      bloom: .004,
      bloomMax: .05,
      vel: 92,
      recoil: .26,
      range: 50,
      sever: {
        dist: 14,
        chance: .4
      },
      auto: !0,
      cls: "mg",
      kick: .012,
      cas: 2,
      flash: 1.15,
      metal: 140
    }],
    ["sniper", "SR4", "Антиматериальная винтовка", 4, I, {
      k: .85,
      muz: [0, .114, .757],
      butt: [0, .079, -.405],
      off: [0, .03, .25],
      ej: [-.072, .123, .028],
      z: [-.405, .757]
    }, {
      dmg: 140,
      knock: 260,
      speed: .55,
      mass: 4,
      price: 67500,
      mag: 5,
      reload: 2.8,
      fireCd: 1.1,
      pellets: 1,
      spread: .0015,
      vel: 160,
      recoil: 1.6,
      range: 90,
      sever: {
        dist: 70,
        chance: 1
      },
      cls: "sr",
      kick: .08,
      cas: 2,
      flash: 1.6,
      metal: 110
    }],
    ["gl", "GL1", "Гранатомёт", 3, I, {
      k: .95,
      o: [0, .03, -.005],
      muz: [0, .132, .535],
      butt: [0, .105, -.252],
      off: [0, .02, .2],
      ej: null,
      z: [-.252, .535]
    }, {
      dmg: 30,
      knock: 120,
      speed: .5,
      mass: 3.4,
      price: 75e3,
      mag: 4,
      reload: 3,
      fireCd: .85,
      pellets: 1,
      spread: .004,
      vel: 24,
      grav: 9,
      recoil: 1.2,
      range: 40,
      sever: null,
      boom: {
        radius: 3.3,
        dmg: 75,
        power: .9
      },
      cls: "gl",
      kick: .05,
      cas: -1,
      flash: 1.4,
      metal: 90
    }]
  ],
  Q = {
    "Боевой нож": "Combat knife",
    "Служебный пистолет": "Service pistol",
    "Тактический нож": "Tactical knife",
    "Штурмовой ПП": "Assault SMG",
    "Обрез": "Sawn-off",
    "Бронебойный револьвер": "AP revolver",
    "Спецназовский ПП": "Spec-ops SMG",
    "Помповое ружьё": "Pump shotgun",
    "Штурмовка с прицелом": "Scoped rifle",
    "Тяжёлый дробовик": "Auto shotgun",
    "Ударная штурмовка": "Strike rifle",
    "Тяжёлый пулемёт": "Heavy MG",
    "Антиматериальная винтовка": "Anti-materiel rifle",
    "Гранатомёт": "Grenade launcher",
    "обычное": "common",
    "необычное": "uncommon",
    "редкое": "rare",
    "эпическое": "epic",
    "легендарное": "legendary"
  },
  W = {
    "Боевой нож": "Savaş bıçağı",
    "Служебный пистолет": "Görev tabancası",
    "Тактический нож": "Taktik bıçak",
    "Штурмовой ПП": "Saldırı makineli",
    "Обрез": "Kısa namlu",
    "Бронебойный револьвер": "Zırh delen revolver",
    "Спецназовский ПП": "Özel tim makineli",
    "Помповое ружьё": "Pompalı tüfek",
    "Штурмовка с прицелом": "Dürbünlü tüfek",
    "Тяжёлый дробовик": "Otomatik pompalı",
    "Ударная штурмовка": "Taarruz tüfeği",
    "Тяжёлый пулемёт": "Ağır makineli",
    "Антиматериальная винтовка": "Ağır keskin nişancı",
    "Гранатомёт": "Bombaatar",
    "обычное": "sıradan",
    "необычное": "nadir olmayan",
    "редкое": "nadir",
    "эпическое": "destansı",
    "легендарное": "efsanevi"
  },
  B = (e, s) => e ? [e[0] * s, e[1] * s, e[2] * s] : null,
  H = (new r).setFromRotationMatrix((new d).makeBasis(new f(0, -1, 0), new f(0, 0, 1), new f(-1, 0, 0)));

function K([e, s, t, i, a, o, n]) {
  const r = o.k || 1,
    c = {
      id: e,
      name: t,
      glb: s,
      rarity: i,
      rarityName: E[i],
      k: r,
      slice: 0,
      ...n
    };
  if ("knife" === a) c.knife = !0, c.proc = !0, c.len = +(o.tip * r).toFixed(3), c.edge = [.33, 1];
  else {
    c.gun = !0, c.sfx = n.cls;
    const e = o.o || [0, 0, 0],
      s = s => s ? [s[0] - e[0], s[1] - e[1], s[2] - e[2]] : null,
      t = [(o.z[0] - e[2]) * r, (o.z[1] - e[2]) * r],
      i = {
        gp: [0, 0, 0],
        muz: B(s(o.muz), r),
        fdir: a.fdir,
        len: t
      };
    a.long && (i.long = 1, i.butt = B(s(o.butt), r), i.off = B(s(o.off), r)), c.hold = i, c.eject = B(s(o.ej), r), c.len = c.len || +i.muz[2].toFixed(3), o.o && (c.o = o.o)
  }
  return c.mdl = T + e + ".glb", c.build = e => function(e, s) {
    const t = new k,
      i = new k;
    return t.add(i), e.gun && (t.userData.gun = i), S(i, Z(e), s => function(e, s) {
      return s.scale.setScalar(e.k), e.knife && s.quaternion.copy(H), e.o && s.position.set(-e.o[0] * e.k, -e.o[1] * e.k, -e.o[2] * e.k), s
    }(e, s)), t.scale.setScalar(s), t
  }(c, e), c
}
var X = Object.fromEntries(Y.map(e => [e[0], K(e)])),
  Z = e => T + e.id + ".glb",
  J = "undefined" != typeof location && /[?&]nogunfx=1/.test(location.search),
  $ = new f,
  ee = new f,
  se = new f,
  te = new f,
  ie = new r,
  ae = new f,
  oe = new f,
  ne = new f,
  re = new f,
  ce = new f(0, 1, 0),
  le = .05,
  he = null;

function de(e, s, t) {
  const i = e.v.dot(s);
  if (i >= 0) return 0;
  const a = -i;
  return ne.copy(e.v).addScaledVector(s, -i), a > 1.4 ? (ne.multiplyScalar(.7), e.v.copy(ne).addScaledVector(s, .45 * a)) : (ne.multiplyScalar(Math.exp(-2.4 * t)), e.v.copy(ne)), s.y > .5 && (e.onG = 2), a
}
var pe = {
    GUNS: X,
    fx: null,
    install(e, s) {
      for (const a of Object.values(X)) e[a.id] = a, s.includes(a.id) || s.push(a.id);
      const t = s => e[s] && e[s].price || 0,
        i = s.slice();
      s.sort((e, s) => t(e) - t(s) || i.indexOf(e) - i.indexOf(s)), e.musket && (e.musket.cas = -1), e.shotgun && (e.shotgun.cas = -1), e.pistol && !e.pistol.eject && (e.pistol.eject = [-.012, .012, .075]), P("en", Q), P("tr", W)
    },
    prefetch: function(e) {
      const s = X[e];
      if (s) return y(Z(s))
    },
    warm(e, s) {
      this.ensure(e)
    },
    ensure(e) {
      return J ? null : (!this.fx && e.scene && (this.fx = new D(e.scene, (s, t) => e.level ? e.level.groundY(s, t) : -100)), this.fx)
    },
    point(e, s, t) {
      const i = e.weaponMesh,
        a = e.parts[6],
        o = e.scale || 1;
      if (!i || !a || !a.body) return null;
      const n = a.body.translation(),
        r = a.body.rotation();
      return ie.set(r.x, r.y, r.z, r.w), t.set(s[0], s[1], s[2]).multiplyScalar(o).applyQuaternion(i.quaternion).add(i.position).applyQuaternion(ie).add(ae.set(n.x, n.y, n.z))
    },
    axis: (e, s, t, i, a) => a.set(s, t, i).applyQuaternion(e.weaponMesh.quaternion).applyQuaternion(ie).normalize(),
    flash(e, s, t, i) {
      const a = this.ensure(e);
      return !!a && (a.flash(s, t, i.flash || .7 + .5 * Math.min(1.2, i.recoil)), !0)
    },
    shot(e, s, t, i, a) {
      const o = this.ensure(e);
      if (!o) return;
      o.punch(null != t.kick ? t.kick : .01 + .03 * t.recoil);
      const n = s.weaponMesh,
        r = n && n.userData.gun;
      r && (o.recoil(r, Math.min(1.4, .35 + .75 * t.recoil)), n.userData.muz && o.attach(r, n.userData.muz));
      const c = null != t.cas ? t.cas : t.pellets > 1 ? 1 : 0;
      if (c < 0 || !s.weaponMesh) return;
      const l = t.eject || (t.hold ? [-.02, .85 * t.hold.muz[1], .25 * t.hold.muz[2]] : null),
        h = l && this.point(s, l, $);
      if (!h) return;
      const d = s.parts[6].body.linvel();
      o.eject(h, this.axis(s, -1, 0, 0, ee), this.axis(s, 0, 1, 0, se), this.axis(s, 0, 0, 1, te), c, ae.set(.6 * d.x, .6 * d.y, .6 * d.z))
    },
    impact(e, s, t, i) {
      const a = this.fx;
      a && a.sparks(s, t, "metal" === i ? 12 : 6, "metal" === i ? 7 : 4.5)
    },
    boom(e, s) {
      const t = s.w.boom;
      s.mine && s.w && (e._glId = s.w.id), e.explode(s.p.clone(), {
        radius: t.radius,
        dmg: t.dmg,
        owner: "p",
        power: t.power || 1,
        visualOnly: !s.mine,
        src: s.mine ? "gl" : ""
      }), s.mine && e.blastProps && e.blastProps(s.p, t.radius)
    },
    nade(e, s, t) {
      const i = e.level;
      s.prev.copy(s.p), s.v.y -= (s.w.grav || 9) * t, s.onG > 0 && s.onG--;
      const a = s.v.length(),
        o = a * t;
      if (o > 1e-6 && x && j) {
        re.copy(s.v).multiplyScalar(1 / a);
        const i = he || (he = new j.Ray({
          x: 0,
          y: 0,
          z: 0
        }, {
          x: 0,
          y: 0,
          z: 1
        }));
        i.origin.x = s.p.x, i.origin.y = s.p.y, i.origin.z = s.p.z, i.dir.x = re.x, i.dir.y = re.y, i.dir.z = re.z;
        let n = null;
        try {
          n = x.castRayAndGetNormal(i, o + le, !0, void 0, q.groundRay)
        } catch (c) {
          n = null
        }
        if (n && n.collider) {
          const i = Math.max(0, (null != n.timeOfImpact ? n.timeOfImpact : n.toi || 0) - le);
          if (s.p.addScaledVector(re, i), n.collider.collisionGroups() >>> 16 & z.PROP) return this._nadeOff(e, s);
          const a = n.normal;
          oe.set(a ? a.x : 0, a ? a.y : 1, a ? a.z : 0), oe.lengthSq() < .5 && oe.copy(ce), oe.dot(re) > 0 && oe.negate(), this._nadeHit(e, s, de(s, oe, t)), s.p.addScaledVector(s.v, t * Math.max(0, 1 - i / o))
        } else s.p.addScaledVector(s.v, t)
      } else s.p.addScaledVector(s.v, t);
      const n = i.groundY(s.p.x, s.p.z) + le;
      if (s.p.y < n) {
        s.p.y = n;
        const a = .25,
          o = s.p.x,
          r = s.p.z;
        oe.set(i.groundY(o - a, r) - i.groundY(o + a, r), 2 * a, i.groundY(o, r - a) - i.groundY(o, r + a)).normalize(), this._nadeHit(e, s, de(s, oe, t))
      }
      if (s.p.y < -6 || s.p.y != s.p.y) return 2;
      const r = s.mesh;
      if (r.position.copy(s.p), s.bn) {
        ne.crossVectors(ce, s.v);
        const e = ne.length();
        e > .001 && r.rotateOnWorldAxis(ne.multiplyScalar(1 / e), Math.min(.6, e / le * t * .6))
      } else r.lookAt(ne.copy(s.p).add(s.v));
      return r.scale.setScalar(1.8 - s.t < .6 ? 1 + .4 * Math.max(0, Math.sin(38 * s.t)) : 1), !s.onG && Math.random() < .7 && e.fx.puff(s.p, 1, 15263976, .15, .55), s.onG > 0 && s.v.lengthSq() < .25 ? s.still += t : s.still = 0, s.t >= 1.8 || s.still > .15 ? this._nadeOff(e, s) : 0
    },
    _nadeHit(e, s, t) {
      t <= 0 || (s.bn || (s.bn = 1), t < 2 || (s.bn++, b.play("land_soft", {
        pos: s.p,
        pitch: 1.45,
        vol: Math.min(.7, .2 + .05 * t)
      }), e.fx.puff(s.p, 2, 14077360, .35, .5)))
    },
    _nadeOff(e, s) {
      const t = e.level.groundY(s.p.x, s.p.z) + .08;
      return s.p.y < t && (s.p.y = t), this.boom(e, s), 1
    },
    dry(e, s) {
      const t = this.ensure(e),
        i = s.weaponMesh && s.weaponMesh.userData.gun;
      t && i && t.dry(i)
    },
    reloadPose(e, s, t) {
      const i = this.ensure(e),
        a = s.weaponMesh && s.weaponMesh.userData.gun;
      i && a && t > 0 && i.dip(a, t)
    },
    reloaded(e, s) {
      const t = this.ensure(e),
        i = s.weaponMesh && s.weaponMesh.userData.gun;
      t && i && t.pop(i)
    },
    update(e) {
      this.fx && this.fx.update(e)
    },
    clear() {
      this.fx && this.fx.clear()
    }
  },
  me = (e, s) => t => {
    const i = new k,
      a = new k;
    return i.add(a), s && (i.userData.gun = a), S(a, A + e + ".glb"), i.scale.setScalar("scythe" === e ? 1.2 * t : t), i
  },
  ue = {
    katana: {
      id: "katana",
      name: "Катана",
      len: .85,
      dmg: 34,
      knock: 55,
      slice: .45,
      speed: .4,
      mass: 1,
      price: 30
    },
    machete: {
      id: "machete",
      name: "Сабля",
      len: .95,
      dmg: 40,
      knock: 60,
      slice: .5,
      speed: .38,
      mass: 1.1,
      price: 1700
    },
    batnails: {
      id: "batnails",
      name: "Бита с гвоздями",
      len: .85,
      dmg: 38,
      knock: 110,
      slice: .12,
      speed: .48,
      mass: 2,
      price: 3400
    },
    axe: {
      id: "axe",
      name: "Боевой топор",
      len: .72,
      dmg: 55,
      knock: 85,
      slice: .65,
      speed: .55,
      mass: 2.2,
      price: 5700,
      proc: !0,
      edge: null,
      head: {
        t: .9,
        dir: [0, -1, 0],
        len: .17
      }
    },
    mace: {
      id: "mace",
      name: "Булава",
      len: .8,
      dmg: 50,
      knock: 140,
      slice: .08,
      speed: .55,
      mass: 2.8,
      price: 9600
    },
    scythe: {
      id: "scythe",
      name: "Коса",
      len: 1.14,
      dmg: 62,
      knock: 70,
      slice: .8,
      speed: .4,
      mass: 1.9,
      price: 17100,
      proc: !0,
      edge: null,
      head: {
        t: 1,
        dir: [0, -1, -.45],
        len: .58
      }
    },
    chainsaw: {
      id: "chainsaw",
      name: "Бензопила",
      len: .95,
      dmg: 70,
      knock: 50,
      slice: .95,
      speed: .36,
      mass: 3,
      price: 3e4,
      wood: 70,
      metal: 70
    },
    laser: {
      id: "laser",
      name: "Лазерный меч",
      len: 1,
      dmg: 85,
      knock: 60,
      slice: 1,
      speed: .34,
      mass: .9,
      price: 48e3,
      metal: 110,
      cloth: 90
    },
    hammer: {
      id: "hammer",
      name: "Молот",
      len: .95,
      dmg: 60,
      knock: 170,
      slice: .05,
      speed: .62,
      mass: 3.4,
      price: 12500
    },
    spear: {
      id: "spear",
      name: "Копьё",
      len: 1.2,
      dmg: 45,
      knock: 65,
      slice: .3,
      speed: .42,
      mass: 1.4,
      price: 7900
    },
    sword1: {
      id: "sword1",
      name: "Рыцарский меч",
      len: 1,
      dmg: 48,
      knock: 70,
      slice: .55,
      speed: .46,
      mass: 1.6,
      price: 4700
    },
    sword2: {
      id: "sword2",
      name: "Тесак",
      len: .95,
      dmg: 52,
      knock: 75,
      slice: .6,
      speed: .5,
      mass: 1.8,
      price: 14900
    },
    horsesaw: {
      id: "horsesaw",
      name: "Мегапила",
      len: 1.3,
      dmg: 80,
      knock: 80,
      slice: .95,
      speed: .6,
      mass: 3.8,
      price: 61500,
      metal: 140
    },
    dlaser: {
      id: "dlaser",
      name: "Двойной лазер",
      len: 1.05,
      dmg: 90,
      knock: 65,
      slice: 1,
      speed: .32,
      mass: 1,
      price: 81e3,
      metal: 140,
      cloth: 140
    },
    pistol: {
      id: "pistol",
      name: "Пистолет",
      gun: !0,
      len: .25,
      dmg: 26,
      knock: 90,
      slice: 0,
      speed: .3,
      mass: .9,
      price: 4250,
      mag: 8,
      reload: 1.1,
      fireCd: .28,
      pellets: 1,
      spread: .012,
      vel: 70,
      recoil: .35,
      range: 40,
      sever: {
        dist: 18,
        chance: .92
      }
    },
    shotgun: {
      id: "shotgun",
      name: "Дробовик",
      gun: !0,
      len: .62,
      dmg: 13,
      knock: 70,
      slice: 0,
      speed: .4,
      mass: 2.4,
      price: 15600,
      mag: 2,
      reload: 1.6,
      fireCd: .5,
      pellets: 7,
      spread: .075,
      vel: 55,
      recoil: 1,
      range: 18,
      sever: {
        dist: 10,
        chance: 1
      }
    },
    musket: {
      id: "musket",
      name: "Мушкет",
      gun: !0,
      len: .85,
      dmg: 70,
      knock: 150,
      slice: 0,
      speed: .5,
      mass: 3,
      price: 28500,
      mag: 1,
      reload: 2.2,
      fireCd: .6,
      pellets: 1,
      spread: .004,
      vel: 95,
      recoil: 1.3,
      range: 60,
      sever: {
        dist: 28,
        chance: 1
      }
    },
    nunchaku: {
      id: "nunchaku",
      name: "Нунчаки",
      len: .22,
      dmg: 27,
      knock: 120,
      slice: 0,
      speed: .3,
      mass: .9,
      price: 3800,
      nun: 1
    },
    bostaff: {
      id: "bostaff",
      name: "Боевой шест",
      len: 1.2,
      dmg: 36,
      knock: 185,
      slice: 0,
      speed: .44,
      mass: 1.6,
      price: 4950
    },
    pitchfork: {
      id: "pitchfork",
      name: "Вилы",
      len: 1.34,
      dmg: 46,
      knock: 80,
      slice: .25,
      speed: .5,
      mass: 1.8,
      price: 6800,
      edge: null,
      head: {
        t: .784,
        dir: [0, 0, 1],
        len: .29
      },
      skewer: 1
    },
    fists: {
      id: "fists",
      name: "Кулаки",
      len: .2,
      dmg: 30,
      knock: 160,
      slice: 0,
      speed: .6,
      mass: 1,
      price: -1,
      build: null
    }
  },
  ke = ["machete", "katana", "batnails", "nunchaku", "pistol", "sword1", "bostaff", "axe", "pitchfork", "spear", "mace", "hammer", "shotgun", "sword2", "scythe", "musket", "chainsaw", "laser", "horsesaw", "dlaser"];
for (const we of Object.values(ue)) "fists" !== we.id && (we.mdl = A + we.id + ".glb", we.build = me(we.id, !!we.gun));
for (const [we, ye] of Object.entries({
    en: {
      "Нунчаки": "Nunchaku",
      "Боевой шест": "Fighting staff",
      "Вилы": "Pitchfork",
      "НАСАДИЛ!": "SKEWERED!",
      "Сабля": "Sabre"
    },
    tr: {
      "Нунчаки": "Nunçaku",
      "Боевой шест": "Dövüş sopası",
      "Вилы": "Yaba",
      "НАСАДИЛ!": "ŞİŞLEDİN!",
      "Сабля": "Pala"
    },
    es: {
      "Нунчаки": "Nunchaku",
      "Боевой шест": "Bastón de combate",
      "Вилы": "Horca",
      "НАСАДИЛ!": "¡ENSARTADO!",
      "Сабля": "Sable"
    },
    pt: {
      "Нунчаки": "Nunchaku",
      "Боевой шест": "Bastão de combate",
      "Вилы": "Forcado",
      "НАСАДИЛ!": "ESPETADO!",
      "Сабля": "Sabre"
    },
    de: {
      "Нунчаки": "Nunchaku",
      "Боевой шест": "Kampfstab",
      "Вилы": "Forke",
      "НАСАДИЛ!": "AUFGESPIESST!",
      "Сабля": "Säbel"
    },
    fr: {
      "Нунчаки": "Nunchaku",
      "Боевой шест": "Bâton de combat",
      "Вилы": "Fourche",
      "НАСАДИЛ!": "EMPALÉ !",
      "Сабля": "Sabre"
    }
  })) P(we, ye);
ue.nunchaku.build = w(ue.nunchaku.mdl), pe && pe.install(ue, ke);
{
  const e = (e, s) => {
    const t = ke.indexOf(e);
    t < 0 || t === s || (ke.splice(t, 1), ke.splice(s, 0, e))
  };
  e("machete", 0), e("katana", 1)
}

function fe(e) {
  const s = ue[e];
  if (!s || "fists" === e) return Promise.resolve();
  if (s.mdl) return C(s.mdl);
  if (pe && pe.GUNS[e]) {
    const s = pe.prefetch(e);
    return s && "function" == typeof s.then ? s.then(() => {}, () => {}) : Promise.resolve()
  }
  return Promise.resolve()
}

function ge(e) {
  const s = ue[e];
  return !s || "fists" === e || !s.mdl || M(s.mdl)
}
var ve = e => e > 0 ? Math.max(2, Math.round(e / 100)) : 0,
  be = [{
    id: "classic",
    name: "Манекен",
    color: 15765532,
    price: 0
  }, {
    id: "starter",
    name: "Лава",
    tex: "tx-lava",
    color: 1708560,
    price: 0,
    starter: 1,
    secret: 1,
    rare: 1
  }, {
    id: "blue",
    name: "Синий",
    color: 2008302,
    price: 800
  }, {
    id: "red",
    name: "Красный",
    color: 11740702,
    price: 800
  }, {
    id: "lime",
    name: "Лаймовый",
    color: 7330846,
    price: 900
  }, {
    id: "pink",
    name: "Розовый",
    color: 16732072,
    price: 1100
  }, {
    id: "violet",
    name: "Фиолетовый",
    color: 9059568,
    price: 1200
  }, {
    id: "gold",
    name: "Золотой",
    color: 16761370,
    price: 1800
  }, {
    id: "black",
    name: "Чёрный",
    color: 2829109,
    price: 2400
  }, {
    id: "bones",
    name: "Костяной",
    tex: "tx-bones",
    color: 1842210,
    price: 2800
  }, {
    id: "zombie",
    name: "Зомби",
    tex: "tx-zombie",
    color: 8364122,
    price: 3e3
  }, {
    id: "commando",
    name: "Спецназ",
    tex: "tx-commando",
    color: 5069370,
    price: 3600
  }, {
    id: "mummy",
    name: "Мумия",
    tex: "tx-mummy",
    color: 13351316,
    price: 4250
  }, {
    id: "magma",
    name: "Магма",
    tex: "tx-magma",
    color: 2760476,
    price: 5700
  }, {
    id: "neon",
    name: "Неон",
    tex: "tx-neon",
    color: 1381660,
    price: 6500
  }, {
    id: "cyborg",
    name: "Киборг",
    tex: "tx-cyborg",
    color: 5922920,
    price: 8200
  }, {
    id: "maniac",
    name: "Маньяк в маске",
    tex: "tx-maniac",
    color: 4082230,
    price: 9e3
  }, {
    id: "hazmat",
    name: "Химзащита",
    tex: "tx-hazmat",
    color: 15913502,
    price: 10900
  }, {
    id: "demon",
    name: "Демон",
    tex: "tx-demon",
    color: 10491928,
    price: 13500
  }, {
    id: "marine",
    name: "Космодесантник",
    tex: "tx-marine",
    color: 6261290,
    price: 16e3
  }, {
    id: "samurai",
    name: "Самурай-демон",
    tex: "tx-samurai",
    color: 1842210,
    price: 21900
  }, {
    id: "office",
    name: "Офисник",
    model: "office",
    color: 15921906,
    price: 2200
  }, {
    id: "chef",
    name: "Шеф-повар",
    model: "chef",
    color: 16119285,
    price: 2800
  }, {
    id: "banana",
    name: "Бананчик",
    model: "banana",
    color: 16765470,
    price: 3600
  }, {
    id: "hotdog",
    name: "Хот-дог",
    model: "hotdog",
    color: 13123626,
    price: 4700
  }, {
    id: "ninja",
    name: "Сонный ниндзя",
    model: "ninja",
    color: 8173808,
    price: 5700
  }, {
    id: "boxknight",
    name: "Картонный рыцарь",
    model: "boxknight",
    color: 12618320,
    price: 7300
  }, {
    id: "stone",
    name: "Каменная Башка",
    model: "stone",
    color: 9407106,
    price: 8700
  }, {
    id: "viking",
    name: "Викинг",
    model: "viking",
    color: 3104688,
    price: 9900
  }, {
    id: "clown",
    name: "Клоун Шарик",
    model: "clown",
    color: 15910942,
    price: 11800
  }, {
    id: "astro",
    name: "Космонавт",
    model: "astro",
    color: 16053492,
    price: 13500
  }, {
    id: "dino",
    name: "Надувной дино",
    model: "dino",
    color: 5030458,
    price: 19e3
  }, {
    id: "king",
    name: "Диванный король",
    model: "king",
    color: 9322448,
    price: 29400
  }, {
    id: "phantom",
    name: "Призрак",
    tex: "tx-phantom",
    color: 4861818,
    price: 0,
    rare: 1,
    earn: 7
  }, {
    id: "pumpkin",
    name: "Тыквенный рыцарь",
    tex: "tx-pumpkin",
    color: 14711326,
    price: 0,
    rare: 1,
    earn: 27,
    show: 10
  }, {
    id: "meat",
    name: "Мясо",
    tex: "tx-meat",
    color: 12863546,
    price: 0,
    rare: 1,
    earn: 15
  }, {
    id: "eyes",
    name: "Глаза",
    tex: "tx-eyes",
    color: 16052196,
    price: 0,
    rare: 1,
    earn: 20
  }, {
    id: "fel",
    name: "Скверна",
    tex: "tx-fel",
    color: 4034373,
    price: 0,
    rare: 1,
    earn: 25
  }];
for (const we of be) we.cloth = ve(we.price);
var xe = [{
  id: "dmg",
  name: "Урон +12%",
  max: 6,
  cost: e => ({
    money: 900 * (e + 1),
    metal: 5 * e
  })
}, {
  id: "hp",
  name: "Здоровье +20",
  max: 6,
  cost: e => ({
    money: 750 * (e + 1),
    cloth: 5 * e
  })
}, {
  id: "speed",
  name: "Скорость +6%",
  max: 5,
  cost: e => ({
    money: 840 * (e + 1),
    wood: 6 * e
  })
}];
export {
  ge as a, ke as i, xe as n, fe as o, ue as r, pe as s, be as t
};