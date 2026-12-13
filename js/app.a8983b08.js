(function (t) {
  function e(e) {
    for (
      var r, o, i = e[0], c = e[1], s = e[2], l = 0, f = [];
      l < i.length;
      l++
    )
      (o = i[l]),
        Object.prototype.hasOwnProperty.call(a, o) && a[o] && f.push(a[o][0]),
        (a[o] = 0);
    for (r in c) Object.prototype.hasOwnProperty.call(c, r) && (t[r] = c[r]);
    p && p(e);
    while (f.length) f.shift()();
    return u.push.apply(u, s || []), n();
  }
  function n() {
    for (var t, e = 0; e < u.length; e++) {
      for (var n = u[e], r = !0, o = 1; o < n.length; o++) {
        var i = n[o];
        0 !== a[i] && (r = !1);
      }
      r && (u.splice(e--, 1), (t = c((c.s = n[0]))));
    }
    return t;
  }
  var r = {},
    o = { app: 0 },
    a = { app: 0 },
    u = [];
  function i(t) {
    return (
      c.p +
      "js/" +
      ({ about: "about" }[t] || t) +
      "." +
      { about: "d5804f2d" }[t] +
      ".js" + (window.__portfolioAssetVersion ? "?v=" + window.__portfolioAssetVersion : "")
    );
  }
  function c(e) {
    if (r[e]) return r[e].exports;
    var n = (r[e] = { i: e, l: !1, exports: {} });
    return t[e].call(n.exports, n, n.exports, c), (n.l = !0), n.exports;
  }
  (c.e = function (t) {
    var e = [],
      n = { about: 1 };
    o[t]
      ? e.push(o[t])
      : 0 !== o[t] &&
        n[t] &&
        e.push(
          (o[t] = new Promise(function (e, n) {
            for (
              var r =
                  "css/" +
                  ({ about: "about" }[t] || t) +
                  "." +
                  { about: "2a3162f3" }[t] +
                  ".css",
                a = c.p + r,
                u = document.getElementsByTagName("link"),
                i = 0;
              i < u.length;
              i++
            ) {
              var s = u[i],
                l = s.getAttribute("data-href") || s.getAttribute("href");
              if ("stylesheet" === s.rel && (l === r || l === a)) return e();
            }
            var f = document.getElementsByTagName("style");
            for (i = 0; i < f.length; i++) {
              (s = f[i]), (l = s.getAttribute("data-href"));
              if (l === r || l === a) return e();
            }
            var p = document.createElement("link");
            (p.rel = "stylesheet"),
              (p.type = "text/css"),
              (p.onload = e),
              (p.onerror = function (e) {
                var r = (e && e.target && e.target.src) || a,
                  u = new Error(
                    "Loading CSS chunk " + t + " failed.\n(" + r + ")"
                  );
                (u.code = "CSS_CHUNK_LOAD_FAILED"),
                  (u.request = r),
                  delete o[t],
                  p.parentNode.removeChild(p),
                  n(u);
              }),
              (p.href = a);
            var d = document.getElementsByTagName("head")[0];
            d.appendChild(p);
          }).then(function () {
            o[t] = 0;
          }))
        );
    var r = a[t];
    if (0 !== r)
      if (r) e.push(r[2]);
      else {
        var u = new Promise(function (e, n) {
          r = a[t] = [e, n];
        });
        e.push((r[2] = u));
        var s,
          l = document.createElement("script");
        (l.charset = "utf-8"),
          (l.timeout = 120),
          c.nc && l.setAttribute("nonce", c.nc),
          (l.src = i(t));
        var f = new Error();
        s = function (e) {
          (l.onerror = l.onload = null), clearTimeout(p);
          var n = a[t];
          if (0 !== n) {
            if (n) {
              var r = e && ("load" === e.type ? "missing" : e.type),
                o = e && e.target && e.target.src;
              (f.message =
                "Loading chunk " + t + " failed.\n(" + r + ": " + o + ")"),
                (f.name = "ChunkLoadError"),
                (f.type = r),
                (f.request = o),
                n[1](f);
            }
            a[t] = void 0;
          }
        };
        var p = setTimeout(function () {
          s({ type: "timeout", target: l });
        }, 12e4);
        (l.onerror = l.onload = s), document.head.appendChild(l);
      }
    return Promise.all(e);
  }),
    (c.m = t),
    (c.c = r),
    (c.d = function (t, e, n) {
      c.o(t, e) || Object.defineProperty(t, e, { enumerable: !0, get: n });
    }),
    (c.r = function (t) {
      "undefined" !== typeof Symbol &&
        Symbol.toStringTag &&
        Object.defineProperty(t, Symbol.toStringTag, { value: "Module" }),
        Object.defineProperty(t, "__esModule", { value: !0 });
    }),
    (c.t = function (t, e) {
      if ((1 & e && (t = c(t)), 8 & e)) return t;
      if (4 & e && "object" === typeof t && t && t.__esModule) return t;
      var n = Object.create(null);
      if (
        (c.r(n),
        Object.defineProperty(n, "default", { enumerable: !0, value: t }),
        2 & e && "string" != typeof t)
      )
        for (var r in t)
          c.d(
            n,
            r,
            function (e) {
              return t[e];
            }.bind(null, r)
          );
      return n;
    }),
    (c.n = function (t) {
      var e =
        t && t.__esModule
          ? function () {
              return t["default"];
            }
          : function () {
              return t;
            };
      return c.d(e, "a", e), e;
    }),
    (c.o = function (t, e) {
      return Object.prototype.hasOwnProperty.call(t, e);
    }),
    (c.p = "/gamedev-portfolio/"),
    (c.oe = function (t) {
      throw (console.error(t), t);
    });
  var s = (window["webpackJsonp"] = window["webpackJsonp"] || []),
    l = s.push.bind(s);
  (s.push = e), (s = s.slice());
  for (var f = 0; f < s.length; f++) e(s[f]);
  var p = l;
  u.push([0, "chunk-vendors"]), n();
})({
  0: function (t, e, n) {
    t.exports = n("cd49");
  },
  "20c3": function (t, e, n) {
    "use strict";
    n("990a");
  },
  5541: function (t, e, n) {
    "use strict";
    n("7502");
  },
  7502: function (t, e, n) {},
  "990a": function (t, e, n) {},
  ac7c: function (t, e, n) {
    "use strict";
    n("c541");
  },
  c541: function (t, e, n) {},
  cd49: function (t, e, n) {
    "use strict";
    n.r(e);
    var r = n("2b0e");
    window.installPortfolioLanguage(r["a"]);
    var
      o = function () {
        var t = this,
          e = t._self._c;
        t._self._setupProxy;
        return e(
          "div",
          { attrs: { id: "app" } },
          [
            e("Header"),
            e(
              "div",
              { staticClass: "main" },
              [
                e(
                  "transition",
                  { attrs: { name: "fade", mode: "out-in" } },
                  [e("router-view")],
                  1
                ),
              ],
              1
            ),
            e("Footer"),
          ],
          1
        );
      },
      a = [],
      u = function () {
        var t = this,
          e = t._self._c;
        t._self._setupProxy;
        return e("div", { staticClass: "header" }, [
          e(
            "div",
            { staticClass: "nav-bar" },
            [
              e("router-link", { attrs: { to: "/" } }, [t.$text("Giới thiệu")]),
              e("router-link", { attrs: { to: "/game-projects" } }, [
                t.$text(window.__gameDesignerPortfolio ? "Games" : "Dự án game"),
              ]),
              e("router-link", { attrs: { to: "/resume" } }, [t.$text("Hồ sơ")]),
              e("router-link", { attrs: { to: "/contact" } }, [
                t.$text("Liên hệ"),
              ]),

            ],
            1
          ),
        ]);
      },
      i = [],
      c = r["a"].extend({ name: "Header" }),
      s = c,
      l = (n("20c3"), n("2877")),
      f = Object(l["a"])(s, u, i, !1, null, "f18f62b8", null),
      p = f.exports,
      d = function () {
        var t = this,
          e = t._self._c;
        t._self._setupProxy;
        return e("div", { staticClass: "footer" }, [
          t.$static(0),
          e(
            "div",
            { staticClass: "right" },
            [
              t.$text("Liên hệ với tôi qua "),
              e("a", { attrs: { href: "mailto:hoangls1008@gmail.com" } }, [
                t.$text("hoangls1008@gmail.com"),
              ]),
              t.$text(" hoặc "),
              e("router-link", { attrs: { to: "/contact" } }, [
                t.$text("tại đây"),
              ]),
            ],
            1
          ),
          e("div", { staticClass: "footer-language" }, [
              e("div", { staticClass: "language-switch", attrs: { role: "group", "aria-label": "Language / Ngôn ngữ" } },
                ["vi", "en"].map(function (language) {
                  return e("button", {
                    key: language,
                    attrs: { type: "button", lang: language, "aria-label": language === "vi" ? "Tiếng Việt" : "English", "aria-pressed": t.$locale.language === language ? "true" : "false" },
                    on: { click: function () { t.$setLanguage(language); } }
                  }, [t.$text(language.toUpperCase())]);
                })
              ),
          ]),
        ]);
      },
      h = [
        function () {
          var t = this,
            e = t._self._c;
          t._self._setupProxy;
          return e("div", { staticClass: "left" }, [
            e(
              "a",
              {
                attrs: {
                  href: "https://github.com/schouffy/gamedev-portfolio",
                  target: "blank",
                },
              },
              [t.$text("Portfolio")]
            ),
            t.$text(" by schouffy"),
          ]);
        },
      ],
      m = r["a"].extend({ name: "Footer" }),
      v = m,
      b = (n("ac7c"), Object(l["a"])(v, d, h, !1, null, "320f9b5d", null)),
      g = b.exports,
      _ = r["a"].extend({ name: "App", components: { Header: p, Footer: g } }),
      y = _,
      j = (n("5541"), Object(l["a"])(y, o, a, !1, null, null, null)),
      w = j.exports,
      x = n("8c4f");
    r["a"].use(x["a"]);
    function loadGameProjects() {
      return n.e("about").then(n.bind(null, "4d97"));
    }
    var variant = window.portfolioVariant;
    var designerRoutes = Boolean(variant || window.location.pathname.indexOf("/gamedesigner/") !== -1);
    var k = [
        {
          path: "/",
          name: "Root",
          component: function () {
            return n.e("about").then(n.bind(null, "f820"));
          },
        },
        {
          path: "/resume",
          name: "Resume",
          component: function () {
            return n.e("about").then(n.bind(null, "1ba2"));
          },
        },
        {
          path: "/game-projects",
          name: "Game Projects",
          component: loadGameProjects,
          props: function () {
            return { gameDesignerMode: Boolean(window.__gameDesignerPortfolio) };
          },
        },
        {
          path: "/game-projects/:projectId",
          name: "Game Project",
          component: loadGameProjects,
          props: function (route) {
            return {
              projectId: route.params.projectId,
              gameDesignerMode: designerRoutes,
            };
          },
        },
        {
          path: "/contact",
          name: "Contact",
          component: function () {
            return n.e("about").then(n.bind(null, "b8fa"));
          },
        },
        {
          path: "/404",
          name: "NotFound",
          component: function () {
            return n.e("about").then(n.bind(null, "8cdb"));
          },
        },
        { path: "*", redirect: "/404" },
      ];
    if (designerRoutes) {
      k.splice(4, 0,
        {
          path: "/game-projects/:projectId/gdd",
          name: "Game GDD",
          component: loadGameProjects,
          props: function (route) {
            return { projectId: route.params.projectId, gameDesignerMode: true, gddOnly: true };
          },
        },
        {
          path: "/game-projects/:projectId/case-study",
          name: "Game Case Study",
          component: loadGameProjects,
          props: function (route) {
            return { projectId: route.params.projectId, gameDesignerMode: true, caseStudyOnly: true };
          },
        }
      );
    }
    var P = new x["a"]({
        base: variant ? variant.base : window.__gameDesignerPortfolio ? "/gamedev-portfolio/gamedesigner/" : undefined,
        routes: k,
        scrollBehavior: function (to, from, savedPosition) {
          if (
            to.name === "Game Project" ||
            from.name === "Game Project" ||
            to.name === "Game GDD" ||
            from.name === "Game GDD" ||
            to.name === "Game Case Study" ||
            from.name === "Game Case Study"
          ) {
            return savedPosition || { x: 0, y: 0 };
          }
        },
      }),
      C = P;
    (r["a"].config.productionTip = !1),
      new r["a"]({
        router: C,
        render: function (t) {
          return t(w);
        },
      }).$mount("#app");
  },
});
//# sourceMappingURL=app.a8983b08.js.map
