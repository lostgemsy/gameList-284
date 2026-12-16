var t, e, s, i = {
    LEFT: 0,
    MIDDLE: 1,
    RIGHT: 2,
    ROTATE: 0,
    DOLLY: 1,
    PAN: 2
  },
  r = {
    ROTATE: 0,
    PAN: 1,
    DOLLY_PAN: 2,
    DOLLY_ROTATE: 3
  },
  n = "attached",
  a = "detached",
  o = 1e3,
  h = 1001,
  l = 1002,
  c = 1003,
  u = 1004,
  d = 1004,
  p = 1005,
  m = 1005,
  y = 1006,
  g = 1007,
  f = 1007,
  x = 1008,
  v = 1008,
  b = 1009,
  w = 1010,
  M = 1011,
  S = 1012,
  _ = 1013,
  A = 1014,
  T = 1015,
  z = 1016,
  C = 1017,
  I = 1018,
  B = 1020,
  k = 35902,
  O = 35899,
  P = 1021,
  R = 1022,
  E = 1023,
  N = 1026,
  V = 1027,
  L = 1028,
  F = 1029,
  D = 1030,
  U = 1031,
  j = 1032,
  W = 1033,
  J = 33776,
  q = 33777,
  H = 33778,
  X = 33779,
  Y = 35840,
  G = 35841,
  Z = 35842,
  $ = 35843,
  Q = 36196,
  K = 37492,
  tt = 37496,
  et = 37488,
  st = 37489,
  it = 37490,
  rt = 37491,
  nt = 37808,
  at = 37809,
  ot = 37810,
  ht = 37811,
  lt = 37812,
  ct = 37813,
  ut = 37814,
  dt = 37815,
  pt = 37816,
  mt = 37817,
  yt = 37818,
  gt = 37819,
  ft = 37820,
  xt = 37821,
  vt = 36492,
  bt = 36494,
  wt = 36495,
  Mt = 36283,
  St = 36284,
  _t = 36285,
  At = 36286,
  Tt = 2200,
  zt = 2201,
  Ct = 2202,
  It = 2300,
  Bt = 2301,
  kt = 2302,
  Ot = 2303,
  Pt = 2400,
  Rt = 2401,
  Et = 2402,
  Nt = 2500,
  Vt = 2501,
  Lt = 3200,
  Ft = 3201,
  Dt = 3202,
  Ut = 3203,
  jt = "srgb",
  Wt = "srgb-linear",
  Jt = "linear",
  qt = "srgb",
  Ht = 7680,
  Xt = 7681,
  Yt = 7682,
  Gt = 7683,
  Zt = 34055,
  $t = 34056,
  Qt = 5386,
  Kt = 35044,
  te = 35048,
  ee = 35040,
  se = 35045,
  ie = 35049,
  re = 35041,
  ne = 35046,
  ae = 35050,
  oe = 35042,
  he = "300 es",
  le = 2e3,
  ce = 2001,
  ue = {
    COMPUTE: "compute",
    RENDER: "render"
  },
  de = {
    PERSPECTIVE: "perspective",
    LINEAR: "linear",
    FLAT: "flat"
  },
  pe = {
    NORMAL: "normal",
    CENTROID: "centroid",
    SAMPLE: "sample",
    FIRST: "first",
    EITHER: "either"
  },
  me = {
    TEXTURE_COMPARE: "depthTextureCompare"
  },
  ye = {
    NONE: 0,
    SHARED: 1,
    FULL: 2
  },
  ge = {
    Int8Array: Int8Array,
    Uint8Array: Uint8Array,
    Uint8ClampedArray: Uint8ClampedArray,
    Int16Array: Int16Array,
    Uint16Array: Uint16Array,
    Int32Array: Int32Array,
    Uint32Array: Uint32Array,
    Float32Array: Float32Array,
    Float64Array: Float64Array
  };

function fe(t, e) {
  return new ge[t](e)
}

function xe(t) {
  return ArrayBuffer.isView(t) && !(t instanceof DataView)
}

function ve(t) {
  return document.createElementNS("http://www.w3.org/1999/xhtml", t)
}

function be() {
  const t = ve("canvas");
  return t.style.display = "block", t
}
var we = {},
  Me = null;

function Se(t) {
  Me = t
}

function _e() {
  return Me
}

function Ae(...t) {
  const e = "THREE." + t.shift();
  Me ? Me("log", e, ...t) : console.log(e, ...t)
}

function Te(t) {
  const e = t[0];
  if ("string" == typeof e && e.startsWith("TSL:")) {
    const e = t[1];
    e && e.isStackTrace ? t[0] += " " + e.getLocation() : t[1] = 'Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'
  }
  return t
}

function ze(...t) {
  const e = "THREE." + (t = Te(t)).shift();
  if (Me) Me("warn", e, ...t);
  else {
    const s = t[0];
    s && s.isStackTrace ? console.warn(s.getError(e)) : console.warn(e, ...t)
  }
}

function Ce(...t) {
  const e = "THREE." + (t = Te(t)).shift();
  if (Me) Me("error", e, ...t);
  else {
    const s = t[0];
    s && s.isStackTrace ? console.error(s.getError(e)) : console.error(e, ...t)
  }
}

function Ie(...t) {
  const e = t.join(" ");
  e in we || (we[e] = !0, ze(...t))
}

function Be(t, e, s) {
  return new Promise(function(i, r) {
    setTimeout(function n() {
      switch (t.clientWaitSync(e, t.SYNC_FLUSH_COMMANDS_BIT, 0)) {
        case t.WAIT_FAILED:
          r();
          break;
        case t.TIMEOUT_EXPIRED:
          setTimeout(n, s);
          break;
        default:
          i()
      }
    }, s)
  })
}
var ke = {
    0: 1,
    2: 6,
    4: 7,
    3: 5,
    1: 0,
    6: 2,
    7: 4,
    5: 3
  },
  Oe = class {
    addEventListener(t, e) {
      void 0 === this._listeners && (this._listeners = {});
      const s = this._listeners;
      void 0 === s[t] && (s[t] = []), -1 === s[t].indexOf(e) && s[t].push(e)
    }
    hasEventListener(t, e) {
      const s = this._listeners;
      return void 0 !== s && void 0 !== s[t] && -1 !== s[t].indexOf(e)
    }
    removeEventListener(t, e) {
      const s = this._listeners;
      if (void 0 === s) return;
      const i = s[t];
      if (void 0 !== i) {
        const t = i.indexOf(e); - 1 !== t && i.splice(t, 1)
      }
    }
    dispatchEvent(t) {
      const e = this._listeners;
      if (void 0 === e) return;
      const s = e[t.type];
      if (void 0 !== s) {
        t.target = this;
        const e = s.slice(0);
        for (let s = 0, i = e.length; s < i; s++) e[s].call(this, t);
        t.target = null
      }
    }
  },
  Pe = ["00", "01", "02", "03", "04", "05", "06", "07", "08", "09", "0a", "0b", "0c", "0d", "0e", "0f", "10", "11", "12", "13", "14", "15", "16", "17", "18", "19", "1a", "1b", "1c", "1d", "1e", "1f", "20", "21", "22", "23", "24", "25", "26", "27", "28", "29", "2a", "2b", "2c", "2d", "2e", "2f", "30", "31", "32", "33", "34", "35", "36", "37", "38", "39", "3a", "3b", "3c", "3d", "3e", "3f", "40", "41", "42", "43", "44", "45", "46", "47", "48", "49", "4a", "4b", "4c", "4d", "4e", "4f", "50", "51", "52", "53", "54", "55", "56", "57", "58", "59", "5a", "5b", "5c", "5d", "5e", "5f", "60", "61", "62", "63", "64", "65", "66", "67", "68", "69", "6a", "6b", "6c", "6d", "6e", "6f", "70", "71", "72", "73", "74", "75", "76", "77", "78", "79", "7a", "7b", "7c", "7d", "7e", "7f", "80", "81", "82", "83", "84", "85", "86", "87", "88", "89", "8a", "8b", "8c", "8d", "8e", "8f", "90", "91", "92", "93", "94", "95", "96", "97", "98", "99", "9a", "9b", "9c", "9d", "9e", "9f", "a0", "a1", "a2", "a3", "a4", "a5", "a6", "a7", "a8", "a9", "aa", "ab", "ac", "ad", "ae", "af", "b0", "b1", "b2", "b3", "b4", "b5", "b6", "b7", "b8", "b9", "ba", "bb", "bc", "bd", "be", "bf", "c0", "c1", "c2", "c3", "c4", "c5", "c6", "c7", "c8", "c9", "ca", "cb", "cc", "cd", "ce", "cf", "d0", "d1", "d2", "d3", "d4", "d5", "d6", "d7", "d8", "d9", "da", "db", "dc", "dd", "de", "df", "e0", "e1", "e2", "e3", "e4", "e5", "e6", "e7", "e8", "e9", "ea", "eb", "ec", "ed", "ee", "ef", "f0", "f1", "f2", "f3", "f4", "f5", "f6", "f7", "f8", "f9", "fa", "fb", "fc", "fd", "fe", "ff"],
  Re = 1234567,
  Ee = Math.PI / 180,
  Ne = 180 / Math.PI;

function Ve() {
  const t = 4294967295 * Math.random() | 0,
    e = 4294967295 * Math.random() | 0,
    s = 4294967295 * Math.random() | 0,
    i = 4294967295 * Math.random() | 0;
  return (Pe[255 & t] + Pe[t >> 8 & 255] + Pe[t >> 16 & 255] + Pe[t >> 24 & 255] + "-" + Pe[255 & e] + Pe[e >> 8 & 255] + "-" + Pe[e >> 16 & 15 | 64] + Pe[e >> 24 & 255] + "-" + Pe[63 & s | 128] + Pe[s >> 8 & 255] + "-" + Pe[s >> 16 & 255] + Pe[s >> 24 & 255] + Pe[255 & i] + Pe[i >> 8 & 255] + Pe[i >> 16 & 255] + Pe[i >> 24 & 255]).toLowerCase()
}

function Le(t, e, s) {
  return Math.max(e, Math.min(s, t))
}

function Fe(t, e) {
  return (t % e + e) % e
}

function De(t, e, s) {
  return (1 - s) * t + s * e
}

function Ue(t, e) {
  switch (e.constructor) {
    case Float32Array:
      return t;
    case Uint32Array:
      return t / 4294967295;
    case Uint16Array:
      return t / 65535;
    case Uint8Array:
    case Uint8ClampedArray:
      return t / 255;
    case Int32Array:
      return Math.max(t / 2147483647, -1);
    case Int16Array:
      return Math.max(t / 32767, -1);
    case Int8Array:
      return Math.max(t / 127, -1);
    default:
      throw new Error("THREE.MathUtils: Invalid component type.")
  }
}

function je(t, e) {
  switch (e.constructor) {
    case Float32Array:
      return t;
    case Uint32Array:
      return Math.round(4294967295 * t);
    case Uint16Array:
      return Math.round(65535 * t);
    case Uint8Array:
    case Uint8ClampedArray:
      return Math.round(255 * t);
    case Int32Array:
      return Math.round(2147483647 * t);
    case Int16Array:
      return Math.round(32767 * t);
    case Int8Array:
      return Math.round(127 * t);
    default:
      throw new Error("THREE.MathUtils: Invalid component type.")
  }
}
var We = {
  DEG2RAD: Ee,
  RAD2DEG: Ne,
  generateUUID: Ve,
  clamp: Le,
  euclideanModulo: Fe,
  mapLinear: function(t, e, s, i, r) {
    return i + (t - e) * (r - i) / (s - e)
  },
  inverseLerp: function(t, e, s) {
    return t !== e ? (s - t) / (e - t) : 0
  },
  lerp: De,
  damp: function(t, e, s, i) {
    return De(t, e, 1 - Math.exp(-s * i))
  },
  pingpong: function(t, e = 1) {
    return e - Math.abs(Fe(t, 2 * e) - e)
  },
  smoothstep: function(t, e, s) {
    return t <= e ? 0 : t >= s ? 1 : (t = (t - e) / (s - e)) * t * (3 - 2 * t)
  },
  smootherstep: function(t, e, s) {
    return t <= e ? 0 : t >= s ? 1 : (t = (t - e) / (s - e)) * t * t * (t * (6 * t - 15) + 10)
  },
  randInt: function(t, e) {
    return t + Math.floor(Math.random() * (e - t + 1))
  },
  randFloat: function(t, e) {
    return t + Math.random() * (e - t)
  },
  randFloatSpread: function(t) {
    return t * (.5 - Math.random())
  },
  seededRandom: function(t) {
    void 0 !== t && (Re = t);
    let e = Re += 1831565813;
    return e = Math.imul(e ^ e >>> 15, 1 | e), e ^= e + Math.imul(e ^ e >>> 7, 61 | e), ((e ^ e >>> 14) >>> 0) / 4294967296
  },
  degToRad: function(t) {
    return t * Ee
  },
  radToDeg: function(t) {
    return t * Ne
  },
  isPowerOfTwo: function(t) {
    return t > 0 && Number.isInteger(t) && 2 ** Math.round(Math.log2(t)) === t
  },
  ceilPowerOfTwo: function(t) {
    return Math.pow(2, Math.ceil(Math.log(t) / Math.LN2))
  },
  floorPowerOfTwo: function(t) {
    return Math.pow(2, Math.floor(Math.log(t) / Math.LN2))
  },
  setQuaternionFromProperEuler: function(t, e, s, i, r) {
    const n = Math.cos,
      a = Math.sin,
      o = n(s / 2),
      h = a(s / 2),
      l = n((e + i) / 2),
      c = a((e + i) / 2),
      u = n((e - i) / 2),
      d = a((e - i) / 2),
      p = n((i - e) / 2),
      m = a((i - e) / 2);
    switch (r) {
      case "XYX":
        t.set(o * c, h * u, h * d, o * l);
        break;
      case "YZY":
        t.set(h * d, o * c, h * u, o * l);
        break;
      case "ZXZ":
        t.set(h * u, h * d, o * c, o * l);
        break;
      case "XZX":
        t.set(o * c, h * m, h * p, o * l);
        break;
      case "YXY":
        t.set(h * p, o * c, h * m, o * l);
        break;
      case "ZYZ":
        t.set(h * m, h * p, o * c, o * l);
        break;
      default:
        ze("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: " + r)
    }
  },
  normalize: je,
  denormalize: Ue
};
t = Symbol.iterator;
var Je = class {
  constructor(t = 0, e = 0) {
    this.x = t, this.y = e
  }
  get width() {
    return this.x
  }
  set width(t) {
    this.x = t
  }
  get height() {
    return this.y
  }
  set height(t) {
    this.y = t
  }
  set(t, e) {
    return this.x = t, this.y = e, this
  }
  setScalar(t) {
    return this.x = t, this.y = t, this
  }
  setX(t) {
    return this.x = t, this
  }
  setY(t) {
    return this.y = t, this
  }
  setComponent(t, e) {
    switch (t) {
      case 0:
        this.x = e;
        break;
      case 1:
        this.y = e;
        break;
      default:
        throw new Error("THREE.Vector2: index is out of range: " + t)
    }
    return this
  }
  getComponent(t) {
    switch (t) {
      case 0:
        return this.x;
      case 1:
        return this.y;
      default:
        throw new Error("THREE.Vector2: index is out of range: " + t)
    }
  }
  clone() {
    return new this.constructor(this.x, this.y)
  }
  copy(t) {
    return this.x = t.x, this.y = t.y, this
  }
  add(t) {
    return this.x += t.x, this.y += t.y, this
  }
  addScalar(t) {
    return this.x += t, this.y += t, this
  }
  addVectors(t, e) {
    return this.x = t.x + e.x, this.y = t.y + e.y, this
  }
  addScaledVector(t, e) {
    return this.x += t.x * e, this.y += t.y * e, this
  }
  sub(t) {
    return this.x -= t.x, this.y -= t.y, this
  }
  subScalar(t) {
    return this.x -= t, this.y -= t, this
  }
  subVectors(t, e) {
    return this.x = t.x - e.x, this.y = t.y - e.y, this
  }
  multiply(t) {
    return this.x *= t.x, this.y *= t.y, this
  }
  multiplyScalar(t) {
    return this.x *= t, this.y *= t, this
  }
  divide(t) {
    return this.x /= t.x, this.y /= t.y, this
  }
  divideScalar(t) {
    return this.multiplyScalar(1 / t)
  }
  applyMatrix3(t) {
    const e = this.x,
      s = this.y,
      i = t.elements;
    return this.x = i[0] * e + i[3] * s + i[6], this.y = i[1] * e + i[4] * s + i[7], this
  }
  min(t) {
    return this.x = Math.min(this.x, t.x), this.y = Math.min(this.y, t.y), this
  }
  max(t) {
    return this.x = Math.max(this.x, t.x), this.y = Math.max(this.y, t.y), this
  }
  clamp(t, e) {
    return this.x = Le(this.x, t.x, e.x), this.y = Le(this.y, t.y, e.y), this
  }
  clampScalar(t, e) {
    return this.x = Le(this.x, t, e), this.y = Le(this.y, t, e), this
  }
  clampLength(t, e) {
    const s = this.length();
    return this.divideScalar(s || 1).multiplyScalar(Le(s, t, e))
  }
  floor() {
    return this.x = Math.floor(this.x), this.y = Math.floor(this.y), this
  }
  ceil() {
    return this.x = Math.ceil(this.x), this.y = Math.ceil(this.y), this
  }
  round() {
    return this.x = Math.round(this.x), this.y = Math.round(this.y), this
  }
  roundToZero() {
    return this.x = Math.trunc(this.x), this.y = Math.trunc(this.y), this
  }
  negate() {
    return this.x = -this.x, this.y = -this.y, this
  }
  dot(t) {
    return this.x * t.x + this.y * t.y
  }
  cross(t) {
    return this.x * t.y - this.y * t.x
  }
  lengthSq() {
    return this.x * this.x + this.y * this.y
  }
  length() {
    return Math.sqrt(this.x * this.x + this.y * this.y)
  }
  manhattanLength() {
    return Math.abs(this.x) + Math.abs(this.y)
  }
  normalize() {
    return this.divideScalar(this.length() || 1)
  }
  angle() {
    return Math.atan2(-this.y, -this.x) + Math.PI
  }
  angleTo(t) {
    const e = Math.sqrt(this.lengthSq() * t.lengthSq());
    if (0 === e) return Math.PI / 2;
    const s = this.dot(t) / e;
    return Math.acos(Le(s, -1, 1))
  }
  distanceTo(t) {
    return Math.sqrt(this.distanceToSquared(t))
  }
  distanceToSquared(t) {
    const e = this.x - t.x,
      s = this.y - t.y;
    return e * e + s * s
  }
  manhattanDistanceTo(t) {
    return Math.abs(this.x - t.x) + Math.abs(this.y - t.y)
  }
  setLength(t) {
    return this.normalize().multiplyScalar(t)
  }
  lerp(t, e) {
    return this.x += (t.x - this.x) * e, this.y += (t.y - this.y) * e, this
  }
  lerpVectors(t, e, s) {
    return this.x = t.x + (e.x - t.x) * s, this.y = t.y + (e.y - t.y) * s, this
  }
  equals(t) {
    return t.x === this.x && t.y === this.y
  }
  fromArray(t, e = 0) {
    return this.x = t[e], this.y = t[e + 1], this
  }
  toArray(t = [], e = 0) {
    return t[e] = this.x, t[e + 1] = this.y, t
  }
  fromBufferAttribute(t, e) {
    return this.x = t.getX(e), this.y = t.getY(e), this
  }
  rotateAround(t, e) {
    const s = Math.cos(e),
      i = Math.sin(e),
      r = this.x - t.x,
      n = this.y - t.y;
    return this.x = r * s - n * i + t.x, this.y = r * i + n * s + t.y, this
  }
  random() {
    return this.x = Math.random(), this.y = Math.random(), this
  }*[t]() {
    yield this.x, yield this.y
  }
};
Je.prototype.isVector2 = !0;
var qe = class {
  constructor(t = 0, e = 0, s = 0, i = 1) {
    this.isQuaternion = !0, this._x = t, this._y = e, this._z = s, this._w = i
  }
  static slerpFlat(t, e, s, i, r, n, a) {
    let o = s[i + 0],
      h = s[i + 1],
      l = s[i + 2],
      c = s[i + 3],
      u = r[n + 0],
      d = r[n + 1],
      p = r[n + 2],
      m = r[n + 3];
    if (c !== m || o !== u || h !== d || l !== p) {
      let t = o * u + h * d + l * p + c * m;
      t < 0 && (u = -u, d = -d, p = -p, m = -m, t = -t);
      let e = 1 - a;
      if (t < .9995) {
        const s = Math.acos(t),
          i = Math.sin(s);
        e = Math.sin(e * s) / i, o = o * e + u * (a = Math.sin(a * s) / i), h = h * e + d * a, l = l * e + p * a, c = c * e + m * a
      } else {
        o = o * e + u * a, h = h * e + d * a, l = l * e + p * a, c = c * e + m * a;
        const t = 1 / Math.sqrt(o * o + h * h + l * l + c * c);
        o *= t, h *= t, l *= t, c *= t
      }
    }
    t[e] = o, t[e + 1] = h, t[e + 2] = l, t[e + 3] = c
  }
  static multiplyQuaternionsFlat(t, e, s, i, r, n) {
    const a = s[i],
      o = s[i + 1],
      h = s[i + 2],
      l = s[i + 3],
      c = r[n],
      u = r[n + 1],
      d = r[n + 2],
      p = r[n + 3];
    return t[e] = a * p + l * c + o * d - h * u, t[e + 1] = o * p + l * u + h * c - a * d, t[e + 2] = h * p + l * d + a * u - o * c, t[e + 3] = l * p - a * c - o * u - h * d, t
  }
  get x() {
    return this._x
  }
  set x(t) {
    this._x = t, this._onChangeCallback()
  }
  get y() {
    return this._y
  }
  set y(t) {
    this._y = t, this._onChangeCallback()
  }
  get z() {
    return this._z
  }
  set z(t) {
    this._z = t, this._onChangeCallback()
  }
  get w() {
    return this._w
  }
  set w(t) {
    this._w = t, this._onChangeCallback()
  }
  set(t, e, s, i) {
    return this._x = t, this._y = e, this._z = s, this._w = i, this._onChangeCallback(), this
  }
  clone() {
    return new this.constructor(this._x, this._y, this._z, this._w)
  }
  copy(t) {
    return this._x = t.x, this._y = t.y, this._z = t.z, this._w = t.w, this._onChangeCallback(), this
  }
  setFromEuler(t, e = !0) {
    const s = t._x,
      i = t._y,
      r = t._z,
      n = t._order,
      a = Math.cos,
      o = Math.sin,
      h = a(s / 2),
      l = a(i / 2),
      c = a(r / 2),
      u = o(s / 2),
      d = o(i / 2),
      p = o(r / 2);
    switch (n) {
      case "XYZ":
        this._x = u * l * c + h * d * p, this._y = h * d * c - u * l * p, this._z = h * l * p + u * d * c, this._w = h * l * c - u * d * p;
        break;
      case "YXZ":
        this._x = u * l * c + h * d * p, this._y = h * d * c - u * l * p, this._z = h * l * p - u * d * c, this._w = h * l * c + u * d * p;
        break;
      case "ZXY":
        this._x = u * l * c - h * d * p, this._y = h * d * c + u * l * p, this._z = h * l * p + u * d * c, this._w = h * l * c - u * d * p;
        break;
      case "ZYX":
        this._x = u * l * c - h * d * p, this._y = h * d * c + u * l * p, this._z = h * l * p - u * d * c, this._w = h * l * c + u * d * p;
        break;
      case "YZX":
        this._x = u * l * c + h * d * p, this._y = h * d * c + u * l * p, this._z = h * l * p - u * d * c, this._w = h * l * c - u * d * p;
        break;
      case "XZY":
        this._x = u * l * c - h * d * p, this._y = h * d * c - u * l * p, this._z = h * l * p + u * d * c, this._w = h * l * c + u * d * p;
        break;
      default:
        ze("Quaternion: .setFromEuler() encountered an unknown order: " + n)
    }
    return !0 === e && this._onChangeCallback(), this
  }
  setFromAxisAngle(t, e) {
    const s = e / 2,
      i = Math.sin(s);
    return this._x = t.x * i, this._y = t.y * i, this._z = t.z * i, this._w = Math.cos(s), this._onChangeCallback(), this
  }
  setFromRotationMatrix(t) {
    const e = t.elements,
      s = e[0],
      i = e[4],
      r = e[8],
      n = e[1],
      a = e[5],
      o = e[9],
      h = e[2],
      l = e[6],
      c = e[10],
      u = s + a + c;
    if (u > 0) {
      const t = .5 / Math.sqrt(u + 1);
      this._w = .25 / t, this._x = (l - o) * t, this._y = (r - h) * t, this._z = (n - i) * t
    } else if (s > a && s > c) {
      const t = 2 * Math.sqrt(1 + s - a - c);
      this._w = (l - o) / t, this._x = .25 * t, this._y = (i + n) / t, this._z = (r + h) / t
    } else if (a > c) {
      const t = 2 * Math.sqrt(1 + a - s - c);
      this._w = (r - h) / t, this._x = (i + n) / t, this._y = .25 * t, this._z = (o + l) / t
    } else {
      const t = 2 * Math.sqrt(1 + c - s - a);
      this._w = (n - i) / t, this._x = (r + h) / t, this._y = (o + l) / t, this._z = .25 * t
    }
    return this._onChangeCallback(), this
  }
  setFromUnitVectors(t, e) {
    let s = t.dot(e) + 1;
    return s < 1e-8 ? (s = 0, Math.abs(t.x) > Math.abs(t.z) ? (this._x = -t.y, this._y = t.x, this._z = 0, this._w = s) : (this._x = 0, this._y = -t.z, this._z = t.y, this._w = s)) : (this._x = t.y * e.z - t.z * e.y, this._y = t.z * e.x - t.x * e.z, this._z = t.x * e.y - t.y * e.x, this._w = s), this.normalize()
  }
  angleTo(t) {
    return 2 * Math.acos(Math.abs(Le(this.dot(t), -1, 1)))
  }
  rotateTowards(t, e) {
    const s = this.angleTo(t);
    if (0 === s) return this;
    const i = Math.min(1, e / s);
    return this.slerp(t, i), this
  }
  identity() {
    return this.set(0, 0, 0, 1)
  }
  invert() {
    return this.conjugate()
  }
  conjugate() {
    return this._x *= -1, this._y *= -1, this._z *= -1, this._onChangeCallback(), this
  }
  dot(t) {
    return this._x * t._x + this._y * t._y + this._z * t._z + this._w * t._w
  }
  lengthSq() {
    return this._x * this._x + this._y * this._y + this._z * this._z + this._w * this._w
  }
  length() {
    return Math.sqrt(this._x * this._x + this._y * this._y + this._z * this._z + this._w * this._w)
  }
  normalize() {
    let t = this.length();
    return 0 === t ? (this._x = 0, this._y = 0, this._z = 0, this._w = 1) : (t = 1 / t, this._x = this._x * t, this._y = this._y * t, this._z = this._z * t, this._w = this._w * t), this._onChangeCallback(), this
  }
  multiply(t) {
    return this.multiplyQuaternions(this, t)
  }
  premultiply(t) {
    return this.multiplyQuaternions(t, this)
  }
  multiplyQuaternions(t, e) {
    const s = t._x,
      i = t._y,
      r = t._z,
      n = t._w,
      a = e._x,
      o = e._y,
      h = e._z,
      l = e._w;
    return this._x = s * l + n * a + i * h - r * o, this._y = i * l + n * o + r * a - s * h, this._z = r * l + n * h + s * o - i * a, this._w = n * l - s * a - i * o - r * h, this._onChangeCallback(), this
  }
  slerp(t, e) {
    let s = t._x,
      i = t._y,
      r = t._z,
      n = t._w,
      a = this.dot(t);
    a < 0 && (s = -s, i = -i, r = -r, n = -n, a = -a);
    let o = 1 - e;
    if (a < .9995) {
      const t = Math.acos(a),
        h = Math.sin(t);
      o = Math.sin(o * t) / h, e = Math.sin(e * t) / h, this._x = this._x * o + s * e, this._y = this._y * o + i * e, this._z = this._z * o + r * e, this._w = this._w * o + n * e, this._onChangeCallback()
    } else this._x = this._x * o + s * e, this._y = this._y * o + i * e, this._z = this._z * o + r * e, this._w = this._w * o + n * e, this.normalize();
    return this
  }
  slerpQuaternions(t, e, s) {
    return this.copy(t).slerp(e, s)
  }
  random() {
    const t = 2 * Math.PI * Math.random(),
      e = 2 * Math.PI * Math.random(),
      s = Math.random(),
      i = Math.sqrt(1 - s),
      r = Math.sqrt(s);
    return this.set(i * Math.sin(t), i * Math.cos(t), r * Math.sin(e), r * Math.cos(e))
  }
  equals(t) {
    return t._x === this._x && t._y === this._y && t._z === this._z && t._w === this._w
  }
  fromArray(t, e = 0) {
    return this._x = t[e], this._y = t[e + 1], this._z = t[e + 2], this._w = t[e + 3], this._onChangeCallback(), this
  }
  toArray(t = [], e = 0) {
    return t[e] = this._x, t[e + 1] = this._y, t[e + 2] = this._z, t[e + 3] = this._w, t
  }
  fromBufferAttribute(t, e) {
    return this._x = t.getX(e), this._y = t.getY(e), this._z = t.getZ(e), this._w = t.getW(e), this._onChangeCallback(), this
  }
  toJSON() {
    return this.toArray()
  }
  _onChange(t) {
    return this._onChangeCallback = t, this
  }
  _onChangeCallback() {}*[Symbol.iterator]() {
    yield this._x, yield this._y, yield this._z, yield this._w
  }
};
e = Symbol.iterator;
var He = class {
  constructor(t = 0, e = 0, s = 0) {
    this.x = t, this.y = e, this.z = s
  }
  set(t, e, s) {
    return void 0 === s && (s = this.z), this.x = t, this.y = e, this.z = s, this
  }
  setScalar(t) {
    return this.x = t, this.y = t, this.z = t, this
  }
  setX(t) {
    return this.x = t, this
  }
  setY(t) {
    return this.y = t, this
  }
  setZ(t) {
    return this.z = t, this
  }
  setComponent(t, e) {
    switch (t) {
      case 0:
        this.x = e;
        break;
      case 1:
        this.y = e;
        break;
      case 2:
        this.z = e;
        break;
      default:
        throw new Error("THREE.Vector3: index is out of range: " + t)
    }
    return this
  }
  getComponent(t) {
    switch (t) {
      case 0:
        return this.x;
      case 1:
        return this.y;
      case 2:
        return this.z;
      default:
        throw new Error("THREE.Vector3: index is out of range: " + t)
    }
  }
  clone() {
    return new this.constructor(this.x, this.y, this.z)
  }
  copy(t) {
    return this.x = t.x, this.y = t.y, this.z = t.z, this
  }
  add(t) {
    return this.x += t.x, this.y += t.y, this.z += t.z, this
  }
  addScalar(t) {
    return this.x += t, this.y += t, this.z += t, this
  }
  addVectors(t, e) {
    return this.x = t.x + e.x, this.y = t.y + e.y, this.z = t.z + e.z, this
  }
  addScaledVector(t, e) {
    return this.x += t.x * e, this.y += t.y * e, this.z += t.z * e, this
  }
  sub(t) {
    return this.x -= t.x, this.y -= t.y, this.z -= t.z, this
  }
  subScalar(t) {
    return this.x -= t, this.y -= t, this.z -= t, this
  }
  subVectors(t, e) {
    return this.x = t.x - e.x, this.y = t.y - e.y, this.z = t.z - e.z, this
  }
  multiply(t) {
    return this.x *= t.x, this.y *= t.y, this.z *= t.z, this
  }
  multiplyScalar(t) {
    return this.x *= t, this.y *= t, this.z *= t, this
  }
  multiplyVectors(t, e) {
    return this.x = t.x * e.x, this.y = t.y * e.y, this.z = t.z * e.z, this
  }
  applyEuler(t) {
    return this.applyQuaternion(Ye.setFromEuler(t))
  }
  applyAxisAngle(t, e) {
    return this.applyQuaternion(Ye.setFromAxisAngle(t, e))
  }
  applyMatrix3(t) {
    const e = this.x,
      s = this.y,
      i = this.z,
      r = t.elements;
    return this.x = r[0] * e + r[3] * s + r[6] * i, this.y = r[1] * e + r[4] * s + r[7] * i, this.z = r[2] * e + r[5] * s + r[8] * i, this
  }
  applyNormalMatrix(t) {
    return this.applyMatrix3(t).normalize()
  }
  applyMatrix4(t) {
    const e = this.x,
      s = this.y,
      i = this.z,
      r = t.elements,
      n = 1 / (r[3] * e + r[7] * s + r[11] * i + r[15]);
    return this.x = (r[0] * e + r[4] * s + r[8] * i + r[12]) * n, this.y = (r[1] * e + r[5] * s + r[9] * i + r[13]) * n, this.z = (r[2] * e + r[6] * s + r[10] * i + r[14]) * n, this
  }
  applyQuaternion(t) {
    const e = this.x,
      s = this.y,
      i = this.z,
      r = t.x,
      n = t.y,
      a = t.z,
      o = t.w,
      h = 2 * (n * i - a * s),
      l = 2 * (a * e - r * i),
      c = 2 * (r * s - n * e);
    return this.x = e + o * h + n * c - a * l, this.y = s + o * l + a * h - r * c, this.z = i + o * c + r * l - n * h, this
  }
  project(t) {
    return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)
  }
  unproject(t) {
    return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)
  }
  transformDirection(t) {
    const e = this.x,
      s = this.y,
      i = this.z,
      r = t.elements;
    return this.x = r[0] * e + r[4] * s + r[8] * i, this.y = r[1] * e + r[5] * s + r[9] * i, this.z = r[2] * e + r[6] * s + r[10] * i, this.normalize()
  }
  divide(t) {
    return this.x /= t.x, this.y /= t.y, this.z /= t.z, this
  }
  divideScalar(t) {
    return this.multiplyScalar(1 / t)
  }
  min(t) {
    return this.x = Math.min(this.x, t.x), this.y = Math.min(this.y, t.y), this.z = Math.min(this.z, t.z), this
  }
  max(t) {
    return this.x = Math.max(this.x, t.x), this.y = Math.max(this.y, t.y), this.z = Math.max(this.z, t.z), this
  }
  clamp(t, e) {
    return this.x = Le(this.x, t.x, e.x), this.y = Le(this.y, t.y, e.y), this.z = Le(this.z, t.z, e.z), this
  }
  clampScalar(t, e) {
    return this.x = Le(this.x, t, e), this.y = Le(this.y, t, e), this.z = Le(this.z, t, e), this
  }
  clampLength(t, e) {
    const s = this.length();
    return this.divideScalar(s || 1).multiplyScalar(Le(s, t, e))
  }
  floor() {
    return this.x = Math.floor(this.x), this.y = Math.floor(this.y), this.z = Math.floor(this.z), this
  }
  ceil() {
    return this.x = Math.ceil(this.x), this.y = Math.ceil(this.y), this.z = Math.ceil(this.z), this
  }
  round() {
    return this.x = Math.round(this.x), this.y = Math.round(this.y), this.z = Math.round(this.z), this
  }
  roundToZero() {
    return this.x = Math.trunc(this.x), this.y = Math.trunc(this.y), this.z = Math.trunc(this.z), this
  }
  negate() {
    return this.x = -this.x, this.y = -this.y, this.z = -this.z, this
  }
  dot(t) {
    return this.x * t.x + this.y * t.y + this.z * t.z
  }
  lengthSq() {
    return this.x * this.x + this.y * this.y + this.z * this.z
  }
  length() {
    return Math.sqrt(this.x * this.x + this.y * this.y + this.z * this.z)
  }
  manhattanLength() {
    return Math.abs(this.x) + Math.abs(this.y) + Math.abs(this.z)
  }
  normalize() {
    return this.divideScalar(this.length() || 1)
  }
  setLength(t) {
    return this.normalize().multiplyScalar(t)
  }
  lerp(t, e) {
    return this.x += (t.x - this.x) * e, this.y += (t.y - this.y) * e, this.z += (t.z - this.z) * e, this
  }
  lerpVectors(t, e, s) {
    return this.x = t.x + (e.x - t.x) * s, this.y = t.y + (e.y - t.y) * s, this.z = t.z + (e.z - t.z) * s, this
  }
  cross(t) {
    return this.crossVectors(this, t)
  }
  crossVectors(t, e) {
    const s = t.x,
      i = t.y,
      r = t.z,
      n = e.x,
      a = e.y,
      o = e.z;
    return this.x = i * o - r * a, this.y = r * n - s * o, this.z = s * a - i * n, this
  }
  projectOnVector(t) {
    const e = t.lengthSq();
    if (0 === e) return this.set(0, 0, 0);
    const s = t.dot(this) / e;
    return this.copy(t).multiplyScalar(s)
  }
  projectOnPlane(t) {
    return Xe.copy(this).projectOnVector(t), this.sub(Xe)
  }
  reflect(t) {
    return this.sub(Xe.copy(t).multiplyScalar(2 * this.dot(t)))
  }
  angleTo(t) {
    const e = Math.sqrt(this.lengthSq() * t.lengthSq());
    if (0 === e) return Math.PI / 2;
    const s = this.dot(t) / e;
    return Math.acos(Le(s, -1, 1))
  }
  distanceTo(t) {
    return Math.sqrt(this.distanceToSquared(t))
  }
  distanceToSquared(t) {
    const e = this.x - t.x,
      s = this.y - t.y,
      i = this.z - t.z;
    return e * e + s * s + i * i
  }
  manhattanDistanceTo(t) {
    return Math.abs(this.x - t.x) + Math.abs(this.y - t.y) + Math.abs(this.z - t.z)
  }
  setFromSpherical(t) {
    return this.setFromSphericalCoords(t.radius, t.phi, t.theta)
  }
  setFromSphericalCoords(t, e, s) {
    const i = Math.sin(e) * t;
    return this.x = i * Math.sin(s), this.y = Math.cos(e) * t, this.z = i * Math.cos(s), this
  }
  setFromCylindrical(t) {
    return this.setFromCylindricalCoords(t.radius, t.theta, t.y)
  }
  setFromCylindricalCoords(t, e, s) {
    return this.x = t * Math.sin(e), this.y = s, this.z = t * Math.cos(e), this
  }
  setFromMatrixPosition(t) {
    const e = t.elements;
    return this.x = e[12], this.y = e[13], this.z = e[14], this
  }
  setFromMatrixScale(t) {
    const e = this.setFromMatrixColumn(t, 0).length(),
      s = this.setFromMatrixColumn(t, 1).length(),
      i = this.setFromMatrixColumn(t, 2).length();
    return this.x = e, this.y = s, this.z = i, this
  }
  setFromMatrixColumn(t, e) {
    return this.fromArray(t.elements, 4 * e)
  }
  setFromMatrix3Column(t, e) {
    return this.fromArray(t.elements, 3 * e)
  }
  setFromEuler(t) {
    return this.x = t._x, this.y = t._y, this.z = t._z, this
  }
  setFromColor(t) {
    return this.x = t.r, this.y = t.g, this.z = t.b, this
  }
  equals(t) {
    return t.x === this.x && t.y === this.y && t.z === this.z
  }
  fromArray(t, e = 0) {
    return this.x = t[e], this.y = t[e + 1], this.z = t[e + 2], this
  }
  toArray(t = [], e = 0) {
    return t[e] = this.x, t[e + 1] = this.y, t[e + 2] = this.z, t
  }
  fromBufferAttribute(t, e) {
    return this.x = t.getX(e), this.y = t.getY(e), this.z = t.getZ(e), this
  }
  random() {
    return this.x = Math.random(), this.y = Math.random(), this.z = Math.random(), this
  }
  randomDirection() {
    const t = Math.random() * Math.PI * 2,
      e = 2 * Math.random() - 1,
      s = Math.sqrt(1 - e * e);
    return this.x = s * Math.cos(t), this.y = e, this.z = s * Math.sin(t), this
  }*[e]() {
    yield this.x, yield this.y, yield this.z
  }
};
He.prototype.isVector3 = !0;
var Xe = new He,
  Ye = new qe,
  Ge = class {
    constructor(t, e, s, i, r, n, a, o, h) {
      this.elements = [1, 0, 0, 0, 1, 0, 0, 0, 1], void 0 !== t && this.set(t, e, s, i, r, n, a, o, h)
    }
    set(t, e, s, i, r, n, a, o, h) {
      const l = this.elements;
      return l[0] = t, l[1] = i, l[2] = a, l[3] = e, l[4] = r, l[5] = o, l[6] = s, l[7] = n, l[8] = h, this
    }
    identity() {
      return this.set(1, 0, 0, 0, 1, 0, 0, 0, 1), this
    }
    copy(t) {
      const e = this.elements,
        s = t.elements;
      return e[0] = s[0], e[1] = s[1], e[2] = s[2], e[3] = s[3], e[4] = s[4], e[5] = s[5], e[6] = s[6], e[7] = s[7], e[8] = s[8], this
    }
    extractBasis(t, e, s) {
      return t.setFromMatrix3Column(this, 0), e.setFromMatrix3Column(this, 1), s.setFromMatrix3Column(this, 2), this
    }
    setFromMatrix4(t) {
      const e = t.elements;
      return this.set(e[0], e[4], e[8], e[1], e[5], e[9], e[2], e[6], e[10]), this
    }
    multiply(t) {
      return this.multiplyMatrices(this, t)
    }
    premultiply(t) {
      return this.multiplyMatrices(t, this)
    }
    multiplyMatrices(t, e) {
      const s = t.elements,
        i = e.elements,
        r = this.elements,
        n = s[0],
        a = s[3],
        o = s[6],
        h = s[1],
        l = s[4],
        c = s[7],
        u = s[2],
        d = s[5],
        p = s[8],
        m = i[0],
        y = i[3],
        g = i[6],
        f = i[1],
        x = i[4],
        v = i[7],
        b = i[2],
        w = i[5],
        M = i[8];
      return r[0] = n * m + a * f + o * b, r[3] = n * y + a * x + o * w, r[6] = n * g + a * v + o * M, r[1] = h * m + l * f + c * b, r[4] = h * y + l * x + c * w, r[7] = h * g + l * v + c * M, r[2] = u * m + d * f + p * b, r[5] = u * y + d * x + p * w, r[8] = u * g + d * v + p * M, this
    }
    multiplyScalar(t) {
      const e = this.elements;
      return e[0] *= t, e[3] *= t, e[6] *= t, e[1] *= t, e[4] *= t, e[7] *= t, e[2] *= t, e[5] *= t, e[8] *= t, this
    }
    determinant() {
      const t = this.elements,
        e = t[0],
        s = t[1],
        i = t[2],
        r = t[3],
        n = t[4],
        a = t[5],
        o = t[6],
        h = t[7],
        l = t[8];
      return e * n * l - e * a * h - s * r * l + s * a * o + i * r * h - i * n * o
    }
    invert() {
      const t = this.elements,
        e = t[0],
        s = t[1],
        i = t[2],
        r = t[3],
        n = t[4],
        a = t[5],
        o = t[6],
        h = t[7],
        l = t[8],
        c = l * n - a * h,
        u = a * o - l * r,
        d = h * r - n * o,
        p = e * c + s * u + i * d;
      if (0 === p) return this.set(0, 0, 0, 0, 0, 0, 0, 0, 0);
      const m = 1 / p;
      return t[0] = c * m, t[1] = (i * h - l * s) * m, t[2] = (a * s - i * n) * m, t[3] = u * m, t[4] = (l * e - i * o) * m, t[5] = (i * r - a * e) * m, t[6] = d * m, t[7] = (s * o - h * e) * m, t[8] = (n * e - s * r) * m, this
    }
    transpose() {
      let t;
      const e = this.elements;
      return t = e[1], e[1] = e[3], e[3] = t, t = e[2], e[2] = e[6], e[6] = t, t = e[5], e[5] = e[7], e[7] = t, this
    }
    getNormalMatrix(t) {
      return this.setFromMatrix4(t).invert().transpose()
    }
    transposeIntoArray(t) {
      const e = this.elements;
      return t[0] = e[0], t[1] = e[3], t[2] = e[6], t[3] = e[1], t[4] = e[4], t[5] = e[7], t[6] = e[2], t[7] = e[5], t[8] = e[8], this
    }
    setUvTransform(t, e, s, i, r, n, a) {
      const o = Math.cos(r),
        h = Math.sin(r);
      return this.set(s * o, s * h, -s * (o * n + h * a) + n + t, -i * h, i * o, -i * (-h * n + o * a) + a + e, 0, 0, 1), this
    }
    scale(t, e) {
      return Ie("Matrix3: .scale() is deprecated. Use .makeScale() instead."), this.premultiply(Ze.makeScale(t, e)), this
    }
    rotate(t) {
      return Ie("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."), this.premultiply(Ze.makeRotation(-t)), this
    }
    translate(t, e) {
      return Ie("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."), this.premultiply(Ze.makeTranslation(t, e)), this
    }
    makeTranslation(t, e) {
      return t.isVector2 ? this.set(1, 0, t.x, 0, 1, t.y, 0, 0, 1) : this.set(1, 0, t, 0, 1, e, 0, 0, 1), this
    }
    makeRotation(t) {
      const e = Math.cos(t),
        s = Math.sin(t);
      return this.set(e, -s, 0, s, e, 0, 0, 0, 1), this
    }
    makeScale(t, e) {
      return this.set(t, 0, 0, 0, e, 0, 0, 0, 1), this
    }
    equals(t) {
      const e = this.elements,
        s = t.elements;
      for (let i = 0; i < 9; i++)
        if (e[i] !== s[i]) return !1;
      return !0
    }
    fromArray(t, e = 0) {
      for (let s = 0; s < 9; s++) this.elements[s] = t[s + e];
      return this
    }
    toArray(t = [], e = 0) {
      const s = this.elements;
      return t[e] = s[0], t[e + 1] = s[1], t[e + 2] = s[2], t[e + 3] = s[3], t[e + 4] = s[4], t[e + 5] = s[5], t[e + 6] = s[6], t[e + 7] = s[7], t[e + 8] = s[8], t
    }
    clone() {
      return (new this.constructor).fromArray(this.elements)
    }
  };
Ge.prototype.isMatrix3 = !0;
var Ze = new Ge,
  $e = (new Ge).set(.4123908, .3575843, .1804808, .212639, .7151687, .0721923, .0193308, .1191948, .9505322),
  Qe = (new Ge).set(3.2409699, -1.5373832, -.4986108, -.9692436, 1.8759675, .0415551, .0556301, -.203977, 1.0569715);

function Ke() {
  const t = {
      enabled: !0,
      workingColorSpace: Wt,
      spaces: {},
      convert: function(t, e, s) {
        return !1 !== this.enabled && e !== s && e && s ? ("srgb" === this.spaces[e].transfer && (t.r = ss(t.r), t.g = ss(t.g), t.b = ss(t.b)), this.spaces[e].primaries !== this.spaces[s].primaries && (t.applyMatrix3(this.spaces[e].toXYZ), t.applyMatrix3(this.spaces[s].fromXYZ)), "srgb" === this.spaces[s].transfer && (t.r = is(t.r), t.g = is(t.g), t.b = is(t.b)), t) : t
      },
      workingToColorSpace: function(t, e) {
        return this.convert(t, this.workingColorSpace, e)
      },
      colorSpaceToWorking: function(t, e) {
        return this.convert(t, e, this.workingColorSpace)
      },
      getPrimaries: function(t) {
        return this.spaces[t].primaries
      },
      getTransfer: function(t) {
        return "" === t ? Jt : this.spaces[t].transfer
      },
      getToneMappingMode: function(t) {
        return this.spaces[t].outputColorSpaceConfig.toneMappingMode || "standard"
      },
      getLuminanceCoefficients: function(t, e = this.workingColorSpace) {
        return t.fromArray(this.spaces[e].luminanceCoefficients)
      },
      define: function(t) {
        Object.assign(this.spaces, t)
      },
      _getMatrix: function(t, e, s) {
        return t.copy(this.spaces[e].toXYZ).multiply(this.spaces[s].fromXYZ)
      },
      _getDrawingBufferColorSpace: function(t) {
        return this.spaces[t].outputColorSpaceConfig.drawingBufferColorSpace
      },
      _getUnpackColorSpace: function(t = this.workingColorSpace) {
        return this.spaces[t].workingColorSpaceConfig.unpackColorSpace
      },
      fromWorkingColorSpace: function(e, s) {
        return Ie("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."), t.workingToColorSpace(e, s)
      },
      toWorkingColorSpace: function(e, s) {
        return Ie("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."), t.colorSpaceToWorking(e, s)
      }
    },
    e = [.64, .33, .3, .6, .15, .06],
    s = [.2126, .7152, .0722],
    i = [.3127, .329];
  return t.define({
    [Wt]: {
      primaries: e,
      whitePoint: i,
      transfer: Jt,
      toXYZ: $e,
      fromXYZ: Qe,
      luminanceCoefficients: s,
      workingColorSpaceConfig: {
        unpackColorSpace: jt
      },
      outputColorSpaceConfig: {
        drawingBufferColorSpace: jt
      }
    },
    [jt]: {
      primaries: e,
      whitePoint: i,
      transfer: qt,
      toXYZ: $e,
      fromXYZ: Qe,
      luminanceCoefficients: s,
      outputColorSpaceConfig: {
        drawingBufferColorSpace: jt
      }
    }
  }), t
}
var ts, es = Ke();

function ss(t) {
  return t < .04045 ? .0773993808 * t : Math.pow(.9478672986 * t + .0521327014, 2.4)
}

function is(t) {
  return t < .0031308 ? 12.92 * t : 1.055 * Math.pow(t, .41666) - .055
}
var rs = class {
    static getDataURL(t, e = "image/png") {
      if (/^data:/i.test(t.src)) return t.src;
      if ("undefined" == typeof HTMLCanvasElement) return t.src;
      let s;
      if (t instanceof HTMLCanvasElement) s = t;
      else {
        void 0 === ts && (ts = ve("canvas")), ts.width = t.width, ts.height = t.height;
        const e = ts.getContext("2d");
        t instanceof ImageData ? e.putImageData(t, 0, 0) : e.drawImage(t, 0, 0, t.width, t.height), s = ts
      }
      return s.toDataURL(e)
    }
    static sRGBToLinear(t) {
      if ("undefined" != typeof HTMLImageElement && t instanceof HTMLImageElement || "undefined" != typeof HTMLCanvasElement && t instanceof HTMLCanvasElement || "undefined" != typeof ImageBitmap && t instanceof ImageBitmap) {
        const e = ve("canvas");
        e.width = t.width, e.height = t.height;
        const s = e.getContext("2d");
        s.drawImage(t, 0, 0, t.width, t.height);
        const i = s.getImageData(0, 0, t.width, t.height),
          r = i.data;
        for (let t = 0; t < r.length; t++) r[t] = 255 * ss(r[t] / 255);
        return s.putImageData(i, 0, 0), e
      }
      if (t.data) {
        const e = t.data.slice(0);
        for (let t = 0; t < e.length; t++) e[t] = e instanceof Uint8Array || e instanceof Uint8ClampedArray ? Math.floor(255 * ss(e[t] / 255)) : ss(e[t]);
        return {
          data: e,
          width: t.width,
          height: t.height
        }
      }
      return ze("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."), t
    }
  },
  ns = 0,
  as = class {
    constructor(t = null) {
      this.isTextureSource = !0, Object.defineProperty(this, "id", {
        value: ns++
      }), this.uuid = Ve(), this.data = t, this.dataReady = !0, this.version = 0
    }
    getSize(t) {
      const e = this.data;
      return "undefined" != typeof HTMLVideoElement && e instanceof HTMLVideoElement ? t.set(e.videoWidth, e.videoHeight, 0) : "undefined" != typeof VideoFrame && e instanceof VideoFrame ? t.set(e.displayWidth, e.displayHeight, 0) : null !== e ? t.set(e.width, e.height, e.depth || 0) : t.set(0, 0, 0), t
    }
    set needsUpdate(t) {
      !0 === t && this.version++
    }
    toJSON(t) {
      const e = void 0 === t || "string" == typeof t;
      if (!e && void 0 !== t.images[this.uuid]) return t.images[this.uuid];
      const s = {
          uuid: this.uuid,
          url: ""
        },
        i = this.data;
      if (null !== i) {
        let t;
        if (Array.isArray(i)) {
          t = [];
          for (let e = 0, s = i.length; e < s; e++) t.push(os(i[e].isDataTexture ? i[e].image : i[e]))
        } else t = os(i);
        s.url = t
      }
      return e || (t.images[this.uuid] = s), s
    }
  };

function os(t) {
  return "undefined" != typeof HTMLImageElement && t instanceof HTMLImageElement || "undefined" != typeof HTMLCanvasElement && t instanceof HTMLCanvasElement || "undefined" != typeof ImageBitmap && t instanceof ImageBitmap ? rs.getDataURL(t) : t.data ? {
    data: Array.from(t.data),
    width: t.width,
    height: t.height,
    type: t.data.constructor.name
  } : (ze("Texture: Unable to serialize Texture."), {})
}
var hs = class extends as {
    constructor(t = null) {
      Ie('Source: "Source" has been renamed to "TextureSource". Please update your code to use "THREE.TextureSource" instead.'), super(t), this.isSource = !0
    }
  },
  ls = 0,
  cs = new He,
  us = class t extends Oe {
    constructor(e = t.DEFAULT_IMAGE, s = t.DEFAULT_MAPPING, i = 1001, r = 1001, n = 1006, a = 1008, o = 1023, h = 1009, l = t.DEFAULT_ANISOTROPY, c = "") {
      super(), this.isTexture = !0, Object.defineProperty(this, "id", {
        value: ls++
      }), this.uuid = Ve(), this.name = "", this.source = new as(e), this.mipmaps = [], this.mapping = s, this.channel = 0, this.wrapS = i, this.wrapT = r, this.magFilter = n, this.minFilter = a, this.anisotropy = l, this.format = o, this.internalFormat = null, this.type = h, this.offset = new Je(0, 0), this.repeat = new Je(1, 1), this.center = new Je(0, 0), this.rotation = 0, this.matrixAutoUpdate = !0, this.matrix = new Ge, this.generateMipmaps = !0, this.premultiplyAlpha = !1, this.flipY = !0, this.unpackAlignment = 4, this.colorSpace = c, this.userData = {}, this.updateRanges = [], this.version = 0, this.onUpdate = null, this.renderTarget = null, this.isRenderTargetTexture = !1, this.isArrayTexture = !!(e && e.depth && e.depth > 1), this.pmremVersion = 0, this.normalized = !1
    }
    get width() {
      return this.source.getSize(cs).x
    }
    get height() {
      return this.source.getSize(cs).y
    }
    get depth() {
      return this.source.getSize(cs).z
    }
    get image() {
      return this.source.data
    }
    set image(t) {
      this.source.data = t
    }
    updateMatrix() {
      this.matrix.setUvTransform(this.offset.x, this.offset.y, this.repeat.x, this.repeat.y, this.rotation, this.center.x, this.center.y)
    }
    addUpdateRange(t, e) {
      this.updateRanges.push({
        start: t,
        count: e
      })
    }
    clearUpdateRanges() {
      this.updateRanges.length = 0
    }
    clone() {
      return (new this.constructor).copy(this)
    }
    copy(t) {
      return this.name = t.name, this.source = t.source, this.mipmaps = t.mipmaps.slice(0), this.mapping = t.mapping, this.channel = t.channel, this.wrapS = t.wrapS, this.wrapT = t.wrapT, this.magFilter = t.magFilter, this.minFilter = t.minFilter, this.anisotropy = t.anisotropy, this.format = t.format, this.internalFormat = t.internalFormat, this.type = t.type, this.normalized = t.normalized, this.offset.copy(t.offset), this.repeat.copy(t.repeat), this.center.copy(t.center), this.rotation = t.rotation, this.matrixAutoUpdate = t.matrixAutoUpdate, this.matrix.copy(t.matrix), this.generateMipmaps = t.generateMipmaps, this.premultiplyAlpha = t.premultiplyAlpha, this.flipY = t.flipY, this.unpackAlignment = t.unpackAlignment, this.colorSpace = t.colorSpace, this.renderTarget = t.renderTarget, this.isRenderTargetTexture = t.isRenderTargetTexture, this.isArrayTexture = t.isArrayTexture, this.userData = JSON.parse(JSON.stringify(t.userData)), this.needsUpdate = !0, this
    }
    setValues(t) {
      for (const e in t) {
        const s = t[e];
        if (void 0 === s) {
          ze(`Texture.setValues(): parameter '${e}' has value of undefined.`);
          continue
        }
        const i = this[e];
        void 0 !== i ? i && s && i.isVector2 && s.isVector2 || i && s && i.isVector3 && s.isVector3 || i && s && i.isMatrix3 && s.isMatrix3 ? i.copy(s) : this[e] = s : ze(`Texture.setValues(): property '${e}' does not exist.`)
      }
    }
    toJSON(t) {
      const e = void 0 === t || "string" == typeof t;
      if (!e && void 0 !== t.textures[this.uuid]) return t.textures[this.uuid];
      const s = {
        metadata: {
          version: 4.7,
          type: "Texture",
          generator: "Texture.toJSON"
        },
        uuid: this.uuid,
        name: this.name,
        image: this.source.toJSON(t).uuid,
        mapping: this.mapping,
        channel: this.channel,
        repeat: [this.repeat.x, this.repeat.y],
        offset: [this.offset.x, this.offset.y],
        center: [this.center.x, this.center.y],
        rotation: this.rotation,
        wrap: [this.wrapS, this.wrapT],
        format: this.format,
        internalFormat: this.internalFormat,
        type: this.type,
        normalized: this.normalized,
        colorSpace: this.colorSpace,
        minFilter: this.minFilter,
        magFilter: this.magFilter,
        anisotropy: this.anisotropy,
        flipY: this.flipY,
        generateMipmaps: this.generateMipmaps,
        premultiplyAlpha: this.premultiplyAlpha,
        unpackAlignment: this.unpackAlignment
      };
      return Object.keys(this.userData).length > 0 && (s.userData = this.userData), e || (t.textures[this.uuid] = s), s
    }
    dispose() {
      this.dispatchEvent({
        type: "dispose"
      })
    }
    transformUv(t) {
      if (300 !== this.mapping) return t;
      if (t.applyMatrix3(this.matrix), t.x < 0 || t.x > 1) switch (this.wrapS) {
        case o:
          t.x = t.x - Math.floor(t.x);
          break;
        case h:
          t.x = t.x < 0 ? 0 : 1;
          break;
        case l:
          t.x = 1 === Math.abs(Math.floor(t.x) % 2) ? Math.ceil(t.x) - t.x : t.x - Math.floor(t.x)
      }
      if (t.y < 0 || t.y > 1) switch (this.wrapT) {
        case o:
          t.y = t.y - Math.floor(t.y);
          break;
        case h:
          t.y = t.y < 0 ? 0 : 1;
          break;
        case l:
          t.y = 1 === Math.abs(Math.floor(t.y) % 2) ? Math.ceil(t.y) - t.y : t.y - Math.floor(t.y)
      }
      return this.flipY && (t.y = 1 - t.y), t
    }
    set needsUpdate(t) {
      !0 === t && (this.version++, this.source.needsUpdate = !0)
    }
    set needsPMREMUpdate(t) {
      !0 === t && this.pmremVersion++
    }
  };
us.DEFAULT_IMAGE = null, us.DEFAULT_MAPPING = 300, us.DEFAULT_ANISOTROPY = 1, s = Symbol.iterator;
var ds = class {
  constructor(t = 0, e = 0, s = 0, i = 1) {
    this.x = t, this.y = e, this.z = s, this.w = i
  }
  get width() {
    return this.z
  }
  set width(t) {
    this.z = t
  }
  get height() {
    return this.w
  }
  set height(t) {
    this.w = t
  }
  set(t, e, s, i) {
    return this.x = t, this.y = e, this.z = s, this.w = i, this
  }
  setScalar(t) {
    return this.x = t, this.y = t, this.z = t, this.w = t, this
  }
  setX(t) {
    return this.x = t, this
  }
  setY(t) {
    return this.y = t, this
  }
  setZ(t) {
    return this.z = t, this
  }
  setW(t) {
    return this.w = t, this
  }
  setComponent(t, e) {
    switch (t) {
      case 0:
        this.x = e;
        break;
      case 1:
        this.y = e;
        break;
      case 2:
        this.z = e;
        break;
      case 3:
        this.w = e;
        break;
      default:
        throw new Error("THREE.Vector4: index is out of range: " + t)
    }
    return this
  }
  getComponent(t) {
    switch (t) {
      case 0:
        return this.x;
      case 1:
        return this.y;
      case 2:
        return this.z;
      case 3:
        return this.w;
      default:
        throw new Error("THREE.Vector4: index is out of range: " + t)
    }
  }
  clone() {
    return new this.constructor(this.x, this.y, this.z, this.w)
  }
  copy(t) {
    return this.x = t.x, this.y = t.y, this.z = t.z, this.w = void 0 !== t.w ? t.w : 1, this
  }
  add(t) {
    return this.x += t.x, this.y += t.y, this.z += t.z, this.w += t.w, this
  }
  addScalar(t) {
    return this.x += t, this.y += t, this.z += t, this.w += t, this
  }
  addVectors(t, e) {
    return this.x = t.x + e.x, this.y = t.y + e.y, this.z = t.z + e.z, this.w = t.w + e.w, this
  }
  addScaledVector(t, e) {
    return this.x += t.x * e, this.y += t.y * e, this.z += t.z * e, this.w += t.w * e, this
  }
  sub(t) {
    return this.x -= t.x, this.y -= t.y, this.z -= t.z, this.w -= t.w, this
  }
  subScalar(t) {
    return this.x -= t, this.y -= t, this.z -= t, this.w -= t, this
  }
  subVectors(t, e) {
    return this.x = t.x - e.x, this.y = t.y - e.y, this.z = t.z - e.z, this.w = t.w - e.w, this
  }
  multiply(t) {
    return this.x *= t.x, this.y *= t.y, this.z *= t.z, this.w *= t.w, this
  }
  multiplyScalar(t) {
    return this.x *= t, this.y *= t, this.z *= t, this.w *= t, this
  }
  applyMatrix4(t) {
    const e = this.x,
      s = this.y,
      i = this.z,
      r = this.w,
      n = t.elements;
    return this.x = n[0] * e + n[4] * s + n[8] * i + n[12] * r, this.y = n[1] * e + n[5] * s + n[9] * i + n[13] * r, this.z = n[2] * e + n[6] * s + n[10] * i + n[14] * r, this.w = n[3] * e + n[7] * s + n[11] * i + n[15] * r, this
  }
  divide(t) {
    return this.x /= t.x, this.y /= t.y, this.z /= t.z, this.w /= t.w, this
  }
  divideScalar(t) {
    return this.multiplyScalar(1 / t)
  }
  setAxisAngleFromQuaternion(t) {
    this.w = 2 * Math.acos(t.w);
    const e = Math.sqrt(1 - t.w * t.w);
    return e < 1e-4 ? (this.x = 1, this.y = 0, this.z = 0) : (this.x = t.x / e, this.y = t.y / e, this.z = t.z / e), this
  }
  setAxisAngleFromRotationMatrix(t) {
    let e, s, i, r;
    const n = .01,
      a = .1,
      o = t.elements,
      h = o[0],
      l = o[4],
      c = o[8],
      u = o[1],
      d = o[5],
      p = o[9],
      m = o[2],
      y = o[6],
      g = o[10];
    if (Math.abs(l - u) < n && Math.abs(c - m) < n && Math.abs(p - y) < n) {
      if (Math.abs(l + u) < a && Math.abs(c + m) < a && Math.abs(p + y) < a && Math.abs(h + d + g - 3) < a) return this.set(1, 0, 0, 0), this;
      e = Math.PI;
      const t = (h + 1) / 2,
        o = (d + 1) / 2,
        f = (g + 1) / 2,
        x = (l + u) / 4,
        v = (c + m) / 4,
        b = (p + y) / 4;
      return t > o && t > f ? t < n ? (s = 0, i = .707106781, r = .707106781) : (s = Math.sqrt(t), i = x / s, r = v / s) : o > f ? o < n ? (s = .707106781, i = 0, r = .707106781) : (i = Math.sqrt(o), s = x / i, r = b / i) : f < n ? (s = .707106781, i = .707106781, r = 0) : (r = Math.sqrt(f), s = v / r, i = b / r), this.set(s, i, r, e), this
    }
    let f = Math.sqrt((y - p) * (y - p) + (c - m) * (c - m) + (u - l) * (u - l));
    return Math.abs(f) < .001 && (f = 1), this.x = (y - p) / f, this.y = (c - m) / f, this.z = (u - l) / f, this.w = Math.acos((h + d + g - 1) / 2), this
  }
  setFromMatrixPosition(t) {
    const e = t.elements;
    return this.x = e[12], this.y = e[13], this.z = e[14], this.w = e[15], this
  }
  min(t) {
    return this.x = Math.min(this.x, t.x), this.y = Math.min(this.y, t.y), this.z = Math.min(this.z, t.z), this.w = Math.min(this.w, t.w), this
  }
  max(t) {
    return this.x = Math.max(this.x, t.x), this.y = Math.max(this.y, t.y), this.z = Math.max(this.z, t.z), this.w = Math.max(this.w, t.w), this
  }
  clamp(t, e) {
    return this.x = Le(this.x, t.x, e.x), this.y = Le(this.y, t.y, e.y), this.z = Le(this.z, t.z, e.z), this.w = Le(this.w, t.w, e.w), this
  }
  clampScalar(t, e) {
    return this.x = Le(this.x, t, e), this.y = Le(this.y, t, e), this.z = Le(this.z, t, e), this.w = Le(this.w, t, e), this
  }
  clampLength(t, e) {
    const s = this.length();
    return this.divideScalar(s || 1).multiplyScalar(Le(s, t, e))
  }
  floor() {
    return this.x = Math.floor(this.x), this.y = Math.floor(this.y), this.z = Math.floor(this.z), this.w = Math.floor(this.w), this
  }
  ceil() {
    return this.x = Math.ceil(this.x), this.y = Math.ceil(this.y), this.z = Math.ceil(this.z), this.w = Math.ceil(this.w), this
  }
  round() {
    return this.x = Math.round(this.x), this.y = Math.round(this.y), this.z = Math.round(this.z), this.w = Math.round(this.w), this
  }
  roundToZero() {
    return this.x = Math.trunc(this.x), this.y = Math.trunc(this.y), this.z = Math.trunc(this.z), this.w = Math.trunc(this.w), this
  }
  negate() {
    return this.x = -this.x, this.y = -this.y, this.z = -this.z, this.w = -this.w, this
  }
  dot(t) {
    return this.x * t.x + this.y * t.y + this.z * t.z + this.w * t.w
  }
  lengthSq() {
    return this.x * this.x + this.y * this.y + this.z * this.z + this.w * this.w
  }
  length() {
    return Math.sqrt(this.x * this.x + this.y * this.y + this.z * this.z + this.w * this.w)
  }
  manhattanLength() {
    return Math.abs(this.x) + Math.abs(this.y) + Math.abs(this.z) + Math.abs(this.w)
  }
  normalize() {
    return this.divideScalar(this.length() || 1)
  }
  setLength(t) {
    return this.normalize().multiplyScalar(t)
  }
  lerp(t, e) {
    return this.x += (t.x - this.x) * e, this.y += (t.y - this.y) * e, this.z += (t.z - this.z) * e, this.w += (t.w - this.w) * e, this
  }
  lerpVectors(t, e, s) {
    return this.x = t.x + (e.x - t.x) * s, this.y = t.y + (e.y - t.y) * s, this.z = t.z + (e.z - t.z) * s, this.w = t.w + (e.w - t.w) * s, this
  }
  equals(t) {
    return t.x === this.x && t.y === this.y && t.z === this.z && t.w === this.w
  }
  fromArray(t, e = 0) {
    return this.x = t[e], this.y = t[e + 1], this.z = t[e + 2], this.w = t[e + 3], this
  }
  toArray(t = [], e = 0) {
    return t[e] = this.x, t[e + 1] = this.y, t[e + 2] = this.z, t[e + 3] = this.w, t
  }
  fromBufferAttribute(t, e) {
    return this.x = t.getX(e), this.y = t.getY(e), this.z = t.getZ(e), this.w = t.getW(e), this
  }
  random() {
    return this.x = Math.random(), this.y = Math.random(), this.z = Math.random(), this.w = Math.random(), this
  }*[s]() {
    yield this.x, yield this.y, yield this.z, yield this.w
  }
};
ds.prototype.isVector4 = !0;
var ps = class extends Oe {
    constructor(t = 1, e = 1, s = {}) {
      super(), s = Object.assign({
        generateMipmaps: !1,
        internalFormat: null,
        minFilter: y,
        depthBuffer: !0,
        stencilBuffer: !1,
        resolveColorBuffer: !0,
        resolveDepthBuffer: !0,
        resolveStencilBuffer: !0,
        storeMultisampledColorBuffer: !0,
        storeMultisampledDepthBuffer: !0,
        storeMultisampledStencilBuffer: !0,
        depthTexture: null,
        samples: 0,
        count: 1,
        depth: 1,
        multiview: !1,
        useArrayDepthTexture: !1
      }, s), this.isRenderTarget = !0, this.width = t, this.height = e, this.depth = s.depth, this.scissor = new ds(0, 0, t, e), this.scissorTest = !1, this.viewport = new ds(0, 0, t, e), this.textures = [];
      const i = new us({
          width: t,
          height: e,
          depth: s.depth
        }),
        r = s.count;
      for (let n = 0; n < r; n++) this.textures[n] = i.clone(), this.textures[n].isRenderTargetTexture = !0, this.textures[n].renderTarget = this;
      this._setTextureOptions(s), this.depthBuffer = s.depthBuffer, this.stencilBuffer = s.stencilBuffer, this.resolveColorBuffer = s.resolveColorBuffer, this.resolveDepthBuffer = s.resolveDepthBuffer, this.resolveStencilBuffer = s.resolveStencilBuffer, this.storeMultisampledColorBuffer = s.storeMultisampledColorBuffer, this.storeMultisampledDepthBuffer = s.storeMultisampledDepthBuffer, this.storeMultisampledStencilBuffer = s.storeMultisampledStencilBuffer, this._depthTexture = null, this.depthTexture = s.depthTexture, this.samples = s.samples, this.multiview = s.multiview, this.useArrayDepthTexture = s.useArrayDepthTexture
    }
    _setTextureOptions(t = {}) {
      const e = {
        minFilter: y,
        generateMipmaps: !1,
        flipY: !1,
        internalFormat: null
      };
      void 0 !== t.mapping && (e.mapping = t.mapping), void 0 !== t.wrapS && (e.wrapS = t.wrapS), void 0 !== t.wrapT && (e.wrapT = t.wrapT), void 0 !== t.wrapR && (e.wrapR = t.wrapR), void 0 !== t.magFilter && (e.magFilter = t.magFilter), void 0 !== t.minFilter && (e.minFilter = t.minFilter), void 0 !== t.format && (e.format = t.format), void 0 !== t.type && (e.type = t.type), void 0 !== t.anisotropy && (e.anisotropy = t.anisotropy), void 0 !== t.colorSpace && (e.colorSpace = t.colorSpace), void 0 !== t.flipY && (e.flipY = t.flipY), void 0 !== t.generateMipmaps && (e.generateMipmaps = t.generateMipmaps), void 0 !== t.internalFormat && (e.internalFormat = t.internalFormat);
      for (let s = 0; s < this.textures.length; s++) this.textures[s].setValues(e)
    }
    get texture() {
      return this.textures[0]
    }
    set texture(t) {
      this.textures[0] = t
    }
    set depthTexture(t) {
      null !== this._depthTexture && this._depthTexture.renderTarget === this && (this._depthTexture.renderTarget = null), null !== t && null === t.renderTarget && (t.renderTarget = this), this._depthTexture = t
    }
    get depthTexture() {
      return this._depthTexture
    }
    setSize(t, e, s = 1) {
      if (this.width !== t || this.height !== e || this.depth !== s) {
        this.width = t, this.height = e, this.depth = s;
        for (let i = 0, r = this.textures.length; i < r; i++) this.textures[i].image.width = t, this.textures[i].image.height = e, this.textures[i].image.depth = s, !0 !== this.textures[i].isData3DTexture && (this.textures[i].isArrayTexture = this.textures[i].image.depth > 1);
        this.dispose()
      }
      this.viewport.set(0, 0, t, e), this.scissor.set(0, 0, t, e)
    }
    clone() {
      return (new this.constructor).copy(this)
    }
    copy(t) {
      this.width = t.width, this.height = t.height, this.depth = t.depth, this.scissor.copy(t.scissor), this.scissorTest = t.scissorTest, this.viewport.copy(t.viewport), this.textures.length = 0;
      for (let e = 0, s = t.textures.length; e < s; e++) {
        this.textures[e] = t.textures[e].clone(), this.textures[e].isRenderTargetTexture = !0, this.textures[e].renderTarget = this;
        const s = Object.assign({}, t.textures[e].image);
        this.textures[e].source = new as(s)
      }
      if (this.depthBuffer = t.depthBuffer, this.stencilBuffer = t.stencilBuffer, this.resolveColorBuffer = t.resolveColorBuffer, this.resolveDepthBuffer = t.resolveDepthBuffer, this.resolveStencilBuffer = t.resolveStencilBuffer, this.storeMultisampledColorBuffer = t.storeMultisampledColorBuffer, this.storeMultisampledDepthBuffer = t.storeMultisampledDepthBuffer, this.storeMultisampledStencilBuffer = t.storeMultisampledStencilBuffer, null !== t.depthTexture)
        if (t.depthTexture.renderTarget === t) {
          const e = t.depthTexture.clone();
          e.renderTarget = null, this.depthTexture = e
        } else this.depthTexture = t.depthTexture;
      return this.samples = t.samples, this.multiview = t.multiview, this.useArrayDepthTexture = t.useArrayDepthTexture, this
    }
    dispose() {
      this.dispatchEvent({
        type: "dispose"
      })
    }
  },
  ms = class extends ps {
    constructor(t = 1, e = 1, s = {}) {
      super(t, e, s), this.isWebGLRenderTarget = !0
    }
  },
  ys = class extends us {
    constructor(t = null, e = 1, s = 1, i = 1) {
      super(null), this.isDataArrayTexture = !0, this.image = {
        data: t,
        width: e,
        height: s,
        depth: i
      }, this.magFilter = c, this.minFilter = c, this.wrapR = h, this.generateMipmaps = !1, this.flipY = !1, this.unpackAlignment = 1, this.layerUpdates = new Set
    }
    copy(t) {
      return super.copy(t), this.wrapR = t.wrapR, this
    }
    addLayerUpdate(t) {
      this.layerUpdates.add(t)
    }
    clearLayerUpdates() {
      this.layerUpdates.clear()
    }
  },
  gs = class extends ms {
    constructor(t = 1, e = 1, s = 1, i = {}) {
      super(t, e, i), this.isWebGLArrayRenderTarget = !0, this.depth = s, this.texture = new ys(null, t, e, s), this._setTextureOptions(i), this.texture.isRenderTargetTexture = !0
    }
  },
  fs = class extends us {
    constructor(t = null, e = 1, s = 1, i = 1) {
      super(null), this.isData3DTexture = !0, this.image = {
        data: t,
        width: e,
        height: s,
        depth: i
      }, this.magFilter = c, this.minFilter = c, this.wrapR = h, this.generateMipmaps = !1, this.flipY = !1, this.unpackAlignment = 1
    }
    copy(t) {
      return super.copy(t), this.wrapR = t.wrapR, this
    }
  },
  xs = class extends ms {
    constructor(t = 1, e = 1, s = 1, i = {}) {
      super(t, e, i), this.isWebGL3DRenderTarget = !0, this.depth = s, this.texture = new fs(null, t, e, s), this._setTextureOptions(i), this.texture.isRenderTargetTexture = !0
    }
  },
  vs = class t {
    constructor(t, e, s, i, r, n, a, o, h, l, c, u, d, p, m, y) {
      this.elements = [1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1], void 0 !== t && this.set(t, e, s, i, r, n, a, o, h, l, c, u, d, p, m, y)
    }
    set(t, e, s, i, r, n, a, o, h, l, c, u, d, p, m, y) {
      const g = this.elements;
      return g[0] = t, g[4] = e, g[8] = s, g[12] = i, g[1] = r, g[5] = n, g[9] = a, g[13] = o, g[2] = h, g[6] = l, g[10] = c, g[14] = u, g[3] = d, g[7] = p, g[11] = m, g[15] = y, this
    }
    identity() {
      return this.set(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1), this
    }
    clone() {
      return (new t).fromArray(this.elements)
    }
    copy(t) {
      const e = this.elements,
        s = t.elements;
      return e[0] = s[0], e[1] = s[1], e[2] = s[2], e[3] = s[3], e[4] = s[4], e[5] = s[5], e[6] = s[6], e[7] = s[7], e[8] = s[8], e[9] = s[9], e[10] = s[10], e[11] = s[11], e[12] = s[12], e[13] = s[13], e[14] = s[14], e[15] = s[15], this
    }
    copyPosition(t) {
      const e = this.elements,
        s = t.elements;
      return e[12] = s[12], e[13] = s[13], e[14] = s[14], this
    }
    setFromMatrix3(t) {
      const e = t.elements;
      return this.set(e[0], e[3], e[6], 0, e[1], e[4], e[7], 0, e[2], e[5], e[8], 0, 0, 0, 0, 1), this
    }
    extractBasis(t, e, s) {
      return 0 === this.determinantAffine() ? (t.set(1, 0, 0), e.set(0, 1, 0), s.set(0, 0, 1), this) : (t.setFromMatrixColumn(this, 0), e.setFromMatrixColumn(this, 1), s.setFromMatrixColumn(this, 2), this)
    }
    makeBasis(t, e, s) {
      return this.set(t.x, e.x, s.x, 0, t.y, e.y, s.y, 0, t.z, e.z, s.z, 0, 0, 0, 0, 1), this
    }
    extractRotation(t) {
      if (0 === t.determinantAffine()) return this.identity();
      const e = this.elements,
        s = t.elements,
        i = 1 / bs.setFromMatrixColumn(t, 0).length(),
        r = 1 / bs.setFromMatrixColumn(t, 1).length(),
        n = 1 / bs.setFromMatrixColumn(t, 2).length();
      return e[0] = s[0] * i, e[1] = s[1] * i, e[2] = s[2] * i, e[3] = 0, e[4] = s[4] * r, e[5] = s[5] * r, e[6] = s[6] * r, e[7] = 0, e[8] = s[8] * n, e[9] = s[9] * n, e[10] = s[10] * n, e[11] = 0, e[12] = 0, e[13] = 0, e[14] = 0, e[15] = 1, this
    }
    makeRotationFromEuler(t) {
      const e = this.elements,
        s = t.x,
        i = t.y,
        r = t.z,
        n = Math.cos(s),
        a = Math.sin(s),
        o = Math.cos(i),
        h = Math.sin(i),
        l = Math.cos(r),
        c = Math.sin(r);
      if ("XYZ" === t.order) {
        const t = n * l,
          s = n * c,
          i = a * l,
          r = a * c;
        e[0] = o * l, e[4] = -o * c, e[8] = h, e[1] = s + i * h, e[5] = t - r * h, e[9] = -a * o, e[2] = r - t * h, e[6] = i + s * h, e[10] = n * o
      } else if ("YXZ" === t.order) {
        const t = o * l,
          s = o * c,
          i = h * l,
          r = h * c;
        e[0] = t + r * a, e[4] = i * a - s, e[8] = n * h, e[1] = n * c, e[5] = n * l, e[9] = -a, e[2] = s * a - i, e[6] = r + t * a, e[10] = n * o
      } else if ("ZXY" === t.order) {
        const t = o * l,
          s = o * c,
          i = h * l,
          r = h * c;
        e[0] = t - r * a, e[4] = -n * c, e[8] = i + s * a, e[1] = s + i * a, e[5] = n * l, e[9] = r - t * a, e[2] = -n * h, e[6] = a, e[10] = n * o
      } else if ("ZYX" === t.order) {
        const t = n * l,
          s = n * c,
          i = a * l,
          r = a * c;
        e[0] = o * l, e[4] = i * h - s, e[8] = t * h + r, e[1] = o * c, e[5] = r * h + t, e[9] = s * h - i, e[2] = -h, e[6] = a * o, e[10] = n * o
      } else if ("YZX" === t.order) {
        const t = n * o,
          s = n * h,
          i = a * o,
          r = a * h;
        e[0] = o * l, e[4] = r - t * c, e[8] = i * c + s, e[1] = c, e[5] = n * l, e[9] = -a * l, e[2] = -h * l, e[6] = s * c + i, e[10] = t - r * c
      } else if ("XZY" === t.order) {
        const t = n * o,
          s = n * h,
          i = a * o,
          r = a * h;
        e[0] = o * l, e[4] = -c, e[8] = h * l, e[1] = t * c + r, e[5] = n * l, e[9] = s * c - i, e[2] = i * c - s, e[6] = a * l, e[10] = r * c + t
      }
      return e[3] = 0, e[7] = 0, e[11] = 0, e[12] = 0, e[13] = 0, e[14] = 0, e[15] = 1, this
    }
    makeRotationFromQuaternion(t) {
      return this.compose(Ms, t, Ss)
    }
    lookAt(t, e, s) {
      const i = this.elements;
      return Ts.subVectors(t, e), 0 === Ts.lengthSq() && (Ts.z = 1), Ts.normalize(), _s.crossVectors(s, Ts), 0 === _s.lengthSq() && (1 === Math.abs(s.z) ? Ts.x += 1e-4 : Ts.z += 1e-4, Ts.normalize(), _s.crossVectors(s, Ts)), _s.normalize(), As.crossVectors(Ts, _s), i[0] = _s.x, i[4] = As.x, i[8] = Ts.x, i[1] = _s.y, i[5] = As.y, i[9] = Ts.y, i[2] = _s.z, i[6] = As.z, i[10] = Ts.z, this
    }
    multiply(t) {
      return this.multiplyMatrices(this, t)
    }
    premultiply(t) {
      return this.multiplyMatrices(t, this)
    }
    multiplyMatrices(t, e) {
      const s = t.elements,
        i = e.elements,
        r = this.elements,
        n = s[0],
        a = s[4],
        o = s[8],
        h = s[12],
        l = s[1],
        c = s[5],
        u = s[9],
        d = s[13],
        p = s[2],
        m = s[6],
        y = s[10],
        g = s[14],
        f = s[3],
        x = s[7],
        v = s[11],
        b = s[15],
        w = i[0],
        M = i[4],
        S = i[8],
        _ = i[12],
        A = i[1],
        T = i[5],
        z = i[9],
        C = i[13],
        I = i[2],
        B = i[6],
        k = i[10],
        O = i[14],
        P = i[3],
        R = i[7],
        E = i[11],
        N = i[15];
      return r[0] = n * w + a * A + o * I + h * P, r[4] = n * M + a * T + o * B + h * R, r[8] = n * S + a * z + o * k + h * E, r[12] = n * _ + a * C + o * O + h * N, r[1] = l * w + c * A + u * I + d * P, r[5] = l * M + c * T + u * B + d * R, r[9] = l * S + c * z + u * k + d * E, r[13] = l * _ + c * C + u * O + d * N, r[2] = p * w + m * A + y * I + g * P, r[6] = p * M + m * T + y * B + g * R, r[10] = p * S + m * z + y * k + g * E, r[14] = p * _ + m * C + y * O + g * N, r[3] = f * w + x * A + v * I + b * P, r[7] = f * M + x * T + v * B + b * R, r[11] = f * S + x * z + v * k + b * E, r[15] = f * _ + x * C + v * O + b * N, this
    }
    multiplyScalar(t) {
      const e = this.elements;
      return e[0] *= t, e[4] *= t, e[8] *= t, e[12] *= t, e[1] *= t, e[5] *= t, e[9] *= t, e[13] *= t, e[2] *= t, e[6] *= t, e[10] *= t, e[14] *= t, e[3] *= t, e[7] *= t, e[11] *= t, e[15] *= t, this
    }
    determinant() {
      const t = this.elements,
        e = t[1],
        s = t[5],
        i = t[9],
        r = t[13],
        n = t[2],
        a = t[6],
        o = t[10],
        h = t[14],
        l = t[3],
        c = t[7],
        u = t[11],
        d = t[15],
        p = i * h - r * o,
        m = s * h - r * a,
        y = s * o - i * a,
        g = e * h - r * n,
        f = e * o - i * n,
        x = e * a - s * n;
      return t[0] * (c * p - u * m + d * y) - t[4] * (l * p - u * g + d * f) + t[8] * (l * m - c * g + d * x) - t[12] * (l * y - c * f + u * x)
    }
    determinantAffine() {
      const t = this.elements,
        e = t[1],
        s = t[5],
        i = t[9],
        r = t[2],
        n = t[6],
        a = t[10];
      return t[0] * (s * a - i * n) - t[4] * (e * a - i * r) + t[8] * (e * n - s * r)
    }
    transpose() {
      const t = this.elements;
      let e;
      return e = t[1], t[1] = t[4], t[4] = e, e = t[2], t[2] = t[8], t[8] = e, e = t[6], t[6] = t[9], t[9] = e, e = t[3], t[3] = t[12], t[12] = e, e = t[7], t[7] = t[13], t[13] = e, e = t[11], t[11] = t[14], t[14] = e, this
    }
    setPosition(t, e, s) {
      const i = this.elements;
      return t.isVector3 ? (i[12] = t.x, i[13] = t.y, i[14] = t.z) : (i[12] = t, i[13] = e, i[14] = s), this
    }
    invert() {
      const t = this.elements,
        e = t[0],
        s = t[1],
        i = t[2],
        r = t[3],
        n = t[4],
        a = t[5],
        o = t[6],
        h = t[7],
        l = t[8],
        c = t[9],
        u = t[10],
        d = t[11],
        p = t[12],
        m = t[13],
        y = t[14],
        g = t[15],
        f = e * a - s * n,
        x = e * o - i * n,
        v = e * h - r * n,
        b = s * o - i * a,
        w = s * h - r * a,
        M = i * h - r * o,
        S = l * m - c * p,
        _ = l * y - u * p,
        A = l * g - d * p,
        T = c * y - u * m,
        z = c * g - d * m,
        C = u * g - d * y,
        I = f * C - x * z + v * T + b * A - w * _ + M * S;
      if (0 === I) return this.set(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0);
      const B = 1 / I;
      return t[0] = (a * C - o * z + h * T) * B, t[1] = (i * z - s * C - r * T) * B, t[2] = (m * M - y * w + g * b) * B, t[3] = (u * w - c * M - d * b) * B, t[4] = (o * A - n * C - h * _) * B, t[5] = (e * C - i * A + r * _) * B, t[6] = (y * v - p * M - g * x) * B, t[7] = (l * M - u * v + d * x) * B, t[8] = (n * z - a * A + h * S) * B, t[9] = (s * A - e * z - r * S) * B, t[10] = (p * w - m * v + g * f) * B, t[11] = (c * v - l * w - d * f) * B, t[12] = (a * _ - n * T - o * S) * B, t[13] = (e * T - s * _ + i * S) * B, t[14] = (m * x - p * b - y * f) * B, t[15] = (l * b - c * x + u * f) * B, this
    }
    scale(t) {
      const e = this.elements,
        s = t.x,
        i = t.y,
        r = t.z;
      return e[0] *= s, e[4] *= i, e[8] *= r, e[1] *= s, e[5] *= i, e[9] *= r, e[2] *= s, e[6] *= i, e[10] *= r, e[3] *= s, e[7] *= i, e[11] *= r, this
    }
    getMaxScaleOnAxis() {
      const t = this.elements;
      return Math.sqrt(Math.max(t[0] * t[0] + t[1] * t[1] + t[2] * t[2], t[4] * t[4] + t[5] * t[5] + t[6] * t[6], t[8] * t[8] + t[9] * t[9] + t[10] * t[10]))
    }
    makeTranslation(t, e, s) {
      return t.isVector3 ? this.set(1, 0, 0, t.x, 0, 1, 0, t.y, 0, 0, 1, t.z, 0, 0, 0, 1) : this.set(1, 0, 0, t, 0, 1, 0, e, 0, 0, 1, s, 0, 0, 0, 1), this
    }
    makeRotationX(t) {
      const e = Math.cos(t),
        s = Math.sin(t);
      return this.set(1, 0, 0, 0, 0, e, -s, 0, 0, s, e, 0, 0, 0, 0, 1), this
    }
    makeRotationY(t) {
      const e = Math.cos(t),
        s = Math.sin(t);
      return this.set(e, 0, s, 0, 0, 1, 0, 0, -s, 0, e, 0, 0, 0, 0, 1), this
    }
    makeRotationZ(t) {
      const e = Math.cos(t),
        s = Math.sin(t);
      return this.set(e, -s, 0, 0, s, e, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1), this
    }
    makeRotationAxis(t, e) {
      const s = Math.cos(e),
        i = Math.sin(e),
        r = 1 - s,
        n = t.x,
        a = t.y,
        o = t.z,
        h = r * n,
        l = r * a;
      return this.set(h * n + s, h * a - i * o, h * o + i * a, 0, h * a + i * o, l * a + s, l * o - i * n, 0, h * o - i * a, l * o + i * n, r * o * o + s, 0, 0, 0, 0, 1), this
    }
    makeScale(t, e, s) {
      return this.set(t, 0, 0, 0, 0, e, 0, 0, 0, 0, s, 0, 0, 0, 0, 1), this
    }
    makeShear(t, e, s, i, r, n) {
      return this.set(1, s, r, 0, t, 1, n, 0, e, i, 1, 0, 0, 0, 0, 1), this
    }
    compose(t, e, s) {
      const i = this.elements,
        r = e._x,
        n = e._y,
        a = e._z,
        o = e._w,
        h = r + r,
        l = n + n,
        c = a + a,
        u = r * h,
        d = r * l,
        p = r * c,
        m = n * l,
        y = n * c,
        g = a * c,
        f = o * h,
        x = o * l,
        v = o * c,
        b = s.x,
        w = s.y,
        M = s.z;
      return i[0] = (1 - (m + g)) * b, i[1] = (d + v) * b, i[2] = (p - x) * b, i[3] = 0, i[4] = (d - v) * w, i[5] = (1 - (u + g)) * w, i[6] = (y + f) * w, i[7] = 0, i[8] = (p + x) * M, i[9] = (y - f) * M, i[10] = (1 - (u + m)) * M, i[11] = 0, i[12] = t.x, i[13] = t.y, i[14] = t.z, i[15] = 1, this
    }
    decompose(t, e, s) {
      const i = this.elements;
      t.x = i[12], t.y = i[13], t.z = i[14];
      const r = this.determinantAffine();
      if (0 === r) return s.set(1, 1, 1), e.identity(), this;
      let n = bs.set(i[0], i[1], i[2]).length();
      const a = bs.set(i[4], i[5], i[6]).length(),
        o = bs.set(i[8], i[9], i[10]).length();
      r < 0 && (n = -n), ws.copy(this);
      const h = 1 / n,
        l = 1 / a,
        c = 1 / o;
      return ws.elements[0] *= h, ws.elements[1] *= h, ws.elements[2] *= h, ws.elements[4] *= l, ws.elements[5] *= l, ws.elements[6] *= l, ws.elements[8] *= c, ws.elements[9] *= c, ws.elements[10] *= c, e.setFromRotationMatrix(ws), s.x = n, s.y = a, s.z = o, this
    }
    makePerspective(t, e, s, i, r, n, a = 2e3, o = !1) {
      const h = this.elements,
        l = 2 * r / (e - t),
        c = 2 * r / (s - i),
        u = (e + t) / (e - t),
        d = (s + i) / (s - i);
      let p, m;
      if (o) p = r / (n - r), m = n * r / (n - r);
      else if (2e3 === a) p = -(n + r) / (n - r), m = -2 * n * r / (n - r);
      else {
        if (2001 !== a) throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: " + a);
        p = -n / (n - r), m = -n * r / (n - r)
      }
      return h[0] = l, h[4] = 0, h[8] = u, h[12] = 0, h[1] = 0, h[5] = c, h[9] = d, h[13] = 0, h[2] = 0, h[6] = 0, h[10] = p, h[14] = m, h[3] = 0, h[7] = 0, h[11] = -1, h[15] = 0, this
    }
    makeOrthographic(t, e, s, i, r, n, a = 2e3, o = !1) {
      const h = this.elements,
        l = 2 / (e - t),
        c = 2 / (s - i),
        u = -(e + t) / (e - t),
        d = -(s + i) / (s - i);
      let p, m;
      if (o) p = 1 / (n - r), m = n / (n - r);
      else if (2e3 === a) p = -2 / (n - r), m = -(n + r) / (n - r);
      else {
        if (2001 !== a) throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: " + a);
        p = -1 / (n - r), m = -r / (n - r)
      }
      return h[0] = l, h[4] = 0, h[8] = 0, h[12] = u, h[1] = 0, h[5] = c, h[9] = 0, h[13] = d, h[2] = 0, h[6] = 0, h[10] = p, h[14] = m, h[3] = 0, h[7] = 0, h[11] = 0, h[15] = 1, this
    }
    equals(t) {
      const e = this.elements,
        s = t.elements;
      for (let i = 0; i < 16; i++)
        if (e[i] !== s[i]) return !1;
      return !0
    }
    fromArray(t, e = 0) {
      for (let s = 0; s < 16; s++) this.elements[s] = t[s + e];
      return this
    }
    toArray(t = [], e = 0) {
      const s = this.elements;
      return t[e] = s[0], t[e + 1] = s[1], t[e + 2] = s[2], t[e + 3] = s[3], t[e + 4] = s[4], t[e + 5] = s[5], t[e + 6] = s[6], t[e + 7] = s[7], t[e + 8] = s[8], t[e + 9] = s[9], t[e + 10] = s[10], t[e + 11] = s[11], t[e + 12] = s[12], t[e + 13] = s[13], t[e + 14] = s[14], t[e + 15] = s[15], t
    }
  };
vs.prototype.isMatrix4 = !0;
var bs = new He,
  ws = new vs,
  Ms = new He(0, 0, 0),
  Ss = new He(1, 1, 1),
  _s = new He,
  As = new He,
  Ts = new He,
  zs = new vs,
  Cs = new qe,
  Is = class t {
    constructor(e = 0, s = 0, i = 0, r = t.DEFAULT_ORDER) {
      this.isEuler = !0, this._x = e, this._y = s, this._z = i, this._order = r
    }
    get x() {
      return this._x
    }
    set x(t) {
      this._x = t, this._onChangeCallback()
    }
    get y() {
      return this._y
    }
    set y(t) {
      this._y = t, this._onChangeCallback()
    }
    get z() {
      return this._z
    }
    set z(t) {
      this._z = t, this._onChangeCallback()
    }
    get order() {
      return this._order
    }
    set order(t) {
      this._order = t, this._onChangeCallback()
    }
    set(t, e, s, i = this._order) {
      return this._x = t, this._y = e, this._z = s, this._order = i, this._onChangeCallback(), this
    }
    clone() {
      return new this.constructor(this._x, this._y, this._z, this._order)
    }
    copy(t) {
      return this._x = t._x, this._y = t._y, this._z = t._z, this._order = t._order, this._onChangeCallback(), this
    }
    setFromRotationMatrix(t, e = this._order, s = !0) {
      const i = t.elements,
        r = i[0],
        n = i[4],
        a = i[8],
        o = i[1],
        h = i[5],
        l = i[9],
        c = i[2],
        u = i[6],
        d = i[10];
      switch (e) {
        case "XYZ":
          this._y = Math.asin(Le(a, -1, 1)), Math.abs(a) < .9999999 ? (this._x = Math.atan2(-l, d), this._z = Math.atan2(-n, r)) : (this._x = Math.atan2(u, h), this._z = 0);
          break;
        case "YXZ":
          this._x = Math.asin(-Le(l, -1, 1)), Math.abs(l) < .9999999 ? (this._y = Math.atan2(a, d), this._z = Math.atan2(o, h)) : (this._y = Math.atan2(-c, r), this._z = 0);
          break;
        case "ZXY":
          this._x = Math.asin(Le(u, -1, 1)), Math.abs(u) < .9999999 ? (this._y = Math.atan2(-c, d), this._z = Math.atan2(-n, h)) : (this._y = 0, this._z = Math.atan2(o, r));
          break;
        case "ZYX":
          this._y = Math.asin(-Le(c, -1, 1)), Math.abs(c) < .9999999 ? (this._x = Math.atan2(u, d), this._z = Math.atan2(o, r)) : (this._x = 0, this._z = Math.atan2(-n, h));
          break;
        case "YZX":
          this._z = Math.asin(Le(o, -1, 1)), Math.abs(o) < .9999999 ? (this._x = Math.atan2(-l, h), this._y = Math.atan2(-c, r)) : (this._x = 0, this._y = Math.atan2(a, d));
          break;
        case "XZY":
          this._z = Math.asin(-Le(n, -1, 1)), Math.abs(n) < .9999999 ? (this._x = Math.atan2(u, h), this._y = Math.atan2(a, r)) : (this._x = Math.atan2(-l, d), this._y = 0);
          break;
        default:
          ze("Euler: .setFromRotationMatrix() encountered an unknown order: " + e)
      }
      return this._order = e, !0 === s && this._onChangeCallback(), this
    }
    setFromQuaternion(t, e, s) {
      return zs.makeRotationFromQuaternion(t), this.setFromRotationMatrix(zs, e, s)
    }
    setFromVector3(t, e = this._order) {
      return this.set(t.x, t.y, t.z, e)
    }
    reorder(t) {
      return Cs.setFromEuler(this), this.setFromQuaternion(Cs, t)
    }
    equals(t) {
      return t._x === this._x && t._y === this._y && t._z === this._z && t._order === this._order
    }
    fromArray(t) {
      return this._x = t[0], this._y = t[1], this._z = t[2], void 0 !== t[3] && (this._order = t[3]), this._onChangeCallback(), this
    }
    toArray(t = [], e = 0) {
      return t[e] = this._x, t[e + 1] = this._y, t[e + 2] = this._z, t[e + 3] = this._order, t
    }
    _onChange(t) {
      return this._onChangeCallback = t, this
    }
    _onChangeCallback() {}*[Symbol.iterator]() {
      yield this._x, yield this._y, yield this._z, yield this._order
    }
  };
Is.DEFAULT_ORDER = "XYZ";
var Bs = class {
    constructor() {
      this.mask = 1
    }
    set(t) {
      this.mask = 1 << t >>> 0
    }
    enable(t) {
      this.mask |= 1 << t
    }
    enableAll() {
      this.mask = -1
    }
    toggle(t) {
      this.mask ^= 1 << t
    }
    disable(t) {
      this.mask &= ~(1 << t)
    }
    disableAll() {
      this.mask = 0
    }
    test(t) {
      return 0 !== (this.mask & t.mask)
    }
    isEnabled(t) {
      return !!(this.mask & 1 << t)
    }
  },
  ks = 0,
  Os = new He,
  Ps = new qe,
  Rs = new vs,
  Es = new He,
  Ns = new He,
  Vs = new He,
  Ls = new qe,
  Fs = new He(1, 0, 0),
  Ds = new He(0, 1, 0),
  Us = new He(0, 0, 1),
  js = {
    type: "added"
  },
  Ws = {
    type: "removed"
  },
  Js = {
    type: "childadded",
    child: null
  },
  qs = {
    type: "childremoved",
    child: null
  },
  Hs = class t extends Oe {
    constructor() {
      super(), this.isObject3D = !0, Object.defineProperty(this, "id", {
        value: ks++
      }), this.uuid = Ve(), this.name = "", this.type = "Object3D", this.parent = null, this.children = [], this.up = t.DEFAULT_UP.clone();
      const e = new He,
        s = new Is,
        i = new qe,
        r = new He(1, 1, 1);
      s._onChange(function() {
        i.setFromEuler(s, !1)
      }), i._onChange(function() {
        s.setFromQuaternion(i, void 0, !1)
      }), Object.defineProperties(this, {
        position: {
          configurable: !0,
          enumerable: !0,
          value: e
        },
        rotation: {
          configurable: !0,
          enumerable: !0,
          value: s
        },
        quaternion: {
          configurable: !0,
          enumerable: !0,
          value: i
        },
        scale: {
          configurable: !0,
          enumerable: !0,
          value: r
        },
        modelViewMatrix: {
          value: new vs
        },
        normalMatrix: {
          value: new Ge
        }
      }), this.matrix = new vs, this.matrixWorld = new vs, this.matrixAutoUpdate = t.DEFAULT_MATRIX_AUTO_UPDATE, this.matrixWorldAutoUpdate = t.DEFAULT_MATRIX_WORLD_AUTO_UPDATE, this.matrixWorldNeedsUpdate = !1, this.layers = new Bs, this.visible = !0, this.castShadow = !1, this.receiveShadow = !1, this.frustumCulled = !0, this.renderOrder = 0, this.animations = [], this.customDepthMaterial = void 0, this.customDistanceMaterial = void 0, this.static = !1, this.userData = {}, this.pivot = null
    }
    onBeforeShadow() {}
    onAfterShadow() {}
    onBeforeRender() {}
    onAfterRender() {}
    applyMatrix4(t) {
      this.matrixAutoUpdate && this.updateMatrix(), this.matrix.premultiply(t), this.matrix.decompose(this.position, this.quaternion, this.scale)
    }
    applyQuaternion(t) {
      return this.quaternion.premultiply(t), this
    }
    setRotationFromAxisAngle(t, e) {
      this.quaternion.setFromAxisAngle(t, e)
    }
    setRotationFromEuler(t) {
      this.quaternion.setFromEuler(t, !0)
    }
    setRotationFromMatrix(t) {
      this.quaternion.setFromRotationMatrix(t)
    }
    setRotationFromQuaternion(t) {
      this.quaternion.copy(t)
    }
    rotateOnAxis(t, e) {
      return Ps.setFromAxisAngle(t, e), this.quaternion.multiply(Ps), this
    }
    rotateOnWorldAxis(t, e) {
      return Ps.setFromAxisAngle(t, e), this.quaternion.premultiply(Ps), this
    }
    rotateX(t) {
      return this.rotateOnAxis(Fs, t)
    }
    rotateY(t) {
      return this.rotateOnAxis(Ds, t)
    }
    rotateZ(t) {
      return this.rotateOnAxis(Us, t)
    }
    translateOnAxis(t, e) {
      return Os.copy(t).applyQuaternion(this.quaternion), this.position.add(Os.multiplyScalar(e)), this
    }
    translateX(t) {
      return this.translateOnAxis(Fs, t)
    }
    translateY(t) {
      return this.translateOnAxis(Ds, t)
    }
    translateZ(t) {
      return this.translateOnAxis(Us, t)
    }
    localToWorld(t) {
      return this.updateWorldMatrix(!0, !1), t.applyMatrix4(this.matrixWorld)
    }
    worldToLocal(t) {
      return this.updateWorldMatrix(!0, !1), t.applyMatrix4(Rs.copy(this.matrixWorld).invert())
    }
    lookAt(t, e, s) {
      t.isVector3 ? Es.copy(t) : Es.set(t, e, s);
      const i = this.parent;
      this.updateWorldMatrix(!0, !1), Ns.setFromMatrixPosition(this.matrixWorld), this.isCamera || this.isLight ? Rs.lookAt(Ns, Es, this.up) : Rs.lookAt(Es, Ns, this.up), this.quaternion.setFromRotationMatrix(Rs), i && (Rs.extractRotation(i.matrixWorld), Ps.setFromRotationMatrix(Rs), this.quaternion.premultiply(Ps.invert()))
    }
    add(t) {
      if (arguments.length > 1) {
        for (let t = 0; t < arguments.length; t++) this.add(arguments[t]);
        return this
      }
      return t === this ? (Ce("Object3D.add: object can't be added as a child of itself.", t), this) : (t && t.isObject3D ? (t.removeFromParent(), t.parent = this, this.children.push(t), t.dispatchEvent(js), Js.child = t, this.dispatchEvent(Js), Js.child = null) : Ce("Object3D.add: object not an instance of THREE.Object3D.", t), this)
    }
    remove(t) {
      if (arguments.length > 1) {
        for (let t = 0; t < arguments.length; t++) this.remove(arguments[t]);
        return this
      }
      const e = this.children.indexOf(t);
      return -1 !== e && (t.parent = null, this.children.splice(e, 1), t.dispatchEvent(Ws), qs.child = t, this.dispatchEvent(qs), qs.child = null), this
    }
    removeFromParent() {
      const t = this.parent;
      return null !== t && t.remove(this), this
    }
    clear() {
      return this.remove(...this.children)
    }
    attach(t) {
      return this.updateWorldMatrix(!0, !1), Rs.copy(this.matrixWorld).invert(), null !== t.parent && (t.parent.updateWorldMatrix(!0, !1), Rs.multiply(t.parent.matrixWorld)), t.applyMatrix4(Rs), t.removeFromParent(), t.parent = this, this.children.push(t), t.updateWorldMatrix(!1, !0), t.dispatchEvent(js), Js.child = t, this.dispatchEvent(Js), Js.child = null, this
    }
    getObjectById(t) {
      return this.getObjectByProperty("id", t)
    }
    getObjectByName(t) {
      return this.getObjectByProperty("name", t)
    }
    getObjectByProperty(t, e) {
      if (this[t] === e) return this;
      for (let s = 0, i = this.children.length; s < i; s++) {
        const i = this.children[s].getObjectByProperty(t, e);
        if (void 0 !== i) return i
      }
    }
    getObjectsByProperty(t, e, s = []) {
      this[t] === e && s.push(this);
      const i = this.children;
      for (let r = 0, n = i.length; r < n; r++) i[r].getObjectsByProperty(t, e, s);
      return s
    }
    getWorldPosition(t) {
      return this.updateWorldMatrix(!0, !1), t.setFromMatrixPosition(this.matrixWorld)
    }
    getWorldQuaternion(t) {
      return this.updateWorldMatrix(!0, !1), this.matrixWorld.decompose(Ns, t, Vs), t
    }
    getWorldScale(t) {
      return this.updateWorldMatrix(!0, !1), this.matrixWorld.decompose(Ns, Ls, t), t
    }
    getWorldDirection(t) {
      this.updateWorldMatrix(!0, !1);
      const e = this.matrixWorld.elements;
      return t.set(e[8], e[9], e[10]).normalize()
    }
    raycast() {}
    intersectsFrustum() {}
    traverse(t) {
      t(this);
      const e = this.children;
      for (let s = 0, i = e.length; s < i; s++) e[s].traverse(t)
    }
    traverseVisible(t) {
      if (!1 === this.visible) return;
      t(this);
      const e = this.children;
      for (let s = 0, i = e.length; s < i; s++) e[s].traverseVisible(t)
    }
    traverseAncestors(t) {
      const e = this.parent;
      null !== e && (t(e), e.traverseAncestors(t))
    }
    updateMatrix() {
      this.matrix.compose(this.position, this.quaternion, this.scale);
      const t = this.pivot;
      if (null !== t) {
        const e = t.x,
          s = t.y,
          i = t.z,
          r = this.matrix.elements;
        r[12] += e - r[0] * e - r[4] * s - r[8] * i, r[13] += s - r[1] * e - r[5] * s - r[9] * i, r[14] += i - r[2] * e - r[6] * s - r[10] * i
      }
      this.matrixWorldNeedsUpdate = !0
    }
    updateMatrixWorld(t) {
      this.matrixAutoUpdate && this.updateMatrix(), (this.matrixWorldNeedsUpdate || t) && (!0 === this.matrixWorldAutoUpdate && (null === this.parent ? this.matrixWorld.copy(this.matrix) : this.matrixWorld.multiplyMatrices(this.parent.matrixWorld, this.matrix)), this.matrixWorldNeedsUpdate = !1, t = !0);
      const e = this.children;
      for (let s = 0, i = e.length; s < i; s++) e[s].updateMatrixWorld(t)
    }
    updateWorldMatrix(t, e, s = !1) {
      const i = this.parent;
      if (!0 === t && null !== i && i.updateWorldMatrix(!0, !1), this.matrixAutoUpdate && this.updateMatrix(), (this.matrixWorldNeedsUpdate || s) && (!0 === this.matrixWorldAutoUpdate && (null === this.parent ? this.matrixWorld.copy(this.matrix) : this.matrixWorld.multiplyMatrices(this.parent.matrixWorld, this.matrix)), this.matrixWorldNeedsUpdate = !1, s = !0), !0 === e) {
        const t = this.children;
        for (let e = 0, i = t.length; e < i; e++) t[e].updateWorldMatrix(!1, !0, s)
      }
    }
    toJSON(t) {
      const e = void 0 === t || "string" == typeof t,
        s = {};
      e && (t = {
        geometries: {},
        materials: {},
        textures: {},
        images: {},
        shapes: {},
        skeletons: {},
        animations: {},
        nodes: {}
      }, s.metadata = {
        version: 4.7,
        type: "Object",
        generator: "Object3D.toJSON"
      });
      const i = {};

      function r(e, s) {
        return void 0 === e[s.uuid] && (e[s.uuid] = s.toJSON(t)), s.uuid
      }
      if (i.uuid = this.uuid, i.type = this.type, i.name = this.name, i.castShadow = this.castShadow, i.receiveShadow = this.receiveShadow, i.visible = this.visible, i.frustumCulled = this.frustumCulled, i.renderOrder = this.renderOrder, i.static = this.static, i.matrixAutoUpdate = this.matrixAutoUpdate, Object.keys(this.userData).length > 0 && (i.userData = this.userData), i.layers = this.layers.mask, i.matrix = this.matrix.toArray(), i.up = this.up.toArray(), null !== this.pivot && (i.pivot = this.pivot.toArray()), void 0 !== this.morphTargetDictionary && (i.morphTargetDictionary = Object.assign({}, this.morphTargetDictionary)), void 0 !== this.morphTargetInfluences && (i.morphTargetInfluences = this.morphTargetInfluences.slice()), this.isInstancedMesh && (i.type = "InstancedMesh", i.count = this.count, i.instanceMatrix = this.instanceMatrix.toJSON(), null !== this.instanceColor && (i.instanceColor = this.instanceColor.toJSON())), this.isBatchedMesh && (i.type = "BatchedMesh", i.perObjectFrustumCulled = this.perObjectFrustumCulled, i.sortObjects = this.sortObjects, i.drawRanges = this._drawRanges, i.reservedRanges = this._reservedRanges, i.geometryInfo = this._geometryInfo.map(t => ({
          ...t,
          boundingBox: t.boundingBox ? t.boundingBox.toJSON() : void 0,
          boundingSphere: t.boundingSphere ? t.boundingSphere.toJSON() : void 0
        })), i.instanceInfo = this._instanceInfo.map(t => ({
          ...t
        })), i.availableInstanceIds = this._availableInstanceIds.slice(), i.availableGeometryIds = this._availableGeometryIds.slice(), i.nextIndexStart = this._nextIndexStart, i.nextVertexStart = this._nextVertexStart, i.geometryCount = this._geometryCount, i.maxInstanceCount = this._maxInstanceCount, i.maxVertexCount = this._maxVertexCount, i.maxIndexCount = this._maxIndexCount, i.geometryInitialized = this._geometryInitialized, i.matricesTexture = this._matricesTexture.toJSON(t), i.indirectTexture = this._indirectTexture.toJSON(t), null !== this._colorsTexture && (i.colorsTexture = this._colorsTexture.toJSON(t)), null !== this.boundingSphere && (i.boundingSphere = this.boundingSphere.toJSON()), null !== this.boundingBox && (i.boundingBox = this.boundingBox.toJSON())), this.isScene) this.background && (this.background.isColor ? i.background = this.background.toJSON() : this.background.isTexture && (i.background = this.background.toJSON(t).uuid)), this.environment && this.environment.isTexture && !0 !== this.environment.isRenderTargetTexture && (i.environment = this.environment.toJSON(t).uuid);
      else if (this.isMesh || this.isLine || this.isPoints) {
        i.geometry = r(t.geometries, this.geometry);
        const e = this.geometry.parameters;
        if (void 0 !== e && void 0 !== e.shapes) {
          const s = e.shapes;
          if (Array.isArray(s))
            for (let e = 0, i = s.length; e < i; e++) r(t.shapes, s[e]);
          else r(t.shapes, s)
        }
      }
      if (this.isSkinnedMesh && (i.bindMode = this.bindMode, i.bindMatrix = this.bindMatrix.toArray(), void 0 !== this.skeleton && (r(t.skeletons, this.skeleton), i.skeleton = this.skeleton.uuid)), void 0 !== this.material)
        if (Array.isArray(this.material)) {
          const e = [];
          for (let s = 0, i = this.material.length; s < i; s++) e.push(r(t.materials, this.material[s]));
          i.material = e
        } else i.material = r(t.materials, this.material);
      if (this.children.length > 0) {
        i.children = [];
        for (let e = 0; e < this.children.length; e++) i.children.push(this.children[e].toJSON(t).object)
      }
      if (this.animations.length > 0) {
        i.animations = [];
        for (let e = 0; e < this.animations.length; e++) i.animations.push(r(t.animations, this.animations[e]))
      }
      if (e) {
        const e = n(t.geometries),
          i = n(t.materials),
          r = n(t.textures),
          a = n(t.images),
          o = n(t.shapes),
          h = n(t.skeletons),
          l = n(t.animations),
          c = n(t.nodes);
        e.length > 0 && (s.geometries = e), i.length > 0 && (s.materials = i), r.length > 0 && (s.textures = r), a.length > 0 && (s.images = a), o.length > 0 && (s.shapes = o), h.length > 0 && (s.skeletons = h), l.length > 0 && (s.animations = l), c.length > 0 && (s.nodes = c)
      }
      return s.object = i, s;

      function n(t) {
        const e = [];
        for (const s in t) {
          const i = t[s];
          delete i.metadata, e.push(i)
        }
        return e
      }
    }
    clone(t) {
      return (new this.constructor).copy(this, t)
    }
    copy(t, e = !0) {
      if (this.name = t.name, this.up.copy(t.up), this.position.copy(t.position), this.rotation.order = t.rotation.order, this.quaternion.copy(t.quaternion), this.scale.copy(t.scale), this.pivot = null !== t.pivot ? t.pivot.clone() : null, this.matrix.copy(t.matrix), this.matrixWorld.copy(t.matrixWorld), this.matrixAutoUpdate = t.matrixAutoUpdate, this.matrixWorldAutoUpdate = t.matrixWorldAutoUpdate, this.matrixWorldNeedsUpdate = t.matrixWorldNeedsUpdate, this.layers.mask = t.layers.mask, this.visible = t.visible, this.castShadow = t.castShadow, this.receiveShadow = t.receiveShadow, this.frustumCulled = t.frustumCulled, this.renderOrder = t.renderOrder, this.static = t.static, this.animations = t.animations.slice(), this.userData = JSON.parse(JSON.stringify(t.userData)), !0 === e)
        for (let s = 0; s < t.children.length; s++) this.add(t.children[s].clone());
      return this
    }
    dispose() {
      this.dispatchEvent({
        type: "dispose"
      })
    }
  };
Hs.DEFAULT_UP = new He(0, 1, 0), Hs.DEFAULT_MATRIX_AUTO_UPDATE = !0, Hs.DEFAULT_MATRIX_WORLD_AUTO_UPDATE = !0;
var Xs = class extends Hs {
    constructor() {
      super(), this.isGroup = !0, this.type = "Group"
    }
  },
  Ys = {
    type: "move"
  },
  Gs = class {
    constructor() {
      this._targetRay = null, this._grip = null, this._hand = null
    }
    getHandSpace() {
      return null === this._hand && (this._hand = new Xs, this._hand.matrixAutoUpdate = !1, this._hand.visible = !1, this._hand.joints = {}, this._hand.inputState = {
        pinching: !1
      }), this._hand
    }
    getTargetRaySpace() {
      return null === this._targetRay && (this._targetRay = new Xs, this._targetRay.matrixAutoUpdate = !1, this._targetRay.visible = !1, this._targetRay.hasLinearVelocity = !1, this._targetRay.linearVelocity = new He, this._targetRay.hasAngularVelocity = !1, this._targetRay.angularVelocity = new He), this._targetRay
    }
    getGripSpace() {
      return null === this._grip && (this._grip = new Xs, this._grip.matrixAutoUpdate = !1, this._grip.visible = !1, this._grip.hasLinearVelocity = !1, this._grip.linearVelocity = new He, this._grip.hasAngularVelocity = !1, this._grip.angularVelocity = new He, this._grip.eventsEnabled = !1), this._grip
    }
    dispatchEvent(t) {
      return null !== this._targetRay && this._targetRay.dispatchEvent(t), null !== this._grip && this._grip.dispatchEvent(t), null !== this._hand && this._hand.dispatchEvent(t), this
    }
    connect(t) {
      if (t && t.hand) {
        const e = this._hand;
        if (e)
          for (const s of t.hand.values()) this._getHandJoint(e, s)
      }
      return this.dispatchEvent({
        type: "connected",
        data: t
      }), this
    }
    disconnect(t) {
      return this.dispatchEvent({
        type: "disconnected",
        data: t
      }), null !== this._targetRay && (this._targetRay.visible = !1), null !== this._grip && (this._grip.visible = !1), null !== this._hand && (this._hand.visible = !1), this
    }
    update(t, e, s) {
      let i = null,
        r = null,
        n = null;
      const a = this._targetRay,
        o = this._grip,
        h = this._hand;
      if (t && "visible-blurred" !== e.session.visibilityState) {
        if (h && t.hand) {
          n = !0;
          for (const r of t.hand.values()) {
            const t = e.getJointPose(r, s),
              i = this._getHandJoint(h, r);
            null !== t && (i.matrix.fromArray(t.transform.matrix), i.matrix.decompose(i.position, i.rotation, i.scale), i.matrixWorldNeedsUpdate = !0, i.jointRadius = t.radius), i.visible = null !== t
          }
          const i = h.joints["index-finger-tip"].position.distanceTo(h.joints["thumb-tip"].position);
          h.inputState.pinching && i > .025 ? (h.inputState.pinching = !1, this.dispatchEvent({
            type: "pinchend",
            handedness: t.handedness,
            target: this
          })) : !h.inputState.pinching && i <= .015 && (h.inputState.pinching = !0, this.dispatchEvent({
            type: "pinchstart",
            handedness: t.handedness,
            target: this
          }))
        } else null !== o && t.gripSpace && (r = e.getPose(t.gripSpace, s), null !== r && (o.matrix.fromArray(r.transform.matrix), o.matrix.decompose(o.position, o.rotation, o.scale), o.matrixWorldNeedsUpdate = !0, r.linearVelocity ? (o.hasLinearVelocity = !0, o.linearVelocity.copy(r.linearVelocity)) : o.hasLinearVelocity = !1, r.angularVelocity ? (o.hasAngularVelocity = !0, o.angularVelocity.copy(r.angularVelocity)) : o.hasAngularVelocity = !1, o.eventsEnabled && o.dispatchEvent({
          type: "gripUpdated",
          data: t,
          target: this
        })));
        null !== a && (i = e.getPose(t.targetRaySpace, s), null === i && null !== r && (i = r), null !== i && (a.matrix.fromArray(i.transform.matrix), a.matrix.decompose(a.position, a.rotation, a.scale), a.matrixWorldNeedsUpdate = !0, i.linearVelocity ? (a.hasLinearVelocity = !0, a.linearVelocity.copy(i.linearVelocity)) : a.hasLinearVelocity = !1, i.angularVelocity ? (a.hasAngularVelocity = !0, a.angularVelocity.copy(i.angularVelocity)) : a.hasAngularVelocity = !1, this.dispatchEvent(Ys)))
      }
      return null !== a && (a.visible = null !== i), null !== o && (o.visible = null !== r), null !== h && (h.visible = null !== n), this
    }
    _getHandJoint(t, e) {
      if (void 0 === t.joints[e.jointName]) {
        const s = new Xs;
        s.matrixAutoUpdate = !1, s.visible = !1, t.joints[e.jointName] = s, t.add(s)
      }
      return t.joints[e.jointName]
    }
  },
  Zs = {
    aliceblue: 15792383,
    antiquewhite: 16444375,
    aqua: 65535,
    aquamarine: 8388564,
    azure: 15794175,
    beige: 16119260,
    bisque: 16770244,
    black: 0,
    blanchedalmond: 16772045,
    blue: 255,
    blueviolet: 9055202,
    brown: 10824234,
    burlywood: 14596231,
    cadetblue: 6266528,
    chartreuse: 8388352,
    chocolate: 13789470,
    coral: 16744272,
    cornflowerblue: 6591981,
    cornsilk: 16775388,
    crimson: 14423100,
    cyan: 65535,
    darkblue: 139,
    darkcyan: 35723,
    darkgoldenrod: 12092939,
    darkgray: 11119017,
    darkgreen: 25600,
    darkgrey: 11119017,
    darkkhaki: 12433259,
    darkmagenta: 9109643,
    darkolivegreen: 5597999,
    darkorange: 16747520,
    darkorchid: 10040012,
    darkred: 9109504,
    darksalmon: 15308410,
    darkseagreen: 9419919,
    darkslateblue: 4734347,
    darkslategray: 3100495,
    darkslategrey: 3100495,
    darkturquoise: 52945,
    darkviolet: 9699539,
    deeppink: 16716947,
    deepskyblue: 49151,
    dimgray: 6908265,
    dimgrey: 6908265,
    dodgerblue: 2003199,
    firebrick: 11674146,
    floralwhite: 16775920,
    forestgreen: 2263842,
    fuchsia: 16711935,
    gainsboro: 14474460,
    ghostwhite: 16316671,
    gold: 16766720,
    goldenrod: 14329120,
    gray: 8421504,
    green: 32768,
    greenyellow: 11403055,
    grey: 8421504,
    honeydew: 15794160,
    hotpink: 16738740,
    indianred: 13458524,
    indigo: 4915330,
    ivory: 16777200,
    khaki: 15787660,
    lavender: 15132410,
    lavenderblush: 16773365,
    lawngreen: 8190976,
    lemonchiffon: 16775885,
    lightblue: 11393254,
    lightcoral: 15761536,
    lightcyan: 14745599,
    lightgoldenrodyellow: 16448210,
    lightgray: 13882323,
    lightgreen: 9498256,
    lightgrey: 13882323,
    lightpink: 16758465,
    lightsalmon: 16752762,
    lightseagreen: 2142890,
    lightskyblue: 8900346,
    lightslategray: 7833753,
    lightslategrey: 7833753,
    lightsteelblue: 11584734,
    lightyellow: 16777184,
    lime: 65280,
    limegreen: 3329330,
    linen: 16445670,
    magenta: 16711935,
    maroon: 8388608,
    mediumaquamarine: 6737322,
    mediumblue: 205,
    mediumorchid: 12211667,
    mediumpurple: 9662683,
    mediumseagreen: 3978097,
    mediumslateblue: 8087790,
    mediumspringgreen: 64154,
    mediumturquoise: 4772300,
    mediumvioletred: 13047173,
    midnightblue: 1644912,
    mintcream: 16121850,
    mistyrose: 16770273,
    moccasin: 16770229,
    navajowhite: 16768685,
    navy: 128,
    oldlace: 16643558,
    olive: 8421376,
    olivedrab: 7048739,
    orange: 16753920,
    orangered: 16729344,
    orchid: 14315734,
    palegoldenrod: 15657130,
    palegreen: 10025880,
    paleturquoise: 11529966,
    palevioletred: 14381203,
    papayawhip: 16773077,
    peachpuff: 16767673,
    peru: 13468991,
    pink: 16761035,
    plum: 14524637,
    powderblue: 11591910,
    purple: 8388736,
    rebeccapurple: 6697881,
    red: 16711680,
    rosybrown: 12357519,
    royalblue: 4286945,
    saddlebrown: 9127187,
    salmon: 16416882,
    sandybrown: 16032864,
    seagreen: 3050327,
    seashell: 16774638,
    sienna: 10506797,
    silver: 12632256,
    skyblue: 8900331,
    slateblue: 6970061,
    slategray: 7372944,
    slategrey: 7372944,
    snow: 16775930,
    springgreen: 65407,
    steelblue: 4620980,
    tan: 13808780,
    teal: 32896,
    thistle: 14204888,
    tomato: 16737095,
    turquoise: 4251856,
    violet: 15631086,
    wheat: 16113331,
    white: 16777215,
    whitesmoke: 16119285,
    yellow: 16776960,
    yellowgreen: 10145074
  },
  $s = {
    h: 0,
    s: 0,
    l: 0
  },
  Qs = {
    h: 0,
    s: 0,
    l: 0
  };

function Ks(t, e, s) {
  return s < 0 && (s += 1), s > 1 && (s -= 1), s < 1 / 6 ? t + 6 * (e - t) * s : s < .5 ? e : s < 2 / 3 ? t + 6 * (e - t) * (2 / 3 - s) : t
}
var ti = class {
    constructor(t, e, s) {
      return this.isColor = !0, this.r = 1, this.g = 1, this.b = 1, this.set(t, e, s)
    }
    set(t, e, s) {
      if (void 0 === e && void 0 === s) {
        const e = t;
        e && e.isColor ? this.copy(e) : "number" == typeof e ? this.setHex(e) : "string" == typeof e && this.setStyle(e)
      } else this.setRGB(t, e, s);
      return this
    }
    setScalar(t) {
      return this.r = t, this.g = t, this.b = t, this
    }
    setHex(t, e = jt) {
      return t = Math.floor(t), this.r = (t >> 16 & 255) / 255, this.g = (t >> 8 & 255) / 255, this.b = (255 & t) / 255, es.colorSpaceToWorking(this, e), this
    }
    setRGB(t, e, s, i = es.workingColorSpace) {
      return this.r = t, this.g = e, this.b = s, es.colorSpaceToWorking(this, i), this
    }
    setHSL(t, e, s, i = es.workingColorSpace) {
      if (t = Fe(t, 1), e = Le(e, 0, 1), s = Le(s, 0, 1), 0 === e) this.r = this.g = this.b = s;
      else {
        const i = s <= .5 ? s * (1 + e) : s + e - s * e,
          r = 2 * s - i;
        this.r = Ks(r, i, t + 1 / 3), this.g = Ks(r, i, t), this.b = Ks(r, i, t - 1 / 3)
      }
      return es.colorSpaceToWorking(this, i), this
    }
    setStyle(t, e = jt) {
      function s(e) {
        void 0 !== e && parseFloat(e) < 1 && ze("Color: Alpha component of " + t + " will be ignored.")
      }
      let i;
      if (i = /^(\w+)\(([^\)]*)\)/.exec(t)) {
        let r;
        const n = i[2];
        switch (i[1]) {
          case "rgb":
          case "rgba":
            if (r = /^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(n)) return s(r[4]), this.setRGB(Math.min(255, parseInt(r[1], 10)) / 255, Math.min(255, parseInt(r[2], 10)) / 255, Math.min(255, parseInt(r[3], 10)) / 255, e);
            if (r = /^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(n)) return s(r[4]), this.setRGB(Math.min(100, parseInt(r[1], 10)) / 100, Math.min(100, parseInt(r[2], 10)) / 100, Math.min(100, parseInt(r[3], 10)) / 100, e);
            break;
          case "hsl":
          case "hsla":
            if (r = /^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(n)) return s(r[4]), this.setHSL(parseFloat(r[1]) / 360, parseFloat(r[2]) / 100, parseFloat(r[3]) / 100, e);
            break;
          default:
            ze("Color: Unknown color model " + t)
        }
      } else if (i = /^\#([A-Fa-f\d]+)$/.exec(t)) {
        const s = i[1],
          r = s.length;
        if (3 === r) return this.setRGB(parseInt(s.charAt(0), 16) / 15, parseInt(s.charAt(1), 16) / 15, parseInt(s.charAt(2), 16) / 15, e);
        if (6 === r) return this.setHex(parseInt(s, 16), e);
        ze("Color: Invalid hex color " + t)
      } else if (t && t.length > 0) return this.setColorName(t, e);
      return this
    }
    setColorName(t, e = jt) {
      const s = Zs[t.toLowerCase()];
      return void 0 !== s ? this.setHex(s, e) : ze("Color: Unknown color " + t), this
    }
    clone() {
      return new this.constructor(this.r, this.g, this.b)
    }
    copy(t) {
      return this.r = t.r, this.g = t.g, this.b = t.b, this
    }
    copySRGBToLinear(t) {
      return this.r = ss(t.r), this.g = ss(t.g), this.b = ss(t.b), this
    }
    copyLinearToSRGB(t) {
      return this.r = is(t.r), this.g = is(t.g), this.b = is(t.b), this
    }
    convertSRGBToLinear() {
      return this.copySRGBToLinear(this), this
    }
    convertLinearToSRGB() {
      return this.copyLinearToSRGB(this), this
    }
    getHex(t = jt) {
      return es.workingToColorSpace(ei.copy(this), t), 65536 * Math.round(Le(255 * ei.r, 0, 255)) + 256 * Math.round(Le(255 * ei.g, 0, 255)) + Math.round(Le(255 * ei.b, 0, 255))
    }
    getHexString(t = jt) {
      return ("000000" + this.getHex(t).toString(16)).slice(-6)
    }
    getHSL(t, e = es.workingColorSpace) {
      es.workingToColorSpace(ei.copy(this), e);
      const s = ei.r,
        i = ei.g,
        r = ei.b,
        n = Math.max(s, i, r),
        a = Math.min(s, i, r);
      let o, h;
      const l = (a + n) / 2;
      if (a === n) o = 0, h = 0;
      else {
        const t = n - a;
        switch (h = l <= .5 ? t / (n + a) : t / (2 - n - a), n) {
          case s:
            o = (i - r) / t + (i < r ? 6 : 0);
            break;
          case i:
            o = (r - s) / t + 2;
            break;
          case r:
            o = (s - i) / t + 4
        }
        o /= 6
      }
      return t.h = o, t.s = h, t.l = l, t
    }
    getRGB(t, e = es.workingColorSpace) {
      return es.workingToColorSpace(ei.copy(this), e), t.r = ei.r, t.g = ei.g, t.b = ei.b, t
    }
    getStyle(t = jt) {
      es.workingToColorSpace(ei.copy(this), t);
      const e = ei.r,
        s = ei.g,
        i = ei.b;
      return "srgb" !== t ? `color(${t} ${e.toFixed(3)} ${s.toFixed(3)} ${i.toFixed(3)})` : `rgb(${Math.round(255*e)},${Math.round(255*s)},${Math.round(255*i)})`
    }
    offsetHSL(t, e, s) {
      return this.getHSL($s), this.setHSL($s.h + t, $s.s + e, $s.l + s)
    }
    add(t) {
      return this.r += t.r, this.g += t.g, this.b += t.b, this
    }
    addColors(t, e) {
      return this.r = t.r + e.r, this.g = t.g + e.g, this.b = t.b + e.b, this
    }
    addScalar(t) {
      return this.r += t, this.g += t, this.b += t, this
    }
    sub(t) {
      return this.r = Math.max(0, this.r - t.r), this.g = Math.max(0, this.g - t.g), this.b = Math.max(0, this.b - t.b), this
    }
    multiply(t) {
      return this.r *= t.r, this.g *= t.g, this.b *= t.b, this
    }
    multiplyScalar(t) {
      return this.r *= t, this.g *= t, this.b *= t, this
    }
    lerp(t, e) {
      return this.r += (t.r - this.r) * e, this.g += (t.g - this.g) * e, this.b += (t.b - this.b) * e, this
    }
    lerpColors(t, e, s) {
      return this.r = t.r + (e.r - t.r) * s, this.g = t.g + (e.g - t.g) * s, this.b = t.b + (e.b - t.b) * s, this
    }
    lerpHSL(t, e) {
      this.getHSL($s), t.getHSL(Qs);
      const s = De($s.h, Qs.h, e),
        i = De($s.s, Qs.s, e),
        r = De($s.l, Qs.l, e);
      return this.setHSL(s, i, r), this
    }
    setFromVector3(t) {
      return this.r = t.x, this.g = t.y, this.b = t.z, this
    }
    applyMatrix3(t) {
      const e = this.r,
        s = this.g,
        i = this.b,
        r = t.elements;
      return this.r = r[0] * e + r[3] * s + r[6] * i, this.g = r[1] * e + r[4] * s + r[7] * i, this.b = r[2] * e + r[5] * s + r[8] * i, this
    }
    equals(t) {
      return t.r === this.r && t.g === this.g && t.b === this.b
    }
    fromArray(t, e = 0) {
      return this.r = t[e], this.g = t[e + 1], this.b = t[e + 2], this
    }
    toArray(t = [], e = 0) {
      return t[e] = this.r, t[e + 1] = this.g, t[e + 2] = this.b, t
    }
    fromBufferAttribute(t, e) {
      return this.r = t.getX(e), this.g = t.getY(e), this.b = t.getZ(e), this
    }
    toJSON() {
      return this.getHex()
    }*[Symbol.iterator]() {
      yield this.r, yield this.g, yield this.b
    }
  },
  ei = new ti;
ti.NAMES = Zs;
var si = class t {
    constructor(t, e = 25e-5) {
      this.isFogExp2 = !0, this.name = "", this.color = new ti(t), this.density = e
    }
    clone() {
      return new t(this.color, this.density)
    }
    toJSON() {
      return {
        type: "FogExp2",
        name: this.name,
        color: this.color.getHex(),
        density: this.density
      }
    }
  },
  ii = class t {
    constructor(t, e = 1, s = 1e3) {
      this.isFog = !0, this.name = "", this.color = new ti(t), this.near = e, this.far = s
    }
    clone() {
      return new t(this.color, this.near, this.far)
    }
    toJSON() {
      return {
        type: "Fog",
        name: this.name,
        color: this.color.getHex(),
        near: this.near,
        far: this.far
      }
    }
  },
  ri = class extends Hs {
    constructor() {
      super(), this.isScene = !0, this.type = "Scene", this.background = null, this.environment = null, this.fog = null, this.backgroundBlurriness = 0, this.backgroundIntensity = 1, this.backgroundRotation = new Is, this.environmentIntensity = 1, this.environmentRotation = new Is, this.overrideMaterial = null, "undefined" != typeof __THREE_DEVTOOLS__ && __THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe", {
        detail: this
      }))
    }
    copy(t, e) {
      return super.copy(t, e), null !== t.background && (this.background = t.background.clone()), null !== t.environment && (this.environment = t.environment.clone()), null !== t.fog && (this.fog = t.fog.clone()), this.backgroundBlurriness = t.backgroundBlurriness, this.backgroundIntensity = t.backgroundIntensity, this.backgroundRotation.copy(t.backgroundRotation), this.environmentIntensity = t.environmentIntensity, this.environmentRotation.copy(t.environmentRotation), null !== t.overrideMaterial && (this.overrideMaterial = t.overrideMaterial.clone()), this.matrixAutoUpdate = t.matrixAutoUpdate, this
    }
    toJSON(t) {
      const e = super.toJSON(t);
      return null !== this.fog && (e.object.fog = this.fog.toJSON()), e.object.backgroundBlurriness = this.backgroundBlurriness, e.object.backgroundIntensity = this.backgroundIntensity, e.object.backgroundRotation = this.backgroundRotation.toArray(), e.object.environmentIntensity = this.environmentIntensity, e.object.environmentRotation = this.environmentRotation.toArray(), e
    }
  },
  ni = new He,
  ai = new He,
  oi = new He,
  hi = new He,
  li = new He,
  ci = new He,
  ui = new He,
  di = new He,
  pi = new He,
  mi = new He,
  yi = new ds,
  gi = new ds,
  fi = new ds,
  xi = class t {
    constructor(t = new He, e = new He, s = new He) {
      this.a = t, this.b = e, this.c = s
    }
    static getNormal(t, e, s, i) {
      i.subVectors(s, e), ni.subVectors(t, e), i.cross(ni);
      const r = i.lengthSq();
      return r > 0 ? i.multiplyScalar(1 / Math.sqrt(r)) : i.set(0, 0, 0)
    }
    static getBarycoord(t, e, s, i, r) {
      ni.subVectors(i, e), ai.subVectors(s, e), oi.subVectors(t, e);
      const n = ni.dot(ni),
        a = ni.dot(ai),
        o = ni.dot(oi),
        h = ai.dot(ai),
        l = ai.dot(oi),
        c = n * h - a * a;
      if (0 === c) return r.set(0, 0, 0), null;
      const u = 1 / c,
        d = (h * o - a * l) * u,
        p = (n * l - a * o) * u;
      return r.set(1 - d - p, p, d)
    }
    static containsPoint(t, e, s, i) {
      return null !== this.getBarycoord(t, e, s, i, hi) && hi.x >= 0 && hi.y >= 0 && hi.x + hi.y <= 1
    }
    static getInterpolation(t, e, s, i, r, n, a, o) {
      return null === this.getBarycoord(t, e, s, i, hi) ? (o.x = 0, o.y = 0, "z" in o && (o.z = 0), "w" in o && (o.w = 0), null) : (o.setScalar(0), o.addScaledVector(r, hi.x), o.addScaledVector(n, hi.y), o.addScaledVector(a, hi.z), o)
    }
    static getInterpolatedAttribute(t, e, s, i, r, n) {
      return yi.setScalar(0), gi.setScalar(0), fi.setScalar(0), yi.fromBufferAttribute(t, e), gi.fromBufferAttribute(t, s), fi.fromBufferAttribute(t, i), n.setScalar(0), n.addScaledVector(yi, r.x), n.addScaledVector(gi, r.y), n.addScaledVector(fi, r.z), n
    }
    static isFrontFacing(t, e, s, i) {
      return ni.subVectors(s, e), ai.subVectors(t, e), ni.cross(ai).dot(i) < 0
    }
    set(t, e, s) {
      return this.a.copy(t), this.b.copy(e), this.c.copy(s), this
    }
    setFromPointsAndIndices(t, e, s, i) {
      return this.a.copy(t[e]), this.b.copy(t[s]), this.c.copy(t[i]), this
    }
    setFromAttributeAndIndices(t, e, s, i) {
      return this.a.fromBufferAttribute(t, e), this.b.fromBufferAttribute(t, s), this.c.fromBufferAttribute(t, i), this
    }
    clone() {
      return (new this.constructor).copy(this)
    }
    copy(t) {
      return this.a.copy(t.a), this.b.copy(t.b), this.c.copy(t.c), this
    }
    getArea() {
      return ni.subVectors(this.c, this.b), ai.subVectors(this.a, this.b), .5 * ni.cross(ai).length()
    }
    getMidpoint(t) {
      return t.addVectors(this.a, this.b).add(this.c).multiplyScalar(1 / 3)
    }
    getNormal(e) {
      return t.getNormal(this.a, this.b, this.c, e)
    }
    getPlane(t) {
      return t.setFromCoplanarPoints(this.a, this.b, this.c)
    }
    getBarycoord(e, s) {
      return t.getBarycoord(e, this.a, this.b, this.c, s)
    }
    getInterpolation(e, s, i, r, n) {
      return t.getInterpolation(e, this.a, this.b, this.c, s, i, r, n)
    }
    containsPoint(e) {
      return t.containsPoint(e, this.a, this.b, this.c)
    }
    isFrontFacing(e) {
      return t.isFrontFacing(this.a, this.b, this.c, e)
    }
    intersectsBox(t) {
      return t.intersectsTriangle(this)
    }
    closestPointToPoint(t, e) {
      const s = this.a,
        i = this.b,
        r = this.c;
      let n, a;
      li.subVectors(i, s), ci.subVectors(r, s), di.subVectors(t, s);
      const o = li.dot(di),
        h = ci.dot(di);
      if (o <= 0 && h <= 0) return e.copy(s);
      pi.subVectors(t, i);
      const l = li.dot(pi),
        c = ci.dot(pi);
      if (l >= 0 && c <= l) return e.copy(i);
      const u = o * c - l * h;
      if (u <= 0 && o >= 0 && l <= 0) return n = o / (o - l), e.copy(s).addScaledVector(li, n);
      mi.subVectors(t, r);
      const d = li.dot(mi),
        p = ci.dot(mi);
      if (p >= 0 && d <= p) return e.copy(r);
      const m = d * h - o * p;
      if (m <= 0 && h >= 0 && p <= 0) return a = h / (h - p), e.copy(s).addScaledVector(ci, a);
      const y = l * p - d * c;
      if (y <= 0 && c - l >= 0 && d - p >= 0) return ui.subVectors(r, i), a = (c - l) / (c - l + (d - p)), e.copy(i).addScaledVector(ui, a);
      const g = 1 / (y + m + u);
      return n = m * g, a = u * g, e.copy(s).addScaledVector(li, n).addScaledVector(ci, a)
    }
    equals(t) {
      return t.a.equals(this.a) && t.b.equals(this.b) && t.c.equals(this.c)
    }
  },
  vi = class {
    constructor(t = new He(1 / 0, 1 / 0, 1 / 0), e = new He(-1 / 0, -1 / 0, -1 / 0)) {
      this.isBox3 = !0, this.min = t, this.max = e
    }
    set(t, e) {
      return this.min.copy(t), this.max.copy(e), this
    }
    setFromArray(t) {
      this.makeEmpty();
      for (let e = 0, s = t.length; e < s; e += 3) this.expandByPoint(wi.fromArray(t, e));
      return this
    }
    setFromBufferAttribute(t) {
      this.makeEmpty();
      for (let e = 0, s = t.count; e < s; e++) this.expandByPoint(wi.fromBufferAttribute(t, e));
      return this
    }
    setFromPoints(t) {
      this.makeEmpty();
      for (let e = 0, s = t.length; e < s; e++) this.expandByPoint(t[e]);
      return this
    }
    setFromCenterAndSize(t, e) {
      const s = wi.copy(e).multiplyScalar(.5);
      return this.min.copy(t).sub(s), this.max.copy(t).add(s), this
    }
    setFromObject(t, e = !1) {
      return this.makeEmpty(), this.expandByObject(t, e)
    }
    clone() {
      return (new this.constructor).copy(this)
    }
    copy(t) {
      return this.min.copy(t.min), this.max.copy(t.max), this
    }
    makeEmpty() {
      return this.min.x = this.min.y = this.min.z = 1 / 0, this.max.x = this.max.y = this.max.z = -1 / 0, this
    }
    isEmpty() {
      return this.max.x < this.min.x || this.max.y < this.min.y || this.max.z < this.min.z
    }
    getCenter(t) {
      return this.isEmpty() ? t.set(0, 0, 0) : t.addVectors(this.min, this.max).multiplyScalar(.5)
    }
    getSize(t) {
      return this.isEmpty() ? t.set(0, 0, 0) : t.subVectors(this.max, this.min)
    }
    expandByPoint(t) {
      return this.min.min(t), this.max.max(t), this
    }
    expandByVector(t) {
      return this.min.sub(t), this.max.add(t), this
    }
    expandByScalar(t) {
      return this.min.addScalar(-t), this.max.addScalar(t), this
    }
    expandByObject(t, e = !1) {
      t.updateWorldMatrix(!1, !1);
      const s = t.geometry;
      if (void 0 !== s) {
        const i = s.getAttribute("position");
        if (!0 === e && void 0 !== i && !0 !== t.isInstancedMesh)
          for (let e = 0, s = i.count; e < s; e++) !0 === t.isMesh ? t.getVertexPosition(e, wi) : wi.fromBufferAttribute(i, e), wi.applyMatrix4(t.matrixWorld), this.expandByPoint(wi);
        else void 0 !== t.boundingBox ? (null === t.boundingBox && t.computeBoundingBox(), Mi.copy(t.boundingBox)) : (null === s.boundingBox && s.computeBoundingBox(), Mi.copy(s.boundingBox)), Mi.applyMatrix4(t.matrixWorld), this.union(Mi)
      }
      const i = t.children;
      for (let r = 0, n = i.length; r < n; r++) this.expandByObject(i[r], e);
      return this
    }
    containsPoint(t) {
      return t.x >= this.min.x && t.x <= this.max.x && t.y >= this.min.y && t.y <= this.max.y && t.z >= this.min.z && t.z <= this.max.z
    }
    containsBox(t) {
      return this.min.x <= t.min.x && t.max.x <= this.max.x && this.min.y <= t.min.y && t.max.y <= this.max.y && this.min.z <= t.min.z && t.max.z <= this.max.z
    }
    getParameter(t, e) {
      return e.set((t.x - this.min.x) / (this.max.x - this.min.x), (t.y - this.min.y) / (this.max.y - this.min.y), (t.z - this.min.z) / (this.max.z - this.min.z))
    }
    intersectsBox(t) {
      return t.max.x >= this.min.x && t.min.x <= this.max.x && t.max.y >= this.min.y && t.min.y <= this.max.y && t.max.z >= this.min.z && t.min.z <= this.max.z
    }
    intersectsSphere(t) {
      return this.clampPoint(t.center, wi), wi.distanceToSquared(t.center) <= t.radius * t.radius
    }
    intersectsPlane(t) {
      let e, s;
      return t.normal.x > 0 ? (e = t.normal.x * this.min.x, s = t.normal.x * this.max.x) : (e = t.normal.x * this.max.x, s = t.normal.x * this.min.x), t.normal.y > 0 ? (e += t.normal.y * this.min.y, s += t.normal.y * this.max.y) : (e += t.normal.y * this.max.y, s += t.normal.y * this.min.y), t.normal.z > 0 ? (e += t.normal.z * this.min.z, s += t.normal.z * this.max.z) : (e += t.normal.z * this.max.z, s += t.normal.z * this.min.z), e <= -t.constant && s >= -t.constant
    }
    intersectsTriangle(t) {
      if (this.isEmpty()) return !1;
      this.getCenter(Ii), Bi.subVectors(this.max, Ii), Si.subVectors(t.a, Ii), _i.subVectors(t.b, Ii), Ai.subVectors(t.c, Ii), Ti.subVectors(_i, Si), zi.subVectors(Ai, _i), Ci.subVectors(Si, Ai);
      let e = [0, -Ti.z, Ti.y, 0, -zi.z, zi.y, 0, -Ci.z, Ci.y, Ti.z, 0, -Ti.x, zi.z, 0, -zi.x, Ci.z, 0, -Ci.x, -Ti.y, Ti.x, 0, -zi.y, zi.x, 0, -Ci.y, Ci.x, 0];
      return !!Pi(e, Si, _i, Ai, Bi) && (e = [1, 0, 0, 0, 1, 0, 0, 0, 1], !!Pi(e, Si, _i, Ai, Bi) && (ki.crossVectors(Ti, zi), e = [ki.x, ki.y, ki.z], Pi(e, Si, _i, Ai, Bi)))
    }
    clampPoint(t, e) {
      return e.copy(t).clamp(this.min, this.max)
    }
    distanceToPoint(t) {
      return this.clampPoint(t, wi).distanceTo(t)
    }
    getBoundingSphere(t) {
      return this.isEmpty() ? t.makeEmpty() : (this.getCenter(t.center), t.radius = .5 * this.getSize(wi).length()), t
    }
    intersect(t) {
      return this.min.max(t.min), this.max.min(t.max), this.isEmpty() && this.makeEmpty(), this
    }
    union(t) {
      return this.min.min(t.min), this.max.max(t.max), this
    }
    applyMatrix4(t) {
      return this.isEmpty() || (bi[0].set(this.min.x, this.min.y, this.min.z).applyMatrix4(t), bi[1].set(this.min.x, this.min.y, this.max.z).applyMatrix4(t), bi[2].set(this.min.x, this.max.y, this.min.z).applyMatrix4(t), bi[3].set(this.min.x, this.max.y, this.max.z).applyMatrix4(t), bi[4].set(this.max.x, this.min.y, this.min.z).applyMatrix4(t), bi[5].set(this.max.x, this.min.y, this.max.z).applyMatrix4(t), bi[6].set(this.max.x, this.max.y, this.min.z).applyMatrix4(t), bi[7].set(this.max.x, this.max.y, this.max.z).applyMatrix4(t), this.setFromPoints(bi)), this
    }
    translate(t) {
      return this.min.add(t), this.max.add(t), this
    }
    equals(t) {
      return t.min.equals(this.min) && t.max.equals(this.max)
    }
    toJSON() {
      return {
        min: this.min.toArray(),
        max: this.max.toArray()
      }
    }
    fromJSON(t) {
      return this.min.fromArray(t.min), this.max.fromArray(t.max), this
    }
  },
  bi = [new He, new He, new He, new He, new He, new He, new He, new He],
  wi = new He,
  Mi = new vi,
  Si = new He,
  _i = new He,
  Ai = new He,
  Ti = new He,
  zi = new He,
  Ci = new He,
  Ii = new He,
  Bi = new He,
  ki = new He,
  Oi = new He;

function Pi(t, e, s, i, r) {
  for (let n = 0, a = t.length - 3; n <= a; n += 3) {
    Oi.fromArray(t, n);
    const a = r.x * Math.abs(Oi.x) + r.y * Math.abs(Oi.y) + r.z * Math.abs(Oi.z),
      o = e.dot(Oi),
      h = s.dot(Oi),
      l = i.dot(Oi);
    if (Math.max(-Math.max(o, h, l), Math.min(o, h, l)) > a) return !1
  }
  return !0
}
var Ri = Ei();

function Ei() {
  const t = new ArrayBuffer(4),
    e = new Float32Array(t),
    s = new Uint32Array(t),
    i = new Uint32Array(512),
    r = new Uint32Array(512);
  for (let h = 0; h < 256; ++h) {
    const t = h - 127;
    t < -27 ? (i[h] = 0, i[256 | h] = 32768, r[h] = 24, r[256 | h] = 24) : t < -14 ? (i[h] = 1024 >> -t - 14, i[256 | h] = 1024 >> -t - 14 | 32768, r[h] = -t - 1, r[256 | h] = -t - 1) : t <= 15 ? (i[h] = t + 15 << 10, i[256 | h] = t + 15 << 10 | 32768, r[h] = 13, r[256 | h] = 13) : t < 128 ? (i[h] = 31744, i[256 | h] = 64512, r[h] = 24, r[256 | h] = 24) : (i[h] = 31744, i[256 | h] = 64512, r[h] = 13, r[256 | h] = 13)
  }
  const n = new Uint32Array(2048),
    a = new Uint32Array(64),
    o = new Uint32Array(64);
  for (let h = 1; h < 1024; ++h) {
    let t = h << 13,
      e = 0;
    for (; !(8388608 & t);) t <<= 1, e -= 8388608;
    t &= -8388609, e += 947912704, n[h] = t | e
  }
  for (let h = 1024; h < 2048; ++h) n[h] = 939524096 + (h - 1024 << 13);
  for (let h = 1; h < 31; ++h) a[h] = h << 23;
  a[31] = 1199570944, a[32] = 2147483648;
  for (let h = 33; h < 63; ++h) a[h] = 2147483648 + (h - 32 << 23);
  a[63] = 3347054592;
  for (let h = 1; h < 64; ++h) 32 !== h && (o[h] = 1024);
  return {
    floatView: e,
    uint32View: s,
    baseTable: i,
    shiftTable: r,
    mantissaTable: n,
    exponentTable: a,
    offsetTable: o
  }
}

function Ni(t) {
  Math.abs(t) > 65504 && ze("DataUtils.toHalfFloat(): Value out of range."), t = Le(t, -65504, 65504), Ri.floatView[0] = t;
  const e = Ri.uint32View[0],
    s = e >> 23 & 511;
  return Ri.baseTable[s] + ((8388607 & e) >> Ri.shiftTable[s])
}

function Vi(t) {
  const e = t >> 10;
  return Ri.uint32View[0] = Ri.mantissaTable[Ri.offsetTable[e] + (1023 & t)] + Ri.exponentTable[e], Ri.floatView[0]
}
var Li, Fi = class {
    static toHalfFloat(t) {
      return Ni(t)
    }
    static fromHalfFloat(t) {
      return Vi(t)
    }
  },
  Di = new He,
  Ui = new Je,
  ji = 0,
  Wi = class extends Oe {
    constructor(t, e, s = !1) {
      if (super(), Array.isArray(t)) throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");
      this.isBufferAttribute = !0, Object.defineProperty(this, "id", {
        value: ji++
      }), this.name = "", this.array = t, this.itemSize = e, this.count = void 0 !== t ? t.length / e : 0, this.normalized = s, this.usage = Kt, this.updateRanges = [], this.gpuType = T, this.version = 0
    }
    onUploadCallback() {}
    set needsUpdate(t) {
      !0 === t && this.version++
    }
    setUsage(t) {
      return this.usage = t, this
    }
    addUpdateRange(t, e) {
      this.updateRanges.push({
        start: t,
        count: e
      })
    }
    clearUpdateRanges() {
      this.updateRanges.length = 0
    }
    copy(t) {
      return this.name = t.name, this.array = new t.array.constructor(t.array), this.itemSize = t.itemSize, this.count = t.count, this.normalized = t.normalized, this.usage = t.usage, this.gpuType = t.gpuType, this
    }
    copyAt(t, e, s) {
      t *= this.itemSize, s *= e.itemSize;
      for (let i = 0, r = this.itemSize; i < r; i++) this.array[t + i] = e.array[s + i];
      return this
    }
    copyArray(t) {
      return this.array.set(t), this
    }
    applyMatrix3(t) {
      if (2 === this.itemSize)
        for (let e = 0, s = this.count; e < s; e++) Ui.fromBufferAttribute(this, e), Ui.applyMatrix3(t), this.setXY(e, Ui.x, Ui.y);
      else if (3 === this.itemSize)
        for (let e = 0, s = this.count; e < s; e++) Di.fromBufferAttribute(this, e), Di.applyMatrix3(t), this.setXYZ(e, Di.x, Di.y, Di.z);
      return this
    }
    applyMatrix4(t) {
      for (let e = 0, s = this.count; e < s; e++) Di.fromBufferAttribute(this, e), Di.applyMatrix4(t), this.setXYZ(e, Di.x, Di.y, Di.z);
      return this
    }
    applyNormalMatrix(t) {
      for (let e = 0, s = this.count; e < s; e++) Di.fromBufferAttribute(this, e), Di.applyNormalMatrix(t), this.setXYZ(e, Di.x, Di.y, Di.z);
      return this
    }
    transformDirection(t) {
      for (let e = 0, s = this.count; e < s; e++) Di.fromBufferAttribute(this, e), Di.transformDirection(t), this.setXYZ(e, Di.x, Di.y, Di.z);
      return this
    }
    set(t, e = 0) {
      return this.array.set(t, e), this
    }
    getComponent(t, e) {
      let s = this.array[t * this.itemSize + e];
      return this.normalized && (s = Ue(s, this.array)), s
    }
    setComponent(t, e, s) {
      return this.normalized && (s = je(s, this.array)), this.array[t * this.itemSize + e] = s, this
    }
    getX(t) {
      let e = this.array[t * this.itemSize];
      return this.normalized && (e = Ue(e, this.array)), e
    }
    setX(t, e) {
      return this.normalized && (e = je(e, this.array)), this.array[t * this.itemSize] = e, this
    }
    getY(t) {
      let e = this.array[t * this.itemSize + 1];
      return this.normalized && (e = Ue(e, this.array)), e
    }
    setY(t, e) {
      return this.normalized && (e = je(e, this.array)), this.array[t * this.itemSize + 1] = e, this
    }
    getZ(t) {
      let e = this.array[t * this.itemSize + 2];
      return this.normalized && (e = Ue(e, this.array)), e
    }
    setZ(t, e) {
      return this.normalized && (e = je(e, this.array)), this.array[t * this.itemSize + 2] = e, this
    }
    getW(t) {
      let e = this.array[t * this.itemSize + 3];
      return this.normalized && (e = Ue(e, this.array)), e
    }
    setW(t, e) {
      return this.normalized && (e = je(e, this.array)), this.array[t * this.itemSize + 3] = e, this
    }
    setXY(t, e, s) {
      return t *= this.itemSize, this.normalized && (e = je(e, this.array), s = je(s, this.array)), this.array[t + 0] = e, this.array[t + 1] = s, this
    }
    setXYZ(t, e, s, i) {
      return t *= this.itemSize, this.normalized && (e = je(e, this.array), s = je(s, this.array), i = je(i, this.array)), this.array[t + 0] = e, this.array[t + 1] = s, this.array[t + 2] = i, this
    }
    setXYZW(t, e, s, i, r) {
      return t *= this.itemSize, this.normalized && (e = je(e, this.array), s = je(s, this.array), i = je(i, this.array), r = je(r, this.array)), this.array[t + 0] = e, this.array[t + 1] = s, this.array[t + 2] = i, this.array[t + 3] = r, this
    }
    onUpload(t) {
      return this.onUploadCallback = t, this
    }
    clone() {
      return new this.constructor(this.array, this.itemSize).copy(this)
    }
    toJSON() {
      const t = {
        itemSize: this.itemSize,
        type: this.array.constructor.name,
        array: Array.from(this.array),
        normalized: this.normalized
      };
      return t.name = this.name, t.usage = this.usage, t.gpuType = this.gpuType, t
    }
    dispose() {
      this.dispatchEvent({
        type: "dispose"
      })
    }
  },
  Ji = class extends Wi {
    constructor(t, e, s) {
      super(new Int8Array(t), e, s)
    }
  },
  qi = class extends Wi {
    constructor(t, e, s) {
      super(new Uint8Array(t), e, s)
    }
  },
  Hi = class extends Wi {
    constructor(t, e, s) {
      super(new Uint8ClampedArray(t), e, s)
    }
  },
  Xi = class extends Wi {
    constructor(t, e, s) {
      super(new Int16Array(t), e, s)
    }
  },
  Yi = class extends Wi {
    constructor(t, e, s) {
      super(new Uint16Array(t), e, s)
    }
  },
  Gi = class extends Wi {
    constructor(t, e, s) {
      super(new Int32Array(t), e, s)
    }
  },
  Zi = class extends Wi {
    constructor(t, e, s) {
      super(new Uint32Array(t), e, s)
    }
  },
  $i = class extends Wi {
    constructor(t, e, s) {
      super(new Uint16Array(t), e, s), this.isFloat16BufferAttribute = !0
    }
    getX(t) {
      let e = Vi(this.array[t * this.itemSize]);
      return this.normalized && (e = Ue(e, this.array)), e
    }
    setX(t, e) {
      return this.normalized && (e = je(e, this.array)), this.array[t * this.itemSize] = Ni(e), this
    }
    getY(t) {
      let e = Vi(this.array[t * this.itemSize + 1]);
      return this.normalized && (e = Ue(e, this.array)), e
    }
    setY(t, e) {
      return this.normalized && (e = je(e, this.array)), this.array[t * this.itemSize + 1] = Ni(e), this
    }
    getZ(t) {
      let e = Vi(this.array[t * this.itemSize + 2]);
      return this.normalized && (e = Ue(e, this.array)), e
    }
    setZ(t, e) {
      return this.normalized && (e = je(e, this.array)), this.array[t * this.itemSize + 2] = Ni(e), this
    }
    getW(t) {
      let e = Vi(this.array[t * this.itemSize + 3]);
      return this.normalized && (e = Ue(e, this.array)), e
    }
    setW(t, e) {
      return this.normalized && (e = je(e, this.array)), this.array[t * this.itemSize + 3] = Ni(e), this
    }
    setXY(t, e, s) {
      return t *= this.itemSize, this.normalized && (e = je(e, this.array), s = je(s, this.array)), this.array[t + 0] = Ni(e), this.array[t + 1] = Ni(s), this
    }
    setXYZ(t, e, s, i) {
      return t *= this.itemSize, this.normalized && (e = je(e, this.array), s = je(s, this.array), i = je(i, this.array)), this.array[t + 0] = Ni(e), this.array[t + 1] = Ni(s), this.array[t + 2] = Ni(i), this
    }
    setXYZW(t, e, s, i, r) {
      return t *= this.itemSize, this.normalized && (e = je(e, this.array), s = je(s, this.array), i = je(i, this.array), r = je(r, this.array)), this.array[t + 0] = Ni(e), this.array[t + 1] = Ni(s), this.array[t + 2] = Ni(i), this.array[t + 3] = Ni(r), this
    }
  },
  Qi = class extends Wi {
    constructor(t, e, s) {
      super(new Float32Array(t), e, s)
    }
  },
  Ki = new vi,
  tr = new He,
  er = new He,
  sr = class {
    constructor(t = new He, e = -1) {
      this.isSphere = !0, this.center = t, this.radius = e
    }
    set(t, e) {
      return this.center.copy(t), this.radius = e, this
    }
    setFromPoints(t, e) {
      const s = this.center;
      void 0 !== e ? s.copy(e) : Ki.setFromPoints(t).getCenter(s);
      let i = 0;
      for (let r = 0, n = t.length; r < n; r++) i = Math.max(i, s.distanceToSquared(t[r]));
      return this.radius = Math.sqrt(i), this
    }
    copy(t) {
      return this.center.copy(t.center), this.radius = t.radius, this
    }
    isEmpty() {
      return this.radius < 0
    }
    makeEmpty() {
      return this.center.set(0, 0, 0), this.radius = -1, this
    }
    containsPoint(t) {
      return t.distanceToSquared(this.center) <= this.radius * this.radius
    }
    distanceToPoint(t) {
      return t.distanceTo(this.center) - this.radius
    }
    intersectsSphere(t) {
      const e = this.radius + t.radius;
      return t.center.distanceToSquared(this.center) <= e * e
    }
    intersectsBox(t) {
      return t.intersectsSphere(this)
    }
    intersectsPlane(t) {
      return Math.abs(t.distanceToPoint(this.center)) <= this.radius
    }
    clampPoint(t, e) {
      const s = this.center.distanceToSquared(t);
      return e.copy(t), s > this.radius * this.radius && (e.sub(this.center).normalize(), e.multiplyScalar(this.radius).add(this.center)), e
    }
    getBoundingBox(t) {
      return this.isEmpty() ? (t.makeEmpty(), t) : (t.set(this.center, this.center), t.expandByScalar(this.radius), t)
    }
    applyMatrix4(t) {
      return this.center.applyMatrix4(t), this.radius = this.radius * t.getMaxScaleOnAxis(), this
    }
    translate(t) {
      return this.center.add(t), this
    }
    expandByPoint(t) {
      if (this.isEmpty()) return this.center.copy(t), this.radius = 0, this;
      tr.subVectors(t, this.center);
      const e = tr.lengthSq();
      if (e > this.radius * this.radius) {
        const t = Math.sqrt(e),
          s = .5 * (t - this.radius);
        this.center.addScaledVector(tr, s / t), this.radius += s
      }
      return this
    }
    union(t) {
      return t.isEmpty() ? this : this.isEmpty() ? (this.copy(t), this) : (!0 === this.center.equals(t.center) ? this.radius = Math.max(this.radius, t.radius) : (er.subVectors(t.center, this.center).setLength(t.radius), this.expandByPoint(tr.copy(t.center).add(er)), this.expandByPoint(tr.copy(t.center).sub(er))), this)
    }
    equals(t) {
      return t.center.equals(this.center) && t.radius === this.radius
    }
    clone() {
      return (new this.constructor).copy(this)
    }
    toJSON() {
      return {
        radius: this.radius,
        center: this.center.toArray()
      }
    }
    fromJSON(t) {
      return this.radius = t.radius, this.center.fromArray(t.center), this
    }
  },
  ir = 0,
  rr = new vs,
  nr = new Hs,
  ar = new He,
  or = new vi,
  hr = new vi,
  lr = new He,
  cr = class t extends Oe {
    constructor() {
      super(), this.isBufferGeometry = !0, Object.defineProperty(this, "id", {
        value: ir++
      }), this.uuid = Ve(), this.name = "", this.type = "BufferGeometry", this.index = null, this.indirect = null, this.indirectOffset = 0, this.attributes = {}, this.morphAttributes = {}, this.morphTargetsRelative = !1, this.groups = [], this.boundingBox = null, this.boundingSphere = null, this.drawRange = {
        start: 0,
        count: 1 / 0
      }, this.userData = {}, this._transformed = !1
    }
    getIndex() {
      return this.index
    }
    setIndex(t) {
      return this.index = Array.isArray(t) ? new(function(t) {
        for (let e = t.length - 1; e >= 0; --e)
          if (t[e] >= 65535) return !0;
        return !1
      }(t) ? Zi : Yi)(t, 1) : t, this
    }
    setIndirect(t, e = 0) {
      return this.indirect = t, this.indirectOffset = e, this
    }
    getIndirect() {
      return this.indirect
    }
    getAttribute(t) {
      return this.attributes[t]
    }
    setAttribute(t, e) {
      return this.attributes[t] = e, this
    }
    deleteAttribute(t) {
      return delete this.attributes[t], this
    }
    hasAttribute(t) {
      return void 0 !== this.attributes[t]
    }
    addGroup(t, e, s = 0) {
      this.groups.push({
        start: t,
        count: e,
        materialIndex: s
      })
    }
    clearGroups() {
      this.groups = []
    }
    setDrawRange(t, e) {
      this.drawRange.start = t, this.drawRange.count = e
    }
    applyMatrix4(t) {
      const e = this.attributes.position;
      void 0 !== e && (e.applyMatrix4(t), e.needsUpdate = !0);
      const s = this.attributes.normal;
      if (void 0 !== s) {
        const e = (new Ge).getNormalMatrix(t);
        s.applyNormalMatrix(e), s.needsUpdate = !0
      }
      const i = this.attributes.tangent;
      return void 0 !== i && (i.transformDirection(t), i.needsUpdate = !0), null !== this.boundingBox && this.computeBoundingBox(), null !== this.boundingSphere && this.computeBoundingSphere(), this._transformed = !0, this
    }
    applyQuaternion(t) {
      return rr.makeRotationFromQuaternion(t), this.applyMatrix4(rr), this
    }
    rotateX(t) {
      return rr.makeRotationX(t), this.applyMatrix4(rr), this
    }
    rotateY(t) {
      return rr.makeRotationY(t), this.applyMatrix4(rr), this
    }
    rotateZ(t) {
      return rr.makeRotationZ(t), this.applyMatrix4(rr), this
    }
    translate(t, e, s) {
      return rr.makeTranslation(t, e, s), this.applyMatrix4(rr), this
    }
    scale(t, e, s) {
      return rr.makeScale(t, e, s), this.applyMatrix4(rr), this
    }
    lookAt(t) {
      return nr.lookAt(t), nr.updateMatrix(), this.applyMatrix4(nr.matrix), this
    }
    center() {
      return this.computeBoundingBox(), this.boundingBox.getCenter(ar).negate(), this.translate(ar.x, ar.y, ar.z), this
    }
    setFromPoints(t) {
      const e = this.getAttribute("position");
      if (void 0 === e) {
        const e = [];
        for (let s = 0, i = t.length; s < i; s++) {
          const i = t[s];
          e.push(i.x, i.y, i.z || 0)
        }
        this.setAttribute("position", new Qi(e, 3))
      } else {
        const s = Math.min(t.length, e.count);
        for (let i = 0; i < s; i++) {
          const s = t[i];
          e.setXYZ(i, s.x, s.y, s.z || 0)
        }
        t.length > e.count && ze("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."), e.needsUpdate = !0
      }
      return this
    }
    computeBoundingBox() {
      null === this.boundingBox && (this.boundingBox = new vi);
      const t = this.attributes.position,
        e = this.morphAttributes.position;
      if (t && t.isGLBufferAttribute) return Ce("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.", this), void this.boundingBox.set(new He(-1 / 0, -1 / 0, -1 / 0), new He(1 / 0, 1 / 0, 1 / 0));
      if (void 0 !== t) {
        if (this.boundingBox.setFromBufferAttribute(t), e)
          for (let s = 0, i = e.length; s < i; s++) or.setFromBufferAttribute(e[s]), this.morphTargetsRelative ? (lr.addVectors(this.boundingBox.min, or.min), this.boundingBox.expandByPoint(lr), lr.addVectors(this.boundingBox.max, or.max), this.boundingBox.expandByPoint(lr)) : (this.boundingBox.expandByPoint(or.min), this.boundingBox.expandByPoint(or.max))
      } else this.boundingBox.makeEmpty();
      (isNaN(this.boundingBox.min.x) || isNaN(this.boundingBox.min.y) || isNaN(this.boundingBox.min.z)) && Ce('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.', this)
    }
    computeBoundingSphere() {
      null === this.boundingSphere && (this.boundingSphere = new sr);
      const t = this.attributes.position,
        e = this.morphAttributes.position;
      if (t && t.isGLBufferAttribute) return Ce("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.", this), void this.boundingSphere.set(new He, 1 / 0);
      if (t) {
        const s = this.boundingSphere.center;
        if (or.setFromBufferAttribute(t), e)
          for (let t = 0, r = e.length; t < r; t++) hr.setFromBufferAttribute(e[t]), this.morphTargetsRelative ? (lr.addVectors(or.min, hr.min), or.expandByPoint(lr), lr.addVectors(or.max, hr.max), or.expandByPoint(lr)) : (or.expandByPoint(hr.min), or.expandByPoint(hr.max));
        or.getCenter(s);
        let i = 0;
        for (let e = 0, r = t.count; e < r; e++) lr.fromBufferAttribute(t, e), i = Math.max(i, s.distanceToSquared(lr));
        if (e)
          for (let r = 0, n = e.length; r < n; r++) {
            const n = e[r],
              a = this.morphTargetsRelative;
            for (let e = 0, r = n.count; e < r; e++) lr.fromBufferAttribute(n, e), a && (ar.fromBufferAttribute(t, e), lr.add(ar)), i = Math.max(i, s.distanceToSquared(lr))
          }
        this.boundingSphere.radius = Math.sqrt(i), isNaN(this.boundingSphere.radius) && Ce('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.', this)
      }
    }
    computeTangents() {
      const t = this.index,
        e = this.attributes;
      if (null === t || void 0 === e.position || void 0 === e.normal || void 0 === e.uv) return void Ce("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");
      const s = e.position,
        i = e.normal,
        r = e.uv;
      let n = this.getAttribute("tangent");
      void 0 !== n && n.count === s.count || (n = new Wi(new Float32Array(4 * s.count), 4), this.setAttribute("tangent", n));
      const a = [],
        o = [];
      for (let S = 0; S < s.count; S++) a[S] = new He, o[S] = new He;
      const h = new He,
        l = new He,
        c = new He,
        u = new Je,
        d = new Je,
        p = new Je,
        m = new He,
        y = new He;

      function g(t, e, i) {
        h.fromBufferAttribute(s, t), l.fromBufferAttribute(s, e), c.fromBufferAttribute(s, i), u.fromBufferAttribute(r, t), d.fromBufferAttribute(r, e), p.fromBufferAttribute(r, i), l.sub(h), c.sub(h), d.sub(u), p.sub(u);
        const n = 1 / (d.x * p.y - p.x * d.y);
        isFinite(n) && (m.copy(l).multiplyScalar(p.y).addScaledVector(c, -d.y).multiplyScalar(n), y.copy(c).multiplyScalar(d.x).addScaledVector(l, -p.x).multiplyScalar(n), a[t].add(m), a[e].add(m), a[i].add(m), o[t].add(y), o[e].add(y), o[i].add(y))
      }
      let f = this.groups;
      0 === f.length && (f = [{
        start: 0,
        count: t.count
      }]);
      for (let S = 0, _ = f.length; S < _; ++S) {
        const e = f[S],
          s = e.start;
        for (let i = s, r = s + e.count; i < r; i += 3) g(t.getX(i + 0), t.getX(i + 1), t.getX(i + 2))
      }
      const x = new He,
        v = new He,
        b = new He,
        w = new He;

      function M(t) {
        b.fromBufferAttribute(i, t), w.copy(b);
        const e = a[t];
        x.copy(e), x.sub(b.multiplyScalar(b.dot(e))).normalize(), v.crossVectors(w, e);
        const s = v.dot(o[t]) < 0 ? -1 : 1;
        n.setXYZW(t, x.x, x.y, x.z, s)
      }
      for (let S = 0, _ = f.length; S < _; ++S) {
        const e = f[S],
          s = e.start;
        for (let i = s, r = s + e.count; i < r; i += 3) M(t.getX(i + 0)), M(t.getX(i + 1)), M(t.getX(i + 2))
      }
      this._transformed = !0
    }
    computeVertexNormals() {
      const t = this.index,
        e = this.getAttribute("position");
      if (void 0 !== e) {
        let s = this.getAttribute("normal");
        if (void 0 === s || s.count !== e.count) s = new Wi(new Float32Array(3 * e.count), 3), this.setAttribute("normal", s);
        else
          for (let t = 0, e = s.count; t < e; t++) s.setXYZ(t, 0, 0, 0);
        const i = new He,
          r = new He,
          n = new He,
          a = new He,
          o = new He,
          h = new He,
          l = new He,
          c = new He;
        if (t)
          for (let u = 0, d = t.count; u < d; u += 3) {
            const d = t.getX(u + 0),
              p = t.getX(u + 1),
              m = t.getX(u + 2);
            i.fromBufferAttribute(e, d), r.fromBufferAttribute(e, p), n.fromBufferAttribute(e, m), l.subVectors(n, r), c.subVectors(i, r), l.cross(c), a.fromBufferAttribute(s, d), o.fromBufferAttribute(s, p), h.fromBufferAttribute(s, m), a.add(l), o.add(l), h.add(l), s.setXYZ(d, a.x, a.y, a.z), s.setXYZ(p, o.x, o.y, o.z), s.setXYZ(m, h.x, h.y, h.z)
          } else
            for (let t = 0, u = e.count; t < u; t += 3) i.fromBufferAttribute(e, t + 0), r.fromBufferAttribute(e, t + 1), n.fromBufferAttribute(e, t + 2), l.subVectors(n, r), c.subVectors(i, r), l.cross(c), s.setXYZ(t + 0, l.x, l.y, l.z), s.setXYZ(t + 1, l.x, l.y, l.z), s.setXYZ(t + 2, l.x, l.y, l.z);
        this.normalizeNormals(), s.needsUpdate = !0
      }
    }
    normalizeNormals() {
      const t = this.attributes.normal;
      for (let e = 0, s = t.count; e < s; e++) lr.fromBufferAttribute(t, e), lr.normalize(), t.setXYZ(e, lr.x, lr.y, lr.z)
    }
    toNonIndexed() {
      function e(t, e) {
        const s = t.array,
          i = t.itemSize,
          r = t.normalized,
          n = new s.constructor(e.length * i);
        let a = 0,
          o = 0;
        for (let h = 0, l = e.length; h < l; h++) {
          a = t.isInterleavedBufferAttribute ? e[h] * t.data.stride + t.offset : e[h] * i;
          for (let t = 0; t < i; t++) n[o++] = s[a++]
        }
        return new Wi(n, i, r)
      }
      if (null === this.index) return ze("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."), this;
      const s = new t,
        i = this.index.array,
        r = this.attributes;
      for (const t in r) {
        const n = e(r[t], i);
        s.setAttribute(t, n)
      }
      const n = this.morphAttributes;
      for (const t in n) {
        const r = [],
          a = n[t];
        for (let t = 0, s = a.length; t < s; t++) {
          const s = e(a[t], i);
          r.push(s)
        }
        s.morphAttributes[t] = r
      }
      s.morphTargetsRelative = this.morphTargetsRelative;
      const a = this.groups;
      for (let t = 0, o = a.length; t < o; t++) {
        const e = a[t];
        s.addGroup(e.start, e.count, e.materialIndex)
      }
      return s
    }
    toJSON() {
      const t = {
        metadata: {
          version: 4.7,
          type: "BufferGeometry",
          generator: "BufferGeometry.toJSON"
        }
      };
      if (t.uuid = this.uuid, t.type = void 0 !== this.parameters && !0 === this._transformed ? "BufferGeometry" : this.type, t.name = this.name, Object.keys(this.userData).length > 0 && (t.userData = this.userData), void 0 !== this.parameters && !0 !== this._transformed) {
        const e = this.parameters;
        for (const s in e) void 0 !== e[s] && (t[s] = e[s]);
        return t
      }
      t.data = {
        attributes: {}
      };
      const e = this.index;
      null !== e && (t.data.index = {
        type: e.array.constructor.name,
        array: Array.prototype.slice.call(e.array)
      });
      const s = this.attributes;
      for (const o in s) t.data.attributes[o] = s[o].toJSON(t.data);
      const i = {};
      let r = !1;
      for (const o in this.morphAttributes) {
        const e = this.morphAttributes[o],
          s = [];
        for (let i = 0, r = e.length; i < r; i++) s.push(e[i].toJSON(t.data));
        s.length > 0 && (i[o] = s, r = !0)
      }
      r && (t.data.morphAttributes = i, t.data.morphTargetsRelative = this.morphTargetsRelative);
      const n = this.groups;
      n.length > 0 && (t.data.groups = JSON.parse(JSON.stringify(n)));
      const a = this.boundingSphere;
      return null !== a && (t.data.boundingSphere = a.toJSON()), t
    }
    clone() {
      return (new this.constructor).copy(this)
    }
    copy(t) {
      this.index = null, this.attributes = {}, this.morphAttributes = {}, this.groups = [], this.boundingBox = null, this.boundingSphere = null;
      const e = {};
      this.name = t.name;
      const s = t.index;
      null !== s && this.setIndex(s.clone());
      const i = t.attributes;
      for (const h in i) this.setAttribute(h, i[h].clone(e));
      const r = t.morphAttributes;
      for (const h in r) {
        const t = [],
          s = r[h];
        for (let i = 0, r = s.length; i < r; i++) t.push(s[i].clone(e));
        this.morphAttributes[h] = t
      }
      this.morphTargetsRelative = t.morphTargetsRelative;
      const n = t.groups;
      for (let h = 0, l = n.length; h < l; h++) {
        const t = n[h];
        this.addGroup(t.start, t.count, t.materialIndex)
      }
      const a = t.boundingBox;
      null !== a && (this.boundingBox = a.clone());
      const o = t.boundingSphere;
      return null !== o && (this.boundingSphere = o.clone()), this.drawRange.start = t.drawRange.start, this.drawRange.count = t.drawRange.count, this.userData = t.userData, this._transformed = t._transformed, this
    }
    dispose() {
      this.dispatchEvent({
        type: "dispose"
      })
    }
  },
  ur = class {
    constructor(t, e) {
      this.isInterleavedBuffer = !0, this.array = t, this.stride = e, this.count = void 0 !== t ? t.length / e : 0, this.usage = Kt, this.updateRanges = [], this.version = 0, this.uuid = Ve()
    }
    onUploadCallback() {}
    set needsUpdate(t) {
      !0 === t && this.version++
    }
    setUsage(t) {
      return this.usage = t, this
    }
    addUpdateRange(t, e) {
      this.updateRanges.push({
        start: t,
        count: e
      })
    }
    clearUpdateRanges() {
      this.updateRanges.length = 0
    }
    copy(t) {
      return this.array = new t.array.constructor(t.array), this.count = t.count, this.stride = t.stride, this.usage = t.usage, this
    }
    copyAt(t, e, s) {
      t *= this.stride, s *= e.stride;
      for (let i = 0, r = this.stride; i < r; i++) this.array[t + i] = e.array[s + i];
      return this
    }
    set(t, e = 0) {
      return this.array.set(t, e), this
    }
    clone(t) {
      void 0 === t.arrayBuffers && (t.arrayBuffers = {}), void 0 === this.array.buffer._uuid && (this.array.buffer._uuid = Ve()), void 0 === t.arrayBuffers[this.array.buffer._uuid] && (t.arrayBuffers[this.array.buffer._uuid] = this.array.slice(0).buffer);
      const e = new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),
        s = new this.constructor(e, this.stride);
      return s.setUsage(this.usage), s
    }
    onUpload(t) {
      return this.onUploadCallback = t, this
    }
    toJSON(t) {
      void 0 === t.arrayBuffers && (t.arrayBuffers = {}), void 0 === this.array.buffer._uuid && (this.array.buffer._uuid = Ve()), void 0 === t.arrayBuffers[this.array.buffer._uuid] && (t.arrayBuffers[this.array.buffer._uuid] = Array.from(new Uint32Array(this.array.buffer)));
      const e = {
        uuid: this.uuid,
        buffer: this.array.buffer._uuid,
        type: this.array.constructor.name,
        stride: this.stride
      };
      return e.usage = this.usage, e
    }
  },
  dr = new He,
  pr = class t {
    constructor(t, e, s, i = !1) {
      this.isInterleavedBufferAttribute = !0, this.name = "", this.data = t, this.itemSize = e, this.offset = s, this.normalized = i
    }
    get count() {
      return this.data.count
    }
    get array() {
      return this.data.array
    }
    set needsUpdate(t) {
      this.data.needsUpdate = t
    }
    applyMatrix4(t) {
      for (let e = 0, s = this.data.count; e < s; e++) dr.fromBufferAttribute(this, e), dr.applyMatrix4(t), this.setXYZ(e, dr.x, dr.y, dr.z);
      return this
    }
    applyNormalMatrix(t) {
      for (let e = 0, s = this.count; e < s; e++) dr.fromBufferAttribute(this, e), dr.applyNormalMatrix(t), this.setXYZ(e, dr.x, dr.y, dr.z);
      return this
    }
    transformDirection(t) {
      for (let e = 0, s = this.count; e < s; e++) dr.fromBufferAttribute(this, e), dr.transformDirection(t), this.setXYZ(e, dr.x, dr.y, dr.z);
      return this
    }
    getComponent(t, e) {
      let s = this.array[t * this.data.stride + this.offset + e];
      return this.normalized && (s = Ue(s, this.array)), s
    }
    setComponent(t, e, s) {
      return this.normalized && (s = je(s, this.array)), this.data.array[t * this.data.stride + this.offset + e] = s, this
    }
    setX(t, e) {
      return this.normalized && (e = je(e, this.array)), this.data.array[t * this.data.stride + this.offset] = e, this
    }
    setY(t, e) {
      return this.normalized && (e = je(e, this.array)), this.data.array[t * this.data.stride + this.offset + 1] = e, this
    }
    setZ(t, e) {
      return this.normalized && (e = je(e, this.array)), this.data.array[t * this.data.stride + this.offset + 2] = e, this
    }
    setW(t, e) {
      return this.normalized && (e = je(e, this.array)), this.data.array[t * this.data.stride + this.offset + 3] = e, this
    }
    getX(t) {
      let e = this.data.array[t * this.data.stride + this.offset];
      return this.normalized && (e = Ue(e, this.array)), e
    }
    getY(t) {
      let e = this.data.array[t * this.data.stride + this.offset + 1];
      return this.normalized && (e = Ue(e, this.array)), e
    }
    getZ(t) {
      let e = this.data.array[t * this.data.stride + this.offset + 2];
      return this.normalized && (e = Ue(e, this.array)), e
    }
    getW(t) {
      let e = this.data.array[t * this.data.stride + this.offset + 3];
      return this.normalized && (e = Ue(e, this.array)), e
    }
    setXY(t, e, s) {
      return t = t * this.data.stride + this.offset, this.normalized && (e = je(e, this.array), s = je(s, this.array)), this.data.array[t + 0] = e, this.data.array[t + 1] = s, this
    }
    setXYZ(t, e, s, i) {
      return t = t * this.data.stride + this.offset, this.normalized && (e = je(e, this.array), s = je(s, this.array), i = je(i, this.array)), this.data.array[t + 0] = e, this.data.array[t + 1] = s, this.data.array[t + 2] = i, this
    }
    setXYZW(t, e, s, i, r) {
      return t = t * this.data.stride + this.offset, this.normalized && (e = je(e, this.array), s = je(s, this.array), i = je(i, this.array), r = je(r, this.array)), this.data.array[t + 0] = e, this.data.array[t + 1] = s, this.data.array[t + 2] = i, this.data.array[t + 3] = r, this
    }
    clone(e) {
      if (void 0 === e) {
        Ae("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");
        const t = [];
        for (let e = 0; e < this.count; e++) {
          const s = e * this.data.stride + this.offset;
          for (let e = 0; e < this.itemSize; e++) t.push(this.data.array[s + e])
        }
        return new Wi(new this.array.constructor(t), this.itemSize, this.normalized)
      }
      return void 0 === e.interleavedBuffers && (e.interleavedBuffers = {}), void 0 === e.interleavedBuffers[this.data.uuid] && (e.interleavedBuffers[this.data.uuid] = this.data.clone(e)), new t(e.interleavedBuffers[this.data.uuid], this.itemSize, this.offset, this.normalized)
    }
    toJSON(t) {
      if (void 0 === t) {
        Ae("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");
        const t = [];
        for (let e = 0; e < this.count; e++) {
          const s = e * this.data.stride + this.offset;
          for (let e = 0; e < this.itemSize; e++) t.push(this.data.array[s + e])
        }
        return {
          itemSize: this.itemSize,
          type: this.array.constructor.name,
          array: t,
          normalized: this.normalized
        }
      }
      return void 0 === t.interleavedBuffers && (t.interleavedBuffers = {}), void 0 === t.interleavedBuffers[this.data.uuid] && (t.interleavedBuffers[this.data.uuid] = this.data.toJSON(t)), {
        isInterleavedBufferAttribute: !0,
        itemSize: this.itemSize,
        data: this.data.uuid,
        offset: this.offset,
        normalized: this.normalized
      }
    }
  },
  mr = new He,
  yr = new He,
  gr = new Ge,
  fr = class {
    constructor(t = new He(1, 0, 0), e = 0) {
      this.isPlane = !0, this.normal = t, this.constant = e
    }
    set(t, e) {
      return this.normal.copy(t), this.constant = e, this
    }
    setComponents(t, e, s, i) {
      return this.normal.set(t, e, s), this.constant = i, this
    }
    setFromNormalAndCoplanarPoint(t, e) {
      return this.normal.copy(t), this.constant = -e.dot(this.normal), this
    }
    setFromCoplanarPoints(t, e, s) {
      const i = mr.subVectors(s, e).cross(yr.subVectors(t, e)).normalize();
      return this.setFromNormalAndCoplanarPoint(i, t), this
    }
    copy(t) {
      return this.normal.copy(t.normal), this.constant = t.constant, this
    }
    normalize() {
      const t = 1 / this.normal.length();
      return this.normal.multiplyScalar(t), this.constant *= t, this
    }
    negate() {
      return this.constant *= -1, this.normal.negate(), this
    }
    distanceToPoint(t) {
      return this.normal.dot(t) + this.constant
    }
    distanceToSphere(t) {
      return this.distanceToPoint(t.center) - t.radius
    }
    projectPoint(t, e) {
      return e.copy(t).addScaledVector(this.normal, -this.distanceToPoint(t))
    }
    intersectLine(t, e, s = !0) {
      const i = t.delta(mr),
        r = this.normal.dot(i);
      if (0 === r) return 0 === this.distanceToPoint(t.start) ? e.copy(t.start) : null;
      const n = -(t.start.dot(this.normal) + this.constant) / r;
      return !0 === s && (n < 0 || n > 1) ? null : e.copy(t.start).addScaledVector(i, n)
    }
    intersectsLine(t) {
      const e = this.distanceToPoint(t.start),
        s = this.distanceToPoint(t.end);
      return e < 0 && s > 0 || s < 0 && e > 0
    }
    intersectsBox(t) {
      return t.intersectsPlane(this)
    }
    intersectsSphere(t) {
      return t.intersectsPlane(this)
    }
    coplanarPoint(t) {
      return t.copy(this.normal).multiplyScalar(-this.constant)
    }
    applyMatrix4(t, e) {
      const s = e || gr.getNormalMatrix(t),
        i = this.coplanarPoint(mr).applyMatrix4(t),
        r = this.normal.applyMatrix3(s).normalize();
      return this.constant = -i.dot(r), this
    }
    translate(t) {
      return this.constant -= t.dot(this.normal), this
    }
    equals(t) {
      return t.normal.equals(this.normal) && t.constant === this.constant
    }
    clone() {
      return (new this.constructor).copy(this)
    }
    toJSON() {
      return {
        normal: this.normal.toArray(),
        constant: this.constant
      }
    }
    fromJSON(t) {
      return this.normal.fromArray(t.normal), this.constant = t.constant, this
    }
  },
  xr = 0,
  vr = class extends Oe {
    constructor() {
      super(), this.isMaterial = !0, Object.defineProperty(this, "id", {
        value: xr++
      }), this.uuid = Ve(), this.name = "", this.type = "Material", this.blending = 1, this.side = 0, this.vertexColors = !1, this.opacity = 1, this.transparent = !1, this.alphaHash = !1, this.blendSrc = 204, this.blendDst = 205, this.blendEquation = 100, this.blendSrcAlpha = null, this.blendDstAlpha = null, this.blendEquationAlpha = null, this.blendColor = new ti(0, 0, 0), this.blendAlpha = 0, this.depthFunc = 3, this.depthTest = !0, this.depthWrite = !0, this.stencilWriteMask = 255, this.stencilFunc = 519, this.stencilRef = 0, this.stencilFuncMask = 255, this.stencilFail = Ht, this.stencilZFail = Ht, this.stencilZPass = Ht, this.stencilWrite = !1, this.clippingPlanes = null, this.clipIntersection = !1, this.clipShadows = !1, this.shadowSide = null, this.colorWrite = !0, this.precision = null, this.polygonOffset = !1, this.polygonOffsetFactor = 0, this.polygonOffsetUnits = 0, this.dithering = !1, this.alphaToCoverage = !1, this.premultipliedAlpha = !1, this.forceSinglePass = !1, this.allowOverride = !0, this.visible = !0, this.toneMapped = !0, this.userData = {}, this.version = 0, this._alphaTest = 0
    }
    get alphaTest() {
      return this._alphaTest
    }
    set alphaTest(t) {
      this._alphaTest > 0 != t > 0 && this.version++, this._alphaTest = t
    }
    onBeforeRender() {}
    onBeforeCompile() {}
    customProgramCacheKey() {
      return this.onBeforeCompile.toString()
    }
    setValues(t) {
      if (void 0 !== t)
        for (const e in t) {
          const s = t[e];
          if (void 0 === s) {
            ze(`Material: parameter '${e}' has value of undefined.`);
            continue
          }
          const i = this[e];
          void 0 !== i ? i && i.isColor ? i.set(s) : i && i.isVector2 && s && s.isVector2 || i && i.isEuler && s && s.isEuler || i && i.isVector3 && s && s.isVector3 ? i.copy(s) : this[e] = s : ze(`Material: '${e}' is not a property of THREE.${this.type}.`)
        }
    }
    toJSON(t) {
      const e = void 0 === t || "string" == typeof t;
      e && (t = {
        textures: {},
        images: {}
      });
      const s = {
        metadata: {
          version: 4.7,
          type: "Material",
          generator: "Material.toJSON"
        }
      };

      function i(t) {
        const e = [];
        for (const s in t) {
          const i = t[s];
          delete i.metadata, e.push(i)
        }
        return e
      }
      if (s.uuid = this.uuid, s.type = this.type, s.blending = this.blending, s.side = this.side, s.shadowSide = this.shadowSide, s.vertexColors = this.vertexColors, s.opacity = this.opacity, s.transparent = this.transparent, s.blendSrc = this.blendSrc, s.blendDst = this.blendDst, s.blendEquation = this.blendEquation, s.blendSrcAlpha = this.blendSrcAlpha, s.blendDstAlpha = this.blendDstAlpha, s.blendEquationAlpha = this.blendEquationAlpha, s.blendColor = this.blendColor.getHex(), s.blendAlpha = this.blendAlpha, s.depthFunc = this.depthFunc, s.depthTest = this.depthTest, s.depthWrite = this.depthWrite, s.colorWrite = this.colorWrite, s.clipIntersection = this.clipIntersection, s.clipShadows = this.clipShadows, s.stencilWriteMask = this.stencilWriteMask, s.stencilFunc = this.stencilFunc, s.stencilRef = this.stencilRef, s.stencilFuncMask = this.stencilFuncMask, s.stencilFail = this.stencilFail, s.stencilZFail = this.stencilZFail, s.stencilZPass = this.stencilZPass, s.stencilWrite = this.stencilWrite, s.polygonOffset = this.polygonOffset, s.polygonOffsetFactor = this.polygonOffsetFactor, s.polygonOffsetUnits = this.polygonOffsetUnits, s.dithering = this.dithering, s.alphaTest = this.alphaTest, s.alphaHash = this.alphaHash, s.alphaToCoverage = this.alphaToCoverage, s.premultipliedAlpha = this.premultipliedAlpha, s.forceSinglePass = this.forceSinglePass, s.allowOverride = this.allowOverride, s.visible = this.visible, s.toneMapped = this.toneMapped, s.name = this.name, this.color && this.color.isColor && (s.color = this.color.getHex()), void 0 !== this.roughness && (s.roughness = this.roughness), void 0 !== this.metalness && (s.metalness = this.metalness), void 0 !== this.sheen && (s.sheen = this.sheen), this.sheenColor && this.sheenColor.isColor && (s.sheenColor = this.sheenColor.getHex()), void 0 !== this.sheenRoughness && (s.sheenRoughness = this.sheenRoughness), this.emissive && this.emissive.isColor && (s.emissive = this.emissive.getHex()), void 0 !== this.emissiveIntensity && (s.emissiveIntensity = this.emissiveIntensity), this.specular && this.specular.isColor && (s.specular = this.specular.getHex()), void 0 !== this.specularIntensity && (s.specularIntensity = this.specularIntensity), this.specularColor && this.specularColor.isColor && (s.specularColor = this.specularColor.getHex()), void 0 !== this.shininess && (s.shininess = this.shininess), void 0 !== this.clearcoat && (s.clearcoat = this.clearcoat), void 0 !== this.clearcoatRoughness && (s.clearcoatRoughness = this.clearcoatRoughness), this.clearcoatMap && this.clearcoatMap.isTexture && (s.clearcoatMap = this.clearcoatMap.toJSON(t).uuid), this.clearcoatRoughnessMap && this.clearcoatRoughnessMap.isTexture && (s.clearcoatRoughnessMap = this.clearcoatRoughnessMap.toJSON(t).uuid), this.clearcoatNormalMap && this.clearcoatNormalMap.isTexture && (s.clearcoatNormalMap = this.clearcoatNormalMap.toJSON(t).uuid, s.clearcoatNormalScale = this.clearcoatNormalScale.toArray()), this.sheenColorMap && this.sheenColorMap.isTexture && (s.sheenColorMap = this.sheenColorMap.toJSON(t).uuid), this.sheenRoughnessMap && this.sheenRoughnessMap.isTexture && (s.sheenRoughnessMap = this.sheenRoughnessMap.toJSON(t).uuid), void 0 !== this.dispersion && (s.dispersion = this.dispersion), void 0 !== this.retroreflectivity && (s.retroreflectivity = this.retroreflectivity), void 0 !== this.iridescence && (s.iridescence = this.iridescence), void 0 !== this.iridescenceIOR && (s.iridescenceIOR = this.iridescenceIOR), void 0 !== this.iridescenceThicknessRange && (s.iridescenceThicknessRange = this.iridescenceThicknessRange), this.iridescenceMap && this.iridescenceMap.isTexture && (s.iridescenceMap = this.iridescenceMap.toJSON(t).uuid), this.iridescenceThicknessMap && this.iridescenceThicknessMap.isTexture && (s.iridescenceThicknessMap = this.iridescenceThicknessMap.toJSON(t).uuid), void 0 !== this.anisotropy && (s.anisotropy = this.anisotropy), void 0 !== this.anisotropyRotation && (s.anisotropyRotation = this.anisotropyRotation), this.anisotropyMap && this.anisotropyMap.isTexture && (s.anisotropyMap = this.anisotropyMap.toJSON(t).uuid), this.map && this.map.isTexture && (s.map = this.map.toJSON(t).uuid), this.matcap && this.matcap.isTexture && (s.matcap = this.matcap.toJSON(t).uuid), this.alphaMap && this.alphaMap.isTexture && (s.alphaMap = this.alphaMap.toJSON(t).uuid), this.lightMap && this.lightMap.isTexture && (s.lightMap = this.lightMap.toJSON(t).uuid, s.lightMapIntensity = this.lightMapIntensity), this.aoMap && this.aoMap.isTexture && (s.aoMap = this.aoMap.toJSON(t).uuid, s.aoMapIntensity = this.aoMapIntensity), this.bumpMap && this.bumpMap.isTexture && (s.bumpMap = this.bumpMap.toJSON(t).uuid, s.bumpScale = this.bumpScale), this.normalMap && this.normalMap.isTexture && (s.normalMap = this.normalMap.toJSON(t).uuid, s.normalMapType = this.normalMapType, s.normalScale = this.normalScale.toArray()), this.displacementMap && this.displacementMap.isTexture && (s.displacementMap = this.displacementMap.toJSON(t).uuid, s.displacementScale = this.displacementScale, s.displacementBias = this.displacementBias), this.roughnessMap && this.roughnessMap.isTexture && (s.roughnessMap = this.roughnessMap.toJSON(t).uuid), this.metalnessMap && this.metalnessMap.isTexture && (s.metalnessMap = this.metalnessMap.toJSON(t).uuid), this.emissiveMap && this.emissiveMap.isTexture && (s.emissiveMap = this.emissiveMap.toJSON(t).uuid), this.specularMap && this.specularMap.isTexture && (s.specularMap = this.specularMap.toJSON(t).uuid), this.specularIntensityMap && this.specularIntensityMap.isTexture && (s.specularIntensityMap = this.specularIntensityMap.toJSON(t).uuid), this.specularColorMap && this.specularColorMap.isTexture && (s.specularColorMap = this.specularColorMap.toJSON(t).uuid), this.envMap && this.envMap.isTexture && (s.envMap = this.envMap.toJSON(t).uuid, void 0 !== this.combine && (s.combine = this.combine)), void 0 !== this.envMapRotation && (s.envMapRotation = this.envMapRotation.toArray()), void 0 !== this.envMapIntensity && (s.envMapIntensity = this.envMapIntensity), void 0 !== this.reflectivity && (s.reflectivity = this.reflectivity), void 0 !== this.refractionRatio && (s.refractionRatio = this.refractionRatio), this.gradientMap && this.gradientMap.isTexture && (s.gradientMap = this.gradientMap.toJSON(t).uuid), void 0 !== this.transmission && (s.transmission = this.transmission), this.transmissionMap && this.transmissionMap.isTexture && (s.transmissionMap = this.transmissionMap.toJSON(t).uuid), void 0 !== this.thickness && (s.thickness = this.thickness), this.thicknessMap && this.thicknessMap.isTexture && (s.thicknessMap = this.thicknessMap.toJSON(t).uuid), void 0 !== this.attenuationDistance && (s.attenuationDistance = this.attenuationDistance), void 0 !== this.attenuationColor && (s.attenuationColor = this.attenuationColor.getHex()), void 0 !== this.size && (s.size = this.size), void 0 !== this.sizeAttenuation && (s.sizeAttenuation = this.sizeAttenuation), Array.isArray(this.clippingPlanes) && this.clippingPlanes.length > 0 && (s.clippingPlanes = this.clippingPlanes.map(t => t.toJSON())), void 0 !== this.rotation && (s.rotation = this.rotation), void 0 !== this.depthPacking && (s.depthPacking = this.depthPacking), void 0 !== this.linewidth && (s.linewidth = this.linewidth), void 0 !== this.linecap && (s.linecap = this.linecap), void 0 !== this.linejoin && (s.linejoin = this.linejoin), void 0 !== this.dashSize && (s.dashSize = this.dashSize), void 0 !== this.gapSize && (s.gapSize = this.gapSize), void 0 !== this.scale && (s.scale = this.scale), void 0 !== this.wireframe && (s.wireframe = this.wireframe), void 0 !== this.wireframeLinewidth && (s.wireframeLinewidth = this.wireframeLinewidth), void 0 !== this.wireframeLinecap && (s.wireframeLinecap = this.wireframeLinecap), void 0 !== this.wireframeLinejoin && (s.wireframeLinejoin = this.wireframeLinejoin), void 0 !== this.flatShading && (s.flatShading = this.flatShading), void 0 !== this.fog && (s.fog = this.fog), Object.keys(this.userData).length > 0 && (s.userData = this.userData), e) {
        const e = i(t.textures),
          r = i(t.images);
        e.length > 0 && (s.textures = e), r.length > 0 && (s.images = r)
      }
      return s
    }
    fromJSON(t, e) {
      if (void 0 !== t.uuid && (this.uuid = t.uuid), void 0 !== t.name && (this.name = t.name), void 0 !== t.color && void 0 !== this.color && this.color.setHex(t.color), void 0 !== t.roughness && (this.roughness = t.roughness), void 0 !== t.metalness && (this.metalness = t.metalness), void 0 !== t.sheen && (this.sheen = t.sheen), void 0 !== t.sheenColor && (this.sheenColor = (new ti).setHex(t.sheenColor)), void 0 !== t.sheenRoughness && (this.sheenRoughness = t.sheenRoughness), void 0 !== t.emissive && void 0 !== this.emissive && this.emissive.setHex(t.emissive), void 0 !== t.specular && void 0 !== this.specular && this.specular.setHex(t.specular), void 0 !== t.specularIntensity && (this.specularIntensity = t.specularIntensity), void 0 !== t.specularColor && void 0 !== this.specularColor && this.specularColor.setHex(t.specularColor), void 0 !== t.shininess && (this.shininess = t.shininess), void 0 !== t.clearcoat && (this.clearcoat = t.clearcoat), void 0 !== t.clearcoatRoughness && (this.clearcoatRoughness = t.clearcoatRoughness), void 0 !== t.dispersion && (this.dispersion = t.dispersion), void 0 !== t.retroreflectivity && (this.retroreflectivity = t.retroreflectivity), void 0 !== t.iridescence && (this.iridescence = t.iridescence), void 0 !== t.iridescenceIOR && (this.iridescenceIOR = t.iridescenceIOR), void 0 !== t.iridescenceThicknessRange && (this.iridescenceThicknessRange = t.iridescenceThicknessRange), void 0 !== t.transmission && (this.transmission = t.transmission), void 0 !== t.thickness && (this.thickness = t.thickness), void 0 !== t.attenuationDistance && (this.attenuationDistance = t.attenuationDistance), void 0 !== t.attenuationColor && void 0 !== this.attenuationColor && this.attenuationColor.setHex(t.attenuationColor), void 0 !== t.anisotropy && (this.anisotropy = t.anisotropy), void 0 !== t.anisotropyRotation && (this.anisotropyRotation = t.anisotropyRotation), void 0 !== t.fog && (this.fog = t.fog), void 0 !== t.flatShading && (this.flatShading = t.flatShading), void 0 !== t.blending && (this.blending = t.blending), void 0 !== t.combine && (this.combine = t.combine), void 0 !== t.side && (this.side = t.side), void 0 !== t.shadowSide && (this.shadowSide = t.shadowSide), void 0 !== t.opacity && (this.opacity = t.opacity), void 0 !== t.transparent && (this.transparent = t.transparent), void 0 !== t.alphaTest && (this.alphaTest = t.alphaTest), void 0 !== t.alphaHash && (this.alphaHash = t.alphaHash), void 0 !== t.depthFunc && (this.depthFunc = t.depthFunc), void 0 !== t.depthTest && (this.depthTest = t.depthTest), void 0 !== t.depthWrite && (this.depthWrite = t.depthWrite), void 0 !== t.colorWrite && (this.colorWrite = t.colorWrite), void 0 !== t.clippingPlanes && (this.clippingPlanes = t.clippingPlanes.map(t => (new fr).fromJSON(t))), void 0 !== t.clipIntersection && (this.clipIntersection = t.clipIntersection), void 0 !== t.clipShadows && (this.clipShadows = t.clipShadows), void 0 !== t.depthPacking && (this.depthPacking = t.depthPacking), void 0 !== t.blendSrc && (this.blendSrc = t.blendSrc), void 0 !== t.blendDst && (this.blendDst = t.blendDst), void 0 !== t.blendEquation && (this.blendEquation = t.blendEquation), void 0 !== t.blendSrcAlpha && (this.blendSrcAlpha = t.blendSrcAlpha), void 0 !== t.blendDstAlpha && (this.blendDstAlpha = t.blendDstAlpha), void 0 !== t.blendEquationAlpha && (this.blendEquationAlpha = t.blendEquationAlpha), void 0 !== t.blendColor && void 0 !== this.blendColor && this.blendColor.setHex(t.blendColor), void 0 !== t.blendAlpha && (this.blendAlpha = t.blendAlpha), void 0 !== t.stencilWriteMask && (this.stencilWriteMask = t.stencilWriteMask), void 0 !== t.stencilFunc && (this.stencilFunc = t.stencilFunc), void 0 !== t.stencilRef && (this.stencilRef = t.stencilRef), void 0 !== t.stencilFuncMask && (this.stencilFuncMask = t.stencilFuncMask), void 0 !== t.stencilFail && (this.stencilFail = t.stencilFail), void 0 !== t.stencilZFail && (this.stencilZFail = t.stencilZFail), void 0 !== t.stencilZPass && (this.stencilZPass = t.stencilZPass), void 0 !== t.stencilWrite && (this.stencilWrite = t.stencilWrite), void 0 !== t.wireframe && (this.wireframe = t.wireframe), void 0 !== t.wireframeLinewidth && (this.wireframeLinewidth = t.wireframeLinewidth), void 0 !== t.wireframeLinecap && (this.wireframeLinecap = t.wireframeLinecap), void 0 !== t.wireframeLinejoin && (this.wireframeLinejoin = t.wireframeLinejoin), void 0 !== t.rotation && (this.rotation = t.rotation), void 0 !== t.linewidth && (this.linewidth = t.linewidth), void 0 !== t.linecap && (this.linecap = t.linecap), void 0 !== t.linejoin && (this.linejoin = t.linejoin), void 0 !== t.dashSize && (this.dashSize = t.dashSize), void 0 !== t.gapSize && (this.gapSize = t.gapSize), void 0 !== t.scale && (this.scale = t.scale), void 0 !== t.polygonOffset && (this.polygonOffset = t.polygonOffset), void 0 !== t.polygonOffsetFactor && (this.polygonOffsetFactor = t.polygonOffsetFactor), void 0 !== t.polygonOffsetUnits && (this.polygonOffsetUnits = t.polygonOffsetUnits), void 0 !== t.dithering && (this.dithering = t.dithering), void 0 !== t.alphaToCoverage && (this.alphaToCoverage = t.alphaToCoverage), void 0 !== t.premultipliedAlpha && (this.premultipliedAlpha = t.premultipliedAlpha), void 0 !== t.forceSinglePass && (this.forceSinglePass = t.forceSinglePass), void 0 !== t.allowOverride && (this.allowOverride = t.allowOverride), void 0 !== t.visible && (this.visible = t.visible), void 0 !== t.toneMapped && (this.toneMapped = t.toneMapped), void 0 !== t.userData && (this.userData = t.userData), void 0 !== t.vertexColors && (this.vertexColors = "number" == typeof t.vertexColors ? t.vertexColors > 0 : t.vertexColors), void 0 !== t.size && (this.size = t.size), void 0 !== t.sizeAttenuation && (this.sizeAttenuation = t.sizeAttenuation), void 0 !== t.map && (this.map = e[t.map] || null), void 0 !== t.matcap && (this.matcap = e[t.matcap] || null), void 0 !== t.alphaMap && (this.alphaMap = e[t.alphaMap] || null), void 0 !== t.bumpMap && (this.bumpMap = e[t.bumpMap] || null), void 0 !== t.bumpScale && (this.bumpScale = t.bumpScale), void 0 !== t.normalMap && (this.normalMap = e[t.normalMap] || null), void 0 !== t.normalMapType && (this.normalMapType = t.normalMapType), void 0 !== t.normalScale) {
        let e = t.normalScale;
        !1 === Array.isArray(e) && (e = [e, e]), this.normalScale = (new Je).fromArray(e)
      }
      return void 0 !== t.displacementMap && (this.displacementMap = e[t.displacementMap] || null), void 0 !== t.displacementScale && (this.displacementScale = t.displacementScale), void 0 !== t.displacementBias && (this.displacementBias = t.displacementBias), void 0 !== t.roughnessMap && (this.roughnessMap = e[t.roughnessMap] || null), void 0 !== t.metalnessMap && (this.metalnessMap = e[t.metalnessMap] || null), void 0 !== t.emissiveMap && (this.emissiveMap = e[t.emissiveMap] || null), void 0 !== t.emissiveIntensity && (this.emissiveIntensity = t.emissiveIntensity), void 0 !== t.specularMap && (this.specularMap = e[t.specularMap] || null), void 0 !== t.specularIntensityMap && (this.specularIntensityMap = e[t.specularIntensityMap] || null), void 0 !== t.specularColorMap && (this.specularColorMap = e[t.specularColorMap] || null), void 0 !== t.envMap && (this.envMap = e[t.envMap] || null), void 0 !== t.envMapRotation && this.envMapRotation.fromArray(t.envMapRotation), void 0 !== t.envMapIntensity && (this.envMapIntensity = t.envMapIntensity), void 0 !== t.reflectivity && (this.reflectivity = t.reflectivity), void 0 !== t.refractionRatio && (this.refractionRatio = t.refractionRatio), void 0 !== t.lightMap && (this.lightMap = e[t.lightMap] || null), void 0 !== t.lightMapIntensity && (this.lightMapIntensity = t.lightMapIntensity), void 0 !== t.aoMap && (this.aoMap = e[t.aoMap] || null), void 0 !== t.aoMapIntensity && (this.aoMapIntensity = t.aoMapIntensity), void 0 !== t.gradientMap && (this.gradientMap = e[t.gradientMap] || null), void 0 !== t.clearcoatMap && (this.clearcoatMap = e[t.clearcoatMap] || null), void 0 !== t.clearcoatRoughnessMap && (this.clearcoatRoughnessMap = e[t.clearcoatRoughnessMap] || null), void 0 !== t.clearcoatNormalMap && (this.clearcoatNormalMap = e[t.clearcoatNormalMap] || null), void 0 !== t.clearcoatNormalScale && (this.clearcoatNormalScale = (new Je).fromArray(t.clearcoatNormalScale)), void 0 !== t.iridescenceMap && (this.iridescenceMap = e[t.iridescenceMap] || null), void 0 !== t.iridescenceThicknessMap && (this.iridescenceThicknessMap = e[t.iridescenceThicknessMap] || null), void 0 !== t.transmissionMap && (this.transmissionMap = e[t.transmissionMap] || null), void 0 !== t.thicknessMap && (this.thicknessMap = e[t.thicknessMap] || null), void 0 !== t.anisotropyMap && (this.anisotropyMap = e[t.anisotropyMap] || null), void 0 !== t.sheenColorMap && (this.sheenColorMap = e[t.sheenColorMap] || null), void 0 !== t.sheenRoughnessMap && (this.sheenRoughnessMap = e[t.sheenRoughnessMap] || null), this
    }
    clone() {
      return (new this.constructor).copy(this)
    }
    copy(t) {
      this.name = t.name, this.blending = t.blending, this.side = t.side, this.vertexColors = t.vertexColors, this.opacity = t.opacity, this.transparent = t.transparent, this.blendSrc = t.blendSrc, this.blendDst = t.blendDst, this.blendEquation = t.blendEquation, this.blendSrcAlpha = t.blendSrcAlpha, this.blendDstAlpha = t.blendDstAlpha, this.blendEquationAlpha = t.blendEquationAlpha, this.blendColor.copy(t.blendColor), this.blendAlpha = t.blendAlpha, this.depthFunc = t.depthFunc, this.depthTest = t.depthTest, this.depthWrite = t.depthWrite, this.stencilWriteMask = t.stencilWriteMask, this.stencilFunc = t.stencilFunc, this.stencilRef = t.stencilRef, this.stencilFuncMask = t.stencilFuncMask, this.stencilFail = t.stencilFail, this.stencilZFail = t.stencilZFail, this.stencilZPass = t.stencilZPass, this.stencilWrite = t.stencilWrite;
      const e = t.clippingPlanes;
      let s = null;
      if (null !== e) {
        const t = e.length;
        s = new Array(t);
        for (let i = 0; i !== t; ++i) s[i] = e[i].clone()
      }
      return this.clippingPlanes = s, this.clipIntersection = t.clipIntersection, this.clipShadows = t.clipShadows, this.shadowSide = t.shadowSide, this.colorWrite = t.colorWrite, this.precision = t.precision, this.polygonOffset = t.polygonOffset, this.polygonOffsetFactor = t.polygonOffsetFactor, this.polygonOffsetUnits = t.polygonOffsetUnits, this.dithering = t.dithering, this.alphaTest = t.alphaTest, this.alphaHash = t.alphaHash, this.alphaToCoverage = t.alphaToCoverage, this.premultipliedAlpha = t.premultipliedAlpha, this.forceSinglePass = t.forceSinglePass, this.allowOverride = t.allowOverride, this.visible = t.visible, this.toneMapped = t.toneMapped, this.userData = JSON.parse(JSON.stringify(t.userData)), this
    }
    dispose() {
      this.dispatchEvent({
        type: "dispose"
      })
    }
    set needsUpdate(t) {
      !0 === t && this.version++
    }
  },
  br = class extends vr {
    constructor(t) {
      super(), this.isSpriteMaterial = !0, this.type = "SpriteMaterial", this.color = new ti(16777215), this.map = null, this.alphaMap = null, this.rotation = 0, this.sizeAttenuation = !0, this.transparent = !0, this.fog = !0, this.setValues(t)
    }
    copy(t) {
      return super.copy(t), this.color.copy(t.color), this.map = t.map, this.alphaMap = t.alphaMap, this.rotation = t.rotation, this.sizeAttenuation = t.sizeAttenuation, this.fog = t.fog, this
    }
  },
  wr = new He,
  Mr = new He,
  Sr = new He,
  _r = new Je,
  Ar = new Je,
  Tr = new vs,
  zr = new He,
  Cr = new He,
  Ir = new He,
  Br = new Je,
  kr = new Je,
  Or = new Je,
  Pr = class extends Hs {
    constructor(t = new br) {
      if (super(), this.isSprite = !0, this.type = "Sprite", void 0 === Li) {
        Li = new cr;
        const t = new Float32Array([-.5, -.5, 0, 0, 0, .5, -.5, 0, 1, 0, .5, .5, 0, 1, 1, -.5, .5, 0, 0, 1]),
          e = new ur(t, 5);
        Li.setIndex([0, 1, 2, 0, 2, 3]), Li.setAttribute("position", new pr(e, 3, 0, !1)), Li.setAttribute("uv", new pr(e, 2, 3, !1))
      }
      this.geometry = Li, this.material = t, this.center = new Je(.5, .5), this.count = 1
    }
    intersectsFrustum(t) {
      return t.intersectsSprite(this)
    }
    raycast(t, e) {
      null === t.camera && Ce('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'), Mr.setFromMatrixScale(this.matrixWorld), Tr.copy(t.camera.matrixWorld), this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse, this.matrixWorld), Sr.setFromMatrixPosition(this.modelViewMatrix), t.camera.isPerspectiveCamera && !1 === this.material.sizeAttenuation && Mr.multiplyScalar(-Sr.z);
      const s = this.material.rotation;
      let i, r;
      0 !== s && (r = Math.cos(s), i = Math.sin(s));
      const n = this.center;
      Rr(zr.set(-.5, -.5, 0), Sr, n, Mr, i, r), Rr(Cr.set(.5, -.5, 0), Sr, n, Mr, i, r), Rr(Ir.set(.5, .5, 0), Sr, n, Mr, i, r), Br.set(0, 0), kr.set(1, 0), Or.set(1, 1);
      let a = t.ray.intersectTriangle(zr, Cr, Ir, !1, wr);
      if (null === a && (Rr(Cr.set(-.5, .5, 0), Sr, n, Mr, i, r), kr.set(0, 1), a = t.ray.intersectTriangle(zr, Ir, Cr, !1, wr), null === a)) return;
      const o = t.ray.origin.distanceTo(wr);
      o < t.near || o > t.far || e.push({
        distance: o,
        point: wr.clone(),
        uv: xi.getInterpolation(wr, zr, Cr, Ir, Br, kr, Or, new Je),
        face: null,
        object: this
      })
    }
    copy(t, e) {
      return super.copy(t, e), void 0 !== t.center && this.center.copy(t.center), this.material = t.material, this
    }
  };

function Rr(t, e, s, i, r, n) {
  _r.subVectors(t, s).addScalar(.5).multiply(i), void 0 !== r ? (Ar.x = n * _r.x - r * _r.y, Ar.y = r * _r.x + n * _r.y) : Ar.copy(_r), t.copy(e), t.x += Ar.x, t.y += Ar.y, t.applyMatrix4(Tr)
}
var Er = new He,
  Nr = new He,
  Vr = class extends Hs {
    constructor() {
      super(), this.isLOD = !0, this._currentLevel = 0, this.type = "LOD", Object.defineProperties(this, {
        levels: {
          enumerable: !0,
          value: []
        }
      }), this.autoUpdate = !0
    }
    copy(t) {
      super.copy(t, !1);
      const e = t.levels;
      for (let s = 0, i = e.length; s < i; s++) {
        const t = e[s];
        this.addLevel(t.object.clone(), t.distance, t.hysteresis)
      }
      return this.autoUpdate = t.autoUpdate, this
    }
    addLevel(t, e = 0, s = 0) {
      e = Math.abs(e);
      const i = this.levels;
      let r = 0;
      for (; r < i.length && !(e < i[r].distance); r++);
      return i.splice(r, 0, {
        distance: e,
        hysteresis: s,
        object: t
      }), this.add(t), this
    }
    removeLevel(t) {
      const e = this.levels;
      for (let s = 0; s < e.length; s++)
        if (e[s].distance === t) {
          const t = e.splice(s, 1);
          return this.remove(t[0].object), !0
        } return !1
    }
    getCurrentLevel() {
      return this._currentLevel
    }
    getObjectForDistance(t) {
      const e = this.levels;
      if (e.length > 0) {
        let s, i;
        for (s = 1, i = e.length; s < i; s++) {
          let i = e[s].distance;
          if (e[s].object.visible && (i -= i * e[s].hysteresis), t < i) break
        }
        return e[s - 1].object
      }
      return null
    }
    raycast(t, e) {
      if (this.levels.length > 0) {
        Er.setFromMatrixPosition(this.matrixWorld);
        const s = t.ray.origin.distanceTo(Er);
        this.getObjectForDistance(s).raycast(t, e)
      }
    }
    update(t) {
      const e = this.levels;
      if (e.length > 1) {
        Er.setFromMatrixPosition(t.matrixWorld), Nr.setFromMatrixPosition(this.matrixWorld);
        const s = Er.distanceTo(Nr) / t.zoom;
        let i, r;
        for (e[0].object.visible = !0, i = 1, r = e.length; i < r; i++) {
          let t = e[i].distance;
          if (e[i].object.visible && (t -= t * e[i].hysteresis), !(s >= t)) break;
          e[i - 1].object.visible = !1, e[i].object.visible = !0
        }
        for (this._currentLevel = i - 1; i < r; i++) e[i].object.visible = !1
      }
    }
    toJSON(t) {
      const e = super.toJSON(t);
      e.object.autoUpdate = this.autoUpdate, e.object.levels = [];
      const s = this.levels;
      for (let i = 0, r = s.length; i < r; i++) {
        const t = s[i];
        e.object.levels.push({
          object: t.object.uuid,
          distance: t.distance,
          hysteresis: t.hysteresis
        })
      }
      return e
    }
  },
  Lr = new He,
  Fr = new He,
  Dr = new He,
  Ur = new He,
  jr = class {
    constructor(t = new He, e = new He(0, 0, -1)) {
      this.origin = t, this.direction = e
    }
    set(t, e) {
      return this.origin.copy(t), this.direction.copy(e), this
    }
    copy(t) {
      return this.origin.copy(t.origin), this.direction.copy(t.direction), this
    }
    at(t, e) {
      return e.copy(this.origin).addScaledVector(this.direction, t)
    }
    lookAt(t) {
      return this.direction.copy(t).sub(this.origin).normalize(), this
    }
    recast(t) {
      return this.origin.copy(this.at(t, Lr)), this
    }
    closestPointToPoint(t, e) {
      e.subVectors(t, this.origin);
      const s = e.dot(this.direction);
      return s < 0 ? e.copy(this.origin) : e.copy(this.origin).addScaledVector(this.direction, s)
    }
    distanceToPoint(t) {
      return Math.sqrt(this.distanceSqToPoint(t))
    }
    distanceSqToPoint(t) {
      const e = Lr.subVectors(t, this.origin).dot(this.direction);
      return e < 0 ? this.origin.distanceToSquared(t) : (Lr.copy(this.origin).addScaledVector(this.direction, e), Lr.distanceToSquared(t))
    }
    distanceSqToSegment(t, e, s, i) {
      Fr.copy(t).add(e).multiplyScalar(.5), Dr.copy(e).sub(t).normalize(), Ur.copy(this.origin).sub(Fr);
      const r = .5 * t.distanceTo(e),
        n = -this.direction.dot(Dr),
        a = Ur.dot(this.direction),
        o = -Ur.dot(Dr),
        h = Ur.lengthSq(),
        l = Math.abs(1 - n * n);
      let c, u, d, p;
      if (l > 0)
        if (c = n * o - a, u = n * a - o, p = r * l, c >= 0)
          if (u >= -p)
            if (u <= p) {
              const t = 1 / l;
              c *= t, u *= t, d = c * (c + n * u + 2 * a) + u * (n * c + u + 2 * o) + h
            } else u = r, c = Math.max(0, -(n * u + a)), d = -c * c + u * (u + 2 * o) + h;
      else u = -r, c = Math.max(0, -(n * u + a)), d = -c * c + u * (u + 2 * o) + h;
      else u <= -p ? (c = Math.max(0, -(-n * r + a)), u = c > 0 ? -r : Math.min(Math.max(-r, -o), r), d = -c * c + u * (u + 2 * o) + h) : u <= p ? (c = 0, u = Math.min(Math.max(-r, -o), r), d = u * (u + 2 * o) + h) : (c = Math.max(0, -(n * r + a)), u = c > 0 ? r : Math.min(Math.max(-r, -o), r), d = -c * c + u * (u + 2 * o) + h);
      else u = n > 0 ? -r : r, c = Math.max(0, -(n * u + a)), d = -c * c + u * (u + 2 * o) + h;
      return s && s.copy(this.origin).addScaledVector(this.direction, c), i && i.copy(Fr).addScaledVector(Dr, u), d
    }
    intersectSphere(t, e) {
      if (t.radius < 0) return null;
      Lr.subVectors(t.center, this.origin);
      const s = Lr.dot(this.direction),
        i = Lr.dot(Lr) - s * s,
        r = t.radius * t.radius;
      if (i > r) return null;
      const n = Math.sqrt(r - i),
        a = s - n,
        o = s + n;
      return o < 0 ? null : this.at(a < 0 ? o : a, e)
    }
    intersectsSphere(t) {
      return !(t.radius < 0) && this.distanceSqToPoint(t.center) <= t.radius * t.radius
    }
    distanceToPlane(t) {
      const e = t.normal.dot(this.direction);
      if (0 === e) return 0 === t.distanceToPoint(this.origin) ? 0 : null;
      const s = -(this.origin.dot(t.normal) + t.constant) / e;
      return s >= 0 ? s : null
    }
    intersectPlane(t, e) {
      const s = this.distanceToPlane(t);
      return null === s ? null : this.at(s, e)
    }
    intersectsPlane(t) {
      const e = t.distanceToPoint(this.origin);
      return 0 === e || t.normal.dot(this.direction) * e < 0
    }
    intersectBox(t, e) {
      let s, i, r, n, a, o;
      const h = 1 / this.direction.x,
        l = 1 / this.direction.y,
        c = 1 / this.direction.z,
        u = this.origin;
      return h >= 0 ? (s = (t.min.x - u.x) * h, i = (t.max.x - u.x) * h) : (s = (t.max.x - u.x) * h, i = (t.min.x - u.x) * h), l >= 0 ? (r = (t.min.y - u.y) * l, n = (t.max.y - u.y) * l) : (r = (t.max.y - u.y) * l, n = (t.min.y - u.y) * l), s > n || r > i ? null : ((r > s || isNaN(s)) && (s = r), (n < i || isNaN(i)) && (i = n), c >= 0 ? (a = (t.min.z - u.z) * c, o = (t.max.z - u.z) * c) : (a = (t.max.z - u.z) * c, o = (t.min.z - u.z) * c), s > o || a > i ? null : ((a > s || s != s) && (s = a), (o < i || i != i) && (i = o), i < 0 ? null : this.at(s >= 0 ? s : i, e)))
    }
    intersectsBox(t) {
      return null !== this.intersectBox(t, Lr)
    }
    intersectTriangle(t, e, s, i, r) {
      const n = this.origin,
        a = this.direction,
        o = a.x,
        h = a.y,
        l = a.z,
        c = t.x - n.x,
        u = t.y - n.y,
        d = t.z - n.z,
        p = e.x - n.x,
        m = e.y - n.y,
        y = e.z - n.z,
        g = s.x - n.x,
        f = s.y - n.y,
        x = s.z - n.z,
        v = Math.abs(o),
        b = Math.abs(h),
        w = Math.abs(l);
      let M, S, _, A, T, z, C, I, B, k, O, P;
      if (v >= b && v >= w ? (_ = o, z = c, B = p, P = g, o >= 0 ? (M = h, S = l, A = u, T = d, C = m, I = y, k = f, O = x) : (M = l, S = h, A = d, T = u, C = y, I = m, k = x, O = f)) : b >= w ? (_ = h, z = u, B = m, P = f, h >= 0 ? (M = l, S = o, A = d, T = c, C = y, I = p, k = x, O = g) : (M = o, S = l, A = c, T = d, C = p, I = y, k = g, O = x)) : (_ = l, z = d, B = y, P = x, l >= 0 ? (M = o, S = h, A = c, T = u, C = p, I = m, k = g, O = f) : (M = h, S = o, A = u, T = c, C = m, I = p, k = f, O = g)), 0 === _) return null;
      const R = M / _,
        E = S / _,
        N = A - R * z,
        V = T - E * z,
        L = C - R * B,
        F = I - E * B,
        D = k - R * P,
        U = O - E * P,
        j = D * F - U * L,
        W = N * U - V * D,
        J = L * V - F * N;
      if (i) {
        if (j < 0 || W < 0 || J < 0) return null
      } else if ((j < 0 || W < 0 || J < 0) && (j > 0 || W > 0 || J > 0)) return null;
      const q = j + W + J;
      if (0 === q) return null;
      const H = 1 / _ * (j * z + W * B + J * P);
      return (q > 0 ? H < 0 : H > 0) ? null : this.at(H / q, r)
    }
    applyMatrix4(t) {
      return this.origin.applyMatrix4(t), this.direction.transformDirection(t), this
    }
    equals(t) {
      return t.origin.equals(this.origin) && t.direction.equals(this.direction)
    }
    clone() {
      return (new this.constructor).copy(this)
    }
  },
  Wr = class extends vr {
    constructor(t) {
      super(), this.isMeshBasicMaterial = !0, this.type = "MeshBasicMaterial", this.color = new ti(16777215), this.map = null, this.lightMap = null, this.lightMapIntensity = 1, this.aoMap = null, this.aoMapIntensity = 1, this.specularMap = null, this.alphaMap = null, this.envMap = null, this.envMapRotation = new Is, this.combine = 0, this.reflectivity = 1, this.refractionRatio = .98, this.wireframe = !1, this.wireframeLinewidth = 1, this.wireframeLinecap = "round", this.wireframeLinejoin = "round", this.fog = !0, this.setValues(t)
    }
    copy(t) {
      return super.copy(t), this.color.copy(t.color), this.map = t.map, this.lightMap = t.lightMap, this.lightMapIntensity = t.lightMapIntensity, this.aoMap = t.aoMap, this.aoMapIntensity = t.aoMapIntensity, this.specularMap = t.specularMap, this.alphaMap = t.alphaMap, this.envMap = t.envMap, this.envMapRotation.copy(t.envMapRotation), this.combine = t.combine, this.reflectivity = t.reflectivity, this.refractionRatio = t.refractionRatio, this.wireframe = t.wireframe, this.wireframeLinewidth = t.wireframeLinewidth, this.wireframeLinecap = t.wireframeLinecap, this.wireframeLinejoin = t.wireframeLinejoin, this.fog = t.fog, this
    }
  },
  Jr = new vs,
  qr = new jr,
  Hr = new sr,
  Xr = new He,
  Yr = new He,
  Gr = new He,
  Zr = new He,
  $r = new He,
  Qr = new He,
  Kr = new He,
  tn = new He,
  en = class extends Hs {
    constructor(t = new cr, e = new Wr) {
      super(), this.isMesh = !0, this.type = "Mesh", this.geometry = t, this.material = e, this.morphTargetDictionary = void 0, this.morphTargetInfluences = void 0, this.count = 1, this.updateMorphTargets()
    }
    copy(t, e) {
      return super.copy(t, e), void 0 !== t.morphTargetInfluences && (this.morphTargetInfluences = t.morphTargetInfluences.slice()), void 0 !== t.morphTargetDictionary && (this.morphTargetDictionary = Object.assign({}, t.morphTargetDictionary)), this.material = Array.isArray(t.material) ? t.material.slice() : t.material, this.geometry = t.geometry, this
    }
    updateMorphTargets() {
      const t = this.geometry.morphAttributes,
        e = Object.keys(t);
      if (e.length > 0) {
        const s = t[e[0]];
        if (void 0 !== s) {
          this.morphTargetInfluences = [], this.morphTargetDictionary = {};
          for (let t = 0, e = s.length; t < e; t++) {
            const e = s[t].name || String(t);
            this.morphTargetInfluences.push(0), this.morphTargetDictionary[e] = t
          }
        }
      }
    }
    getVertexPosition(t, e) {
      const s = this.geometry,
        i = s.morphAttributes.position,
        r = s.morphTargetsRelative;
      e.fromBufferAttribute(s.attributes.position, t);
      const n = this.morphTargetInfluences;
      if (i && n) {
        Qr.set(0, 0, 0);
        for (let s = 0, a = i.length; s < a; s++) {
          const a = n[s];
          0 !== a && ($r.fromBufferAttribute(i[s], t), Qr.addScaledVector(r ? $r : $r.sub(e), a))
        }
        e.add(Qr)
      }
      return e
    }
    intersectsFrustum(t) {
      return t.intersectsObject(this)
    }
    raycast(t, e) {
      const s = this.geometry,
        i = this.matrixWorld;
      if (void 0 !== this.material) {
        if (null === s.boundingSphere && s.computeBoundingSphere(), Hr.copy(s.boundingSphere), Hr.applyMatrix4(i), qr.copy(t.ray).recast(t.near), !1 === Hr.containsPoint(qr.origin)) {
          if (null === qr.intersectSphere(Hr, Xr)) return;
          if (qr.origin.distanceToSquared(Xr) > (t.far - t.near) ** 2) return
        }
        Jr.copy(i).invert(), qr.copy(t.ray).applyMatrix4(Jr), null !== s.boundingBox && !1 === qr.intersectsBox(s.boundingBox) || this._computeIntersections(t, e, qr)
      }
    }
    _computeIntersections(t, e, s) {
      let i;
      const r = this.geometry,
        n = this.material,
        a = r.index,
        o = r.attributes.position,
        h = r.attributes.uv,
        l = r.attributes.uv1,
        c = r.attributes.normal,
        u = r.groups,
        d = r.drawRange;
      if (null !== a)
        if (Array.isArray(n))
          for (let p = 0, m = u.length; p < m; p++) {
            const r = u[p],
              o = n[r.materialIndex];
            for (let n = Math.max(r.start, d.start), u = Math.min(a.count, Math.min(r.start + r.count, d.start + d.count)); n < u; n += 3) i = sn(this, o, t, s, h, l, c, a.getX(n), a.getX(n + 1), a.getX(n + 2)), i && (i.faceIndex = Math.floor(n / 3), i.face.materialIndex = r.materialIndex, e.push(i))
          } else
            for (let p = Math.max(0, d.start), m = Math.min(a.count, d.start + d.count); p < m; p += 3) i = sn(this, n, t, s, h, l, c, a.getX(p), a.getX(p + 1), a.getX(p + 2)), i && (i.faceIndex = Math.floor(p / 3), e.push(i));
        else if (void 0 !== o)
        if (Array.isArray(n))
          for (let p = 0, m = u.length; p < m; p++) {
            const r = u[p],
              a = n[r.materialIndex];
            for (let n = Math.max(r.start, d.start), u = Math.min(o.count, Math.min(r.start + r.count, d.start + d.count)); n < u; n += 3) i = sn(this, a, t, s, h, l, c, n, n + 1, n + 2), i && (i.faceIndex = Math.floor(n / 3), i.face.materialIndex = r.materialIndex, e.push(i))
          } else
            for (let p = Math.max(0, d.start), m = Math.min(o.count, d.start + d.count); p < m; p += 3) i = sn(this, n, t, s, h, l, c, p, p + 1, p + 2), i && (i.faceIndex = Math.floor(p / 3), e.push(i))
    }
  };

function sn(t, e, s, i, r, n, a, o, h, l) {
  t.getVertexPosition(o, Yr), t.getVertexPosition(h, Gr), t.getVertexPosition(l, Zr);
  const c = function(t, e, s, i, r, n, a, o) {
    let h;
    if (h = 1 === e.side ? i.intersectTriangle(a, n, r, !0, o) : i.intersectTriangle(r, n, a, 0 === e.side, o), null === h) return null;
    tn.copy(o), tn.applyMatrix4(t.matrixWorld);
    const l = s.ray.origin.distanceTo(tn);
    return l < s.near || l > s.far ? null : {
      distance: l,
      point: tn.clone(),
      object: t
    }
  }(t, e, s, i, Yr, Gr, Zr, Kr);
  if (c) {
    const t = new He;
    xi.getBarycoord(Kr, Yr, Gr, Zr, t), r && (c.uv = xi.getInterpolatedAttribute(r, o, h, l, t, new Je)), n && (c.uv1 = xi.getInterpolatedAttribute(n, o, h, l, t, new Je)), a && (c.normal = xi.getInterpolatedAttribute(a, o, h, l, t, new He), c.normal.dot(i.direction) > 0 && c.normal.multiplyScalar(-1));
    const e = {
      a: o,
      b: h,
      c: l,
      normal: new He,
      materialIndex: 0
    };
    xi.getNormal(Yr, Gr, Zr, e.normal), c.face = e, c.barycoord = t
  }
  return c
}
var rn = new ds,
  nn = new ds,
  an = new ds,
  on = new ds,
  hn = new vs,
  ln = new He,
  cn = new sr,
  un = new vs,
  dn = new jr,
  pn = class extends en {
    constructor(t, e) {
      super(t, e), this.isSkinnedMesh = !0, this.type = "SkinnedMesh", this.bindMode = n, this.bindMatrix = new vs, this.bindMatrixInverse = new vs, this.boundingBox = null, this.boundingSphere = null
    }
    computeBoundingBox() {
      const t = this.geometry;
      null === this.boundingBox && (this.boundingBox = new vi), this.boundingBox.makeEmpty();
      const e = t.getAttribute("position");
      for (let s = 0; s < e.count; s++) this.getVertexPosition(s, ln), this.boundingBox.expandByPoint(ln)
    }
    computeBoundingSphere() {
      const t = this.geometry;
      null === this.boundingSphere && (this.boundingSphere = new sr), this.boundingSphere.makeEmpty();
      const e = t.getAttribute("position");
      for (let s = 0; s < e.count; s++) this.getVertexPosition(s, ln), this.boundingSphere.expandByPoint(ln)
    }
    copy(t, e) {
      return super.copy(t, e), this.bindMode = t.bindMode, this.bindMatrix.copy(t.bindMatrix), this.bindMatrixInverse.copy(t.bindMatrixInverse), this.skeleton = t.skeleton, null !== t.boundingBox && (this.boundingBox = t.boundingBox.clone()), null !== t.boundingSphere && (this.boundingSphere = t.boundingSphere.clone()), this
    }
    raycast(t, e) {
      const s = this.matrixWorld;
      void 0 !== this.material && (null === this.boundingSphere && this.computeBoundingSphere(), cn.copy(this.boundingSphere), cn.applyMatrix4(s), !1 !== t.ray.intersectsSphere(cn) && (un.copy(s).invert(), dn.copy(t.ray).applyMatrix4(un), null !== this.boundingBox && !1 === dn.intersectsBox(this.boundingBox) || this._computeIntersections(t, e, dn)))
    }
    getVertexPosition(t, e) {
      return super.getVertexPosition(t, e), this.applyBoneTransform(t, e), e
    }
    bind(t, e) {
      this.skeleton = t, void 0 === e && (this.updateMatrixWorld(!0), this.skeleton.calculateInverses(), e = this.matrixWorld), this.bindMatrix.copy(e), this.bindMatrixInverse.copy(e).invert()
    }
    pose() {
      this.skeleton.pose()
    }
    normalizeSkinWeights() {
      const t = new ds,
        e = this.geometry.attributes.skinWeight;
      for (let s = 0, i = e.count; s < i; s++) {
        t.fromBufferAttribute(e, s);
        const i = 1 / t.manhattanLength();
        i !== 1 / 0 ? t.multiplyScalar(i) : t.set(1, 0, 0, 0), e.setXYZW(s, t.x, t.y, t.z, t.w)
      }
    }
    updateMatrixWorld(t) {
      super.updateMatrixWorld(t), "attached" === this.bindMode ? this.bindMatrixInverse.copy(this.matrixWorld).invert() : "detached" === this.bindMode ? this.bindMatrixInverse.copy(this.bindMatrix).invert() : ze("SkinnedMesh: Unrecognized bindMode: " + this.bindMode)
    }
    applyBoneTransform(t, e) {
      const s = this.skeleton,
        i = this.geometry;
      nn.fromBufferAttribute(i.attributes.skinIndex, t), an.fromBufferAttribute(i.attributes.skinWeight, t), e.isVector4 ? (rn.copy(e), e.set(0, 0, 0, 0)) : (rn.set(...e, 1), e.set(0, 0, 0)), rn.applyMatrix4(this.bindMatrix);
      for (let r = 0; r < 4; r++) {
        const t = an.getComponent(r);
        if (0 !== t) {
          const i = nn.getComponent(r);
          hn.multiplyMatrices(s.bones[i].matrixWorld, s.boneInverses[i]), e.addScaledVector(on.copy(rn).applyMatrix4(hn), t)
        }
      }
      return e.isVector4 && (e.w = rn.w), e.applyMatrix4(this.bindMatrixInverse)
    }
  },
  mn = class extends Hs {
    constructor() {
      super(), this.isBone = !0, this.type = "Bone"
    }
  },
  yn = class extends us {
    constructor(t = null, e = 1, s = 1, i, r, n, a, o, h = 1003, l = 1003, c, u) {
      super(null, n, a, o, h, l, i, r, c, u), this.isDataTexture = !0, this.image = {
        data: t,
        width: e,
        height: s
      }, this.generateMipmaps = !1, this.flipY = !1, this.unpackAlignment = 1
    }
  },
  gn = new vs,
  fn = new vs,
  xn = class t {
    constructor(t = [], e = []) {
      this.uuid = Ve(), this.bones = t.slice(0), this.boneInverses = e, this.boneMatrices = null, this.boneTexture = null, this.init()
    }
    init() {
      const t = this.bones,
        e = this.boneInverses;
      if (this.boneMatrices = new Float32Array(16 * t.length), 0 === e.length) this.calculateInverses();
      else if (t.length !== e.length) {
        ze("Skeleton: Number of inverse bone matrices does not match amount of bones."), this.boneInverses = [];
        for (let t = 0, e = this.bones.length; t < e; t++) this.boneInverses.push(new vs)
      }
    }
    calculateInverses() {
      this.boneInverses.length = 0;
      for (let t = 0, e = this.bones.length; t < e; t++) {
        const e = new vs;
        this.bones[t] && e.copy(this.bones[t].matrixWorld).invert(), this.boneInverses.push(e)
      }
    }
    pose() {
      for (let t = 0, e = this.bones.length; t < e; t++) {
        const e = this.bones[t];
        e && e.matrixWorld.copy(this.boneInverses[t]).invert()
      }
      for (let t = 0, e = this.bones.length; t < e; t++) {
        const e = this.bones[t];
        e && (e.parent && e.parent.isBone ? (e.matrix.copy(e.parent.matrixWorld).invert(), e.matrix.multiply(e.matrixWorld)) : e.matrix.copy(e.matrixWorld), e.matrix.decompose(e.position, e.quaternion, e.scale))
      }
    }
    update() {
      const t = this.bones,
        e = this.boneInverses,
        s = this.boneMatrices,
        i = this.boneTexture;
      for (let r = 0, n = t.length; r < n; r++) gn.multiplyMatrices(t[r] ? t[r].matrixWorld : fn, e[r]), gn.toArray(s, 16 * r);
      null !== i && (i.needsUpdate = !0)
    }
    clone() {
      return new t(this.bones, this.boneInverses)
    }
    computeBoneTexture() {
      let t = Math.sqrt(4 * this.bones.length);
      t = 4 * Math.ceil(t / 4), t = Math.max(t, 4);
      const e = new Float32Array(t * t * 4);
      e.set(this.boneMatrices);
      const s = new yn(e, t, t, E, T);
      return s.needsUpdate = !0, this.boneMatrices = e, this.boneTexture = s, this
    }
    getBoneByName(t) {
      for (let e = 0, s = this.bones.length; e < s; e++) {
        const s = this.bones[e];
        if (s.name === t) return s
      }
    }
    dispose() {
      null !== this.boneTexture && (this.boneTexture.dispose(), this.boneTexture = null)
    }
    fromJSON(t, e) {
      this.uuid = t.uuid;
      for (let s = 0, i = t.bones.length; s < i; s++) {
        const i = t.bones[s];
        let r = e[i];
        void 0 === r && (ze("Skeleton: No bone found with UUID:", i), r = new mn), this.bones.push(r), this.boneInverses.push((new vs).fromArray(t.boneInverses[s]))
      }
      return this.init(), this
    }
    toJSON() {
      const t = {
        metadata: {
          version: 4.7,
          type: "Skeleton",
          generator: "Skeleton.toJSON"
        },
        bones: [],
        boneInverses: []
      };
      t.uuid = this.uuid;
      const e = this.bones,
        s = this.boneInverses;
      for (let i = 0, r = e.length; i < r; i++) t.bones.push(e[i].uuid), t.boneInverses.push(s[i].toArray());
      return t
    }
  },
  vn = class extends Wi {
    constructor(t, e, s, i = 1) {
      super(t, e, s), this.isInstancedBufferAttribute = !0, this.meshPerAttribute = i
    }
    copy(t) {
      return super.copy(t), this.meshPerAttribute = t.meshPerAttribute, this
    }
    toJSON() {
      const t = super.toJSON();
      return t.meshPerAttribute = this.meshPerAttribute, t.isInstancedBufferAttribute = !0, t
    }
  },
  bn = new vs,
  wn = new vs,
  Mn = [],
  Sn = new vi,
  _n = new vs,
  An = new en,
  Tn = new sr,
  zn = class extends en {
    constructor(t, e, s) {
      super(t, e), this.isInstancedMesh = !0, this.instanceMatrix = new vn(new Float32Array(16 * s), 16), this.instanceColor = null, this.morphTexture = null, this.count = s, this.boundingBox = null, this.boundingSphere = null;
      for (let i = 0; i < s; i++) this.setMatrixAt(i, _n)
    }
    computeBoundingBox() {
      const t = this.geometry,
        e = this.count;
      null === this.boundingBox && (this.boundingBox = new vi), null === t.boundingBox && t.computeBoundingBox(), this.boundingBox.makeEmpty();
      for (let s = 0; s < e; s++) this.getMatrixAt(s, bn), Sn.copy(t.boundingBox).applyMatrix4(bn), this.boundingBox.union(Sn)
    }
    computeBoundingSphere() {
      const t = this.geometry,
        e = this.count;
      null === this.boundingSphere && (this.boundingSphere = new sr), null === t.boundingSphere && t.computeBoundingSphere(), this.boundingSphere.makeEmpty();
      for (let s = 0; s < e; s++) this.getMatrixAt(s, bn), Tn.copy(t.boundingSphere).applyMatrix4(bn), this.boundingSphere.union(Tn)
    }
    copy(t, e) {
      return super.copy(t, e), this.instanceMatrix.copy(t.instanceMatrix), null !== t.morphTexture && (this.morphTexture = t.morphTexture.clone()), null !== t.instanceColor && (this.instanceColor = t.instanceColor.clone()), this.count = t.count, null !== t.boundingBox && (this.boundingBox = t.boundingBox.clone()), null !== t.boundingSphere && (this.boundingSphere = t.boundingSphere.clone()), this
    }
    getColorAt(t, e) {
      return null === this.instanceColor ? e.setRGB(1, 1, 1) : e.fromArray(this.instanceColor.array, 3 * t)
    }
    getMatrixAt(t, e) {
      return e.fromArray(this.instanceMatrix.array, 16 * t)
    }
    getMorphAt(t, e) {
      const s = e.morphTargetInfluences,
        i = this.morphTexture.source.data.data,
        r = t * (s.length + 1) + 1;
      for (let n = 0; n < s.length; n++) s[n] = i[r + n]
    }
    raycast(t, e) {
      const s = this.matrixWorld,
        i = this.count;
      if (An.geometry = this.geometry, An.material = this.material, void 0 !== An.material && (null === this.boundingSphere && this.computeBoundingSphere(), Tn.copy(this.boundingSphere), Tn.applyMatrix4(s), !1 !== t.ray.intersectsSphere(Tn)))
        for (let r = 0; r < i; r++) {
          this.getMatrixAt(r, bn), wn.multiplyMatrices(s, bn), An.matrixWorld = wn, An.raycast(t, Mn);
          for (let t = 0, s = Mn.length; t < s; t++) {
            const s = Mn[t];
            s.instanceId = r, s.object = this, e.push(s)
          }
          Mn.length = 0
        }
    }
    setColorAt(t, e) {
      return null === this.instanceColor && (this.instanceColor = new vn(new Float32Array(3 * this.instanceMatrix.count).fill(1), 3)), e.toArray(this.instanceColor.array, 3 * t), this
    }
    setMatrixAt(t, e) {
      return e.toArray(this.instanceMatrix.array, 16 * t), this
    }
    setMorphAt(t, e) {
      const s = e.morphTargetInfluences,
        i = s.length + 1;
      null === this.morphTexture && (this.morphTexture = new yn(new Float32Array(i * this.count), i, this.count, L, T));
      const r = this.morphTexture.source.data.data;
      let n = 0;
      for (let o = 0; o < s.length; o++) n += s[o];
      const a = i * t;
      return r[a] = this.geometry.morphTargetsRelative ? 1 : 1 - n, r.set(s, a + 1), this
    }
    updateMorphTargets() {}
    dispose() {
      super.dispose(), null !== this.morphTexture && (this.morphTexture.dispose(), this.morphTexture = null)
    }
  },
  Cn = new sr,
  In = new Je(.5, .5),
  Bn = new He,
  kn = class {
    constructor(t = new fr, e = new fr, s = new fr, i = new fr, r = new fr, n = new fr) {
      this.planes = [t, e, s, i, r, n]
    }
    set(t, e, s, i, r, n) {
      const a = this.planes;
      return a[0].copy(t), a[1].copy(e), a[2].copy(s), a[3].copy(i), a[4].copy(r), a[5].copy(n), this
    }
    copy(t) {
      const e = this.planes;
      for (let s = 0; s < 6; s++) e[s].copy(t.planes[s]);
      return this
    }
    setFromProjectionMatrix(t, e = 2e3, s = !1) {
      const i = this.planes,
        r = t.elements,
        n = r[0],
        a = r[1],
        o = r[2],
        h = r[3],
        l = r[4],
        c = r[5],
        u = r[6],
        d = r[7],
        p = r[8],
        m = r[9],
        y = r[10],
        g = r[11],
        f = r[12],
        x = r[13],
        v = r[14],
        b = r[15];
      if (i[0].setComponents(h - n, d - l, g - p, b - f).normalize(), i[1].setComponents(h + n, d + l, g + p, b + f).normalize(), i[2].setComponents(h + a, d + c, g + m, b + x).normalize(), i[3].setComponents(h - a, d - c, g - m, b - x).normalize(), s) i[4].setComponents(o, u, y, v).normalize(), i[5].setComponents(h - o, d - u, g - y, b - v).normalize();
      else if (i[4].setComponents(h - o, d - u, g - y, b - v).normalize(), 2e3 === e) i[5].setComponents(h + o, d + u, g + y, b + v).normalize();
      else {
        if (2001 !== e) throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: " + e);
        i[5].setComponents(o, u, y, v).normalize()
      }
      return this
    }
    intersectsObject(t) {
      if (void 0 !== t.boundingSphere) null === t.boundingSphere && t.computeBoundingSphere(), Cn.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);
      else {
        const e = t.geometry;
        null === e.boundingSphere && e.computeBoundingSphere(), Cn.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)
      }
      return this.intersectsSphere(Cn)
    }
    intersectsSprite(t) {
      Cn.center.set(0, 0, 0);
      const e = In.distanceTo(t.center);
      return Cn.radius = .7071067811865476 + e, Cn.applyMatrix4(t.matrixWorld), this.intersectsSphere(Cn)
    }
    intersectsSphere(t) {
      const e = this.planes,
        s = t.center,
        i = -t.radius;
      for (let r = 0; r < 6; r++)
        if (e[r].distanceToPoint(s) < i) return !1;
      return !0
    }
    intersectsBox(t) {
      const e = this.planes;
      for (let s = 0; s < 6; s++) {
        const i = e[s];
        if (Bn.x = i.normal.x > 0 ? t.max.x : t.min.x, Bn.y = i.normal.y > 0 ? t.max.y : t.min.y, Bn.z = i.normal.z > 0 ? t.max.z : t.min.z, i.distanceToPoint(Bn) < 0) return !1
      }
      return !0
    }
    containsPoint(t) {
      const e = this.planes;
      for (let s = 0; s < 6; s++)
        if (e[s].distanceToPoint(t) < 0) return !1;
      return !0
    }
    clone() {
      return (new this.constructor).copy(this)
    }
  },
  On = new vs,
  Pn = class t {
    constructor() {
      this.coordinateSystem = le, this._frustums = [], this._count = 0
    }
    setFromArrayCamera(t) {
      const e = t.cameras,
        s = this._frustums;
      for (let i = 0; i < e.length; i++) {
        const t = e[i];
        On.multiplyMatrices(t.projectionMatrix, t.matrixWorldInverse), void 0 === s[i] && (s[i] = new kn), s[i].setFromProjectionMatrix(On, t.coordinateSystem, t.reversedDepth)
      }
      return this._count = e.length, this
    }
    intersectsObject(t) {
      const e = this._frustums;
      for (let s = 0; s < this._count; s++)
        if (e[s].intersectsObject(t)) return !0;
      return !1
    }
    intersectsSprite(t) {
      const e = this._frustums;
      for (let s = 0; s < this._count; s++)
        if (e[s].intersectsSprite(t)) return !0;
      return !1
    }
    intersectsSphere(t) {
      const e = this._frustums;
      for (let s = 0; s < this._count; s++)
        if (e[s].intersectsSphere(t)) return !0;
      return !1
    }
    intersectsBox(t) {
      const e = this._frustums;
      for (let s = 0; s < this._count; s++)
        if (e[s].intersectsBox(t)) return !0;
      return !1
    }
    containsPoint(t) {
      const e = this._frustums;
      for (let s = 0; s < this._count; s++)
        if (e[s].containsPoint(t)) return !0;
      return !1
    }
    copy(t) {
      this.coordinateSystem = t.coordinateSystem;
      const e = this._frustums,
        s = t._frustums;
      for (let i = 0; i < t._count; i++) void 0 === e[i] && (e[i] = new kn), e[i].copy(s[i]);
      return this._count = t._count, this
    }
    clone() {
      return (new t).copy(this)
    }
  };

function Rn(t, e) {
  return t - e
}

function En(t, e) {
  return t.z - e.z
}

function Nn(t, e) {
  return e.z - t.z
}
var Vn = class {
    constructor() {
      this.index = 0, this.pool = [], this.list = []
    }
    push(t, e, s, i) {
      const r = this.pool,
        n = this.list;
      this.index >= r.length && r.push({
        start: -1,
        count: -1,
        z: -1,
        index: -1
      });
      const a = r[this.index];
      n.push(a), this.index++, a.start = t, a.count = e, a.z = s, a.index = i
    }
    reset() {
      this.list.length = 0, this.index = 0
    }
  },
  Ln = new vs,
  Fn = new ti(1, 1, 1),
  Dn = new kn,
  Un = new Pn,
  jn = new vi,
  Wn = new sr,
  Jn = new He,
  qn = new He,
  Hn = new He,
  Xn = new Vn,
  Yn = new en,
  Gn = [];

function Zn(t, e, s = 0) {
  const i = e.itemSize;
  if (t.isInterleavedBufferAttribute || t.array.constructor !== e.array.constructor) {
    const r = t.count;
    for (let n = 0; n < r; n++)
      for (let r = 0; r < i; r++) e.setComponent(n + s, r, t.getComponent(n, r))
  } else e.array.set(t.array, s * i);
  e.needsUpdate = !0
}

function $n(t, e) {
  if (t.constructor !== e.constructor) {
    const s = Math.min(t.length, e.length);
    for (let i = 0; i < s; i++) e[i] = t[i]
  } else {
    const s = Math.min(t.length, e.length);
    e.set(new t.constructor(t.buffer, 0, s))
  }
}
var Qn = class extends en {
    constructor(t, e, s = 2 * e, i) {
      super(new cr, i), this.isBatchedMesh = !0, this.perObjectFrustumCulled = !0, this.sortObjects = !0, this.boundingBox = null, this.boundingSphere = null, this.customSort = null, this._instanceInfo = [], this._geometryInfo = [], this._availableInstanceIds = [], this._availableGeometryIds = [], this._nextIndexStart = 0, this._nextVertexStart = 0, this._geometryCount = 0, this._visibilityChanged = !0, this._geometryInitialized = !1, this._maxInstanceCount = t, this._maxVertexCount = e, this._maxIndexCount = s, this._multiDrawCounts = new Int32Array(t), this._multiDrawStarts = new Int32Array(t), this._multiDrawCount = 0, this._multiDrawBytesPerElement = 1, this._matricesTexture = null, this._indirectTexture = null, this._colorsTexture = null, this._initMatricesTexture(), this._initIndirectTexture()
    }
    get maxInstanceCount() {
      return this._maxInstanceCount
    }
    get instanceCount() {
      return this._instanceInfo.length - this._availableInstanceIds.length
    }
    get unusedVertexCount() {
      return this._maxVertexCount - this._nextVertexStart
    }
    get unusedIndexCount() {
      return this._maxIndexCount - this._nextIndexStart
    }
    _initMatricesTexture() {
      let t = Math.sqrt(4 * this._maxInstanceCount);
      t = 4 * Math.ceil(t / 4), t = Math.max(t, 4);
      const e = new Float32Array(t * t * 4),
        s = new yn(e, t, t, E, T);
      this._matricesTexture = s
    }
    _initIndirectTexture() {
      let t = Math.sqrt(this._maxInstanceCount);
      t = Math.ceil(t);
      const e = new Uint32Array(t * t),
        s = new yn(e, t, t, F, A);
      this._indirectTexture = s
    }
    _initColorsTexture() {
      let t = Math.sqrt(this._maxInstanceCount);
      t = Math.ceil(t);
      const e = new Float32Array(t * t * 4).fill(1),
        s = new yn(e, t, t, E, T);
      s.colorSpace = es.workingColorSpace, this._colorsTexture = s
    }
    _initializeGeometry(t) {
      const e = this.geometry,
        s = this._maxVertexCount,
        i = this._maxIndexCount;
      if (!1 === this._geometryInitialized) {
        for (const i in t.attributes) {
          const {
            array: r,
            itemSize: n,
            normalized: a
          } = t.getAttribute(i), o = new r.constructor(s * n), h = new Wi(o, n, a);
          e.setAttribute(i, h)
        }
        if (null !== t.getIndex()) {
          const t = s > 65535 ? new Uint32Array(i) : new Uint16Array(i);
          e.setIndex(new Wi(t, 1))
        }
        this._geometryInitialized = !0
      }
    }
    _validateGeometry(t) {
      const e = this.geometry;
      if (Boolean(t.getIndex()) !== Boolean(e.getIndex())) throw new Error('THREE.BatchedMesh: All geometries must consistently have "index".');
      for (const s in e.attributes) {
        if (!t.hasAttribute(s)) throw new Error(`THREE.BatchedMesh: Added geometry missing "${s}". All geometries must have consistent attributes.`);
        const i = t.getAttribute(s),
          r = e.getAttribute(s);
        if (i.itemSize !== r.itemSize || i.normalized !== r.normalized) throw new Error("THREE.BatchedMesh: All attributes must have a consistent itemSize and normalized value.")
      }
    }
    validateInstanceId(t) {
      const e = this._instanceInfo;
      if (t < 0 || t >= e.length || !1 === e[t].active) throw new Error(`THREE.BatchedMesh: Invalid instanceId ${t}. Instance is either out of range or has been deleted.`)
    }
    validateGeometryId(t) {
      const e = this._geometryInfo;
      if (t < 0 || t >= e.length || !1 === e[t].active) throw new Error(`THREE.BatchedMesh: Invalid geometryId ${t}. Geometry is either out of range or has been deleted.`)
    }
    setCustomSort(t) {
      return this.customSort = t, this
    }
    computeBoundingBox() {
      null === this.boundingBox && (this.boundingBox = new vi);
      const t = this.boundingBox,
        e = this._instanceInfo;
      t.makeEmpty();
      for (let s = 0, i = e.length; s < i; s++) {
        if (!1 === e[s].active) continue;
        const i = e[s].geometryIndex;
        this.getMatrixAt(s, Ln), this.getBoundingBoxAt(i, jn).applyMatrix4(Ln), t.union(jn)
      }
    }
    computeBoundingSphere() {
      null === this.boundingSphere && (this.boundingSphere = new sr);
      const t = this.boundingSphere,
        e = this._instanceInfo;
      t.makeEmpty();
      for (let s = 0, i = e.length; s < i; s++) {
        if (!1 === e[s].active) continue;
        const i = e[s].geometryIndex;
        this.getMatrixAt(s, Ln), this.getBoundingSphereAt(i, Wn).applyMatrix4(Ln), t.union(Wn)
      }
    }
    addInstance(t) {
      if (this._instanceInfo.length >= this.maxInstanceCount && 0 === this._availableInstanceIds.length) throw new Error("THREE.BatchedMesh: Maximum item count reached.");
      const e = {
        visible: !0,
        active: !0,
        geometryIndex: t
      };
      let s = null;
      this._availableInstanceIds.length > 0 ? (this._availableInstanceIds.sort(Rn), s = this._availableInstanceIds.shift(), this._instanceInfo[s] = e) : (s = this._instanceInfo.length, this._instanceInfo.push(e));
      const i = this._matricesTexture;
      Ln.identity().toArray(i.image.data, 16 * s), i.needsUpdate = !0;
      const r = this._colorsTexture;
      return r && (Fn.toArray(r.image.data, 4 * s), r.needsUpdate = !0), this._visibilityChanged = !0, s
    }
    addGeometry(t, e = -1, s = -1) {
      this._initializeGeometry(t), this._validateGeometry(t);
      const i = {
          vertexStart: -1,
          vertexCount: -1,
          reservedVertexCount: -1,
          indexStart: -1,
          indexCount: -1,
          reservedIndexCount: -1,
          start: -1,
          count: -1,
          boundingBox: null,
          boundingSphere: null,
          active: !0
        },
        r = this._geometryInfo;
      i.vertexStart = this._nextVertexStart, i.reservedVertexCount = -1 === e ? t.getAttribute("position").count : e;
      const n = t.getIndex();
      if (null !== n && (i.indexStart = this._nextIndexStart, i.reservedIndexCount = -1 === s ? n.count : s), -1 !== i.indexStart && i.indexStart + i.reservedIndexCount > this._maxIndexCount || i.vertexStart + i.reservedVertexCount > this._maxVertexCount) throw new Error("THREE.BatchedMesh: Reserved space request exceeds the maximum buffer size.");
      let a;
      return this._availableGeometryIds.length > 0 ? (this._availableGeometryIds.sort(Rn), a = this._availableGeometryIds.shift(), r[a] = i) : (a = this._geometryCount, this._geometryCount++, r.push(i)), this.setGeometryAt(a, t), this._nextIndexStart = i.indexStart + i.reservedIndexCount, this._nextVertexStart = i.vertexStart + i.reservedVertexCount, a
    }
    setGeometryAt(t, e) {
      if (t >= this._geometryCount) throw new Error("THREE.BatchedMesh: Maximum geometry count reached.");
      this._validateGeometry(e);
      const s = this.geometry,
        i = null !== s.getIndex(),
        r = s.getIndex(),
        n = e.getIndex(),
        a = this._geometryInfo[t];
      if (i && n.count > a.reservedIndexCount || e.attributes.position.count > a.reservedVertexCount) throw new Error("THREE.BatchedMesh: Reserved space not large enough for provided geometry.");
      const o = a.vertexStart,
        h = a.reservedVertexCount;
      a.vertexCount = e.getAttribute("position").count;
      for (const l in s.attributes) {
        const t = e.getAttribute(l),
          i = s.getAttribute(l);
        Zn(t, i, o);
        const r = t.itemSize;
        for (let e = t.count, s = h; e < s; e++) {
          const t = o + e;
          for (let e = 0; e < r; e++) i.setComponent(t, e, 0)
        }
        i.needsUpdate = !0, i.addUpdateRange(o * r, h * r)
      }
      if (i) {
        const t = a.indexStart,
          s = a.reservedIndexCount;
        a.indexCount = e.getIndex().count;
        for (let e = 0; e < n.count; e++) r.setX(t + e, o + n.getX(e));
        for (let e = n.count, i = s; e < i; e++) r.setX(t + e, o);
        r.needsUpdate = !0, r.addUpdateRange(t, a.reservedIndexCount)
      }
      return a.start = i ? a.indexStart : a.vertexStart, a.count = i ? a.indexCount : a.vertexCount, a.boundingBox = null, null !== e.boundingBox && (a.boundingBox = e.boundingBox.clone()), a.boundingSphere = null, null !== e.boundingSphere && (a.boundingSphere = e.boundingSphere.clone()), this._visibilityChanged = !0, t
    }
    deleteGeometry(t) {
      const e = this._geometryInfo;
      if (t >= e.length || !1 === e[t].active) return this;
      const s = this._instanceInfo;
      for (let i = 0, r = s.length; i < r; i++) s[i].active && s[i].geometryIndex === t && this.deleteInstance(i);
      return e[t].active = !1, this._availableGeometryIds.push(t), this._visibilityChanged = !0, this
    }
    deleteInstance(t) {
      return this.validateInstanceId(t), this._instanceInfo[t].active = !1, this._availableInstanceIds.push(t), this._visibilityChanged = !0, this
    }
    optimize() {
      let t = 0,
        e = 0;
      const s = this._geometryInfo,
        i = s.map((t, e) => e).sort((t, e) => s[t].vertexStart - s[e].vertexStart),
        r = this.geometry;
      for (let n = 0, a = s.length; n < a; n++) {
        const a = s[i[n]];
        if (!1 !== a.active) {
          if (null !== r.index) {
            if (a.indexStart !== e) {
              const {
                indexStart: s,
                vertexStart: i,
                reservedIndexCount: n
              } = a, o = r.index, h = o.array, l = t - i;
              for (let t = s; t < s + n; t++) h[t] = h[t] + l;
              o.array.copyWithin(e, s, s + n), o.addUpdateRange(e, n), o.needsUpdate = !0, a.indexStart = e
            }
            e += a.reservedIndexCount
          }
          if (a.vertexStart !== t) {
            const {
              vertexStart: e,
              reservedVertexCount: s
            } = a, i = r.attributes;
            for (const r in i) {
              const n = i[r],
                {
                  array: a,
                  itemSize: o
                } = n;
              a.copyWithin(t * o, e * o, (e + s) * o), n.addUpdateRange(t * o, s * o), n.needsUpdate = !0
            }
            a.vertexStart = t
          }
          t += a.reservedVertexCount, a.start = r.index ? a.indexStart : a.vertexStart
        }
      }
      return this._nextIndexStart = e, this._nextVertexStart = t, this._visibilityChanged = !0, this
    }
    getBoundingBoxAt(t, e) {
      if (t >= this._geometryCount) return null;
      const s = this.geometry,
        i = this._geometryInfo[t];
      if (null === i.boundingBox) {
        const t = new vi,
          e = s.index,
          r = s.attributes.position;
        for (let s = i.start, n = i.start + i.count; s < n; s++) {
          let i = s;
          e && (i = e.getX(i)), t.expandByPoint(Jn.fromBufferAttribute(r, i))
        }
        i.boundingBox = t
      }
      return e.copy(i.boundingBox), e
    }
    getBoundingSphereAt(t, e) {
      if (t >= this._geometryCount) return null;
      const s = this.geometry,
        i = this._geometryInfo[t];
      if (null === i.boundingSphere) {
        const e = new sr;
        this.getBoundingBoxAt(t, jn), jn.getCenter(e.center);
        const r = s.index,
          n = s.attributes.position;
        let a = 0;
        for (let t = i.start, s = i.start + i.count; t < s; t++) {
          let s = t;
          r && (s = r.getX(s)), Jn.fromBufferAttribute(n, s), a = Math.max(a, e.center.distanceToSquared(Jn))
        }
        e.radius = Math.sqrt(a), i.boundingSphere = e
      }
      return e.copy(i.boundingSphere), e
    }
    setMatrixAt(t, e) {
      this.validateInstanceId(t);
      const s = this._matricesTexture;
      return e.toArray(this._matricesTexture.image.data, 16 * t), s.needsUpdate = !0, this
    }
    getMatrixAt(t, e) {
      return this.validateInstanceId(t), e.fromArray(this._matricesTexture.image.data, 16 * t)
    }
    setColorAt(t, e) {
      return this.validateInstanceId(t), null === this._colorsTexture && this._initColorsTexture(), e.toArray(this._colorsTexture.image.data, 4 * t), this._colorsTexture.needsUpdate = !0, this
    }
    getColorAt(t, e) {
      return this.validateInstanceId(t), null === this._colorsTexture ? e.isVector4 ? e.set(1, 1, 1, 1) : e.setRGB(1, 1, 1) : e.fromArray(this._colorsTexture.image.data, 4 * t)
    }
    setVisibleAt(t, e) {
      return this.validateInstanceId(t), this._instanceInfo[t].visible === e || (this._instanceInfo[t].visible = e, this._visibilityChanged = !0), this
    }
    getVisibleAt(t) {
      return this.validateInstanceId(t), this._instanceInfo[t].visible
    }
    setGeometryIdAt(t, e) {
      return this.validateInstanceId(t), this.validateGeometryId(e), this._instanceInfo[t].geometryIndex = e, this._visibilityChanged = !0, this
    }
    getGeometryIdAt(t) {
      return this.validateInstanceId(t), this._instanceInfo[t].geometryIndex
    }
    getGeometryRangeAt(t, e = {}) {
      this.validateGeometryId(t);
      const s = this._geometryInfo[t];
      return e.vertexStart = s.vertexStart, e.vertexCount = s.vertexCount, e.reservedVertexCount = s.reservedVertexCount, e.indexStart = s.indexStart, e.indexCount = s.indexCount, e.reservedIndexCount = s.reservedIndexCount, e.start = s.start, e.count = s.count, e
    }
    setInstanceCount(t) {
      const e = this._availableInstanceIds,
        s = this._instanceInfo;
      for (e.sort(Rn); e[e.length - 1] === s.length - 1;) s.pop(), e.pop();
      if (t < s.length) throw new Error(`THREE.BatchedMesh: Instance ids outside the range ${t} are being used. Cannot shrink instance count.`);
      const i = new Int32Array(t),
        r = new Int32Array(t);
      $n(this._multiDrawCounts, i), $n(this._multiDrawStarts, r), this._multiDrawCounts = i, this._multiDrawStarts = r, this._maxInstanceCount = t;
      const n = this._indirectTexture,
        a = this._matricesTexture,
        o = this._colorsTexture;
      n.dispose(), this._initIndirectTexture(), $n(n.image.data, this._indirectTexture.image.data), a.dispose(), this._initMatricesTexture(), $n(a.image.data, this._matricesTexture.image.data), o && (o.dispose(), this._initColorsTexture(), $n(o.image.data, this._colorsTexture.image.data))
    }
    setGeometrySize(t, e) {
      const s = [...this._geometryInfo].filter(t => t.active);
      if (Math.max(...s.map(t => t.vertexStart + t.reservedVertexCount)) > t) throw new Error(`THREE.BatchedMesh: Geometry vertex values are being used outside the range ${e}. Cannot shrink further.`);
      if (this.geometry.index && Math.max(...s.map(t => t.indexStart + t.reservedIndexCount)) > e) throw new Error(`THREE.BatchedMesh: Geometry index values are being used outside the range ${e}. Cannot shrink further.`);
      const i = this.geometry;
      i.dispose(), this._maxVertexCount = t, this._maxIndexCount = e, this._geometryInitialized && (this._geometryInitialized = !1, this.geometry = new cr, this._initializeGeometry(i));
      const r = this.geometry;
      i.index && $n(i.index.array, r.index.array);
      for (const n in i.attributes) $n(i.attributes[n].array, r.attributes[n].array)
    }
    raycast(t, e) {
      const s = this._instanceInfo,
        i = this._geometryInfo,
        r = this.matrixWorld,
        n = this.geometry;
      Yn.material = this.material, Yn.geometry.index = n.index, Yn.geometry.attributes = n.attributes, null === Yn.geometry.boundingBox && (Yn.geometry.boundingBox = new vi), null === Yn.geometry.boundingSphere && (Yn.geometry.boundingSphere = new sr);
      for (let a = 0, o = s.length; a < o; a++) {
        if (!s[a].visible || !s[a].active) continue;
        const n = s[a].geometryIndex,
          o = i[n];
        Yn.geometry.setDrawRange(o.start, o.count), this.getMatrixAt(a, Yn.matrixWorld).premultiply(r), this.getBoundingBoxAt(n, Yn.geometry.boundingBox), this.getBoundingSphereAt(n, Yn.geometry.boundingSphere), Yn.raycast(t, Gn);
        for (let t = 0, s = Gn.length; t < s; t++) {
          const s = Gn[t];
          s.object = this, s.batchId = a, e.push(s)
        }
        Gn.length = 0
      }
      Yn.material = null, Yn.geometry.index = null, Yn.geometry.attributes = {}, Yn.geometry.setDrawRange(0, 1 / 0)
    }
    copy(t) {
      return super.copy(t), this.geometry = t.geometry.clone(), this.perObjectFrustumCulled = t.perObjectFrustumCulled, this.sortObjects = t.sortObjects, this.boundingBox = null !== t.boundingBox ? t.boundingBox.clone() : null, this.boundingSphere = null !== t.boundingSphere ? t.boundingSphere.clone() : null, this._geometryInfo = t._geometryInfo.map(t => ({
        ...t,
        boundingBox: null !== t.boundingBox ? t.boundingBox.clone() : null,
        boundingSphere: null !== t.boundingSphere ? t.boundingSphere.clone() : null
      })), this._instanceInfo = t._instanceInfo.map(t => ({
        ...t
      })), this._availableInstanceIds = t._availableInstanceIds.slice(), this._availableGeometryIds = t._availableGeometryIds.slice(), this._nextIndexStart = t._nextIndexStart, this._nextVertexStart = t._nextVertexStart, this._geometryCount = t._geometryCount, this._maxInstanceCount = t._maxInstanceCount, this._maxVertexCount = t._maxVertexCount, this._maxIndexCount = t._maxIndexCount, this._geometryInitialized = t._geometryInitialized, this._multiDrawCounts = t._multiDrawCounts.slice(), this._multiDrawStarts = t._multiDrawStarts.slice(), this._multiDrawBytesPerElement = t._multiDrawBytesPerElement, this._indirectTexture = t._indirectTexture.clone(), this._indirectTexture.image.data = this._indirectTexture.image.data.slice(), this._matricesTexture = t._matricesTexture.clone(), this._matricesTexture.image.data = this._matricesTexture.image.data.slice(), null !== this._colorsTexture && (this._colorsTexture = t._colorsTexture.clone(), this._colorsTexture.image.data = this._colorsTexture.image.data.slice()), this
    }
    dispose() {
      super.dispose(), this.geometry.dispose(), this._matricesTexture.dispose(), this._matricesTexture = null, this._indirectTexture.dispose(), this._indirectTexture = null, null !== this._colorsTexture && (this._colorsTexture.dispose(), this._colorsTexture = null)
    }
    onBeforeRender(t, e, s, i, r) {
      if (!this._visibilityChanged && !this.perObjectFrustumCulled && !this.sortObjects) return;
      const n = i.getIndex();
      let a = null === n ? 1 : n.array.BYTES_PER_ELEMENT,
        o = 1;
      r.wireframe && (o = 2, a = i.attributes.position.count > 65535 ? 4 : 2);
      const h = this._instanceInfo,
        l = this._multiDrawStarts,
        c = this._multiDrawCounts,
        u = this._geometryInfo,
        d = this.perObjectFrustumCulled,
        p = this._indirectTexture,
        m = p.image.data,
        y = s.isArrayCamera ? Un : Dn;
      d && (s.isArrayCamera ? y.setFromArrayCamera(s) : (Ln.multiplyMatrices(s.projectionMatrix, s.matrixWorldInverse).multiply(this.matrixWorld), y.setFromProjectionMatrix(Ln, s.coordinateSystem, s.reversedDepth)));
      let g = 0;
      if (this.sortObjects) {
        Ln.copy(this.matrixWorld).invert(), Jn.setFromMatrixPosition(s.matrixWorld).applyMatrix4(Ln), qn.set(0, 0, -1).transformDirection(s.matrixWorld).transformDirection(Ln);
        for (let s = 0, i = h.length; s < i; s++)
          if (h[s].visible && h[s].active) {
            const t = h[s].geometryIndex;
            this.getMatrixAt(s, Ln), this.getBoundingSphereAt(t, Wn).applyMatrix4(Ln);
            let e = !1;
            if (d && (e = !y.intersectsSphere(Wn)), !e) {
              const e = u[t],
                i = Hn.subVectors(Wn.center, Jn).dot(qn);
              Xn.push(e.start, e.count, i, s)
            }
          } const t = Xn.list,
          e = this.customSort;
        null === e ? t.sort(r.transparent ? Nn : En) : e.call(this, t, s);
        for (let s = 0, i = t.length; s < i; s++) {
          const e = t[s];
          l[g] = e.start * a * o, c[g] = e.count * o, m[g] = e.index, g++
        }
        Xn.reset()
      } else
        for (let f = 0, x = h.length; f < x; f++)
          if (h[f].visible && h[f].active) {
            const t = h[f].geometryIndex;
            let e = !1;
            if (d && (this.getMatrixAt(f, Ln), this.getBoundingSphereAt(t, Wn).applyMatrix4(Ln), e = !y.intersectsSphere(Wn)), !e) {
              const e = u[t];
              l[g] = e.start * a * o, c[g] = e.count * o, m[g] = f, g++
            }
          } p.needsUpdate = !0, this._multiDrawCount = g, this._multiDrawBytesPerElement = a, this._visibilityChanged = !1
    }
    onBeforeShadow(t, e, s, i, r, n) {
      this.onBeforeRender(t, null, i, r, n)
    }
  },
  Kn = class extends vr {
    constructor(t) {
      super(), this.isLineBasicMaterial = !0, this.type = "LineBasicMaterial", this.color = new ti(16777215), this.map = null, this.linewidth = 1, this.linecap = "round", this.linejoin = "round", this.fog = !0, this.setValues(t)
    }
    copy(t) {
      return super.copy(t), this.color.copy(t.color), this.map = t.map, this.linewidth = t.linewidth, this.linecap = t.linecap, this.linejoin = t.linejoin, this.fog = t.fog, this
    }
  },
  ta = new He,
  ea = new He,
  sa = new vs,
  ia = new jr,
  ra = new sr,
  na = new He,
  aa = new He,
  oa = class extends Hs {
    constructor(t = new cr, e = new Kn) {
      super(), this.isLine = !0, this.type = "Line", this.geometry = t, this.material = e, this.morphTargetDictionary = void 0, this.morphTargetInfluences = void 0, this.updateMorphTargets()
    }
    copy(t, e) {
      return super.copy(t, e), this.material = Array.isArray(t.material) ? t.material.slice() : t.material, this.geometry = t.geometry, this
    }
    computeLineDistances() {
      const t = this.geometry;
      if (null === t.index) {
        const e = t.attributes.position,
          s = [0];
        for (let t = 1, i = e.count; t < i; t++) ta.fromBufferAttribute(e, t - 1), ea.fromBufferAttribute(e, t), s[t] = s[t - 1], s[t] += ta.distanceTo(ea);
        t.setAttribute("lineDistance", new Qi(s, 1))
      } else ze("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");
      return this
    }
    intersectsFrustum(t) {
      return t.intersectsObject(this)
    }
    raycast(t, e) {
      const s = this.geometry,
        i = this.matrixWorld,
        r = t.params.Line.threshold,
        n = s.drawRange;
      if (null === s.boundingSphere && s.computeBoundingSphere(), ra.copy(s.boundingSphere), ra.applyMatrix4(i), ra.radius += r, !1 === t.ray.intersectsSphere(ra)) return;
      sa.copy(i).invert(), ia.copy(t.ray).applyMatrix4(sa);
      const a = r / ((this.scale.x + this.scale.y + this.scale.z) / 3),
        o = a * a,
        h = this.isLineSegments ? 2 : 1,
        l = s.index,
        c = s.attributes.position;
      if (null !== l) {
        const s = Math.max(0, n.start),
          i = Math.min(l.count, n.start + n.count);
        for (let r = s, n = i - 1; r < n; r += h) {
          const s = l.getX(r),
            i = l.getX(r + 1),
            n = ha(this, t, ia, o, s, i, r);
          n && e.push(n)
        }
        if (this.isLineLoop) {
          const r = l.getX(i - 1),
            n = l.getX(s),
            a = ha(this, t, ia, o, r, n, i - 1);
          a && e.push(a)
        }
      } else {
        const s = Math.max(0, n.start),
          i = Math.min(c.count, n.start + n.count);
        for (let r = s, n = i - 1; r < n; r += h) {
          const s = ha(this, t, ia, o, r, r + 1, r);
          s && e.push(s)
        }
        if (this.isLineLoop) {
          const r = ha(this, t, ia, o, i - 1, s, i - 1);
          r && e.push(r)
        }
      }
    }
    updateMorphTargets() {
      const t = this.geometry.morphAttributes,
        e = Object.keys(t);
      if (e.length > 0) {
        const s = t[e[0]];
        if (void 0 !== s) {
          this.morphTargetInfluences = [], this.morphTargetDictionary = {};
          for (let t = 0, e = s.length; t < e; t++) {
            const e = s[t].name || String(t);
            this.morphTargetInfluences.push(0), this.morphTargetDictionary[e] = t
          }
        }
      }
    }
  };

function ha(t, e, s, i, r, n, a) {
  const o = t.geometry.attributes.position;
  if (ta.fromBufferAttribute(o, r), ea.fromBufferAttribute(o, n), s.distanceSqToSegment(ta, ea, na, aa) > i) return;
  na.applyMatrix4(t.matrixWorld);
  const h = e.ray.origin.distanceTo(na);
  return h < e.near || h > e.far ? void 0 : {
    distance: h,
    point: aa.clone().applyMatrix4(t.matrixWorld),
    index: a,
    face: null,
    faceIndex: null,
    barycoord: null,
    object: t
  }
}
var la = new He,
  ca = new He,
  ua = class extends oa {
    constructor(t, e) {
      super(t, e), this.isLineSegments = !0, this.type = "LineSegments"
    }
    computeLineDistances() {
      const t = this.geometry;
      if (null === t.index) {
        const e = t.attributes.position,
          s = [];
        for (let t = 0, i = e.count; t < i; t += 2) la.fromBufferAttribute(e, t), ca.fromBufferAttribute(e, t + 1), s[t] = 0 === t ? 0 : s[t - 1], s[t + 1] = s[t] + la.distanceTo(ca);
        t.setAttribute("lineDistance", new Qi(s, 1))
      } else ze("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");
      return this
    }
  },
  da = class extends oa {
    constructor(t, e) {
      super(t, e), this.isLineLoop = !0, this.type = "LineLoop"
    }
  },
  pa = class extends vr {
    constructor(t) {
      super(), this.isPointsMaterial = !0, this.type = "PointsMaterial", this.color = new ti(16777215), this.map = null, this.alphaMap = null, this.size = 1, this.sizeAttenuation = !0, this.fog = !0, this.setValues(t)
    }
    copy(t) {
      return super.copy(t), this.color.copy(t.color), this.map = t.map, this.alphaMap = t.alphaMap, this.size = t.size, this.sizeAttenuation = t.sizeAttenuation, this.fog = t.fog, this
    }
  },
  ma = new vs,
  ya = new jr,
  ga = new sr,
  fa = new He,
  xa = class extends Hs {
    constructor(t = new cr, e = new pa) {
      super(), this.isPoints = !0, this.type = "Points", this.geometry = t, this.material = e, this.morphTargetDictionary = void 0, this.morphTargetInfluences = void 0, this.updateMorphTargets()
    }
    copy(t, e) {
      return super.copy(t, e), this.material = Array.isArray(t.material) ? t.material.slice() : t.material, this.geometry = t.geometry, this
    }
    intersectsFrustum(t) {
      return t.intersectsObject(this)
    }
    raycast(t, e) {
      const s = this.geometry,
        i = this.matrixWorld,
        r = t.params.Points.threshold,
        n = s.drawRange;
      if (null === s.boundingSphere && s.computeBoundingSphere(), ga.copy(s.boundingSphere), ga.applyMatrix4(i), ga.radius += r, !1 === t.ray.intersectsSphere(ga)) return;
      ma.copy(i).invert(), ya.copy(t.ray).applyMatrix4(ma);
      const a = r / ((this.scale.x + this.scale.y + this.scale.z) / 3),
        o = a * a,
        h = s.index,
        l = s.attributes.position;
      if (null !== h)
        for (let c = Math.max(0, n.start), u = Math.min(h.count, n.start + n.count); c < u; c++) {
          const s = h.getX(c);
          fa.fromBufferAttribute(l, s), va(fa, s, o, i, t, e, this)
        } else
          for (let c = Math.max(0, n.start), u = Math.min(l.count, n.start + n.count); c < u; c++) fa.fromBufferAttribute(l, c), va(fa, c, o, i, t, e, this)
    }
    updateMorphTargets() {
      const t = this.geometry.morphAttributes,
        e = Object.keys(t);
      if (e.length > 0) {
        const s = t[e[0]];
        if (void 0 !== s) {
          this.morphTargetInfluences = [], this.morphTargetDictionary = {};
          for (let t = 0, e = s.length; t < e; t++) {
            const e = s[t].name || String(t);
            this.morphTargetInfluences.push(0), this.morphTargetDictionary[e] = t
          }
        }
      }
    }
  };

function va(t, e, s, i, r, n, a) {
  const o = ya.distanceSqToPoint(t);
  if (o < s) {
    const s = new He;
    ya.closestPointToPoint(t, s), s.applyMatrix4(i);
    const h = r.ray.origin.distanceTo(s);
    if (h < r.near || h > r.far) return;
    n.push({
      distance: h,
      distanceToRay: Math.sqrt(o),
      point: s,
      index: e,
      face: null,
      faceIndex: null,
      barycoord: null,
      object: a
    })
  }
}
var ba = class extends us {
    constructor(t, e, s, i, r = 1006, n = 1006, a, o, h) {
      super(t, e, s, i, r, n, a, o, h), this.isVideoTexture = !0, this.generateMipmaps = !1, this._requestVideoFrameCallbackId = 0;
      const l = this;
      "requestVideoFrameCallback" in t && (this._requestVideoFrameCallbackId = t.requestVideoFrameCallback(function e() {
        l.needsUpdate = !0, l._requestVideoFrameCallbackId = t.requestVideoFrameCallback(e)
      }))
    }
    clone() {
      return new this.constructor(this.image).copy(this)
    }
    update() {
      const t = this.image;
      "requestVideoFrameCallback" in t == 0 && t.readyState >= t.HAVE_CURRENT_DATA && (this.needsUpdate = !0)
    }
    dispose() {
      0 !== this._requestVideoFrameCallbackId && (this.source.data.cancelVideoFrameCallback(this._requestVideoFrameCallbackId), this._requestVideoFrameCallbackId = 0), super.dispose()
    }
  },
  wa = class extends ba {
    constructor(t, e, s, i, r, n, a, o) {
      super({}, t, e, s, i, r, n, a, o), this.isVideoFrameTexture = !0
    }
    update() {}
    clone() {
      return (new this.constructor).copy(this)
    }
    setFrame(t) {
      this.image = t, this.needsUpdate = !0
    }
  },
  Ma = class extends us {
    constructor(t, e) {
      super({
        width: t,
        height: e
      }), this.isFramebufferTexture = !0, this.magFilter = c, this.minFilter = c, this.generateMipmaps = !1, this.needsUpdate = !0
    }
  },
  Sa = class extends us {
    constructor(t, e, s, i, r, n, a, o, h, l, c, u) {
      super(null, n, a, o, h, l, i, r, c, u), this.isCompressedTexture = !0, this.image = {
        width: e,
        height: s
      }, this.mipmaps = t, this.flipY = !1, this.generateMipmaps = !1
    }
  },
  _a = class extends Sa {
    constructor(t, e, s, i, r, n) {
      super(t, e, s, r, n), this.isCompressedArrayTexture = !0, this.image.depth = i, this.wrapR = h, this.layerUpdates = new Set
    }
    copy(t) {
      return super.copy(t), this.wrapR = t.wrapR, this
    }
    addLayerUpdate(t) {
      this.layerUpdates.add(t)
    }
    clearLayerUpdates() {
      this.layerUpdates.clear()
    }
  },
  Aa = class extends Sa {
    constructor(t, e, s) {
      super(void 0, t[0].width, t[0].height, e, s, 301), this.isCompressedCubeTexture = !0, this.isCubeTexture = !0, this.image = t
    }
  },
  Ta = class extends us {
    constructor(t = [], e = 301, s, i, r, n, a, o, h, l) {
      super(t, e, s, i, r, n, a, o, h, l), this.isCubeTexture = !0, this.flipY = !1
    }
    get images() {
      return this.image
    }
    set images(t) {
      this.image = t
    }
  },
  za = class extends us {
    constructor(t, e, s, i, r, n, a, o, h) {
      super(t, e, s, i, r, n, a, o, h), this.isCanvasTexture = !0, this.needsUpdate = !0
    }
  },
  Ca = class extends us {
    constructor(t, e, s, i, r, n, a, o, h) {
      super(t, e, s, i, r, n, a, o, h), this.isHTMLTexture = !0, this.generateMipmaps = !1, this.needsUpdate = !0;
      const l = t ? t.parentNode : null;
      null !== l && "requestPaint" in l && (l.onpaint = () => {
        this.needsUpdate = !0
      }, l.requestPaint())
    }
    dispose() {
      const t = this.image ? this.image.parentNode : null;
      null !== t && "onpaint" in t && (t.onpaint = null), super.dispose()
    }
  },
  Ia = class extends us {
    constructor(t, e, s = 1014, i, r, n, a = 1003, o = 1003, h, l = 1026, c = 1) {
      if (1026 !== l && 1027 !== l) throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");
      super({
        width: t,
        height: e,
        depth: c
      }, i, r, n, a, o, l, s, h), this.isDepthTexture = !0, this.flipY = !1, this.generateMipmaps = !1, this.compareFunction = null
    }
    copy(t) {
      return super.copy(t), this.source = new as(Object.assign({}, t.image)), this.compareFunction = t.compareFunction, this
    }
    toJSON(t) {
      const e = super.toJSON(t);
      return e.compareFunction = this.compareFunction, e
    }
  },
  Ba = class extends Ia {
    constructor(t, e = 1014, s = 301, i, r, n = 1003, a = 1003, o, h = 1026) {
      const l = {
          width: t,
          height: t,
          depth: 1
        },
        c = [l, l, l, l, l, l];
      super(t, t, e, s, i, r, n, a, o, h), this.image = c, this.isCubeDepthTexture = !0, this.isCubeTexture = !0
    }
    get images() {
      return this.image
    }
    set images(t) {
      this.image = t
    }
  },
  ka = class extends us {
    constructor(t = null) {
      super(), this.sourceTexture = t, this.isExternalTexture = !0
    }
    copy(t) {
      return super.copy(t), this.sourceTexture = t.sourceTexture, this
    }
  },
  Oa = class t extends cr {
    constructor(t = 1, e = 1, s = 1, i = 1, r = 1, n = 1) {
      super(), this.type = "BoxGeometry", this.parameters = {
        width: t,
        height: e,
        depth: s,
        widthSegments: i,
        heightSegments: r,
        depthSegments: n
      };
      const a = this;
      i = Math.floor(i), r = Math.floor(r), n = Math.floor(n);
      const o = [],
        h = [],
        l = [],
        c = [];
      let u = 0,
        d = 0;

      function p(t, e, s, i, r, n, p, m, y, g, f) {
        const x = n / y,
          v = p / g,
          b = n / 2,
          w = p / 2,
          M = m / 2,
          S = y + 1,
          _ = g + 1;
        let A = 0,
          T = 0;
        const z = new He;
        for (let a = 0; a < _; a++) {
          const n = a * v - w;
          for (let o = 0; o < S; o++) z[t] = (o * x - b) * i, z[e] = n * r, z[s] = M, h.push(z.x, z.y, z.z), z[t] = 0, z[e] = 0, z[s] = m > 0 ? 1 : -1, l.push(z.x, z.y, z.z), c.push(o / y), c.push(1 - a / g), A += 1
        }
        for (let a = 0; a < g; a++)
          for (let t = 0; t < y; t++) {
            const e = u + t + S * (a + 1),
              s = u + (t + 1) + S * (a + 1),
              i = u + (t + 1) + S * a;
            o.push(u + t + S * a, e, i), o.push(e, s, i), T += 6
          }
        a.addGroup(d, T, f), d += T, u += A
      }
      p("z", "y", "x", -1, -1, s, e, t, n, r, 0), p("z", "y", "x", 1, -1, s, e, -t, n, r, 1), p("x", "z", "y", 1, 1, t, s, e, i, n, 2), p("x", "z", "y", 1, -1, t, s, -e, i, n, 3), p("x", "y", "z", 1, -1, t, e, s, i, r, 4), p("x", "y", "z", -1, -1, t, e, -s, i, r, 5), this.setIndex(o), this.setAttribute("position", new Qi(h, 3)), this.setAttribute("normal", new Qi(l, 3)), this.setAttribute("uv", new Qi(c, 2))
    }
    copy(t) {
      return super.copy(t), this.parameters = Object.assign({}, t.parameters), this
    }
    static fromJSON(e) {
      return new t(e.width, e.height, e.depth, e.widthSegments, e.heightSegments, e.depthSegments)
    }
  },
  Pa = class t extends cr {
    constructor(t = 1, e = 1, s = 4, i = 8, r = 1) {
      super(), this.type = "CapsuleGeometry", this.parameters = {
        radius: t,
        height: e,
        capSegments: s,
        radialSegments: i,
        heightSegments: r
      }, e = Math.max(0, e), s = Math.max(1, Math.floor(s)), i = Math.max(3, Math.floor(i)), r = Math.max(1, Math.floor(r));
      const n = [],
        a = [],
        o = [],
        h = [],
        l = e / 2,
        c = Math.PI / 2 * t,
        u = e,
        d = 2 * c + u,
        p = 2 * s + r,
        m = i + 1,
        y = new He,
        g = new He;
      for (let f = 0; f <= p; f++) {
        let x = 0,
          v = 0,
          b = 0,
          w = 0;
        if (f <= s) {
          const e = f / s,
            i = e * Math.PI / 2;
          v = -l - t * Math.cos(i), b = t * Math.sin(i), w = -t * Math.cos(i), x = e * c
        } else if (f <= s + r) {
          const i = (f - s) / r;
          v = i * e - l, b = t, w = 0, x = c + i * u
        } else {
          const e = (f - s - r) / s,
            i = e * Math.PI / 2;
          v = l + t * Math.sin(i), b = t * Math.cos(i), w = t * Math.sin(i), x = c + u + e * c
        }
        const M = Math.max(0, Math.min(1, x / d));
        let S = 0;
        0 === f ? S = .5 / i : f === p && (S = -.5 / i);
        for (let t = 0; t <= i; t++) {
          const e = t / i,
            s = e * Math.PI * 2,
            r = Math.sin(s),
            n = Math.cos(s);
          g.x = -b * n, g.y = v, g.z = b * r, a.push(g.x, g.y, g.z), y.set(-b * n, w, b * r), y.normalize(), o.push(y.x, y.y, y.z), h.push(e + S, M)
        }
        if (f > 0) {
          const t = (f - 1) * m;
          for (let e = 0; e < i; e++) {
            const s = t + e + 1,
              i = f * m + e,
              r = f * m + e + 1;
            n.push(t + e, s, i), n.push(s, r, i)
          }
        }
      }
      this.setIndex(n), this.setAttribute("position", new Qi(a, 3)), this.setAttribute("normal", new Qi(o, 3)), this.setAttribute("uv", new Qi(h, 2))
    }
    copy(t) {
      return super.copy(t), this.parameters = Object.assign({}, t.parameters), this
    }
    static fromJSON(e) {
      return new t(e.radius, e.height, e.capSegments, e.radialSegments, e.heightSegments)
    }
  },
  Ra = class t extends cr {
    constructor(t = 1, e = 32, s = 0, i = 2 * Math.PI) {
      super(), this.type = "CircleGeometry", this.parameters = {
        radius: t,
        segments: e,
        thetaStart: s,
        thetaLength: i
      }, e = Math.max(3, e);
      const r = [],
        n = [],
        a = [],
        o = [],
        h = new He,
        l = new Je;
      n.push(0, 0, 0), a.push(0, 0, 1), o.push(.5, .5);
      for (let c = 0, u = 3; c <= e; c++, u += 3) {
        const r = s + c / e * i;
        h.x = t * Math.cos(r), h.y = t * Math.sin(r), n.push(h.x, h.y, h.z), a.push(0, 0, 1), l.x = (n[u] / t + 1) / 2, l.y = (n[u + 1] / t + 1) / 2, o.push(l.x, l.y)
      }
      for (let c = 1; c <= e; c++) r.push(c, c + 1, 0);
      this.setIndex(r), this.setAttribute("position", new Qi(n, 3)), this.setAttribute("normal", new Qi(a, 3)), this.setAttribute("uv", new Qi(o, 2))
    }
    copy(t) {
      return super.copy(t), this.parameters = Object.assign({}, t.parameters), this
    }
    static fromJSON(e) {
      return new t(e.radius, e.segments, e.thetaStart, e.thetaLength)
    }
  },
  Ea = class t extends cr {
    constructor(t = 1, e = 1, s = 1, i = 32, r = 1, n = !1, a = 0, o = 2 * Math.PI) {
      super(), this.type = "CylinderGeometry", this.parameters = {
        radiusTop: t,
        radiusBottom: e,
        height: s,
        radialSegments: i,
        heightSegments: r,
        openEnded: n,
        thetaStart: a,
        thetaLength: o
      };
      const h = this;
      i = Math.floor(i), r = Math.floor(r);
      const l = [],
        c = [],
        u = [],
        d = [];
      let p = 0;
      const m = [],
        y = s / 2;
      let g = 0;

      function f(s) {
        const r = p,
          n = new Je,
          m = new He;
        let f = 0;
        const x = !0 === s ? t : e,
          v = !0 === s ? 1 : -1;
        for (let t = 1; t <= i; t++) c.push(0, y * v, 0), u.push(0, v, 0), d.push(.5, .5), p++;
        const b = p;
        for (let t = 0; t <= i; t++) {
          const e = t / i * o + a,
            s = Math.cos(e),
            r = Math.sin(e);
          m.x = x * r, m.y = y * v, m.z = x * s, c.push(m.x, m.y, m.z), u.push(0, v, 0), n.x = .5 * s + .5, n.y = .5 * r * v + .5, d.push(n.x, n.y), p++
        }
        for (let t = 0; t < i; t++) {
          const e = r + t,
            i = b + t;
          !0 === s ? l.push(i, i + 1, e) : l.push(i + 1, i, e), f += 3
        }
        h.addGroup(g, f, !0 === s ? 1 : 2), g += f
      }! function() {
        const n = new He,
          f = new He;
        let x = 0;
        const v = (e - t) / s;
        for (let h = 0; h <= r; h++) {
          const l = [],
            g = h / r,
            x = g * (e - t) + t;
          for (let t = 0; t <= i; t++) {
            const e = t / i,
              r = e * o + a,
              h = Math.sin(r),
              m = Math.cos(r);
            f.x = x * h, f.y = -g * s + y, f.z = x * m, c.push(f.x, f.y, f.z), n.set(h, v, m).normalize(), u.push(n.x, n.y, n.z), d.push(e, 1 - g), l.push(p++)
          }
          m.push(l)
        }
        for (let s = 0; s < i; s++)
          for (let i = 0; i < r; i++) {
            const n = m[i + 1][s],
              a = m[i + 1][s + 1],
              o = m[i][s + 1];
            (t > 0 || 0 !== i) && (l.push(m[i][s], n, o), x += 3), (e > 0 || i !== r - 1) && (l.push(n, a, o), x += 3)
          }
        h.addGroup(g, x, 0), g += x
      }(), !1 === n && (t > 0 && f(!0), e > 0 && f(!1)), this.setIndex(l), this.setAttribute("position", new Qi(c, 3)), this.setAttribute("normal", new Qi(u, 3)), this.setAttribute("uv", new Qi(d, 2))
    }
    copy(t) {
      return super.copy(t), this.parameters = Object.assign({}, t.parameters), this
    }
    static fromJSON(e) {
      return new t(e.radiusTop, e.radiusBottom, e.height, e.radialSegments, e.heightSegments, e.openEnded, e.thetaStart, e.thetaLength)
    }
  },
  Na = class t extends Ea {
    constructor(t = 1, e = 1, s = 32, i = 1, r = !1, n = 0, a = 2 * Math.PI) {
      super(0, t, e, s, i, r, n, a), this.type = "ConeGeometry", this.parameters = {
        radius: t,
        height: e,
        radialSegments: s,
        heightSegments: i,
        openEnded: r,
        thetaStart: n,
        thetaLength: a
      }
    }
    static fromJSON(e) {
      return new t(e.radius, e.height, e.radialSegments, e.heightSegments, e.openEnded, e.thetaStart, e.thetaLength)
    }
  },
  Va = class t extends cr {
    constructor(t = [], e = [], s = 1, i = 0) {
      super(), this.type = "PolyhedronGeometry", this.parameters = {
        vertices: t,
        indices: e,
        radius: s,
        detail: i
      };
      const r = [],
        n = [];

      function a(t, e, s, i) {
        const r = i + 1,
          n = [];
        for (let a = 0; a <= r; a++) {
          n[a] = [];
          const i = t.clone().lerp(s, a / r),
            o = e.clone().lerp(s, a / r),
            h = r - a;
          for (let t = 0; t <= h; t++) n[a][t] = 0 === t && a === r ? i : i.clone().lerp(o, t / h)
        }
        for (let a = 0; a < r; a++)
          for (let t = 0; t < 2 * (r - a) - 1; t++) {
            const e = Math.floor(t / 2);
            t % 2 == 0 ? (o(n[a][e + 1]), o(n[a + 1][e]), o(n[a][e])) : (o(n[a][e + 1]), o(n[a + 1][e + 1]), o(n[a + 1][e]))
          }
      }

      function o(t) {
        r.push(t.x, t.y, t.z)
      }

      function h(e, s) {
        const i = 3 * e;
        s.x = t[i + 0], s.y = t[i + 1], s.z = t[i + 2]
      }

      function l(t, e, s, i) {
        i < 0 && 1 === t.x && (n[e] = t.x - 1), 0 === s.x && 0 === s.z && (n[e] = i / 2 / Math.PI + .5)
      }

      function c(t) {
        return Math.atan2(t.z, -t.x)
      }

      function u(t) {
        return Math.atan2(-t.y, Math.sqrt(t.x * t.x + t.z * t.z))
      }! function(t) {
        const s = new He,
          i = new He,
          r = new He;
        for (let n = 0; n < e.length; n += 3) h(e[n + 0], s), h(e[n + 1], i), h(e[n + 2], r), a(s, i, r, t)
      }(i),
      function(t) {
        const e = new He;
        for (let s = 0; s < r.length; s += 3) e.x = r[s + 0], e.y = r[s + 1], e.z = r[s + 2], e.normalize().multiplyScalar(t), r[s + 0] = e.x, r[s + 1] = e.y, r[s + 2] = e.z
      }(s),
      function() {
        const t = new He;
        for (let e = 0; e < r.length; e += 3) {
          t.x = r[e + 0], t.y = r[e + 1], t.z = r[e + 2];
          const s = c(t) / 2 / Math.PI + .5,
            i = u(t) / Math.PI + .5;
          n.push(s, 1 - i)
        }(function() {
          const t = new He,
            e = new He,
            s = new He,
            i = new He,
            a = new Je,
            o = new Je,
            h = new Je;
          for (let u = 0, d = 0; u < r.length; u += 9, d += 6) {
            t.set(r[u + 0], r[u + 1], r[u + 2]), e.set(r[u + 3], r[u + 4], r[u + 5]), s.set(r[u + 6], r[u + 7], r[u + 8]), a.set(n[d + 0], n[d + 1]), o.set(n[d + 2], n[d + 3]), h.set(n[d + 4], n[d + 5]), i.copy(t).add(e).add(s).divideScalar(3);
            const p = c(i);
            l(a, d + 0, t, p), l(o, d + 2, e, p), l(h, d + 4, s, p)
          }
        })(),
        function() {
          for (let t = 0; t < n.length; t += 6) {
            const e = n[t + 0],
              s = n[t + 2],
              i = n[t + 4];
            Math.max(e, s, i) > .9 && Math.min(e, s, i) < .1 && (e < .2 && (n[t + 0] += 1), s < .2 && (n[t + 2] += 1), i < .2 && (n[t + 4] += 1))
          }
        }()
      }(), this.setAttribute("position", new Qi(r, 3)), this.setAttribute("normal", new Qi(r.slice(), 3)), this.setAttribute("uv", new Qi(n, 2)), 0 === i ? this.computeVertexNormals() : this.normalizeNormals()
    }
    copy(t) {
      return super.copy(t), this.parameters = Object.assign({}, t.parameters), this
    }
    static fromJSON(e) {
      return new t(e.vertices, e.indices, e.radius, e.detail)
    }
  },
  La = class t extends Va {
    constructor(t = 1, e = 0) {
      const s = (1 + Math.sqrt(5)) / 2,
        i = 1 / s;
      super([-1, -1, -1, -1, -1, 1, -1, 1, -1, -1, 1, 1, 1, -1, -1, 1, -1, 1, 1, 1, -1, 1, 1, 1, 0, -i, -s, 0, -i, s, 0, i, -s, 0, i, s, -i, -s, 0, -i, s, 0, i, -s, 0, i, s, 0, -s, 0, -i, s, 0, -i, -s, 0, i, s, 0, i], [3, 11, 7, 3, 7, 15, 3, 15, 13, 7, 19, 17, 7, 17, 6, 7, 6, 15, 17, 4, 8, 17, 8, 10, 17, 10, 6, 8, 0, 16, 8, 16, 2, 8, 2, 10, 0, 12, 1, 0, 1, 18, 0, 18, 16, 6, 10, 2, 6, 2, 13, 6, 13, 15, 2, 16, 18, 2, 18, 3, 2, 3, 13, 18, 1, 9, 18, 9, 11, 18, 11, 3, 4, 14, 12, 4, 12, 0, 4, 0, 8, 11, 9, 5, 11, 5, 19, 11, 19, 7, 19, 5, 14, 19, 14, 4, 19, 4, 17, 1, 12, 14, 1, 14, 5, 1, 5, 9], t, e), this.type = "DodecahedronGeometry", this.parameters = {
        radius: t,
        detail: e
      }
    }
    static fromJSON(e) {
      return new t(e.radius, e.detail)
    }
  },
  Fa = new He,
  Da = new He,
  Ua = new He,
  ja = new xi,
  Wa = class extends cr {
    constructor(t = null, e = 1) {
      if (super(), this.type = "EdgesGeometry", this.parameters = {
          geometry: t,
          thresholdAngle: e
        }, null !== t) {
        const s = Math.pow(10, 4),
          i = Math.cos(Ee * e),
          r = t.getIndex(),
          n = t.getAttribute("position"),
          a = r ? r.count : n.count,
          o = [0, 0, 0],
          h = ["a", "b", "c"],
          l = new Array(3),
          c = {},
          u = [];
        for (let t = 0; t < a; t += 3) {
          r ? (o[0] = r.getX(t), o[1] = r.getX(t + 1), o[2] = r.getX(t + 2)) : (o[0] = t, o[1] = t + 1, o[2] = t + 2);
          const {
            a: e,
            b: a,
            c: d
          } = ja;
          if (e.fromBufferAttribute(n, o[0]), a.fromBufferAttribute(n, o[1]), d.fromBufferAttribute(n, o[2]), ja.getNormal(Ua), l[0] = `${Math.round(e.x*s)},${Math.round(e.y*s)},${Math.round(e.z*s)}`, l[1] = `${Math.round(a.x*s)},${Math.round(a.y*s)},${Math.round(a.z*s)}`, l[2] = `${Math.round(d.x*s)},${Math.round(d.y*s)},${Math.round(d.z*s)}`, l[0] !== l[1] && l[1] !== l[2] && l[2] !== l[0])
            for (let t = 0; t < 3; t++) {
              const e = (t + 1) % 3,
                s = l[t],
                r = l[e],
                n = ja[h[t]],
                a = ja[h[e]],
                d = `${s}_${r}`,
                p = `${r}_${s}`;
              p in c && c[p] ? (Ua.dot(c[p].normal) <= i && (u.push(n.x, n.y, n.z), u.push(a.x, a.y, a.z)), c[p] = null) : d in c || (c[d] = {
                index0: o[t],
                index1: o[e],
                normal: Ua.clone()
              })
            }
        }
        for (const t in c)
          if (c[t]) {
            const {
              index0: e,
              index1: s
            } = c[t];
            Fa.fromBufferAttribute(n, e), Da.fromBufferAttribute(n, s), u.push(Fa.x, Fa.y, Fa.z), u.push(Da.x, Da.y, Da.z)
          } this.setAttribute("position", new Qi(u, 3))
      }
    }
    copy(t) {
      return super.copy(t), this.parameters = Object.assign({}, t.parameters), this
    }
  },
  Ja = class {
    constructor() {
      this.type = "Curve", this.arcLengthDivisions = 200, this.needsUpdate = !1, this.cacheArcLengths = null
    }
    getPoint() {
      ze("Curve: .getPoint() not implemented.")
    }
    getPointAt(t, e) {
      const s = this.getUtoTmapping(t);
      return this.getPoint(s, e)
    }
    getPoints(t = 5) {
      const e = [];
      for (let s = 0; s <= t; s++) e.push(this.getPoint(s / t));
      return e
    }
    getSpacedPoints(t = 5) {
      const e = [];
      for (let s = 0; s <= t; s++) e.push(this.getPointAt(s / t));
      return e
    }
    getLength() {
      const t = this.getLengths();
      return t[t.length - 1]
    }
    getLengths(t = this.arcLengthDivisions) {
      if (this.cacheArcLengths && this.cacheArcLengths.length === t + 1 && !this.needsUpdate) return this.cacheArcLengths;
      this.needsUpdate = !1;
      const e = [];
      let s, i = this.getPoint(0),
        r = 0;
      e.push(0);
      for (let n = 1; n <= t; n++) s = this.getPoint(n / t), r += s.distanceTo(i), e.push(r), i = s;
      return this.cacheArcLengths = e, e
    }
    updateArcLengths() {
      this.needsUpdate = !0, this.getLengths()
    }
    getUtoTmapping(t, e = null) {
      const s = this.getLengths();
      let i = 0;
      const r = s.length;
      let n;
      n = e || t * s[r - 1];
      let a, o = 0,
        h = r - 1;
      for (; o <= h;)
        if (i = Math.floor(o + (h - o) / 2), a = s[i] - n, a < 0) o = i + 1;
        else {
          if (!(a > 0)) {
            h = i;
            break
          }
          h = i - 1
        } if (i = h, s[i] === n) return i / (r - 1);
      const l = s[i];
      return (i + (n - l) / (s[i + 1] - l)) / (r - 1)
    }
    getTangent(t, e) {
      const s = 1e-4;
      let i = t - s,
        r = t + s;
      i < 0 && (i = 0), r > 1 && (r = 1);
      const n = this.getPoint(i),
        a = this.getPoint(r),
        o = e || (n.isVector2 ? new Je : new He);
      return o.copy(a).sub(n).normalize(), o
    }
    getTangentAt(t, e) {
      const s = this.getUtoTmapping(t);
      return this.getTangent(s, e)
    }
    computeFrenetFrames(t, e = !1) {
      const s = new He,
        i = [],
        r = [],
        n = [],
        a = new He,
        o = new vs;
      for (let d = 0; d <= t; d++) i[d] = this.getTangentAt(d / t, new He);
      r[0] = new He, n[0] = new He;
      let h = Number.MAX_VALUE;
      const l = Math.abs(i[0].x),
        c = Math.abs(i[0].y),
        u = Math.abs(i[0].z);
      l <= h && (h = l, s.set(1, 0, 0)), c <= h && (h = c, s.set(0, 1, 0)), u <= h && s.set(0, 0, 1), a.crossVectors(i[0], s).normalize(), r[0].crossVectors(i[0], a), n[0].crossVectors(i[0], r[0]);
      for (let d = 1; d <= t; d++) {
        if (r[d] = r[d - 1].clone(), n[d] = n[d - 1].clone(), a.crossVectors(i[d - 1], i[d]), a.length() > Number.EPSILON) {
          a.normalize();
          const t = Math.acos(Le(i[d - 1].dot(i[d]), -1, 1));
          r[d].applyMatrix4(o.makeRotationAxis(a, t))
        }
        n[d].crossVectors(i[d], r[d])
      }
      if (!0 === e) {
        let e = Math.acos(Le(r[0].dot(r[t]), -1, 1));
        e /= t, i[0].dot(a.crossVectors(r[0], r[t])) > 0 && (e = -e);
        for (let s = 1; s <= t; s++) r[s].applyMatrix4(o.makeRotationAxis(i[s], e * s)), n[s].crossVectors(i[s], r[s])
      }
      return {
        tangents: i,
        normals: r,
        binormals: n
      }
    }
    clone() {
      return (new this.constructor).copy(this)
    }
    copy(t) {
      return this.arcLengthDivisions = t.arcLengthDivisions, this
    }
    toJSON() {
      const t = {
        metadata: {
          version: 4.7,
          type: "Curve",
          generator: "Curve.toJSON"
        }
      };
      return t.arcLengthDivisions = this.arcLengthDivisions, t.type = this.type, t
    }
    fromJSON(t) {
      return this.arcLengthDivisions = t.arcLengthDivisions, this
    }
  },
  qa = class extends Ja {
    constructor(t = 0, e = 0, s = 1, i = 1, r = 0, n = 2 * Math.PI, a = !1, o = 0) {
      super(), this.isEllipseCurve = !0, this.type = "EllipseCurve", this.aX = t, this.aY = e, this.xRadius = s, this.yRadius = i, this.aStartAngle = r, this.aEndAngle = n, this.aClockwise = a, this.aRotation = o
    }
    getPoint(t, e = new Je) {
      const s = e,
        i = 2 * Math.PI;
      let r = this.aEndAngle - this.aStartAngle;
      const n = Math.abs(r) < Number.EPSILON;
      for (; r < 0;) r += i;
      for (; r > i;) r -= i;
      r < Number.EPSILON && (r = n ? 0 : i), !0 !== this.aClockwise || n || (r === i ? r = -i : r -= i);
      const a = this.aStartAngle + t * r;
      let o = this.aX + this.xRadius * Math.cos(a),
        h = this.aY + this.yRadius * Math.sin(a);
      if (0 !== this.aRotation) {
        const t = Math.cos(this.aRotation),
          e = Math.sin(this.aRotation),
          s = o - this.aX,
          i = h - this.aY;
        o = s * t - i * e + this.aX, h = s * e + i * t + this.aY
      }
      return s.set(o, h)
    }
    copy(t) {
      return super.copy(t), this.aX = t.aX, this.aY = t.aY, this.xRadius = t.xRadius, this.yRadius = t.yRadius, this.aStartAngle = t.aStartAngle, this.aEndAngle = t.aEndAngle, this.aClockwise = t.aClockwise, this.aRotation = t.aRotation, this
    }
    toJSON() {
      const t = super.toJSON();
      return t.aX = this.aX, t.aY = this.aY, t.xRadius = this.xRadius, t.yRadius = this.yRadius, t.aStartAngle = this.aStartAngle, t.aEndAngle = this.aEndAngle, t.aClockwise = this.aClockwise, t.aRotation = this.aRotation, t
    }
    fromJSON(t) {
      return super.fromJSON(t), this.aX = t.aX, this.aY = t.aY, this.xRadius = t.xRadius, this.yRadius = t.yRadius, this.aStartAngle = t.aStartAngle, this.aEndAngle = t.aEndAngle, this.aClockwise = t.aClockwise, this.aRotation = t.aRotation, this
    }
  },
  Ha = class extends qa {
    constructor(t, e, s, i, r, n) {
      super(t, e, s, s, i, r, n), this.isArcCurve = !0, this.type = "ArcCurve"
    }
  };

function Xa() {
  let t = 0,
    e = 0,
    s = 0,
    i = 0;

  function r(r, n, a, o) {
    t = r, e = a, s = -3 * r + 3 * n - 2 * a - o, i = 2 * r - 2 * n + a + o
  }
  return {
    initCatmullRom: function(t, e, s, i, n) {
      r(e, s, n * (s - t), n * (i - e))
    },
    initNonuniformCatmullRom: function(t, e, s, i, n, a, o) {
      let h = (e - t) / n - (s - t) / (n + a) + (s - e) / a,
        l = (s - e) / a - (i - e) / (a + o) + (i - s) / o;
      h *= a, l *= a, r(e, s, h, l)
    },
    calc: function(r) {
      const n = r * r;
      return t + e * r + s * n + i * (n * r)
    }
  }
}
var Ya = new He,
  Ga = new He,
  Za = new Xa,
  $a = new Xa,
  Qa = new Xa,
  Ka = class extends Ja {
    constructor(t = [], e = !1, s = "centripetal", i = .5) {
      super(), this.isCatmullRomCurve3 = !0, this.type = "CatmullRomCurve3", this.points = t, this.closed = e, this.curveType = s, this.tension = i
    }
    getPoint(t, e = new He) {
      const s = e,
        i = this.points,
        r = i.length,
        n = (r - (this.closed ? 0 : 1)) * t;
      let a, o, h = Math.floor(n),
        l = n - h;
      this.closed ? h += h > 0 ? 0 : (Math.floor(Math.abs(h) / r) + 1) * r : 0 === l && h === r - 1 && (h = r - 2, l = 1), this.closed || h > 0 ? a = i[(h - 1) % r] : (Ga.subVectors(i[0], i[1]).add(i[0]), a = Ga);
      const c = i[h % r],
        u = i[(h + 1) % r];
      if (this.closed || h + 2 < r ? o = i[(h + 2) % r] : (Ya.subVectors(i[r - 1], i[r - 2]).add(i[r - 1]), o = Ya), "centripetal" === this.curveType || "chordal" === this.curveType) {
        const t = "chordal" === this.curveType ? .5 : .25;
        let e = Math.pow(a.distanceToSquared(c), t),
          s = Math.pow(c.distanceToSquared(u), t),
          i = Math.pow(u.distanceToSquared(o), t);
        s < 1e-4 && (s = 1), e < 1e-4 && (e = s), i < 1e-4 && (i = s), Za.initNonuniformCatmullRom(a.x, c.x, u.x, o.x, e, s, i), $a.initNonuniformCatmullRom(a.y, c.y, u.y, o.y, e, s, i), Qa.initNonuniformCatmullRom(a.z, c.z, u.z, o.z, e, s, i)
      } else "catmullrom" === this.curveType && (Za.initCatmullRom(a.x, c.x, u.x, o.x, this.tension), $a.initCatmullRom(a.y, c.y, u.y, o.y, this.tension), Qa.initCatmullRom(a.z, c.z, u.z, o.z, this.tension));
      return s.set(Za.calc(l), $a.calc(l), Qa.calc(l)), s
    }
    copy(t) {
      super.copy(t), this.points = [];
      for (let e = 0, s = t.points.length; e < s; e++) this.points.push(t.points[e].clone());
      return this.closed = t.closed, this.curveType = t.curveType, this.tension = t.tension, this
    }
    toJSON() {
      const t = super.toJSON();
      t.points = [];
      for (let e = 0, s = this.points.length; e < s; e++) t.points.push(this.points[e].toArray());
      return t.closed = this.closed, t.curveType = this.curveType, t.tension = this.tension, t
    }
    fromJSON(t) {
      super.fromJSON(t), this.points = [];
      for (let e = 0, s = t.points.length; e < s; e++) {
        const s = t.points[e];
        this.points.push((new He).fromArray(s))
      }
      return this.closed = t.closed, this.curveType = t.curveType, this.tension = t.tension, this
    }
  };

function to(t, e, s, i, r) {
  const n = .5 * (i - e),
    a = .5 * (r - s),
    o = t * t;
  return (2 * s - 2 * i + n + a) * (t * o) + (-3 * s + 3 * i - 2 * n - a) * o + n * t + s
}

function eo(t, e, s, i) {
  return function(t, e) {
    const s = 1 - t;
    return s * s * e
  }(t, e) + function(t, e) {
    return 2 * (1 - t) * t * e
  }(t, s) + function(t, e) {
    return t * t * e
  }(t, i)
}

function so(t, e, s, i, r) {
  return function(t, e) {
    const s = 1 - t;
    return s * s * s * e
  }(t, e) + function(t, e) {
    const s = 1 - t;
    return 3 * s * s * t * e
  }(t, s) + function(t, e) {
    return 3 * (1 - t) * t * t * e
  }(t, i) + function(t, e) {
    return t * t * t * e
  }(t, r)
}
var io = class extends Ja {
    constructor(t = new Je, e = new Je, s = new Je, i = new Je) {
      super(), this.isCubicBezierCurve = !0, this.type = "CubicBezierCurve", this.v0 = t, this.v1 = e, this.v2 = s, this.v3 = i
    }
    getPoint(t, e = new Je) {
      const s = e,
        i = this.v0,
        r = this.v1,
        n = this.v2,
        a = this.v3;
      return s.set(so(t, i.x, r.x, n.x, a.x), so(t, i.y, r.y, n.y, a.y)), s
    }
    copy(t) {
      return super.copy(t), this.v0.copy(t.v0), this.v1.copy(t.v1), this.v2.copy(t.v2), this.v3.copy(t.v3), this
    }
    toJSON() {
      const t = super.toJSON();
      return t.v0 = this.v0.toArray(), t.v1 = this.v1.toArray(), t.v2 = this.v2.toArray(), t.v3 = this.v3.toArray(), t
    }
    fromJSON(t) {
      return super.fromJSON(t), this.v0.fromArray(t.v0), this.v1.fromArray(t.v1), this.v2.fromArray(t.v2), this.v3.fromArray(t.v3), this
    }
  },
  ro = class extends Ja {
    constructor(t = new He, e = new He, s = new He, i = new He) {
      super(), this.isCubicBezierCurve3 = !0, this.type = "CubicBezierCurve3", this.v0 = t, this.v1 = e, this.v2 = s, this.v3 = i
    }
    getPoint(t, e = new He) {
      const s = e,
        i = this.v0,
        r = this.v1,
        n = this.v2,
        a = this.v3;
      return s.set(so(t, i.x, r.x, n.x, a.x), so(t, i.y, r.y, n.y, a.y), so(t, i.z, r.z, n.z, a.z)), s
    }
    copy(t) {
      return super.copy(t), this.v0.copy(t.v0), this.v1.copy(t.v1), this.v2.copy(t.v2), this.v3.copy(t.v3), this
    }
    toJSON() {
      const t = super.toJSON();
      return t.v0 = this.v0.toArray(), t.v1 = this.v1.toArray(), t.v2 = this.v2.toArray(), t.v3 = this.v3.toArray(), t
    }
    fromJSON(t) {
      return super.fromJSON(t), this.v0.fromArray(t.v0), this.v1.fromArray(t.v1), this.v2.fromArray(t.v2), this.v3.fromArray(t.v3), this
    }
  },
  no = class extends Ja {
    constructor(t = new Je, e = new Je) {
      super(), this.isLineCurve = !0, this.type = "LineCurve", this.v1 = t, this.v2 = e
    }
    getPoint(t, e = new Je) {
      const s = e;
      return 1 === t ? s.copy(this.v2) : (s.copy(this.v2).sub(this.v1), s.multiplyScalar(t).add(this.v1)), s
    }
    getPointAt(t, e) {
      return this.getPoint(t, e)
    }
    getTangent(t, e = new Je) {
      return e.subVectors(this.v2, this.v1).normalize()
    }
    getTangentAt(t, e) {
      return this.getTangent(t, e)
    }
    copy(t) {
      return super.copy(t), this.v1.copy(t.v1), this.v2.copy(t.v2), this
    }
    toJSON() {
      const t = super.toJSON();
      return t.v1 = this.v1.toArray(), t.v2 = this.v2.toArray(), t
    }
    fromJSON(t) {
      return super.fromJSON(t), this.v1.fromArray(t.v1), this.v2.fromArray(t.v2), this
    }
  },
  ao = class extends Ja {
    constructor(t = new He, e = new He) {
      super(), this.isLineCurve3 = !0, this.type = "LineCurve3", this.v1 = t, this.v2 = e
    }
    getPoint(t, e = new He) {
      const s = e;
      return 1 === t ? s.copy(this.v2) : (s.copy(this.v2).sub(this.v1), s.multiplyScalar(t).add(this.v1)), s
    }
    getPointAt(t, e) {
      return this.getPoint(t, e)
    }
    getTangent(t, e = new He) {
      return e.subVectors(this.v2, this.v1).normalize()
    }
    getTangentAt(t, e) {
      return this.getTangent(t, e)
    }
    copy(t) {
      return super.copy(t), this.v1.copy(t.v1), this.v2.copy(t.v2), this
    }
    toJSON() {
      const t = super.toJSON();
      return t.v1 = this.v1.toArray(), t.v2 = this.v2.toArray(), t
    }
    fromJSON(t) {
      return super.fromJSON(t), this.v1.fromArray(t.v1), this.v2.fromArray(t.v2), this
    }
  },
  oo = class extends Ja {
    constructor(t = new Je, e = new Je, s = new Je) {
      super(), this.isQuadraticBezierCurve = !0, this.type = "QuadraticBezierCurve", this.v0 = t, this.v1 = e, this.v2 = s
    }
    getPoint(t, e = new Je) {
      const s = e,
        i = this.v0,
        r = this.v1,
        n = this.v2;
      return s.set(eo(t, i.x, r.x, n.x), eo(t, i.y, r.y, n.y)), s
    }
    copy(t) {
      return super.copy(t), this.v0.copy(t.v0), this.v1.copy(t.v1), this.v2.copy(t.v2), this
    }
    toJSON() {
      const t = super.toJSON();
      return t.v0 = this.v0.toArray(), t.v1 = this.v1.toArray(), t.v2 = this.v2.toArray(), t
    }
    fromJSON(t) {
      return super.fromJSON(t), this.v0.fromArray(t.v0), this.v1.fromArray(t.v1), this.v2.fromArray(t.v2), this
    }
  },
  ho = class extends Ja {
    constructor(t = new He, e = new He, s = new He) {
      super(), this.isQuadraticBezierCurve3 = !0, this.type = "QuadraticBezierCurve3", this.v0 = t, this.v1 = e, this.v2 = s
    }
    getPoint(t, e = new He) {
      const s = e,
        i = this.v0,
        r = this.v1,
        n = this.v2;
      return s.set(eo(t, i.x, r.x, n.x), eo(t, i.y, r.y, n.y), eo(t, i.z, r.z, n.z)), s
    }
    copy(t) {
      return super.copy(t), this.v0.copy(t.v0), this.v1.copy(t.v1), this.v2.copy(t.v2), this
    }
    toJSON() {
      const t = super.toJSON();
      return t.v0 = this.v0.toArray(), t.v1 = this.v1.toArray(), t.v2 = this.v2.toArray(), t
    }
    fromJSON(t) {
      return super.fromJSON(t), this.v0.fromArray(t.v0), this.v1.fromArray(t.v1), this.v2.fromArray(t.v2), this
    }
  },
  lo = class extends Ja {
    constructor(t = []) {
      super(), this.isSplineCurve = !0, this.type = "SplineCurve", this.points = t
    }
    getPoint(t, e = new Je) {
      const s = e,
        i = this.points,
        r = (i.length - 1) * t,
        n = Math.floor(r),
        a = r - n,
        o = i[0 === n ? n : n - 1],
        h = i[n],
        l = i[n > i.length - 2 ? i.length - 1 : n + 1],
        c = i[n > i.length - 3 ? i.length - 1 : n + 2];
      return s.set(to(a, o.x, h.x, l.x, c.x), to(a, o.y, h.y, l.y, c.y)), s
    }
    copy(t) {
      super.copy(t), this.points = [];
      for (let e = 0, s = t.points.length; e < s; e++) this.points.push(t.points[e].clone());
      return this
    }
    toJSON() {
      const t = super.toJSON();
      t.points = [];
      for (let e = 0, s = this.points.length; e < s; e++) t.points.push(this.points[e].toArray());
      return t
    }
    fromJSON(t) {
      super.fromJSON(t), this.points = [];
      for (let e = 0, s = t.points.length; e < s; e++) {
        const s = t.points[e];
        this.points.push((new Je).fromArray(s))
      }
      return this
    }
  },
  co = Object.freeze({
    __proto__: null,
    ArcCurve: Ha,
    CatmullRomCurve3: Ka,
    CubicBezierCurve: io,
    CubicBezierCurve3: ro,
    EllipseCurve: qa,
    LineCurve: no,
    LineCurve3: ao,
    QuadraticBezierCurve: oo,
    QuadraticBezierCurve3: ho,
    SplineCurve: lo
  }),
  uo = class extends Ja {
    constructor() {
      super(), this.type = "CurvePath", this.curves = [], this.autoClose = !1
    }
    add(t) {
      this.curves.push(t)
    }
    closePath() {
      const t = this.curves[0].getPoint(0),
        e = this.curves[this.curves.length - 1].getPoint(1);
      return t.equals(e) || this.curves.push(new co[!0 === t.isVector2 ? "LineCurve" : "LineCurve3"](e, t)), this
    }
    getPoint(t, e) {
      const s = t * this.getLength(),
        i = this.getCurveLengths();
      let r = 0;
      for (; r < i.length;) {
        if (i[r] >= s) {
          const t = i[r] - s,
            n = this.curves[r],
            a = n.getLength();
          return n.getPointAt(0 === a ? 0 : 1 - t / a, e)
        }
        r++
      }
      return null
    }
    getLength() {
      const t = this.getCurveLengths();
      return t[t.length - 1]
    }
    updateArcLengths() {
      this.needsUpdate = !0, this.cacheLengths = null, this.getCurveLengths()
    }
    getCurveLengths() {
      if (this.cacheLengths && this.cacheLengths.length === this.curves.length) return this.cacheLengths;
      const t = [];
      let e = 0;
      for (let s = 0, i = this.curves.length; s < i; s++) e += this.curves[s].getLength(), t.push(e);
      return this.cacheLengths = t, t
    }
    getSpacedPoints(t = 40) {
      const e = [];
      for (let s = 0; s <= t; s++) e.push(this.getPoint(s / t));
      return this.autoClose && e.push(e[0]), e
    }
    getPoints(t = 12) {
      const e = [];
      let s;
      for (let i = 0, r = this.curves; i < r.length; i++) {
        const n = r[i],
          a = n.getPoints(n.isEllipseCurve ? 2 * t : n.isLineCurve || n.isLineCurve3 ? 1 : n.isSplineCurve ? t * n.points.length : t);
        for (let t = 0; t < a.length; t++) {
          const i = a[t];
          s && s.equals(i) || (e.push(i), s = i)
        }
      }
      return this.autoClose && e.length > 1 && !e[e.length - 1].equals(e[0]) && e.push(e[0]), e
    }
    copy(t) {
      super.copy(t), this.curves = [];
      for (let e = 0, s = t.curves.length; e < s; e++) this.curves.push(t.curves[e].clone());
      return this.autoClose = t.autoClose, this
    }
    toJSON() {
      const t = super.toJSON();
      t.autoClose = this.autoClose, t.curves = [];
      for (let e = 0, s = this.curves.length; e < s; e++) t.curves.push(this.curves[e].toJSON());
      return t
    }
    fromJSON(t) {
      super.fromJSON(t), this.autoClose = t.autoClose, this.curves = [];
      for (let e = 0, s = t.curves.length; e < s; e++) {
        const s = t.curves[e];
        this.curves.push((new co[s.type]).fromJSON(s))
      }
      return this
    }
  },
  po = class extends uo {
    constructor(t) {
      super(), this.type = "Path", this.currentPoint = new Je, t && this.setFromPoints(t)
    }
    setFromPoints(t) {
      this.moveTo(t[0].x, t[0].y);
      for (let e = 1, s = t.length; e < s; e++) this.lineTo(t[e].x, t[e].y);
      return this
    }
    moveTo(t, e) {
      return this.currentPoint.set(t, e), this
    }
    lineTo(t, e) {
      const s = new no(this.currentPoint.clone(), new Je(t, e));
      return this.curves.push(s), this.currentPoint.set(t, e), this
    }
    quadraticCurveTo(t, e, s, i) {
      const r = new oo(this.currentPoint.clone(), new Je(t, e), new Je(s, i));
      return this.curves.push(r), this.currentPoint.set(s, i), this
    }
    bezierCurveTo(t, e, s, i, r, n) {
      const a = new io(this.currentPoint.clone(), new Je(t, e), new Je(s, i), new Je(r, n));
      return this.curves.push(a), this.currentPoint.set(r, n), this
    }
    splineThru(t) {
      const e = [this.currentPoint.clone()].concat(t),
        s = new lo(e);
      return this.curves.push(s), this.currentPoint.copy(t[t.length - 1]), this
    }
    arc(t, e, s, i, r, n) {
      return this.absarc(t + this.currentPoint.x, e + this.currentPoint.y, s, i, r, n), this
    }
    absarc(t, e, s, i, r, n) {
      return this.absellipse(t, e, s, s, i, r, n), this
    }
    ellipse(t, e, s, i, r, n, a, o) {
      return this.absellipse(t + this.currentPoint.x, e + this.currentPoint.y, s, i, r, n, a, o), this
    }
    absellipse(t, e, s, i, r, n, a, o) {
      const h = new qa(t, e, s, i, r, n, a, o);
      if (this.curves.length > 0) {
        const t = h.getPoint(0);
        t.equals(this.currentPoint) || this.lineTo(t.x, t.y)
      }
      this.curves.push(h);
      const l = h.getPoint(1);
      return this.currentPoint.copy(l), this
    }
    copy(t) {
      return super.copy(t), this.currentPoint.copy(t.currentPoint), this
    }
    toJSON() {
      const t = super.toJSON();
      return t.currentPoint = this.currentPoint.toArray(), t
    }
    fromJSON(t) {
      return super.fromJSON(t), this.currentPoint.fromArray(t.currentPoint), this
    }
  },
  mo = class extends po {
    constructor(t) {
      super(t), this.uuid = Ve(), this.type = "Shape", this.holes = []
    }
    getPointsHoles(t) {
      const e = [];
      for (let s = 0, i = this.holes.length; s < i; s++) e[s] = this.holes[s].getPoints(t);
      return e
    }
    extractPoints(t) {
      return {
        shape: this.getPoints(t),
        holes: this.getPointsHoles(t)
      }
    }
    copy(t) {
      super.copy(t), this.holes = [];
      for (let e = 0, s = t.holes.length; e < s; e++) this.holes.push(t.holes[e].clone());
      return this
    }
    toJSON() {
      const t = super.toJSON();
      t.uuid = this.uuid, t.holes = [];
      for (let e = 0, s = this.holes.length; e < s; e++) t.holes.push(this.holes[e].toJSON());
      return t
    }
    fromJSON(t) {
      super.fromJSON(t), this.uuid = t.uuid, this.holes = [];
      for (let e = 0, s = t.holes.length; e < s; e++) {
        const s = t.holes[e];
        this.holes.push((new po).fromJSON(s))
      }
      return this
    }
  };

function yo(t, e, s, i, r) {
  let n;
  if (r === function(t, e, s, i) {
      let r = 0;
      for (let n = e, a = s - i; n < s; n += i) r += (t[a] - t[n]) * (t[n + 1] + t[a + 1]), a = n;
      return r
    }(t, e, s, i) > 0)
    for (let a = e; a < s; a += i) n = Vo(a / i | 0, t[a], t[a + 1], n);
  else
    for (let a = s - i; a >= e; a -= i) n = Vo(a / i | 0, t[a], t[a + 1], n);
  return n && ko(n, n.next) && (Lo(n), n = n.next), n
}

function go(t, e) {
  if (!t) return t;
  e || (e = t);
  let s, i = t;
  do {
    if (s = !1, i.steiner || !ko(i, i.next) && 0 !== Bo(i.prev, i, i.next)) i = i.next;
    else {
      if (Lo(i), i = e = i.prev, i === i.next) break;
      s = !0
    }
  } while (s || i !== e);
  return e
}

function fo(t, e, s, i, r, n, a) {
  if (!t) return;
  !a && n && function(t, e, s, i) {
    let r = t;
    do {
      0 === r.z && (r.z = Ao(r.x, r.y, e, s, i)), r.prevZ = r.prev, r.nextZ = r.next, r = r.next
    } while (r !== t);
    r.prevZ.nextZ = null, r.prevZ = null,
      function(t) {
        let e, s = 1;
        do {
          let i, r = t;
          t = null;
          let n = null;
          for (e = 0; r;) {
            e++;
            let a = r,
              o = 0;
            for (let t = 0; t < s && (o++, a = a.nextZ, a); t++);
            let h = s;
            for (; o > 0 || h > 0 && a;) 0 !== o && (0 === h || !a || r.z <= a.z) ? (i = r, r = r.nextZ, o--) : (i = a, a = a.nextZ, h--), n ? n.nextZ = i : t = i, i.prevZ = n, n = i;
            r = a
          }
          n.nextZ = null, s *= 2
        } while (e > 1)
      }(r)
  }(t, i, r, n);
  let o = t;
  for (; t.prev !== t.next;) {
    const h = t.prev,
      l = t.next;
    if (n ? vo(t, i, r, n) : xo(t)) e.push(h.i, t.i, l.i), Lo(t), t = l.next, o = l.next;
    else if ((t = l) === o) {
      a ? 1 === a ? fo(t = bo(go(t), e), e, s, i, r, n, 2) : 2 === a && wo(t, e, s, i, r, n) : fo(go(t), e, s, i, r, n, 1);
      break
    }
  }
}

function xo(t) {
  const e = t.prev,
    s = t,
    i = t.next;
  if (Bo(e, s, i) >= 0) return !1;
  const r = e.x,
    n = s.x,
    a = i.x,
    o = e.y,
    h = s.y,
    l = i.y,
    c = Math.min(r, n, a),
    u = Math.min(o, h, l),
    d = Math.max(r, n, a),
    p = Math.max(o, h, l);
  let m = i.next;
  for (; m !== e;) {
    if (m.x >= c && m.x <= d && m.y >= u && m.y <= p && Co(r, o, n, h, a, l, m.x, m.y) && Bo(m.prev, m, m.next) >= 0) return !1;
    m = m.next
  }
  return !0
}

function vo(t, e, s, i) {
  const r = t.prev,
    n = t,
    a = t.next;
  if (Bo(r, n, a) >= 0) return !1;
  const o = r.x,
    h = n.x,
    l = a.x,
    c = r.y,
    u = n.y,
    d = a.y,
    p = Math.min(o, h, l),
    m = Math.min(c, u, d),
    y = Math.max(o, h, l),
    g = Math.max(c, u, d),
    f = Ao(p, m, e, s, i),
    x = Ao(y, g, e, s, i);
  let v = t.prevZ,
    b = t.nextZ;
  for (; v && v.z >= f && b && b.z <= x;) {
    if (v.x >= p && v.x <= y && v.y >= m && v.y <= g && v !== r && v !== a && Co(o, c, h, u, l, d, v.x, v.y) && Bo(v.prev, v, v.next) >= 0) return !1;
    if (v = v.prevZ, b.x >= p && b.x <= y && b.y >= m && b.y <= g && b !== r && b !== a && Co(o, c, h, u, l, d, b.x, b.y) && Bo(b.prev, b, b.next) >= 0) return !1;
    b = b.nextZ
  }
  for (; v && v.z >= f;) {
    if (v.x >= p && v.x <= y && v.y >= m && v.y <= g && v !== r && v !== a && Co(o, c, h, u, l, d, v.x, v.y) && Bo(v.prev, v, v.next) >= 0) return !1;
    v = v.prevZ
  }
  for (; b && b.z <= x;) {
    if (b.x >= p && b.x <= y && b.y >= m && b.y <= g && b !== r && b !== a && Co(o, c, h, u, l, d, b.x, b.y) && Bo(b.prev, b, b.next) >= 0) return !1;
    b = b.nextZ
  }
  return !0
}

function bo(t, e) {
  let s = t;
  do {
    const i = s.prev,
      r = s.next.next;
    !ko(i, r) && Oo(i, s, s.next, r) && Eo(i, r) && Eo(r, i) && (e.push(i.i, s.i, r.i), Lo(s), Lo(s.next), s = t = r), s = s.next
  } while (s !== t);
  return go(s)
}

function wo(t, e, s, i, r, n) {
  let a = t;
  do {
    let t = a.next.next;
    for (; t !== a.prev;) {
      if (a.i !== t.i && Io(a, t)) {
        let o = No(a, t);
        return a = go(a, a.next), o = go(o, o.next), fo(a, e, s, i, r, n, 0), void fo(o, e, s, i, r, n, 0)
      }
      t = t.next
    }
    a = a.next
  } while (a !== t)
}

function Mo(t, e) {
  let s = t.x - e.x;
  return 0 === s && (s = t.y - e.y, 0 === s && (s = (t.next.y - t.y) / (t.next.x - t.x) - (e.next.y - e.y) / (e.next.x - e.x))), s
}

function So(t, e) {
  const s = function(t, e) {
    let s = e;
    const i = t.x,
      r = t.y;
    let n, a = -1 / 0;
    if (ko(t, s)) return s;
    do {
      if (ko(t, s.next)) return s.next;
      if (r <= s.y && r >= s.next.y && s.next.y !== s.y) {
        const t = s.x + (r - s.y) * (s.next.x - s.x) / (s.next.y - s.y);
        if (t <= i && t > a && (a = t, n = s.x < s.next.x ? s : s.next, t === i)) return n
      }
      s = s.next
    } while (s !== e);
    if (!n) return null;
    const o = n,
      h = n.x,
      l = n.y;
    let c = 1 / 0;
    s = n;
    do {
      if (i >= s.x && s.x >= h && i !== s.x && zo(r < l ? i : a, r, h, l, r < l ? a : i, r, s.x, s.y)) {
        const e = Math.abs(r - s.y) / (i - s.x);
        Eo(s, t) && (e < c || e === c && (s.x > n.x || s.x === n.x && _o(n, s))) && (n = s, c = e)
      }
      s = s.next
    } while (s !== o);
    return n
  }(t, e);
  if (!s) return e;
  const i = No(s, t);
  return go(i, i.next), go(s, s.next)
}

function _o(t, e) {
  return Bo(t.prev, t, e.prev) < 0 && Bo(e.next, t, t.next) < 0
}

function Ao(t, e, s, i, r) {
  return (t = 1431655765 & ((t = 858993459 & ((t = 252645135 & ((t = 16711935 & ((t = (t - s) * r | 0) | t << 8)) | t << 4)) | t << 2)) | t << 1)) | (e = 1431655765 & ((e = 858993459 & ((e = 252645135 & ((e = 16711935 & ((e = (e - i) * r | 0) | e << 8)) | e << 4)) | e << 2)) | e << 1)) << 1
}

function To(t) {
  let e = t,
    s = t;
  do {
    (e.x < s.x || e.x === s.x && e.y < s.y) && (s = e), e = e.next
  } while (e !== t);
  return s
}

function zo(t, e, s, i, r, n, a, o) {
  return (r - a) * (e - o) >= (t - a) * (n - o) && (t - a) * (i - o) >= (s - a) * (e - o) && (s - a) * (n - o) >= (r - a) * (i - o)
}

function Co(t, e, s, i, r, n, a, o) {
  return !(t === a && e === o) && zo(t, e, s, i, r, n, a, o)
}

function Io(t, e) {
  return t.next.i !== e.i && t.prev.i !== e.i && ! function(t, e) {
    let s = t;
    do {
      if (s.i !== t.i && s.next.i !== t.i && s.i !== e.i && s.next.i !== e.i && Oo(s, s.next, t, e)) return !0;
      s = s.next
    } while (s !== t);
    return !1
  }(t, e) && (Eo(t, e) && Eo(e, t) && function(t, e) {
    let s = t,
      i = !1;
    const r = (t.x + e.x) / 2,
      n = (t.y + e.y) / 2;
    do {
      s.y > n != s.next.y > n && s.next.y !== s.y && r < (s.next.x - s.x) * (n - s.y) / (s.next.y - s.y) + s.x && (i = !i), s = s.next
    } while (s !== t);
    return i
  }(t, e) && (Bo(t.prev, t, e.prev) || Bo(t, e.prev, e)) || ko(t, e) && Bo(t.prev, t, t.next) > 0 && Bo(e.prev, e, e.next) > 0)
}

function Bo(t, e, s) {
  return (e.y - t.y) * (s.x - e.x) - (e.x - t.x) * (s.y - e.y)
}

function ko(t, e) {
  return t.x === e.x && t.y === e.y
}

function Oo(t, e, s, i) {
  const r = Ro(Bo(t, e, s)),
    n = Ro(Bo(t, e, i)),
    a = Ro(Bo(s, i, t)),
    o = Ro(Bo(s, i, e));
  return r !== n && a !== o || !(0 !== r || !Po(t, s, e)) || !(0 !== n || !Po(t, i, e)) || !(0 !== a || !Po(s, t, i)) || !(0 !== o || !Po(s, e, i))
}

function Po(t, e, s) {
  return e.x <= Math.max(t.x, s.x) && e.x >= Math.min(t.x, s.x) && e.y <= Math.max(t.y, s.y) && e.y >= Math.min(t.y, s.y)
}

function Ro(t) {
  return t > 0 ? 1 : t < 0 ? -1 : 0
}

function Eo(t, e) {
  return Bo(t.prev, t, t.next) < 0 ? Bo(t, e, t.next) >= 0 && Bo(t, t.prev, e) >= 0 : Bo(t, e, t.prev) < 0 || Bo(t, t.next, e) < 0
}

function No(t, e) {
  const s = Fo(t.i, t.x, t.y),
    i = Fo(e.i, e.x, e.y),
    r = t.next,
    n = e.prev;
  return t.next = e, e.prev = t, s.next = r, r.prev = s, i.next = s, s.prev = i, n.next = i, i.prev = n, i
}

function Vo(t, e, s, i) {
  const r = Fo(t, e, s);
  return i ? (r.next = i.next, r.prev = i, i.next.prev = r, i.next = r) : (r.prev = r, r.next = r), r
}

function Lo(t) {
  t.next.prev = t.prev, t.prev.next = t.next, t.prevZ && (t.prevZ.nextZ = t.nextZ), t.nextZ && (t.nextZ.prevZ = t.prevZ)
}

function Fo(t, e, s) {
  return {
    i: t,
    x: e,
    y: s,
    prev: null,
    next: null,
    z: 0,
    prevZ: null,
    nextZ: null,
    steiner: !1
  }
}
var Do = class {
    static triangulate(t, e, s = 2) {
      return function(t, e, s = 2) {
        const i = e && e.length,
          r = i ? e[0] * s : t.length;
        let n = yo(t, 0, r, s, !0);
        const a = [];
        if (!n || n.next === n.prev) return a;
        let o, h, l;
        if (i && (n = function(t, e, s, i) {
            const r = [];
            for (let n = 0, a = e.length; n < a; n++) {
              const s = yo(t, e[n] * i, n < a - 1 ? e[n + 1] * i : t.length, i, !1);
              s === s.next && (s.steiner = !0), r.push(To(s))
            }
            r.sort(Mo);
            for (let n = 0; n < r.length; n++) s = So(r[n], s);
            return s
          }(t, e, n, s)), t.length > 80 * s) {
          o = t[0], h = t[1];
          let e = o,
            i = h;
          for (let n = s; n < r; n += s) {
            const s = t[n],
              r = t[n + 1];
            s < o && (o = s), r < h && (h = r), s > e && (e = s), r > i && (i = r)
          }
          l = Math.max(e - o, i - h), l = 0 !== l ? 32767 / l : 0
        }
        return fo(n, a, s, o, h, l, 0), a
      }(t, e, s)
    }
  },
  Uo = class t {
    static area(t) {
      const e = t.length;
      let s = 0;
      for (let i = e - 1, r = 0; r < e; i = r++) s += t[i].x * t[r].y - t[r].x * t[i].y;
      return .5 * s
    }
    static isClockWise(e) {
      return t.area(e) < 0
    }
    static triangulateShape(t, e) {
      const s = [],
        i = [],
        r = [];
      jo(t), Wo(s, t);
      let n = t.length;
      e.forEach(jo);
      for (let o = 0; o < e.length; o++) i.push(n), n += e[o].length, Wo(s, e[o]);
      const a = Do.triangulate(s, i);
      for (let o = 0; o < a.length; o += 3) r.push(a.slice(o, o + 3));
      return r
    }
  };

function jo(t) {
  const e = t.length;
  e > 2 && t[e - 1].equals(t[0]) && t.pop()
}

function Wo(t, e) {
  for (let s = 0; s < e.length; s++) t.push(e[s].x), t.push(e[s].y)
}
var Jo = class t extends cr {
    constructor(t = new mo([new Je(.5, .5), new Je(-.5, .5), new Je(-.5, -.5), new Je(.5, -.5)]), e = {}) {
      super(), this.type = "ExtrudeGeometry", this.parameters = {
        shapes: t,
        options: e
      }, t = Array.isArray(t) ? t : [t];
      const s = this,
        i = [],
        r = [];
      for (let a = 0, o = t.length; a < o; a++) n(t[a]);

      function n(t) {
        const n = [],
          a = void 0 !== e.curveSegments ? e.curveSegments : 12,
          o = void 0 !== e.steps ? e.steps : 1,
          h = void 0 !== e.depth ? e.depth : 1;
        let l = void 0 === e.bevelEnabled || e.bevelEnabled,
          c = void 0 !== e.bevelThickness ? e.bevelThickness : .2,
          u = void 0 !== e.bevelSize ? e.bevelSize : c - .1,
          d = void 0 !== e.bevelOffset ? e.bevelOffset : 0,
          p = void 0 !== e.bevelSegments ? e.bevelSegments : 3;
        const m = e.extrudePath,
          y = void 0 !== e.UVGenerator ? e.UVGenerator : qo;
        let g, f, x, v, b, w = !1;
        m && (g = m.getSpacedPoints(o), w = !0, l = !1, f = m.computeFrenetFrames(o, !!m.isCatmullRomCurve3 && m.closed), x = new He, v = new He, b = new He), l || (p = 0, c = 0, u = 0, d = 0);
        const M = t.extractPoints(a);
        let S = M.shape;
        const _ = M.holes;
        if (!Uo.isClockWise(S)) {
          S = S.reverse();
          for (let t = 0, e = _.length; t < e; t++) {
            const e = _[t];
            Uo.isClockWise(e) && (_[t] = e.reverse())
          }
        }

        function A(t) {
          const e = 1e-10 * 1e-10;
          let s = t[0];
          for (let i = 1; i <= t.length; i++) {
            const r = i % t.length,
              n = t[r],
              a = n.x - s.x,
              o = n.y - s.y,
              h = a * a + o * o,
              l = Math.max(Math.abs(n.x), Math.abs(n.y), Math.abs(s.x), Math.abs(s.y));
            h <= e * l * l ? (t.splice(r, 1), i--) : s = n
          }
        }
        A(S), _.forEach(A);
        const T = _.length,
          z = S;
        for (let e = 0; e < T; e++) S = S.concat(_[e]);

        function C(t, e, s) {
          return e || Ce("ExtrudeGeometry: vec does not exist"), t.clone().addScaledVector(e, s)
        }
        const I = S.length;

        function B(t, e, s) {
          let i, r, n;
          const a = t.x - e.x,
            o = t.y - e.y,
            h = s.x - t.x,
            l = s.y - t.y,
            c = a * a + o * o;
          if (Math.abs(a * l - o * h) > Number.EPSILON) {
            const u = Math.sqrt(c),
              d = Math.sqrt(h * h + l * l),
              p = e.x - o / u,
              m = e.y + a / u,
              y = ((s.x - l / d - p) * l - (s.y + h / d - m) * h) / (a * l - o * h);
            i = p + a * y - t.x, r = m + o * y - t.y;
            const g = i * i + r * r;
            if (g <= 2) return new Je(i, r);
            n = Math.sqrt(g / 2)
          } else {
            let t = !1;
            a > Number.EPSILON ? h > Number.EPSILON && (t = !0) : a < -Number.EPSILON ? h < -Number.EPSILON && (t = !0) : Math.sign(o) === Math.sign(l) && (t = !0), t ? (i = -o, r = a, n = Math.sqrt(c)) : (i = a, r = o, n = Math.sqrt(c / 2))
          }
          return new Je(i / n, r / n)
        }
        const k = [];
        for (let e = 0, s = z.length, i = s - 1, r = e + 1; e < s; e++, i++, r++) i === s && (i = 0), r === s && (r = 0), k[e] = B(z[e], z[i], z[r]);
        const O = [];
        let P, R, E = k.concat();
        for (let e = 0, s = T; e < s; e++) {
          const t = _[e];
          P = [];
          for (let e = 0, s = t.length, i = s - 1, r = e + 1; e < s; e++, i++, r++) i === s && (i = 0), r === s && (r = 0), P[e] = B(t[e], t[i], t[r]);
          O.push(P), E = E.concat(P)
        }
        if (0 === p) R = Uo.triangulateShape(z, _);
        else {
          const t = [],
            e = [];
          for (let s = 0; s < p; s++) {
            const i = s / p,
              r = c * Math.cos(i * Math.PI / 2),
              n = u * Math.sin(i * Math.PI / 2) + d;
            for (let e = 0, s = z.length; e < s; e++) {
              const s = C(z[e], k[e], n);
              F(s.x, s.y, -r), 0 === i && t.push(s)
            }
            for (let t = 0, s = T; t < s; t++) {
              const s = _[t];
              P = O[t];
              const a = [];
              for (let t = 0, e = s.length; t < e; t++) {
                const e = C(s[t], P[t], n);
                F(e.x, e.y, -r), 0 === i && a.push(e)
              }
              0 === i && e.push(a)
            }
          }
          R = Uo.triangulateShape(t, e)
        }
        const N = R.length,
          V = u + d;
        for (let e = 0; e < I; e++) {
          const t = l ? C(S[e], E[e], V) : S[e];
          w ? (v.copy(f.normals[0]).multiplyScalar(t.x), x.copy(f.binormals[0]).multiplyScalar(t.y), b.copy(g[0]).add(v).add(x), F(b.x, b.y, b.z)) : F(t.x, t.y, 0)
        }
        for (let e = 1; e <= o; e++)
          for (let t = 0; t < I; t++) {
            const s = l ? C(S[t], E[t], V) : S[t];
            w ? (v.copy(f.normals[e]).multiplyScalar(s.x), x.copy(f.binormals[e]).multiplyScalar(s.y), b.copy(g[e]).add(v).add(x), F(b.x, b.y, b.z)) : F(s.x, s.y, h / o * e)
          }
        for (let e = p - 1; e >= 0; e--) {
          const t = e / p,
            s = c * Math.cos(t * Math.PI / 2),
            i = u * Math.sin(t * Math.PI / 2) + d;
          for (let e = 0, r = z.length; e < r; e++) {
            const t = C(z[e], k[e], i);
            F(t.x, t.y, h + s)
          }
          for (let e = 0, r = _.length; e < r; e++) {
            const t = _[e];
            P = O[e];
            for (let e = 0, r = t.length; e < r; e++) {
              const r = C(t[e], P[e], i);
              w ? F(r.x, r.y + g[o - 1].y, g[o - 1].x + s) : F(r.x, r.y, h + s)
            }
          }
        }

        function L(t, e) {
          let s = t.length;
          for (; --s >= 0;) {
            const i = s;
            let r = s - 1;
            r < 0 && (r = t.length - 1);
            for (let t = 0, s = o + 2 * p; t < s; t++) {
              const s = I * t,
                n = I * (t + 1);
              U(e + i + s, e + r + s, e + r + n, e + i + n)
            }
          }
        }

        function F(t, e, s) {
          n.push(t), n.push(e), n.push(s)
        }

        function D(t, e, r) {
          j(t), j(e), j(r);
          const n = i.length / 3,
            a = y.generateTopUV(s, i, n - 3, n - 2, n - 1);
          W(a[0]), W(a[1]), W(a[2])
        }

        function U(t, e, r, n) {
          j(t), j(e), j(n), j(e), j(r), j(n);
          const a = i.length / 3,
            o = y.generateSideWallUV(s, i, a - 6, a - 3, a - 2, a - 1);
          W(o[0]), W(o[1]), W(o[3]), W(o[1]), W(o[2]), W(o[3])
        }

        function j(t) {
          i.push(n[3 * t + 0]), i.push(n[3 * t + 1]), i.push(n[3 * t + 2])
        }

        function W(t) {
          r.push(t.x), r.push(t.y)
        }! function() {
          const t = i.length / 3;
          if (l) {
            let t = 0,
              e = I * t;
            for (let s = 0; s < N; s++) {
              const t = R[s];
              D(t[2] + e, t[1] + e, t[0] + e)
            }
            t = o + 2 * p, e = I * t;
            for (let s = 0; s < N; s++) {
              const t = R[s];
              D(t[0] + e, t[1] + e, t[2] + e)
            }
          } else {
            for (let t = 0; t < N; t++) {
              const e = R[t];
              D(e[2], e[1], e[0])
            }
            for (let t = 0; t < N; t++) {
              const e = R[t];
              D(e[0] + I * o, e[1] + I * o, e[2] + I * o)
            }
          }
          s.addGroup(t, i.length / 3 - t, 0)
        }(),
        function() {
          const t = i.length / 3;
          let e = 0;
          L(z, e), e += z.length;
          for (let s = 0, i = _.length; s < i; s++) {
            const t = _[s];
            L(t, e), e += t.length
          }
          s.addGroup(t, i.length / 3 - t, 1)
        }()
      }
      this.setAttribute("position", new Qi(i, 3)), this.setAttribute("uv", new Qi(r, 2)), this.computeVertexNormals()
    }
    copy(t) {
      return super.copy(t), this.parameters = Object.assign({}, t.parameters), this
    }
    toJSON() {
      const t = super.toJSON();
      return function(t, e, s) {
        if (s.shapes = [], Array.isArray(t))
          for (let i = 0, r = t.length; i < r; i++) s.shapes.push(t[i].uuid);
        else s.shapes.push(t.uuid);
        return s.options = Object.assign({}, e), void 0 !== e.extrudePath && (s.options.extrudePath = e.extrudePath.toJSON()), s
      }(this.parameters.shapes, this.parameters.options, t)
    }
    static fromJSON(e, s) {
      const i = [];
      for (let t = 0, n = e.shapes.length; t < n; t++) i.push(s[e.shapes[t]]);
      const r = e.options.extrudePath;
      return void 0 !== r && (e.options.extrudePath = (new co[r.type]).fromJSON(r)), new t(i, e.options)
    }
  },
  qo = {
    generateTopUV: function(t, e, s, i, r) {
      const n = e[3 * i],
        a = e[3 * i + 1],
        o = e[3 * r],
        h = e[3 * r + 1];
      return [new Je(e[3 * s], e[3 * s + 1]), new Je(n, a), new Je(o, h)]
    },
    generateSideWallUV: function(t, e, s, i, r, n) {
      const a = e[3 * s],
        o = e[3 * s + 1],
        h = e[3 * s + 2],
        l = e[3 * i],
        c = e[3 * i + 1],
        u = e[3 * i + 2],
        d = e[3 * r],
        p = e[3 * r + 1],
        m = e[3 * r + 2],
        y = e[3 * n],
        g = e[3 * n + 1],
        f = e[3 * n + 2];
      return Math.abs(o - c) < Math.abs(a - l) ? [new Je(a, 1 - h), new Je(l, 1 - u), new Je(d, 1 - m), new Je(y, 1 - f)] : [new Je(o, 1 - h), new Je(c, 1 - u), new Je(p, 1 - m), new Je(g, 1 - f)]
    }
  },
  Ho = class t extends Va {
    constructor(t = 1, e = 0) {
      const s = (1 + Math.sqrt(5)) / 2;
      super([-1, s, 0, 1, s, 0, -1, -s, 0, 1, -s, 0, 0, -1, s, 0, 1, s, 0, -1, -s, 0, 1, -s, s, 0, -1, s, 0, 1, -s, 0, -1, -s, 0, 1], [0, 11, 5, 0, 5, 1, 0, 1, 7, 0, 7, 10, 0, 10, 11, 1, 5, 9, 5, 11, 4, 11, 10, 2, 10, 7, 6, 7, 1, 8, 3, 9, 4, 3, 4, 2, 3, 2, 6, 3, 6, 8, 3, 8, 9, 4, 9, 5, 2, 4, 11, 6, 2, 10, 8, 6, 7, 9, 8, 1], t, e), this.type = "IcosahedronGeometry", this.parameters = {
        radius: t,
        detail: e
      }
    }
    static fromJSON(e) {
      return new t(e.radius, e.detail)
    }
  },
  Xo = class t extends cr {
    constructor(t = [new Je(0, -.5), new Je(.5, 0), new Je(0, .5)], e = 12, s = 0, i = 2 * Math.PI) {
      super(), this.type = "LatheGeometry", this.parameters = {
        points: t,
        segments: e,
        phiStart: s,
        phiLength: i
      }, e = Math.floor(e), i = Le(i, 0, 2 * Math.PI);
      const r = [],
        n = [],
        a = [],
        o = [],
        h = [],
        l = 1 / e,
        c = new He,
        u = new Je,
        d = new He,
        p = new He,
        m = new He;
      let y = 0,
        g = 0;
      for (let f = 0; f <= t.length - 1; f++) switch (f) {
        case 0:
          y = t[f + 1].x - t[f].x, g = t[f + 1].y - t[f].y, d.x = 1 * g, d.y = -y, d.z = 0 * g, m.copy(d), d.normalize(), o.push(d.x, d.y, d.z);
          break;
        case t.length - 1:
          o.push(m.x, m.y, m.z);
          break;
        default:
          y = t[f + 1].x - t[f].x, g = t[f + 1].y - t[f].y, d.x = 1 * g, d.y = -y, d.z = 0 * g, p.copy(d), d.x += m.x, d.y += m.y, d.z += m.z, d.normalize(), o.push(d.x, d.y, d.z), m.copy(p)
      }
      for (let f = 0; f <= e; f++) {
        const r = s + f * l * i,
          d = Math.sin(r),
          p = Math.cos(r);
        for (let s = 0; s <= t.length - 1; s++) c.x = t[s].x * d, c.y = t[s].y, c.z = t[s].x * p, n.push(c.x, c.y, c.z), u.x = f / e, u.y = s / (t.length - 1), a.push(u.x, u.y), h.push(o[3 * s + 0] * d, o[3 * s + 1], o[3 * s + 0] * p)
      }
      for (let f = 0; f < e; f++)
        for (let e = 0; e < t.length - 1; e++) {
          const s = e + f * t.length,
            i = s + t.length,
            n = s + t.length + 1,
            a = s + 1;
          r.push(s, i, a), r.push(n, a, i)
        }
      this.setIndex(r), this.setAttribute("position", new Qi(n, 3)), this.setAttribute("uv", new Qi(a, 2)), this.setAttribute("normal", new Qi(h, 3))
    }
    copy(t) {
      return super.copy(t), this.parameters = Object.assign({}, t.parameters), this
    }
    static fromJSON(e) {
      return new t(e.points, e.segments, e.phiStart, e.phiLength)
    }
  },
  Yo = class t extends Va {
    constructor(t = 1, e = 0) {
      super([1, 0, 0, -1, 0, 0, 0, 1, 0, 0, -1, 0, 0, 0, 1, 0, 0, -1], [0, 2, 4, 0, 4, 3, 0, 3, 5, 0, 5, 2, 1, 2, 5, 1, 5, 3, 1, 3, 4, 1, 4, 2], t, e), this.type = "OctahedronGeometry", this.parameters = {
        radius: t,
        detail: e
      }
    }
    static fromJSON(e) {
      return new t(e.radius, e.detail)
    }
  },
  Go = class t extends cr {
    constructor(t = 1, e = 1, s = 1, i = 1) {
      super(), this.type = "PlaneGeometry", this.parameters = {
        width: t,
        height: e,
        widthSegments: s,
        heightSegments: i
      };
      const r = t / 2,
        n = e / 2,
        a = Math.floor(s),
        o = Math.floor(i),
        h = a + 1,
        l = o + 1,
        c = t / a,
        u = e / o,
        d = [],
        p = [],
        m = [],
        y = [];
      for (let g = 0; g < l; g++) {
        const t = g * u - n;
        for (let e = 0; e < h; e++) p.push(e * c - r, -t, 0), m.push(0, 0, 1), y.push(e / a), y.push(1 - g / o)
      }
      for (let g = 0; g < o; g++)
        for (let t = 0; t < a; t++) {
          const e = t + h * (g + 1),
            s = t + 1 + h * (g + 1),
            i = t + 1 + h * g;
          d.push(t + h * g, e, i), d.push(e, s, i)
        }
      this.setIndex(d), this.setAttribute("position", new Qi(p, 3)), this.setAttribute("normal", new Qi(m, 3)), this.setAttribute("uv", new Qi(y, 2))
    }
    copy(t) {
      return super.copy(t), this.parameters = Object.assign({}, t.parameters), this
    }
    static fromJSON(e) {
      return new t(e.width, e.height, e.widthSegments, e.heightSegments)
    }
  },
  Zo = class t extends cr {
    constructor(t = .5, e = 1, s = 32, i = 1, r = 0, n = 2 * Math.PI) {
      super(), this.type = "RingGeometry", this.parameters = {
        innerRadius: t,
        outerRadius: e,
        thetaSegments: s,
        phiSegments: i,
        thetaStart: r,
        thetaLength: n
      }, s = Math.max(3, s);
      const a = [],
        o = [],
        h = [],
        l = [];
      let c = t;
      const u = (e - t) / (i = Math.max(1, i)),
        d = new He,
        p = new Je;
      for (let m = 0; m <= i; m++) {
        for (let t = 0; t <= s; t++) {
          const i = r + t / s * n;
          d.x = c * Math.cos(i), d.y = c * Math.sin(i), o.push(d.x, d.y, d.z), h.push(0, 0, 1), p.x = (d.x / e + 1) / 2, p.y = (d.y / e + 1) / 2, l.push(p.x, p.y)
        }
        c += u
      }
      for (let m = 0; m < i; m++) {
        const t = m * (s + 1);
        for (let e = 0; e < s; e++) {
          const i = e + t,
            r = i + s + 1,
            n = i + s + 2,
            o = i + 1;
          a.push(i, r, o), a.push(r, n, o)
        }
      }
      this.setIndex(a), this.setAttribute("position", new Qi(o, 3)), this.setAttribute("normal", new Qi(h, 3)), this.setAttribute("uv", new Qi(l, 2))
    }
    copy(t) {
      return super.copy(t), this.parameters = Object.assign({}, t.parameters), this
    }
    static fromJSON(e) {
      return new t(e.innerRadius, e.outerRadius, e.thetaSegments, e.phiSegments, e.thetaStart, e.thetaLength)
    }
  },
  $o = class t extends cr {
    constructor(t = new mo([new Je(0, .5), new Je(-.5, -.5), new Je(.5, -.5)]), e = 12) {
      super(), this.type = "ShapeGeometry", this.parameters = {
        shapes: t,
        curveSegments: e
      };
      const s = [],
        i = [],
        r = [],
        n = [];
      let a = 0,
        o = 0;
      if (!1 === Array.isArray(t)) h(t);
      else
        for (let l = 0; l < t.length; l++) h(t[l]), this.addGroup(a, o, l), a += o, o = 0;

      function h(t) {
        const a = i.length / 3,
          h = t.extractPoints(e);
        let l = h.shape;
        const c = h.holes;
        !1 === Uo.isClockWise(l) && (l = l.reverse());
        for (let e = 0, s = c.length; e < s; e++) {
          const t = c[e];
          !0 === Uo.isClockWise(t) && (c[e] = t.reverse())
        }
        const u = Uo.triangulateShape(l, c);
        for (let e = 0, s = c.length; e < s; e++) l = l.concat(c[e]);
        for (let e = 0, s = l.length; e < s; e++) {
          const t = l[e];
          i.push(t.x, t.y, 0), r.push(0, 0, 1), n.push(t.x, t.y)
        }
        for (let e = 0, i = u.length; e < i; e++) {
          const t = u[e];
          s.push(t[0] + a, t[1] + a, t[2] + a), o += 3
        }
      }
      this.setIndex(s), this.setAttribute("position", new Qi(i, 3)), this.setAttribute("normal", new Qi(r, 3)), this.setAttribute("uv", new Qi(n, 2))
    }
    copy(t) {
      return super.copy(t), this.parameters = Object.assign({}, t.parameters), this
    }
    toJSON() {
      const t = super.toJSON();
      return function(t, e) {
        if (e.shapes = [], Array.isArray(t))
          for (let s = 0, i = t.length; s < i; s++) e.shapes.push(t[s].uuid);
        else e.shapes.push(t.uuid);
        return e
      }(this.parameters.shapes, t)
    }
    static fromJSON(e, s) {
      const i = [];
      for (let t = 0, r = e.shapes.length; t < r; t++) i.push(s[e.shapes[t]]);
      return new t(i, e.curveSegments)
    }
  },
  Qo = class t extends cr {
    constructor(t = 1, e = 32, s = 16, i = 0, r = 2 * Math.PI, n = 0, a = Math.PI) {
      super(), this.type = "SphereGeometry", this.parameters = {
        radius: t,
        widthSegments: e,
        heightSegments: s,
        phiStart: i,
        phiLength: r,
        thetaStart: n,
        thetaLength: a
      }, e = Math.max(3, Math.floor(e)), s = Math.max(2, Math.floor(s));
      const o = Math.min(n + a, Math.PI);
      let h = 0;
      const l = [],
        c = new He,
        u = new He,
        d = [],
        p = [],
        m = [],
        y = [];
      for (let g = 0; g <= s; g++) {
        const d = [],
          f = g / s,
          x = t * Math.cos(n + f * a),
          v = Math.sqrt(t * t - x * x);
        let b = 0;
        0 === g && 0 === n ? b = .5 / e : g === s && o === Math.PI && (b = -.5 / e);
        for (let t = 0; t <= e; t++) {
          const s = t / e,
            n = i + s * r;
          c.x = -v * Math.cos(n), c.y = x, c.z = v * Math.sin(n), p.push(c.x, c.y, c.z), u.copy(c).normalize(), m.push(u.x, u.y, u.z), y.push(s + b, 1 - f), d.push(h++)
        }
        l.push(d)
      }
      for (let g = 0; g < s; g++)
        for (let t = 0; t < e; t++) {
          const e = l[g][t],
            i = l[g + 1][t],
            r = l[g + 1][t + 1];
          (0 !== g || n > 0) && d.push(l[g][t + 1], e, r), (g !== s - 1 || o < Math.PI) && d.push(e, i, r)
        }
      this.setIndex(d), this.setAttribute("position", new Qi(p, 3)), this.setAttribute("normal", new Qi(m, 3)), this.setAttribute("uv", new Qi(y, 2))
    }
    copy(t) {
      return super.copy(t), this.parameters = Object.assign({}, t.parameters), this
    }
    static fromJSON(e) {
      return new t(e.radius, e.widthSegments, e.heightSegments, e.phiStart, e.phiLength, e.thetaStart, e.thetaLength)
    }
  },
  Ko = class t extends Va {
    constructor(t = 1, e = 0) {
      super([1, 1, 1, -1, -1, 1, -1, 1, -1, 1, -1, -1], [2, 1, 0, 0, 3, 2, 1, 3, 0, 2, 3, 1], t, e), this.type = "TetrahedronGeometry", this.parameters = {
        radius: t,
        detail: e
      }
    }
    static fromJSON(e) {
      return new t(e.radius, e.detail)
    }
  },
  th = class t extends cr {
    constructor(t = 1, e = .4, s = 12, i = 48, r = 2 * Math.PI, n = 0, a = 2 * Math.PI) {
      super(), this.type = "TorusGeometry", this.parameters = {
        radius: t,
        tube: e,
        radialSegments: s,
        tubularSegments: i,
        arc: r,
        thetaStart: n,
        thetaLength: a
      }, s = Math.floor(s), i = Math.floor(i);
      const o = [],
        h = [],
        l = [],
        c = [],
        u = new He,
        d = new He,
        p = new He;
      for (let m = 0; m <= s; m++) {
        const o = n + m / s * a;
        for (let n = 0; n <= i; n++) {
          const a = n / i * r;
          d.x = (t + e * Math.cos(o)) * Math.cos(a), d.y = (t + e * Math.cos(o)) * Math.sin(a), d.z = e * Math.sin(o), h.push(d.x, d.y, d.z), u.x = t * Math.cos(a), u.y = t * Math.sin(a), p.subVectors(d, u).normalize(), l.push(p.x, p.y, p.z), c.push(n / i), c.push(m / s)
        }
      }
      for (let m = 1; m <= s; m++)
        for (let t = 1; t <= i; t++) {
          const e = (i + 1) * (m - 1) + t - 1,
            s = (i + 1) * (m - 1) + t,
            r = (i + 1) * m + t;
          o.push((i + 1) * m + t - 1, e, r), o.push(e, s, r)
        }
      this.setIndex(o), this.setAttribute("position", new Qi(h, 3)), this.setAttribute("normal", new Qi(l, 3)), this.setAttribute("uv", new Qi(c, 2))
    }
    copy(t) {
      return super.copy(t), this.parameters = Object.assign({}, t.parameters), this
    }
    static fromJSON(e) {
      return new t(e.radius, e.tube, e.radialSegments, e.tubularSegments, e.arc, e.thetaStart, e.thetaLength)
    }
  },
  eh = class t extends cr {
    constructor(t = 1, e = .4, s = 64, i = 8, r = 2, n = 3) {
      super(), this.type = "TorusKnotGeometry", this.parameters = {
        radius: t,
        tube: e,
        tubularSegments: s,
        radialSegments: i,
        p: r,
        q: n
      }, s = Math.floor(s), i = Math.floor(i);
      const a = [],
        o = [],
        h = [],
        l = [],
        c = new He,
        u = new He,
        d = new He,
        p = new He,
        m = new He,
        y = new He,
        g = new He;
      for (let x = 0; x <= s; ++x) {
        const a = x / s * r * Math.PI * 2;
        f(a, r, n, t, d), f(a + .01, r, n, t, p), y.subVectors(p, d), g.addVectors(p, d), m.crossVectors(y, g), g.crossVectors(m, y), m.normalize(), g.normalize();
        for (let t = 0; t <= i; ++t) {
          const r = t / i * Math.PI * 2,
            n = -e * Math.cos(r),
            a = e * Math.sin(r);
          c.x = d.x + (n * g.x + a * m.x), c.y = d.y + (n * g.y + a * m.y), c.z = d.z + (n * g.z + a * m.z), o.push(c.x, c.y, c.z), u.subVectors(c, d).normalize(), h.push(u.x, u.y, u.z), l.push(x / s), l.push(t / i)
        }
      }
      for (let x = 1; x <= s; x++)
        for (let t = 1; t <= i; t++) {
          const e = (i + 1) * x + (t - 1),
            s = (i + 1) * x + t,
            r = (i + 1) * (x - 1) + t;
          a.push((i + 1) * (x - 1) + (t - 1), e, r), a.push(e, s, r)
        }

      function f(t, e, s, i, r) {
        const n = Math.cos(t),
          a = Math.sin(t),
          o = s / e * t,
          h = Math.cos(o);
        r.x = i * (2 + h) * .5 * n, r.y = i * (2 + h) * a * .5, r.z = i * Math.sin(o) * .5
      }
      this.setIndex(a), this.setAttribute("position", new Qi(o, 3)), this.setAttribute("normal", new Qi(h, 3)), this.setAttribute("uv", new Qi(l, 2))
    }
    copy(t) {
      return super.copy(t), this.parameters = Object.assign({}, t.parameters), this
    }
    static fromJSON(e) {
      return new t(e.radius, e.tube, e.tubularSegments, e.radialSegments, e.p, e.q)
    }
  },
  sh = class t extends cr {
    constructor(t = new ho(new He(-1, -1, 0), new He(-1, 1, 0), new He(1, 1, 0)), e = 64, s = 1, i = 8, r = !1) {
      super(), this.type = "TubeGeometry", this.parameters = {
        path: t,
        tubularSegments: e,
        radius: s,
        radialSegments: i,
        closed: r
      };
      const n = t.computeFrenetFrames(e, r);
      this.tangents = n.tangents, this.normals = n.normals, this.binormals = n.binormals;
      const a = new He,
        o = new He,
        h = new Je;
      let l = new He;
      const c = [],
        u = [],
        d = [],
        p = [];

      function m(r) {
        l = t.getPointAt(r / e, l);
        const h = n.normals[r],
          d = n.binormals[r];
        for (let t = 0; t <= i; t++) {
          const e = t / i * Math.PI * 2,
            r = Math.sin(e),
            n = -Math.cos(e);
          o.x = n * h.x + r * d.x, o.y = n * h.y + r * d.y, o.z = n * h.z + r * d.z, o.normalize(), u.push(o.x, o.y, o.z), a.x = l.x + s * o.x, a.y = l.y + s * o.y, a.z = l.z + s * o.z, c.push(a.x, a.y, a.z)
        }
      }! function() {
        for (let t = 0; t < e; t++) m(t);
        m(!1 === r ? e : 0),
          function() {
            for (let t = 0; t <= e; t++)
              for (let s = 0; s <= i; s++) h.x = t / e, h.y = s / i, d.push(h.x, h.y)
          }(),
          function() {
            for (let t = 1; t <= e; t++)
              for (let e = 1; e <= i; e++) {
                const s = (i + 1) * t + (e - 1),
                  r = (i + 1) * t + e,
                  n = (i + 1) * (t - 1) + e;
                p.push((i + 1) * (t - 1) + (e - 1), s, n), p.push(s, r, n)
              }
          }()
      }(), this.setIndex(p), this.setAttribute("position", new Qi(c, 3)), this.setAttribute("normal", new Qi(u, 3)), this.setAttribute("uv", new Qi(d, 2))
    }
    copy(t) {
      return super.copy(t), this.parameters = Object.assign({}, t.parameters), this
    }
    toJSON() {
      const t = super.toJSON();
      return t.path = this.parameters.path.toJSON(), t
    }
    static fromJSON(e) {
      return new t((new co[e.path.type]).fromJSON(e.path), e.tubularSegments, e.radius, e.radialSegments, e.closed)
    }
  },
  ih = class extends cr {
    constructor(t = null) {
      if (super(), this.type = "WireframeGeometry", this.parameters = {
          geometry: t
        }, null !== t) {
        const e = [],
          s = new Set,
          i = new He,
          r = new He;
        if (null !== t.index) {
          const n = t.attributes.position,
            a = t.index;
          let o = t.groups;
          0 === o.length && (o = [{
            start: 0,
            count: a.count,
            materialIndex: 0
          }]);
          for (let t = 0, h = o.length; t < h; ++t) {
            const h = o[t],
              l = h.start;
            for (let t = l, o = l + h.count; t < o; t += 3)
              for (let h = 0; h < 3; h++) {
                const o = a.getX(t + h),
                  l = a.getX(t + (h + 1) % 3);
                i.fromBufferAttribute(n, o), r.fromBufferAttribute(n, l), !0 === rh(i, r, s) && (e.push(i.x, i.y, i.z), e.push(r.x, r.y, r.z))
              }
          }
        } else {
          const n = t.attributes.position;
          for (let t = 0, a = n.count / 3; t < a; t++)
            for (let o = 0; o < 3; o++) {
              const a = 3 * t + (o + 1) % 3;
              i.fromBufferAttribute(n, 3 * t + o), r.fromBufferAttribute(n, a), !0 === rh(i, r, s) && (e.push(i.x, i.y, i.z), e.push(r.x, r.y, r.z))
            }
        }
        this.setAttribute("position", new Qi(e, 3))
      }
    }
    copy(t) {
      return super.copy(t), this.parameters = Object.assign({}, t.parameters), this
    }
  };

function rh(t, e, s) {
  const i = `${t.x},${t.y},${t.z}-${e.x},${e.y},${e.z}`,
    r = `${e.x},${e.y},${e.z}-${t.x},${t.y},${t.z}`;
  return !0 !== s.has(i) && !0 !== s.has(r) && (s.add(i), s.add(r), !0)
}
var nh = Object.freeze({
    __proto__: null,
    BoxGeometry: Oa,
    CapsuleGeometry: Pa,
    CircleGeometry: Ra,
    ConeGeometry: Na,
    CylinderGeometry: Ea,
    DodecahedronGeometry: La,
    EdgesGeometry: Wa,
    ExtrudeGeometry: Jo,
    IcosahedronGeometry: Ho,
    LatheGeometry: Xo,
    OctahedronGeometry: Yo,
    PlaneGeometry: Go,
    PolyhedronGeometry: Va,
    RingGeometry: Zo,
    ShapeGeometry: $o,
    SphereGeometry: Qo,
    TetrahedronGeometry: Ko,
    TorusGeometry: th,
    TorusKnotGeometry: eh,
    TubeGeometry: sh,
    WireframeGeometry: ih
  }),
  ah = class extends vr {
    constructor(t) {
      super(), this.isShadowMaterial = !0, this.type = "ShadowMaterial", this.color = new ti(0), this.transparent = !0, this.fog = !0, this.setValues(t)
    }
    copy(t) {
      return super.copy(t), this.color.copy(t.color), this.fog = t.fog, this
    }
  };

function oh(t) {
  const e = {};
  for (const s in t) {
    e[s] = {};
    for (const i in t[s]) {
      const r = t[s][i];
      if (lh(r)) r.isRenderTargetTexture ? (ze("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."), e[s][i] = null) : e[s][i] = r.clone();
      else if (Array.isArray(r))
        if (lh(r[0])) {
          const t = [];
          for (let e = 0, s = r.length; e < s; e++) t[e] = r[e].clone();
          e[s][i] = t
        } else e[s][i] = r.slice();
      else e[s][i] = r
    }
  }
  return e
}

function hh(t) {
  const e = {};
  for (let s = 0; s < t.length; s++) {
    const i = oh(t[s]);
    for (const t in i) e[t] = i[t]
  }
  return e
}

function lh(t) {
  return t && (t.isColor || t.isMatrix3 || t.isMatrix4 || t.isVector2 || t.isVector3 || t.isVector4 || t.isTexture || t.isQuaternion)
}

function ch(t) {
  const e = t.getRenderTarget();
  return null === e ? t.outputColorSpace : !0 === e.isXRRenderTarget ? e.texture.colorSpace : es.workingColorSpace
}
var uh = {
    clone: oh,
    merge: hh
  },
  dh = class extends vr {
    constructor(t) {
      super(), this.isShaderMaterial = !0, this.type = "ShaderMaterial", this.defines = {}, this.uniforms = {}, this.uniformsGroups = [], this.vertexShader = "void main() {\n\tgl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );\n}", this.fragmentShader = "void main() {\n\tgl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );\n}", this.linewidth = 1, this.wireframe = !1, this.wireframeLinewidth = 1, this.fog = !1, this.lights = !1, this.clipping = !1, this.forceSinglePass = !0, this.extensions = {
        clipCullDistance: !1,
        multiDraw: !1
      }, this.defaultAttributeValues = {
        color: [1, 1, 1],
        uv: [0, 0],
        uv1: [0, 0]
      }, this.index0AttributeName = void 0, this.uniformsNeedUpdate = !1, this.glslVersion = null, void 0 !== t && this.setValues(t)
    }
    copy(t) {
      return super.copy(t), this.fragmentShader = t.fragmentShader, this.vertexShader = t.vertexShader, this.uniforms = oh(t.uniforms), this.uniformsGroups = function(t) {
        const e = [];
        for (let s = 0; s < t.length; s++) e.push(t[s].clone());
        return e
      }(t.uniformsGroups), this.defines = Object.assign({}, t.defines), this.wireframe = t.wireframe, this.wireframeLinewidth = t.wireframeLinewidth, this.fog = t.fog, this.lights = t.lights, this.clipping = t.clipping, this.extensions = Object.assign({}, t.extensions), this.glslVersion = t.glslVersion, this.defaultAttributeValues = Object.assign({}, t.defaultAttributeValues), this.index0AttributeName = t.index0AttributeName, this.uniformsNeedUpdate = t.uniformsNeedUpdate, this
    }
    toJSON(t) {
      const e = super.toJSON(t);
      e.glslVersion = this.glslVersion, e.uniforms = {};
      for (const i in this.uniforms) {
        const s = this.uniforms[i].value;
        e.uniforms[i] = s && s.isTexture ? {
          type: "t",
          value: s.toJSON(t).uuid
        } : s && s.isColor ? {
          type: "c",
          value: s.getHex()
        } : s && s.isVector2 ? {
          type: "v2",
          value: s.toArray()
        } : s && s.isVector3 ? {
          type: "v3",
          value: s.toArray()
        } : s && s.isVector4 ? {
          type: "v4",
          value: s.toArray()
        } : s && s.isMatrix3 ? {
          type: "m3",
          value: s.toArray()
        } : s && s.isMatrix4 ? {
          type: "m4",
          value: s.toArray()
        } : {
          value: s
        }
      }
      Object.keys(this.defines).length > 0 && (e.defines = this.defines), e.vertexShader = this.vertexShader, e.fragmentShader = this.fragmentShader, e.lights = this.lights, e.clipping = this.clipping;
      const s = {};
      for (const i in this.extensions) !0 === this.extensions[i] && (s[i] = !0);
      return Object.keys(s).length > 0 && (e.extensions = s), e
    }
    fromJSON(t, e) {
      if (super.fromJSON(t, e), void 0 !== t.uniforms)
        for (const s in t.uniforms) {
          const i = t.uniforms[s];
          switch (this.uniforms[s] = {}, i.type) {
            case "t":
              this.uniforms[s].value = e[i.value] || null;
              break;
            case "c":
              this.uniforms[s].value = (new ti).setHex(i.value);
              break;
            case "v2":
              this.uniforms[s].value = (new Je).fromArray(i.value);
              break;
            case "v3":
              this.uniforms[s].value = (new He).fromArray(i.value);
              break;
            case "v4":
              this.uniforms[s].value = (new ds).fromArray(i.value);
              break;
            case "m3":
              this.uniforms[s].value = (new Ge).fromArray(i.value);
              break;
            case "m4":
              this.uniforms[s].value = (new vs).fromArray(i.value);
              break;
            default:
              this.uniforms[s].value = i.value
          }
        }
      if (void 0 !== t.defines && (this.defines = t.defines), void 0 !== t.vertexShader && (this.vertexShader = t.vertexShader), void 0 !== t.fragmentShader && (this.fragmentShader = t.fragmentShader), void 0 !== t.glslVersion && (this.glslVersion = t.glslVersion), void 0 !== t.extensions)
        for (const s in t.extensions) this.extensions[s] = t.extensions[s];
      return void 0 !== t.lights && (this.lights = t.lights), void 0 !== t.clipping && (this.clipping = t.clipping), this
    }
  },
  ph = class extends dh {
    constructor(t) {
      super(t), this.isRawShaderMaterial = !0, this.type = "RawShaderMaterial"
    }
  },
  mh = class extends vr {
    constructor(t) {
      super(), this.isMeshStandardMaterial = !0, this.type = "MeshStandardMaterial", this.defines = {
        STANDARD: ""
      }, this.color = new ti(16777215), this.roughness = 1, this.metalness = 0, this.map = null, this.lightMap = null, this.lightMapIntensity = 1, this.aoMap = null, this.aoMapIntensity = 1, this.emissive = new ti(0), this.emissiveIntensity = 1, this.emissiveMap = null, this.bumpMap = null, this.bumpScale = 1, this.normalMap = null, this.normalMapType = 0, this.normalScale = new Je(1, 1), this.displacementMap = null, this.displacementScale = 1, this.displacementBias = 0, this.roughnessMap = null, this.metalnessMap = null, this.alphaMap = null, this.envMap = null, this.envMapRotation = new Is, this.envMapIntensity = 1, this.wireframe = !1, this.wireframeLinewidth = 1, this.wireframeLinecap = "round", this.wireframeLinejoin = "round", this.flatShading = !1, this.fog = !0, this.setValues(t)
    }
    copy(t) {
      return super.copy(t), this.defines = {
        STANDARD: ""
      }, this.color.copy(t.color), this.roughness = t.roughness, this.metalness = t.metalness, this.map = t.map, this.lightMap = t.lightMap, this.lightMapIntensity = t.lightMapIntensity, this.aoMap = t.aoMap, this.aoMapIntensity = t.aoMapIntensity, this.emissive.copy(t.emissive), this.emissiveMap = t.emissiveMap, this.emissiveIntensity = t.emissiveIntensity, this.bumpMap = t.bumpMap, this.bumpScale = t.bumpScale, this.normalMap = t.normalMap, this.normalMapType = t.normalMapType, this.normalScale.copy(t.normalScale), this.displacementMap = t.displacementMap, this.displacementScale = t.displacementScale, this.displacementBias = t.displacementBias, this.roughnessMap = t.roughnessMap, this.metalnessMap = t.metalnessMap, this.alphaMap = t.alphaMap, this.envMap = t.envMap, this.envMapRotation.copy(t.envMapRotation), this.envMapIntensity = t.envMapIntensity, this.wireframe = t.wireframe, this.wireframeLinewidth = t.wireframeLinewidth, this.wireframeLinecap = t.wireframeLinecap, this.wireframeLinejoin = t.wireframeLinejoin, this.flatShading = t.flatShading, this.fog = t.fog, this
    }
  },
  yh = class extends mh {
    constructor(t) {
      super(), this.isMeshPhysicalMaterial = !0, this.defines = {
        STANDARD: "",
        PHYSICAL: ""
      }, this.type = "MeshPhysicalMaterial", this.anisotropyRotation = 0, this.anisotropyMap = null, this.clearcoatMap = null, this.clearcoatRoughness = 0, this.clearcoatRoughnessMap = null, this.clearcoatNormalScale = new Je(1, 1), this.clearcoatNormalMap = null, this.ior = 1.5, Object.defineProperty(this, "reflectivity", {
        get: function() {
          return Le(2.5 * (this.ior - 1) / (this.ior + 1), 0, 1)
        },
        set: function(t) {
          this.ior = (1 + .4 * t) / (1 - .4 * t)
        }
      }), this.iridescenceMap = null, this.iridescenceIOR = 1.3, this.iridescenceThicknessRange = [100, 400], this.iridescenceThicknessMap = null, this.sheenColor = new ti(0), this.sheenColorMap = null, this.sheenRoughness = 1, this.sheenRoughnessMap = null, this.transmissionMap = null, this.thickness = 0, this.thicknessMap = null, this.attenuationDistance = 1 / 0, this.attenuationColor = new ti(1, 1, 1), this.specularIntensity = 1, this.specularIntensityMap = null, this.specularColor = new ti(1, 1, 1), this.specularColorMap = null, this._anisotropy = 0, this._clearcoat = 0, this._dispersion = 0, this._iridescence = 0, this._retroreflectivity = 0, this._sheen = 0, this._transmission = 0, this.setValues(t)
    }
    get anisotropy() {
      return this._anisotropy
    }
    set anisotropy(t) {
      this._anisotropy > 0 != t > 0 && this.version++, this._anisotropy = t
    }
    get clearcoat() {
      return this._clearcoat
    }
    set clearcoat(t) {
      this._clearcoat > 0 != t > 0 && this.version++, this._clearcoat = t
    }
    get iridescence() {
      return this._iridescence
    }
    set iridescence(t) {
      this._iridescence > 0 != t > 0 && this.version++, this._iridescence = t
    }
    get dispersion() {
      return this._dispersion
    }
    set dispersion(t) {
      this._dispersion > 0 != t > 0 && this.version++, this._dispersion = t
    }
    get retroreflectivity() {
      return this._retroreflectivity
    }
    set retroreflectivity(t) {
      this._retroreflectivity > 0 != t > 0 && this.version++, this._retroreflectivity = t
    }
    get sheen() {
      return this._sheen
    }
    set sheen(t) {
      this._sheen > 0 != t > 0 && this.version++, this._sheen = t
    }
    get transmission() {
      return this._transmission
    }
    set transmission(t) {
      this._transmission > 0 != t > 0 && this.version++, this._transmission = t
    }
    copy(t) {
      return super.copy(t), this.defines = {
        STANDARD: "",
        PHYSICAL: ""
      }, this.anisotropy = t.anisotropy, this.anisotropyRotation = t.anisotropyRotation, this.anisotropyMap = t.anisotropyMap, this.clearcoat = t.clearcoat, this.clearcoatMap = t.clearcoatMap, this.clearcoatRoughness = t.clearcoatRoughness, this.clearcoatRoughnessMap = t.clearcoatRoughnessMap, this.clearcoatNormalMap = t.clearcoatNormalMap, this.clearcoatNormalScale.copy(t.clearcoatNormalScale), this.dispersion = t.dispersion, this.ior = t.ior, this.iridescence = t.iridescence, this.iridescenceMap = t.iridescenceMap, this.iridescenceIOR = t.iridescenceIOR, this.iridescenceThicknessRange = [...t.iridescenceThicknessRange], this.iridescenceThicknessMap = t.iridescenceThicknessMap, this.retroreflectivity = t.retroreflectivity, this.sheen = t.sheen, this.sheenColor.copy(t.sheenColor), this.sheenColorMap = t.sheenColorMap, this.sheenRoughness = t.sheenRoughness, this.sheenRoughnessMap = t.sheenRoughnessMap, this.transmission = t.transmission, this.transmissionMap = t.transmissionMap, this.thickness = t.thickness, this.thicknessMap = t.thicknessMap, this.attenuationDistance = t.attenuationDistance, this.attenuationColor.copy(t.attenuationColor), this.specularIntensity = t.specularIntensity, this.specularIntensityMap = t.specularIntensityMap, this.specularColor.copy(t.specularColor), this.specularColorMap = t.specularColorMap, this
    }
  },
  gh = class extends vr {
    constructor(t) {
      super(), this.isMeshPhongMaterial = !0, this.type = "MeshPhongMaterial", this.color = new ti(16777215), this.specular = new ti(1118481), this.shininess = 30, this.map = null, this.lightMap = null, this.lightMapIntensity = 1, this.aoMap = null, this.aoMapIntensity = 1, this.emissive = new ti(0), this.emissiveIntensity = 1, this.emissiveMap = null, this.bumpMap = null, this.bumpScale = 1, this.normalMap = null, this.normalMapType = 0, this.normalScale = new Je(1, 1), this.displacementMap = null, this.displacementScale = 1, this.displacementBias = 0, this.specularMap = null, this.alphaMap = null, this.envMap = null, this.envMapRotation = new Is, this.combine = 0, this.reflectivity = 1, this.envMapIntensity = 1, this.refractionRatio = .98, this.wireframe = !1, this.wireframeLinewidth = 1, this.wireframeLinecap = "round", this.wireframeLinejoin = "round", this.flatShading = !1, this.fog = !0, this.setValues(t)
    }
    copy(t) {
      return super.copy(t), this.color.copy(t.color), this.specular.copy(t.specular), this.shininess = t.shininess, this.map = t.map, this.lightMap = t.lightMap, this.lightMapIntensity = t.lightMapIntensity, this.aoMap = t.aoMap, this.aoMapIntensity = t.aoMapIntensity, this.emissive.copy(t.emissive), this.emissiveMap = t.emissiveMap, this.emissiveIntensity = t.emissiveIntensity, this.bumpMap = t.bumpMap, this.bumpScale = t.bumpScale, this.normalMap = t.normalMap, this.normalMapType = t.normalMapType, this.normalScale.copy(t.normalScale), this.displacementMap = t.displacementMap, this.displacementScale = t.displacementScale, this.displacementBias = t.displacementBias, this.specularMap = t.specularMap, this.alphaMap = t.alphaMap, this.envMap = t.envMap, this.envMapRotation.copy(t.envMapRotation), this.combine = t.combine, this.reflectivity = t.reflectivity, this.envMapIntensity = t.envMapIntensity, this.refractionRatio = t.refractionRatio, this.wireframe = t.wireframe, this.wireframeLinewidth = t.wireframeLinewidth, this.wireframeLinecap = t.wireframeLinecap, this.wireframeLinejoin = t.wireframeLinejoin, this.flatShading = t.flatShading, this.fog = t.fog, this
    }
  },
  fh = class extends vr {
    constructor(t) {
      super(), this.isMeshToonMaterial = !0, this.defines = {
        TOON: ""
      }, this.type = "MeshToonMaterial", this.color = new ti(16777215), this.map = null, this.gradientMap = null, this.lightMap = null, this.lightMapIntensity = 1, this.aoMap = null, this.aoMapIntensity = 1, this.emissive = new ti(0), this.emissiveIntensity = 1, this.emissiveMap = null, this.bumpMap = null, this.bumpScale = 1, this.normalMap = null, this.normalMapType = 0, this.normalScale = new Je(1, 1), this.displacementMap = null, this.displacementScale = 1, this.displacementBias = 0, this.alphaMap = null, this.wireframe = !1, this.wireframeLinewidth = 1, this.wireframeLinecap = "round", this.wireframeLinejoin = "round", this.fog = !0, this.setValues(t)
    }
    copy(t) {
      return super.copy(t), this.color.copy(t.color), this.map = t.map, this.gradientMap = t.gradientMap, this.lightMap = t.lightMap, this.lightMapIntensity = t.lightMapIntensity, this.aoMap = t.aoMap, this.aoMapIntensity = t.aoMapIntensity, this.emissive.copy(t.emissive), this.emissiveMap = t.emissiveMap, this.emissiveIntensity = t.emissiveIntensity, this.bumpMap = t.bumpMap, this.bumpScale = t.bumpScale, this.normalMap = t.normalMap, this.normalMapType = t.normalMapType, this.normalScale.copy(t.normalScale), this.displacementMap = t.displacementMap, this.displacementScale = t.displacementScale, this.displacementBias = t.displacementBias, this.alphaMap = t.alphaMap, this.wireframe = t.wireframe, this.wireframeLinewidth = t.wireframeLinewidth, this.wireframeLinecap = t.wireframeLinecap, this.wireframeLinejoin = t.wireframeLinejoin, this.fog = t.fog, this
    }
  },
  xh = class extends vr {
    constructor(t) {
      super(), this.isMeshNormalMaterial = !0, this.type = "MeshNormalMaterial", this.bumpMap = null, this.bumpScale = 1, this.normalMap = null, this.normalMapType = 0, this.normalScale = new Je(1, 1), this.displacementMap = null, this.displacementScale = 1, this.displacementBias = 0, this.wireframe = !1, this.wireframeLinewidth = 1, this.flatShading = !1, this.setValues(t)
    }
    copy(t) {
      return super.copy(t), this.bumpMap = t.bumpMap, this.bumpScale = t.bumpScale, this.normalMap = t.normalMap, this.normalMapType = t.normalMapType, this.normalScale.copy(t.normalScale), this.displacementMap = t.displacementMap, this.displacementScale = t.displacementScale, this.displacementBias = t.displacementBias, this.wireframe = t.wireframe, this.wireframeLinewidth = t.wireframeLinewidth, this.flatShading = t.flatShading, this
    }
  },
  vh = class extends vr {
    constructor(t) {
      super(), this.isMeshLambertMaterial = !0, this.type = "MeshLambertMaterial", this.color = new ti(16777215), this.map = null, this.lightMap = null, this.lightMapIntensity = 1, this.aoMap = null, this.aoMapIntensity = 1, this.emissive = new ti(0), this.emissiveIntensity = 1, this.emissiveMap = null, this.bumpMap = null, this.bumpScale = 1, this.normalMap = null, this.normalMapType = 0, this.normalScale = new Je(1, 1), this.displacementMap = null, this.displacementScale = 1, this.displacementBias = 0, this.specularMap = null, this.alphaMap = null, this.envMap = null, this.envMapRotation = new Is, this.combine = 0, this.reflectivity = 1, this.envMapIntensity = 1, this.refractionRatio = .98, this.wireframe = !1, this.wireframeLinewidth = 1, this.wireframeLinecap = "round", this.wireframeLinejoin = "round", this.flatShading = !1, this.fog = !0, this.setValues(t)
    }
    copy(t) {
      return super.copy(t), this.color.copy(t.color), this.map = t.map, this.lightMap = t.lightMap, this.lightMapIntensity = t.lightMapIntensity, this.aoMap = t.aoMap, this.aoMapIntensity = t.aoMapIntensity, this.emissive.copy(t.emissive), this.emissiveMap = t.emissiveMap, this.emissiveIntensity = t.emissiveIntensity, this.bumpMap = t.bumpMap, this.bumpScale = t.bumpScale, this.normalMap = t.normalMap, this.normalMapType = t.normalMapType, this.normalScale.copy(t.normalScale), this.displacementMap = t.displacementMap, this.displacementScale = t.displacementScale, this.displacementBias = t.displacementBias, this.specularMap = t.specularMap, this.alphaMap = t.alphaMap, this.envMap = t.envMap, this.envMapRotation.copy(t.envMapRotation), this.combine = t.combine, this.reflectivity = t.reflectivity, this.envMapIntensity = t.envMapIntensity, this.refractionRatio = t.refractionRatio, this.wireframe = t.wireframe, this.wireframeLinewidth = t.wireframeLinewidth, this.wireframeLinecap = t.wireframeLinecap, this.wireframeLinejoin = t.wireframeLinejoin, this.flatShading = t.flatShading, this.fog = t.fog, this
    }
  },
  bh = class extends vr {
    constructor(t) {
      super(), this.isMeshDepthMaterial = !0, this.type = "MeshDepthMaterial", this.depthPacking = 3200, this.map = null, this.alphaMap = null, this.displacementMap = null, this.displacementScale = 1, this.displacementBias = 0, this.wireframe = !1, this.wireframeLinewidth = 1, this.setValues(t)
    }
    copy(t) {
      return super.copy(t), this.depthPacking = t.depthPacking, this.map = t.map, this.alphaMap = t.alphaMap, this.displacementMap = t.displacementMap, this.displacementScale = t.displacementScale, this.displacementBias = t.displacementBias, this.wireframe = t.wireframe, this.wireframeLinewidth = t.wireframeLinewidth, this
    }
  },
  wh = class extends vr {
    constructor(t) {
      super(), this.isMeshDistanceMaterial = !0, this.type = "MeshDistanceMaterial", this.map = null, this.alphaMap = null, this.displacementMap = null, this.displacementScale = 1, this.displacementBias = 0, this.setValues(t)
    }
    copy(t) {
      return super.copy(t), this.map = t.map, this.alphaMap = t.alphaMap, this.displacementMap = t.displacementMap, this.displacementScale = t.displacementScale, this.displacementBias = t.displacementBias, this
    }
  },
  Mh = class extends vr {
    constructor(t) {
      super(), this.isMeshMatcapMaterial = !0, this.defines = {
        MATCAP: ""
      }, this.type = "MeshMatcapMaterial", this.color = new ti(16777215), this.matcap = null, this.map = null, this.bumpMap = null, this.bumpScale = 1, this.normalMap = null, this.normalMapType = 0, this.normalScale = new Je(1, 1), this.displacementMap = null, this.displacementScale = 1, this.displacementBias = 0, this.alphaMap = null, this.wireframe = !1, this.wireframeLinewidth = 1, this.flatShading = !1, this.fog = !0, this.setValues(t)
    }
    copy(t) {
      return super.copy(t), this.defines = {
        MATCAP: ""
      }, this.color.copy(t.color), this.matcap = t.matcap, this.map = t.map, this.bumpMap = t.bumpMap, this.bumpScale = t.bumpScale, this.normalMap = t.normalMap, this.normalMapType = t.normalMapType, this.normalScale.copy(t.normalScale), this.displacementMap = t.displacementMap, this.displacementScale = t.displacementScale, this.displacementBias = t.displacementBias, this.alphaMap = t.alphaMap, this.wireframe = t.wireframe, this.wireframeLinewidth = t.wireframeLinewidth, this.flatShading = t.flatShading, this.fog = t.fog, this
    }
  },
  Sh = class extends Kn {
    constructor(t) {
      super(), this.isLineDashedMaterial = !0, this.type = "LineDashedMaterial", this.scale = 1, this.dashSize = 3, this.gapSize = 1, this.setValues(t)
    }
    copy(t) {
      return super.copy(t), this.scale = t.scale, this.dashSize = t.dashSize, this.gapSize = t.gapSize, this
    }
  };

function _h(t, e) {
  return t && t.constructor !== e ? "number" == typeof e.BYTES_PER_ELEMENT ? new e(t) : Array.prototype.slice.call(t) : t
}

function Ah(t) {
  return void 0 !== t && void 0 !== t.inTangents && void 0 !== t.outTangents
}

function Th(t) {
  const e = t.length,
    s = new Array(e);
  for (let i = 0; i !== e; ++i) s[i] = i;
  return s.sort(function(e, s) {
    return t[e] - t[s]
  }), s
}

function zh(t, e, s) {
  const i = t.length,
    r = new t.constructor(i);
  for (let n = 0, a = 0; a !== i; ++n) {
    const i = s[n] * e;
    for (let s = 0; s !== e; ++s) r[a++] = t[i + s]
  }
  return r
}

function Ch(t, e, s, i) {
  let r = 1,
    n = t[0];
  for (; void 0 !== n && void 0 === n[i];) n = t[r++];
  if (void 0 === n) return;
  let a = n[i];
  if (void 0 !== a)
    if (Array.isArray(a))
      do {
        a = n[i], void 0 !== a && (e.push(n.time), s.push(...a)), n = t[r++]
      } while (void 0 !== n);
    else if (void 0 !== a.toArray)
    do {
      a = n[i], void 0 !== a && (e.push(n.time), a.toArray(s, s.length)), n = t[r++]
    } while (void 0 !== n);
  else
    do {
      a = n[i], void 0 !== a && (e.push(n.time), s.push(a)), n = t[r++]
    } while (void 0 !== n)
}
var Ih = class {
    static convertArray(t, e) {
      return _h(t, e)
    }
    static isTypedArray(t) {
      return xe(t)
    }
    static hasTangents(t) {
      return Ah(t)
    }
    static getKeyframeOrder(t) {
      return Th(t)
    }
    static sortedArray(t, e, s) {
      return zh(t, e, s)
    }
    static flattenJSON(t, e, s, i) {
      Ch(t, e, s, i)
    }
    static subclip(t, e, s, i, r = 30) {
      return function(t, e, s, i, r = 30) {
        const n = t.clone();
        n.name = e;
        const a = [];
        for (let h = 0; h < n.tracks.length; ++h) {
          const t = n.tracks[h],
            e = t.getValueSize(),
            o = [],
            l = [];
          for (let n = 0; n < t.times.length; ++n) {
            const a = t.times[n] * r;
            if (!(a < s || a >= i)) {
              o.push(t.times[n]);
              for (let s = 0; s < e; ++s) l.push(t.values[n * e + s])
            }
          }
          0 !== o.length && (t.times = _h(o, t.times.constructor), t.values = _h(l, t.values.constructor), a.push(t))
        }
        n.tracks = a;
        let o = 1 / 0;
        for (let h = 0; h < n.tracks.length; ++h) o > n.tracks[h].times[0] && (o = n.tracks[h].times[0]);
        for (let h = 0; h < n.tracks.length; ++h) n.tracks[h].shift(-1 * o);
        return n.resetDuration(), n
      }(t, e, s, i, r)
    }
    static makeClipAdditive(t, e = 0, s = t, i = 30) {
      return function(t, e = 0, s = t, i = 30) {
        i <= 0 && (i = 30);
        const r = s.tracks.length,
          n = e / i;
        for (let a = 0; a < r; ++a) {
          const e = s.tracks[a],
            i = e.ValueTypeName;
          if ("bool" === i || "string" === i) continue;
          const r = t.tracks.find(function(t) {
            return t.name === e.name && t.ValueTypeName === i
          });
          if (void 0 === r) continue;
          let o = 0;
          const h = e.getValueSize();
          e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline && (o = h / 3);
          let l = 0;
          const c = r.getValueSize();
          r.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline && (l = c / 3);
          const u = e.times.length - 1;
          let d;
          if (n <= e.times[0]) d = e.values.slice(o, h - o);
          else if (n >= e.times[u]) {
            const t = u * h + o;
            d = e.values.slice(t, t + h - o)
          } else {
            const t = e.createInterpolant(),
              s = o,
              i = h - o;
            t.evaluate(n), d = t.resultBuffer.slice(s, i)
          }
          "quaternion" === i && (new qe).fromArray(d).normalize().conjugate().toArray(d);
          const p = r.times.length;
          for (let t = 0; t < p; ++t) {
            const e = t * c + l;
            if ("quaternion" === i) qe.multiplyQuaternionsFlat(r.values, e, d, 0, r.values, e);
            else {
              const t = c - 2 * l;
              for (let s = 0; s < t; ++s) r.values[e + s] -= d[s]
            }
          }
        }
        return t.blendMode = Vt, t
      }(t, e, s, i)
    }
  },
  Bh = class {
    constructor(t, e, s, i) {
      this.parameterPositions = t, this._cachedIndex = 0, this.resultBuffer = void 0 !== i ? i : new e.constructor(s), this.sampleValues = e, this.valueSize = s, this.settings = null, this.DefaultSettings_ = {}
    }
    evaluate(t) {
      const e = this.parameterPositions;
      let s = this._cachedIndex,
        i = e[s],
        r = e[s - 1];
      t: {
        e: {
          let n;s: {
            i: if (!(t < i)) {
              for (let n = s + 2;;) {
                if (void 0 === i) {
                  if (t < r) break i;
                  return s = e.length, this._cachedIndex = s, this.copySampleValue_(s - 1)
                }
                if (s === n) break;
                if (r = i, i = e[++s], t < i) break e
              }
              n = e.length;
              break s
            }if (!(t >= r)) {
              const a = e[1];
              t < a && (s = 2, r = a);
              for (let n = s - 2;;) {
                if (void 0 === r) return this._cachedIndex = 0, this.copySampleValue_(0);
                if (s === n) break;
                if (i = r, r = e[--s - 1], t >= r) break e
              }
              n = s, s = 0;
              break s
            }
            break t
          }
          for (; s < n;) {
            const i = s + n >>> 1;
            t < e[i] ? n = i : s = i + 1
          }
          if (i = e[s], r = e[s - 1], void 0 === r) return this._cachedIndex = 0,
          this.copySampleValue_(0);
          if (void 0 === i) return s = e.length,
          this._cachedIndex = s,
          this.copySampleValue_(s - 1)
        }
        this._cachedIndex = s,
        this.intervalChanged_(s, r, i)
      }
      return this.interpolate_(s, r, t, i)
    }
    getSettings_() {
      return this.settings || this.DefaultSettings_
    }
    copySampleValue_(t) {
      const e = this.resultBuffer,
        s = this.sampleValues,
        i = this.valueSize,
        r = t * i;
      for (let n = 0; n !== i; ++n) e[n] = s[r + n];
      return e
    }
    interpolate_() {
      throw new Error("THREE.Interpolant: Call to abstract method.")
    }
    intervalChanged_() {}
  },
  kh = class extends Bh {
    constructor(t, e, s, i) {
      super(t, e, s, i), this._weightPrev = -0, this._offsetPrev = -0, this._weightNext = -0, this._offsetNext = -0, this.DefaultSettings_ = {
        endingStart: Pt,
        endingEnd: Pt
      }
    }
    intervalChanged_(t, e, s) {
      const i = this.parameterPositions;
      let r = t - 2,
        n = t + 1,
        a = i[r],
        o = i[n];
      if (void 0 === a) switch (this.getSettings_().endingStart) {
        case Rt:
          r = t, a = 2 * e - s;
          break;
        case Et:
          r = i.length - 2, a = e + i[r] - i[r + 1];
          break;
        default:
          r = t, a = s
      }
      if (void 0 === o) switch (this.getSettings_().endingEnd) {
        case Rt:
          n = t, o = 2 * s - e;
          break;
        case Et:
          n = 1, o = s + i[1] - i[0];
          break;
        default:
          n = t - 1, o = e
      }
      const h = .5 * (s - e),
        l = this.valueSize;
      this._weightPrev = h / (e - a), this._weightNext = h / (o - s), this._offsetPrev = r * l, this._offsetNext = n * l
    }
    interpolate_(t, e, s, i) {
      const r = this.resultBuffer,
        n = this.sampleValues,
        a = this.valueSize,
        o = t * a,
        h = o - a,
        l = this._offsetPrev,
        c = this._offsetNext,
        u = this._weightPrev,
        d = this._weightNext,
        p = (s - e) / (i - e),
        m = p * p,
        y = m * p,
        g = -u * y + 2 * u * m - u * p,
        f = (1 + u) * y + (-1.5 - 2 * u) * m + (-.5 + u) * p + 1,
        x = (-1 - d) * y + (1.5 + d) * m + .5 * p,
        v = d * y - d * m;
      for (let b = 0; b !== a; ++b) r[b] = g * n[l + b] + f * n[h + b] + x * n[o + b] + v * n[c + b];
      return r
    }
  },
  Oh = class extends Bh {
    constructor(t, e, s, i) {
      super(t, e, s, i)
    }
    interpolate_(t, e, s, i) {
      const r = this.resultBuffer,
        n = this.sampleValues,
        a = this.valueSize,
        o = t * a,
        h = o - a,
        l = (s - e) / (i - e),
        c = 1 - l;
      for (let u = 0; u !== a; ++u) r[u] = n[h + u] * c + n[o + u] * l;
      return r
    }
  },
  Ph = class extends Bh {
    constructor(t, e, s, i) {
      super(t, e, s, i)
    }
    interpolate_(t) {
      return this.copySampleValue_(t - 1)
    }
  },
  Rh = class extends Bh {
    interpolate_(t, e, s, i) {
      const r = this.resultBuffer,
        n = this.sampleValues,
        a = this.valueSize,
        o = t * a,
        h = o - a,
        l = this.inTangents,
        c = this.outTangents;
      if (!l || !c) {
        const t = (s - e) / (i - e),
          l = 1 - t;
        for (let e = 0; e !== a; ++e) r[e] = n[h + e] * l + n[o + e] * t;
        return r
      }
      const u = 2 * a,
        d = t - 1;
      for (let p = 0; p !== a; ++p) {
        const a = n[h + p],
          m = n[o + p],
          y = d * u + 2 * p,
          g = c[y + 1],
          f = t * u + 2 * p,
          x = l[f + 1],
          v = Vh(s, e, c[y], l[f], i);
        r[p] = Eh(v, a, g, x, m)
      }
      return r
    }
  };

function Eh(t, e, s, i, r) {
  const n = 1 - t;
  return n * n * n * e + 3 * n * n * t * s + 3 * n * t * t * i + t * t * t * r
}

function Nh(t, e, s, i, r) {
  const n = 1 - t;
  return 3 * n * n * (s - e) + 6 * n * t * (i - s) + 3 * t * t * (r - i)
}

function Vh(t, e, s, i, r) {
  let n = (t - e) / (r - e);
  for (let a = 0; a < 8; a++) {
    const a = Eh(n, e, s, i, r) - t;
    if (Math.abs(a) < 1e-10) break;
    const o = Nh(n, e, s, i, r);
    if (Math.abs(o) < 1e-10) break;
    n = Math.max(0, Math.min(1, n - a / o))
  }
  return n
}
var Lh = class {
  constructor(t, e, s, i) {
    if (void 0 === t) throw new Error("THREE.KeyframeTrack: track name is undefined");
    if (void 0 === e || 0 === e.length) throw new Error("THREE.KeyframeTrack: no keyframes in track named " + t);
    this.name = t, this.times = _h(e, this.TimeBufferType), this.values = _h(s, this.ValueBufferType), this.setInterpolation(i || this.DefaultInterpolation)
  }
  static toJSON(t) {
    const e = t.constructor;
    let s;
    if (e.toJSON !== this.toJSON) s = e.toJSON(t);
    else {
      s = {
        name: t.name,
        times: _h(t.times, Array),
        values: _h(t.values, Array)
      };
      const e = t.getInterpolation();
      e !== t.DefaultInterpolation && (s.interpolation = e), Ah(t.settings) && (s.settings = {
        inTangents: _h(t.settings.inTangents, Array),
        outTangents: _h(t.settings.outTangents, Array)
      })
    }
    return s.type = t.ValueTypeName, s
  }
  InterpolantFactoryMethodDiscrete(t) {
    return new Ph(this.times, this.values, this.getValueSize(), t)
  }
  InterpolantFactoryMethodLinear(t) {
    return new Oh(this.times, this.values, this.getValueSize(), t)
  }
  InterpolantFactoryMethodSmooth(t) {
    return new kh(this.times, this.values, this.getValueSize(), t)
  }
  InterpolantFactoryMethodBezier(t) {
    const e = new Rh(this.times, this.values, this.getValueSize(), t);
    return this.settings && (e.inTangents = this.settings.inTangents, e.outTangents = this.settings.outTangents), e
  }
  setInterpolation(t) {
    let e;
    switch (t) {
      case It:
        e = this.InterpolantFactoryMethodDiscrete;
        break;
      case Bt:
        e = this.InterpolantFactoryMethodLinear;
        break;
      case kt:
        e = this.InterpolantFactoryMethodSmooth;
        break;
      case Ot:
        e = this.InterpolantFactoryMethodBezier
    }
    if (void 0 === e) {
      const e = "unsupported interpolation for " + this.ValueTypeName + " keyframe track named " + this.name;
      if (void 0 === this.createInterpolant) {
        if (t === this.DefaultInterpolation) throw new Error(e);
        this.setInterpolation(this.DefaultInterpolation)
      }
      return ze("KeyframeTrack:", e), this
    }
    return this.createInterpolant = e, this
  }
  getInterpolation() {
    switch (this.createInterpolant) {
      case this.InterpolantFactoryMethodDiscrete:
        return It;
      case this.InterpolantFactoryMethodLinear:
        return Bt;
      case this.InterpolantFactoryMethodSmooth:
        return kt;
      case this.InterpolantFactoryMethodBezier:
        return Ot
    }
  }
  getValueSize() {
    return this.values.length / this.times.length
  }
  shift(t) {
    if (0 !== t) {
      const e = this.times;
      for (let s = 0, i = e.length; s !== i; ++s) e[s] += t
    }
    return this
  }
  scale(t) {
    if (1 !== t) {
      const e = this.times;
      for (let s = 0, i = e.length; s !== i; ++s) e[s] *= t;
      Ah(this.settings) && (Fh(this.settings.inTangents, t), Fh(this.settings.outTangents, t))
    }
    return this
  }
  trim(t, e) {
    const s = this.times,
      i = s.length;
    let r = 0,
      n = i - 1;
    for (; r !== i && s[r] < t;) ++r;
    for (; - 1 !== n && s[n] > e;) --n;
    if (++n, 0 !== r || n !== i) {
      r >= n && (n = Math.max(n, 1), r = n - 1);
      const t = this.getValueSize();
      this.times = s.slice(r, n), this.values = this.values.slice(r * t, n * t)
    }
    return this
  }
  validate() {
    let t = !0;
    const e = this.getValueSize();
    e - Math.floor(e) !== 0 && (Ce("KeyframeTrack: Invalid value size in track.", this), t = !1);
    const s = this.times,
      i = this.values,
      r = s.length;
    0 === r && (Ce("KeyframeTrack: Track is empty.", this), t = !1);
    let n = null;
    for (let a = 0; a !== r; a++) {
      const e = s[a];
      if ("number" == typeof e && isNaN(e)) {
        Ce("KeyframeTrack: Time is not a valid number.", this, a, e), t = !1;
        break
      }
      if (null !== n && n > e) {
        Ce("KeyframeTrack: Out of order keys.", this, a, e, n), t = !1;
        break
      }
      n = e
    }
    if (void 0 !== i && xe(i))
      for (let a = 0, o = i.length; a !== o; ++a) {
        const e = i[a];
        if (isNaN(e)) {
          Ce("KeyframeTrack: Value is not a valid number.", this, a, e), t = !1;
          break
        }
      }
    return t
  }
  optimize() {
    const t = this.times.slice(),
      e = this.values.slice(),
      s = this.getValueSize(),
      i = this.getInterpolation() === kt,
      r = t.length - 1;
    let n = 1;
    for (let a = 1; a < r; ++a) {
      let r = !1;
      const o = t[a];
      if (o !== t[a + 1] && (1 !== a || o !== t[0]))
        if (i) r = !0;
        else {
          const t = a * s,
            i = t - s,
            n = t + s;
          for (let a = 0; a !== s; ++a) {
            const s = e[t + a];
            if (s !== e[i + a] || s !== e[n + a]) {
              r = !0;
              break
            }
          }
        } if (r) {
        if (a !== n) {
          t[n] = t[a];
          const i = a * s,
            r = n * s;
          for (let t = 0; t !== s; ++t) e[r + t] = e[i + t]
        }++n
      }
    }
    if (r > 0) {
      t[n] = t[r];
      for (let t = r * s, i = n * s, a = 0; a !== s; ++a) e[i + a] = e[t + a];
      ++n
    }
    return n !== t.length ? (this.times = t.slice(0, n), this.values = e.slice(0, n * s)) : (this.times = t, this.values = e), this
  }
  clone() {
    const t = this.times.slice(),
      e = this.values.slice(),
      s = new(0, this.constructor)(this.name, t, e);
    return s.createInterpolant = this.createInterpolant, Ah(this.settings) && (s.settings = {
      inTangents: this.settings.inTangents.slice(),
      outTangents: this.settings.outTangents.slice()
    }), s
  }
};

function Fh(t, e) {
  for (let s = 0, i = t.length; s !== i; s += 2) t[s] *= e
}
Lh.prototype.ValueTypeName = "", Lh.prototype.TimeBufferType = Float32Array, Lh.prototype.ValueBufferType = Float32Array, Lh.prototype.DefaultInterpolation = Bt;
var Dh = class extends Lh {
  constructor(t, e, s) {
    super(t, e, s)
  }
};
Dh.prototype.ValueTypeName = "bool", Dh.prototype.ValueBufferType = Array, Dh.prototype.DefaultInterpolation = It, Dh.prototype.InterpolantFactoryMethodLinear = void 0, Dh.prototype.InterpolantFactoryMethodSmooth = void 0;
var Uh = class extends Lh {
  constructor(t, e, s, i) {
    super(t, e, s, i)
  }
};
Uh.prototype.ValueTypeName = "color";
var jh = class extends Lh {
  constructor(t, e, s, i) {
    super(t, e, s, i)
  }
};
jh.prototype.ValueTypeName = "number";
var Wh = class extends Bh {
    constructor(t, e, s, i) {
      super(t, e, s, i)
    }
    interpolate_(t, e, s, i) {
      const r = this.resultBuffer,
        n = this.sampleValues,
        a = this.valueSize,
        o = (s - e) / (i - e);
      let h = t * a;
      for (let l = h + a; h !== l; h += 4) qe.slerpFlat(r, 0, n, h - a, n, h, o);
      return r
    }
  },
  Jh = class extends Lh {
    constructor(t, e, s, i) {
      super(t, e, s, i)
    }
    InterpolantFactoryMethodLinear(t) {
      return new Wh(this.times, this.values, this.getValueSize(), t)
    }
  };
Jh.prototype.ValueTypeName = "quaternion", Jh.prototype.InterpolantFactoryMethodSmooth = void 0;
var qh = class extends Lh {
  constructor(t, e, s) {
    super(t, e, s)
  }
};
qh.prototype.ValueTypeName = "string", qh.prototype.ValueBufferType = Array, qh.prototype.DefaultInterpolation = It, qh.prototype.InterpolantFactoryMethodLinear = void 0, qh.prototype.InterpolantFactoryMethodSmooth = void 0;
var Hh = class extends Lh {
  constructor(t, e, s, i) {
    super(t, e, s, i)
  }
};
Hh.prototype.ValueTypeName = "vector";
var Xh = class {
  constructor(t = "", e = -1, s = [], i = 2500) {
    this.name = t, this.tracks = s, this.duration = e, this.blendMode = i, this.uuid = Ve(), this.userData = {}, this.duration < 0 && this.resetDuration()
  }
  static parse(t) {
    const e = [],
      s = t.tracks,
      i = 1 / (t.fps || 1);
    for (let n = 0, a = s.length; n !== a; ++n) e.push(Yh(s[n]).scale(i));
    const r = new this(t.name, t.duration, e, t.blendMode);
    return r.uuid = t.uuid, r.userData = JSON.parse(t.userData || "{}"), r
  }
  static toJSON(t) {
    const e = [],
      s = t.tracks,
      i = {
        name: t.name,
        duration: t.duration,
        tracks: e,
        uuid: t.uuid,
        blendMode: t.blendMode,
        userData: JSON.stringify(t.userData)
      };
    for (let r = 0, n = s.length; r !== n; ++r) e.push(Lh.toJSON(s[r]));
    return i
  }
  static CreateFromMorphTargetSequence(t, e, s, i) {
    const r = e.length,
      n = [];
    for (let a = 0; a < r; a++) {
      let t = [],
        o = [];
      t.push((a + r - 1) % r, a, (a + 1) % r), o.push(0, 1, 0);
      const h = Th(t);
      t = zh(t, 1, h), o = zh(o, 1, h), i || 0 !== t[0] || (t.push(r), o.push(o[0])), n.push(new jh(".morphTargetInfluences[" + e[a].name + "]", t, o).scale(1 / s))
    }
    return new this(t, -1, n)
  }
  static findByName(t, e) {
    let s = t;
    Array.isArray(t) || (s = t.geometry && t.geometry.animations || t.animations);
    for (let i = 0; i < s.length; i++)
      if (s[i].name === e) return s[i];
    return null
  }
  static CreateClipsFromMorphTargetSequences(t, e, s) {
    const i = {},
      r = /^([\w-]*?)([\d]+)$/;
    for (let a = 0, o = t.length; a < o; a++) {
      const e = t[a],
        s = e.name.match(r);
      if (s && s.length > 1) {
        const t = s[1];
        let r = i[t];
        r || (i[t] = r = []), r.push(e)
      }
    }
    const n = [];
    for (const a in i) n.push(this.CreateFromMorphTargetSequence(a, i[a], e, s));
    return n
  }
  resetDuration() {
    let t = 0;
    for (let e = 0, s = this.tracks.length; e !== s; ++e) {
      const s = this.tracks[e];
      t = Math.max(t, s.times[s.times.length - 1])
    }
    return this.duration = t, this
  }
  trim() {
    for (let t = 0; t < this.tracks.length; t++) this.tracks[t].trim(0, this.duration);
    return this
  }
  validate() {
    let t = !0;
    for (let e = 0; e < this.tracks.length; e++) t = t && this.tracks[e].validate();
    return t
  }
  optimize() {
    for (let t = 0; t < this.tracks.length; t++) this.tracks[t].optimize();
    return this
  }
  clone() {
    const t = [];
    for (let s = 0; s < this.tracks.length; s++) t.push(this.tracks[s].clone());
    const e = new this.constructor(this.name, this.duration, t, this.blendMode);
    return e.userData = JSON.parse(JSON.stringify(this.userData)), e
  }
  toJSON() {
    return this.constructor.toJSON(this)
  }
};

function Yh(t) {
  if (void 0 === t.type) throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");
  const e = function(t) {
    switch (t.toLowerCase()) {
      case "scalar":
      case "double":
      case "float":
      case "number":
      case "integer":
        return jh;
      case "vector":
      case "vector2":
      case "vector3":
      case "vector4":
        return Hh;
      case "color":
        return Uh;
      case "quaternion":
        return Jh;
      case "bool":
      case "boolean":
        return Dh;
      case "string":
        return qh
    }
    throw new Error("THREE.KeyframeTrack: Unsupported typeName: " + t)
  }(t.type);
  if (void 0 === t.times) {
    const e = [],
      s = [];
    Ch(t.keys, e, s, "value"), t.times = e, t.values = s
  }
  let s;
  return s = void 0 !== e.parse ? e.parse(t) : new e(t.name, t.times, t.values, t.interpolation), Ah(t.settings) && (s.settings = {
    inTangents: _h(t.settings.inTangents, Float32Array),
    outTangents: _h(t.settings.outTangents, Float32Array)
  }), s
}
var Gh = {
  enabled: !1,
  files: {},
  add: function(t, e) {
    !1 !== this.enabled && (Zh(t) || (this.files[t] = e))
  },
  get: function(t) {
    if (!1 !== this.enabled && !Zh(t)) return this.files[t]
  },
  remove: function(t) {
    delete this.files[t]
  },
  clear: function() {
    this.files = {}
  }
};

function Zh(t) {
  try {
    const e = t.slice(t.indexOf(":") + 1);
    return "blob:" === new URL(e).protocol
  } catch (e) {
    return !1
  }
}
var $h = class {
    constructor(t, e, s) {
      const i = this;
      let r, n = !1,
        a = 0,
        o = 0;
      const h = [];
      this.onStart = void 0, this.onLoad = t, this.onProgress = e, this.onError = s, this._abortController = null, this.itemStart = function(t) {
        o++, !1 === n && void 0 !== i.onStart && i.onStart(t, a, o), n = !0
      }, this.itemEnd = function(t) {
        a++, void 0 !== i.onProgress && i.onProgress(t, a, o), a === o && (n = !1, void 0 !== i.onLoad && i.onLoad())
      }, this.itemError = function(t) {
        void 0 !== i.onError && i.onError(t)
      }, this.resolveURL = function(t) {
        return t = t.normalize("NFC"), r ? r(t) : t
      }, this.setURLModifier = function(t) {
        return r = t, this
      }, this.addHandler = function(t, e) {
        return h.push(t, e), this
      }, this.removeHandler = function(t) {
        const e = h.indexOf(t);
        return -1 !== e && h.splice(e, 2), this
      }, this.getHandler = function(t) {
        for (let e = 0, s = h.length; e < s; e += 2) {
          const s = h[e],
            i = h[e + 1];
          if (s.global && (s.lastIndex = 0), s.test(t)) return i
        }
        return null
      }, this.abort = function() {
        return this.abortController.abort(), this._abortController = null, this
      }
    }
    get abortController() {
      return this._abortController || (this._abortController = new AbortController), this._abortController
    }
  },
  Qh = new $h,
  Kh = class {
    constructor(t) {
      this.manager = void 0 !== t ? t : Qh, this.crossOrigin = "anonymous", this.withCredentials = !1, this.path = "", this.resourcePath = "", this.requestHeader = {}, "undefined" != typeof __THREE_DEVTOOLS__ && __THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe", {
        detail: this
      }))
    }
    load() {}
    loadAsync(t, e) {
      const s = this;
      return new Promise(function(i, r) {
        s.load(t, i, e, r)
      })
    }
    parse() {}
    setCrossOrigin(t) {
      return this.crossOrigin = t, this
    }
    setWithCredentials(t) {
      return this.withCredentials = t, this
    }
    setPath(t) {
      return this.path = t, this
    }
    setResourcePath(t) {
      return this.resourcePath = t, this
    }
    setRequestHeader(t) {
      return this.requestHeader = t, this
    }
    abort() {
      return this
    }
  };
Kh.DEFAULT_MATERIAL_NAME = "__DEFAULT";
var tl, el = {},
  sl = class extends Error {
    constructor(t, e) {
      super(t), this.response = e
    }
  },
  il = class extends Kh {
    constructor(t) {
      super(t), this.mimeType = "", this.responseType = "", this._abortController = new AbortController
    }
    load(t, e, s, i) {
      void 0 === t && (t = ""), void 0 !== this.path && (t = this.path + t), t = this.manager.resolveURL(t);
      const r = Gh.get(`file:${t}`);
      if (void 0 !== r) return this.manager.itemStart(t), void setTimeout(() => {
        e && e(r), this.manager.itemEnd(t)
      }, 0);
      if (void 0 !== el[t]) return void el[t].push({
        onLoad: e,
        onProgress: s,
        onError: i
      });
      el[t] = [], el[t].push({
        onLoad: e,
        onProgress: s,
        onError: i
      });
      const n = new Request(t, {
          headers: new Headers(this.requestHeader),
          credentials: this.withCredentials ? "include" : "same-origin",
          signal: "function" == typeof AbortSignal.any ? AbortSignal.any([this._abortController.signal, this.manager.abortController.signal]) : this._abortController.signal
        }),
        a = this.mimeType,
        o = this.responseType;
      fetch(n).then(e => {
        if (200 === e.status || 0 === e.status) {
          if (0 === e.status && ze("FileLoader: HTTP Status 0 received."), "undefined" == typeof ReadableStream || void 0 === e.body || void 0 === e.body.getReader) return e;
          const s = el[t],
            i = e.body.getReader(),
            r = e.headers.get("X-File-Size") || e.headers.get("Content-Length"),
            n = r ? parseInt(r) : 0,
            a = 0 !== n;
          let o = 0;
          const h = new ReadableStream({
            start(t) {
              ! function e() {
                i.read().then(({
                  done: i,
                  value: r
                }) => {
                  if (i) t.close();
                  else {
                    o += r.byteLength;
                    const i = new ProgressEvent("progress", {
                      lengthComputable: a,
                      loaded: o,
                      total: n
                    });
                    for (let t = 0, e = s.length; t < e; t++) {
                      const e = s[t];
                      e.onProgress && e.onProgress(i)
                    }
                    t.enqueue(r), e()
                  }
                }, e => {
                  t.error(e)
                })
              }()
            }
          });
          return new Response(h)
        }
        throw new sl(`fetch for "${e.url}" responded with ${e.status}: ${e.statusText}`, e)
      }).then(t => {
        switch (o) {
          case "arraybuffer":
            return t.arrayBuffer();
          case "blob":
            return t.blob();
          case "document":
            return t.text().then(t => (new DOMParser).parseFromString(t, a));
          case "json":
            return t.json();
          default:
            if ("" === a) return t.text();
            {
              const e = /charset="?([^;"\s]*)"?/i.exec(a),
                s = e && e[1] ? e[1].toLowerCase() : void 0,
                i = new TextDecoder(s);
              return t.arrayBuffer().then(t => i.decode(t))
            }
        }
      }).then(e => {
        Gh.add(`file:${t}`, e);
        const s = el[t];
        delete el[t];
        for (let t = 0, i = s.length; t < i; t++) {
          const i = s[t];
          i.onLoad && i.onLoad(e)
        }
      }).catch(e => {
        const s = el[t];
        if (void 0 === s) throw this.manager.itemError(t), e;
        delete el[t];
        for (let t = 0, i = s.length; t < i; t++) {
          const i = s[t];
          i.onError && i.onError(e)
        }
        this.manager.itemError(t)
      }).finally(() => {
        this.manager.itemEnd(t)
      }), this.manager.itemStart(t)
    }
    setResponseType(t) {
      return this.responseType = t, this
    }
    setMimeType(t) {
      return this.mimeType = t, this
    }
    abort() {
      return this._abortController.abort(), this._abortController = new AbortController, this
    }
  },
  rl = class extends Kh {
    constructor(t) {
      super(t)
    }
    load(t, e, s, i) {
      const r = this,
        n = new il(this.manager);
      n.setPath(this.path), n.setRequestHeader(this.requestHeader), n.setWithCredentials(this.withCredentials), n.load(t, function(s) {
        try {
          e(r.parse(JSON.parse(s)))
        } catch (n) {
          i ? i(n) : Ce(n), r.manager.itemError(t)
        }
      }, s, i)
    }
    parse(t) {
      const e = [];
      for (let s = 0; s < t.length; s++) {
        const i = Xh.parse(t[s]);
        e.push(i)
      }
      return e
    }
  },
  nl = class extends Kh {
    constructor(t) {
      super(t)
    }
    load(t, e, s, i) {
      const r = this,
        n = [],
        a = new Sa,
        o = new il(this.manager);
      o.setPath(this.path), o.setResponseType("arraybuffer"), o.setRequestHeader(this.requestHeader), o.setWithCredentials(r.withCredentials);
      let h = 0;

      function l(l) {
        o.load(t[l], function(t) {
          const s = r.parse(t, !0);
          n[l] = {
            width: s.width,
            height: s.height,
            format: s.format,
            mipmaps: s.mipmaps
          }, h += 1, 6 === h && (1 === s.mipmapCount && (a.minFilter = y), a.image = n, a.format = s.format, a.needsUpdate = !0, e && e(a))
        }, s, i)
      }
      if (Array.isArray(t))
        for (let c = 0, u = t.length; c < u; ++c) l(c);
      else o.load(t, function(t) {
        const s = r.parse(t, !0);
        if (s.isCubemap) {
          const t = s.mipmaps.length / s.mipmapCount;
          for (let e = 0; e < t; e++) {
            n[e] = {
              mipmaps: []
            };
            for (let t = 0; t < s.mipmapCount; t++) n[e].mipmaps.push(s.mipmaps[e * s.mipmapCount + t]), n[e].format = s.format, n[e].width = s.width, n[e].height = s.height
          }
          a.image = n
        } else a.image.width = s.width, a.image.height = s.height, a.mipmaps = s.mipmaps;
        1 === s.mipmapCount && (a.minFilter = y), a.format = s.format, a.needsUpdate = !0, e && e(a)
      }, s, i);
      return a
    }
  },
  al = new WeakMap,
  ol = class extends Kh {
    constructor(t) {
      super(t)
    }
    load(t, e, s, i) {
      void 0 !== this.path && (t = this.path + t), t = this.manager.resolveURL(t);
      const r = this,
        n = Gh.get(`image:${t}`);
      if (void 0 !== n) {
        if (!0 === n.complete) r.manager.itemStart(t), setTimeout(function() {
          e && e(n), r.manager.itemEnd(t)
        }, 0);
        else {
          let t = al.get(n);
          void 0 === t && (t = [], al.set(n, t)), t.push({
            onLoad: e,
            onError: i
          })
        }
        return n
      }
      const a = ve("img");

      function o() {
        l(), e && e(this);
        const s = al.get(this) || [];
        for (let t = 0; t < s.length; t++) {
          const e = s[t];
          e.onLoad && e.onLoad(this)
        }
        al.delete(this), r.manager.itemEnd(t)
      }

      function h(e) {
        l(), i && i(e), Gh.remove(`image:${t}`);
        const s = al.get(this) || [];
        for (let t = 0; t < s.length; t++) {
          const i = s[t];
          i.onError && i.onError(e)
        }
        al.delete(this), r.manager.itemError(t), r.manager.itemEnd(t)
      }

      function l() {
        a.removeEventListener("load", o, !1), a.removeEventListener("error", h, !1)
      }
      return a.addEventListener("load", o, !1), a.addEventListener("error", h, !1), "data:" !== t.slice(0, 5) && void 0 !== this.crossOrigin && (a.crossOrigin = this.crossOrigin), Gh.add(`image:${t}`, a), r.manager.itemStart(t), a.src = t, a
    }
  },
  hl = class extends Kh {
    constructor(t) {
      super(t)
    }
    load(t, e, s, i) {
      const r = new Ta;
      r.colorSpace = jt;
      const n = new ol(this.manager);
      n.setCrossOrigin(this.crossOrigin), n.setPath(this.path);
      let a = 0;

      function o(s) {
        n.load(t[s], function(t) {
          r.images[s] = t, a++, 6 === a && (r.needsUpdate = !0, e && e(r))
        }, void 0, i)
      }
      for (let h = 0; h < t.length; ++h) o(h);
      return r
    }
  },
  ll = class extends Kh {
    constructor(t) {
      super(t)
    }
    load(t, e, s, i) {
      const r = this,
        n = new yn,
        a = new il(this.manager);
      return a.setResponseType("arraybuffer"), a.setRequestHeader(this.requestHeader), a.setPath(this.path), a.setWithCredentials(r.withCredentials), a.load(t, function(t) {
        let s;
        try {
          s = r.parse(t)
        } catch (a) {
          return void(void 0 !== i ? i(a) : Ce(a))
        }
        r._applyTexData(n, s), e && e(n, s)
      }, s, i), n
    }
    createDataTexture(t) {
      const e = new yn;
      return this._applyTexData(e, this.parse(t)), e
    }
    _applyTexData(t, e) {
      void 0 !== e.image ? t.image = e.image : void 0 !== e.data && (t.image.width = e.width, t.image.height = e.height, t.image.data = e.data), t.wrapS = void 0 !== e.wrapS ? e.wrapS : h, t.wrapT = void 0 !== e.wrapT ? e.wrapT : h, t.magFilter = void 0 !== e.magFilter ? e.magFilter : y, t.minFilter = void 0 !== e.minFilter ? e.minFilter : y, t.anisotropy = void 0 !== e.anisotropy ? e.anisotropy : 1, void 0 !== e.colorSpace && (t.colorSpace = e.colorSpace), void 0 !== e.flipY && (t.flipY = e.flipY), void 0 !== e.format && (t.format = e.format), void 0 !== e.type && (t.type = e.type), void 0 !== e.mipmaps && (t.mipmaps = e.mipmaps, t.minFilter = x), 1 === e.mipmapCount && (t.minFilter = y), void 0 !== e.generateMipmaps && (t.generateMipmaps = e.generateMipmaps), t.needsUpdate = !0
    }
  },
  cl = class extends Kh {
    constructor(t) {
      super(t)
    }
    load(t, e, s, i) {
      const r = new us,
        n = new ol(this.manager);
      return n.setCrossOrigin(this.crossOrigin), n.setPath(this.path), n.load(t, function(t) {
        r.image = t, r.needsUpdate = !0, void 0 !== e && e(r)
      }, s, i), r
    }
  },
  ul = class extends Hs {
    constructor(t, e = 1) {
      super(), this.isLight = !0, this.type = "Light", this.color = new ti(t), this.intensity = e
    }
    copy(t, e) {
      return super.copy(t, e), this.color.copy(t.color), this.intensity = t.intensity, this
    }
    toJSON(t) {
      const e = super.toJSON(t);
      return e.object.color = this.color.getHex(), e.object.intensity = this.intensity, e
    }
  },
  dl = class extends ul {
    constructor(t, e, s) {
      super(t, s), this.isHemisphereLight = !0, this.type = "HemisphereLight", this.position.copy(Hs.DEFAULT_UP), this.updateMatrix(), this.groundColor = new ti(e)
    }
    copy(t, e) {
      return super.copy(t, e), this.groundColor.copy(t.groundColor), this
    }
    toJSON(t) {
      const e = super.toJSON(t);
      return e.object.groundColor = this.groundColor.getHex(), e
    }
  },
  pl = new vs,
  ml = new He,
  yl = new He,
  gl = class {
    constructor(t) {
      this.camera = t, this.intensity = 1, this.bias = 0, this.biasNode = null, this.normalBias = 0, this.radius = 1, this.blurSamples = 8, this.mapSize = new Je(512, 512), this.mapType = b, this.map = null, this.mapPass = null, this.matrix = new vs, this.autoUpdate = !0, this.needsUpdate = !1, this._frustum = new kn, this._frameExtents = new Je(1, 1), this._viewportCount = 1, this._viewports = [new ds(0, 0, 1, 1)]
    }
    getViewportCount() {
      return this._viewportCount
    }
    getCamera() {
      return this.camera
    }
    getFrustum() {
      return this._frustum
    }
    updateMatrices(t) {
      const e = this.camera;
      ml.setFromMatrixPosition(t.matrixWorld), e.position.copy(ml), yl.setFromMatrixPosition(t.target.matrixWorld), e.lookAt(yl), e.updateMatrixWorld(), this._updateMatrix(e, this.matrix, this._frustum)
    }
    _updateMatrix(t, e, s, i) {
      pl.multiplyMatrices(t.projectionMatrix, t.matrixWorldInverse), s.setFromProjectionMatrix(pl, t.coordinateSystem, t.reversedDepth);
      const r = this._frameExtents,
        n = i ? i.z / r.x : 1,
        a = i ? i.w / r.y : 1,
        o = i ? i.x / r.x : 0,
        h = i ? i.y / r.y : 0;
      2001 === t.coordinateSystem || t.reversedDepth ? e.set(.5 * n, 0, 0, .5 * n + o, 0, .5 * a, 0, .5 * a + h, 0, 0, 1, 0, 0, 0, 0, 1) : e.set(.5 * n, 0, 0, .5 * n + o, 0, .5 * a, 0, .5 * a + h, 0, 0, .5, .5, 0, 0, 0, 1), e.multiply(pl)
    }
    getViewport(t) {
      return this._viewports[t]
    }
    getFrameExtents() {
      return this._frameExtents
    }
    dispose() {
      this.map && this.map.dispose(), this.mapPass && this.mapPass.dispose()
    }
    copy(t) {
      return this.camera = t.camera.clone(), this.intensity = t.intensity, this.bias = t.bias, this.radius = t.radius, this.autoUpdate = t.autoUpdate, this.needsUpdate = t.needsUpdate, this.normalBias = t.normalBias, this.blurSamples = t.blurSamples, this.mapSize.copy(t.mapSize), this.biasNode = t.biasNode, this
    }
    clone() {
      return (new this.constructor).copy(this)
    }
    toJSON() {
      const t = {};
      return t.intensity = this.intensity, t.bias = this.bias, t.normalBias = this.normalBias, t.radius = this.radius, t.blurSamples = this.blurSamples, t.mapSize = this.mapSize.toArray(), t.camera = this.camera.toJSON(!1).object, delete t.camera.matrix, t
    }
  },
  fl = new He,
  xl = new qe,
  vl = new He,
  bl = class extends Hs {
    constructor() {
      super(), this.isCamera = !0, this.type = "Camera", this.matrixWorldInverse = new vs, this.projectionMatrix = new vs, this.projectionMatrixInverse = new vs, this.coordinateSystem = le, this._reversedDepth = !1
    }
    get reversedDepth() {
      return this._reversedDepth
    }
    copy(t, e) {
      return super.copy(t, e), this.matrixWorldInverse.copy(t.matrixWorldInverse), this.projectionMatrix.copy(t.projectionMatrix), this.projectionMatrixInverse.copy(t.projectionMatrixInverse), this.coordinateSystem = t.coordinateSystem, this
    }
    getWorldDirection(t) {
      return super.getWorldDirection(t).negate()
    }
    updateMatrixWorld(t) {
      super.updateMatrixWorld(t), this.matrixWorld.decompose(fl, xl, vl), 1 === vl.x && 1 === vl.y && 1 === vl.z ? this.matrixWorldInverse.copy(this.matrixWorld).invert() : this.matrixWorldInverse.compose(fl, xl, vl.set(1, 1, 1)).invert()
    }
    updateWorldMatrix(t, e, s = !1) {
      super.updateWorldMatrix(t, e, s), this.matrixWorld.decompose(fl, xl, vl), 1 === vl.x && 1 === vl.y && 1 === vl.z ? this.matrixWorldInverse.copy(this.matrixWorld).invert() : this.matrixWorldInverse.compose(fl, xl, vl.set(1, 1, 1)).invert()
    }
    clone() {
      return (new this.constructor).copy(this)
    }
  },
  wl = new He,
  Ml = new Je,
  Sl = new Je,
  _l = class extends bl {
    constructor(t = 50, e = 1, s = .1, i = 2e3) {
      super(), this.isPerspectiveCamera = !0, this.type = "PerspectiveCamera", this.fov = t, this.zoom = 1, this.near = s, this.far = i, this.focus = 10, this.aspect = e, this.view = null, this.filmGauge = 35, this.filmOffset = 0, this.updateProjectionMatrix()
    }
    copy(t, e) {
      return super.copy(t, e), this.fov = t.fov, this.zoom = t.zoom, this.near = t.near, this.far = t.far, this.focus = t.focus, this.aspect = t.aspect, this.view = null === t.view ? null : Object.assign({}, t.view), this.filmGauge = t.filmGauge, this.filmOffset = t.filmOffset, this
    }
    setFocalLength(t) {
      const e = .5 * this.getFilmHeight() / t;
      this.fov = 2 * Ne * Math.atan(e), this.updateProjectionMatrix()
    }
    getFocalLength() {
      const t = Math.tan(.5 * Ee * this.fov);
      return .5 * this.getFilmHeight() / t
    }
    getEffectiveFOV() {
      return 2 * Ne * Math.atan(Math.tan(.5 * Ee * this.fov) / this.zoom)
    }
    getFilmWidth() {
      return this.filmGauge * Math.min(this.aspect, 1)
    }
    getFilmHeight() {
      return this.filmGauge / Math.max(this.aspect, 1)
    }
    getViewBounds(t, e, s) {
      wl.set(-1, -1, .5).applyMatrix4(this.projectionMatrixInverse), e.set(wl.x, wl.y).multiplyScalar(-t / wl.z), wl.set(1, 1, .5).applyMatrix4(this.projectionMatrixInverse), s.set(wl.x, wl.y).multiplyScalar(-t / wl.z)
    }
    getViewSize(t, e) {
      return this.getViewBounds(t, Ml, Sl), e.subVectors(Sl, Ml)
    }
    setViewOffset(t, e, s, i, r, n) {
      this.aspect = t / e, null === this.view && (this.view = {
        enabled: !0,
        fullWidth: 1,
        fullHeight: 1,
        offsetX: 0,
        offsetY: 0,
        width: 1,
        height: 1
      }), this.view.enabled = !0, this.view.fullWidth = t, this.view.fullHeight = e, this.view.offsetX = s, this.view.offsetY = i, this.view.width = r, this.view.height = n, this.updateProjectionMatrix()
    }
    clearViewOffset() {
      null !== this.view && (this.view.enabled = !1), this.updateProjectionMatrix()
    }
    updateProjectionMatrix() {
      const t = this.near;
      let e = t * Math.tan(.5 * Ee * this.fov) / this.zoom,
        s = 2 * e,
        i = this.aspect * s,
        r = -.5 * i;
      const n = this.view;
      if (null !== this.view && this.view.enabled) {
        const t = n.fullWidth,
          a = n.fullHeight;
        r += n.offsetX * i / t, e -= n.offsetY * s / a, i *= n.width / t, s *= n.height / a
      }
      const a = this.filmOffset;
      0 !== a && (r += t * a / this.getFilmWidth()), this.projectionMatrix.makePerspective(r, r + i, e, e - s, t, this.far, this.coordinateSystem, this.reversedDepth), this.projectionMatrixInverse.copy(this.projectionMatrix).invert()
    }
    toJSON(t) {
      const e = super.toJSON(t);
      return e.object.fov = this.fov, e.object.zoom = this.zoom, e.object.near = this.near, e.object.far = this.far, e.object.focus = this.focus, e.object.aspect = this.aspect, null !== this.view && (e.object.view = Object.assign({}, this.view)), e.object.filmGauge = this.filmGauge, e.object.filmOffset = this.filmOffset, e
    }
  },
  Al = class extends gl {
    constructor() {
      super(new _l(50, 1, .5, 500)), this.isSpotLightShadow = !0, this.focus = 1, this.aspect = 1
    }
    updateMatrices(t) {
      const e = this.camera,
        s = 2 * Ne * t.angle * this.focus,
        i = this.mapSize.width / this.mapSize.height * this.aspect,
        r = t.distance || e.far;
      s === e.fov && i === e.aspect && r === e.far || (e.fov = s, e.aspect = i, e.far = r, e.updateProjectionMatrix()), super.updateMatrices(t)
    }
    copy(t) {
      return super.copy(t), this.focus = t.focus, this.aspect = t.aspect, this
    }
    toJSON() {
      const t = super.toJSON();
      return t.focus = this.focus, t.aspect = this.aspect, t
    }
  },
  Tl = class extends ul {
    constructor(t, e, s = 0, i = Math.PI / 3, r = 0, n = 2) {
      super(t, e), this.isSpotLight = !0, this.type = "SpotLight", this.position.copy(Hs.DEFAULT_UP), this.updateMatrix(), this.target = new Hs, this.distance = s, this.angle = i, this.penumbra = r, this.decay = n, this.map = null, this.shadow = new Al
    }
    get power() {
      return this.intensity * Math.PI
    }
    set power(t) {
      this.intensity = t / Math.PI
    }
    dispose() {
      super.dispose(), this.shadow.dispose()
    }
    copy(t, e) {
      return super.copy(t, e), this.distance = t.distance, this.angle = t.angle, this.penumbra = t.penumbra, this.decay = t.decay, this.target = t.target.clone(), this.map = t.map, this.shadow = t.shadow.clone(), this
    }
    toJSON(t) {
      const e = super.toJSON(t);
      return e.object.distance = this.distance, e.object.angle = this.angle, e.object.decay = this.decay, e.object.penumbra = this.penumbra, e.object.target = this.target.uuid, this.map && this.map.isTexture && (e.object.map = this.map.toJSON(t).uuid), e.object.shadow = this.shadow.toJSON(), e
    }
  },
  zl = class extends gl {
    constructor() {
      super(new _l(90, 1, .5, 500)), this.isPointLightShadow = !0
    }
  },
  Cl = class extends ul {
    constructor(t, e, s = 0, i = 2) {
      super(t, e), this.isPointLight = !0, this.type = "PointLight", this.distance = s, this.decay = i, this.shadow = new zl
    }
    get power() {
      return 4 * this.intensity * Math.PI
    }
    set power(t) {
      this.intensity = t / (4 * Math.PI)
    }
    dispose() {
      super.dispose(), this.shadow.dispose()
    }
    copy(t, e) {
      return super.copy(t, e), this.distance = t.distance, this.decay = t.decay, this.shadow = t.shadow.clone(), this
    }
    toJSON(t) {
      const e = super.toJSON(t);
      return e.object.distance = this.distance, e.object.decay = this.decay, e.object.shadow = this.shadow.toJSON(), e
    }
  },
  Il = class extends bl {
    constructor(t = -1, e = 1, s = 1, i = -1, r = .1, n = 2e3) {
      super(), this.isOrthographicCamera = !0, this.type = "OrthographicCamera", this.zoom = 1, this.view = null, this.left = t, this.right = e, this.top = s, this.bottom = i, this.near = r, this.far = n, this.updateProjectionMatrix()
    }
    copy(t, e) {
      return super.copy(t, e), this.left = t.left, this.right = t.right, this.top = t.top, this.bottom = t.bottom, this.near = t.near, this.far = t.far, this.zoom = t.zoom, this.view = null === t.view ? null : Object.assign({}, t.view), this
    }
    setViewOffset(t, e, s, i, r, n) {
      null === this.view && (this.view = {
        enabled: !0,
        fullWidth: 1,
        fullHeight: 1,
        offsetX: 0,
        offsetY: 0,
        width: 1,
        height: 1
      }), this.view.enabled = !0, this.view.fullWidth = t, this.view.fullHeight = e, this.view.offsetX = s, this.view.offsetY = i, this.view.width = r, this.view.height = n, this.updateProjectionMatrix()
    }
    clearViewOffset() {
      null !== this.view && (this.view.enabled = !1), this.updateProjectionMatrix()
    }
    updateProjectionMatrix() {
      const t = (this.right - this.left) / (2 * this.zoom),
        e = (this.top - this.bottom) / (2 * this.zoom),
        s = (this.right + this.left) / 2,
        i = (this.top + this.bottom) / 2;
      let r = s - t,
        n = s + t,
        a = i + e,
        o = i - e;
      if (null !== this.view && this.view.enabled) {
        const t = (this.right - this.left) / this.view.fullWidth / this.zoom,
          e = (this.top - this.bottom) / this.view.fullHeight / this.zoom;
        r += t * this.view.offsetX, n = r + t * this.view.width, a -= e * this.view.offsetY, o = a - e * this.view.height
      }
      this.projectionMatrix.makeOrthographic(r, n, a, o, this.near, this.far, this.coordinateSystem, this.reversedDepth), this.projectionMatrixInverse.copy(this.projectionMatrix).invert()
    }
    toJSON(t) {
      const e = super.toJSON(t);
      return e.object.zoom = this.zoom, e.object.left = this.left, e.object.right = this.right, e.object.top = this.top, e.object.bottom = this.bottom, e.object.near = this.near, e.object.far = this.far, null !== this.view && (e.object.view = Object.assign({}, this.view)), e
    }
  },
  Bl = class extends gl {
    constructor() {
      super(new Il(-5, 5, 5, -5, .5, 500)), this.isDirectionalLightShadow = !0
    }
  },
  kl = class extends ul {
    constructor(t, e) {
      super(t, e), this.isDirectionalLight = !0, this.type = "DirectionalLight", this.position.copy(Hs.DEFAULT_UP), this.updateMatrix(), this.target = new Hs, this.shadow = new Bl
    }
    dispose() {
      super.dispose(), this.shadow.dispose()
    }
    copy(t) {
      return super.copy(t), this.target = t.target.clone(), this.shadow = t.shadow.clone(), this
    }
    toJSON(t) {
      const e = super.toJSON(t);
      return e.object.shadow = this.shadow.toJSON(), e.object.target = this.target.uuid, e
    }
  },
  Ol = class extends ul {
    constructor(t, e) {
      super(t, e), this.isAmbientLight = !0, this.type = "AmbientLight"
    }
  },
  Pl = class extends ul {
    constructor(t, e, s = 10, i = 10) {
      super(t, e), this.isRectAreaLight = !0, this.type = "RectAreaLight", this.width = s, this.height = i
    }
    get power() {
      return this.intensity * this.width * this.height * Math.PI
    }
    set power(t) {
      this.intensity = t / (this.width * this.height * Math.PI)
    }
    copy(t) {
      return super.copy(t), this.width = t.width, this.height = t.height, this
    }
    toJSON(t) {
      const e = super.toJSON(t);
      return e.object.width = this.width, e.object.height = this.height, e
    }
  },
  Rl = class {
    constructor() {
      this.isSphericalHarmonics3 = !0, this.coefficients = [];
      for (let t = 0; t < 9; t++) this.coefficients.push(new He)
    }
    set(t) {
      for (let e = 0; e < 9; e++) this.coefficients[e].copy(t[e]);
      return this
    }
    zero() {
      for (let t = 0; t < 9; t++) this.coefficients[t].set(0, 0, 0);
      return this
    }
    getAt(t, e) {
      const s = t.x,
        i = t.y,
        r = t.z,
        n = this.coefficients;
      return e.copy(n[0]).multiplyScalar(.282095), e.addScaledVector(n[1], .488603 * i), e.addScaledVector(n[2], .488603 * r), e.addScaledVector(n[3], .488603 * s), e.addScaledVector(n[4], s * i * 1.092548), e.addScaledVector(n[5], i * r * 1.092548), e.addScaledVector(n[6], .315392 * (3 * r * r - 1)), e.addScaledVector(n[7], s * r * 1.092548), e.addScaledVector(n[8], .546274 * (s * s - i * i)), e
    }
    getIrradianceAt(t, e) {
      const s = t.x,
        i = t.y,
        r = t.z,
        n = this.coefficients;
      return e.copy(n[0]).multiplyScalar(.886227), e.addScaledVector(n[1], 1.023328 * i), e.addScaledVector(n[2], 1.023328 * r), e.addScaledVector(n[3], 1.023328 * s), e.addScaledVector(n[4], .858086 * s * i), e.addScaledVector(n[5], .858086 * i * r), e.addScaledVector(n[6], .743125 * r * r - .247708), e.addScaledVector(n[7], .858086 * s * r), e.addScaledVector(n[8], .429043 * (s * s - i * i)), e
    }
    add(t) {
      for (let e = 0; e < 9; e++) this.coefficients[e].add(t.coefficients[e]);
      return this
    }
    addScaledSH(t, e) {
      for (let s = 0; s < 9; s++) this.coefficients[s].addScaledVector(t.coefficients[s], e);
      return this
    }
    scale(t) {
      for (let e = 0; e < 9; e++) this.coefficients[e].multiplyScalar(t);
      return this
    }
    lerp(t, e) {
      for (let s = 0; s < 9; s++) this.coefficients[s].lerp(t.coefficients[s], e);
      return this
    }
    equals(t) {
      for (let e = 0; e < 9; e++)
        if (!this.coefficients[e].equals(t.coefficients[e])) return !1;
      return !0
    }
    copy(t) {
      return this.set(t.coefficients)
    }
    clone() {
      return (new this.constructor).copy(this)
    }
    fromArray(t, e = 0) {
      const s = this.coefficients;
      for (let i = 0; i < 9; i++) s[i].fromArray(t, e + 3 * i);
      return this
    }
    toArray(t = [], e = 0) {
      const s = this.coefficients;
      for (let i = 0; i < 9; i++) s[i].toArray(t, e + 3 * i);
      return t
    }
    static getBasisAt(t, e) {
      const s = t.x,
        i = t.y,
        r = t.z;
      e[0] = .282095, e[1] = .488603 * i, e[2] = .488603 * r, e[3] = .488603 * s, e[4] = 1.092548 * s * i, e[5] = 1.092548 * i * r, e[6] = .315392 * (3 * r * r - 1), e[7] = 1.092548 * s * r, e[8] = .546274 * (s * s - i * i)
    }
  },
  El = class extends ul {
    constructor(t = new Rl, e = 1) {
      super(void 0, e), this.isLightProbe = !0, this.sh = t
    }
    copy(t) {
      return super.copy(t), this.sh.copy(t.sh), this
    }
    toJSON(t) {
      const e = super.toJSON(t);
      return e.object.sh = this.sh.toArray(), e
    }
  },
  Nl = {},
  Vl = class t extends Kh {
    constructor(t) {
      super(t), this.textures = {}
    }
    load(t, e, s, i) {
      const r = this,
        n = new il(r.manager);
      n.setPath(r.path), n.setRequestHeader(r.requestHeader), n.setWithCredentials(r.withCredentials), n.load(t, function(s) {
        try {
          e(r.parse(JSON.parse(s)))
        } catch (n) {
          i ? i(n) : Ce(n), r.manager.itemError(t)
        }
      }, s, i)
    }
    parse(t) {
      const e = this.createMaterialFromType(t.type);
      return e.fromJSON(t, this.textures), e
    }
    setTextures(t) {
      return this.textures = t, this
    }
    createMaterialFromType(e) {
      return t.createMaterialFromType(e)
    }
    static createMaterialFromType(t) {
      const e = {
        ShadowMaterial: ah,
        SpriteMaterial: br,
        RawShaderMaterial: ph,
        ShaderMaterial: dh,
        PointsMaterial: pa,
        MeshPhysicalMaterial: yh,
        MeshStandardMaterial: mh,
        MeshPhongMaterial: gh,
        MeshToonMaterial: fh,
        MeshNormalMaterial: xh,
        MeshLambertMaterial: vh,
        MeshDepthMaterial: bh,
        MeshDistanceMaterial: wh,
        MeshBasicMaterial: Wr,
        MeshMatcapMaterial: Mh,
        LineDashedMaterial: Sh,
        LineBasicMaterial: Kn,
        Material: vr,
        ...Nl
      } [t];
      let s;
      return void 0 === e ? (Ie(`MaterialLoader: Unknown material type "${t}". Use .registerMaterial() before starting the deserialization process.`), s = new vr) : s = new e, s
    }
    static registerMaterial(t, e) {
      Nl[t] = e
    }
  },
  Ll = class {
    static extractUrlBase(t) {
      const e = t.lastIndexOf("/");
      return -1 === e ? "./" : t.slice(0, e + 1)
    }
    static resolveURL(t, e) {
      return "string" != typeof t || "" === t ? "" : (/^https?:\/\//i.test(e) && /^\//.test(t) && (e = e.replace(/(^https?:\/\/[^\/]+).*/i, "$1")), /^(https?:)?\/\//i.test(t) || /^data:.*,.*$/i.test(t) || /^blob:.*$/i.test(t) ? t : e + t)
    }
  },
  Fl = class extends cr {
    constructor() {
      super(), this.isInstancedBufferGeometry = !0, this.type = "InstancedBufferGeometry", this.instanceCount = 1 / 0
    }
    copy(t) {
      return super.copy(t), this.instanceCount = t.instanceCount, this
    }
    toJSON() {
      const t = super.toJSON();
      return t.instanceCount = this.instanceCount, t.isInstancedBufferGeometry = !0, t
    }
  },
  Dl = class extends Kh {
    constructor(t) {
      super(t)
    }
    load(t, e, s, i) {
      const r = this,
        n = new il(r.manager);
      n.setPath(r.path), n.setRequestHeader(r.requestHeader), n.setWithCredentials(r.withCredentials), n.load(t, function(s) {
        try {
          e(r.parse(JSON.parse(s)))
        } catch (n) {
          i ? i(n) : Ce(n), r.manager.itemError(t)
        }
      }, s, i)
    }
    parse(t) {
      const e = {},
        s = {};

      function i(t, i) {
        if (void 0 !== e[i]) return e[i];
        const r = t.interleavedBuffers[i],
          n = function(t, e) {
            if (void 0 !== s[e]) return s[e];
            const i = new Uint32Array(t.arrayBuffers[e]).buffer;
            return s[e] = i, i
          }(t, r.buffer),
          a = fe(r.type, n),
          o = new ur(a, r.stride);
        return o.uuid = r.uuid, void 0 !== r.usage && o.setUsage(r.usage), e[i] = o, o
      }
      const r = t.isInstancedBufferGeometry ? new Fl : new cr,
        n = t.data.index;
      if (void 0 !== n) {
        const t = fe(n.type, n.array);
        r.setIndex(new Wi(t, 1))
      }
      const a = t.data.attributes;
      for (const c in a) {
        const e = a[c];
        let s;
        if (e.isInterleavedBufferAttribute) {
          const r = i(t.data, e.data);
          s = new pr(r, e.itemSize, e.offset, e.normalized)
        } else {
          const t = fe(e.type, e.array);
          s = new(e.isInstancedBufferAttribute ? vn : Wi)(t, e.itemSize, e.normalized)
        }
        void 0 !== e.name && (s.name = e.name), void 0 !== e.usage && s.setUsage(e.usage), void 0 !== e.gpuType && (s.gpuType = e.gpuType), r.setAttribute(c, s)
      }
      const o = t.data.morphAttributes;
      if (o)
        for (const c in o) {
          const e = o[c],
            s = [];
          for (let r = 0, n = e.length; r < n; r++) {
            const n = e[r];
            let a;
            if (n.isInterleavedBufferAttribute) {
              const e = i(t.data, n.data);
              a = new pr(e, n.itemSize, n.offset, n.normalized)
            } else {
              const t = fe(n.type, n.array);
              a = new Wi(t, n.itemSize, n.normalized)
            }
            void 0 !== n.name && (a.name = n.name), void 0 !== n.usage && a.setUsage(n.usage), void 0 !== n.gpuType && (a.gpuType = n.gpuType), s.push(a)
          }
          r.morphAttributes[c] = s
        }
      t.data.morphTargetsRelative && (r.morphTargetsRelative = !0);
      const h = t.data.groups || t.data.drawcalls || t.data.offsets;
      if (void 0 !== h)
        for (let c = 0, u = h.length; c !== u; ++c) {
          const t = h[c];
          r.addGroup(t.start, t.count, t.materialIndex)
        }
      const l = t.data.boundingSphere;
      return void 0 !== l && (r.boundingSphere = (new sr).fromJSON(l)), t.name && (r.name = t.name), t.userData && (r.userData = t.userData), r
    }
  },
  Ul = {},
  jl = class extends Kh {
    constructor(t) {
      super(t)
    }
    load(t, e, s, i) {
      const r = this,
        n = "" === this.path ? Ll.extractUrlBase(t) : this.path;
      this.resourcePath = this.resourcePath || n;
      const a = new il(this.manager);
      a.setPath(this.path), a.setRequestHeader(this.requestHeader), a.setWithCredentials(this.withCredentials), a.load(t, function(s) {
        let n = null;
        try {
          n = JSON.parse(s)
        } catch (o) {
          return void 0 !== i && i(o), void Ce("ObjectLoader: Can't parse " + t + ".", o.message)
        }
        const a = n.metadata;
        if (void 0 === a || void 0 === a.type || "geometry" === a.type.toLowerCase()) return void 0 !== i && i(new Error("THREE.ObjectLoader: Can't load " + t)), void Ce("ObjectLoader: Can't load " + t);
        r.parse(n, e)
      }, s, i)
    }
    async loadAsync(t, e) {
      const s = "" === this.path ? Ll.extractUrlBase(t) : this.path;
      this.resourcePath = this.resourcePath || s;
      const i = new il(this.manager);
      i.setPath(this.path), i.setRequestHeader(this.requestHeader), i.setWithCredentials(this.withCredentials);
      const r = await i.loadAsync(t, e);
      let n;
      try {
        n = JSON.parse(r)
      } catch (o) {
        throw new Error("THREE.ObjectLoader: Can't parse " + t + ". " + o.message)
      }
      const a = n.metadata;
      if (void 0 === a || void 0 === a.type || "geometry" === a.type.toLowerCase()) throw new Error("THREE.ObjectLoader: Can't load " + t);
      return await this.parseAsync(n)
    }
    parse(t, e) {
      const s = this.parseAnimations(t.animations),
        i = this.parseShapes(t.shapes),
        r = this.parseGeometries(t.geometries, i),
        n = this.parseImages(t.images, function() {
          void 0 !== e && e(h)
        }),
        a = this.parseTextures(t.textures, n),
        o = this.parseMaterials(t.materials, a),
        h = this.parseObject(t.object, r, o, a, s),
        l = this.parseSkeletons(t.skeletons, h);
      if (this.bindSkeletons(h, l), this.bindLightTargets(h), void 0 !== e) {
        let t = !1;
        for (const e in n)
          if (n[e].data instanceof HTMLImageElement) {
            t = !0;
            break
          }! 1 === t && e(h)
      }
      return h
    }
    async parseAsync(t) {
      const e = this.parseAnimations(t.animations),
        s = this.parseShapes(t.shapes),
        i = this.parseGeometries(t.geometries, s),
        r = await this.parseImagesAsync(t.images),
        n = this.parseTextures(t.textures, r),
        a = this.parseMaterials(t.materials, n),
        o = this.parseObject(t.object, i, a, n, e),
        h = this.parseSkeletons(t.skeletons, o);
      return this.bindSkeletons(o, h), this.bindLightTargets(o), o
    }
    static registerGeometry(t, e) {
      Ul[t] = e
    }
    parseShapes(t) {
      const e = {};
      if (void 0 !== t)
        for (let s = 0, i = t.length; s < i; s++) {
          const i = (new mo).fromJSON(t[s]);
          e[i.uuid] = i
        }
      return e
    }
    parseSkeletons(t, e) {
      const s = {},
        i = {};
      if (e.traverse(function(t) {
          t.isBone && (i[t.uuid] = t)
        }), void 0 !== t)
        for (let r = 0, n = t.length; r < n; r++) {
          const e = (new xn).fromJSON(t[r], i);
          s[e.uuid] = e
        }
      return s
    }
    parseGeometries(t, e) {
      const s = {};
      if (void 0 !== t) {
        const i = new Dl;
        for (let r = 0, n = t.length; r < n; r++) {
          let n;
          const a = t[r];
          switch (a.type) {
            case "BufferGeometry":
            case "InstancedBufferGeometry":
              n = i.parse(a);
              break;
            default:
              a.type in nh ? n = nh[a.type].fromJSON(a, e) : a.type in Ul ? n = Ul[a.type].fromJSON(a, e) : ze(`ObjectLoader: Unknown geometry type "${a.type}". Use .registerGeometry() before starting the deserialization process.`)
          }
          n.uuid = a.uuid, void 0 !== a.name && (n.name = a.name), void 0 !== a.userData && (n.userData = a.userData), s[a.uuid] = n
        }
      }
      return s
    }
    parseMaterials(t, e) {
      const s = {},
        i = {};
      if (void 0 !== t) {
        const r = new Vl;
        r.setTextures(e);
        for (let e = 0, n = t.length; e < n; e++) {
          const n = t[e];
          void 0 === s[n.uuid] && (s[n.uuid] = r.parse(n)), i[n.uuid] = s[n.uuid]
        }
      }
      return i
    }
    parseAnimations(t) {
      const e = {};
      if (void 0 !== t)
        for (let s = 0; s < t.length; s++) {
          const i = Xh.parse(t[s]);
          e[i.uuid] = i
        }
      return e
    }
    parseImages(t, e) {
      const s = this,
        i = {};
      let r;

      function n(t) {
        if ("string" == typeof t) {
          const e = t;
          return function(t) {
            return t = s.manager.resolveURL(t), s.manager.itemStart(t), r.load(t, function() {
              s.manager.itemEnd(t)
            }, void 0, function() {
              s.manager.itemError(t), s.manager.itemEnd(t)
            })
          }(/^(\/\/)|([a-z]+:(\/\/)?)/i.test(e) ? e : s.resourcePath + e)
        }
        return t.data ? {
          data: fe(t.type, t.data),
          width: t.width,
          height: t.height
        } : null
      }
      if (void 0 !== t && t.length > 0) {
        const s = new $h(e);
        r = new ol(s), r.setCrossOrigin(this.crossOrigin);
        for (let e = 0, r = t.length; e < r; e++) {
          const s = t[e],
            r = s.url;
          if (Array.isArray(r)) {
            const t = [];
            for (let e = 0, s = r.length; e < s; e++) {
              const s = n(r[e]);
              null !== s && (s instanceof HTMLImageElement ? t.push(s) : t.push(new yn(s.data, s.width, s.height)))
            }
            i[s.uuid] = new as(t)
          } else {
            const t = n(s.url);
            i[s.uuid] = new as(t)
          }
        }
      }
      return i
    }
    async parseImagesAsync(t) {
      const e = this,
        s = {};
      let i;
      async function r(t) {
        if ("string" == typeof t) {
          const s = t,
            r = /^(\/\/)|([a-z]+:(\/\/)?)/i.test(s) ? s : e.resourcePath + s;
          return await i.loadAsync(r)
        }
        return t.data ? {
          data: fe(t.type, t.data),
          width: t.width,
          height: t.height
        } : null
      }
      if (void 0 !== t && t.length > 0) {
        i = new ol(this.manager), i.setCrossOrigin(this.crossOrigin);
        for (let e = 0, i = t.length; e < i; e++) {
          const i = t[e],
            n = i.url;
          if (Array.isArray(n)) {
            const t = [];
            for (let e = 0, s = n.length; e < s; e++) {
              const s = n[e],
                i = await r(s);
              null !== i && (i instanceof HTMLImageElement ? t.push(i) : t.push(new yn(i.data, i.width, i.height)))
            }
            s[i.uuid] = new as(t)
          } else {
            const t = await r(i.url);
            s[i.uuid] = new as(t)
          }
        }
      }
      return s
    }
    parseTextures(t, e) {
      function s(t, e) {
        return "number" == typeof t ? t : (ze("ObjectLoader.parseTexture: Constant should be in numeric form.", t), e[t])
      }
      const i = {};
      if (void 0 !== t)
        for (let r = 0, n = t.length; r < n; r++) {
          const n = t[r];
          void 0 === n.image && ze('ObjectLoader: No "image" specified for', n.uuid), void 0 === e[n.image] && ze("ObjectLoader: Undefined image", n.image);
          const a = e[n.image],
            o = a.data;
          let h;
          Array.isArray(o) ? (h = new Ta, 6 === o.length && (h.needsUpdate = !0)) : (h = o && o.data ? new yn : new us, o && (h.needsUpdate = !0)), h.source = a, h.uuid = n.uuid, void 0 !== n.name && (h.name = n.name), void 0 !== n.mapping && (h.mapping = s(n.mapping, Wl)), void 0 !== n.channel && (h.channel = n.channel), void 0 !== n.offset && h.offset.fromArray(n.offset), void 0 !== n.repeat && h.repeat.fromArray(n.repeat), void 0 !== n.center && h.center.fromArray(n.center), void 0 !== n.rotation && (h.rotation = n.rotation), void 0 !== n.wrap && (h.wrapS = s(n.wrap[0], Jl), h.wrapT = s(n.wrap[1], Jl)), void 0 !== n.format && (h.format = n.format), void 0 !== n.internalFormat && (h.internalFormat = n.internalFormat), void 0 !== n.type && (h.type = n.type), void 0 !== n.colorSpace && (h.colorSpace = n.colorSpace), void 0 !== n.minFilter && (h.minFilter = s(n.minFilter, ql)), void 0 !== n.magFilter && (h.magFilter = s(n.magFilter, ql)), void 0 !== n.anisotropy && (h.anisotropy = n.anisotropy), void 0 !== n.flipY && (h.flipY = n.flipY), void 0 !== n.generateMipmaps && (h.generateMipmaps = n.generateMipmaps), void 0 !== n.premultiplyAlpha && (h.premultiplyAlpha = n.premultiplyAlpha), void 0 !== n.unpackAlignment && (h.unpackAlignment = n.unpackAlignment), void 0 !== n.compareFunction && (h.compareFunction = n.compareFunction), void 0 !== n.normalized && (h.normalized = n.normalized), void 0 !== n.userData && (h.userData = n.userData), i[n.uuid] = h
        }
      return i
    }
    parseObject(t, e, s, i, r) {
      let n, a, o;

      function h(t) {
        return void 0 === e[t] && ze("ObjectLoader: Undefined geometry", t), e[t]
      }

      function l(t) {
        if (void 0 !== t) {
          if (Array.isArray(t)) {
            const e = [];
            for (let i = 0, r = t.length; i < r; i++) {
              const r = t[i];
              void 0 === s[r] && ze("ObjectLoader: Undefined material", r), e.push(s[r])
            }
            return e
          }
          return void 0 === s[t] && ze("ObjectLoader: Undefined material", t), s[t]
        }
      }

      function c(t) {
        return void 0 === i[t] && ze("ObjectLoader: Undefined texture", t), i[t]
      }
      switch (t.type) {
        case "Scene":
          n = new ri, void 0 !== t.background && (n.background = Number.isInteger(t.background) ? new ti(t.background) : c(t.background)), void 0 !== t.environment && (n.environment = c(t.environment)), void 0 !== t.fog && ("Fog" === t.fog.type ? n.fog = new ii(t.fog.color, t.fog.near, t.fog.far) : "FogExp2" === t.fog.type && (n.fog = new si(t.fog.color, t.fog.density)), "" !== t.fog.name && (n.fog.name = t.fog.name)), void 0 !== t.backgroundBlurriness && (n.backgroundBlurriness = t.backgroundBlurriness), void 0 !== t.backgroundIntensity && (n.backgroundIntensity = t.backgroundIntensity), void 0 !== t.backgroundRotation && n.backgroundRotation.fromArray(t.backgroundRotation), void 0 !== t.environmentIntensity && (n.environmentIntensity = t.environmentIntensity), void 0 !== t.environmentRotation && n.environmentRotation.fromArray(t.environmentRotation);
          break;
        case "PerspectiveCamera":
          n = new _l(t.fov, t.aspect, t.near, t.far), void 0 !== t.focus && (n.focus = t.focus), void 0 !== t.zoom && (n.zoom = t.zoom), void 0 !== t.filmGauge && (n.filmGauge = t.filmGauge), void 0 !== t.filmOffset && (n.filmOffset = t.filmOffset), void 0 !== t.view && (n.view = Object.assign({}, t.view));
          break;
        case "OrthographicCamera":
          n = new Il(t.left, t.right, t.top, t.bottom, t.near, t.far), void 0 !== t.zoom && (n.zoom = t.zoom), void 0 !== t.view && (n.view = Object.assign({}, t.view));
          break;
        case "AmbientLight":
          n = new Ol(t.color, t.intensity);
          break;
        case "DirectionalLight":
          n = new kl(t.color, t.intensity), n.target = t.target || "";
          break;
        case "PointLight":
          n = new Cl(t.color, t.intensity, t.distance, t.decay);
          break;
        case "RectAreaLight":
          n = new Pl(t.color, t.intensity, t.width, t.height);
          break;
        case "SpotLight":
          n = new Tl(t.color, t.intensity, t.distance, t.angle, t.penumbra, t.decay), n.target = t.target || "";
          break;
        case "HemisphereLight":
          n = new dl(t.color, t.groundColor, t.intensity);
          break;
        case "LightProbe":
          const e = (new Rl).fromArray(t.sh);
          n = new El(e, t.intensity);
          break;
        case "SkinnedMesh":
          a = h(t.geometry), o = l(t.material), n = new pn(a, o), void 0 !== t.bindMode && (n.bindMode = t.bindMode), void 0 !== t.bindMatrix && n.bindMatrix.fromArray(t.bindMatrix), void 0 !== t.skeleton && (n.skeleton = t.skeleton);
          break;
        case "Mesh":
          a = h(t.geometry), o = l(t.material), n = new en(a, o);
          break;
        case "InstancedMesh":
          a = h(t.geometry), o = l(t.material);
          const s = t.instanceMatrix,
            i = t.instanceColor;
          n = new zn(a, o, t.count), n.instanceMatrix = new vn(new Float32Array(s.array), 16), void 0 !== i && (n.instanceColor = new vn(new Float32Array(i.array), i.itemSize));
          break;
        case "BatchedMesh":
          a = h(t.geometry), o = l(t.material), n = new Qn(t.maxInstanceCount, t.maxVertexCount, t.maxIndexCount, o), n.geometry = a, n.perObjectFrustumCulled = t.perObjectFrustumCulled, n.sortObjects = t.sortObjects, n._drawRanges = t.drawRanges, n._reservedRanges = t.reservedRanges, n._geometryInfo = t.geometryInfo.map(t => {
            let e = null,
              s = null;
            return void 0 !== t.boundingBox && (e = (new vi).fromJSON(t.boundingBox)), void 0 !== t.boundingSphere && (s = (new sr).fromJSON(t.boundingSphere)), {
              ...t,
              boundingBox: e,
              boundingSphere: s
            }
          }), n._instanceInfo = t.instanceInfo, n._availableInstanceIds = t._availableInstanceIds, n._availableGeometryIds = t._availableGeometryIds, n._nextIndexStart = t.nextIndexStart, n._nextVertexStart = t.nextVertexStart, n._geometryCount = t.geometryCount, n._maxInstanceCount = t.maxInstanceCount, n._maxVertexCount = t.maxVertexCount, n._maxIndexCount = t.maxIndexCount, n._geometryInitialized = t.geometryInitialized, n._matricesTexture = c(t.matricesTexture.uuid), n._indirectTexture = c(t.indirectTexture.uuid), void 0 !== t.colorsTexture && (n._colorsTexture = c(t.colorsTexture.uuid)), void 0 !== t.boundingSphere && (n.boundingSphere = (new sr).fromJSON(t.boundingSphere)), void 0 !== t.boundingBox && (n.boundingBox = (new vi).fromJSON(t.boundingBox));
          break;
        case "LOD":
          n = new Vr;
          break;
        case "Line":
          n = new oa(h(t.geometry), l(t.material));
          break;
        case "LineLoop":
          n = new da(h(t.geometry), l(t.material));
          break;
        case "LineSegments":
          n = new ua(h(t.geometry), l(t.material));
          break;
        case "PointCloud":
        case "Points":
          n = new xa(h(t.geometry), l(t.material));
          break;
        case "Sprite":
          n = new Pr(l(t.material));
          break;
        case "Group":
          n = new Xs;
          break;
        case "Bone":
          n = new mn;
          break;
        default:
          n = new Hs
      }
      if (n.uuid = t.uuid, void 0 !== t.name && (n.name = t.name), void 0 !== t.matrix ? (n.matrix.fromArray(t.matrix), void 0 !== t.matrixAutoUpdate && (n.matrixAutoUpdate = t.matrixAutoUpdate), n.matrixAutoUpdate && n.matrix.decompose(n.position, n.quaternion, n.scale)) : (void 0 !== t.position && n.position.fromArray(t.position), void 0 !== t.rotation && n.rotation.fromArray(t.rotation), void 0 !== t.quaternion && n.quaternion.fromArray(t.quaternion), void 0 !== t.scale && n.scale.fromArray(t.scale)), void 0 !== t.up && n.up.fromArray(t.up), void 0 !== t.pivot && (n.pivot = (new He).fromArray(t.pivot)), void 0 !== t.morphTargetDictionary && (n.morphTargetDictionary = Object.assign({}, t.morphTargetDictionary)), void 0 !== t.morphTargetInfluences && (n.morphTargetInfluences = t.morphTargetInfluences.slice()), void 0 !== t.castShadow && (n.castShadow = t.castShadow), void 0 !== t.receiveShadow && (n.receiveShadow = t.receiveShadow), t.shadow && (void 0 !== t.shadow.intensity && (n.shadow.intensity = t.shadow.intensity), void 0 !== t.shadow.bias && (n.shadow.bias = t.shadow.bias), void 0 !== t.shadow.normalBias && (n.shadow.normalBias = t.shadow.normalBias), void 0 !== t.shadow.radius && (n.shadow.radius = t.shadow.radius), void 0 !== t.shadow.blurSamples && (n.shadow.blurSamples = t.shadow.blurSamples), void 0 !== t.shadow.focus && (n.shadow.focus = t.shadow.focus), void 0 !== t.shadow.aspect && (n.shadow.aspect = t.shadow.aspect), void 0 !== t.shadow.mapSize && n.shadow.mapSize.fromArray(t.shadow.mapSize), void 0 !== t.shadow.camera && (n.shadow.camera = this.parseObject(t.shadow.camera))), void 0 !== t.visible && (n.visible = t.visible), void 0 !== t.frustumCulled && (n.frustumCulled = t.frustumCulled), void 0 !== t.renderOrder && (n.renderOrder = t.renderOrder), void 0 !== t.static && (n.static = t.static), void 0 !== t.userData && (n.userData = t.userData), void 0 !== t.layers && (n.layers.mask = t.layers), void 0 !== t.children) {
        const a = t.children;
        for (let t = 0; t < a.length; t++) n.add(this.parseObject(a[t], e, s, i, r))
      }
      if (void 0 !== t.animations) {
        const e = t.animations;
        for (let t = 0; t < e.length; t++) n.animations.push(r[e[t]])
      }
      if ("LOD" === t.type) {
        void 0 !== t.autoUpdate && (n.autoUpdate = t.autoUpdate);
        const e = t.levels;
        for (let t = 0; t < e.length; t++) {
          const s = e[t],
            i = n.getObjectByProperty("uuid", s.object);
          void 0 !== i && n.addLevel(i, s.distance, s.hysteresis)
        }
      }
      return n
    }
    bindSkeletons(t, e) {
      0 !== Object.keys(e).length && t.traverse(function(t) {
        if (!0 === t.isSkinnedMesh && void 0 !== t.skeleton) {
          const s = e[t.skeleton];
          void 0 === s ? ze("ObjectLoader: No skeleton found with UUID:", t.skeleton) : t.bind(s, t.bindMatrix)
        }
      })
    }
    bindLightTargets(t) {
      t.traverse(function(e) {
        if (e.isDirectionalLight || e.isSpotLight) {
          const s = t.getObjectByProperty("uuid", e.target);
          e.target = void 0 !== s ? s : new Hs
        }
      })
    }
  },
  Wl = {
    UVMapping: 300,
    CubeReflectionMapping: 301,
    CubeRefractionMapping: 302,
    EquirectangularReflectionMapping: 303,
    EquirectangularRefractionMapping: 304,
    CubeUVReflectionMapping: 306
  },
  Jl = {
    RepeatWrapping: o,
    ClampToEdgeWrapping: h,
    MirroredRepeatWrapping: l
  },
  ql = {
    NearestFilter: c,
    NearestMipmapNearestFilter: 1004,
    NearestMipmapLinearFilter: 1005,
    LinearFilter: y,
    LinearMipmapNearestFilter: 1007,
    LinearMipmapLinearFilter: x
  },
  Hl = new WeakMap,
  Xl = class extends Kh {
    constructor(t) {
      super(t), this.isImageBitmapLoader = !0, "undefined" == typeof createImageBitmap && ze("ImageBitmapLoader: createImageBitmap() not supported."), "undefined" == typeof fetch && ze("ImageBitmapLoader: fetch() not supported."), this.options = {
        premultiplyAlpha: "none"
      }, this._abortController = new AbortController
    }
    setOptions(t) {
      return this.options = t, this
    }
    load(t, e, s, i) {
      void 0 === t && (t = ""), void 0 !== this.path && (t = this.path + t), t = this.manager.resolveURL(t);
      const r = this,
        n = Gh.get(`image-bitmap:${t}`);
      if (void 0 !== n) return r.manager.itemStart(t), n.then ? void n.then(s => {
        !0 === Hl.has(n) ? (i && i(Hl.get(n)), r.manager.itemError(t), r.manager.itemEnd(t)) : (e && e(s), r.manager.itemEnd(t))
      }) : void setTimeout(function() {
        e && e(n), r.manager.itemEnd(t)
      }, 0);
      const a = {};
      a.credentials = "anonymous" === this.crossOrigin ? "same-origin" : "include", a.headers = this.requestHeader, a.signal = "function" == typeof AbortSignal.any ? AbortSignal.any([this._abortController.signal, this.manager.abortController.signal]) : this._abortController.signal;
      const o = fetch(t, a).then(function(t) {
        return t.blob()
      }).then(function(t) {
        return createImageBitmap(t, Object.assign({}, r.options, {
          colorSpaceConversion: "none"
        }))
      }).then(function(s) {
        return Gh.add(`image-bitmap:${t}`, s), e && e(s), r.manager.itemEnd(t), s
      }).catch(function(e) {
        i && i(e), Hl.set(o, e), Gh.remove(`image-bitmap:${t}`), r.manager.itemError(t), r.manager.itemEnd(t)
      });
      Gh.add(`image-bitmap:${t}`, o), r.manager.itemStart(t)
    }
    abort() {
      return this._abortController.abort(), this._abortController = new AbortController, this
    }
  },
  Yl = class {
    static getContext() {
      return void 0 === tl && (tl = new(window.AudioContext || window.webkitAudioContext)), tl
    }
    static setContext(t) {
      tl = t
    }
  },
  Gl = class extends Kh {
    constructor(t) {
      super(t)
    }
    load(t, e, s, i) {
      const r = this,
        n = new il(this.manager);

      function a(e) {
        i ? i(e) : Ce(e), r.manager.itemError(t)
      }
      n.setResponseType("arraybuffer"), n.setPath(this.path), n.setRequestHeader(this.requestHeader), n.setWithCredentials(this.withCredentials), n.load(t, function(s) {
        try {
          const i = s.slice(0),
            n = Yl.getContext(),
            o = t + "#decode";
          r.manager.itemStart(o), n.decodeAudioData(i, function(t) {
            e(t), r.manager.itemEnd(o)
          }).catch(function(t) {
            a(t), r.manager.itemEnd(o)
          })
        } catch (i) {
          a(i)
        }
      }, s, i)
    }
  },
  Zl = new vs,
  $l = new vs,
  Ql = new vs,
  Kl = class {
    constructor() {
      this.type = "StereoCamera", this.aspect = 1, this.eyeSep = .064, this.cameraL = new _l, this.cameraL.layers.enable(1), this.cameraL.matrixAutoUpdate = !1, this.cameraR = new _l, this.cameraR.layers.enable(2), this.cameraR.matrixAutoUpdate = !1, this._cache = {
        focus: null,
        fov: null,
        aspect: null,
        near: null,
        far: null,
        zoom: null,
        eyeSep: null
      }
    }
    update(t) {
      const e = this._cache;
      if (e.focus !== t.focus || e.fov !== t.fov || e.aspect !== t.aspect * this.aspect || e.near !== t.near || e.far !== t.far || e.zoom !== t.zoom || e.eyeSep !== this.eyeSep) {
        e.focus = t.focus, e.fov = t.fov, e.aspect = t.aspect * this.aspect, e.near = t.near, e.far = t.far, e.zoom = t.zoom, e.eyeSep = this.eyeSep, Ql.copy(t.projectionMatrix);
        const s = e.eyeSep / 2,
          i = s * e.near / e.focus,
          r = e.near * Math.tan(Ee * e.fov * .5) / e.zoom;
        let n, a;
        $l.elements[12] = -s, Zl.elements[12] = s, n = -r * e.aspect + i, a = r * e.aspect + i, Ql.elements[0] = 2 * e.near / (a - n), Ql.elements[8] = (a + n) / (a - n), this.cameraL.projectionMatrix.copy(Ql), n = -r * e.aspect - i, a = r * e.aspect - i, Ql.elements[0] = 2 * e.near / (a - n), Ql.elements[8] = (a + n) / (a - n), this.cameraR.projectionMatrix.copy(Ql)
      }
      this.cameraL.matrix.copy(t.matrixWorld).multiply($l), this.cameraL.matrixWorldNeedsUpdate = !0, this.cameraR.matrix.copy(t.matrixWorld).multiply(Zl), this.cameraR.matrixWorldNeedsUpdate = !0
    }
  },
  tc = -90,
  ec = class extends Hs {
    constructor(t, e, s) {
      super(), this.type = "CubeCamera", this.renderTarget = s, this.coordinateSystem = null, this.activeMipmapLevel = 0;
      const i = new _l(tc, 1, t, e);
      i.layers = this.layers, this.add(i);
      const r = new _l(tc, 1, t, e);
      r.layers = this.layers, this.add(r);
      const n = new _l(tc, 1, t, e);
      n.layers = this.layers, this.add(n);
      const a = new _l(tc, 1, t, e);
      a.layers = this.layers, this.add(a);
      const o = new _l(tc, 1, t, e);
      o.layers = this.layers, this.add(o);
      const h = new _l(tc, 1, t, e);
      h.layers = this.layers, this.add(h)
    }
    updateCoordinateSystem() {
      const t = this.coordinateSystem,
        e = this.children.concat(),
        [s, i, r, n, a, o] = e;
      for (const h of e) this.remove(h);
      if (2e3 === t) s.up.set(0, 1, 0), s.lookAt(1, 0, 0), i.up.set(0, 1, 0), i.lookAt(-1, 0, 0), r.up.set(0, 0, -1), r.lookAt(0, 1, 0), n.up.set(0, 0, 1), n.lookAt(0, -1, 0), a.up.set(0, 1, 0), a.lookAt(0, 0, 1), o.up.set(0, 1, 0), o.lookAt(0, 0, -1);
      else {
        if (2001 !== t) throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: " + t);
        s.up.set(0, -1, 0), s.lookAt(-1, 0, 0), i.up.set(0, -1, 0), i.lookAt(1, 0, 0), r.up.set(0, 0, 1), r.lookAt(0, 1, 0), n.up.set(0, 0, -1), n.lookAt(0, -1, 0), a.up.set(0, -1, 0), a.lookAt(0, 0, 1), o.up.set(0, -1, 0), o.lookAt(0, 0, -1)
      }
      for (const h of e) this.add(h), h.updateMatrixWorld()
    }
    update(t, e) {
      null === this.parent && this.updateMatrixWorld();
      const {
        renderTarget: s,
        activeMipmapLevel: i
      } = this;
      this.coordinateSystem !== t.coordinateSystem && (this.coordinateSystem = t.coordinateSystem, this.updateCoordinateSystem());
      const [r, n, a, o, h, l] = this.children, c = t.getRenderTarget(), u = t.getActiveCubeFace(), d = t.getActiveMipmapLevel(), p = t.xr.enabled;
      t.xr.enabled = !1;
      const m = s.texture.generateMipmaps;
      s.texture.generateMipmaps = !1;
      let y = !1;
      y = !0 === t.isWebGLRenderer ? t.state.buffers.depth.getReversed() : t.reversedDepthBuffer, t.setRenderTarget(s, 0, i), y && !1 === t.autoClear && t.clearDepth(), t.render(e, r), t.setRenderTarget(s, 1, i), y && !1 === t.autoClear && t.clearDepth(), t.render(e, n), t.setRenderTarget(s, 2, i), y && !1 === t.autoClear && t.clearDepth(), t.render(e, a), t.setRenderTarget(s, 3, i), y && !1 === t.autoClear && t.clearDepth(), t.render(e, o), t.setRenderTarget(s, 4, i), y && !1 === t.autoClear && t.clearDepth(), t.render(e, h), s.texture.generateMipmaps = m, t.setRenderTarget(s, 5, i), y && !1 === t.autoClear && t.clearDepth(), t.render(e, l), t.setRenderTarget(c, u, d), t.xr.enabled = p, s.texture.needsPMREMUpdate = !0
    }
  },
  sc = class extends _l {
    constructor(t = []) {
      super(), this.isArrayCamera = !0, this.isMultiViewCamera = !1, this.cameras = t
    }
  },
  ic = class {
    constructor() {
      this._previousTime = 0, this._currentTime = 0, this._startTime = performance.now(), this._delta = 0, this._elapsed = 0, this._timescale = 1, this._document = null, this._pageVisibilityHandler = null
    }
    connect(t) {
      this._document = t, void 0 !== t.hidden && (this._pageVisibilityHandler = rc.bind(this), t.addEventListener("visibilitychange", this._pageVisibilityHandler, !1))
    }
    disconnect() {
      null !== this._pageVisibilityHandler && (this._document.removeEventListener("visibilitychange", this._pageVisibilityHandler), this._pageVisibilityHandler = null), this._document = null
    }
    getDelta() {
      return this._delta / 1e3
    }
    getElapsed() {
      return this._elapsed / 1e3
    }
    getTimescale() {
      return this._timescale
    }
    setTimescale(t) {
      return this._timescale = t, this
    }
    reset() {
      return this._currentTime = performance.now() - this._startTime, this
    }
    dispose() {
      this.disconnect()
    }
    update(t) {
      return null !== this._pageVisibilityHandler && !0 === this._document.hidden ? this._delta = 0 : (this._previousTime = this._currentTime, this._currentTime = (void 0 !== t ? t : performance.now()) - this._startTime, this._delta = (this._currentTime - this._previousTime) * this._timescale, this._elapsed += this._delta), this
    }
  };

function rc() {
  !1 === this._document.hidden && this.reset()
}
var nc = new He,
  ac = new qe,
  oc = new He,
  hc = new He,
  lc = new He,
  cc = class extends Hs {
    constructor() {
      super(), this.type = "AudioListener", this.context = Yl.getContext(), this.gain = this.context.createGain(), this.gain.connect(this.context.destination), this.filter = null, this.timeDelta = 0, this._timer = new ic
    }
    getInput() {
      return this.gain
    }
    removeFilter() {
      return null !== this.filter && (this.gain.disconnect(this.filter), this.filter.disconnect(this.context.destination), this.gain.connect(this.context.destination), this.filter = null), this
    }
    getFilter() {
      return this.filter
    }
    setFilter(t) {
      return null !== this.filter ? (this.gain.disconnect(this.filter), this.filter.disconnect(this.context.destination)) : this.gain.disconnect(this.context.destination), this.filter = t, this.gain.connect(this.filter), this.filter.connect(this.context.destination), this
    }
    getMasterVolume() {
      return this.gain.gain.value
    }
    setMasterVolume(t) {
      return this.gain.gain.setTargetAtTime(t, this.context.currentTime, .01), this
    }
    updateMatrixWorld(t) {
      super.updateMatrixWorld(t), this._timer.update();
      const e = this.context.listener;
      if (this.timeDelta = this._timer.getDelta(), this.matrixWorld.decompose(nc, ac, oc), hc.set(0, 0, -1).applyQuaternion(ac), lc.set(0, 1, 0).applyQuaternion(ac), e.positionX) {
        const t = this.context.currentTime + this.timeDelta;
        e.positionX.linearRampToValueAtTime(nc.x, t), e.positionY.linearRampToValueAtTime(nc.y, t), e.positionZ.linearRampToValueAtTime(nc.z, t), e.forwardX.linearRampToValueAtTime(hc.x, t), e.forwardY.linearRampToValueAtTime(hc.y, t), e.forwardZ.linearRampToValueAtTime(hc.z, t), e.upX.linearRampToValueAtTime(lc.x, t), e.upY.linearRampToValueAtTime(lc.y, t), e.upZ.linearRampToValueAtTime(lc.z, t)
      } else e.setPosition(nc.x, nc.y, nc.z), e.setOrientation(hc.x, hc.y, hc.z, lc.x, lc.y, lc.z)
    }
  },
  uc = class extends Hs {
    constructor(t) {
      super(), this.type = "Audio", this.listener = t, this.context = t.context, this.gain = this.context.createGain(), this.gain.connect(t.getInput()), this.autoplay = !1, this.buffer = null, this.detune = 0, this.loop = !1, this.loopStart = 0, this.loopEnd = 0, this.offset = 0, this.duration = void 0, this.playbackRate = 1, this.isPlaying = !1, this.hasPlaybackControl = !0, this.source = null, this.sourceType = "empty", this._startedAt = 0, this._progress = 0, this._connected = !1, this.filters = []
    }
    getOutput() {
      return this.gain
    }
    setNodeSource(t) {
      return this.hasPlaybackControl = !1, this.sourceType = "audioNode", this.source = t, this.connect(), this
    }
    setMediaElementSource(t) {
      return this.hasPlaybackControl = !1, this.sourceType = "mediaNode", this.source = this.context.createMediaElementSource(t), this.connect(), this
    }
    setMediaStreamSource(t) {
      return this.hasPlaybackControl = !1, this.sourceType = "mediaStreamNode", this.source = this.context.createMediaStreamSource(t), this.connect(), this
    }
    setBuffer(t) {
      return this.buffer = t, this.sourceType = "buffer", this.autoplay && this.play(), this
    }
    play(t = 0) {
      if (!0 === this.isPlaying) return void ze("Audio: Audio is already playing.");
      if (!1 === this.hasPlaybackControl) return void ze("Audio: this Audio has no playback control.");
      this._startedAt = this.context.currentTime + t;
      const e = this.context.createBufferSource();
      return e.buffer = this.buffer, e.loop = this.loop, e.loopStart = this.loopStart, e.loopEnd = this.loopEnd, e.onended = this.onEnded.bind(this), e.start(this._startedAt, this._progress + this.offset, this.duration), this.isPlaying = !0, this.source = e, this.setDetune(this.detune), this.setPlaybackRate(this.playbackRate), this.connect()
    }
    pause() {
      if (!1 !== this.hasPlaybackControl) return !0 === this.isPlaying && (this._progress += Math.max(this.context.currentTime - this._startedAt, 0) * this.playbackRate, !0 === this.loop && (this._progress = this._progress % (this.duration || this.buffer.duration)), this.source.stop(), this.source.onended = null, this.isPlaying = !1), this;
      ze("Audio: this Audio has no playback control.")
    }
    stop(t = 0) {
      if (!1 !== this.hasPlaybackControl) return this._progress = 0, null !== this.source && (this.source.stop(this.context.currentTime + t), this.source.onended = null), this.isPlaying = !1, this;
      ze("Audio: this Audio has no playback control.")
    }
    connect() {
      if (this.filters.length > 0) {
        this.source.connect(this.filters[0]);
        for (let t = 1, e = this.filters.length; t < e; t++) this.filters[t - 1].connect(this.filters[t]);
        this.filters[this.filters.length - 1].connect(this.getOutput())
      } else this.source.connect(this.getOutput());
      return this._connected = !0, this
    }
    disconnect() {
      if (!1 !== this._connected) {
        if (this.filters.length > 0) {
          this.source.disconnect(this.filters[0]);
          for (let t = 1, e = this.filters.length; t < e; t++) this.filters[t - 1].disconnect(this.filters[t]);
          this.filters[this.filters.length - 1].disconnect(this.getOutput())
        } else this.source.disconnect(this.getOutput());
        return this._connected = !1, this
      }
    }
    getFilters() {
      return this.filters
    }
    setFilters(t) {
      return t || (t = []), !0 === this._connected ? (this.disconnect(), this.filters = t.slice(), this.connect()) : this.filters = t.slice(), this
    }
    setDetune(t) {
      return this.detune = t, !0 === this.isPlaying && void 0 !== this.source.detune && this.source.detune.setTargetAtTime(this.detune, this.context.currentTime, .01), this
    }
    getDetune() {
      return this.detune
    }
    getFilter() {
      return this.getFilters()[0]
    }
    setFilter(t) {
      return this.setFilters(t ? [t] : [])
    }
    setPlaybackRate(t) {
      if (!1 !== this.hasPlaybackControl) return this.playbackRate = t, !0 === this.isPlaying && this.source.playbackRate.setTargetAtTime(this.playbackRate, this.context.currentTime, .01), this;
      ze("Audio: this Audio has no playback control.")
    }
    getPlaybackRate() {
      return this.playbackRate
    }
    onEnded() {
      this.isPlaying = !1, this._progress = 0
    }
    getLoop() {
      return !1 === this.hasPlaybackControl ? (ze("Audio: this Audio has no playback control."), !1) : this.loop
    }
    setLoop(t) {
      if (!1 !== this.hasPlaybackControl) return this.loop = t, !0 === this.isPlaying && (this.source.loop = this.loop), this;
      ze("Audio: this Audio has no playback control.")
    }
    setLoopStart(t) {
      return this.loopStart = t, this
    }
    setLoopEnd(t) {
      return this.loopEnd = t, this
    }
    getVolume() {
      return this.gain.gain.value
    }
    setVolume(t) {
      return this.gain.gain.setTargetAtTime(t, this.context.currentTime, .01), this
    }
    copy(t, e) {
      return super.copy(t, e), "buffer" !== t.sourceType ? (ze("Audio: Audio source type cannot be copied."), this) : (this.autoplay = t.autoplay, this.buffer = t.buffer, this.detune = t.detune, this.loop = t.loop, this.loopStart = t.loopStart, this.loopEnd = t.loopEnd, this.offset = t.offset, this.duration = t.duration, this.playbackRate = t.playbackRate, this.hasPlaybackControl = t.hasPlaybackControl, this.sourceType = t.sourceType, this.filters = t.filters.slice(), this)
    }
    clone(t) {
      return new this.constructor(this.listener).copy(this, t)
    }
  },
  dc = new He,
  pc = new qe,
  mc = new He,
  yc = new He,
  gc = class extends uc {
    constructor(t) {
      super(t), this.panner = this.context.createPanner(), this.panner.panningModel = "HRTF", this.panner.connect(this.gain)
    }
    connect() {
      return super.connect(), this.panner.connect(this.gain), this
    }
    disconnect() {
      return super.disconnect(), this.panner.disconnect(this.gain), this
    }
    getOutput() {
      return this.panner
    }
    getRefDistance() {
      return this.panner.refDistance
    }
    setRefDistance(t) {
      return this.panner.refDistance = t, this
    }
    getRolloffFactor() {
      return this.panner.rolloffFactor
    }
    setRolloffFactor(t) {
      return this.panner.rolloffFactor = t, this
    }
    getDistanceModel() {
      return this.panner.distanceModel
    }
    setDistanceModel(t) {
      return this.panner.distanceModel = t, this
    }
    getMaxDistance() {
      return this.panner.maxDistance
    }
    setMaxDistance(t) {
      return this.panner.maxDistance = t, this
    }
    setDirectionalCone(t, e, s) {
      return this.panner.coneInnerAngle = t, this.panner.coneOuterAngle = e, this.panner.coneOuterGain = s, this
    }
    updateMatrixWorld(t) {
      if (super.updateMatrixWorld(t), !0 === this.hasPlaybackControl && !1 === this.isPlaying) return;
      this.matrixWorld.decompose(dc, pc, mc), yc.set(0, 0, 1).applyQuaternion(pc);
      const e = this.panner;
      if (e.positionX) {
        const t = this.context.currentTime + this.listener.timeDelta;
        e.positionX.linearRampToValueAtTime(dc.x, t), e.positionY.linearRampToValueAtTime(dc.y, t), e.positionZ.linearRampToValueAtTime(dc.z, t), e.orientationX.linearRampToValueAtTime(yc.x, t), e.orientationY.linearRampToValueAtTime(yc.y, t), e.orientationZ.linearRampToValueAtTime(yc.z, t)
      } else e.setPosition(dc.x, dc.y, dc.z), e.setOrientation(yc.x, yc.y, yc.z)
    }
  },
  fc = class {
    constructor(t, e = 2048) {
      this.analyser = t.context.createAnalyser(), this.analyser.fftSize = e, this.data = new Uint8Array(this.analyser.frequencyBinCount), t.getOutput().connect(this.analyser)
    }
    getFrequencyData() {
      return this.analyser.getByteFrequencyData(this.data), this.data
    }
    getAverageFrequency() {
      let t = 0;
      const e = this.getFrequencyData();
      for (let s = 0; s < e.length; s++) t += e[s];
      return t / e.length
    }
  },
  xc = class {
    constructor(t, e, s) {
      let i, r, n;
      switch (this.binding = t, this.valueSize = s, e) {
        case "quaternion":
          i = this._slerp, r = this._slerpAdditive, n = this._setAdditiveIdentityQuaternion, this.buffer = new Float64Array(6 * s), this._workIndex = 5;
          break;
        case "string":
        case "bool":
          i = this._select, r = this._select, n = this._setAdditiveIdentityOther, this.buffer = new Array(5 * s);
          break;
        default:
          i = this._lerp, r = this._lerpAdditive, n = this._setAdditiveIdentityNumeric, this.buffer = new Float64Array(5 * s)
      }
      this._mixBufferRegion = i, this._mixBufferRegionAdditive = r, this._setIdentity = n, this._origIndex = 3, this._addIndex = 4, this.cumulativeWeight = 0, this.cumulativeWeightAdditive = 0, this.useCount = 0, this.referenceCount = 0
    }
    accumulate(t, e) {
      const s = this.buffer,
        i = this.valueSize,
        r = t * i + i;
      let n = this.cumulativeWeight;
      if (0 === n) {
        for (let t = 0; t !== i; ++t) s[r + t] = s[t];
        n = e
      } else n += e, this._mixBufferRegion(s, r, 0, e / n, i);
      this.cumulativeWeight = n
    }
    accumulateAdditive(t) {
      const e = this.buffer,
        s = this.valueSize,
        i = s * this._addIndex;
      0 === this.cumulativeWeightAdditive && this._setIdentity(), this._mixBufferRegionAdditive(e, i, 0, t, s), this.cumulativeWeightAdditive += t
    }
    apply(t) {
      const e = this.valueSize,
        s = this.buffer,
        i = t * e + e,
        r = this.cumulativeWeight,
        n = this.cumulativeWeightAdditive,
        a = this.binding;
      this.cumulativeWeight = 0, this.cumulativeWeightAdditive = 0, r < 1 && this._mixBufferRegion(s, i, e * this._origIndex, 1 - r, e), n > 0 && this._mixBufferRegionAdditive(s, i, this._addIndex * e, 1, e);
      for (let o = e, h = e + e; o !== h; ++o)
        if (s[o] !== s[o + e]) {
          a.setValue(s, i);
          break
        }
    }
    saveOriginalState() {
      const t = this.buffer,
        e = this.valueSize,
        s = e * this._origIndex;
      this.binding.getValue(t, s);
      for (let i = e, r = s; i !== r; ++i) t[i] = t[s + i % e];
      this._setIdentity(), this.cumulativeWeight = 0, this.cumulativeWeightAdditive = 0
    }
    restoreOriginalState() {
      this.binding.setValue(this.buffer, 3 * this.valueSize)
    }
    _setAdditiveIdentityNumeric() {
      const t = this._addIndex * this.valueSize,
        e = t + this.valueSize;
      for (let s = t; s < e; s++) this.buffer[s] = 0
    }
    _setAdditiveIdentityQuaternion() {
      this._setAdditiveIdentityNumeric(), this.buffer[this._addIndex * this.valueSize + 3] = 1
    }
    _setAdditiveIdentityOther() {
      const t = this._origIndex * this.valueSize,
        e = this._addIndex * this.valueSize;
      for (let s = 0; s < this.valueSize; s++) this.buffer[e + s] = this.buffer[t + s]
    }
    _select(t, e, s, i, r) {
      if (i >= .5)
        for (let n = 0; n !== r; ++n) t[e + n] = t[s + n]
    }
    _slerp(t, e, s, i) {
      qe.slerpFlat(t, e, t, e, t, s, i)
    }
    _slerpAdditive(t, e, s, i, r) {
      const n = this._workIndex * r;
      qe.multiplyQuaternionsFlat(t, n, t, e, t, s), qe.slerpFlat(t, e, t, e, t, n, i)
    }
    _lerp(t, e, s, i, r) {
      const n = 1 - i;
      for (let a = 0; a !== r; ++a) {
        const r = e + a;
        t[r] = t[r] * n + t[s + a] * i
      }
    }
    _lerpAdditive(t, e, s, i, r) {
      for (let n = 0; n !== r; ++n) {
        const r = e + n;
        t[r] = t[r] + t[s + n] * i
      }
    }
  },
  vc = new RegExp("[\\[\\]\\.:\\/]", "g"),
  bc = "[^\\[\\]\\.:\\/]",
  wc = "[^" + "\\[\\]\\.:\\/".replace("\\.", "") + "]",
  Mc = new RegExp("^" + /((?:WC+[\/:])*)/.source.replace("WC", bc) + /(WCOD+)?/.source.replace("WCOD", wc) + /(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC", bc) + /\.(WC+)(?:\[(.+)\])?/.source.replace("WC", bc) + "$"),
  Sc = ["material", "materials", "bones", "map"],
  _c = class t {
    constructor(e, s, i) {
      this.path = s, this.parsedPath = i || t.parseTrackName(s), this.node = t.findNode(e, this.parsedPath.nodeName), this.rootNode = e, this.getValue = this._getValue_unbound, this.setValue = this._setValue_unbound
    }
    static create(e, s, i) {
      return e && e.isAnimationObjectGroup ? new t.Composite(e, s, i) : new t(e, s, i)
    }
    static sanitizeNodeName(t) {
      return t.replace(/\s/g, "_").replace(vc, "")
    }
    static parseTrackName(t) {
      const e = Mc.exec(t);
      if (null === e) throw new Error("THREE.PropertyBinding: Cannot parse trackName: " + t);
      const s = {
          nodeName: e[2],
          objectName: e[3],
          objectIndex: e[4],
          propertyName: e[5],
          propertyIndex: e[6]
        },
        i = s.nodeName && s.nodeName.lastIndexOf(".");
      if (void 0 !== i && -1 !== i) {
        const t = s.nodeName.substring(i + 1); - 1 !== Sc.indexOf(t) && (s.nodeName = s.nodeName.substring(0, i), s.objectName = t)
      }
      if (null === s.propertyName || 0 === s.propertyName.length) throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: " + t);
      return s
    }
    static findNode(t, e) {
      if (void 0 === e || "" === e || "." === e || -1 === e || e === t.name || e === t.uuid) return t;
      if (t.skeleton) {
        const s = t.skeleton.getBoneByName(e);
        if (void 0 !== s) return s
      }
      if (t.children) {
        const s = function(t) {
            for (let i = 0; i < t.length; i++) {
              const r = t[i];
              if (r.name === e || r.uuid === e) return r;
              const n = s(r.children);
              if (n) return n
            }
            return null
          },
          i = s(t.children);
        if (i) return i
      }
      return null
    }
    _getValue_unavailable() {}
    _setValue_unavailable() {}
    _getValue_direct(t, e) {
      t[e] = this.targetObject[this.propertyName]
    }
    _getValue_array(t, e) {
      const s = this.resolvedProperty;
      for (let i = 0, r = s.length; i !== r; ++i) t[e++] = s[i]
    }
    _getValue_arrayElement(t, e) {
      t[e] = this.resolvedProperty[this.propertyIndex]
    }
    _getValue_toArray(t, e) {
      this.resolvedProperty.toArray(t, e)
    }
    _setValue_direct(t, e) {
      this.targetObject[this.propertyName] = t[e]
    }
    _setValue_direct_setNeedsUpdate(t, e) {
      this.targetObject[this.propertyName] = t[e], this.targetObject.needsUpdate = !0
    }
    _setValue_direct_setMatrixWorldNeedsUpdate(t, e) {
      this.targetObject[this.propertyName] = t[e], this.targetObject.matrixWorldNeedsUpdate = !0
    }
    _setValue_array(t, e) {
      const s = this.resolvedProperty;
      for (let i = 0, r = s.length; i !== r; ++i) s[i] = t[e++]
    }
    _setValue_array_setNeedsUpdate(t, e) {
      const s = this.resolvedProperty;
      for (let i = 0, r = s.length; i !== r; ++i) s[i] = t[e++];
      this.targetObject.needsUpdate = !0
    }
    _setValue_array_setMatrixWorldNeedsUpdate(t, e) {
      const s = this.resolvedProperty;
      for (let i = 0, r = s.length; i !== r; ++i) s[i] = t[e++];
      this.targetObject.matrixWorldNeedsUpdate = !0
    }
    _setValue_arrayElement(t, e) {
      this.resolvedProperty[this.propertyIndex] = t[e]
    }
    _setValue_arrayElement_setNeedsUpdate(t, e) {
      this.resolvedProperty[this.propertyIndex] = t[e], this.targetObject.needsUpdate = !0
    }
    _setValue_arrayElement_setMatrixWorldNeedsUpdate(t, e) {
      this.resolvedProperty[this.propertyIndex] = t[e], this.targetObject.matrixWorldNeedsUpdate = !0
    }
    _setValue_fromArray(t, e) {
      this.resolvedProperty.fromArray(t, e)
    }
    _setValue_fromArray_setNeedsUpdate(t, e) {
      this.resolvedProperty.fromArray(t, e), this.targetObject.needsUpdate = !0
    }
    _setValue_fromArray_setMatrixWorldNeedsUpdate(t, e) {
      this.resolvedProperty.fromArray(t, e), this.targetObject.matrixWorldNeedsUpdate = !0
    }
    _getValue_unbound(t, e) {
      this.bind(), this.getValue(t, e)
    }
    _setValue_unbound(t, e) {
      this.bind(), this.setValue(t, e)
    }
    bind() {
      let e = this.node;
      const s = this.parsedPath,
        i = s.objectName,
        r = s.propertyName;
      let n = s.propertyIndex;
      if (e || (e = t.findNode(this.rootNode, s.nodeName), this.node = e), this.getValue = this._getValue_unavailable, this.setValue = this._setValue_unavailable, !e) return void ze("PropertyBinding: No target node found for track: " + this.path + ".");
      if (i) {
        let t = s.objectIndex;
        switch (i) {
          case "materials":
            if (!e.material) return void Ce("PropertyBinding: Can not bind to material as node does not have a material.", this);
            if (!e.material.materials) return void Ce("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.", this);
            e = e.material.materials;
            break;
          case "bones":
            if (!e.skeleton) return void Ce("PropertyBinding: Can not bind to bones as node does not have a skeleton.", this);
            e = e.skeleton.bones;
            for (let s = 0; s < e.length; s++)
              if (e[s].name === t) {
                t = s;
                break
              } break;
          case "map":
            if ("map" in e) {
              e = e.map;
              break
            }
            if (!e.material) return void Ce("PropertyBinding: Can not bind to material as node does not have a material.", this);
            if (!e.material.map) return void Ce("PropertyBinding: Can not bind to material.map as node.material does not have a map.", this);
            e = e.material.map;
            break;
          default:
            if (void 0 === e[i]) return void Ce("PropertyBinding: Can not bind to objectName of node undefined.", this);
            e = e[i]
        }
        if (void 0 !== t) {
          if (void 0 === e[t]) return void Ce("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.", this, e);
          e = e[t]
        }
      }
      const a = e[r];
      if (void 0 === a) return void Ce("PropertyBinding: Trying to update property for track: " + s.nodeName + "." + r + " but it wasn't found.", e);
      let o = this.Versioning.None;
      this.targetObject = e, !0 === e.isMaterial ? o = this.Versioning.NeedsUpdate : !0 === e.isObject3D && (o = this.Versioning.MatrixWorldNeedsUpdate);
      let h = this.BindingType.Direct;
      if (void 0 !== n) {
        if ("morphTargetInfluences" === r) {
          if (!e.geometry) return void Ce("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.", this);
          if (!e.geometry.morphAttributes) return void Ce("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.", this);
          void 0 !== e.morphTargetDictionary[n] && (n = e.morphTargetDictionary[n])
        }
        h = this.BindingType.ArrayElement, this.resolvedProperty = a, this.propertyIndex = n
      } else void 0 !== a.fromArray && void 0 !== a.toArray ? (h = this.BindingType.HasFromToArray, this.resolvedProperty = a) : Array.isArray(a) ? (h = this.BindingType.EntireArray, this.resolvedProperty = a) : this.propertyName = r;
      this.getValue = this.GetterByBindingType[h], this.setValue = this.SetterByBindingTypeAndVersioning[h][o]
    }
    unbind() {
      this.node = null, this.getValue = this._getValue_unbound, this.setValue = this._setValue_unbound
    }
  };
_c.Composite = class {
  constructor(t, e, s) {
    const i = s || _c.parseTrackName(e);
    this._targetGroup = t, this._bindings = t.subscribe_(e, i)
  }
  getValue(t, e) {
    this.bind();
    const s = this._bindings[this._targetGroup.nCachedObjects_];
    void 0 !== s && s.getValue(t, e)
  }
  setValue(t, e) {
    const s = this._bindings;
    for (let i = this._targetGroup.nCachedObjects_, r = s.length; i !== r; ++i) s[i].setValue(t, e)
  }
  bind() {
    const t = this._bindings;
    for (let e = this._targetGroup.nCachedObjects_, s = t.length; e !== s; ++e) t[e].bind()
  }
  unbind() {
    const t = this._bindings;
    for (let e = this._targetGroup.nCachedObjects_, s = t.length; e !== s; ++e) t[e].unbind()
  }
}, _c.prototype.BindingType = {
  Direct: 0,
  EntireArray: 1,
  ArrayElement: 2,
  HasFromToArray: 3
}, _c.prototype.Versioning = {
  None: 0,
  NeedsUpdate: 1,
  MatrixWorldNeedsUpdate: 2
}, _c.prototype.GetterByBindingType = [_c.prototype._getValue_direct, _c.prototype._getValue_array, _c.prototype._getValue_arrayElement, _c.prototype._getValue_toArray], _c.prototype.SetterByBindingTypeAndVersioning = [
  [_c.prototype._setValue_direct, _c.prototype._setValue_direct_setNeedsUpdate, _c.prototype._setValue_direct_setMatrixWorldNeedsUpdate],
  [_c.prototype._setValue_array, _c.prototype._setValue_array_setNeedsUpdate, _c.prototype._setValue_array_setMatrixWorldNeedsUpdate],
  [_c.prototype._setValue_arrayElement, _c.prototype._setValue_arrayElement_setNeedsUpdate, _c.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],
  [_c.prototype._setValue_fromArray, _c.prototype._setValue_fromArray_setNeedsUpdate, _c.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]
];
var Ac = class {
    constructor() {
      this.isAnimationObjectGroup = !0, this.uuid = Ve(), this._objects = Array.prototype.slice.call(arguments), this.nCachedObjects_ = 0;
      const t = {};
      this._indicesByUUID = t;
      for (let s = 0, i = arguments.length; s !== i; ++s) t[arguments[s].uuid] = s;
      this._paths = [], this._parsedPaths = [], this._bindings = [], this._bindingsIndicesByPath = {};
      const e = this;
      this.stats = {
        objects: {
          get total() {
            return e._objects.length
          },
          get inUse() {
            return this.total - e.nCachedObjects_
          }
        },
        get bindingsPerObject() {
          return e._bindings.length
        }
      }
    }
    add() {
      const t = this._objects,
        e = this._indicesByUUID,
        s = this._paths,
        i = this._parsedPaths,
        r = this._bindings,
        n = r.length;
      let a, o = t.length,
        h = this.nCachedObjects_;
      for (let l = 0, c = arguments.length; l !== c; ++l) {
        const c = arguments[l],
          u = c.uuid;
        let d = e[u];
        if (void 0 === d) {
          d = o++, e[u] = d, t.push(c);
          for (let t = 0, e = n; t !== e; ++t) r[t].push(new _c(c, s[t], i[t]))
        } else if (d < h) {
          a = t[d];
          const o = --h,
            l = t[o];
          e[l.uuid] = d, t[d] = l, e[u] = o, t[o] = c;
          for (let t = 0, e = n; t !== e; ++t) {
            const e = r[t];
            let n = e[d];
            e[d] = e[o], void 0 === n && (n = new _c(c, s[t], i[t])), e[o] = n
          }
        } else t[d] !== a && Ce("AnimationObjectGroup: Different objects with the same UUID detected. Clean the caches or recreate your infrastructure when reloading scenes.")
      }
      this.nCachedObjects_ = h
    }
    remove() {
      const t = this._objects,
        e = this._indicesByUUID,
        s = this._bindings,
        i = s.length;
      let r = this.nCachedObjects_;
      for (let n = 0, a = arguments.length; n !== a; ++n) {
        const a = arguments[n],
          o = a.uuid,
          h = e[o];
        if (void 0 !== h && h >= r) {
          const n = r++,
            l = t[n];
          e[l.uuid] = h, t[h] = l, e[o] = n, t[n] = a;
          for (let t = 0, e = i; t !== e; ++t) {
            const e = s[t],
              i = e[h];
            e[h] = e[n], e[n] = i
          }
        }
      }
      this.nCachedObjects_ = r
    }
    uncache() {
      const t = this._objects,
        e = this._indicesByUUID,
        s = this._bindings,
        i = s.length;
      let r = this.nCachedObjects_,
        n = t.length;
      for (let a = 0, o = arguments.length; a !== o; ++a) {
        const o = arguments[a].uuid,
          h = e[o];
        if (void 0 !== h)
          if (delete e[o], h < r) {
            const a = --r,
              o = t[a],
              l = --n,
              c = t[l];
            h !== a && (e[o.uuid] = h), t[h] = o, a !== l && (e[c.uuid] = a), t[a] = c, t.pop();
            for (let t = 0, e = i; t !== e; ++t) {
              const e = s[t],
                i = e[l];
              e[h] = e[a], e[a] = i, e.pop()
            }
          } else {
            const r = --n,
              a = t[r];
            h !== r && (e[a.uuid] = h), t[h] = a, t.pop();
            for (let t = 0, e = i; t !== e; ++t) {
              const e = s[t];
              e[h] = e[r], e.pop()
            }
          }
      }
      this.nCachedObjects_ = r
    }
    subscribe_(t, e) {
      const s = this._bindingsIndicesByPath;
      let i = s[t];
      const r = this._bindings;
      if (void 0 !== i) return r[i];
      const n = this._paths,
        a = this._parsedPaths,
        o = this._objects,
        h = this.nCachedObjects_,
        l = new Array(o.length);
      i = r.length, s[t] = i, n.push(t), a.push(e), r.push(l);
      for (let c = h, u = o.length; c !== u; ++c) l[c] = new _c(o[c], t, e);
      return l
    }
    unsubscribe_(t) {
      const e = this._bindingsIndicesByPath,
        s = e[t];
      if (void 0 !== s) {
        const t = this._paths,
          i = this._parsedPaths,
          r = this._bindings,
          n = r.length - 1,
          a = r[n];
        e[t[n]] = s, r[s] = a, r.pop(), i[s] = i[n], i.pop(), t[s] = t[n], t.pop()
      }
    }
  },
  Tc = class {
    constructor(t, e, s = null, i = e.blendMode) {
      this._mixer = t, this._clip = e, this._localRoot = s, this.blendMode = i;
      const r = e.tracks,
        n = r.length,
        a = new Array(n),
        o = {
          endingStart: Pt,
          endingEnd: Pt
        };
      for (let h = 0; h !== n; ++h) {
        const t = r[h].createInterpolant(null);
        a[h] = t, t.settings = o
      }
      this._interpolantSettings = o, this._interpolants = a, this._propertyBindings = new Array(n), this._cacheIndex = null, this._byClipCacheIndex = null, this._timeScaleInterpolant = null, this._restoreTimeScale = null, this._weightInterpolant = null, this.loop = 2201, this._loopCount = -1, this._startTime = null, this.time = 0, this.timeScale = 1, this._effectiveTimeScale = 1, this.weight = 1, this._effectiveWeight = 1, this.repetitions = 1 / 0, this.paused = !1, this.enabled = !0, this.clampWhenFinished = !1, this.zeroSlopeAtStart = !0, this.zeroSlopeAtEnd = !0
    }
    play() {
      return this._mixer._activateAction(this), this
    }
    stop() {
      return this._mixer._deactivateAction(this), this.reset()
    }
    reset() {
      return this.paused = !1, this.enabled = !0, this.time = 0, this._loopCount = -1, this._startTime = null, this.stopFading().stopWarping()
    }
    isRunning() {
      return this.enabled && !this.paused && 0 !== this.timeScale && null === this._startTime && this._mixer._isActiveAction(this)
    }
    isScheduled() {
      return this._mixer._isActiveAction(this)
    }
    startAt(t) {
      return this._startTime = t, this
    }
    setLoop(t, e) {
      return this.loop = t, this.repetitions = e, this
    }
    setEffectiveWeight(t) {
      return this.weight = t, this._effectiveWeight = this.enabled ? t : 0, this.stopFading()
    }
    getEffectiveWeight() {
      return this._effectiveWeight
    }
    fadeIn(t) {
      return this._scheduleFading(t, 0, 1)
    }
    fadeOut(t) {
      return this._scheduleFading(t, 1, 0)
    }
    crossFadeFrom(t, e, s = !1) {
      if (t.fadeOut(e), this.fadeIn(e), !0 === s) {
        const s = this._clip.duration,
          i = t._clip.duration,
          r = i / s,
          n = s / i;
        t._restoreTimeScale = t.timeScale, this._restoreTimeScale = this.timeScale, t.warp(1, r, e), this.warp(n, 1, e)
      }
      return this
    }
    crossFadeTo(t, e, s = !1) {
      return t.crossFadeFrom(this, e, s)
    }
    stopFading() {
      const t = this._weightInterpolant;
      return null !== t && (this._weightInterpolant = null, this._mixer._takeBackControlInterpolant(t)), this
    }
    setEffectiveTimeScale(t) {
      return this.timeScale = t, this._effectiveTimeScale = this.paused ? 0 : t, this.stopWarping()
    }
    getEffectiveTimeScale() {
      return this._effectiveTimeScale
    }
    setDuration(t) {
      return this.timeScale = this._clip.duration / t, this.stopWarping()
    }
    syncWith(t) {
      return this.time = t.time, this.timeScale = t.timeScale, this.stopWarping()
    }
    halt(t) {
      return this.warp(this._effectiveTimeScale, 0, t)
    }
    warp(t, e, s) {
      const i = this._mixer,
        r = i.time,
        n = this.timeScale;
      let a = this._timeScaleInterpolant;
      null === a && (a = i._lendControlInterpolant(), this._timeScaleInterpolant = a);
      const o = a.parameterPositions,
        h = a.sampleValues;
      return o[0] = r, o[1] = r + s, h[0] = t / n, h[1] = e / n, this
    }
    stopWarping() {
      const t = this._timeScaleInterpolant;
      return null !== t && (this._timeScaleInterpolant = null, this._mixer._takeBackControlInterpolant(t)), this._restoreTimeScale = null, this
    }
    getMixer() {
      return this._mixer
    }
    getClip() {
      return this._clip
    }
    getRoot() {
      return this._localRoot || this._mixer._root
    }
    _update(t, e, s, i) {
      if (!this.enabled) return void this._updateWeight(t);
      const r = this._startTime;
      if (null !== r) {
        const i = (t - r) * s;
        i < 0 || 0 === s ? e = 0 : (this._startTime = null, e = s * i)
      }
      e *= this._updateTimeScale(t);
      const n = this._updateTime(e),
        a = this._updateWeight(t);
      if (a > 0) {
        const t = this._interpolants,
          e = this._propertyBindings;
        if (this.blendMode === Vt)
          for (let s = 0, i = t.length; s !== i; ++s) t[s].evaluate(n), e[s].accumulateAdditive(a);
        else
          for (let s = 0, r = t.length; s !== r; ++s) t[s].evaluate(n), e[s].accumulate(i, a)
      }
    }
    _updateWeight(t) {
      let e = 0;
      if (this.enabled) {
        e = this.weight;
        const s = this._weightInterpolant;
        if (null !== s) {
          const i = s.evaluate(t)[0];
          e *= i, t > s.parameterPositions[1] && (this.stopFading(), 0 === i && (this.enabled = !1))
        }
      }
      return this._effectiveWeight = e, e
    }
    _updateTimeScale(t) {
      let e = 0;
      if (!this.paused) {
        e = this.timeScale;
        const s = this._timeScaleInterpolant;
        null !== s && (e *= s.evaluate(t)[0], t > s.parameterPositions[1] && (0 === e ? this.paused = !0 : (null !== this._restoreTimeScale && (e = this._restoreTimeScale), this.timeScale = e), this.stopWarping()))
      }
      return this._effectiveTimeScale = e, e
    }
    _updateTime(t) {
      const e = this._clip.duration,
        s = this.loop;
      let i = this.time + t,
        r = this._loopCount;
      const n = 2202 === s;
      if (0 === t) return -1 === r || !n || 1 & ~r ? i : e - i;
      if (2200 === s) {
        -1 === r && (this._loopCount = 0, this._setEndings(!0, !0, !1));
        t: {
          if (i >= e) i = e;
          else {
            if (!(i < 0)) {
              this.time = i;
              break t
            }
            i = 0
          }
          this.clampWhenFinished ? this.paused = !0 : this.enabled = !1,
          this.time = i,
          this._mixer.dispatchEvent({
            type: "finished",
            action: this,
            direction: t < 0 ? -1 : 1
          })
        }
      } else {
        if (-1 === r && (t >= 0 ? (r = 0, this._setEndings(!0, 0 === this.repetitions, n)) : this._setEndings(0 === this.repetitions, !0, n)), i >= e || i < 0) {
          const s = Math.floor(i / e);
          i -= e * s, r += Math.abs(s);
          const a = this.repetitions - r;
          if (a <= 0) this.clampWhenFinished ? this.paused = !0 : this.enabled = !1, i = t > 0 ? e : 0, this.time = i, this._mixer.dispatchEvent({
            type: "finished",
            action: this,
            direction: t > 0 ? 1 : -1
          });
          else {
            if (1 === a) {
              const e = t < 0;
              this._setEndings(e, !e, n)
            } else this._setEndings(!1, !1, n);
            this._loopCount = r, this.time = i, this._mixer.dispatchEvent({
              type: "loop",
              action: this,
              loopDelta: s
            })
          }
        } else this._loopCount = r, this.time = i;
        if (n && !(1 & ~r)) return e - i
      }
      return i
    }
    _setEndings(t, e, s) {
      const i = this._interpolantSettings;
      s ? (i.endingStart = Rt, i.endingEnd = Rt) : (i.endingStart = t ? this.zeroSlopeAtStart ? Rt : Pt : Et, i.endingEnd = e ? this.zeroSlopeAtEnd ? Rt : Pt : Et)
    }
    _scheduleFading(t, e, s) {
      const i = this._mixer,
        r = i.time;
      let n = this._weightInterpolant;
      null === n && (n = i._lendControlInterpolant(), this._weightInterpolant = n);
      const a = n.parameterPositions,
        o = n.sampleValues;
      return a[0] = r, o[0] = e, a[1] = r + t, o[1] = s, this
    }
  },
  zc = new Float32Array(1),
  Cc = class extends Oe {
    constructor(t) {
      super(), this._root = t, this._initMemoryManager(), this._accuIndex = 0, this.time = 0, this.timeScale = 1, "undefined" != typeof __THREE_DEVTOOLS__ && __THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe", {
        detail: this
      }))
    }
    _bindAction(t, e) {
      const s = t._localRoot || this._root,
        i = t._clip.tracks,
        r = i.length,
        n = t._propertyBindings,
        a = t._interpolants,
        o = s.uuid,
        h = this._bindingsByRootAndName;
      let l = h[o];
      void 0 === l && (l = {}, h[o] = l);
      for (let c = 0; c !== r; ++c) {
        const t = i[c],
          r = t.name;
        let h = l[r];
        if (void 0 !== h) ++h.referenceCount, n[c] = h;
        else {
          if (h = n[c], void 0 !== h) {
            null === h._cacheIndex && (++h.referenceCount, this._addInactiveBinding(h, o, r));
            continue
          }
          h = new xc(_c.create(s, r, e && e._propertyBindings[c].binding.parsedPath), t.ValueTypeName, t.getValueSize()), ++h.referenceCount, this._addInactiveBinding(h, o, r), n[c] = h
        }
        a[c].resultBuffer = h.buffer
      }
    }
    _activateAction(t) {
      if (!this._isActiveAction(t)) {
        if (null === t._cacheIndex) {
          const e = (t._localRoot || this._root).uuid,
            s = t._clip.uuid,
            i = this._actionsByClip[s];
          this._bindAction(t, i && i.knownActions[0]), this._addInactiveAction(t, s, e)
        }
        const e = t._propertyBindings;
        for (let t = 0, s = e.length; t !== s; ++t) {
          const s = e[t];
          0 === s.useCount++ && (this._lendBinding(s), s.saveOriginalState())
        }
        this._lendAction(t)
      }
    }
    _deactivateAction(t) {
      if (this._isActiveAction(t)) {
        const e = t._propertyBindings;
        for (let t = 0, s = e.length; t !== s; ++t) {
          const s = e[t];
          0 === --s.useCount && (s.restoreOriginalState(), this._takeBackBinding(s))
        }
        this._takeBackAction(t)
      }
    }
    _initMemoryManager() {
      this._actions = [], this._nActiveActions = 0, this._actionsByClip = {}, this._bindings = [], this._nActiveBindings = 0, this._bindingsByRootAndName = {}, this._controlInterpolants = [], this._nActiveControlInterpolants = 0;
      const t = this;
      this.stats = {
        actions: {
          get total() {
            return t._actions.length
          },
          get inUse() {
            return t._nActiveActions
          }
        },
        bindings: {
          get total() {
            return t._bindings.length
          },
          get inUse() {
            return t._nActiveBindings
          }
        },
        controlInterpolants: {
          get total() {
            return t._controlInterpolants.length
          },
          get inUse() {
            return t._nActiveControlInterpolants
          }
        }
      }
    }
    _isActiveAction(t) {
      const e = t._cacheIndex;
      return null !== e && e < this._nActiveActions
    }
    _addInactiveAction(t, e, s) {
      const i = this._actions,
        r = this._actionsByClip;
      let n = r[e];
      if (void 0 === n) n = {
        knownActions: [t],
        actionByRoot: {}
      }, t._byClipCacheIndex = 0, r[e] = n;
      else {
        const e = n.knownActions;
        t._byClipCacheIndex = e.length, e.push(t)
      }
      t._cacheIndex = i.length, i.push(t), n.actionByRoot[s] = t
    }
    _removeInactiveAction(t) {
      const e = this._actions,
        s = e[e.length - 1],
        i = t._cacheIndex;
      s._cacheIndex = i, e[i] = s, e.pop(), t._cacheIndex = null;
      const r = t._clip.uuid,
        n = this._actionsByClip,
        a = n[r],
        o = a.knownActions,
        h = o[o.length - 1],
        l = t._byClipCacheIndex;
      h._byClipCacheIndex = l, o[l] = h, o.pop(), t._byClipCacheIndex = null, delete a.actionByRoot[(t._localRoot || this._root).uuid], 0 === o.length && delete n[r], this._removeInactiveBindingsForAction(t)
    }
    _removeInactiveBindingsForAction(t) {
      const e = t._propertyBindings;
      for (let s = 0, i = e.length; s !== i; ++s) {
        const t = e[s];
        0 === --t.referenceCount && this._removeInactiveBinding(t)
      }
    }
    _lendAction(t) {
      const e = this._actions,
        s = t._cacheIndex,
        i = this._nActiveActions++,
        r = e[i];
      t._cacheIndex = i, e[i] = t, r._cacheIndex = s, e[s] = r
    }
    _takeBackAction(t) {
      const e = this._actions,
        s = t._cacheIndex,
        i = --this._nActiveActions,
        r = e[i];
      t._cacheIndex = i, e[i] = t, r._cacheIndex = s, e[s] = r
    }
    _addInactiveBinding(t, e, s) {
      const i = this._bindingsByRootAndName,
        r = this._bindings;
      let n = i[e];
      void 0 === n && (n = {}, i[e] = n), n[s] = t, t._cacheIndex = r.length, r.push(t)
    }
    _removeInactiveBinding(t) {
      const e = this._bindings,
        s = t.binding,
        i = s.rootNode.uuid,
        r = s.path,
        n = this._bindingsByRootAndName,
        a = n[i],
        o = e[e.length - 1],
        h = t._cacheIndex;
      o._cacheIndex = h, e[h] = o, e.pop(), delete a[r], 0 === Object.keys(a).length && delete n[i]
    }
    _lendBinding(t) {
      const e = this._bindings,
        s = t._cacheIndex,
        i = this._nActiveBindings++,
        r = e[i];
      t._cacheIndex = i, e[i] = t, r._cacheIndex = s, e[s] = r
    }
    _takeBackBinding(t) {
      const e = this._bindings,
        s = t._cacheIndex,
        i = --this._nActiveBindings,
        r = e[i];
      t._cacheIndex = i, e[i] = t, r._cacheIndex = s, e[s] = r
    }
    _lendControlInterpolant() {
      const t = this._controlInterpolants,
        e = this._nActiveControlInterpolants++;
      let s = t[e];
      return void 0 === s && (s = new Oh(new Float32Array(2), new Float32Array(2), 1, zc), s.__cacheIndex = e, t[e] = s), s
    }
    _takeBackControlInterpolant(t) {
      const e = this._controlInterpolants,
        s = t.__cacheIndex,
        i = --this._nActiveControlInterpolants,
        r = e[i];
      t.__cacheIndex = i, e[i] = t, r.__cacheIndex = s, e[s] = r
    }
    clipAction(t, e, s) {
      const i = e || this._root,
        r = i.uuid;
      let n = "string" == typeof t ? Xh.findByName(i, t) : t;
      const a = null !== n ? n.uuid : t,
        o = this._actionsByClip[a];
      let h = null;
      if (void 0 === s && (s = null !== n ? n.blendMode : 2500), void 0 !== o) {
        const t = o.actionByRoot[r];
        if (void 0 !== t && t.blendMode === s) return t;
        h = o.knownActions[0], null === n && (n = h._clip)
      }
      if (null === n) return null;
      const l = new Tc(this, n, e, s);
      return this._bindAction(l, h), this._addInactiveAction(l, a, r), l
    }
    existingAction(t, e) {
      const s = e || this._root,
        i = s.uuid,
        r = "string" == typeof t ? Xh.findByName(s, t) : t,
        n = this._actionsByClip[r ? r.uuid : t];
      return void 0 !== n && n.actionByRoot[i] || null
    }
    stopAllAction() {
      const t = this._actions;
      for (let e = this._nActiveActions - 1; e >= 0; --e) t[e].stop();
      return this
    }
    update(t) {
      const e = this._actions,
        s = this._nActiveActions,
        i = this.time += t *= this.timeScale,
        r = Math.sign(t),
        n = this._accuIndex ^= 1;
      for (let h = 0; h !== s; ++h) e[h]._update(i, t, r, n);
      const a = this._bindings,
        o = this._nActiveBindings;
      for (let h = 0; h !== o; ++h) a[h].apply(n);
      return this
    }
    setTime(t) {
      this.time = 0;
      for (let e = 0; e < this._actions.length; e++) this._actions[e].time = 0;
      return this.update(t)
    }
    getRoot() {
      return this._root
    }
    uncacheClip(t) {
      const e = this._actions,
        s = t.uuid,
        i = this._actionsByClip,
        r = i[s];
      if (void 0 !== r) {
        const t = r.knownActions;
        for (let s = 0, i = t.length; s !== i; ++s) {
          const i = t[s];
          this._deactivateAction(i);
          const r = i._cacheIndex,
            n = e[e.length - 1];
          i._cacheIndex = null, i._byClipCacheIndex = null, n._cacheIndex = r, e[r] = n, e.pop(), this._removeInactiveBindingsForAction(i)
        }
        delete i[s]
      }
    }
    uncacheRoot(t) {
      const e = t.uuid,
        s = this._actionsByClip;
      for (const r in s) {
        const t = s[r].actionByRoot[e];
        void 0 !== t && (this._deactivateAction(t), this._removeInactiveAction(t))
      }
      const i = this._bindingsByRootAndName[e];
      if (void 0 !== i)
        for (const r in i) {
          const t = i[r];
          t.restoreOriginalState(), this._removeInactiveBinding(t)
        }
    }
    uncacheAction(t, e) {
      const s = this.existingAction(t, e);
      null !== s && (this._deactivateAction(s), this._removeInactiveAction(s))
    }
  },
  Ic = class extends ps {
    constructor(t = 1, e = 1, s = 1, i = {}) {
      super(t, e, i), this.isRenderTarget3D = !0, this.depth = s;
      for (let r = 0; r < this.textures.length; r++) {
        const i = new fs(null, t, e, s);
        i.isRenderTargetTexture = !0, i.renderTarget = this, this.textures[r] = i
      }
      this._setTextureOptions(i)
    }
  },
  Bc = class t {
    constructor(t) {
      this.value = t
    }
    clone() {
      return new t(void 0 === this.value.clone ? this.value : this.value.clone())
    }
  },
  kc = 0,
  Oc = class extends Oe {
    constructor() {
      super(), this.isUniformsGroup = !0, Object.defineProperty(this, "id", {
        value: kc++
      }), this.name = "", this.usage = Kt, this.uniforms = []
    }
    add(t) {
      return this.uniforms.push(t), this
    }
    remove(t) {
      const e = this.uniforms.indexOf(t);
      return -1 !== e && this.uniforms.splice(e, 1), this
    }
    setName(t) {
      return this.name = t, this
    }
    setUsage(t) {
      return this.usage = t, this
    }
    dispose() {
      this.dispatchEvent({
        type: "dispose"
      })
    }
    copy(t) {
      this.name = t.name, this.usage = t.usage;
      const e = t.uniforms;
      this.uniforms.length = 0;
      for (let s = 0, i = e.length; s < i; s++) {
        const t = Array.isArray(e[s]) ? e[s] : [e[s]];
        for (let e = 0; e < t.length; e++) this.uniforms.push(t[e].clone())
      }
      return this
    }
    clone() {
      return (new this.constructor).copy(this)
    }
  },
  Pc = class extends ur {
    constructor(t, e, s = 1) {
      super(t, e), this.isInstancedInterleavedBuffer = !0, this.meshPerAttribute = s
    }
    copy(t) {
      return super.copy(t), this.meshPerAttribute = t.meshPerAttribute, this
    }
    clone(t) {
      const e = super.clone(t);
      return e.meshPerAttribute = this.meshPerAttribute, e
    }
    toJSON(t) {
      const e = super.toJSON(t);
      return e.isInstancedInterleavedBuffer = !0, e.meshPerAttribute = this.meshPerAttribute, e
    }
  },
  Rc = class {
    constructor(t, e, s, i, r, n = !1) {
      this.isGLBufferAttribute = !0, this.name = "", this.buffer = t, this.type = e, this.itemSize = s, this.elementSize = i, this.count = r, this.normalized = n, this.version = 0
    }
    set needsUpdate(t) {
      !0 === t && this.version++
    }
    setBuffer(t) {
      return this.buffer = t, this
    }
    setType(t, e) {
      return this.type = t, this.elementSize = e, this
    }
    setItemSize(t) {
      return this.itemSize = t, this
    }
    setCount(t) {
      return this.count = t, this
    }
  },
  Ec = new vs,
  Nc = class {
    constructor(t, e, s = 0, i = 1 / 0) {
      this.ray = new jr(t, e), this.near = s, this.far = i, this.camera = null, this.layers = new Bs, this.params = {
        Mesh: {},
        Line: {
          threshold: 1
        },
        LOD: {},
        Points: {
          threshold: 1
        },
        Sprite: {}
      }
    }
    set(t, e) {
      this.ray.set(t, e)
    }
    setFromCamera(t, e) {
      e.isPerspectiveCamera ? (this.ray.origin.setFromMatrixPosition(e.matrixWorld), this.ray.direction.set(t.x, t.y, .5).unproject(e).sub(this.ray.origin).normalize(), this.camera = e) : e.isOrthographicCamera ? (this.ray.origin.set(t.x, t.y, e.projectionMatrix.elements[14]).unproject(e), this.ray.direction.set(0, 0, -1).transformDirection(e.matrixWorld), this.camera = e) : Ce("Raycaster: Unsupported camera type: " + e.type)
    }
    setFromXRController(t) {
      return Ec.identity().extractRotation(t.matrixWorld), this.ray.origin.setFromMatrixPosition(t.matrixWorld), this.ray.direction.set(0, 0, -1).applyMatrix4(Ec), this
    }
    intersectObject(t, e = !0, s = []) {
      return Lc(t, this, s, e), s.sort(Vc), s
    }
    intersectObjects(t, e = !0, s = []) {
      for (let i = 0, r = t.length; i < r; i++) Lc(t[i], this, s, e);
      return s.sort(Vc), s
    }
  };

function Vc(t, e) {
  return t.distance - e.distance
}

function Lc(t, e, s, i) {
  let r = !0;
  if (t.layers.test(e.layers) && !1 === t.raycast(e, s) && (r = !1), !0 === r && !0 === i) {
    const i = t.children;
    for (let t = 0, r = i.length; t < r; t++) Lc(i[t], e, s, !0)
  }
}
var Fc = class {
    constructor(t = !0) {
      this.autoStart = t, this.startTime = 0, this.oldTime = 0, this.elapsedTime = 0, this.running = !1, ze("Clock: This module has been deprecated. Please use THREE.Timer instead.")
    }
    start() {
      this.startTime = performance.now(), this.oldTime = this.startTime, this.elapsedTime = 0, this.running = !0
    }
    stop() {
      this.getElapsedTime(), this.running = !1, this.autoStart = !1
    }
    getElapsedTime() {
      return this.getDelta(), this.elapsedTime
    }
    getDelta() {
      let t = 0;
      if (this.autoStart && !this.running) return this.start(), 0;
      if (this.running) {
        const e = performance.now();
        t = (e - this.oldTime) / 1e3, this.oldTime = e, this.elapsedTime += t
      }
      return t
    }
  },
  Dc = class {
    constructor(t = 1, e = 0, s = 0) {
      this.radius = t, this.phi = e, this.theta = s
    }
    set(t, e, s) {
      return this.radius = t, this.phi = e, this.theta = s, this
    }
    copy(t) {
      return this.radius = t.radius, this.phi = t.phi, this.theta = t.theta, this
    }
    makeSafe() {
      const t = 1e-6;
      return this.phi = Le(this.phi, t, Math.PI - t), this
    }
    setFromVector3(t) {
      return this.setFromCartesianCoords(t.x, t.y, t.z)
    }
    setFromCartesianCoords(t, e, s) {
      return this.radius = Math.sqrt(t * t + e * e + s * s), 0 === this.radius ? (this.theta = 0, this.phi = 0) : (this.theta = Math.atan2(t, s), this.phi = Math.acos(Le(e / this.radius, -1, 1))), this
    }
    clone() {
      return (new this.constructor).copy(this)
    }
  },
  Uc = class {
    constructor(t = 1, e = 0, s = 0) {
      this.radius = t, this.theta = e, this.y = s
    }
    set(t, e, s) {
      return this.radius = t, this.theta = e, this.y = s, this
    }
    copy(t) {
      return this.radius = t.radius, this.theta = t.theta, this.y = t.y, this
    }
    setFromVector3(t) {
      return this.setFromCartesianCoords(t.x, t.y, t.z)
    }
    setFromCartesianCoords(t, e, s) {
      return this.radius = Math.sqrt(t * t + s * s), this.theta = Math.atan2(t, s), this.y = e, this
    }
    clone() {
      return (new this.constructor).copy(this)
    }
  },
  jc = class {
    constructor(t, e, s, i) {
      this.elements = [1, 0, 0, 1], void 0 !== t && this.set(t, e, s, i)
    }
    identity() {
      return this.set(1, 0, 0, 1), this
    }
    fromArray(t, e = 0) {
      for (let s = 0; s < 4; s++) this.elements[s] = t[s + e];
      return this
    }
    set(t, e, s, i) {
      const r = this.elements;
      return r[0] = t, r[2] = e, r[1] = s, r[3] = i, this
    }
  };
jc.prototype.isMatrix2 = !0;
var Wc = new Je,
  Jc = class {
    constructor(t = new Je(1 / 0, 1 / 0), e = new Je(-1 / 0, -1 / 0)) {
      this.isBox2 = !0, this.min = t, this.max = e
    }
    set(t, e) {
      return this.min.copy(t), this.max.copy(e), this
    }
    setFromPoints(t) {
      this.makeEmpty();
      for (let e = 0, s = t.length; e < s; e++) this.expandByPoint(t[e]);
      return this
    }
    setFromCenterAndSize(t, e) {
      const s = Wc.copy(e).multiplyScalar(.5);
      return this.min.copy(t).sub(s), this.max.copy(t).add(s), this
    }
    clone() {
      return (new this.constructor).copy(this)
    }
    copy(t) {
      return this.min.copy(t.min), this.max.copy(t.max), this
    }
    makeEmpty() {
      return this.min.x = this.min.y = 1 / 0, this.max.x = this.max.y = -1 / 0, this
    }
    isEmpty() {
      return this.max.x < this.min.x || this.max.y < this.min.y
    }
    getCenter(t) {
      return this.isEmpty() ? t.set(0, 0) : t.addVectors(this.min, this.max).multiplyScalar(.5)
    }
    getSize(t) {
      return this.isEmpty() ? t.set(0, 0) : t.subVectors(this.max, this.min)
    }
    expandByPoint(t) {
      return this.min.min(t), this.max.max(t), this
    }
    expandByVector(t) {
      return this.min.sub(t), this.max.add(t), this
    }
    expandByScalar(t) {
      return this.min.addScalar(-t), this.max.addScalar(t), this
    }
    containsPoint(t) {
      return t.x >= this.min.x && t.x <= this.max.x && t.y >= this.min.y && t.y <= this.max.y
    }
    containsBox(t) {
      return this.min.x <= t.min.x && t.max.x <= this.max.x && this.min.y <= t.min.y && t.max.y <= this.max.y
    }
    getParameter(t, e) {
      return e.set((t.x - this.min.x) / (this.max.x - this.min.x), (t.y - this.min.y) / (this.max.y - this.min.y))
    }
    intersectsBox(t) {
      return t.max.x >= this.min.x && t.min.x <= this.max.x && t.max.y >= this.min.y && t.min.y <= this.max.y
    }
    clampPoint(t, e) {
      return e.copy(t).clamp(this.min, this.max)
    }
    distanceToPoint(t) {
      return this.clampPoint(t, Wc).distanceTo(t)
    }
    intersect(t) {
      return this.min.max(t.min), this.max.min(t.max), this.isEmpty() && this.makeEmpty(), this
    }
    union(t) {
      return this.min.min(t.min), this.max.max(t.max), this
    }
    translate(t) {
      return this.min.add(t), this.max.add(t), this
    }
    equals(t) {
      return t.min.equals(this.min) && t.max.equals(this.max)
    }
  },
  qc = new He,
  Hc = new He,
  Xc = new He,
  Yc = new He,
  Gc = new He,
  Zc = new He,
  $c = new He,
  Qc = class {
    constructor(t = new He, e = new He) {
      this.start = t, this.end = e
    }
    set(t, e) {
      return this.start.copy(t), this.end.copy(e), this
    }
    copy(t) {
      return this.start.copy(t.start), this.end.copy(t.end), this
    }
    getCenter(t) {
      return t.addVectors(this.start, this.end).multiplyScalar(.5)
    }
    delta(t) {
      return t.subVectors(this.end, this.start)
    }
    distanceSq() {
      return this.start.distanceToSquared(this.end)
    }
    distance() {
      return this.start.distanceTo(this.end)
    }
    at(t, e) {
      return this.delta(e).multiplyScalar(t).add(this.start)
    }
    closestPointToPointParameter(t, e) {
      qc.subVectors(t, this.start), Hc.subVectors(this.end, this.start);
      const s = Hc.dot(Hc);
      if (0 === s) return 0;
      let i = Hc.dot(qc) / s;
      return e && (i = Le(i, 0, 1)), i
    }
    closestPointToPoint(t, e, s) {
      const i = this.closestPointToPointParameter(t, e);
      return this.delta(s).multiplyScalar(i).add(this.start)
    }
    distanceSqToLine3(t, e = Zc, s = $c) {
      const i = 1e-8 * 1e-8;
      let r, n;
      const a = this.start,
        o = t.start,
        h = t.end;
      Xc.subVectors(this.end, a), Yc.subVectors(h, o), Gc.subVectors(a, o);
      const l = Xc.dot(Xc),
        c = Yc.dot(Yc),
        u = Yc.dot(Gc);
      if (l <= i && c <= i) return e.copy(a), s.copy(o), e.sub(s), e.dot(e);
      if (l <= i) r = 0, n = u / c, n = Le(n, 0, 1);
      else {
        const t = Xc.dot(Gc);
        if (c <= i) n = 0, r = Le(-t / l, 0, 1);
        else {
          const e = Xc.dot(Yc),
            s = l * c - e * e;
          r = 0 !== s ? Le((e * u - t * c) / s, 0, 1) : 0, n = (e * r + u) / c, n < 0 ? (n = 0, r = Le(-t / l, 0, 1)) : n > 1 && (n = 1, r = Le((e - t) / l, 0, 1))
        }
      }
      return e.copy(a).addScaledVector(Xc, r), s.copy(o).addScaledVector(Yc, n), e.distanceToSquared(s)
    }
    applyMatrix4(t) {
      return this.start.applyMatrix4(t), this.end.applyMatrix4(t), this
    }
    equals(t) {
      return t.start.equals(this.start) && t.end.equals(this.end)
    }
    clone() {
      return (new this.constructor).copy(this)
    }
  },
  Kc = new He,
  tu = class extends Hs {
    constructor(t, e) {
      super(), this.light = t, this.matrixAutoUpdate = !1, this.color = e, this.type = "SpotLightHelper";
      const s = new cr,
        i = [0, 0, 0, 0, 0, 1, 0, 0, 0, 1, 0, 1, 0, 0, 0, -1, 0, 1, 0, 0, 0, 0, 1, 1, 0, 0, 0, 0, -1, 1];
      for (let n = 0, a = 1, o = 32; n < o; n++, a++) {
        const t = n / o * Math.PI * 2,
          e = a / o * Math.PI * 2;
        i.push(Math.cos(t), Math.sin(t), 1, Math.cos(e), Math.sin(e), 1)
      }
      s.setAttribute("position", new Qi(i, 3));
      const r = new Kn({
        fog: !1,
        toneMapped: !1
      });
      this.cone = new ua(s, r), this.add(this.cone), this.update()
    }
    dispose() {
      super.dispose(), this.cone.geometry.dispose(), this.cone.material.dispose()
    }
    update() {
      this.light.updateWorldMatrix(!0, !1), this.light.target.updateWorldMatrix(!0, !1), this.parent ? (this.parent.updateWorldMatrix(!0), this.matrix.copy(this.parent.matrixWorld).invert().multiply(this.light.matrixWorld)) : this.matrix.copy(this.light.matrixWorld), this.matrixWorldNeedsUpdate = !0;
      const t = this.light.distance ? this.light.distance : 1e3,
        e = t * Math.tan(this.light.angle);
      this.cone.scale.set(e, e, t), Kc.setFromMatrixPosition(this.light.target.matrixWorld), this.cone.lookAt(Kc), void 0 !== this.color ? this.cone.material.color.set(this.color) : this.cone.material.color.copy(this.light.color)
    }
  },
  eu = new He,
  su = new vs,
  iu = new vs,
  ru = class extends ua {
    constructor(t) {
      const e = nu(t),
        s = new cr,
        i = [],
        r = [];
      for (let o = 0; o < e.length; o++) {
        const t = e[o];
        t.parent && t.parent.isBone && (i.push(0, 0, 0), i.push(0, 0, 0), r.push(0, 0, 0), r.push(0, 0, 0))
      }
      s.setAttribute("position", new Qi(i, 3)), s.setAttribute("color", new Qi(r, 3)), super(s, new Kn({
        vertexColors: !0,
        depthTest: !1,
        depthWrite: !1,
        toneMapped: !1,
        transparent: !0
      })), this.isSkeletonHelper = !0, this.type = "SkeletonHelper", this.root = t, this.bones = e, this.matrix = t.matrixWorld, this.matrixAutoUpdate = !1;
      const n = new ti(255),
        a = new ti(65280);
      this.setColors(n, a)
    }
    updateMatrixWorld(t) {
      const e = this.bones,
        s = this.geometry,
        i = s.getAttribute("position");
      iu.copy(this.root.matrixWorld).invert();
      for (let r = 0, n = 0; r < e.length; r++) {
        const t = e[r];
        t.parent && t.parent.isBone && (su.multiplyMatrices(iu, t.matrixWorld), eu.setFromMatrixPosition(su), i.setXYZ(n, eu.x, eu.y, eu.z), su.multiplyMatrices(iu, t.parent.matrixWorld), eu.setFromMatrixPosition(su), i.setXYZ(n + 1, eu.x, eu.y, eu.z), n += 2)
      }
      s.getAttribute("position").needsUpdate = !0, super.updateMatrixWorld(t)
    }
    setColors(t, e) {
      const s = this.geometry.getAttribute("color");
      for (let i = 0; i < s.count; i += 2) s.setXYZ(i, t.r, t.g, t.b), s.setXYZ(i + 1, e.r, e.g, e.b);
      return s.needsUpdate = !0, this
    }
    dispose() {
      super.dispose(), this.geometry.dispose(), this.material.dispose()
    }
  };

function nu(t) {
  const e = [];
  !0 === t.isBone && e.push(t);
  for (let s = 0; s < t.children.length; s++) e.push(...nu(t.children[s]));
  return e
}
var au = class extends en {
    constructor(t, e, s) {
      super(new Qo(e, 4, 2), new Wr({
        wireframe: !0,
        fog: !1,
        toneMapped: !1
      })), this.light = t, this.color = s, this.type = "PointLightHelper", this.matrix = this.light.matrixWorld, this.matrixAutoUpdate = !1, this.update()
    }
    dispose() {
      super.dispose(), this.geometry.dispose(), this.material.dispose()
    }
    update() {
      this.matrixWorldNeedsUpdate = !0, this.light.updateWorldMatrix(!0, !1), void 0 !== this.color ? this.material.color.set(this.color) : this.material.color.copy(this.light.color)
    }
  },
  ou = new He,
  hu = new ti,
  lu = new ti,
  cu = class extends Hs {
    constructor(t, e, s) {
      super(), this.light = t, this.matrix = t.matrixWorld, this.matrixAutoUpdate = !1, this.color = s, this.type = "HemisphereLightHelper";
      const i = new Yo(e);
      i.rotateY(.5 * Math.PI), this.material = new Wr({
        wireframe: !0,
        fog: !1,
        toneMapped: !1
      }), void 0 === this.color && (this.material.vertexColors = !0);
      const r = i.getAttribute("position"),
        n = new Float32Array(3 * r.count);
      i.setAttribute("color", new Wi(n, 3)), this.add(new en(i, this.material)), this.update()
    }
    dispose() {
      super.dispose(), this.children[0].geometry.dispose(), this.children[0].material.dispose()
    }
    update() {
      const t = this.children[0];
      if (void 0 !== this.color) this.material.color.set(this.color);
      else {
        const e = t.geometry.getAttribute("color");
        hu.copy(this.light.color), lu.copy(this.light.groundColor);
        for (let t = 0, s = e.count; t < s; t++) {
          const i = t < s / 2 ? hu : lu;
          e.setXYZ(t, i.r, i.g, i.b)
        }
        e.needsUpdate = !0
      }
      this.matrixWorldNeedsUpdate = !0, this.light.updateWorldMatrix(!0, !1), t.lookAt(ou.setFromMatrixPosition(this.light.matrixWorld).negate())
    }
  },
  uu = class extends ua {
    constructor(t = 10, e = 10, s = 4473924, i = 8947848) {
      s = new ti(s), i = new ti(i);
      const r = e / 2,
        n = t / e,
        a = t / 2,
        o = [],
        h = [];
      for (let c = 0, u = 0, d = -a; c <= e; c++, d += n) {
        o.push(-a, 0, d, a, 0, d), o.push(d, 0, -a, d, 0, a);
        const t = c === r ? s : i;
        t.toArray(h, u), u += 3, t.toArray(h, u), u += 3, t.toArray(h, u), u += 3, t.toArray(h, u), u += 3
      }
      const l = new cr;
      l.setAttribute("position", new Qi(o, 3)), l.setAttribute("color", new Qi(h, 3)), super(l, new Kn({
        vertexColors: !0,
        toneMapped: !1
      })), this.type = "GridHelper"
    }
    dispose() {
      super.dispose(), this.geometry.dispose(), this.material.dispose()
    }
  },
  du = class extends ua {
    constructor(t = 10, e = 16, s = 8, i = 64, r = 4473924, n = 8947848) {
      r = new ti(r), n = new ti(n);
      const a = [],
        o = [];
      if (e > 1)
        for (let l = 0; l < e; l++) {
          const s = l / e * (2 * Math.PI),
            i = Math.sin(s) * t,
            h = Math.cos(s) * t;
          a.push(0, 0, 0), a.push(i, 0, h);
          const c = 1 & l ? r : n;
          o.push(c.r, c.g, c.b), o.push(c.r, c.g, c.b)
        }
      for (let l = 0; l < s; l++) {
        const e = 1 & l ? r : n,
          h = t - t / s * l;
        for (let t = 0; t < i; t++) {
          let s = t / i * (2 * Math.PI),
            r = Math.sin(s) * h,
            n = Math.cos(s) * h;
          a.push(r, 0, n), o.push(e.r, e.g, e.b), s = (t + 1) / i * (2 * Math.PI), r = Math.sin(s) * h, n = Math.cos(s) * h, a.push(r, 0, n), o.push(e.r, e.g, e.b)
        }
      }
      const h = new cr;
      h.setAttribute("position", new Qi(a, 3)), h.setAttribute("color", new Qi(o, 3)), super(h, new Kn({
        vertexColors: !0,
        toneMapped: !1
      })), this.type = "PolarGridHelper"
    }
    dispose() {
      super.dispose(), this.geometry.dispose(), this.material.dispose()
    }
  },
  pu = new He,
  mu = new He,
  yu = new He,
  gu = class extends Hs {
    constructor(t, e, s) {
      super(), this.light = t, this.matrix = t.matrixWorld, this.matrixAutoUpdate = !1, this.color = s, this.type = "DirectionalLightHelper", void 0 === e && (e = 1);
      let i = new cr;
      i.setAttribute("position", new Qi([-e, e, 0, e, e, 0, e, -e, 0, -e, -e, 0, -e, e, 0], 3));
      const r = new Kn({
        fog: !1,
        toneMapped: !1
      });
      this.lightPlane = new oa(i, r), this.add(this.lightPlane), i = new cr, i.setAttribute("position", new Qi([0, 0, 0, 0, 0, 1], 3)), this.targetLine = new oa(i, r), this.add(this.targetLine), this.update()
    }
    dispose() {
      super.dispose(), this.lightPlane.geometry.dispose(), this.lightPlane.material.dispose(), this.targetLine.geometry.dispose(), this.targetLine.material.dispose()
    }
    update() {
      this.matrixWorldNeedsUpdate = !0, this.light.updateWorldMatrix(!0, !1), this.light.target.updateWorldMatrix(!0, !1), pu.setFromMatrixPosition(this.light.matrixWorld), mu.setFromMatrixPosition(this.light.target.matrixWorld), yu.subVectors(mu, pu), this.lightPlane.lookAt(mu), void 0 !== this.color ? (this.lightPlane.material.color.set(this.color), this.targetLine.material.color.set(this.color)) : (this.lightPlane.material.color.copy(this.light.color), this.targetLine.material.color.copy(this.light.color)), this.targetLine.lookAt(mu), this.targetLine.scale.z = yu.length()
    }
  },
  fu = new He,
  xu = new bl,
  vu = class extends ua {
    constructor(t) {
      const e = new cr,
        s = new Kn({
          color: 16777215,
          vertexColors: !0,
          toneMapped: !1
        }),
        i = [],
        r = [],
        n = {};

      function a(t, e) {
        o(t), o(e)
      }

      function o(t) {
        i.push(0, 0, 0), r.push(0, 0, 0), void 0 === n[t] && (n[t] = []), n[t].push(i.length / 3 - 1)
      }
      a("n1", "n2"), a("n2", "n4"), a("n4", "n3"), a("n3", "n1"), a("f1", "f2"), a("f2", "f4"), a("f4", "f3"), a("f3", "f1"), a("n1", "f1"), a("n2", "f2"), a("n3", "f3"), a("n4", "f4"), a("p", "n1"), a("p", "n2"), a("p", "n3"), a("p", "n4"), a("u1", "u2"), a("u2", "u3"), a("u3", "u1"), a("c", "t"), a("p", "c"), a("cn1", "cn2"), a("cn3", "cn4"), a("cf1", "cf2"), a("cf3", "cf4"), e.setAttribute("position", new Qi(i, 3)), e.setAttribute("color", new Qi(r, 3)), super(e, s), this.type = "CameraHelper", this.camera = t, this.camera.updateProjectionMatrix && this.camera.updateProjectionMatrix(), this.matrix = t.matrixWorld, this.matrixAutoUpdate = !1, this.pointMap = n, this.update();
      const h = new ti(16755200),
        l = new ti(16711680),
        c = new ti(43775),
        u = new ti(16777215),
        d = new ti(3355443);
      this.setColors(h, l, c, u, d)
    }
    setColors(t, e, s, i, r) {
      const n = this.geometry.getAttribute("color");
      return n.setXYZ(0, t.r, t.g, t.b), n.setXYZ(1, t.r, t.g, t.b), n.setXYZ(2, t.r, t.g, t.b), n.setXYZ(3, t.r, t.g, t.b), n.setXYZ(4, t.r, t.g, t.b), n.setXYZ(5, t.r, t.g, t.b), n.setXYZ(6, t.r, t.g, t.b), n.setXYZ(7, t.r, t.g, t.b), n.setXYZ(8, t.r, t.g, t.b), n.setXYZ(9, t.r, t.g, t.b), n.setXYZ(10, t.r, t.g, t.b), n.setXYZ(11, t.r, t.g, t.b), n.setXYZ(12, t.r, t.g, t.b), n.setXYZ(13, t.r, t.g, t.b), n.setXYZ(14, t.r, t.g, t.b), n.setXYZ(15, t.r, t.g, t.b), n.setXYZ(16, t.r, t.g, t.b), n.setXYZ(17, t.r, t.g, t.b), n.setXYZ(18, t.r, t.g, t.b), n.setXYZ(19, t.r, t.g, t.b), n.setXYZ(20, t.r, t.g, t.b), n.setXYZ(21, t.r, t.g, t.b), n.setXYZ(22, t.r, t.g, t.b), n.setXYZ(23, t.r, t.g, t.b), n.setXYZ(24, e.r, e.g, e.b), n.setXYZ(25, e.r, e.g, e.b), n.setXYZ(26, e.r, e.g, e.b), n.setXYZ(27, e.r, e.g, e.b), n.setXYZ(28, e.r, e.g, e.b), n.setXYZ(29, e.r, e.g, e.b), n.setXYZ(30, e.r, e.g, e.b), n.setXYZ(31, e.r, e.g, e.b), n.setXYZ(32, s.r, s.g, s.b), n.setXYZ(33, s.r, s.g, s.b), n.setXYZ(34, s.r, s.g, s.b), n.setXYZ(35, s.r, s.g, s.b), n.setXYZ(36, s.r, s.g, s.b), n.setXYZ(37, s.r, s.g, s.b), n.setXYZ(38, i.r, i.g, i.b), n.setXYZ(39, i.r, i.g, i.b), n.setXYZ(40, r.r, r.g, r.b), n.setXYZ(41, r.r, r.g, r.b), n.setXYZ(42, r.r, r.g, r.b), n.setXYZ(43, r.r, r.g, r.b), n.setXYZ(44, r.r, r.g, r.b), n.setXYZ(45, r.r, r.g, r.b), n.setXYZ(46, r.r, r.g, r.b), n.setXYZ(47, r.r, r.g, r.b), n.setXYZ(48, r.r, r.g, r.b), n.setXYZ(49, r.r, r.g, r.b), n.needsUpdate = !0, this
    }
    update() {
      const t = this.geometry,
        e = this.pointMap;
      let s, i;
      if (xu.projectionMatrixInverse.copy(this.camera.projectionMatrixInverse), !0 === this.camera.reversedDepth) s = 1, i = 0;
      else if (2e3 === this.camera.coordinateSystem) s = -1, i = 1;
      else {
        if (2001 !== this.camera.coordinateSystem) throw new Error("THREE.CameraHelper.update(): Invalid coordinate system: " + this.camera.coordinateSystem);
        s = 0, i = 1
      }
      bu("c", e, t, xu, 0, 0, s), bu("t", e, t, xu, 0, 0, i), bu("n1", e, t, xu, -1, -1, s), bu("n2", e, t, xu, 1, -1, s), bu("n3", e, t, xu, -1, 1, s), bu("n4", e, t, xu, 1, 1, s), bu("f1", e, t, xu, -1, -1, i), bu("f2", e, t, xu, 1, -1, i), bu("f3", e, t, xu, -1, 1, i), bu("f4", e, t, xu, 1, 1, i), bu("u1", e, t, xu, .7, 1.1, s), bu("u2", e, t, xu, -.7, 1.1, s), bu("u3", e, t, xu, 0, 2, s), bu("cf1", e, t, xu, -1, 0, i), bu("cf2", e, t, xu, 1, 0, i), bu("cf3", e, t, xu, 0, -1, i), bu("cf4", e, t, xu, 0, 1, i), bu("cn1", e, t, xu, -1, 0, s), bu("cn2", e, t, xu, 1, 0, s), bu("cn3", e, t, xu, 0, -1, s), bu("cn4", e, t, xu, 0, 1, s), t.getAttribute("position").needsUpdate = !0
    }
    dispose() {
      super.dispose(), this.geometry.dispose(), this.material.dispose()
    }
  };

function bu(t, e, s, i, r, n, a) {
  fu.set(r, n, a).unproject(i);
  const o = e[t];
  if (void 0 !== o) {
    const t = s.getAttribute("position");
    for (let e = 0, s = o.length; e < s; e++) t.setXYZ(o[e], fu.x, fu.y, fu.z)
  }
}
var wu, Mu, Su = new vi,
  _u = class extends ua {
    constructor(t, e = 16776960) {
      const s = new Uint16Array([0, 1, 1, 2, 2, 3, 3, 0, 4, 5, 5, 6, 6, 7, 7, 4, 0, 4, 1, 5, 2, 6, 3, 7]),
        i = new Float32Array(24),
        r = new cr;
      r.setIndex(new Wi(s, 1)), r.setAttribute("position", new Wi(i, 3)), super(r, new Kn({
        color: e,
        toneMapped: !1
      })), this.object = t, this.type = "BoxHelper", this.matrixAutoUpdate = !1, this.update()
    }
    update() {
      if (void 0 !== this.object && Su.setFromObject(this.object), Su.isEmpty()) return;
      const t = Su.min,
        e = Su.max,
        s = this.geometry.attributes.position,
        i = s.array;
      i[0] = e.x, i[1] = e.y, i[2] = e.z, i[3] = t.x, i[4] = e.y, i[5] = e.z, i[6] = t.x, i[7] = t.y, i[8] = e.z, i[9] = e.x, i[10] = t.y, i[11] = e.z, i[12] = e.x, i[13] = e.y, i[14] = t.z, i[15] = t.x, i[16] = e.y, i[17] = t.z, i[18] = t.x, i[19] = t.y, i[20] = t.z, i[21] = e.x, i[22] = t.y, i[23] = t.z, s.needsUpdate = !0, this.geometry.computeBoundingSphere()
    }
    setFromObject(t) {
      return this.object = t, this.update(), this
    }
    copy(t, e) {
      return super.copy(t, e), this.object = t.object, this
    }
    dispose() {
      super.dispose(), this.geometry.dispose(), this.material.dispose()
    }
  },
  Au = class extends ua {
    constructor(t, e = 16776960) {
      const s = new Uint16Array([0, 1, 1, 2, 2, 3, 3, 0, 4, 5, 5, 6, 6, 7, 7, 4, 0, 4, 1, 5, 2, 6, 3, 7]),
        i = new cr;
      i.setIndex(new Wi(s, 1)), i.setAttribute("position", new Qi([1, 1, 1, -1, 1, 1, -1, -1, 1, 1, -1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1], 3)), super(i, new Kn({
        color: e,
        toneMapped: !1
      })), this.box = t, this.type = "Box3Helper", this.geometry.computeBoundingSphere()
    }
    updateMatrixWorld(t) {
      const e = this.box;
      e.isEmpty() || (e.getCenter(this.position), e.getSize(this.scale), this.scale.multiplyScalar(.5), super.updateMatrixWorld(t))
    }
    dispose() {
      super.dispose(), this.geometry.dispose(), this.material.dispose()
    }
  },
  Tu = class extends oa {
    constructor(t, e = 1, s = 16776960) {
      const i = s,
        r = new cr;
      r.setAttribute("position", new Qi([1, -1, 0, -1, 1, 0, -1, -1, 0, 1, 1, 0, -1, 1, 0, -1, -1, 0, 1, -1, 0, 1, 1, 0], 3)), r.computeBoundingSphere(), super(r, new Kn({
        color: i,
        toneMapped: !1
      })), this.type = "PlaneHelper", this.plane = t, this.size = e;
      const n = new cr;
      n.setAttribute("position", new Qi([1, 1, 0, -1, 1, 0, -1, -1, 0, 1, 1, 0, -1, -1, 0, 1, -1, 0], 3)), n.computeBoundingSphere(), this.add(new en(n, new Wr({
        color: i,
        opacity: .2,
        transparent: !0,
        depthWrite: !1,
        toneMapped: !1
      })))
    }
    updateMatrixWorld(t) {
      this.position.set(0, 0, 0), this.scale.set(.5 * this.size, .5 * this.size, 1), this.lookAt(this.plane.normal), this.translateZ(-this.plane.constant), super.updateMatrixWorld(t)
    }
    dispose() {
      super.dispose(), this.geometry.dispose(), this.material.dispose(), this.children[0].geometry.dispose(), this.children[0].material.dispose()
    }
  },
  zu = new He,
  Cu = class extends Hs {
    constructor(t = new He(0, 0, 1), e = new He(0, 0, 0), s = 1, i = 16776960, r = .2 * s, n = .2 * r) {
      super(), this.type = "ArrowHelper", void 0 === wu && ((wu = new cr).setAttribute("position", new Qi([0, 0, 0, 0, 1, 0], 3)), (Mu = new Na(.5, 1, 5, 1)).translate(0, -.5, 0)), this.position.copy(e), this.line = new oa(wu, new Kn({
        color: i,
        toneMapped: !1
      })), this.line.matrixAutoUpdate = !1, this.add(this.line), this.cone = new en(Mu, new Wr({
        color: i,
        toneMapped: !1
      })), this.cone.matrixAutoUpdate = !1, this.add(this.cone), this.setDirection(t), this.setLength(s, r, n)
    }
    setDirection(t) {
      if (t.y > .99999) this.quaternion.set(0, 0, 0, 1);
      else if (t.y < -.99999) this.quaternion.set(1, 0, 0, 0);
      else {
        zu.set(t.z, 0, -t.x).normalize();
        const e = Math.acos(t.y);
        this.quaternion.setFromAxisAngle(zu, e)
      }
    }
    setLength(t, e = .2 * t, s = .2 * e) {
      this.line.scale.set(1, Math.max(1e-4, t - e), 1), this.line.updateMatrix(), this.cone.scale.set(s, e, s), this.cone.position.y = t, this.cone.updateMatrix()
    }
    setColor(t) {
      this.line.material.color.set(t), this.cone.material.color.set(t)
    }
    copy(t) {
      return super.copy(t, !1), this.line.copy(t.line), this.cone.copy(t.cone), this
    }
    dispose() {
      super.dispose(), this.line.geometry.dispose(), this.line.material.dispose(), this.cone.geometry.dispose(), this.cone.material.dispose()
    }
  },
  Iu = class extends ua {
    constructor(t = 1) {
      const e = [0, 0, 0, t, 0, 0, 0, 0, 0, 0, t, 0, 0, 0, 0, 0, 0, t],
        s = new cr;
      s.setAttribute("position", new Qi(e, 3)), s.setAttribute("color", new Qi([1, 0, 0, 1, .6, 0, 0, 1, 0, .6, 1, 0, 0, 0, 1, 0, .6, 1], 3)), super(s, new Kn({
        vertexColors: !0,
        toneMapped: !1
      })), this.type = "AxesHelper"
    }
    setColors(t, e, s) {
      const i = new ti,
        r = this.geometry.attributes.color.array;
      return i.set(t), i.toArray(r, 0), i.toArray(r, 3), i.set(e), i.toArray(r, 6), i.toArray(r, 9), i.set(s), i.toArray(r, 12), i.toArray(r, 15), this.geometry.attributes.color.needsUpdate = !0, this
    }
    dispose() {
      super.dispose(), this.geometry.dispose(), this.material.dispose()
    }
  },
  Bu = class {
    constructor() {
      this.type = "ShapePath", this.color = new ti, this.subPaths = [], this.currentPath = null, this.userData = {}
    }
    moveTo(t, e) {
      return this.currentPath = new po, this.subPaths.push(this.currentPath), this.currentPath.moveTo(t, e), this
    }
    lineTo(t, e) {
      return this.currentPath.lineTo(t, e), this
    }
    quadraticCurveTo(t, e, s, i) {
      return this.currentPath.quadraticCurveTo(t, e, s, i), this
    }
    bezierCurveTo(t, e, s, i, r, n) {
      return this.currentPath.bezierCurveTo(t, e, s, i, r, n), this
    }
    splineThru(t) {
      return this.currentPath.splineThru(t), this
    }
    toShapes() {
      function t(t, e) {
        let s = !1;
        const i = e.length;
        for (let r = 0, n = i - 1; r < i; n = r++) {
          const i = e[r],
            a = e[n];
          i.y > t.y != a.y > t.y && t.x < (a.x - i.x) * (t.y - i.y) / (a.y - i.y) + i.x && (s = !s)
        }
        return s
      }

      function e(e, s) {
        const i = s.getCenter(new Je);
        if (t(i, e)) return i;
        const r = i.y,
          n = [],
          a = e.length;
        for (let t = 0; t < a; t++) {
          const s = e[t],
            i = e[(t + 1) % a];
          s.y > r != i.y > r && n.push(s.x + (r - s.y) * (i.x - s.x) / (i.y - s.y))
        }
        return n.length > 1 && (n.sort((t, e) => t - e), i.x = (n[0] + n[1]) / 2), i
      }
      let s = this.userData.style && this.userData.style.fillRule || "nonzero";
      "nonzero" !== s && "evenodd" !== s && (ze('Fill-rule "' + s + '" is not supported, falling back to "nonzero".'), s = "nonzero");
      const i = "nonzero" === s ? t => 0 !== t : t => !!(1 & t),
        r = [];
      for (const o of this.subPaths) {
        const t = o.getPoints();
        if (t.length < 3) continue;
        const s = Uo.area(t);
        if (0 === s) continue;
        const i = new Jc;
        for (let e = 0; e < t.length; e++) i.expandByPoint(t[e]);
        r.push({
          subPath: o,
          points: t,
          boundingBox: i,
          interiorPoint: e(t, i),
          absArea: Math.abs(s),
          winding: s < 0 ? -1 : 1,
          container: null,
          exclude: !1,
          role: null
        })
      }
      r.sort((t, e) => e.absArea - t.absArea);
      for (let o = 0; o < r.length; o++) {
        const e = r[o];
        let s = 0;
        for (let i = o - 1; i >= 0; i--) {
          const n = r[i];
          if (n.boundingBox.containsBox(e.boundingBox) && t(e.interiorPoint, n.points)) {
            e.container = n.exclude ? n.container : n, s = n.winding, e.winding += s;
            break
          }
        }
        i(e.winding) === i(s) && (e.exclude = !0)
      }
      for (const o of r) o.exclude || (o.role = null === o.container || "hole" === o.container.role ? "outer" : "hole");
      const n = [],
        a = new Map;
      for (const o of r) {
        if (o.exclude || "outer" !== o.role) continue;
        const t = new mo;
        t.curves = o.subPath.curves, n.push(t), a.set(o, t)
      }
      for (const o of r) {
        if (o.exclude || "hole" !== o.role) continue;
        const t = a.get(o.container);
        if (!t) continue;
        const e = new po;
        e.curves = o.subPath.curves, t.holes.push(e)
      }
      return n
    }
  },
  ku = class extends Oe {
    constructor(t, e = null) {
      super(), this.object = t, this.domElement = e, this.enabled = !0, this.state = -1, this.keys = {}, this.mouseButtons = {
        LEFT: null,
        MIDDLE: null,
        RIGHT: null
      }, this.touches = {
        ONE: null,
        TWO: null
      }
    }
    connect(t) {
      null !== this.domElement && this.disconnect(), this.domElement = t
    }
    disconnect() {}
    dispose() {}
    update() {}
  };

function Ou(t, e, s, i) {
  const r = function(t) {
    switch (t) {
      case b:
      case 1010:
        return {
          byteLength: 1, components: 1
        };
      case 1012:
      case 1011:
      case 1016:
        return {
          byteLength: 2, components: 1
        };
      case 1017:
      case 1018:
        return {
          byteLength: 2, components: 4
        };
      case A:
      case 1013:
      case T:
        return {
          byteLength: 4, components: 1
        };
      case 35902:
      case 35899:
        return {
          byteLength: 4, components: 3
        }
    }
    throw new Error(`THREE.TextureUtils: Unknown texture type ${t}.`)
  }(i);
  switch (s) {
    case 1021:
      return t * e;
    case L:
    case F:
      return t * e / r.components * r.byteLength;
    case 1030:
    case 1031:
      return t * e * 2 / r.components * r.byteLength;
    case 1022:
      return t * e * 3 / r.components * r.byteLength;
    case E:
    case 1033:
      return t * e * 4 / r.components * r.byteLength;
    case 33776:
    case 33777:
      return Math.floor((t + 3) / 4) * Math.floor((e + 3) / 4) * 8;
    case 33778:
    case 33779:
      return Math.floor((t + 3) / 4) * Math.floor((e + 3) / 4) * 16;
    case 35841:
    case 35843:
      return Math.max(t, 16) * Math.max(e, 8) / 4;
    case 35840:
    case 35842:
      return Math.max(t, 8) * Math.max(e, 8) / 2;
    case 36196:
    case 37492:
    case 37488:
    case 37489:
      return Math.floor((t + 3) / 4) * Math.floor((e + 3) / 4) * 8;
    case 37496:
    case 37490:
    case 37491:
    case 37808:
      return Math.floor((t + 3) / 4) * Math.floor((e + 3) / 4) * 16;
    case 37809:
      return Math.floor((t + 4) / 5) * Math.floor((e + 3) / 4) * 16;
    case 37810:
      return Math.floor((t + 4) / 5) * Math.floor((e + 4) / 5) * 16;
    case 37811:
      return Math.floor((t + 5) / 6) * Math.floor((e + 4) / 5) * 16;
    case 37812:
      return Math.floor((t + 5) / 6) * Math.floor((e + 5) / 6) * 16;
    case 37813:
      return Math.floor((t + 7) / 8) * Math.floor((e + 4) / 5) * 16;
    case 37814:
      return Math.floor((t + 7) / 8) * Math.floor((e + 5) / 6) * 16;
    case 37815:
      return Math.floor((t + 7) / 8) * Math.floor((e + 7) / 8) * 16;
    case 37816:
      return Math.floor((t + 9) / 10) * Math.floor((e + 4) / 5) * 16;
    case 37817:
      return Math.floor((t + 9) / 10) * Math.floor((e + 5) / 6) * 16;
    case 37818:
      return Math.floor((t + 9) / 10) * Math.floor((e + 7) / 8) * 16;
    case 37819:
      return Math.floor((t + 9) / 10) * Math.floor((e + 9) / 10) * 16;
    case 37820:
      return Math.floor((t + 11) / 12) * Math.floor((e + 9) / 10) * 16;
    case 37821:
      return Math.floor((t + 11) / 12) * Math.floor((e + 11) / 12) * 16;
    case 36492:
    case 36494:
    case 36495:
      return Math.ceil(t / 4) * Math.ceil(e / 4) * 16;
    case 36283:
    case 36284:
      return Math.ceil(t / 4) * Math.ceil(e / 4) * 8;
    case 36285:
    case 36286:
      return Math.ceil(t / 4) * Math.ceil(e / 4) * 16
  }
  throw new Error(`Unable to determine texture byte length for ${s} format.`)
}
var Pu = class {
  static contain(t, e) {
    return function(t, e) {
      const s = t.image && t.image.width ? t.image.width / t.image.height : 1;
      return s > e ? (t.repeat.x = 1, t.repeat.y = s / e, t.offset.x = 0, t.offset.y = (1 - t.repeat.y) / 2) : (t.repeat.x = e / s, t.repeat.y = 1, t.offset.x = (1 - t.repeat.x) / 2, t.offset.y = 0), t
    }(t, e)
  }
  static cover(t, e) {
    return function(t, e) {
      const s = t.image && t.image.width ? t.image.width / t.image.height : 1;
      return s > e ? (t.repeat.x = e / s, t.repeat.y = 1, t.offset.x = (1 - t.repeat.x) / 2, t.offset.y = 0) : (t.repeat.x = 1, t.repeat.y = s / e, t.offset.x = 0, t.offset.y = (1 - t.repeat.y) / 2), t
    }(t, e)
  }
  static fill(t) {
    return function(t) {
      return t.repeat.x = 1, t.repeat.y = 1, t.offset.x = 0, t.offset.y = 0, t
    }(t)
  }
  static getByteLength(t, e, s, i) {
    return Ou(t, e, s, i)
  }
};
"undefined" != typeof __THREE_DEVTOOLS__ && __THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register", {
  detail: {
    revision: "186"
  }
})), "undefined" != typeof window && (window.__THREE__ ? ze("WARNING: Multiple instances of Three.js being imported.") : window.__THREE__ = "186");
export {
  ec as $, C as $a, qt as $i, vr as $n, E as $r, Xl as $t, Wi as A, Ko as Aa, Y as Ai, oa as An, Ie as Ao, fr as Ar, qa as At, Ra as B, sh as Ba, F as Bi, v as Bn, _c as Br, si as Bt, mn as C, se as Ca, R as Ci, Lh as Cn, _e as Co, jh as Cr, gu as Ct, Au as D, re as Da, Q as Di, ul as Dn, Be as Do, Il as Dr, te as Dt, vi as E, ee as Ea, wt as Ei, Bs as En, hh as Eo, Yo as Er, ae as Et, bl as F, ic as Fa, ph as Fi, Sh as Fn, xa as Fr, il as Ft, es as G, Bc as Ga, Xt as Gi, Jt as Gn, Jh as Gr, he as Gt, Fc as H, Zi as Ha, ps as Hi, x as Hn, oo as Hr, kn as Ht, vu as I, ue as Ia, jr as Ii, da as In, pa as Ir, $i as It, Aa as J, b as Ja, st as Ji, $h as Jn, Ne as Jr, Ca as Jt, me as K, Oc as Ka, ke as Ki, Kh as Kn, Wh as Kr, uu as Kt, za as L, th as La, Nc as Li, ua as Ln, du as Lr, Qi as Lt, Dl as M, cl as Ma, Ut as Mi, Kn as Mn, Tu as Mr, Oe as Mt, w as N, as as Na, D as Ni, no as Nn, Cl as Nr, ka as Nt, Oa as O, qh as Oa, K as Oi, El as On, Se as Oo, po as Or, ie as Ot, Gh as P, Pu as Pa, U as Pi, ao as Pn, au as Pr, Jo as Pt, ku as Q, A as Qa, jt as Qi, i as Qn, Ft as Qr, Ho as Qt, Pa as R, eh as Ra, Pl as Ri, y as Rn, Va as Rr, T as Rt, Rh as S, Kt as Sa, Dt as Si, Ht as Sn, Ou as So, Nt as Sr, kl as St, Jc as T, oe as Ta, bt as Ti, Xo as Tn, Ae as To, jl as Tr, La as Tt, ti as U, qi as Ua, Ic as Ui, g as Un, ho as Ur, Pn as Ut, h as V, Yi as Va, ye as Vi, f as Vn, xc as Vr, Ma as Vt, Uh as W, Hi as Wa, o as Wi, Wt as Wn, qe as Wr, Rc as Wt, nl as X, B as Xa, St as Xi, Ct as Xn, Mt as Xr, dl as Xt, Sa as Y, O as Ya, At as Yi, Tt as Yn, _t as Yr, z as Yt, Na as Z, k as Za, rt as Zi, zt as Zn, it as Zr, cu as Zt, cc as _, Tl as _a, $ as _i, Bt as _n, Rt as _o, c as _r, Qh as _t, Xh as a, Bu as aa, ft as ai, Fl as an, Hh as ao, en as ar, kh as at, Lt as b, br as ba, H as bi, de as bn, ve as bo, p as br, Ia as bt, Ac as c, xn as ca, at as ci, Xi as cn, xs as co, wh as cr, Ea as ct, sc as d, hs as da, lt as di, _ as dn, ms as do,
  xh as dr, ys as dt, ri as ea, W as ei, ol as en, I as eo, Vl as er, Ba as et, Cu as f, sr as fa, ct as fi, ur as fn, ce as fo, gh as fr, yn as ft, Yl as g, lo as ga, tt as gi, It as gn, Pt as go, l as gr, $t as gt, fc as h, Rl as ha, vt as hi, Ot as hn, Et as ho, fh as hr, Gt as ht, Tc as i, $o as ia, yt as ii, vn as in, ds as io, vs as ir, ro as it, cr as j, us as ja, J as ji, Qc as jn, Go as jr, Is as jt, _u as k, r as ka, G as ki, gl as kn, ze as ko, _l as kr, Wa as kt, Ih as l, ru as la, ot as li, Gi as ln, gs as lo, vh as lr, Uc as lt, uc as m, Dc as ma, dt as mi, Bh as mn, ih as mo, mh as mr, Fi as mt, P as n, ah as na, pt as ni, Yt as nn, Je as no, jc as nr, hl as nt, rl as o, Uo as oa, xt as oi, Pc as on, wa as oo, Wr as or, Ja as ot, n as p, Qo as pa, ut as pi, pr as pn, Gs as po, yh as pr, ll as pt, _a as q, uh as qa, Zo as qi, Ll as qn, et as qr, Xs as qt, Ol as r, mo as ra, mt as ri, Zt as rn, He as ro, Ge as rr, io as rt, Cc as s, M as sa, nt as si, zn as sn, ba as so, bh as sr, uo as st, Vt as t, dh as ta, gt as ti, rs as tn, S as to, We as tr, Ta as tt, Ha as u, pn as ua, ht as ui, Ji as un, le as uo, Mh as ur, fs as ut, Gl as v, tu as va, Z as vi, kt as vn, oh as vo, m as vr, N as vt, Dh as w, Kl as wa, j as wi, Vr as wn, ch as wo, Hs as wr, Ph as wt, Qn as x, ne as xa, X as xi, Qt as xn, Ce as xo, u as xr, a as xt, Iu as y, Pr as ya, q as yi, pe as yn, be as yo, d as yr, V as yt, Ka as z, xi as za, L as zi, Oh as zn, gc as zr, ii as zt
};