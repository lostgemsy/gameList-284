var e = function() {
    const e = "undefined" != typeof document && document.createElement("link").relList;
    return e && e.supports && e.supports("modulepreload") ? "modulepreload" : "preload"
  }(),
  t = {},
  r = function(r, n, o) {
    let s = Promise.resolve();
    if (n && n.length > 0) {
      let r;
      const a = document.querySelector("meta[property=csp-nonce]"),
        i = a?.nonce || a?.getAttribute("nonce");
      l = n.map(n => {
        n = function(e, t) {
          return new URL(e, t).href
        }(n, o);
        const s = (l = n, import.meta.resolve ? new URL(import.meta.resolve(l)) : new URL(l, import.meta.url));
        var l;
        const a = s.pathname.endsWith(".css");
        return function(t, n) {
          if (n in t) return t[n];
          const o = (() => {
            if (void 0 === r) {
              r = {
                all: new Set,
                styles: new Set
              };
              const e = document.getElementsByTagName("link");
              for (let t = e.length - 1; t >= 0; t--) {
                const n = e[t];
                r.all.add(n.href), "stylesheet" === n.rel && r.styles.add(n.href)
              }
            }
            if ((a ? r.styles : r.all).has(s.href)) return;
            const t = document.createElement("link");
            return t.rel = a ? "stylesheet" : e, a || (t.as = "script"), t.crossOrigin = "", t.href = s.href, i && t.setAttribute("nonce", i), document.head.appendChild(t), a ? new Promise((e, r) => {
              t.addEventListener("load", e), t.addEventListener("error", () => r(new Error(`Unable to preload CSS for ${s}`)))
            }) : void 0
          })();
          if (!o) return void(t[n] = void 0);
          const l = o.then(() => {
            t[n] = void 0
          }, e => {
            throw t[n] = void 0, e
          });
          return t[n] = l, l
        }(t, s.href)
      }).filter(e => void 0 !== e), s = Promise.all(l.map(e => Promise.resolve(e).then(e => ({
        status: "fulfilled",
        value: e
      }), e => ({
        status: "rejected",
        reason: e
      }))))
    }
    var l;

    function a(e) {
      const t = new Event("vite:preloadError", {
        cancelable: !0
      });
      if (t.payload = e, window.dispatchEvent(t), !t.defaultPrevented) throw e
    }
    return s.then(e => {
      for (const t of e || []) "rejected" === t.status && a(t.reason);
      return r().catch(a)
    })
  };
export {
  r as t
};