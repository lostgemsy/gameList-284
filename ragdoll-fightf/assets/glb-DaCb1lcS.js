import {
  $n as e,
  $t as a,
  A as s,
  An as t,
  Br as i,
  C as n,
  Cr as r,
  Dr as c,
  E as o,
  Fr as b,
  Ft as l,
  G as d,
  Gr as h,
  Hn as p,
  In as f,
  Ir as g,
  Jn as u,
  Kn as m,
  Ln as x,
  Ma as k,
  Mn as v,
  Nr as R,
  Qi as T,
  Rn as F,
  St as w,
  U as j,
  Un as A,
  V as E,
  Wi as D,
  Wn as S,
  Wr as P,
  _a as L,
  _n as G,
  _r as q,
  a as O,
  ao as K,
  ar as _,
  br as M,
  ca as y,
  fa as N,
  fn as H,
  gn as C,
  gr as J,
  in as z,
  ir as I,
  j as U,
  ja as W,
  kr as V,
  mn as B,
  mr as X,
  no as Q,
  or as Y,
  pn as Z,
  pr as $,
  qn as ee,
  qt as ae,
  ro as se,
  sn as te,
  tr as ie,
  ua as ne,
  wr as re,
  xr as ce
} from "./three.core-D9dzpl3p.js";
import {
  c as oe,
  d as be,
  n as le,
  r as de
} from "./bootn-fnIuvHz5.js";
import {
  t as he
} from "./assetv-Bh2W2qzb.js";
import {
  d as pe,
  i as fe
} from "./models-JdC1XyZo.js";

function ge(e) {
  const a = new Map,
    s = new Map,
    t = e.clone();
  return ue(e, t, function(e, t) {
    a.set(t, e), s.set(e, t)
  }), t.traverse(function(e) {
    if (!e.isSkinnedMesh) return;
    const t = e,
      i = a.get(e),
      n = i.skeleton.bones;
    t.skeleton = i.skeleton.clone(), t.bindMatrix.copy(i.bindMatrix), t.skeleton.bones = n.map(function(e) {
      return s.get(e)
    }), t.bind(t.skeleton, t.bindMatrix)
  }), t
}

function ue(e, a, s) {
  s(e, a);
  for (let t = 0; t < e.children.length; t++) ue(e.children[t], a.children[t], s)
}
var me = class extends m {
  constructor(e) {
    super(e), this.dracoLoader = null, this.ktx2Loader = null, this.meshoptDecoder = null, this.pluginCallbacks = [], this.register(function(e) {
      return new we(e)
    }), this.register(function(e) {
      return new je(e)
    }), this.register(function(e) {
      return new Oe(e)
    }), this.register(function(e) {
      return new Ke(e)
    }), this.register(function(e) {
      return new _e(e)
    }), this.register(function(e) {
      return new Ee(e)
    }), this.register(function(e) {
      return new De(e)
    }), this.register(function(e) {
      return new Se(e)
    }), this.register(function(e) {
      return new Pe(e)
    }), this.register(function(e) {
      return new Fe(e)
    }), this.register(function(e) {
      return new Le(e)
    }), this.register(function(e) {
      return new Ae(e)
    }), this.register(function(e) {
      return new qe(e)
    }), this.register(function(e) {
      return new Ge(e)
    }), this.register(function(e) {
      return new Re(e)
    }), this.register(function(e) {
      return new Me(e, ve.EXT_MESHOPT_COMPRESSION)
    }), this.register(function(e) {
      return new Me(e, ve.KHR_MESHOPT_COMPRESSION)
    }), this.register(function(e) {
      return new ye(e)
    })
  }
  load(e, a, s, t) {
    const i = this;
    let n;
    if ("" !== this.resourcePath) n = this.resourcePath;
    else if ("" !== this.path) {
      const a = ee.extractUrlBase(e);
      n = ee.resolveURL(a, this.path)
    } else n = ee.extractUrlBase(e);
    this.manager.itemStart(e);
    const r = function(a) {
        t ? t(a) : console.error(a), i.manager.itemError(e), i.manager.itemEnd(e)
      },
      c = new l(this.manager);
    c.setPath(this.path), c.setResponseType("arraybuffer"), c.setRequestHeader(this.requestHeader), c.setWithCredentials(this.withCredentials), c.load(e, function(s) {
      try {
        i.parse(s, n, function(s) {
          a(s), i.manager.itemEnd(e)
        }, r)
      } catch (t) {
        r(t)
      }
    }, s, r)
  }
  setDRACOLoader(e) {
    return this.dracoLoader = e, this
  }
  setKTX2Loader(e) {
    return this.ktx2Loader = e, this
  }
  setMeshoptDecoder(e) {
    return this.meshoptDecoder = e, this
  }
  register(e) {
    return -1 === this.pluginCallbacks.indexOf(e) && this.pluginCallbacks.push(e), this
  }
  unregister(e) {
    return -1 !== this.pluginCallbacks.indexOf(e) && this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e), 1), this
  }
  parse(e, a, s, t) {
    let i;
    const n = {},
      r = {},
      c = new TextDecoder;
    if ("string" == typeof e) i = JSON.parse(e);
    else if (e instanceof ArrayBuffer)
      if (c.decode(new Uint8Array(e, 0, 4)) === Ne) {
        try {
          n[ve.KHR_BINARY_GLTF] = new He(e)
        } catch (b) {
          return void(t && t(b))
        }
        i = JSON.parse(n[ve.KHR_BINARY_GLTF].content)
      } else i = JSON.parse(c.decode(e));
    else i = e;
    if (void 0 === i.asset || i.asset.version[0] < 2) return void(t && t(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported.")));
    const o = new ba(i, {
      path: a || this.resourcePath || "",
      crossOrigin: this.crossOrigin,
      requestHeader: this.requestHeader,
      manager: this.manager,
      ktx2Loader: this.ktx2Loader,
      meshoptDecoder: this.meshoptDecoder
    });
    o.fileLoader.setRequestHeader(this.requestHeader);
    for (let l = 0; l < this.pluginCallbacks.length; l++) {
      const e = this.pluginCallbacks[l](o);
      e.name || console.error("THREE.GLTFLoader: Invalid plugin found: missing name"), r[e.name] = e, n[e.name] = !0
    }
    if (i.extensionsUsed)
      for (let l = 0; l < i.extensionsUsed.length; ++l) {
        const e = i.extensionsUsed[l],
          a = i.extensionsRequired || [];
        switch (e) {
          case ve.KHR_MATERIALS_UNLIT:
            n[e] = new Te;
            break;
          case ve.KHR_DRACO_MESH_COMPRESSION:
            n[e] = new Ce(i, this.dracoLoader);
            break;
          case ve.KHR_TEXTURE_TRANSFORM:
            n[e] = new Je;
            break;
          case ve.KHR_MESH_QUANTIZATION:
            n[e] = new ze;
            break;
          default:
            a.indexOf(e) >= 0 && void 0 === r[e] && console.warn('THREE.GLTFLoader: Unknown extension "' + e + '".')
        }
      }
    o.setExtensions(n), o.setPlugins(r), o.parse(s, t)
  }
  parseAsync(e, a) {
    const s = this;
    return new Promise(function(t, i) {
      s.parse(e, a, t, i)
    })
  }
};

function xe() {
  let e = {};
  return {
    get: function(a) {
      return e[a]
    },
    add: function(a, s) {
      e[a] = s
    },
    remove: function(a) {
      delete e[a]
    },
    removeAll: function() {
      e = {}
    }
  }
}

function ke(e, a, s) {
  const t = e.json.materials[a];
  return t.extensions && t.extensions[s] ? t.extensions[s] : null
}
var ve = {
    KHR_BINARY_GLTF: "KHR_binary_glTF",
    KHR_DRACO_MESH_COMPRESSION: "KHR_draco_mesh_compression",
    KHR_LIGHTS_PUNCTUAL: "KHR_lights_punctual",
    KHR_MATERIALS_CLEARCOAT: "KHR_materials_clearcoat",
    KHR_MATERIALS_DISPERSION: "KHR_materials_dispersion",
    KHR_MATERIALS_IOR: "KHR_materials_ior",
    KHR_MATERIALS_SHEEN: "KHR_materials_sheen",
    KHR_MATERIALS_SPECULAR: "KHR_materials_specular",
    KHR_MATERIALS_TRANSMISSION: "KHR_materials_transmission",
    KHR_MATERIALS_IRIDESCENCE: "KHR_materials_iridescence",
    KHR_MATERIALS_ANISOTROPY: "KHR_materials_anisotropy",
    KHR_MATERIALS_UNLIT: "KHR_materials_unlit",
    KHR_MATERIALS_VOLUME: "KHR_materials_volume",
    KHR_TEXTURE_BASISU: "KHR_texture_basisu",
    KHR_TEXTURE_TRANSFORM: "KHR_texture_transform",
    KHR_MESH_QUANTIZATION: "KHR_mesh_quantization",
    KHR_MATERIALS_EMISSIVE_STRENGTH: "KHR_materials_emissive_strength",
    EXT_MATERIALS_BUMP: "EXT_materials_bump",
    EXT_TEXTURE_WEBP: "EXT_texture_webp",
    EXT_TEXTURE_AVIF: "EXT_texture_avif",
    EXT_MESHOPT_COMPRESSION: "EXT_meshopt_compression",
    KHR_MESHOPT_COMPRESSION: "KHR_meshopt_compression",
    EXT_MESH_GPU_INSTANCING: "EXT_mesh_gpu_instancing"
  },
  Re = class {
    constructor(e) {
      this.parser = e, this.name = ve.KHR_LIGHTS_PUNCTUAL, this.cache = {
        refs: {},
        uses: {}
      }
    }
    _markDefs() {
      const e = this.parser,
        a = this.parser.json.nodes || [];
      for (let s = 0, t = a.length; s < t; s++) {
        const t = a[s];
        t.extensions && t.extensions[this.name] && void 0 !== t.extensions[this.name].light && e._addNodeRef(this.cache, t.extensions[this.name].light)
      }
    }
    _loadLight(e) {
      const a = this.parser,
        s = "light:" + e;
      let t = a.cache.get(s);
      if (t) return t;
      const i = a.json,
        n = ((i.extensions && i.extensions[this.name] || {}).lights || [])[e];
      let r;
      const c = new j(16777215);
      void 0 !== n.color && c.setRGB(n.color[0], n.color[1], n.color[2], S);
      const o = void 0 !== n.range ? n.range : 0;
      switch (n.type) {
        case "directional":
          r = new w(c), r.target.position.set(0, 0, -1), r.add(r.target);
          break;
        case "point":
          r = new R(c), r.distance = o;
          break;
        case "spot":
          r = new L(c), r.distance = o, n.spot = n.spot || {}, n.spot.innerConeAngle = void 0 !== n.spot.innerConeAngle ? n.spot.innerConeAngle : 0, n.spot.outerConeAngle = void 0 !== n.spot.outerConeAngle ? n.spot.outerConeAngle : Math.PI / 4, r.angle = n.spot.outerConeAngle, r.penumbra = 1 - n.spot.innerConeAngle / n.spot.outerConeAngle, r.target.position.set(0, 0, -1), r.add(r.target);
          break;
        default:
          throw new Error("THREE.GLTFLoader: Unexpected light type: " + n.type)
      }
      return r.position.set(0, 0, 0), ta(r, n), void 0 !== n.intensity && (r.intensity = n.intensity), r.name = a.createUniqueName(n.name || "light_" + e), t = Promise.resolve(r), a.cache.add(s, t), t
    }
    getDependency(e, a) {
      if ("light" === e) return this._loadLight(a)
    }
    createNodeAttachment(e) {
      const a = this,
        s = this.parser,
        t = s.json.nodes[e],
        i = (t.extensions && t.extensions[this.name] || {}).light;
      return void 0 === i ? null : this._loadLight(i).then(function(e) {
        return s._getNodeRef(a.cache, i, e)
      })
    }
  },
  Te = class {
    constructor() {
      this.name = ve.KHR_MATERIALS_UNLIT
    }
    getMaterialType() {
      return Y
    }
    extendParams(e, a, s) {
      const t = [];
      e.color = new j(1, 1, 1), e.opacity = 1;
      const i = a.pbrMetallicRoughness;
      if (i) {
        if (Array.isArray(i.baseColorFactor)) {
          const a = i.baseColorFactor;
          e.color.setRGB(a[0], a[1], a[2], S), e.opacity = a[3]
        }
        void 0 !== i.baseColorTexture && t.push(s.assignTexture(e, "map", i.baseColorTexture, T))
      }
      return Promise.all(t)
    }
  },
  Fe = class {
    constructor(e) {
      this.parser = e, this.name = ve.KHR_MATERIALS_EMISSIVE_STRENGTH
    }
    extendMaterialParams(e, a) {
      const s = ke(this.parser, e, this.name);
      return null === s || void 0 !== s.emissiveStrength && (a.emissiveIntensity = s.emissiveStrength), Promise.resolve()
    }
  },
  we = class {
    constructor(e) {
      this.parser = e, this.name = ve.KHR_MATERIALS_CLEARCOAT
    }
    getMaterialType(e) {
      return null !== ke(this.parser, e, this.name) ? $ : null
    }
    extendMaterialParams(e, a) {
      const s = ke(this.parser, e, this.name);
      if (null === s) return Promise.resolve();
      const t = [];
      if (void 0 !== s.clearcoatFactor && (a.clearcoat = s.clearcoatFactor), void 0 !== s.clearcoatTexture && t.push(this.parser.assignTexture(a, "clearcoatMap", s.clearcoatTexture)), void 0 !== s.clearcoatRoughnessFactor && (a.clearcoatRoughness = s.clearcoatRoughnessFactor), void 0 !== s.clearcoatRoughnessTexture && t.push(this.parser.assignTexture(a, "clearcoatRoughnessMap", s.clearcoatRoughnessTexture)), void 0 !== s.clearcoatNormalTexture && (t.push(this.parser.assignTexture(a, "clearcoatNormalMap", s.clearcoatNormalTexture)), void 0 !== s.clearcoatNormalTexture.scale)) {
        const e = s.clearcoatNormalTexture.scale;
        a.clearcoatNormalScale = new Q(e, e)
      }
      return Promise.all(t)
    }
  },
  je = class {
    constructor(e) {
      this.parser = e, this.name = ve.KHR_MATERIALS_DISPERSION
    }
    getMaterialType(e) {
      return null !== ke(this.parser, e, this.name) ? $ : null
    }
    extendMaterialParams(e, a) {
      const s = ke(this.parser, e, this.name);
      return null === s || (a.dispersion = void 0 !== s.dispersion ? s.dispersion : 0), Promise.resolve()
    }
  },
  Ae = class {
    constructor(e) {
      this.parser = e, this.name = ve.KHR_MATERIALS_IRIDESCENCE
    }
    getMaterialType(e) {
      return null !== ke(this.parser, e, this.name) ? $ : null
    }
    extendMaterialParams(e, a) {
      const s = ke(this.parser, e, this.name);
      if (null === s) return Promise.resolve();
      const t = [];
      return void 0 !== s.iridescenceFactor && (a.iridescence = s.iridescenceFactor), void 0 !== s.iridescenceTexture && t.push(this.parser.assignTexture(a, "iridescenceMap", s.iridescenceTexture)), void 0 !== s.iridescenceIor && (a.iridescenceIOR = s.iridescenceIor), void 0 === a.iridescenceThicknessRange && (a.iridescenceThicknessRange = [100, 400]), void 0 !== s.iridescenceThicknessMinimum && (a.iridescenceThicknessRange[0] = s.iridescenceThicknessMinimum), void 0 !== s.iridescenceThicknessMaximum && (a.iridescenceThicknessRange[1] = s.iridescenceThicknessMaximum), void 0 !== s.iridescenceThicknessTexture && t.push(this.parser.assignTexture(a, "iridescenceThicknessMap", s.iridescenceThicknessTexture)), Promise.all(t)
    }
  },
  Ee = class {
    constructor(e) {
      this.parser = e, this.name = ve.KHR_MATERIALS_SHEEN
    }
    getMaterialType(e) {
      return null !== ke(this.parser, e, this.name) ? $ : null
    }
    extendMaterialParams(e, a) {
      const s = ke(this.parser, e, this.name);
      if (null === s) return Promise.resolve();
      const t = [];
      if (a.sheenColor = new j(0, 0, 0), a.sheenRoughness = 0, a.sheen = 1, void 0 !== s.sheenColorFactor) {
        const e = s.sheenColorFactor;
        a.sheenColor.setRGB(e[0], e[1], e[2], S)
      }
      return void 0 !== s.sheenRoughnessFactor && (a.sheenRoughness = s.sheenRoughnessFactor), void 0 !== s.sheenColorTexture && t.push(this.parser.assignTexture(a, "sheenColorMap", s.sheenColorTexture, T)), void 0 !== s.sheenRoughnessTexture && t.push(this.parser.assignTexture(a, "sheenRoughnessMap", s.sheenRoughnessTexture)), Promise.all(t)
    }
  },
  De = class {
    constructor(e) {
      this.parser = e, this.name = ve.KHR_MATERIALS_TRANSMISSION
    }
    getMaterialType(e) {
      return null !== ke(this.parser, e, this.name) ? $ : null
    }
    extendMaterialParams(e, a) {
      const s = ke(this.parser, e, this.name);
      if (null === s) return Promise.resolve();
      const t = [];
      return void 0 !== s.transmissionFactor && (a.transmission = s.transmissionFactor), void 0 !== s.transmissionTexture && t.push(this.parser.assignTexture(a, "transmissionMap", s.transmissionTexture)), Promise.all(t)
    }
  },
  Se = class {
    constructor(e) {
      this.parser = e, this.name = ve.KHR_MATERIALS_VOLUME
    }
    getMaterialType(e) {
      return null !== ke(this.parser, e, this.name) ? $ : null
    }
    extendMaterialParams(e, a) {
      const s = ke(this.parser, e, this.name);
      if (null === s) return Promise.resolve();
      const t = [];
      a.thickness = void 0 !== s.thicknessFactor ? s.thicknessFactor : 0, void 0 !== s.thicknessTexture && t.push(this.parser.assignTexture(a, "thicknessMap", s.thicknessTexture)), a.attenuationDistance = s.attenuationDistance || 1 / 0;
      const i = s.attenuationColor || [1, 1, 1];
      return a.attenuationColor = (new j).setRGB(i[0], i[1], i[2], S), Promise.all(t)
    }
  },
  Pe = class {
    constructor(e) {
      this.parser = e, this.name = ve.KHR_MATERIALS_IOR
    }
    getMaterialType(e) {
      return null !== ke(this.parser, e, this.name) ? $ : null
    }
    extendMaterialParams(e, a) {
      const s = ke(this.parser, e, this.name);
      return null === s || (a.ior = void 0 !== s.ior ? s.ior : 1.5, 0 === a.ior && (a.ior = 1e3)), Promise.resolve()
    }
  },
  Le = class {
    constructor(e) {
      this.parser = e, this.name = ve.KHR_MATERIALS_SPECULAR
    }
    getMaterialType(e) {
      return null !== ke(this.parser, e, this.name) ? $ : null
    }
    extendMaterialParams(e, a) {
      const s = ke(this.parser, e, this.name);
      if (null === s) return Promise.resolve();
      const t = [];
      a.specularIntensity = void 0 !== s.specularFactor ? s.specularFactor : 1, void 0 !== s.specularTexture && t.push(this.parser.assignTexture(a, "specularIntensityMap", s.specularTexture));
      const i = s.specularColorFactor || [1, 1, 1];
      return a.specularColor = (new j).setRGB(i[0], i[1], i[2], S), void 0 !== s.specularColorTexture && t.push(this.parser.assignTexture(a, "specularColorMap", s.specularColorTexture, T)), Promise.all(t)
    }
  },
  Ge = class {
    constructor(e) {
      this.parser = e, this.name = ve.EXT_MATERIALS_BUMP
    }
    getMaterialType(e) {
      return null !== ke(this.parser, e, this.name) ? $ : null
    }
    extendMaterialParams(e, a) {
      const s = ke(this.parser, e, this.name);
      if (null === s) return Promise.resolve();
      const t = [];
      return a.bumpScale = void 0 !== s.bumpFactor ? s.bumpFactor : 1, void 0 !== s.bumpTexture && t.push(this.parser.assignTexture(a, "bumpMap", s.bumpTexture)), Promise.all(t)
    }
  },
  qe = class {
    constructor(e) {
      this.parser = e, this.name = ve.KHR_MATERIALS_ANISOTROPY
    }
    getMaterialType(e) {
      return null !== ke(this.parser, e, this.name) ? $ : null
    }
    extendMaterialParams(e, a) {
      const s = ke(this.parser, e, this.name);
      if (null === s) return Promise.resolve();
      const t = [];
      return void 0 !== s.anisotropyStrength && (a.anisotropy = s.anisotropyStrength), void 0 !== s.anisotropyRotation && (a.anisotropyRotation = s.anisotropyRotation), void 0 !== s.anisotropyTexture && t.push(this.parser.assignTexture(a, "anisotropyMap", s.anisotropyTexture)), Promise.all(t)
    }
  },
  Oe = class {
    constructor(e) {
      this.parser = e, this.name = ve.KHR_TEXTURE_BASISU
    }
    loadTexture(e) {
      const a = this.parser,
        s = a.json,
        t = s.textures[e];
      if (!t.extensions || !t.extensions[this.name]) return null;
      const i = t.extensions[this.name],
        n = a.options.ktx2Loader;
      if (!n) {
        if (s.extensionsRequired && s.extensionsRequired.indexOf(this.name) >= 0) throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");
        return null
      }
      return a.loadTextureImage(e, i.source, n)
    }
  },
  Ke = class {
    constructor(e) {
      this.parser = e, this.name = ve.EXT_TEXTURE_WEBP
    }
    loadTexture(e) {
      const a = this.name,
        s = this.parser,
        t = s.json,
        i = t.textures[e];
      if (!i.extensions || !i.extensions[a]) return null;
      const n = i.extensions[a],
        r = t.images[n.source];
      let c = s.textureLoader;
      if (r.uri) {
        const e = s.options.manager.getHandler(r.uri);
        null !== e && (c = e)
      }
      return s.loadTextureImage(e, n.source, c)
    }
  },
  _e = class {
    constructor(e) {
      this.parser = e, this.name = ve.EXT_TEXTURE_AVIF
    }
    loadTexture(e) {
      const a = this.name,
        s = this.parser,
        t = s.json,
        i = t.textures[e];
      if (!i.extensions || !i.extensions[a]) return null;
      const n = i.extensions[a],
        r = t.images[n.source];
      let c = s.textureLoader;
      if (r.uri) {
        const e = s.options.manager.getHandler(r.uri);
        null !== e && (c = e)
      }
      return s.loadTextureImage(e, n.source, c)
    }
  },
  Me = class {
    constructor(e, a) {
      this.name = a, this.parser = e
    }
    loadBufferView(e) {
      const a = this.parser.json,
        s = a.bufferViews[e];
      if (s.extensions && s.extensions[this.name]) {
        const e = s.extensions[this.name],
          t = this.parser.getDependency("buffer", e.buffer),
          i = this.parser.options.meshoptDecoder;
        if (!i || !i.supported) {
          if (a.extensionsRequired && a.extensionsRequired.indexOf(this.name) >= 0) throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");
          return null
        }
        return t.then(function(a) {
          const s = e.count,
            t = e.byteStride,
            n = new Uint8Array(a, e.byteOffset || 0, e.byteLength || 0);
          return i.decodeGltfBufferAsync ? i.decodeGltfBufferAsync(s, t, n, e.mode, e.filter).then(function(e) {
            return e.buffer
          }) : i.ready.then(function() {
            const a = new ArrayBuffer(s * t);
            return i.decodeGltfBuffer(new Uint8Array(a), s, t, n, e.mode, e.filter), a
          })
        })
      }
      return null
    }
  },
  ye = class {
    constructor(e) {
      this.name = ve.EXT_MESH_GPU_INSTANCING, this.parser = e
    }
    createNodeMesh(e) {
      const a = this.parser.json,
        s = a.nodes[e];
      if (!s.extensions || !s.extensions[this.name] || void 0 === s.mesh) return null;
      const t = a.meshes[s.mesh];
      for (const c of t.primitives)
        if (c.mode !== Ve.TRIANGLES && c.mode !== Ve.TRIANGLE_STRIP && c.mode !== Ve.TRIANGLE_FAN && void 0 !== c.mode) return null;
      const i = s.extensions[this.name].attributes,
        n = [],
        r = {};
      for (const c in i) n.push(this.parser.getDependency("accessor", i[c]).then(e => (r[c] = e, r[c])));
      return n.length < 1 ? null : (n.push(this.parser.createNodeMesh(e)), Promise.all(n).then(e => {
        const a = e.pop(),
          s = a.isGroup ? a.children : [a],
          t = e[0].count,
          i = [];
        for (const n of s) {
          const e = new I,
            a = new se,
            s = new P,
            c = new se(1, 1, 1),
            o = new te(n.geometry, n.material, t);
          for (let i = 0; i < t; i++) r.TRANSLATION && a.fromBufferAttribute(r.TRANSLATION, i), r.ROTATION && s.fromBufferAttribute(r.ROTATION, i), r.SCALE && c.fromBufferAttribute(r.SCALE, i), o.setMatrixAt(i, e.compose(a, s, c));
          let b = null;
          for (const t in r)
            if ("_COLOR_0" === t) {
              const e = r[t];
              o.instanceColor = new z(e.array, e.itemSize, e.normalized)
            } else if ("TRANSLATION" !== t && "ROTATION" !== t && "SCALE" !== t) {
            if (null === b) {
              const e = o.geometry;
              b = new U, b.name = e.name;
              for (const a in e.attributes) b.setAttribute(a, e.attributes[a]);
              for (const a in e.morphAttributes) b.morphAttributes[a] = e.morphAttributes[a];
              null !== e.index && b.setIndex(e.index), b.morphTargetsRelative = e.morphTargetsRelative;
              for (const a of e.groups) b.addGroup(a.start, a.count, a.materialIndex);
              null !== e.boundingBox && (b.boundingBox = e.boundingBox.clone()), null !== e.boundingSphere && (b.boundingSphere = e.boundingSphere.clone()), b.drawRange.start = e.drawRange.start, b.drawRange.count = e.drawRange.count, b.userData = Object.assign({}, e.userData), o.geometry = b
            }
            const e = r[t];
            b.setAttribute(t, new z(e.array, e.itemSize, e.normalized))
          }
          re.prototype.copy.call(o, n), this.parser.assignFinalMaterial(o), i.push(o)
        }
        return a.isGroup ? (a.clear(), a.add(...i), a) : i[0]
      }))
    }
  },
  Ne = "glTF",
  He = class {
    constructor(e) {
      this.name = ve.KHR_BINARY_GLTF, this.content = null, this.body = null;
      const a = new DataView(e, 0, 12),
        s = new TextDecoder;
      if (this.header = {
          magic: s.decode(new Uint8Array(e.slice(0, 4))),
          version: a.getUint32(4, !0),
          length: a.getUint32(8, !0)
        }, this.header.magic !== Ne) throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");
      if (this.header.version < 2) throw new Error("THREE.GLTFLoader: Legacy binary file detected.");
      const t = this.header.length - 12,
        i = new DataView(e, 12);
      let n = 0;
      for (; n < t;) {
        const a = i.getUint32(n, !0);
        n += 4;
        const t = i.getUint32(n, !0);
        if (n += 4, 1313821514 === t) {
          const t = new Uint8Array(e, 12 + n, a);
          this.content = s.decode(t)
        } else if (5130562 === t) {
          const s = 12 + n;
          this.body = e.slice(s, s + a)
        }
        n += a
      }
      if (null === this.content) throw new Error("THREE.GLTFLoader: JSON content not found.")
    }
  },
  Ce = class {
    constructor(e, a) {
      if (!a) throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");
      this.name = ve.KHR_DRACO_MESH_COMPRESSION, this.json = e, this.dracoLoader = a, this.dracoLoader.preload()
    }
    decodePrimitive(e, a) {
      const s = this.json,
        t = this.dracoLoader,
        i = e.extensions[this.name].bufferView,
        n = e.extensions[this.name].attributes,
        r = {},
        c = {},
        o = {};
      for (const b in n) {
        const e = Ze[b] || b.toLowerCase();
        r[e] = n[b]
      }
      for (const b in e.attributes) {
        const a = Ze[b] || b.toLowerCase();
        if (void 0 !== n[b]) {
          const t = s.accessors[e.attributes[b]];
          o[a] = Be[t.componentType].name, c[a] = !0 === t.normalized
        }
      }
      return a.getDependency("bufferView", i).then(function(e) {
        return new Promise(function(a, s) {
          t.decodeDracoFile(e, function(e) {
            for (const a in e.attributes) {
              const s = c[a];
              void 0 !== s && (e.attributes[a].normalized = s)
            }
            a(e)
          }, r, o, S, s)
        })
      })
    }
  },
  Je = class {
    constructor() {
      this.name = ve.KHR_TEXTURE_TRANSFORM
    }
    extendTexture(e, a) {
      if ((void 0 === a.texCoord || a.texCoord === e.channel) && void 0 === a.offset && void 0 === a.rotation && void 0 === a.scale) return e;
      if (e = e.clone(), void 0 !== a.texCoord && (e.channel = a.texCoord), void 0 !== a.offset && e.offset.fromArray(a.offset), void 0 !== a.rotation && (e.rotation = a.rotation), void 0 !== a.scale && e.repeat.fromArray(a.scale), void 0 !== a.rotation) {
        const a = Math.cos(e.rotation),
          s = Math.sin(e.rotation);
        e.matrix.set(e.repeat.x * a, e.repeat.y * s, e.offset.x, -e.repeat.x * s, e.repeat.y * a, e.offset.y, 0, 0, 1), e.matrixAutoUpdate = !1
      }
      return e.needsUpdate = !0, e
    }
  },
  ze = class {
    constructor() {
      this.name = ve.KHR_MESH_QUANTIZATION
    }
  },
  Ie = class extends B {
    constructor(e, a, s, t) {
      super(e, a, s, t)
    }
    copySampleValue_(e) {
      const a = this.resultBuffer,
        s = this.sampleValues,
        t = this.valueSize,
        i = e * t * 3 + t;
      for (let n = 0; n !== t; n++) a[n] = s[i + n];
      return a
    }
    interpolate_(e, a, s, t) {
      const i = this.resultBuffer,
        n = this.sampleValues,
        r = this.valueSize,
        c = 2 * r,
        o = 3 * r,
        b = t - a,
        l = (s - a) / b,
        d = l * l,
        h = d * l,
        p = e * o,
        f = p - o,
        g = -2 * h + 3 * d,
        u = h - d,
        m = 1 - g,
        x = u - d + l;
      for (let k = 0; k !== r; k++) i[k] = m * n[f + k + r] + x * (n[f + k + c] * b) + g * n[p + k + r] + u * (n[p + k] * b);
      return i
    }
  },
  Ue = new P,
  We = class extends Ie {
    interpolate_(e, a, s, t) {
      const i = super.interpolate_(e, a, s, t);
      return Ue.fromArray(i).normalize().toArray(i), i
    }
  },
  Ve = {
    FLOAT: 5126,
    FLOAT_MAT3: 35675,
    FLOAT_MAT4: 35676,
    FLOAT_VEC2: 35664,
    FLOAT_VEC3: 35665,
    FLOAT_VEC4: 35666,
    LINEAR: 9729,
    REPEAT: 10497,
    SAMPLER_2D: 35678,
    POINTS: 0,
    LINES: 1,
    LINE_LOOP: 2,
    LINE_STRIP: 3,
    TRIANGLES: 4,
    TRIANGLE_STRIP: 5,
    TRIANGLE_FAN: 6,
    UNSIGNED_BYTE: 5121,
    UNSIGNED_SHORT: 5123
  },
  Be = {
    5120: Int8Array,
    5121: Uint8Array,
    5122: Int16Array,
    5123: Uint16Array,
    5125: Uint32Array,
    5126: Float32Array
  },
  Xe = {
    9728: q,
    9729: F,
    9984: ce,
    9985: A,
    9986: M,
    9987: p
  },
  Qe = {
    33071: E,
    33648: J,
    10497: D
  },
  Ye = {
    SCALAR: 1,
    VEC2: 2,
    VEC3: 3,
    VEC4: 4,
    MAT2: 4,
    MAT3: 9,
    MAT4: 16
  },
  Ze = {
    POSITION: "position",
    NORMAL: "normal",
    TANGENT: "tangent",
    TEXCOORD_0: "uv",
    TEXCOORD_1: "uv1",
    TEXCOORD_2: "uv2",
    TEXCOORD_3: "uv3",
    COLOR_0: "color",
    WEIGHTS_0: "skinWeight",
    JOINTS_0: "skinIndex"
  },
  $e = {
    scale: "scale",
    translation: "position",
    rotation: "quaternion",
    weights: "morphTargetInfluences"
  },
  ea = {
    CUBICSPLINE: void 0,
    LINEAR: G,
    STEP: C
  };

function aa(e) {
  return void 0 === e.DefaultMaterial && (e.DefaultMaterial = new X({
    color: 16777215,
    emissive: 0,
    metalness: 1,
    roughness: 1,
    transparent: !1,
    depthTest: !0,
    side: 0
  })), e.DefaultMaterial
}

function sa(e, a, s) {
  for (const t in s.extensions) void 0 === e[t] && (a.userData.gltfExtensions = a.userData.gltfExtensions || {}, a.userData.gltfExtensions[t] = s.extensions[t])
}

function ta(e, a) {
  void 0 !== a.extras && ("object" == typeof a.extras ? Object.assign(e.userData, a.extras) : console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, " + a.extras))
}

function ia(e, a) {
  if (e.updateMorphTargets(), void 0 !== a.weights)
    for (let s = 0, t = a.weights.length; s < t; s++) e.morphTargetInfluences[s] = a.weights[s];
  if (a.extras && Array.isArray(a.extras.targetNames)) {
    const s = a.extras.targetNames;
    if (e.morphTargetInfluences.length === s.length) {
      e.morphTargetDictionary = {};
      for (let a = 0, t = s.length; a < t; a++) e.morphTargetDictionary[s[a]] = a
    } else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")
  }
}

function na(e) {
  let a;
  const s = e.extensions && e.extensions[ve.KHR_DRACO_MESH_COMPRESSION];
  if (a = s ? "draco:" + s.bufferView + ":" + s.indices + ":" + ra(s.attributes) : e.indices + ":" + ra(e.attributes) + ":" + e.mode, void 0 !== e.targets)
    for (let t = 0, i = e.targets.length; t < i; t++) a += ":" + ra(e.targets[t]);
  return a
}

function ra(e) {
  let a = "";
  const s = Object.keys(e).sort();
  for (let t = 0, i = s.length; t < i; t++) a += s[t] + ":" + e[s[t]] + ";";
  return a
}

function ca(e) {
  switch (e) {
    case Int8Array:
      return 1 / 127;
    case Uint8Array:
      return 1 / 255;
    case Int16Array:
      return 1 / 32767;
    case Uint16Array:
      return 1 / 65535;
    default:
      throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")
  }
}
var oa = new I,
  ba = class {
    constructor(e = {}, s = {}) {
      this.json = e, this.extensions = {}, this.plugins = {}, this.options = s, this.cache = new xe, this.associations = new Map, this.primitiveCache = {}, this.nodeCache = {}, this.meshCache = {
        refs: {},
        uses: {}
      }, this.cameraCache = {
        refs: {},
        uses: {}
      }, this.lightCache = {
        refs: {},
        uses: {}
      }, this.sourceCache = {}, this.textureCache = {}, this.nodeNamesUsed = {};
      let t = !1,
        i = -1,
        n = !1,
        r = -1;
      if ("undefined" != typeof navigator && void 0 !== navigator.userAgent) {
        const e = navigator.userAgent;
        t = !0 === /^((?!chrome|android).)*safari/i.test(e);
        const a = e.match(/Version\/(\d+)/);
        i = t && a ? parseInt(a[1], 10) : -1, n = e.indexOf("Firefox") > -1, r = n ? e.match(/Firefox\/([0-9]+)\./)[1] : -1
      }
      this.textureLoader = "undefined" == typeof createImageBitmap || t && i < 17 || n && r < 98 ? new k(this.options.manager) : new a(this.options.manager), this.textureLoader.setCrossOrigin(this.options.crossOrigin), this.textureLoader.setRequestHeader(this.options.requestHeader), this.fileLoader = new l(this.options.manager), this.fileLoader.setResponseType("arraybuffer"), "use-credentials" === this.options.crossOrigin && this.fileLoader.setWithCredentials(!0)
    }
    setExtensions(e) {
      this.extensions = e
    }
    setPlugins(e) {
      this.plugins = e
    }
    parse(e, a) {
      const s = this,
        t = this.json,
        i = this.extensions;
      this.cache.removeAll(), this.nodeCache = {}, this._invokeAll(function(e) {
        return e._markDefs && e._markDefs()
      }), Promise.all(this._invokeAll(function(e) {
        return e.beforeRoot && e.beforeRoot()
      })).then(function() {
        return Promise.all([s.getDependencies("scene"), s.getDependencies("animation"), s.getDependencies("camera")])
      }).then(function(a) {
        const n = {
          scene: a[0][t.scene || 0],
          scenes: a[0],
          animations: a[1],
          cameras: a[2],
          asset: t.asset,
          parser: s,
          userData: {}
        };
        return sa(i, n, t), ta(n, t), Promise.all(s._invokeAll(function(e) {
          return e.afterRoot && e.afterRoot(n)
        })).then(function() {
          for (const e of n.scenes) e.updateMatrixWorld();
          e(n)
        })
      }).catch(a)
    }
    _markDefs() {
      const e = this.json.nodes || [],
        a = this.json.skins || [],
        s = this.json.meshes || [];
      for (let t = 0, i = a.length; t < i; t++) {
        const s = a[t].joints;
        for (let a = 0, t = s.length; a < t; a++) e[s[a]].isBone = !0
      }
      for (let t = 0, i = e.length; t < i; t++) {
        const a = e[t];
        void 0 !== a.mesh && (this._addNodeRef(this.meshCache, a.mesh), void 0 !== a.skin && (s[a.mesh].isSkinnedMesh = !0)), void 0 !== a.camera && this._addNodeRef(this.cameraCache, a.camera)
      }
    }
    _addNodeRef(e, a) {
      void 0 !== a && (void 0 === e.refs[a] && (e.refs[a] = e.uses[a] = 0), e.refs[a]++)
    }
    _getNodeRef(e, a, s) {
      if (e.refs[a] <= 1) return s;
      const t = s.clone(),
        i = (e, a) => {
          const s = this.associations.get(e);
          null != s && this.associations.set(a, s);
          for (const [t, n] of e.children.entries()) i(n, a.children[t])
        };
      return i(s, t), t.name += "_instance_" + e.uses[a]++, t
    }
    _invokeOne(e) {
      const a = Object.values(this.plugins);
      a.push(this);
      for (let s = 0; s < a.length; s++) {
        const t = e(a[s]);
        if (t) return t
      }
      return null
    }
    _invokeAll(e) {
      const a = Object.values(this.plugins);
      a.unshift(this);
      const s = [];
      for (let t = 0; t < a.length; t++) {
        const i = e(a[t]);
        i && s.push(i)
      }
      return s
    }
    getDependency(e, a) {
      const s = e + ":" + a;
      let t = this.cache.get(s);
      if (!t) {
        switch (e) {
          case "scene":
            t = this.loadScene(a);
            break;
          case "node":
            t = this._invokeOne(function(e) {
              return e.loadNode && e.loadNode(a)
            });
            break;
          case "mesh":
            t = this._invokeOne(function(e) {
              return e.loadMesh && e.loadMesh(a)
            });
            break;
          case "accessor":
            t = this.loadAccessor(a);
            break;
          case "bufferView":
            t = this._invokeOne(function(e) {
              return e.loadBufferView && e.loadBufferView(a)
            });
            break;
          case "buffer":
            t = this.loadBuffer(a);
            break;
          case "material":
            t = this._invokeOne(function(e) {
              return e.loadMaterial && e.loadMaterial(a)
            });
            break;
          case "texture":
            t = this._invokeOne(function(e) {
              return e.loadTexture && e.loadTexture(a)
            });
            break;
          case "skin":
            t = this.loadSkin(a);
            break;
          case "animation":
            t = this._invokeOne(function(e) {
              return e.loadAnimation && e.loadAnimation(a)
            });
            break;
          case "camera":
            t = this.loadCamera(a);
            break;
          default:
            if (t = this._invokeOne(function(s) {
                return s != this && s.getDependency && s.getDependency(e, a)
              }), !t) throw new Error("Unknown type: " + e)
        }
        this.cache.add(s, t)
      }
      return t
    }
    getDependencies(e) {
      let a = this.cache.get(e);
      if (!a) {
        const s = this;
        a = Promise.all((this.json[e + ("mesh" === e ? "es" : "s")] || []).map(function(a, t) {
          return s.getDependency(e, t)
        })), this.cache.add(e, a)
      }
      return a
    }
    loadBuffer(e) {
      const a = this.json.buffers[e],
        s = this.fileLoader;
      if (a.type && "arraybuffer" !== a.type) throw new Error("THREE.GLTFLoader: " + a.type + " buffer type is not supported.");
      if (void 0 === a.uri && 0 === e) return Promise.resolve(this.extensions[ve.KHR_BINARY_GLTF].body);
      const t = this.options;
      return new Promise(function(e, i) {
        s.load(ee.resolveURL(a.uri, t.path), e, void 0, function() {
          i(new Error('THREE.GLTFLoader: Failed to load buffer "' + a.uri + '".'))
        })
      })
    }
    loadBufferView(e) {
      const a = this.json.bufferViews[e];
      return this.getDependency("buffer", a.buffer).then(function(e) {
        const s = a.byteOffset || 0;
        return e.slice(s, s + (a.byteLength || 0))
      })
    }
    loadAccessor(e) {
      const a = this,
        t = this.json,
        i = this.json.accessors[e];
      if (void 0 === i.bufferView && void 0 === i.sparse) {
        const e = Ye[i.type],
          a = !0 === i.normalized,
          t = new(0, Be[i.componentType])(i.count * e);
        return Promise.resolve(new s(t, e, a))
      }
      const n = [];
      return n.push(void 0 !== i.bufferView ? this.getDependency("bufferView", i.bufferView) : null), void 0 !== i.sparse && (n.push(this.getDependency("bufferView", i.sparse.indices.bufferView)), n.push(this.getDependency("bufferView", i.sparse.values.bufferView))), Promise.all(n).then(function(e) {
        const n = e[0],
          r = Ye[i.type],
          c = Be[i.componentType],
          o = c.BYTES_PER_ELEMENT,
          b = i.byteOffset || 0,
          l = void 0 !== i.bufferView ? t.bufferViews[i.bufferView].byteStride : void 0,
          d = !0 === i.normalized;
        let h, p;
        if (l && l !== o * r) {
          const e = Math.floor(b / l),
            s = "InterleavedBuffer:" + i.bufferView + ":" + i.componentType + ":" + e + ":" + i.count;
          let t = a.cache.get(s);
          t || (h = new c(n, e * l, i.count * l / o), t = new H(h, l / o), a.cache.add(s, t)), p = new Z(t, r, b % l / o, d)
        } else h = null === n ? new c(i.count * r) : new c(n, b, i.count * r), p = new s(h, r, d);
        if (void 0 !== i.sparse) {
          const a = i.sparse.values.byteOffset || 0,
            t = new(0, Be[i.sparse.indices.componentType])(e[1], i.sparse.indices.byteOffset || 0, i.sparse.count * Ye.SCALAR),
            o = new c(e[2], a, i.sparse.count * r);
          null !== n && (p = new s(p.array.slice(), p.itemSize, p.normalized)), p.normalized = !1;
          for (let e = 0, s = t.length; e < s; e++) {
            const a = t[e];
            if (p.setX(a, o[e * r]), r >= 2 && p.setY(a, o[e * r + 1]), r >= 3 && p.setZ(a, o[e * r + 2]), r >= 4 && p.setW(a, o[e * r + 3]), r >= 5) throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")
          }
          p.normalized = d
        }
        return p
      })
    }
    loadTexture(e) {
      const a = this.json,
        s = a.textures[e].source,
        t = a.images[s];
      let i = this.textureLoader;
      if (t.uri) {
        const e = this.options.manager.getHandler(t.uri);
        null !== e && (i = e)
      }
      return this.loadTextureImage(e, s, i)
    }
    loadTextureImage(e, a, s) {
      const t = this,
        i = this.json,
        n = i.textures[e],
        r = i.images[a],
        c = (r.uri || r.bufferView) + ":" + n.sampler;
      if (this.textureCache[c]) return this.textureCache[c];
      const o = this.loadImageSource(a, s).then(function(a) {
        a.flipY = !1, a.name = n.name || r.name || "", "" === a.name && "string" == typeof r.uri && !1 === r.uri.startsWith("data:image/") && (a.name = r.uri);
        const s = (i.samplers || {})[n.sampler] || {};
        return a.magFilter = Xe[s.magFilter] || 1006, a.minFilter = Xe[s.minFilter] || 1008, a.wrapS = Qe[s.wrapS] || 1e3, a.wrapT = Qe[s.wrapT] || 1e3, a.generateMipmaps = !a.isCompressedTexture && 1003 !== a.minFilter && 1006 !== a.minFilter, t.associations.set(a, {
          textures: e
        }), a
      }).catch(function() {
        return null
      });
      return this.textureCache[c] = o, o
    }
    loadImageSource(e, a) {
      const s = this.json,
        t = this.options;
      if (void 0 !== this.sourceCache[e]) return this.sourceCache[e].then(e => e.clone());
      const i = s.images[e],
        n = self.URL || self.webkitURL;
      let r = i.uri || "",
        c = !1;
      if (void 0 !== i.bufferView) r = this.getDependency("bufferView", i.bufferView).then(function(e) {
        c = !0;
        const a = new Blob([e], {
          type: i.mimeType
        });
        return r = n.createObjectURL(a), r
      });
      else if (void 0 === i.uri) throw new Error("THREE.GLTFLoader: Image " + e + " is missing URI and bufferView");
      const o = Promise.resolve(r).then(function(e) {
        return new Promise(function(s, i) {
          let n = s;
          !0 === a.isImageBitmapLoader && (n = function(e) {
            const a = new W(e);
            a.needsUpdate = !0, s(a)
          }), a.load(ee.resolveURL(e, t.path), n, void 0, i)
        })
      }).then(function(e) {
        var a;
        return !0 === c && n.revokeObjectURL(r), ta(e, i), e.userData.mimeType = i.mimeType || ((a = i.uri).search(/\.jpe?g($|\?)/i) > 0 || 0 === a.search(/^data\:image\/jpeg/) ? "image/jpeg" : a.search(/\.webp($|\?)/i) > 0 || 0 === a.search(/^data\:image\/webp/) ? "image/webp" : a.search(/\.ktx2($|\?)/i) > 0 || 0 === a.search(/^data\:image\/ktx2/) ? "image/ktx2" : "image/png"), e
      }).catch(function(e) {
        throw console.error("THREE.GLTFLoader: Couldn't load texture", r), e
      });
      return this.sourceCache[e] = o, o
    }
    assignTexture(e, a, s, t) {
      const i = this;
      return this.getDependency("texture", s.index).then(function(n) {
        if (!n) return null;
        if (void 0 !== s.texCoord && s.texCoord > 0 && ((n = n.clone()).channel = s.texCoord), i.extensions[ve.KHR_TEXTURE_TRANSFORM]) {
          const e = void 0 !== s.extensions ? s.extensions[ve.KHR_TEXTURE_TRANSFORM] : void 0;
          if (e) {
            const a = i.associations.get(n);
            n = i.extensions[ve.KHR_TEXTURE_TRANSFORM].extendTexture(n, e), i.associations.set(n, a)
          }
        }
        return void 0 !== t && (n.colorSpace = t), e[a] = n, n
      })
    }
    assignFinalMaterial(a) {
      const s = a.geometry;
      let t = a.material;
      const i = void 0 === s.attributes.tangent,
        n = void 0 !== s.attributes.color,
        r = void 0 === s.attributes.normal;
      if (a.isPoints) {
        const a = "PointsMaterial:" + t.uuid;
        let s = this.cache.get(a);
        s || (s = new g, e.prototype.copy.call(s, t), s.color.copy(t.color), s.map = t.map, s.sizeAttenuation = !1, this.cache.add(a, s)), t = s
      } else if (a.isLine) {
        const a = "LineBasicMaterial:" + t.uuid;
        let s = this.cache.get(a);
        s || (s = new v, e.prototype.copy.call(s, t), s.color.copy(t.color), s.map = t.map, this.cache.add(a, s)), t = s
      }
      if (i || n || r) {
        let e = "ClonedMaterial:" + t.uuid + ":";
        i && (e += "derivative-tangents:"), n && (e += "vertex-colors:"), r && (e += "flat-shading:");
        let a = this.cache.get(e);
        a || (a = t.clone(), n && (a.vertexColors = !0), r && (a.flatShading = !0), i && (a.normalScale && (a.normalScale.y *= -1), a.clearcoatNormalScale && (a.clearcoatNormalScale.y *= -1)), this.cache.add(e, a), this.associations.set(a, this.associations.get(t))), t = a
      }
      a.material = t
    }
    getMaterialType() {
      return X
    }
    loadMaterial(e) {
      const a = this,
        s = this.extensions,
        t = this.json.materials[e];
      let i;
      const n = {},
        r = [];
      if ((t.extensions || {})[ve.KHR_MATERIALS_UNLIT]) {
        const e = s[ve.KHR_MATERIALS_UNLIT];
        i = e.getMaterialType(), r.push(e.extendParams(n, t, a))
      } else {
        const s = t.pbrMetallicRoughness || {};
        if (n.color = new j(1, 1, 1), n.opacity = 1, Array.isArray(s.baseColorFactor)) {
          const e = s.baseColorFactor;
          n.color.setRGB(e[0], e[1], e[2], S), n.opacity = e[3]
        }
        void 0 !== s.baseColorTexture && r.push(a.assignTexture(n, "map", s.baseColorTexture, T)), n.metalness = void 0 !== s.metallicFactor ? s.metallicFactor : 1, n.roughness = void 0 !== s.roughnessFactor ? s.roughnessFactor : 1, void 0 !== s.metallicRoughnessTexture && (r.push(a.assignTexture(n, "metalnessMap", s.metallicRoughnessTexture)), r.push(a.assignTexture(n, "roughnessMap", s.metallicRoughnessTexture))), i = this._invokeOne(function(a) {
          return a.getMaterialType && a.getMaterialType(e)
        }), r.push(Promise.all(this._invokeAll(function(a) {
          return a.extendMaterialParams && a.extendMaterialParams(e, n)
        })))
      }!0 === t.doubleSided && (n.side = 2);
      const c = t.alphaMode || "OPAQUE";
      if ("BLEND" === c ? (n.transparent = !0, n.depthWrite = !1) : (n.transparent = !1, "MASK" === c && (n.alphaTest = void 0 !== t.alphaCutoff ? t.alphaCutoff : .5)), void 0 !== t.normalTexture && i !== Y && (r.push(a.assignTexture(n, "normalMap", t.normalTexture)), n.normalScale = new Q(1, 1), void 0 !== t.normalTexture.scale)) {
        const e = t.normalTexture.scale;
        n.normalScale.set(e, e)
      }
      if (void 0 !== t.occlusionTexture && i !== Y && (r.push(a.assignTexture(n, "aoMap", t.occlusionTexture)), void 0 !== t.occlusionTexture.strength && (n.aoMapIntensity = t.occlusionTexture.strength)), void 0 !== t.emissiveFactor && i !== Y) {
        const e = t.emissiveFactor;
        n.emissive = (new j).setRGB(e[0], e[1], e[2], S)
      }
      return void 0 !== t.emissiveTexture && i !== Y && r.push(a.assignTexture(n, "emissiveMap", t.emissiveTexture, T)), Promise.all(r).then(function() {
        const r = new i(n);
        return t.name && (r.name = t.name), ta(r, t), a.associations.set(r, {
          materials: e
        }), t.extensions && sa(s, r, t), r
      })
    }
    createUniqueName(e) {
      const a = i.sanitizeNodeName(e || "");
      return a in this.nodeNamesUsed ? a + "_" + ++this.nodeNamesUsed[a] : (this.nodeNamesUsed[a] = 0, a)
    }
    loadGeometries(e) {
      const a = this,
        s = this.extensions,
        t = this.primitiveCache;

      function i(e) {
        return s[ve.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(e, a).then(function(s) {
          return la(s, e, a)
        })
      }
      const n = [];
      for (let r = 0, c = e.length; r < c; r++) {
        const s = e[r],
          c = na(s),
          o = t[c];
        if (o) n.push(o.promise);
        else {
          let e;
          e = s.extensions && s.extensions[ve.KHR_DRACO_MESH_COMPRESSION] ? i(s) : la(new U, s, a), s.mode === Ve.TRIANGLE_STRIP ? e = e.then(e => pe(e, 1)) : s.mode === Ve.TRIANGLE_FAN && (e = e.then(e => pe(e, 2))), t[c] = {
            primitive: s,
            promise: e
          }, n.push(e)
        }
      }
      return Promise.all(n)
    }
    loadMesh(e) {
      const a = this,
        s = this.extensions,
        i = this.json.meshes[e],
        n = i.primitives,
        r = [];
      for (let t = 0, c = n.length; t < c; t++) {
        const e = void 0 === n[t].material ? aa(this.cache) : this.getDependency("material", n[t].material);
        r.push(e)
      }
      return r.push(a.loadGeometries(n)), Promise.all(r).then(async function(r) {
        const c = r.slice(0, r.length - 1),
          o = r[r.length - 1],
          l = [];
        for (let h = 0, p = o.length; h < p; h++) {
          const r = o[h],
            d = n[h];
          let p;
          const g = c[h];
          if (d.mode === Ve.TRIANGLES || d.mode === Ve.TRIANGLE_STRIP || d.mode === Ve.TRIANGLE_FAN || void 0 === d.mode) {
            const e = !0 === i.isSkinnedMesh,
              a = r.hasAttribute("skinIndex") && r.hasAttribute("skinWeight");
            e && !1 === a && console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."), p = e && a ? new ne(r, g) : new _(r, g), !0 === p.isSkinnedMesh && p.normalizeSkinWeights()
          } else if (d.mode === Ve.LINES) p = new x(r, g);
          else if (d.mode === Ve.LINE_STRIP) p = new t(r, g);
          else if (d.mode === Ve.LINE_LOOP) p = new f(r, g);
          else {
            if (d.mode !== Ve.POINTS) throw new Error("THREE.GLTFLoader: Primitive mode unsupported: " + d.mode);
            p = new b(r, g)
          }
          Object.keys(p.geometry.morphAttributes).length > 0 && ia(p, i), p.name = a.createUniqueName(i.name || "mesh_" + e), ta(p, i), d.extensions && sa(s, p, d), a.assignFinalMaterial(p), l.push(p)
        }
        for (let s = 0, t = l.length; s < t; s++) a.associations.set(l[s], {
          meshes: e,
          primitives: s
        });
        if (1 === l.length) return i.extensions && sa(s, l[0], i), l[0];
        const d = new ae;
        i.extensions && sa(s, d, i), a.associations.set(d, {
          meshes: e
        });
        for (let e = 0, a = l.length; e < a; e++) d.add(l[e]);
        return d
      })
    }
    loadCamera(e) {
      let a;
      const s = this.json.cameras[e],
        t = s[s.type];
      if (t) return "perspective" === s.type ? a = new V(ie.radToDeg(t.yfov), t.aspectRatio || 1, t.znear || 1, t.zfar || 2e6) : "orthographic" === s.type && (a = new c(-t.xmag, t.xmag, t.ymag, -t.ymag, t.znear, t.zfar)), s.name && (a.name = this.createUniqueName(s.name)), ta(a, s), Promise.resolve(a);
      console.warn("THREE.GLTFLoader: Missing camera parameters.")
    }
    loadSkin(e) {
      const a = this.json.skins[e],
        s = [];
      for (let t = 0, i = a.joints.length; t < i; t++) s.push(this._loadNodeShallow(a.joints[t]));
      return s.push(void 0 !== a.inverseBindMatrices ? this.getDependency("accessor", a.inverseBindMatrices) : null), Promise.all(s).then(function(e) {
        const s = e.pop(),
          t = e,
          i = [],
          n = [];
        for (let r = 0, c = t.length; r < c; r++) {
          const e = t[r];
          if (e) {
            i.push(e);
            const a = new I;
            null !== s && a.fromArray(s.array, 16 * r), n.push(a)
          } else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.', a.joints[r])
        }
        return new y(i, n)
      })
    }
    loadAnimation(e) {
      const a = this,
        s = this.json.animations[e],
        t = s.name ? s.name : "animation_" + e,
        i = [],
        n = [],
        r = [],
        c = [],
        o = [];
      for (let b = 0, l = s.channels.length; b < l; b++) {
        const e = s.channels[b],
          a = s.samplers[e.sampler],
          t = e.target,
          l = void 0 !== s.parameters ? s.parameters[a.input] : a.input,
          d = void 0 !== s.parameters ? s.parameters[a.output] : a.output;
        void 0 !== t.node && (i.push(this.getDependency("node", t.node)), n.push(this.getDependency("accessor", l)), r.push(this.getDependency("accessor", d)), c.push(a), o.push(t))
      }
      return Promise.all([Promise.all(i), Promise.all(n), Promise.all(r), Promise.all(c), Promise.all(o)]).then(function(e) {
        const i = e[0],
          n = e[1],
          r = e[2],
          c = e[3],
          o = e[4],
          b = [];
        for (let s = 0, t = i.length; s < t; s++) {
          const e = i[s],
            t = n[s],
            l = r[s],
            d = c[s],
            h = o[s];
          if (void 0 === e) continue;
          e.updateMatrix && e.updateMatrix();
          const p = a._createAnimationTracks(e, t, l, d, h);
          if (p)
            for (let a = 0; a < p.length; a++) b.push(p[a])
        }
        const l = new O(t, void 0, b);
        return ta(l, s), l
      })
    }
    createNodeMesh(e) {
      const a = this,
        s = this.json.nodes[e];
      return void 0 === s.mesh ? null : a.getDependency("mesh", s.mesh).then(function(e) {
        const t = a._getNodeRef(a.meshCache, s.mesh, e);
        return void 0 !== s.weights && t.traverse(function(e) {
          if (e.isMesh)
            for (let a = 0, t = s.weights.length; a < t; a++) e.morphTargetInfluences[a] = s.weights[a]
        }), t
      })
    }
    loadNode(e) {
      const a = this,
        s = this.json.nodes[e],
        t = a._loadNodeShallow(e),
        i = [],
        n = s.children || [];
      for (let c = 0, o = n.length; c < o; c++) i.push(a.getDependency("node", n[c]));
      const r = void 0 === s.skin ? Promise.resolve(null) : a.getDependency("skin", s.skin);
      return Promise.all([t, Promise.all(i), r]).then(function(e) {
        const a = e[0],
          s = e[1],
          t = e[2];
        null !== t && a.traverse(function(e) {
          e.isSkinnedMesh && e.bind(t, oa)
        });
        for (let i = 0, n = s.length; i < n; i++) a.add(s[i]);
        if (void 0 !== a.userData.pivot && s.length > 0) {
          const e = a.userData.pivot,
            t = s[0];
          a.pivot = (new se).fromArray(e), a.position.x -= e[0], a.position.y -= e[1], a.position.z -= e[2], t.position.set(0, 0, 0), delete a.userData.pivot
        }
        return a
      })
    }
    _loadNodeShallow(e) {
      const a = this.extensions,
        s = this;
      if (void 0 !== this.nodeCache[e]) return this.nodeCache[e];
      const t = this.json.nodes[e],
        i = t.name ? s.createUniqueName(t.name) : "",
        r = [],
        c = s._invokeOne(function(a) {
          return a.createNodeMesh && a.createNodeMesh(e)
        });
      return c && r.push(c), void 0 !== t.camera && r.push(s.getDependency("camera", t.camera).then(function(e) {
        return s._getNodeRef(s.cameraCache, t.camera, e)
      })), s._invokeAll(function(a) {
        return a.createNodeAttachment && a.createNodeAttachment(e)
      }).forEach(function(e) {
        r.push(e)
      }), this.nodeCache[e] = Promise.all(r).then(function(r) {
        let c;
        if (c = !0 === t.isBone ? new n : r.length > 1 ? new ae : 1 === r.length ? r[0] : new re, c !== r[0])
          for (let e = 0, a = r.length; e < a; e++) c.add(r[e]);
        if (t.name && (c.userData.name = t.name, c.name = i), ta(c, t), t.extensions && sa(a, c, t), void 0 !== t.matrix) {
          const e = new I;
          e.fromArray(t.matrix), c.applyMatrix4(e)
        } else void 0 !== t.translation && c.position.fromArray(t.translation), void 0 !== t.rotation && c.quaternion.fromArray(t.rotation), void 0 !== t.scale && c.scale.fromArray(t.scale);
        if (s.associations.has(c)) {
          if (void 0 !== t.mesh && s.meshCache.refs[t.mesh] > 1) {
            const e = s.associations.get(c);
            s.associations.set(c, {
              ...e
            })
          }
        } else s.associations.set(c, {});
        return s.associations.get(c).nodes = e, c
      }), this.nodeCache[e]
    }
    loadScene(a) {
      const s = this.extensions,
        t = this.json.scenes[a],
        i = this,
        n = new ae;
      t.name && (n.name = i.createUniqueName(t.name)), ta(n, t), t.extensions && sa(s, n, t);
      const r = t.nodes || [],
        c = [];
      for (let e = 0, o = r.length; e < o; e++) c.push(i.getDependency("node", r[e]));
      return Promise.all(c).then(function(a) {
        for (let e = 0, s = a.length; e < s; e++) {
          const s = a[e];
          n.add(null !== s.parent ? ge(s) : s)
        }
        return i.associations = (a => {
          const s = new Map;
          for (const [t, n] of i.associations)(t instanceof e || t instanceof W) && s.set(t, n);
          return a.traverse(e => {
            const a = i.associations.get(e);
            null != a && s.set(e, a)
          }), s
        })(n), n
      })
    }
    _createAnimationTracks(e, a, s, t, i) {
      const n = [],
        c = e.name ? e.name : e.uuid,
        o = [];

      function b(e) {
        e.morphTargetInfluences && o.push(e.name ? e.name : e.uuid)
      }
      let l;
      switch ($e[i.path] === $e.weights ? (b(e), e.isGroup && e.children.forEach(b)) : o.push(c), $e[i.path]) {
        case $e.weights:
          l = r;
          break;
        case $e.rotation:
          l = h;
          break;
        case $e.translation:
        case $e.scale:
          l = K;
          break;
        default:
          l = 1 === s.itemSize ? r : K
      }
      const d = void 0 !== t.interpolation ? ea[t.interpolation] : G,
        p = this._getArrayFromAccessor(s);
      for (let r = 0, h = o.length; r < h; r++) {
        const e = new l(o[r] + "." + $e[i.path], a.array, p, d);
        "CUBICSPLINE" === t.interpolation && this._createCubicSplineTrackInterpolant(e), n.push(e)
      }
      return n
    }
    _getArrayFromAccessor(e) {
      let a = e.array;
      if (e.normalized) {
        const e = ca(a.constructor),
          s = new Float32Array(a.length);
        for (let t = 0, i = a.length; t < i; t++) s[t] = a[t] * e;
        a = s
      }
      return a
    }
    _createCubicSplineTrackInterpolant(e) {
      e.createInterpolant = function(e) {
        return new(this instanceof h ? We : Ie)(this.times, this.values, this.getValueSize() / 3, e)
      }, e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline = !0
    }
  };

function la(e, a, s) {
  const t = a.attributes,
    i = [];

  function n(a, t) {
    return s.getDependency("accessor", a).then(function(a) {
      e.setAttribute(t, a)
    })
  }
  for (const r in t) {
    const a = Ze[r] || r.toLowerCase();
    a in e.attributes || i.push(n(t[r], a))
  }
  if (void 0 !== a.indices && !e.index) {
    const t = s.getDependency("accessor", a.indices).then(function(a) {
      e.setIndex(a)
    });
    i.push(t)
  }
  return "srgb-linear" !== d.workingColorSpace && "COLOR_0" in t && console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${d.workingColorSpace}" not supported.`), ta(e, a),
    function(e, a, s) {
      const t = a.attributes,
        i = new o;
      if (void 0 === t.POSITION) return;
      {
        const e = s.json.accessors[t.POSITION],
          a = e.min,
          n = e.max;
        if (void 0 === a || void 0 === n) return void console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");
        if (i.set(new se(a[0], a[1], a[2]), new se(n[0], n[1], n[2])), e.normalized) {
          const a = ca(Be[e.componentType]);
          i.min.multiplyScalar(a), i.max.multiplyScalar(a)
        }
      }
      const n = a.targets;
      if (void 0 !== n) {
        const e = new se,
          a = new se;
        for (let t = 0, i = n.length; t < i; t++) {
          const i = n[t];
          if (void 0 !== i.POSITION) {
            const t = s.json.accessors[i.POSITION],
              n = t.min,
              r = t.max;
            if (void 0 !== n && void 0 !== r) {
              if (a.setX(Math.max(Math.abs(n[0]), Math.abs(r[0]))), a.setY(Math.max(Math.abs(n[1]), Math.abs(r[1]))), a.setZ(Math.max(Math.abs(n[2]), Math.abs(r[2]))), t.normalized) {
                const e = ca(Be[t.componentType]);
                a.multiplyScalar(e)
              }
              e.max(a)
            } else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")
          }
        }
        i.expandByVector(e)
      }
      e.boundingBox = i;
      const r = new N;
      i.getCenter(r.center), r.radius = i.min.distanceTo(i.max) / 2, e.boundingSphere = r
    }(e, a, s), Promise.all(i).then(function() {
      return void 0 !== a.targets ? function(e, a, s) {
        let t = !1,
          i = !1,
          n = !1;
        for (let b = 0, l = a.length; b < l; b++) {
          const e = a[b];
          if (void 0 !== e.POSITION && (t = !0), void 0 !== e.NORMAL && (i = !0), void 0 !== e.COLOR_0 && (n = !0), t && i && n) break
        }
        if (!t && !i && !n) return Promise.resolve(e);
        const r = [],
          c = [],
          o = [];
        for (let b = 0, l = a.length; b < l; b++) {
          const l = a[b];
          if (t) {
            const a = void 0 !== l.POSITION ? s.getDependency("accessor", l.POSITION) : e.attributes.position;
            r.push(a)
          }
          if (i) {
            const a = void 0 !== l.NORMAL ? s.getDependency("accessor", l.NORMAL) : e.attributes.normal;
            c.push(a)
          }
          if (n) {
            const a = void 0 !== l.COLOR_0 ? s.getDependency("accessor", l.COLOR_0) : e.attributes.color;
            o.push(a)
          }
        }
        return Promise.all([Promise.all(r), Promise.all(c), Promise.all(o)]).then(function(a) {
          const s = a[1],
            r = a[2];
          return t && (e.morphAttributes.position = a[0]), i && (e.morphAttributes.normal = s), n && (e.morphAttributes.color = r), e.morphTargetsRelative = !0, e
        })
      }(e, a.targets, s) : e
    })
}
var da = function() {
  var e = new Uint8Array([0, 97, 115, 109, 1, 0, 0, 0, 1, 4, 1, 96, 0, 0, 3, 3, 2, 0, 0, 5, 3, 1, 0, 1, 12, 1, 0, 10, 22, 2, 12, 0, 65, 0, 65, 0, 65, 0, 252, 10, 0, 0, 11, 7, 0, 65, 0, 253, 15, 26, 11]),
    a = new Uint8Array([32, 0, 65, 2, 1, 106, 34, 33, 3, 128, 11, 4, 13, 64, 6, 253, 10, 7, 15, 116, 127, 5, 8, 12, 40, 16, 19, 54, 20, 9, 27, 255, 113, 17, 42, 67, 24, 23, 146, 148, 18, 14, 22, 45, 70, 69, 56, 114, 101, 21, 25, 63, 75, 136, 108, 28, 118, 29, 73, 115]);
  if ("object" != typeof WebAssembly) return {
    supported: !1
  };
  var s, t = WebAssembly.validate(e) ? n("b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuixkbbebeeddddilve9Weeeviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WbwY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbDl79IV9Rbqq:W9Dklbzik94evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaeai86b:q:W:cjbaecitab8Piw83i:q:G:cjbaecefgecjd9hmbkk:JBl8Aud97dur978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaialfgxar9RhodnadTgmmbavaoad;8qbbkaicefhPcj;abad9Uc;WFbGcjdadca0EhsdndndnadTmbaoadfhzcbhHinaeaH9nmdaxaP9RaD6miabaHad2fhOaPaDfhAasaeaH9RaHasfae6EgCcsfgocl4cifcd4hXavcj;cbfaoc9WGgQcetfhLavcj;cbfaQci2fhKavcj;cbfaQfhYcbh8Aaoc;ab6hEincbh3dnawTmbaPa8Acd4fRbbh3kcbh5avcj;cbfh8Eindndndndna3a5cet4ciGgoc9:fPdebdkaxaA9RaQ6mwdnaQTmbavcj;cbfa5aQ2faAaQ;8qbbkaAaCfhAxdkaQTmeavcj;cbfa5aQ2fcbaQ;8kbxekaxaA9RaX6moaoclVcbawEhraAaXfhocbhidnaEmbaxao9Rc;Gb6mbcbhlina8EalfhidndndndndndnaAalco4fRbbgqciGarfPDbedibledibkaipxbbbbbbbbbbbbbbbbpklbxlkaiaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaoclffagRb:q:W:cjbfhoxikaiaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaocwffagRb:q:W:cjbfhoxdkaiaopbbbpklbaoczfhoxekaiaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbahaocdffagRb:q:W:cjbfhokdndndndndndnaqcd4ciGarfPDbedibledibkaiczfpxbbbbbbbbbbbbbbbbpklbxlkaiczfaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaoclffagRb:q:W:cjbfhoxikaiczfaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaocwffagRb:q:W:cjbfhoxdkaiczfaopbbbpklbaoczfhoxekaiczfaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbahaocdffagRb:q:W:cjbfhokdndndndndndnaqcl4ciGarfPDbedibledibkaicafpxbbbbbbbbbbbbbbbbpklbxlkaicafaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaoclffagRb:q:W:cjbfhoxikaicafaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaocwffagRb:q:W:cjbfhoxdkaicafaopbbbpklbaoczfhoxekaicafaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbahaocdffagRb:q:W:cjbfhokdndndndndndnaqco4arfPDbedibledibkaic8Wfpxbbbbbbbbbbbbbbbbpklbxlkaic8Wfaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbaiaoclffaqRb:q:W:cjbfhoxikaic8Wfaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbaiaocwffaqRb:q:W:cjbfhoxdkaic8Wfaopbbbpklbaoczfhoxekaic8WfaopbbdaoRbbgicitpbi:q:G:cjbaiRb:q:W:cjbgipsaoRbegqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbaiaocdffaqRb:q:W:cjbfhokalc;abfhialcjefaQ0meaihlaxao9Rc;Fb0mbkkdnaiaQ9pmbaici4hlinaxao9RcK6mwa8EaifhqdndndndndndnaAaico4fRbbalcoG4ciGarfPDbedibledibkaqpxbbbbbbbbbbbbbbbbpkbbxlkaqaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spkbbahaoclffagRb:q:W:cjbfhoxikaqaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spkbbahaocwffagRb:q:W:cjbfhoxdkaqaopbbbpkbbaoczfhoxekaqaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpkbbahaocdffagRb:q:W:cjbfhokalcdfhlaiczfgiaQ6mbkkaohAaoTmoka8EaQfh8Ea5cefg5cl9hmbkdndndndnawTmbaza8Acd4fRbbglciGPlbedwbkaQTmdavcjdfa8Afhlava8Afpbdbh8Jcbhoinalavcj;cbfaofpblbg8KaYaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaLaofpblbg8NaKaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLg8Fcep9Ta8Fpxeeeeeeeeeeeeeeeegap9op9Hp9rg8Fa8Jp9Ug8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9Abbbaladfgla8Ja8Ma8PpmwDKYqk8AExm35Ps8E8Fg8Fcep9Ta8Faap9op9Hp9rg8Fp9Ug8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9Abbbaladfgla8Ja8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLg8Fcep9Ta8Faap9op9Hp9rg8Fp9Ug8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9Abbbaladfgla8Ja8Ka8LpmwDKYqk8AExm35Ps8E8Fg8Fcep9Ta8Faap9op9Hp9rg8Fp9Ugap9Abbbaladfglaaa8Fa8Fpmlvorlvorlvorlvorp9Ugap9Abbbaladfglaaa8Fa8FpmwDqkwDqkwDqkwDqkp9Ugap9Abbbaladfglaaa8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9AbbbaladfhlaoczfgoaQ6mbxikkaQTmeavcjdfa8Afhlava8Afpbdbh8Jcbhoinalavcj;cbfaofpblbg8KaYaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaLaofpblbg8NaKaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLg8Fcep:nea8Fpxebebebebebebebebgap9op:bep9rg8Fa8Jp:oeg8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9Abbbaladfgla8Ja8Ma8PpmwDKYqk8AExm35Ps8E8Fg8Fcep:nea8Faap9op:bep9rg8Fp:oeg8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9Abbbaladfgla8Ja8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLg8Fcep:nea8Faap9op:bep9rg8Fp:oeg8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9Abbbaladfgla8Ja8Ka8LpmwDKYqk8AExm35Ps8E8Fg8Fcep:nea8Faap9op:bep9rg8Fp:oegap9Abbbaladfglaaa8Fa8Fpmlvorlvorlvorlvorp:oegap9Abbbaladfglaaa8Fa8FpmwDqkwDqkwDqkwDqkp:oegap9Abbbaladfglaaa8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9AbbbaladfhlaoczfgoaQ6mbxdkkaQTmbcbhocbalcl4gl9Rc8FGhiavcjdfa8Afhrava8Afpbdbhainaravcj;cbfaofpblbg8JaYaofpblbg8KpmbzeHdOiAlCvXoQrLg8LaLaofpblbg8MaKaofpblbg8NpmbzeHdOiAlCvXoQrLgypmbezHdiOAlvCXorQLg8Faip:Rea8Falp:Tep9qg8Faap9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9Abbbaradfgraaa8LaypmwDKYqk8AExm35Ps8E8Fg8Faip:Rea8Falp:Tep9qg8Fp9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9Abbbaradfgraaa8Ja8KpmwKDYq8AkEx3m5P8Es8Fg8Ja8Ma8NpmwKDYq8AkEx3m5P8Es8Fg8KpmbezHdiOAlvCXorQLg8Faip:Rea8Falp:Tep9qg8Fp9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9Abbbaradfgraaa8Ja8KpmwDKYqk8AExm35Ps8E8Fg8Faip:Rea8Falp:Tep9qg8Fp9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9AbbbaradfhraoczfgoaQ6mbkka8Aclfg8Aad6mbkdnaCad2goTmbaOavcjdfao;8qbbkdnammbavavcjdfaCcufad2fad;8qbbkaCaHfhHc9:hoaAhPaAmbxlkkaeTmbaDalfhrcbhocuhlinaralaD9RglfaD6mdasaeao9Raoasfae6Eaofgoae6mbkaial9RhPkcbc99axaP9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaokwbz:bjjjbkNsezu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgDce0mbavc;abfcFecje;8kbav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhqaicefgwarfhldnaeTmbcmcsaDceSEhkcbhxcbhmcbhrcbhicbhoindnalaq9nmbc9:hoxikdndnawRbbgDc;Ve0mbavc;abfaoaDcu7gPcl4fcsGcitfgsydlhzasydbhHdndnaDcsGgsak9pmbavaiaPfcsGcdtfydbaxasEhDaxasTgOfhxxekdndnascsSmbcehOasc987asamffcefhDxekalcefhDal8SbbgscFeGhPdndnascu9mmbaDhlxekalcvfhlaPcFbGhPcrhsdninaD8SbbgOcFbGastaPVhPaOcu9kmeaDcefhDascrfgsc8J9hmbxdkkaDcefhlkcehOaPce4cbaPceG9R7amfhDkaDhmkavc;abfaocitfgsaDBdbasazBdlavaicdtfaDBdbavc;abfaocefcsGcitfgsaHBdbasaDBdlaocdfhoaOaifhidnadcd9hmbabarcetfgsaH87ebasclfaD87ebascdfaz87ebxdkabarcdtfgsaHBdbascwfaDBdbasclfazBdbxekdnaDcpe0mbavaiaqaDcsGfRbbgscl4gP9RcsGcdtfydbaxcefgOaPEhDavaias9RcsGcdtfydbaOaPTgzfgOascsGgPEhsaPThPdndnadcd9hmbabarcetfgHax87ebaHclfas87ebaHcdfaD87ebxekabarcdtfgHaxBdbaHcwfasBdbaHclfaDBdbkavaicdtfaxBdbavc;abfaocitfgHaDBdbaHaxBdlavaicefgicsGcdtfaDBdbavc;abfaocefcsGcitfgHasBdbaHaDBdlavaiazfgicsGcdtfasBdbavc;abfaocdfcsGcitfgDaxBdbaDasBdlaocifhoaiaPfhiaOaPfhxxekaxcbalRbbgsEgHaDc;:eSgDfhOascsGhAdndnascl4gCmbaOcefhzxekaOhzavaiaC9RcsGcdtfydbhOkdndnaAmbazcefhxxekazhxavaias9RcsGcdtfydbhzkdndnaDTmbalcefhDxekalcdfhDal8SbegPcFeGhsdnaPcu9kmbalcofhHascFbGhscrhldninaD8SbbgPcFbGaltasVhsaPcu9kmeaDcefhDalcrfglc8J9hmbkaHhDxekaDcefhDkasce4cbasceG9R7amfgmhHkdndnaCcsSmbaDhsxekaDcefhsaD8SbbglcFeGhPdnalcu9kmbaDcvfhOaPcFbGhPcrhldninas8SbbgDcFbGaltaPVhPaDcu9kmeascefhsalcrfglc8J9hmbkaOhsxekascefhskaPce4cbaPceG9R7amfgmhOkdndnaAcsSmbashlxekascefhlas8SbbgDcFeGhPdnaDcu9kmbascvfhzaPcFbGhPcrhDdninal8SbbgscFbGaDtaPVhPascu9kmealcefhlaDcrfgDc8J9hmbkazhlxekalcefhlkaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabarcetfgDaH87ebaDclfaz87ebaDcdfaO87ebxekabarcdtfgDaHBdbaDcwfazBdbaDclfaOBdbkavc;abfaocitfgDaOBdbaDaHBdlavaicdtfaHBdbavc;abfaocefcsGcitfgDazBdbaDaOBdlavaicefgicsGcdtfaOBdbavc;abfaocdfcsGcitfgDaHBdbaDazBdlavaiaCTaCcsSVfgicsGcdtfazBdbaiaATaAcsSVfhiaocifhokawcefhwaocsGhoaicsGhiarcifgrae6mbkkcbc99alaqSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk;Toio97eue97aec98Ghedndnadcl9hmbaeTmecbhdinababpbbbgicKp:RecKp:Sep;6eglaicwp:RecKp:Sep;6ealp;Geaiczp:RecKp:Sep;6egvp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgwp9op9rp;Keglpxbb;:9cbb;:9cbb;:9cbb;:9calalp;Meaoaop;Meavaravawp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFbbbFbbbFbbbFbbbp9oaipxbbbFbbbFbbbFbbbFp9op9qalavp;Mearp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaoavp;Mearp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgDaDpbbbgipxbbbbbbFFbbbbbbFFgwp9oabpbbbgoaipmbediwDqkzHOAKY8AEgvczp:Reczp:Sep;6eglaoaipmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eavczp:Sep;6egvp;Gealp;Gep;Kep;Legipxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgqp9op9rp;Keglpxb;:FSb;:FSb;:FSb;:FSalalp;Meaiaip;Meavaravaqp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbp9oaiavp;Mearp;Keczp:Rep9qgialavp;Mearp;KepxFFbbFFbbFFbbFFbbp9oglpmwDKYqk8AExm35Ps8E8Fp9qpkbbabaoawp9oaialpmbezHdiOAlvCXorQLp9qpkbbabcafhbadclfgdae6mbkkk;2ileue97euo97dnaec98GgiTmbcbheinabcKfpx:ji:1S:ji:1S:ji:1S:ji:1SabpbbbglabczfgvpbbbgopmlvorxmPsCXQL358E8Fgrczp:Segwpxibbbibbbibbbibbbp9qp;6egDp;NegqaDaDp;MegDaDp;KealaopmbediwDqkzHOAKY8AEgDczp:Reczp:Sep;6eglalp;MeaDczp:Sep;6egoaop;Mearczp:Reczp:Sep;6egrarp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jep;Mepxbbn0bbn0bbn0bbn0gDp;KepxFFbbFFbbFFbbFFbbgkp9oaqaop;MeaDp;Keczp:Rep9qgoaqalp;MeaDp;Keakp9oaqarp;MeaDp;Keczp:Rep9qgDpmwDKYqk8AExm35Ps8E8Fglp5eawclp:RegqpEi:T:j83ibavalp5baqpEd:T:j83ibabcwfaoaDpmbezHdiOAlvCXorQLgDp5eaqpEe:T:j83ibabaDp5baqpEb:T:j83ibabcafhbaeclfgeai6mbkkkuee97dnadcd4ae2c98GgeTmbcbhdinababpbbbgicwp:Recwp:Sep;6eaicep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepkbbabczfhbadclfgdae6mbkkk:Sodw97euaec98Ghedndnadcl9hmbaeTmecbhdinabpxbbuJbbuJbbuJbbuJabpbbbgicKp:TeglaicYp:Tep9qgvcdp:Teavp9qgvclp:Teavp9qgop;6ep;Negvaicwp:RecKp:SegraipxFbbbFbbbFbbbFbbbgwp9ogDp:Uep;6ep;Mepxbbn0bbn0bbn0bbn0gqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9oavaDarp:Xeaiczp:RecKp:Segip:Uep;6ep;Meaqp;Keawp9op9qavaDaraip:Uep:Xep;6ep;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qavaoalcep:Rep9oalpxebbbebbbebbbebbbp9op9qp;6ep;Meaqp;KecKp:Rep9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgkpxbFu9hbFu9hbFu9hbFu9habpbbbglakpbbbgrpmlvorxmPsCXQL358E8Fgvczp:TegqavcHp:Tep9qgicdp:Teaip9qgiclp:Teaip9qgicwp:Teaip9qgop;6ep;NegialarpmbediwDqkzHOAKY8AEgDpxFFbbFFbbFFbbFFbbglp9ograDczp:Segwp:Ueavczp:Reczp:SegDp:Xep;6ep;Mepxbbn0bbn0bbn0bbn0gvp;Kealp9oaiarawaDp:Uep:Xep;6ep;Meavp;Keczp:Rep9qgwaiaoaqcep:Rep9oaqpxebbbebbbebbbebbbp9op9qp;6ep;Meavp;Keczp:ReaiaDarp:Uep;6ep;Meavp;Kealp9op9qgipmwDKYqk8AExm35Ps8E8FpkbbabawaipmbezHdiOAlvCXorQLpkbbabcafhbadclfgdae6mbkkk9teiucbcbydj:G:cjbgeabcifc98GfgbBdj:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkxebcj:Gdklz:zbb") : n("b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuixkbeeeddddillviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WboY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbrl79IV9Rbwq:VZkdbk:XYi5ud9:du8Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaicefhxcj;abad9Uc;WFbGcjdadca0EhmaialfgPar9Rgoadfhsavaoadz:jjjjbgzceVhHcbhOdndninaeaO9nmeaPax9RaD6mdamaeaO9RaOamfgoae6EgAcsfglc9WGhCabaOad2fhXaAcethQaxaDfhiaOaeaoaeao6E9RhLalcl4cifcd4hKazcj;cbfaAfhYcbh8AazcjdfhEaHh3incbh5dnawTmbaxa8Acd4fRbbh5kcbh8Eazcj;cbfhqinaih8Fdndndndna5a8Ecet4ciGgoc9:fPdebdkaPa8F9RaA6mrazcj;cbfa8EaA2fa8FaAz:jjjjb8Aa8FaAfhixdkazcj;cbfa8EaA2fcbaAz:kjjjb8Aa8FhixekaPa8F9RaK6mva8FaKfhidnaCTmbaPai9RcK6mbaocdtc:q:G:cjbfcj:G:cjbawEhaczhrcbhlinargoc9Wfghaqfhrdndndndndndnaaa8Fahco4fRbbalcoG4ciGcdtfydbPDbedvivvvlvkar9cb83bwar9cb83bbxlkarcbaiRbdai8Xbb9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbaqaofgrcGfcbaicdfa8J9c8N1:NfghRbbag9cjjjjjw:dg8J9qE86bbarcVfcbaha8J9c8M1:NfghRbbag9cjjjjjl:dg8J9qE86bbarc7fcbaha8J9c8L1:NfghRbbag9cjjjjjd:dg8J9qE86bbarctfcbaha8J9c8K1:NfghRbbag9cjjjjje:dg8J9qE86bbarc91fcbaha8J9c8J1:NfghRbbag9cjjjj;ab:dg8J9qE86bbarc4fcbaha8J9cg1:NfghRbbag9cjjjja:dg8J9qE86bbarc93fcbaha8J9ch1:NfghRbbag9cjjjjz:dgg9qE86bbarc94fcbahag9ca1:NfghRbbai8Xbe9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbarc95fcbaha8J9c8N1:NfgiRbbag9cjjjjjw:dg8J9qE86bbarc96fcbaia8J9c8M1:NfgiRbbag9cjjjjjl:dg8J9qE86bbarc97fcbaia8J9c8L1:NfgiRbbag9cjjjjjd:dg8J9qE86bbarc98fcbaia8J9c8K1:NfgiRbbag9cjjjjje:dg8J9qE86bbarc99fcbaia8J9c8J1:NfgiRbbag9cjjjj;ab:dg8J9qE86bbarc9:fcbaia8J9cg1:NfgiRbbag9cjjjja:dg8J9qE86bbarcufcbaia8J9ch1:NfgiRbbag9cjjjjz:dgg9qE86bbaiag9ca1:NfhixikaraiRblaiRbbghco4g8Ka8KciSg8KE86bbaqaofgrcGfaiclfa8Kfg8KRbbahcl4ciGg8La8LciSg8LE86bbarcVfa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc7fa8Ka8Lfg8KRbbahciGghahciSghE86bbarctfa8Kahfg8KRbbaiRbeghco4g8La8LciSg8LE86bbarc91fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc4fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc93fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc94fa8Kahfg8KRbbaiRbdghco4g8La8LciSg8LE86bbarc95fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc96fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc97fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc98fa8KahfghRbbaiRbigico4g8Ka8KciSg8KE86bbarc99faha8KfghRbbaicl4ciGg8Ka8KciSg8KE86bbarc9:faha8KfghRbbaicd4ciGg8Ka8KciSg8KE86bbarcufaha8KfgrRbbaiciGgiaiciSgiE86bbaraifhixdkaraiRbwaiRbbghcl4g8Ka8KcsSg8KE86bbaqaofgrcGfaicwfa8Kfg8KRbbahcsGghahcsSghE86bbarcVfa8KahfghRbbaiRbeg8Kcl4g8La8LcsSg8LE86bbarc7faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarctfaha8KfghRbbaiRbdg8Kcl4g8La8LcsSg8LE86bbarc91faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc4faha8KfghRbbaiRbig8Kcl4g8La8LcsSg8LE86bbarc93faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc94faha8KfghRbbaiRblg8Kcl4g8La8LcsSg8LE86bbarc95faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc96faha8KfghRbbaiRbvg8Kcl4g8La8LcsSg8LE86bbarc97faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc98faha8KfghRbbaiRbog8Kcl4g8La8LcsSg8LE86bbarc99faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc9:faha8KfghRbbaiRbrgicl4g8Ka8KcsSg8KE86bbarcufaha8KfgrRbbaicsGgiaicsSgiE86bbaraifhixekarai8Pbw83bwarai8Pbb83bbaiczfhikdnaoaC9pmbalcdfhlaoczfhraPai9RcL0mekkaoaC6moaimexokaCmva8FTmvkaqaAfhqa8Ecefg8Ecl9hmbkdndndndnawTmbasa8Acd4fRbbgociGPlbedrbkaATmdaza8Afh8Fazcj;cbfhhcbh8EaEhaina8FRbbhraahocbhlinaoahalfRbbgqce4cbaqceG9R7arfgr86bbaoadfhoaAalcefgl9hmbkaacefhaa8Fcefh8FahaAfhha8Ecefg8Ecl9hmbxikkaATmeaza8Afhaazcj;cbfhhcbhoceh8EaYh8FinaEaofhlaa8Vbbhrcbhoinala8FaofRbbcwtahaofRbbgqVc;:FiGce4cbaqceG9R7arfgr87bbaladfhlaLaocefgofmbka8FaQfh8FcdhoaacdfhaahaQfhha8EceGhlcbh8EalmbxdkkaATmbaocl4h8Eaza8AfRbbhqcwhoa3hlinalRbbaotaqVhqalcefhlaocwfgoca9hmbkcbhhaEh8FaYhainazcj;cbfahfRbbhrcwhoaahlinalRbbaotarVhralaAfhlaocwfgoca9hmbkara8E94aq7hqcbhoa8Fhlinalaqao486bbalcefhlaocwfgoca9hmbka8Fadfh8FaacefhaahcefghaA9hmbkkaEclfhEa3clfh3a8Aclfg8Aad6mbkaXazcjdfaAad2z:jjjjb8AazazcjdfaAcufad2fadz:jjjjb8AaAaOfhOaihxaimbkc9:hoxdkcbc99aPax9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaok:ysezu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgDce0mbavc;abfcFecjez:kjjjb8Aav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhqaicefgwarfhldnaeTmbcmcsaDceSEhkcbhxcbhmcbhrcbhicbhoindnalaq9nmbc9:hoxikdndnawRbbgDc;Ve0mbavc;abfaoaDcu7gPcl4fcsGcitfgsydlhzasydbhHdndnaDcsGgsak9pmbavaiaPfcsGcdtfydbaxasEhDaxasTgOfhxxekdndnascsSmbcehOasc987asamffcefhDxekalcefhDal8SbbgscFeGhPdndnascu9mmbaDhlxekalcvfhlaPcFbGhPcrhsdninaD8SbbgOcFbGastaPVhPaOcu9kmeaDcefhDascrfgsc8J9hmbxdkkaDcefhlkcehOaPce4cbaPceG9R7amfhDkaDhmkavc;abfaocitfgsaDBdbasazBdlavaicdtfaDBdbavc;abfaocefcsGcitfgsaHBdbasaDBdlaocdfhoaOaifhidnadcd9hmbabarcetfgsaH87ebasclfaD87ebascdfaz87ebxdkabarcdtfgsaHBdbascwfaDBdbasclfazBdbxekdnaDcpe0mbavaiaqaDcsGfRbbgscl4gP9RcsGcdtfydbaxcefgOaPEhDavaias9RcsGcdtfydbaOaPTgzfgOascsGgPEhsaPThPdndnadcd9hmbabarcetfgHax87ebaHclfas87ebaHcdfaD87ebxekabarcdtfgHaxBdbaHcwfasBdbaHclfaDBdbkavaicdtfaxBdbavc;abfaocitfgHaDBdbaHaxBdlavaicefgicsGcdtfaDBdbavc;abfaocefcsGcitfgHasBdbaHaDBdlavaiazfgicsGcdtfasBdbavc;abfaocdfcsGcitfgDaxBdbaDasBdlaocifhoaiaPfhiaOaPfhxxekaxcbalRbbgsEgHaDc;:eSgDfhOascsGhAdndnascl4gCmbaOcefhzxekaOhzavaiaC9RcsGcdtfydbhOkdndnaAmbazcefhxxekazhxavaias9RcsGcdtfydbhzkdndnaDTmbalcefhDxekalcdfhDal8SbegPcFeGhsdnaPcu9kmbalcofhHascFbGhscrhldninaD8SbbgPcFbGaltasVhsaPcu9kmeaDcefhDalcrfglc8J9hmbkaHhDxekaDcefhDkasce4cbasceG9R7amfgmhHkdndnaCcsSmbaDhsxekaDcefhsaD8SbbglcFeGhPdnalcu9kmbaDcvfhOaPcFbGhPcrhldninas8SbbgDcFbGaltaPVhPaDcu9kmeascefhsalcrfglc8J9hmbkaOhsxekascefhskaPce4cbaPceG9R7amfgmhOkdndnaAcsSmbashlxekascefhlas8SbbgDcFeGhPdnaDcu9kmbascvfhzaPcFbGhPcrhDdninal8SbbgscFbGaDtaPVhPascu9kmealcefhlaDcrfgDc8J9hmbkazhlxekalcefhlkaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabarcetfgDaH87ebaDclfaz87ebaDcdfaO87ebxekabarcdtfgDaHBdbaDcwfazBdbaDclfaOBdbkavc;abfaocitfgDaOBdbaDaHBdlavaicdtfaHBdbavc;abfaocefcsGcitfgDazBdbaDaOBdlavaicefgicsGcdtfaOBdbavc;abfaocdfcsGcitfgDaHBdbaDazBdlavaiaCTaCcsSVfgicsGcdtfazBdbaiaATaAcsSVfhiaocifhokawcefhwaocsGhoaicsGhiarcifgrae6mbkkcbc99alaqSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk:4ioiue99dud99dud99dnaeTmbcbhiabhlindndnal8Uebgv:YgoJ:ji:1Salcof8UebgrciVgw:Y:vgDNJbbbZJbbb:;avcu9kEMgq:lJbbb9p9DTmbaq:Ohkxekcjjjj94hkkalclf8Uebhvalcdf8UebhxalarcefciGcetfak87ebdndnax:YgqaDNJbbbZJbbb:;axcu9kEMgm:lJbbb9p9DTmbam:Ohxxekcjjjj94hxkabaiarciGgkfcd7cetfax87ebdndnav:YgmaDNJbbbZJbbb:;avcu9kEMgP:lJbbb9p9DTmbaP:Ohvxekcjjjj94hvkalarcufciGcetfav87ebdndnawaw2:ZgPaPMaoaoN:taqaqN:tamamN:tgoJbbbbaoJbbbb9GE:raDNJbbbZMgD:lJbbb9p9DTmbaD:Ohrxekcjjjj94hrkalakcetfar87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2gdTmbinababydbgecwtcw91:Yaece91cjjj98Gcjjj;8if::NUdbabclfhbadcufgdmbkkk:Tvirud99eudndnadcl9hmbaeTmeindndnabRbbgiabcefgl8Sbbgvabcdfgo8Sbbgrf9R:YJbbuJabcifgwRbbgdce4adVgDcd4aDVgDcl4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax86bbdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao86bbdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai86bbdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad86bbabclfhbaecufgembxdkkaeTmbindndnab8Vebgiabcdfgl8Uebgvabclfgo8Uebgrf9R:YJbFu9habcofgw8Vebgdce4adVgDcd4aDVgDcl4aDVgDcw4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax87ebdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao87ebdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai87ebdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad87ebabcwfhbaecufgembkkk9teiucbcbyd:K:G:cjbgeabcifc98GfgbBd:K:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkk83dbcj:Gdk8Kbbbbdbbblbbbwbbbbbbbebbbdbbblbbbwbbbbc:K:Gdkl8W:qbb"),
    i = WebAssembly.instantiate(t, {}).then(function(e) {
      (s = e.instance).exports.__wasm_call_ctors()
    });

  function n(e) {
    for (var s = new Uint8Array(e.length), t = 0; t < e.length; ++t) {
      var i = e.charCodeAt(t);
      s[t] = i > 96 ? i - 97 : i > 64 ? i - 39 : i + 4
    }
    var n = 0;
    for (t = 0; t < e.length; ++t) s[n++] = s[t] < 60 ? a[s[t]] : 64 * (s[t] - 60) + s[++t];
    return s.buffer.slice(0, n)
  }

  function r(e, a, s, t, i, n, r) {
    var c = e.exports.sbrk,
      o = t + 3 & -4,
      b = c(o * i),
      l = c(n.length),
      d = new Uint8Array(e.exports.memory.buffer);
    d.set(n, l);
    var h = a(b, t, i, l, n.length);
    if (0 == h && r && r(b, o, i), s.set(d.subarray(b, b + t * i)), c(b - c(0)), 0 != h) throw new Error("Malformed buffer data: " + h)
  }
  var c = {
      NONE: "",
      OCTAHEDRAL: "meshopt_decodeFilterOct",
      QUATERNION: "meshopt_decodeFilterQuat",
      EXPONENTIAL: "meshopt_decodeFilterExp",
      COLOR: "meshopt_decodeFilterColor"
    },
    o = {
      ATTRIBUTES: "meshopt_decodeVertexBuffer",
      TRIANGLES: "meshopt_decodeIndexBuffer",
      INDICES: "meshopt_decodeIndexSequence"
    },
    b = [],
    l = 0;

  function d(e) {
    var a = {
      object: new Worker(e),
      pending: 0,
      requests: {}
    };
    return a.object.onmessage = function(e) {
      var s = e.data;
      a.pending -= s.count, a.requests[s.id][s.action](s.value), delete a.requests[s.id]
    }, a
  }

  function h(e) {
    var a = e.data;
    self.ready.then(function(e) {
      if (!a.id) return self.close();
      try {
        var s = new Uint8Array(a.count * a.size);
        r(e, e.exports[a.mode], s, a.count, a.size, a.source, e.exports[a.filter]), self.postMessage({
          id: a.id,
          count: a.count,
          action: "resolve",
          value: s
        }, [s.buffer])
      } catch (t) {
        self.postMessage({
          id: a.id,
          count: a.count,
          action: "reject",
          value: t
        })
      }
    })
  }
  return {
    ready: i,
    supported: !0,
    useWorkers: function(e) {
      ! function(e) {
        for (var a = "self.ready = WebAssembly.instantiate(new Uint8Array([" + new Uint8Array(t) + "]), {}).then(function(result) { result.instance.exports.__wasm_call_ctors(); return result.instance; });self.onmessage = " + h.name + ";" + r.toString() + h.toString(), s = new Blob([a], {
            type: "text/javascript"
          }), i = URL.createObjectURL(s), n = b.length; n < e; ++n) b[n] = d(i);
        for (n = e; n < b.length; ++n) b[n].object.postMessage({});
        b.length = e, URL.revokeObjectURL(i)
      }(e)
    },
    decodeVertexBuffer: function(e, a, t, i, n) {
      r(s, s.exports.meshopt_decodeVertexBuffer, e, a, t, i, s.exports[c[n]])
    },
    decodeIndexBuffer: function(e, a, t, i) {
      r(s, s.exports.meshopt_decodeIndexBuffer, e, a, t, i)
    },
    decodeIndexSequence: function(e, a, t, i) {
      r(s, s.exports.meshopt_decodeIndexSequence, e, a, t, i)
    },
    decodeGltfBuffer: function(e, a, t, i, n, b) {
      r(s, s.exports[o[n]], e, a, t, i, s.exports[c[b]])
    },
    decodeGltfBufferAsync: function(e, a, t, n, d) {
      return b.length > 0 ? function(e, a, s, t, i) {
        for (var n = b[0], r = 1; r < b.length; ++r) b[r].pending < n.pending && (n = b[r]);
        return new Promise(function(r, c) {
          var o = new Uint8Array(s),
            b = ++l;
          n.pending += e, n.requests[b] = {
            resolve: r,
            reject: c
          }, n.object.postMessage({
            id: b,
            count: e,
            size: a,
            source: o,
            mode: t,
            filter: i
          }, [o.buffer])
        })
      }(e, a, t, o[n], c[d]) : i.then(function() {
        var i = new Uint8Array(e * a);
        return r(s, s.exports[o[n]], i, e, a, t, s.exports[c[d]]), i
      })
    }
  }
}();
oe(1375370756);
var ha = null,
  pa = "",
  fa = 0,
  ga = new Map;

function ua(e) {
  const a = ga.get(e);
  !a || fa >= 6 || (fa++, ga.delete(e), console.warn("[glb] texture failed", e, a), de("glb_tex", {
    glb: e,
    n: a
  }))
}
var ma = new Map,
  xa = new Map;

function ka(e, a) {
  let s = xa.get(e);
  return s || (s = a(), s.userData.shared = !0, xa.set(e, s)), s
}

function va(e) {
  if (e && !e.userData.shared) {
    for (const a in e) {
      const s = e[a];
      s && s.isTexture && s.dispose()
    }
    e.dispose()
  }
}

function Ra(e, a = {}) {
  be() || le();
  let s = ma.get(e);
  if (s) return s.p;
  if (!ha) {
    const e = new u;
    e.onError = e => {
      if (/^(blob|data):/.test(String(e || "")) || /\.(png|jpe?g|webp|ktx2)/i.test(String(e || ""))) {
        const e = pa || "?";
        ga.set(e, 1 + (0 | ga.get(e)))
      }
    }, (ha = new me(e)).setMeshoptDecoder(da)
  }
  const t = String(e).split("?")[0].slice(-80);
  s = {
    root: null,
    p: null
  }, ma.set(e, s);
  const i = a.crease ?? (!/[/]guns[/]/.test(e) && 62),
    n = new Set;
  return pa = t, s.p = ha.loadAsync(he(e)).then(e => {
    ua(t), ua("?");
    const r = e.scene,
      c = new Set;
    r.traverse(e => {
      if (e.isMesh && (e.geometry.userData.shared = !0, !i || e.userData.authoredNormals || n.has(e.geometry) || (n.add(e.geometry), fe(e.geometry, i)), e.castShadow = !1 !== a.shadow, e.receiveShadow = !1, a.mat)) {
        const s = e => {
          const s = a.mat(e) || e;
          return s !== e && c.add(e), s
        };
        e.material = Array.isArray(e.material) ? e.material.map(s) : s(e.material)
      }
    });
    for (const a of c) va(a);
    return r.updateMatrixWorld(!0), s.root = r, r
  }), s.p.catch(() => {
    ma.get(e) === s && ma.delete(e)
  }), s.p
}
var Ta = e => {
  const a = ma.get(e);
  return a && a.root || null
};

function Fa(e) {
  const a = Ta(e);
  return a ? a.clone(!0) : null
}

function wa(e) {
  const a = ma.get(e);
  a && (ma.delete(e), a.root && a.root.traverse(e => {
    e.isMesh && e.geometry.dispose()
  }))
}

function ja() {
  for (const e of [...ma.keys()]) wa(e);
  for (const e of xa.values()) e.userData.shared = !1, va(e);
  xa.clear()
}
export {
  Fa as cloneGLB, ja as disposeAll, wa as disposeGLB, Ra as loadGLB, Ta as peekGLB, ka as sharedMat
};