import { Home as fi, ImportExport as gn, Storage as li, Code as di, Assignment as pi, Assessment as hi, SupervisorAccount as vi, Menu as gi, Notifications as mi, Check as yi, Help as bi, AccountCircle as xi, Person as Ei, Settings as Ri, ExitToApp as Si, ChevronRight as Ci, ChevronLeft as wi, ExpandLess as Pi, ExpandMore as _i } from "@material-ui/icons";
import ce, { useState as Ue, useEffect as Ti } from "react";
import { useTheme as ot, AppBar as Oi, Toolbar as ji, IconButton as Ve, Typography as me, Tooltip as Je, Badge as Ii, Popover as Ai, Divider as or, Box as xe, Card as ki, CardHeader as Ni, CardContent as Mi, Button as $i, Menu as _t, MenuItem as tr, Avatar as Di, ListItemIcon as sr, useMediaQuery as mn, Drawer as Li, List as yn, ListItem as Vi, ListItemText as Wi, Collapse as Ui } from "@material-ui/core";
import "clsx";
const _e = 240, au = {
  CHINESE: "zh",
  ENGLISH: "en"
}, ou = [
  {
    text: "首页",
    icon: fi,
    path: "/"
  },
  {
    text: "API管理",
    icon: gn,
    path: "/catalog",
    description: "浏览和管理所有API",
    module: "API_MANAGEMENT"
  },
  {
    text: "数据集",
    icon: li,
    path: "/datasets",
    description: "管理可用于创建API的数据集",
    module: "DATASET_MANAGEMENT"
  },
  {
    text: "低代码构建器",
    icon: di,
    path: "/lowcode",
    description: "使用低代码方式创建API",
    module: "LOWCODE_BUILDER"
  },
  {
    text: "审核与订单",
    icon: pi,
    path: "/review-orders",
    description: "处理API审核请求和管理订阅订单",
    module: "REVIEW_ORDERS"
  },
  {
    text: "统计分析",
    icon: hi,
    path: "/analytics",
    description: "API使用统计和性能分析",
    module: "ANALYTICS"
  }
], su = [
  {
    text: "管理控制台",
    icon: vi,
    path: "/admin",
    permission: "admin_view",
    description: "统一管理平台：用户、权限、API、系统设置"
  }
], uu = {
  NOTIFICATIONS: "notifications",
  LANGUAGE: "language",
  HELP: "help",
  PROFILE: "profile"
}, cu = {
  INFO: "info",
  WARNING: "warning",
  ERROR: "error",
  SUCCESS: "success"
}, Yi = (r, t) => t === "/" ? r === t : r.startsWith(t), fu = (r, t) => r.filter(
  (n) => !n.module || t(n.module)
), bn = (r, t, n) => {
  const e = (o) => {
    if (!o)
      return !0;
    if (typeof t == "function")
      try {
        return !!t(o);
      } catch {
        return !0;
      }
    return t && typeof t == "object" ? !!t[o] : !0;
  }, i = (o) => {
    if (!o)
      return !0;
    if (typeof n == "function")
      try {
        return !!n(o);
      } catch {
        return !1;
      }
    return n && typeof n == "object" ? !!n[o] : !0;
  }, a = (o) => o.map((s) => {
    const c = Array.isArray(s.children) ? a(s.children) : void 0;
    return { ...s, children: c };
  }).filter((s) => e(s.module) && i(s.permission) && (!s.children || s.children.length > 0));
  return a(Array.isArray(r) ? r : []);
}, lu = (r, t, n) => r.filter((e) => e.permission ? t(e.permission) || n() : !0), du = (r, t) => {
  const n = [], e = r.split("/").filter(Boolean);
  let i = "";
  return e.forEach((a) => {
    i += `/${a}`;
    const o = t.find((s) => s.path === i);
    o && n.push({
      text: o.text,
      path: i
    });
  }), n;
}, pu = (r, t) => r.translationKey ? t(r.translationKey) : r.text, hu = (r, t) => r.descriptionKey ? t(r.descriptionKey) : r.description, vu = (r, t, n, e) => {
  r(t), n && e && e();
}, zi = (r) => r > 99 ? "99+" : r > 0 ? r : 0;
function Bi(r) {
  return r && r.__esModule && Object.prototype.hasOwnProperty.call(r, "default") ? r.default : r;
}
var Br = { exports: {} }, $e = {};
/*
object-assign
(c) Sindre Sorhus
@license MIT
*/
var mr, Tt;
function st() {
  if (Tt)
    return mr;
  Tt = 1;
  var r = Object.getOwnPropertySymbols, t = Object.prototype.hasOwnProperty, n = Object.prototype.propertyIsEnumerable;
  function e(a) {
    if (a == null)
      throw new TypeError("Object.assign cannot be called with null or undefined");
    return Object(a);
  }
  function i() {
    try {
      if (!Object.assign)
        return !1;
      var a = new String("abc");
      if (a[5] = "de", Object.getOwnPropertyNames(a)[0] === "5")
        return !1;
      for (var o = {}, s = 0; s < 10; s++)
        o["_" + String.fromCharCode(s)] = s;
      var c = Object.getOwnPropertyNames(o).map(function(f) {
        return o[f];
      });
      if (c.join("") !== "0123456789")
        return !1;
      var l = {};
      return "abcdefghijklmnopqrst".split("").forEach(function(f) {
        l[f] = f;
      }), Object.keys(Object.assign({}, l)).join("") === "abcdefghijklmnopqrst";
    } catch {
      return !1;
    }
  }
  return mr = i() ? Object.assign : function(a, o) {
    for (var s, c = e(a), l, f = 1; f < arguments.length; f++) {
      s = Object(arguments[f]);
      for (var d in s)
        t.call(s, d) && (c[d] = s[d]);
      if (r) {
        l = r(s);
        for (var m = 0; m < l.length; m++)
          n.call(s, l[m]) && (c[l[m]] = s[l[m]]);
      }
    }
    return c;
  }, mr;
}
/** @license React v17.0.2
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var Ot;
function Fi() {
  if (Ot)
    return $e;
  Ot = 1, st();
  var r = ce, t = 60103;
  if ($e.Fragment = 60107, typeof Symbol == "function" && Symbol.for) {
    var n = Symbol.for;
    t = n("react.element"), $e.Fragment = n("react.fragment");
  }
  var e = r.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner, i = Object.prototype.hasOwnProperty, a = { key: !0, ref: !0, __self: !0, __source: !0 };
  function o(s, c, l) {
    var f, d = {}, m = null, R = null;
    l !== void 0 && (m = "" + l), c.key !== void 0 && (m = "" + c.key), c.ref !== void 0 && (R = c.ref);
    for (f in c)
      i.call(c, f) && !a.hasOwnProperty(f) && (d[f] = c[f]);
    if (s && s.defaultProps)
      for (f in c = s.defaultProps, c)
        d[f] === void 0 && (d[f] = c[f]);
    return { $$typeof: t, type: s, key: m, ref: R, props: d, _owner: e.current };
  }
  return $e.jsx = o, $e.jsxs = o, $e;
}
var yr = {};
/** @license React v17.0.2
 * react-jsx-runtime.development.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var jt;
function qi() {
  return jt || (jt = 1, function(r) {
    process.env.NODE_ENV !== "production" && function() {
      var t = ce, n = st(), e = 60103, i = 60106;
      r.Fragment = 60107;
      var a = 60108, o = 60114, s = 60109, c = 60110, l = 60112, f = 60113, d = 60120, m = 60115, R = 60116, b = 60121, C = 60122, I = 60117, E = 60129, k = 60131;
      if (typeof Symbol == "function" && Symbol.for) {
        var j = Symbol.for;
        e = j("react.element"), i = j("react.portal"), r.Fragment = j("react.fragment"), a = j("react.strict_mode"), o = j("react.profiler"), s = j("react.provider"), c = j("react.context"), l = j("react.forward_ref"), f = j("react.suspense"), d = j("react.suspense_list"), m = j("react.memo"), R = j("react.lazy"), b = j("react.block"), C = j("react.server.block"), I = j("react.fundamental"), j("react.scope"), j("react.opaque.id"), E = j("react.debug_trace_mode"), j("react.offscreen"), k = j("react.legacy_hidden");
      }
      var O = typeof Symbol == "function" && Symbol.iterator, h = "@@iterator";
      function L(u) {
        if (u === null || typeof u != "object")
          return null;
        var x = O && u[O] || u[h];
        return typeof x == "function" ? x : null;
      }
      var K = t.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED;
      function N(u) {
        {
          for (var x = arguments.length, P = new Array(x > 1 ? x - 1 : 0), M = 1; M < x; M++)
            P[M - 1] = arguments[M];
          A("error", u, P);
        }
      }
      function A(u, x, P) {
        {
          var M = K.ReactDebugCurrentFrame, ne = M.getStackAddendum();
          ne !== "" && (x += "%s", P = P.concat([ne]));
          var ie = P.map(function(J) {
            return "" + J;
          });
          ie.unshift("Warning: " + x), Function.prototype.apply.call(console[u], console, ie);
        }
      }
      var Q = !1;
      function ee(u) {
        return !!(typeof u == "string" || typeof u == "function" || u === r.Fragment || u === o || u === E || u === a || u === f || u === d || u === k || Q || typeof u == "object" && u !== null && (u.$$typeof === R || u.$$typeof === m || u.$$typeof === s || u.$$typeof === c || u.$$typeof === l || u.$$typeof === I || u.$$typeof === b || u[0] === C));
      }
      function oe(u, x, P) {
        var M = x.displayName || x.name || "";
        return u.displayName || (M !== "" ? P + "(" + M + ")" : P);
      }
      function y(u) {
        return u.displayName || "Context";
      }
      function H(u) {
        if (u == null)
          return null;
        if (typeof u.tag == "number" && N("Received an unexpected object in getComponentName(). This is likely a bug in React. Please file an issue."), typeof u == "function")
          return u.displayName || u.name || null;
        if (typeof u == "string")
          return u;
        switch (u) {
          case r.Fragment:
            return "Fragment";
          case i:
            return "Portal";
          case o:
            return "Profiler";
          case a:
            return "StrictMode";
          case f:
            return "Suspense";
          case d:
            return "SuspenseList";
        }
        if (typeof u == "object")
          switch (u.$$typeof) {
            case c:
              var x = u;
              return y(x) + ".Consumer";
            case s:
              var P = u;
              return y(P._context) + ".Provider";
            case l:
              return oe(u, u.render, "ForwardRef");
            case m:
              return H(u.type);
            case b:
              return H(u._render);
            case R: {
              var M = u, ne = M._payload, ie = M._init;
              try {
                return H(ie(ne));
              } catch {
                return null;
              }
            }
          }
        return null;
      }
      var pe = 0, fe, le, ge, be, g, w, V;
      function $() {
      }
      $.__reactDisabledLog = !0;
      function T() {
        {
          if (pe === 0) {
            fe = console.log, le = console.info, ge = console.warn, be = console.error, g = console.group, w = console.groupCollapsed, V = console.groupEnd;
            var u = {
              configurable: !0,
              enumerable: !0,
              value: $,
              writable: !0
            };
            Object.defineProperties(console, {
              info: u,
              log: u,
              warn: u,
              error: u,
              group: u,
              groupCollapsed: u,
              groupEnd: u
            });
          }
          pe++;
        }
      }
      function F() {
        {
          if (pe--, pe === 0) {
            var u = {
              configurable: !0,
              enumerable: !0,
              writable: !0
            };
            Object.defineProperties(console, {
              log: n({}, u, {
                value: fe
              }),
              info: n({}, u, {
                value: le
              }),
              warn: n({}, u, {
                value: ge
              }),
              error: n({}, u, {
                value: be
              }),
              group: n({}, u, {
                value: g
              }),
              groupCollapsed: n({}, u, {
                value: w
              }),
              groupEnd: n({}, u, {
                value: V
              })
            });
          }
          pe < 0 && N("disabledDepth fell below zero. This is a bug in React. Please file an issue.");
        }
      }
      var D = K.ReactCurrentDispatcher, W;
      function Y(u, x, P) {
        {
          if (W === void 0)
            try {
              throw Error();
            } catch (ne) {
              var M = ne.stack.trim().match(/\n( *(at )?)/);
              W = M && M[1] || "";
            }
          return `
` + W + u;
        }
      }
      var q = !1, z;
      {
        var _ = typeof WeakMap == "function" ? WeakMap : Map;
        z = new _();
      }
      function S(u, x) {
        if (!u || q)
          return "";
        {
          var P = z.get(u);
          if (P !== void 0)
            return P;
        }
        var M;
        q = !0;
        var ne = Error.prepareStackTrace;
        Error.prepareStackTrace = void 0;
        var ie;
        ie = D.current, D.current = null, T();
        try {
          if (x) {
            var J = function() {
              throw Error();
            };
            if (Object.defineProperty(J.prototype, "props", {
              set: function() {
                throw Error();
              }
            }), typeof Reflect == "object" && Reflect.construct) {
              try {
                Reflect.construct(J, []);
              } catch (Se) {
                M = Se;
              }
              Reflect.construct(u, [], J);
            } else {
              try {
                J.call();
              } catch (Se) {
                M = Se;
              }
              u.call(J.prototype);
            }
          } else {
            try {
              throw Error();
            } catch (Se) {
              M = Se;
            }
            u();
          }
        } catch (Se) {
          if (Se && M && typeof Se.stack == "string") {
            for (var G = Se.stack.split(`
`), he = M.stack.split(`
`), ue = G.length - 1, de = he.length - 1; ue >= 1 && de >= 0 && G[ue] !== he[de]; )
              de--;
            for (; ue >= 1 && de >= 0; ue--, de--)
              if (G[ue] !== he[de]) {
                if (ue !== 1 || de !== 1)
                  do
                    if (ue--, de--, de < 0 || G[ue] !== he[de]) {
                      var Re = `
` + G[ue].replace(" at new ", " at ");
                      return typeof u == "function" && z.set(u, Re), Re;
                    }
                  while (ue >= 1 && de >= 0);
                break;
              }
          }
        } finally {
          q = !1, D.current = ie, F(), Error.prepareStackTrace = ne;
        }
        var Me = u ? u.displayName || u.name : "", Pt = Me ? Y(Me) : "";
        return typeof u == "function" && z.set(u, Pt), Pt;
      }
      function se(u, x, P) {
        return S(u, !1);
      }
      function Ee(u) {
        var x = u.prototype;
        return !!(x && x.isReactComponent);
      }
      function je(u, x, P) {
        if (u == null)
          return "";
        if (typeof u == "function")
          return S(u, Ee(u));
        if (typeof u == "string")
          return Y(u);
        switch (u) {
          case f:
            return Y("Suspense");
          case d:
            return Y("SuspenseList");
        }
        if (typeof u == "object")
          switch (u.$$typeof) {
            case l:
              return se(u.render);
            case m:
              return je(u.type, x, P);
            case b:
              return se(u._render);
            case R: {
              var M = u, ne = M._payload, ie = M._init;
              try {
                return je(ie(ne), x, P);
              } catch {
              }
            }
          }
        return "";
      }
      var gt = {}, mt = K.ReactDebugCurrentFrame;
      function rr(u) {
        if (u) {
          var x = u._owner, P = je(u.type, u._source, x ? x.type : null);
          mt.setExtraStackFrame(P);
        } else
          mt.setExtraStackFrame(null);
      }
      function Gn(u, x, P, M, ne) {
        {
          var ie = Function.call.bind(Object.prototype.hasOwnProperty);
          for (var J in u)
            if (ie(u, J)) {
              var G = void 0;
              try {
                if (typeof u[J] != "function") {
                  var he = Error((M || "React class") + ": " + P + " type `" + J + "` is invalid; it must be a function, usually from the `prop-types` package, but received `" + typeof u[J] + "`.This often happens because of typos such as `PropTypes.function` instead of `PropTypes.func`.");
                  throw he.name = "Invariant Violation", he;
                }
                G = u[J](x, J, M, P, null, "SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED");
              } catch (ue) {
                G = ue;
              }
              G && !(G instanceof Error) && (rr(ne), N("%s: type specification of %s `%s` is invalid; the type checker function must return `null` or an `Error` but returned a %s. You may have forgotten to pass an argument to the type checker creator (arrayOf, instanceOf, objectOf, oneOf, oneOfType, and shape all require an argument).", M || "React class", P, J, typeof G), rr(null)), G instanceof Error && !(G.message in gt) && (gt[G.message] = !0, rr(ne), N("Failed %s type: %s", P, G.message), rr(null));
            }
        }
      }
      var Fe = K.ReactCurrentOwner, dr = Object.prototype.hasOwnProperty, Hn = {
        key: !0,
        ref: !0,
        __self: !0,
        __source: !0
      }, yt, bt, pr;
      pr = {};
      function Jn(u) {
        if (dr.call(u, "ref")) {
          var x = Object.getOwnPropertyDescriptor(u, "ref").get;
          if (x && x.isReactWarning)
            return !1;
        }
        return u.ref !== void 0;
      }
      function Kn(u) {
        if (dr.call(u, "key")) {
          var x = Object.getOwnPropertyDescriptor(u, "key").get;
          if (x && x.isReactWarning)
            return !1;
        }
        return u.key !== void 0;
      }
      function Xn(u, x) {
        if (typeof u.ref == "string" && Fe.current && x && Fe.current.stateNode !== x) {
          var P = H(Fe.current.type);
          pr[P] || (N('Component "%s" contains the string ref "%s". Support for string refs will be removed in a future major release. This case cannot be automatically converted to an arrow function. We ask you to manually fix this case by using useRef() or createRef() instead. Learn more about using refs safely here: https://reactjs.org/link/strict-mode-string-ref', H(Fe.current.type), u.ref), pr[P] = !0);
        }
      }
      function Zn(u, x) {
        {
          var P = function() {
            yt || (yt = !0, N("%s: `key` is not a prop. Trying to access it will result in `undefined` being returned. If you need to access the same value within the child component, you should pass it as a different prop. (https://reactjs.org/link/special-props)", x));
          };
          P.isReactWarning = !0, Object.defineProperty(u, "key", {
            get: P,
            configurable: !0
          });
        }
      }
      function Qn(u, x) {
        {
          var P = function() {
            bt || (bt = !0, N("%s: `ref` is not a prop. Trying to access it will result in `undefined` being returned. If you need to access the same value within the child component, you should pass it as a different prop. (https://reactjs.org/link/special-props)", x));
          };
          P.isReactWarning = !0, Object.defineProperty(u, "ref", {
            get: P,
            configurable: !0
          });
        }
      }
      var ei = function(u, x, P, M, ne, ie, J) {
        var G = {
          // This tag allows us to uniquely identify this as a React Element
          $$typeof: e,
          // Built-in properties that belong on the element
          type: u,
          key: x,
          ref: P,
          props: J,
          // Record the component responsible for creating this element.
          _owner: ie
        };
        return G._store = {}, Object.defineProperty(G._store, "validated", {
          configurable: !1,
          enumerable: !1,
          writable: !0,
          value: !1
        }), Object.defineProperty(G, "_self", {
          configurable: !1,
          enumerable: !1,
          writable: !1,
          value: M
        }), Object.defineProperty(G, "_source", {
          configurable: !1,
          enumerable: !1,
          writable: !1,
          value: ne
        }), Object.freeze && (Object.freeze(G.props), Object.freeze(G)), G;
      };
      function ri(u, x, P, M, ne) {
        {
          var ie, J = {}, G = null, he = null;
          P !== void 0 && (G = "" + P), Kn(x) && (G = "" + x.key), Jn(x) && (he = x.ref, Xn(x, ne));
          for (ie in x)
            dr.call(x, ie) && !Hn.hasOwnProperty(ie) && (J[ie] = x[ie]);
          if (u && u.defaultProps) {
            var ue = u.defaultProps;
            for (ie in ue)
              J[ie] === void 0 && (J[ie] = ue[ie]);
          }
          if (G || he) {
            var de = typeof u == "function" ? u.displayName || u.name || "Unknown" : u;
            G && Zn(J, de), he && Qn(J, de);
          }
          return ei(u, G, he, ne, M, Fe.current, J);
        }
      }
      var hr = K.ReactCurrentOwner, xt = K.ReactDebugCurrentFrame;
      function Ne(u) {
        if (u) {
          var x = u._owner, P = je(u.type, u._source, x ? x.type : null);
          xt.setExtraStackFrame(P);
        } else
          xt.setExtraStackFrame(null);
      }
      var vr;
      vr = !1;
      function gr(u) {
        return typeof u == "object" && u !== null && u.$$typeof === e;
      }
      function Et() {
        {
          if (hr.current) {
            var u = H(hr.current.type);
            if (u)
              return `

Check the render method of \`` + u + "`.";
          }
          return "";
        }
      }
      function ti(u) {
        {
          if (u !== void 0) {
            var x = u.fileName.replace(/^.*[\\\/]/, ""), P = u.lineNumber;
            return `

Check your code at ` + x + ":" + P + ".";
          }
          return "";
        }
      }
      var Rt = {};
      function ni(u) {
        {
          var x = Et();
          if (!x) {
            var P = typeof u == "string" ? u : u.displayName || u.name;
            P && (x = `

Check the top-level render call using <` + P + ">.");
          }
          return x;
        }
      }
      function St(u, x) {
        {
          if (!u._store || u._store.validated || u.key != null)
            return;
          u._store.validated = !0;
          var P = ni(x);
          if (Rt[P])
            return;
          Rt[P] = !0;
          var M = "";
          u && u._owner && u._owner !== hr.current && (M = " It was passed a child from " + H(u._owner.type) + "."), Ne(u), N('Each child in a list should have a unique "key" prop.%s%s See https://reactjs.org/link/warning-keys for more information.', P, M), Ne(null);
        }
      }
      function Ct(u, x) {
        {
          if (typeof u != "object")
            return;
          if (Array.isArray(u))
            for (var P = 0; P < u.length; P++) {
              var M = u[P];
              gr(M) && St(M, x);
            }
          else if (gr(u))
            u._store && (u._store.validated = !0);
          else if (u) {
            var ne = L(u);
            if (typeof ne == "function" && ne !== u.entries)
              for (var ie = ne.call(u), J; !(J = ie.next()).done; )
                gr(J.value) && St(J.value, x);
          }
        }
      }
      function ii(u) {
        {
          var x = u.type;
          if (x == null || typeof x == "string")
            return;
          var P;
          if (typeof x == "function")
            P = x.propTypes;
          else if (typeof x == "object" && (x.$$typeof === l || // Note: Memo only checks outer props here.
          // Inner props are checked in the reconciler.
          x.$$typeof === m))
            P = x.propTypes;
          else
            return;
          if (P) {
            var M = H(x);
            Gn(P, u.props, "prop", M, u);
          } else if (x.PropTypes !== void 0 && !vr) {
            vr = !0;
            var ne = H(x);
            N("Component %s declared `PropTypes` instead of `propTypes`. Did you misspell the property assignment?", ne || "Unknown");
          }
          typeof x.getDefaultProps == "function" && !x.getDefaultProps.isReactClassApproved && N("getDefaultProps is only used on classic React.createClass definitions. Use a static property named `defaultProps` instead.");
        }
      }
      function ai(u) {
        {
          for (var x = Object.keys(u.props), P = 0; P < x.length; P++) {
            var M = x[P];
            if (M !== "children" && M !== "key") {
              Ne(u), N("Invalid prop `%s` supplied to `React.Fragment`. React.Fragment can only have `key` and `children` props.", M), Ne(null);
              break;
            }
          }
          u.ref !== null && (Ne(u), N("Invalid attribute `ref` supplied to `React.Fragment`."), Ne(null));
        }
      }
      function wt(u, x, P, M, ne, ie) {
        {
          var J = ee(u);
          if (!J) {
            var G = "";
            (u === void 0 || typeof u == "object" && u !== null && Object.keys(u).length === 0) && (G += " You likely forgot to export your component from the file it's defined in, or you might have mixed up default and named imports.");
            var he = ti(ne);
            he ? G += he : G += Et();
            var ue;
            u === null ? ue = "null" : Array.isArray(u) ? ue = "array" : u !== void 0 && u.$$typeof === e ? (ue = "<" + (H(u.type) || "Unknown") + " />", G = " Did you accidentally export a JSX literal instead of a component?") : ue = typeof u, N("React.jsx: type is invalid -- expected a string (for built-in components) or a class/function (for composite components) but got: %s.%s", ue, G);
          }
          var de = ri(u, x, P, ne, ie);
          if (de == null)
            return de;
          if (J) {
            var Re = x.children;
            if (Re !== void 0)
              if (M)
                if (Array.isArray(Re)) {
                  for (var Me = 0; Me < Re.length; Me++)
                    Ct(Re[Me], u);
                  Object.freeze && Object.freeze(Re);
                } else
                  N("React.jsx: Static children should always be an array. You are likely explicitly calling React.jsxs or React.jsxDEV. Use the Babel transform instead.");
              else
                Ct(Re, u);
          }
          return u === r.Fragment ? ai(de) : ii(de), de;
        }
      }
      function oi(u, x, P) {
        return wt(u, x, P, !0);
      }
      function si(u, x, P) {
        return wt(u, x, P, !1);
      }
      var ui = si, ci = oi;
      r.jsx = ui, r.jsxs = ci;
    }();
  }(yr)), yr;
}
process.env.NODE_ENV === "production" ? Br.exports = Fi() : Br.exports = qi();
var v = Br.exports;
const Gi = ({ currentLanguage: r }) => {
  const t = {
    position: "relative",
    transition: "transform 0.3s ease",
    transform: r === "zh" ? "rotateY(0deg)" : "rotateY(180deg)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center"
  }, n = {
    width: 24,
    height: 24,
    borderRadius: "50%",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "rgba(255, 255, 255, 0.2)",
    padding: 2
  };
  return /* @__PURE__ */ v.jsx("div", { style: t, children: /* @__PURE__ */ v.jsx("div", { style: n, children: /* @__PURE__ */ v.jsx(
    me,
    {
      variant: "caption",
      style: {
        fontWeight: "bold",
        fontSize: "0.7rem",
        color: "white"
      },
      children: r === "zh" ? "ZH" : "EN"
    }
  ) }) });
}, Hi = ({
  // 基础配置
  title: r = "API 平台",
  subtitle: t = "服务账号: api-service",
  drawerOpen: n = !1,
  isMobile: e = !1,
  // 样式类
  classes: i = {},
  // 事件处理
  onDrawerToggle: a,
  onLanguageChange: o,
  onNotificationClick: s,
  onHelpClick: c,
  onProfileEdit: l,
  onSettingsClick: f,
  onLogout: d,
  // 数据
  notifications: m = [],
  unseenCount: R = 0,
  currentLanguage: b = "zh",
  languages: C = [
    { code: "zh", name: "中文", nativeName: "中文" },
    { code: "en", name: "English", nativeName: "English" }
  ],
  // 功能开关
  showNotifications: I = !0,
  showLanguageSwitch: E = !0,
  showHelp: k = !0,
  showProfile: j = !0,
  // 翻译函数
  translate: O = (h, L) => {
    let N = {
      "app.title": "API 平台",
      "app.serviceAccount": "服务账号: {{account}}",
      "header.notifications": "消息提醒",
      "header.language": "语言切换",
      "header.help": "帮助中心",
      "notifications.title": "通知消息",
      "notifications.empty": "暂无通知消息",
      "notifications.viewAll": "查看全部",
      "language.chinese": "中文",
      "language.english": "English",
      "profile.info": "个人信息",
      "profile.settings": "设置",
      "profile.logout": "退出登录"
    }[h] || h;
    return L && Object.keys(L).forEach((A) => {
      N = N.replace(`{{${A}}}`, L[A]);
    }), N;
  }
}) => {
  const h = ot(), [L, K] = Ue(null), [N, A] = Ue(null), [Q, ee] = Ue(null), y = { ...{
    appBar: {
      zIndex: h.zIndex.drawer + 1,
      transition: h.transitions.create(["width", "margin"], {
        easing: h.transitions.easing.sharp,
        duration: h.transitions.duration.leavingScreen
      }),
      backgroundColor: "#ffffff",
      color: "#202124",
      boxShadow: "0 1px 3px rgba(0,0,0,0.12), 0 1px 2px rgba(0,0,0,0.24)",
      borderBottom: "1px solid #e8eaed"
    },
    appBarShift: {
      marginLeft: _e,
      width: `calc(100% - ${_e}px)`,
      transition: h.transitions.create(["width", "margin"], {
        easing: h.transitions.easing.sharp,
        duration: h.transitions.duration.enteringScreen
      })
    },
    menuButton: {
      marginRight: 36,
      color: "#5f6368",
      "&:hover": {
        backgroundColor: "#f1f3f4",
        color: "#202124"
      }
    },
    hide: {
      display: "none"
    },
    title: {
      flexGrow: 1,
      display: "flex",
      alignItems: "center"
    },
    logo: {
      marginRight: h.spacing(1),
      fontSize: "1.8rem",
      color: "#1a73e8",
      fontWeight: 600
    },
    teamName: {
      fontWeight: 600,
      marginRight: h.spacing(1),
      color: "#202124"
    },
    serviceAccount: {
      fontSize: "0.75rem",
      opacity: 0.7,
      marginLeft: h.spacing(1),
      color: "#5f6368"
    },
    headerActions: {
      display: "flex",
      alignItems: "center"
    },
    headerIcon: {
      marginLeft: h.spacing(2),
      color: "#5f6368",
      transition: "all 0.2s ease-in-out",
      "&:hover": {
        color: "#1a73e8",
        backgroundColor: "#f1f3f4"
      }
    },
    avatarButton: {
      padding: 0,
      marginLeft: h.spacing(2)
    },
    avatar: {
      backgroundColor: "#1a73e8",
      color: "#ffffff",
      fontWeight: 600
    },
    notificationPopover: {
      width: 360,
      maxHeight: 450
    },
    notificationCard: {
      margin: h.spacing(1),
      "&:last-child": {
        marginBottom: h.spacing(1)
      }
    },
    notificationItem: {
      borderBottom: `1px solid ${h.palette.divider}`,
      "&:last-child": {
        borderBottom: "none"
      }
    },
    noNotifications: {
      textAlign: "center",
      padding: h.spacing(3),
      color: h.palette.text.secondary
    },
    unseenBadge: {
      backgroundColor: "#ff4444"
    }
  }, ...i }, H = (T) => {
    K(T.currentTarget);
  }, pe = () => {
    K(null);
  }, fe = (T) => {
    A(T.currentTarget);
  }, le = () => {
    A(null);
  }, ge = (T) => {
    o && o(T), le();
  }, be = (T) => {
    ee(T.currentTarget), s && R > 0 && s();
  }, g = () => {
    ee(null);
  }, w = () => {
    pe(), l && l();
  }, V = () => {
    pe(), f && f();
  }, $ = () => {
    pe(), d && d();
  };
  return /* @__PURE__ */ v.jsx(
    Oi,
    {
      position: "fixed",
      style: {
        ...y.appBar,
        ...n && !e ? y.appBarShift : {}
      },
      children: /* @__PURE__ */ v.jsxs(ji, { children: [
        /* @__PURE__ */ v.jsx(
          Ve,
          {
            color: "inherit",
            "aria-label": "open drawer",
            onClick: a,
            edge: "start",
            style: {
              ...y.menuButton,
              ...n && !e ? y.hide : {}
            },
            children: /* @__PURE__ */ v.jsx(gi, {})
          }
        ),
        /* @__PURE__ */ v.jsxs("div", { style: y.title, children: [
          /* @__PURE__ */ v.jsx(gn, { style: y.logo }),
          /* @__PURE__ */ v.jsx(me, { variant: "h6", style: y.teamName, noWrap: !0, children: O("app.title") }),
          /* @__PURE__ */ v.jsx(me, { variant: "caption", style: y.serviceAccount, noWrap: !0, children: O("app.serviceAccount", { account: "api-service" }) })
        ] }),
        /* @__PURE__ */ v.jsxs("div", { style: y.headerActions, children: [
          I && /* @__PURE__ */ v.jsxs(v.Fragment, { children: [
            /* @__PURE__ */ v.jsx(Je, { title: O("header.notifications"), children: /* @__PURE__ */ v.jsx(
              Ve,
              {
                color: "inherit",
                style: y.headerIcon,
                onClick: be,
                children: /* @__PURE__ */ v.jsx(
                  Ii,
                  {
                    color: "secondary",
                    badgeContent: zi(R),
                    invisible: R === 0,
                    overlap: "rectangular",
                    children: /* @__PURE__ */ v.jsx(mi, {})
                  }
                )
              }
            ) }),
            /* @__PURE__ */ v.jsxs(
              Ai,
              {
                id: "notification-popover",
                anchorEl: Q,
                keepMounted: !0,
                open: !!Q,
                onClose: g,
                anchorOrigin: {
                  vertical: "bottom",
                  horizontal: "center"
                },
                transformOrigin: {
                  vertical: "top",
                  horizontal: "right"
                },
                PaperProps: {
                  style: y.notificationPopover
                },
                children: [
                  /* @__PURE__ */ v.jsx("div", { children: /* @__PURE__ */ v.jsx(me, { variant: "subtitle1", style: { padding: h.spacing(2) }, children: O("notifications.title") }) }),
                  /* @__PURE__ */ v.jsx(or, {}),
                  /* @__PURE__ */ v.jsx(xe, { style: { maxHeight: 380, overflow: "auto" }, children: m.length > 0 ? m.map((T) => /* @__PURE__ */ v.jsx(xe, { style: y.notificationItem, children: /* @__PURE__ */ v.jsxs(ki, { style: y.notificationCard, elevation: 0, children: [
                    /* @__PURE__ */ v.jsx(
                      Ni,
                      {
                        title: /* @__PURE__ */ v.jsxs(xe, { display: "flex", justifyContent: "space-between", alignItems: "center", children: [
                          /* @__PURE__ */ v.jsx(me, { variant: "subtitle2", children: T.title }),
                          !T.seen && /* @__PURE__ */ v.jsx(
                            xe,
                            {
                              width: 8,
                              height: 8,
                              borderRadius: "50%",
                              style: y.unseenBadge
                            }
                          )
                        ] }),
                        subheader: T.time
                      }
                    ),
                    /* @__PURE__ */ v.jsx(Mi, { children: /* @__PURE__ */ v.jsx(me, { variant: "body2", children: T.content }) })
                  ] }) }, T.id)) : /* @__PURE__ */ v.jsx(xe, { style: y.noNotifications, children: /* @__PURE__ */ v.jsx(me, { variant: "body1", children: O("notifications.empty") }) }) }),
                  /* @__PURE__ */ v.jsx(or, {}),
                  /* @__PURE__ */ v.jsx(xe, { display: "flex", justifyContent: "center", p: 1, children: /* @__PURE__ */ v.jsx($i, { size: "small", color: "primary", children: O("notifications.viewAll") }) })
                ]
              }
            )
          ] }),
          E && /* @__PURE__ */ v.jsxs(v.Fragment, { children: [
            /* @__PURE__ */ v.jsx(Je, { title: O("header.language"), children: /* @__PURE__ */ v.jsx(
              Ve,
              {
                color: "inherit",
                style: y.headerIcon,
                onClick: fe,
                children: /* @__PURE__ */ v.jsx(Gi, { currentLanguage: b })
              }
            ) }),
            /* @__PURE__ */ v.jsx(
              _t,
              {
                anchorEl: N,
                keepMounted: !0,
                open: !!N,
                onClose: le,
                PaperProps: {
                  style: {
                    width: 180,
                    padding: "4px 0"
                  }
                },
                children: C.map((T) => /* @__PURE__ */ v.jsx(
                  tr,
                  {
                    onClick: () => ge(T.code),
                    selected: b === T.code,
                    style: {
                      padding: "10px 16px",
                      borderLeft: b === T.code ? "3px solid #1976d2" : "3px solid transparent"
                    },
                    children: /* @__PURE__ */ v.jsxs(xe, { display: "flex", alignItems: "center", width: "100%", children: [
                      /* @__PURE__ */ v.jsx(
                        xe,
                        {
                          mr: 1.5,
                          width: 24,
                          height: 24,
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          style: {
                            borderRadius: "50%",
                            backgroundColor: "rgba(0, 0, 0, 0.05)"
                          },
                          children: /* @__PURE__ */ v.jsx(me, { variant: "caption", style: { fontWeight: "bold" }, children: T.code === "zh" ? "中" : "EN" })
                        }
                      ),
                      /* @__PURE__ */ v.jsx(xe, { flex: 1, children: O(`language.${T.code === "zh" ? "chinese" : "english"}`) }),
                      b === T.code && /* @__PURE__ */ v.jsx(xe, { ml: 1, display: "flex", alignItems: "center", children: /* @__PURE__ */ v.jsx(yi, { fontSize: "small", color: "primary" }) })
                    ] })
                  },
                  T.code
                ))
              }
            )
          ] }),
          k && /* @__PURE__ */ v.jsx(Je, { title: O("header.help"), children: /* @__PURE__ */ v.jsx(
            Ve,
            {
              color: "inherit",
              style: y.headerIcon,
              onClick: c,
              children: /* @__PURE__ */ v.jsx(bi, {})
            }
          ) }),
          j && /* @__PURE__ */ v.jsxs(v.Fragment, { children: [
            /* @__PURE__ */ v.jsx(
              Ve,
              {
                edge: "end",
                "aria-label": "account of current user",
                "aria-controls": "menu-appbar",
                "aria-haspopup": "true",
                onClick: H,
                color: "inherit",
                style: y.avatarButton,
                children: /* @__PURE__ */ v.jsx(Di, { style: y.avatar, children: /* @__PURE__ */ v.jsx(xi, {}) })
              }
            ),
            /* @__PURE__ */ v.jsxs(
              _t,
              {
                id: "menu-appbar",
                anchorEl: L,
                keepMounted: !0,
                open: !!L,
                onClose: pe,
                children: [
                  /* @__PURE__ */ v.jsxs(tr, { onClick: w, children: [
                    /* @__PURE__ */ v.jsx(sr, { children: /* @__PURE__ */ v.jsx(Ei, { fontSize: "small" }) }),
                    /* @__PURE__ */ v.jsx(me, { variant: "inherit", children: O("profile.info") })
                  ] }),
                  /* @__PURE__ */ v.jsxs(tr, { onClick: V, children: [
                    /* @__PURE__ */ v.jsx(sr, { children: /* @__PURE__ */ v.jsx(Ri, { fontSize: "small" }) }),
                    /* @__PURE__ */ v.jsx(me, { variant: "inherit", children: O("profile.settings") })
                  ] }),
                  /* @__PURE__ */ v.jsx(or, {}),
                  /* @__PURE__ */ v.jsxs(tr, { onClick: $, children: [
                    /* @__PURE__ */ v.jsx(sr, { children: /* @__PURE__ */ v.jsx(Si, { fontSize: "small" }) }),
                    /* @__PURE__ */ v.jsx(me, { variant: "inherit", children: O("profile.logout") })
                  ] })
                ]
              }
            )
          ] })
        ] })
      ] })
    }
  );
};
function B() {
  return B = Object.assign ? Object.assign.bind() : function(r) {
    for (var t = 1; t < arguments.length; t++) {
      var n = arguments[t];
      for (var e in n)
        ({}).hasOwnProperty.call(n, e) && (r[e] = n[e]);
    }
    return r;
  }, B.apply(null, arguments);
}
function Te(r) {
  "@babel/helpers - typeof";
  return Te = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(t) {
    return typeof t;
  } : function(t) {
    return t && typeof Symbol == "function" && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : typeof t;
  }, Te(r);
}
function br(r) {
  return r && Te(r) === "object" && r.constructor === Object;
}
function Ye(r, t) {
  var n = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : {
    clone: !0
  }, e = n.clone ? B({}, r) : r;
  return br(r) && br(t) && Object.keys(t).forEach(function(i) {
    i !== "__proto__" && (br(t[i]) && i in r ? e[i] = Ye(r[i], t[i], n) : e[i] = t[i]);
  }), e;
}
var Fr = { exports: {} }, nr = { exports: {} }, X = {};
/** @license React v16.13.1
 * react-is.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var It;
function Ji() {
  if (It)
    return X;
  It = 1;
  var r = typeof Symbol == "function" && Symbol.for, t = r ? Symbol.for("react.element") : 60103, n = r ? Symbol.for("react.portal") : 60106, e = r ? Symbol.for("react.fragment") : 60107, i = r ? Symbol.for("react.strict_mode") : 60108, a = r ? Symbol.for("react.profiler") : 60114, o = r ? Symbol.for("react.provider") : 60109, s = r ? Symbol.for("react.context") : 60110, c = r ? Symbol.for("react.async_mode") : 60111, l = r ? Symbol.for("react.concurrent_mode") : 60111, f = r ? Symbol.for("react.forward_ref") : 60112, d = r ? Symbol.for("react.suspense") : 60113, m = r ? Symbol.for("react.suspense_list") : 60120, R = r ? Symbol.for("react.memo") : 60115, b = r ? Symbol.for("react.lazy") : 60116, C = r ? Symbol.for("react.block") : 60121, I = r ? Symbol.for("react.fundamental") : 60117, E = r ? Symbol.for("react.responder") : 60118, k = r ? Symbol.for("react.scope") : 60119;
  function j(h) {
    if (typeof h == "object" && h !== null) {
      var L = h.$$typeof;
      switch (L) {
        case t:
          switch (h = h.type, h) {
            case c:
            case l:
            case e:
            case a:
            case i:
            case d:
              return h;
            default:
              switch (h = h && h.$$typeof, h) {
                case s:
                case f:
                case b:
                case R:
                case o:
                  return h;
                default:
                  return L;
              }
          }
        case n:
          return L;
      }
    }
  }
  function O(h) {
    return j(h) === l;
  }
  return X.AsyncMode = c, X.ConcurrentMode = l, X.ContextConsumer = s, X.ContextProvider = o, X.Element = t, X.ForwardRef = f, X.Fragment = e, X.Lazy = b, X.Memo = R, X.Portal = n, X.Profiler = a, X.StrictMode = i, X.Suspense = d, X.isAsyncMode = function(h) {
    return O(h) || j(h) === c;
  }, X.isConcurrentMode = O, X.isContextConsumer = function(h) {
    return j(h) === s;
  }, X.isContextProvider = function(h) {
    return j(h) === o;
  }, X.isElement = function(h) {
    return typeof h == "object" && h !== null && h.$$typeof === t;
  }, X.isForwardRef = function(h) {
    return j(h) === f;
  }, X.isFragment = function(h) {
    return j(h) === e;
  }, X.isLazy = function(h) {
    return j(h) === b;
  }, X.isMemo = function(h) {
    return j(h) === R;
  }, X.isPortal = function(h) {
    return j(h) === n;
  }, X.isProfiler = function(h) {
    return j(h) === a;
  }, X.isStrictMode = function(h) {
    return j(h) === i;
  }, X.isSuspense = function(h) {
    return j(h) === d;
  }, X.isValidElementType = function(h) {
    return typeof h == "string" || typeof h == "function" || h === e || h === l || h === a || h === i || h === d || h === m || typeof h == "object" && h !== null && (h.$$typeof === b || h.$$typeof === R || h.$$typeof === o || h.$$typeof === s || h.$$typeof === f || h.$$typeof === I || h.$$typeof === E || h.$$typeof === k || h.$$typeof === C);
  }, X.typeOf = j, X;
}
var Z = {};
/** @license React v16.13.1
 * react-is.development.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var At;
function Ki() {
  return At || (At = 1, process.env.NODE_ENV !== "production" && function() {
    var r = typeof Symbol == "function" && Symbol.for, t = r ? Symbol.for("react.element") : 60103, n = r ? Symbol.for("react.portal") : 60106, e = r ? Symbol.for("react.fragment") : 60107, i = r ? Symbol.for("react.strict_mode") : 60108, a = r ? Symbol.for("react.profiler") : 60114, o = r ? Symbol.for("react.provider") : 60109, s = r ? Symbol.for("react.context") : 60110, c = r ? Symbol.for("react.async_mode") : 60111, l = r ? Symbol.for("react.concurrent_mode") : 60111, f = r ? Symbol.for("react.forward_ref") : 60112, d = r ? Symbol.for("react.suspense") : 60113, m = r ? Symbol.for("react.suspense_list") : 60120, R = r ? Symbol.for("react.memo") : 60115, b = r ? Symbol.for("react.lazy") : 60116, C = r ? Symbol.for("react.block") : 60121, I = r ? Symbol.for("react.fundamental") : 60117, E = r ? Symbol.for("react.responder") : 60118, k = r ? Symbol.for("react.scope") : 60119;
    function j(S) {
      return typeof S == "string" || typeof S == "function" || // Note: its typeof might be other than 'symbol' or 'number' if it's a polyfill.
      S === e || S === l || S === a || S === i || S === d || S === m || typeof S == "object" && S !== null && (S.$$typeof === b || S.$$typeof === R || S.$$typeof === o || S.$$typeof === s || S.$$typeof === f || S.$$typeof === I || S.$$typeof === E || S.$$typeof === k || S.$$typeof === C);
    }
    function O(S) {
      if (typeof S == "object" && S !== null) {
        var se = S.$$typeof;
        switch (se) {
          case t:
            var Ee = S.type;
            switch (Ee) {
              case c:
              case l:
              case e:
              case a:
              case i:
              case d:
                return Ee;
              default:
                var je = Ee && Ee.$$typeof;
                switch (je) {
                  case s:
                  case f:
                  case b:
                  case R:
                  case o:
                    return je;
                  default:
                    return se;
                }
            }
          case n:
            return se;
        }
      }
    }
    var h = c, L = l, K = s, N = o, A = t, Q = f, ee = e, oe = b, y = R, H = n, pe = a, fe = i, le = d, ge = !1;
    function be(S) {
      return ge || (ge = !0, console.warn("The ReactIs.isAsyncMode() alias has been deprecated, and will be removed in React 17+. Update your code to use ReactIs.isConcurrentMode() instead. It has the exact same API.")), g(S) || O(S) === c;
    }
    function g(S) {
      return O(S) === l;
    }
    function w(S) {
      return O(S) === s;
    }
    function V(S) {
      return O(S) === o;
    }
    function $(S) {
      return typeof S == "object" && S !== null && S.$$typeof === t;
    }
    function T(S) {
      return O(S) === f;
    }
    function F(S) {
      return O(S) === e;
    }
    function D(S) {
      return O(S) === b;
    }
    function W(S) {
      return O(S) === R;
    }
    function Y(S) {
      return O(S) === n;
    }
    function q(S) {
      return O(S) === a;
    }
    function z(S) {
      return O(S) === i;
    }
    function _(S) {
      return O(S) === d;
    }
    Z.AsyncMode = h, Z.ConcurrentMode = L, Z.ContextConsumer = K, Z.ContextProvider = N, Z.Element = A, Z.ForwardRef = Q, Z.Fragment = ee, Z.Lazy = oe, Z.Memo = y, Z.Portal = H, Z.Profiler = pe, Z.StrictMode = fe, Z.Suspense = le, Z.isAsyncMode = be, Z.isConcurrentMode = g, Z.isContextConsumer = w, Z.isContextProvider = V, Z.isElement = $, Z.isForwardRef = T, Z.isFragment = F, Z.isLazy = D, Z.isMemo = W, Z.isPortal = Y, Z.isProfiler = q, Z.isStrictMode = z, Z.isSuspense = _, Z.isValidElementType = j, Z.typeOf = O;
  }()), Z;
}
var kt;
function xn() {
  return kt || (kt = 1, process.env.NODE_ENV === "production" ? nr.exports = Ji() : nr.exports = Ki()), nr.exports;
}
var xr, Nt;
function ut() {
  if (Nt)
    return xr;
  Nt = 1;
  var r = "SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED";
  return xr = r, xr;
}
var Er, Mt;
function En() {
  return Mt || (Mt = 1, Er = Function.call.bind(Object.prototype.hasOwnProperty)), Er;
}
var Rr, $t;
function Xi() {
  if ($t)
    return Rr;
  $t = 1;
  var r = function() {
  };
  if (process.env.NODE_ENV !== "production") {
    var t = ut(), n = {}, e = En();
    r = function(a) {
      var o = "Warning: " + a;
      typeof console < "u" && console.error(o);
      try {
        throw new Error(o);
      } catch {
      }
    };
  }
  function i(a, o, s, c, l) {
    if (process.env.NODE_ENV !== "production") {
      for (var f in a)
        if (e(a, f)) {
          var d;
          try {
            if (typeof a[f] != "function") {
              var m = Error(
                (c || "React class") + ": " + s + " type `" + f + "` is invalid; it must be a function, usually from the `prop-types` package, but received `" + typeof a[f] + "`.This often happens because of typos such as `PropTypes.function` instead of `PropTypes.func`."
              );
              throw m.name = "Invariant Violation", m;
            }
            d = a[f](o, f, c, s, null, t);
          } catch (b) {
            d = b;
          }
          if (d && !(d instanceof Error) && r(
            (c || "React class") + ": type specification of " + s + " `" + f + "` is invalid; the type checker function must return `null` or an `Error` but returned a " + typeof d + ". You may have forgotten to pass an argument to the type checker creator (arrayOf, instanceOf, objectOf, oneOf, oneOfType, and shape all require an argument)."
          ), d instanceof Error && !(d.message in n)) {
            n[d.message] = !0;
            var R = l ? l() : "";
            r(
              "Failed " + s + " type: " + d.message + (R ?? "")
            );
          }
        }
    }
  }
  return i.resetWarningCache = function() {
    process.env.NODE_ENV !== "production" && (n = {});
  }, Rr = i, Rr;
}
var Sr, Dt;
function Zi() {
  if (Dt)
    return Sr;
  Dt = 1;
  var r = xn(), t = st(), n = ut(), e = En(), i = Xi(), a = function() {
  };
  process.env.NODE_ENV !== "production" && (a = function(s) {
    var c = "Warning: " + s;
    typeof console < "u" && console.error(c);
    try {
      throw new Error(c);
    } catch {
    }
  });
  function o() {
    return null;
  }
  return Sr = function(s, c) {
    var l = typeof Symbol == "function" && Symbol.iterator, f = "@@iterator";
    function d(g) {
      var w = g && (l && g[l] || g[f]);
      if (typeof w == "function")
        return w;
    }
    var m = "<<anonymous>>", R = {
      array: E("array"),
      bigint: E("bigint"),
      bool: E("boolean"),
      func: E("function"),
      number: E("number"),
      object: E("object"),
      string: E("string"),
      symbol: E("symbol"),
      any: k(),
      arrayOf: j,
      element: O(),
      elementType: h(),
      instanceOf: L,
      node: Q(),
      objectOf: N,
      oneOf: K,
      oneOfType: A,
      shape: oe,
      exact: y
    };
    function b(g, w) {
      return g === w ? g !== 0 || 1 / g === 1 / w : g !== g && w !== w;
    }
    function C(g, w) {
      this.message = g, this.data = w && typeof w == "object" ? w : {}, this.stack = "";
    }
    C.prototype = Error.prototype;
    function I(g) {
      if (process.env.NODE_ENV !== "production")
        var w = {}, V = 0;
      function $(F, D, W, Y, q, z, _) {
        if (Y = Y || m, z = z || W, _ !== n) {
          if (c) {
            var S = new Error(
              "Calling PropTypes validators directly is not supported by the `prop-types` package. Use `PropTypes.checkPropTypes()` to call them. Read more at http://fb.me/use-check-prop-types"
            );
            throw S.name = "Invariant Violation", S;
          } else if (process.env.NODE_ENV !== "production" && typeof console < "u") {
            var se = Y + ":" + W;
            !w[se] && // Avoid spamming the console because they are often not actionable except for lib authors
            V < 3 && (a(
              "You are manually calling a React.PropTypes validation function for the `" + z + "` prop on `" + Y + "`. This is deprecated and will throw in the standalone `prop-types` package. You may be seeing this warning due to a third-party PropTypes library. See https://fb.me/react-warning-dont-call-proptypes for details."
            ), w[se] = !0, V++);
          }
        }
        return D[W] == null ? F ? D[W] === null ? new C("The " + q + " `" + z + "` is marked as required " + ("in `" + Y + "`, but its value is `null`.")) : new C("The " + q + " `" + z + "` is marked as required in " + ("`" + Y + "`, but its value is `undefined`.")) : null : g(D, W, Y, q, z);
      }
      var T = $.bind(null, !1);
      return T.isRequired = $.bind(null, !0), T;
    }
    function E(g) {
      function w(V, $, T, F, D, W) {
        var Y = V[$], q = fe(Y);
        if (q !== g) {
          var z = le(Y);
          return new C(
            "Invalid " + F + " `" + D + "` of type " + ("`" + z + "` supplied to `" + T + "`, expected ") + ("`" + g + "`."),
            { expectedType: g }
          );
        }
        return null;
      }
      return I(w);
    }
    function k() {
      return I(o);
    }
    function j(g) {
      function w(V, $, T, F, D) {
        if (typeof g != "function")
          return new C("Property `" + D + "` of component `" + T + "` has invalid PropType notation inside arrayOf.");
        var W = V[$];
        if (!Array.isArray(W)) {
          var Y = fe(W);
          return new C("Invalid " + F + " `" + D + "` of type " + ("`" + Y + "` supplied to `" + T + "`, expected an array."));
        }
        for (var q = 0; q < W.length; q++) {
          var z = g(W, q, T, F, D + "[" + q + "]", n);
          if (z instanceof Error)
            return z;
        }
        return null;
      }
      return I(w);
    }
    function O() {
      function g(w, V, $, T, F) {
        var D = w[V];
        if (!s(D)) {
          var W = fe(D);
          return new C("Invalid " + T + " `" + F + "` of type " + ("`" + W + "` supplied to `" + $ + "`, expected a single ReactElement."));
        }
        return null;
      }
      return I(g);
    }
    function h() {
      function g(w, V, $, T, F) {
        var D = w[V];
        if (!r.isValidElementType(D)) {
          var W = fe(D);
          return new C("Invalid " + T + " `" + F + "` of type " + ("`" + W + "` supplied to `" + $ + "`, expected a single ReactElement type."));
        }
        return null;
      }
      return I(g);
    }
    function L(g) {
      function w(V, $, T, F, D) {
        if (!(V[$] instanceof g)) {
          var W = g.name || m, Y = be(V[$]);
          return new C("Invalid " + F + " `" + D + "` of type " + ("`" + Y + "` supplied to `" + T + "`, expected ") + ("instance of `" + W + "`."));
        }
        return null;
      }
      return I(w);
    }
    function K(g) {
      if (!Array.isArray(g))
        return process.env.NODE_ENV !== "production" && (arguments.length > 1 ? a(
          "Invalid arguments supplied to oneOf, expected an array, got " + arguments.length + " arguments. A common mistake is to write oneOf(x, y, z) instead of oneOf([x, y, z])."
        ) : a("Invalid argument supplied to oneOf, expected an array.")), o;
      function w(V, $, T, F, D) {
        for (var W = V[$], Y = 0; Y < g.length; Y++)
          if (b(W, g[Y]))
            return null;
        var q = JSON.stringify(g, function(_, S) {
          var se = le(S);
          return se === "symbol" ? String(S) : S;
        });
        return new C("Invalid " + F + " `" + D + "` of value `" + String(W) + "` " + ("supplied to `" + T + "`, expected one of " + q + "."));
      }
      return I(w);
    }
    function N(g) {
      function w(V, $, T, F, D) {
        if (typeof g != "function")
          return new C("Property `" + D + "` of component `" + T + "` has invalid PropType notation inside objectOf.");
        var W = V[$], Y = fe(W);
        if (Y !== "object")
          return new C("Invalid " + F + " `" + D + "` of type " + ("`" + Y + "` supplied to `" + T + "`, expected an object."));
        for (var q in W)
          if (e(W, q)) {
            var z = g(W, q, T, F, D + "." + q, n);
            if (z instanceof Error)
              return z;
          }
        return null;
      }
      return I(w);
    }
    function A(g) {
      if (!Array.isArray(g))
        return process.env.NODE_ENV !== "production" && a("Invalid argument supplied to oneOfType, expected an instance of array."), o;
      for (var w = 0; w < g.length; w++) {
        var V = g[w];
        if (typeof V != "function")
          return a(
            "Invalid argument supplied to oneOfType. Expected an array of check functions, but received " + ge(V) + " at index " + w + "."
          ), o;
      }
      function $(T, F, D, W, Y) {
        for (var q = [], z = 0; z < g.length; z++) {
          var _ = g[z], S = _(T, F, D, W, Y, n);
          if (S == null)
            return null;
          S.data && e(S.data, "expectedType") && q.push(S.data.expectedType);
        }
        var se = q.length > 0 ? ", expected one of type [" + q.join(", ") + "]" : "";
        return new C("Invalid " + W + " `" + Y + "` supplied to " + ("`" + D + "`" + se + "."));
      }
      return I($);
    }
    function Q() {
      function g(w, V, $, T, F) {
        return H(w[V]) ? null : new C("Invalid " + T + " `" + F + "` supplied to " + ("`" + $ + "`, expected a ReactNode."));
      }
      return I(g);
    }
    function ee(g, w, V, $, T) {
      return new C(
        (g || "React class") + ": " + w + " type `" + V + "." + $ + "` is invalid; it must be a function, usually from the `prop-types` package, but received `" + T + "`."
      );
    }
    function oe(g) {
      function w(V, $, T, F, D) {
        var W = V[$], Y = fe(W);
        if (Y !== "object")
          return new C("Invalid " + F + " `" + D + "` of type `" + Y + "` " + ("supplied to `" + T + "`, expected `object`."));
        for (var q in g) {
          var z = g[q];
          if (typeof z != "function")
            return ee(T, F, D, q, le(z));
          var _ = z(W, q, T, F, D + "." + q, n);
          if (_)
            return _;
        }
        return null;
      }
      return I(w);
    }
    function y(g) {
      function w(V, $, T, F, D) {
        var W = V[$], Y = fe(W);
        if (Y !== "object")
          return new C("Invalid " + F + " `" + D + "` of type `" + Y + "` " + ("supplied to `" + T + "`, expected `object`."));
        var q = t({}, V[$], g);
        for (var z in q) {
          var _ = g[z];
          if (e(g, z) && typeof _ != "function")
            return ee(T, F, D, z, le(_));
          if (!_)
            return new C(
              "Invalid " + F + " `" + D + "` key `" + z + "` supplied to `" + T + "`.\nBad object: " + JSON.stringify(V[$], null, "  ") + `
Valid keys: ` + JSON.stringify(Object.keys(g), null, "  ")
            );
          var S = _(W, z, T, F, D + "." + z, n);
          if (S)
            return S;
        }
        return null;
      }
      return I(w);
    }
    function H(g) {
      switch (typeof g) {
        case "number":
        case "string":
        case "undefined":
          return !0;
        case "boolean":
          return !g;
        case "object":
          if (Array.isArray(g))
            return g.every(H);
          if (g === null || s(g))
            return !0;
          var w = d(g);
          if (w) {
            var V = w.call(g), $;
            if (w !== g.entries) {
              for (; !($ = V.next()).done; )
                if (!H($.value))
                  return !1;
            } else
              for (; !($ = V.next()).done; ) {
                var T = $.value;
                if (T && !H(T[1]))
                  return !1;
              }
          } else
            return !1;
          return !0;
        default:
          return !1;
      }
    }
    function pe(g, w) {
      return g === "symbol" ? !0 : w ? w["@@toStringTag"] === "Symbol" || typeof Symbol == "function" && w instanceof Symbol : !1;
    }
    function fe(g) {
      var w = typeof g;
      return Array.isArray(g) ? "array" : g instanceof RegExp ? "object" : pe(w, g) ? "symbol" : w;
    }
    function le(g) {
      if (typeof g > "u" || g === null)
        return "" + g;
      var w = fe(g);
      if (w === "object") {
        if (g instanceof Date)
          return "date";
        if (g instanceof RegExp)
          return "regexp";
      }
      return w;
    }
    function ge(g) {
      var w = le(g);
      switch (w) {
        case "array":
        case "object":
          return "an " + w;
        case "boolean":
        case "date":
        case "regexp":
          return "a " + w;
        default:
          return w;
      }
    }
    function be(g) {
      return !g.constructor || !g.constructor.name ? m : g.constructor.name;
    }
    return R.checkPropTypes = i, R.resetWarningCache = i.resetWarningCache, R.PropTypes = R, R;
  }, Sr;
}
var Cr, Lt;
function Qi() {
  if (Lt)
    return Cr;
  Lt = 1;
  var r = ut();
  function t() {
  }
  function n() {
  }
  return n.resetWarningCache = t, Cr = function() {
    function e(o, s, c, l, f, d) {
      if (d !== r) {
        var m = new Error(
          "Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types"
        );
        throw m.name = "Invariant Violation", m;
      }
    }
    e.isRequired = e;
    function i() {
      return e;
    }
    var a = {
      array: e,
      bigint: e,
      bool: e,
      func: e,
      number: e,
      object: e,
      string: e,
      symbol: e,
      any: e,
      arrayOf: i,
      element: e,
      elementType: e,
      instanceOf: i,
      node: e,
      objectOf: i,
      oneOf: i,
      oneOfType: i,
      shape: i,
      exact: i,
      checkPropTypes: n,
      resetWarningCache: t
    };
    return a.PropTypes = a, a;
  }, Cr;
}
if (process.env.NODE_ENV !== "production") {
  var ea = xn(), ra = !0;
  Fr.exports = Zi()(ea.isElement, ra);
} else
  Fr.exports = Qi()();
var ta = Fr.exports;
const ve = /* @__PURE__ */ Bi(ta);
function na(r, t) {
  if (Te(r) != "object" || !r)
    return r;
  var n = r[Symbol.toPrimitive];
  if (n !== void 0) {
    var e = n.call(r, t || "default");
    if (Te(e) != "object")
      return e;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(r);
}
function Rn(r) {
  var t = na(r, "string");
  return Te(t) == "symbol" ? t : t + "";
}
function Ke(r, t, n) {
  return (t = Rn(t)) in r ? Object.defineProperty(r, t, {
    value: n,
    enumerable: !0,
    configurable: !0,
    writable: !0
  }) : r[t] = n, r;
}
var ia = "exact-prop: ​";
function aa(r) {
  return process.env.NODE_ENV === "production" ? r : B({}, r, Ke({}, ia, function(t) {
    var n = Object.keys(t).filter(function(e) {
      return !r.hasOwnProperty(e);
    });
    return n.length > 0 ? new Error("The following props are not supported: ".concat(n.map(function(e) {
      return "`".concat(e, "`");
    }).join(", "), ". Please remove them.")) : null;
  }));
}
function qr(r) {
  for (var t = "https://mui.com/production-error/?code=" + r, n = 1; n < arguments.length; n += 1)
    t += "&args[]=" + encodeURIComponent(arguments[n]);
  return "Minified Material-UI error #" + r + "; visit " + t + " for the full message.";
}
var Gr = { exports: {} }, re = {};
/** @license React v17.0.2
 * react-is.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var Vt;
function oa() {
  if (Vt)
    return re;
  Vt = 1;
  var r = 60103, t = 60106, n = 60107, e = 60108, i = 60114, a = 60109, o = 60110, s = 60112, c = 60113, l = 60120, f = 60115, d = 60116, m = 60121, R = 60122, b = 60117, C = 60129, I = 60131;
  if (typeof Symbol == "function" && Symbol.for) {
    var E = Symbol.for;
    r = E("react.element"), t = E("react.portal"), n = E("react.fragment"), e = E("react.strict_mode"), i = E("react.profiler"), a = E("react.provider"), o = E("react.context"), s = E("react.forward_ref"), c = E("react.suspense"), l = E("react.suspense_list"), f = E("react.memo"), d = E("react.lazy"), m = E("react.block"), R = E("react.server.block"), b = E("react.fundamental"), C = E("react.debug_trace_mode"), I = E("react.legacy_hidden");
  }
  function k(y) {
    if (typeof y == "object" && y !== null) {
      var H = y.$$typeof;
      switch (H) {
        case r:
          switch (y = y.type, y) {
            case n:
            case i:
            case e:
            case c:
            case l:
              return y;
            default:
              switch (y = y && y.$$typeof, y) {
                case o:
                case s:
                case d:
                case f:
                case a:
                  return y;
                default:
                  return H;
              }
          }
        case t:
          return H;
      }
    }
  }
  var j = a, O = r, h = s, L = n, K = d, N = f, A = t, Q = i, ee = e, oe = c;
  return re.ContextConsumer = o, re.ContextProvider = j, re.Element = O, re.ForwardRef = h, re.Fragment = L, re.Lazy = K, re.Memo = N, re.Portal = A, re.Profiler = Q, re.StrictMode = ee, re.Suspense = oe, re.isAsyncMode = function() {
    return !1;
  }, re.isConcurrentMode = function() {
    return !1;
  }, re.isContextConsumer = function(y) {
    return k(y) === o;
  }, re.isContextProvider = function(y) {
    return k(y) === a;
  }, re.isElement = function(y) {
    return typeof y == "object" && y !== null && y.$$typeof === r;
  }, re.isForwardRef = function(y) {
    return k(y) === s;
  }, re.isFragment = function(y) {
    return k(y) === n;
  }, re.isLazy = function(y) {
    return k(y) === d;
  }, re.isMemo = function(y) {
    return k(y) === f;
  }, re.isPortal = function(y) {
    return k(y) === t;
  }, re.isProfiler = function(y) {
    return k(y) === i;
  }, re.isStrictMode = function(y) {
    return k(y) === e;
  }, re.isSuspense = function(y) {
    return k(y) === c;
  }, re.isValidElementType = function(y) {
    return typeof y == "string" || typeof y == "function" || y === n || y === i || y === C || y === e || y === c || y === l || y === I || typeof y == "object" && y !== null && (y.$$typeof === d || y.$$typeof === f || y.$$typeof === a || y.$$typeof === o || y.$$typeof === s || y.$$typeof === b || y.$$typeof === m || y[0] === R);
  }, re.typeOf = k, re;
}
var te = {};
/** @license React v17.0.2
 * react-is.development.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var Wt;
function sa() {
  return Wt || (Wt = 1, process.env.NODE_ENV !== "production" && function() {
    var r = 60103, t = 60106, n = 60107, e = 60108, i = 60114, a = 60109, o = 60110, s = 60112, c = 60113, l = 60120, f = 60115, d = 60116, m = 60121, R = 60122, b = 60117, C = 60129, I = 60131;
    if (typeof Symbol == "function" && Symbol.for) {
      var E = Symbol.for;
      r = E("react.element"), t = E("react.portal"), n = E("react.fragment"), e = E("react.strict_mode"), i = E("react.profiler"), a = E("react.provider"), o = E("react.context"), s = E("react.forward_ref"), c = E("react.suspense"), l = E("react.suspense_list"), f = E("react.memo"), d = E("react.lazy"), m = E("react.block"), R = E("react.server.block"), b = E("react.fundamental"), E("react.scope"), E("react.opaque.id"), C = E("react.debug_trace_mode"), E("react.offscreen"), I = E("react.legacy_hidden");
    }
    var k = !1;
    function j(_) {
      return !!(typeof _ == "string" || typeof _ == "function" || _ === n || _ === i || _ === C || _ === e || _ === c || _ === l || _ === I || k || typeof _ == "object" && _ !== null && (_.$$typeof === d || _.$$typeof === f || _.$$typeof === a || _.$$typeof === o || _.$$typeof === s || _.$$typeof === b || _.$$typeof === m || _[0] === R));
    }
    function O(_) {
      if (typeof _ == "object" && _ !== null) {
        var S = _.$$typeof;
        switch (S) {
          case r:
            var se = _.type;
            switch (se) {
              case n:
              case i:
              case e:
              case c:
              case l:
                return se;
              default:
                var Ee = se && se.$$typeof;
                switch (Ee) {
                  case o:
                  case s:
                  case d:
                  case f:
                  case a:
                    return Ee;
                  default:
                    return S;
                }
            }
          case t:
            return S;
        }
      }
    }
    var h = o, L = a, K = r, N = s, A = n, Q = d, ee = f, oe = t, y = i, H = e, pe = c, fe = !1, le = !1;
    function ge(_) {
      return fe || (fe = !0, console.warn("The ReactIs.isAsyncMode() alias has been deprecated, and will be removed in React 18+.")), !1;
    }
    function be(_) {
      return le || (le = !0, console.warn("The ReactIs.isConcurrentMode() alias has been deprecated, and will be removed in React 18+.")), !1;
    }
    function g(_) {
      return O(_) === o;
    }
    function w(_) {
      return O(_) === a;
    }
    function V(_) {
      return typeof _ == "object" && _ !== null && _.$$typeof === r;
    }
    function $(_) {
      return O(_) === s;
    }
    function T(_) {
      return O(_) === n;
    }
    function F(_) {
      return O(_) === d;
    }
    function D(_) {
      return O(_) === f;
    }
    function W(_) {
      return O(_) === t;
    }
    function Y(_) {
      return O(_) === i;
    }
    function q(_) {
      return O(_) === e;
    }
    function z(_) {
      return O(_) === c;
    }
    te.ContextConsumer = h, te.ContextProvider = L, te.Element = K, te.ForwardRef = N, te.Fragment = A, te.Lazy = Q, te.Memo = ee, te.Portal = oe, te.Profiler = y, te.StrictMode = H, te.Suspense = pe, te.isAsyncMode = ge, te.isConcurrentMode = be, te.isContextConsumer = g, te.isContextProvider = w, te.isElement = V, te.isForwardRef = $, te.isFragment = T, te.isLazy = F, te.isMemo = D, te.isPortal = W, te.isProfiler = Y, te.isStrictMode = q, te.isSuspense = z, te.isValidElementType = j, te.typeOf = O;
  }()), te;
}
process.env.NODE_ENV === "production" ? Gr.exports = oa() : Gr.exports = sa();
var Ut = Gr.exports, ua = /^\s*function(?:\s|\s*\/\*.*\*\/\s*)+([^(\s/]*)\s*/;
function ca(r) {
  var t = "".concat(r).match(ua), n = t && t[1];
  return n || "";
}
function Sn(r) {
  var t = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : "";
  return r.displayName || r.name || ca(r) || t;
}
function Yt(r, t, n) {
  var e = Sn(t);
  return r.displayName || (e !== "" ? "".concat(n, "(").concat(e, ")") : n);
}
function wr(r) {
  if (r != null) {
    if (typeof r == "string")
      return r;
    if (typeof r == "function")
      return Sn(r, "Component");
    if (Te(r) === "object")
      switch (r.$$typeof) {
        case Ut.ForwardRef:
          return Yt(r, r.render, "ForwardRef");
        case Ut.Memo:
          return Yt(r, r.type, "memo");
        default:
          return;
      }
  }
}
function Cn(r) {
  var t = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : 0, n = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : 1;
  return process.env.NODE_ENV !== "production" && (r < t || r > n) && console.error("Material-UI: The value provided ".concat(r, " is out of range [").concat(t, ", ").concat(n, "].")), Math.min(Math.max(t, r), n);
}
function fa(r) {
  r = r.substr(1);
  var t = new RegExp(".{1,".concat(r.length >= 6 ? 2 : 1, "}"), "g"), n = r.match(t);
  return n && n[0].length === 1 && (n = n.map(function(e) {
    return e + e;
  })), n ? "rgb".concat(n.length === 4 ? "a" : "", "(").concat(n.map(function(e, i) {
    return i < 3 ? parseInt(e, 16) : Math.round(parseInt(e, 16) / 255 * 1e3) / 1e3;
  }).join(", "), ")") : "";
}
function la(r) {
  r = ze(r);
  var t = r, n = t.values, e = n[0], i = n[1] / 100, a = n[2] / 100, o = i * Math.min(a, 1 - a), s = function(d) {
    var m = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : (d + e / 30) % 12;
    return a - o * Math.max(Math.min(m - 3, 9 - m, 1), -1);
  }, c = "rgb", l = [Math.round(s(0) * 255), Math.round(s(8) * 255), Math.round(s(4) * 255)];
  return r.type === "hsla" && (c += "a", l.push(n[3])), ct({
    type: c,
    values: l
  });
}
function ze(r) {
  if (r.type)
    return r;
  if (r.charAt(0) === "#")
    return ze(fa(r));
  var t = r.indexOf("("), n = r.substring(0, t);
  if (["rgb", "rgba", "hsl", "hsla"].indexOf(n) === -1)
    throw new Error(process.env.NODE_ENV !== "production" ? "Material-UI: Unsupported `".concat(r, "` color.\nWe support the following formats: #nnn, #nnnnnn, rgb(), rgba(), hsl(), hsla().") : qr(3, r));
  var e = r.substring(t + 1, r.length - 1).split(",");
  return e = e.map(function(i) {
    return parseFloat(i);
  }), {
    type: n,
    values: e
  };
}
function ct(r) {
  var t = r.type, n = r.values;
  return t.indexOf("rgb") !== -1 ? n = n.map(function(e, i) {
    return i < 3 ? parseInt(e, 10) : e;
  }) : t.indexOf("hsl") !== -1 && (n[1] = "".concat(n[1], "%"), n[2] = "".concat(n[2], "%")), "".concat(t, "(").concat(n.join(", "), ")");
}
function zt(r, t) {
  var n = Bt(r), e = Bt(t);
  return (Math.max(n, e) + 0.05) / (Math.min(n, e) + 0.05);
}
function Bt(r) {
  r = ze(r);
  var t = r.type === "hsl" ? ze(la(r)).values : r.values;
  return t = t.map(function(n) {
    return n /= 255, n <= 0.03928 ? n / 12.92 : Math.pow((n + 0.055) / 1.055, 2.4);
  }), Number((0.2126 * t[0] + 0.7152 * t[1] + 0.0722 * t[2]).toFixed(3));
}
function da(r, t) {
  if (r = ze(r), t = Cn(t), r.type.indexOf("hsl") !== -1)
    r.values[2] *= 1 - t;
  else if (r.type.indexOf("rgb") !== -1)
    for (var n = 0; n < 3; n += 1)
      r.values[n] *= 1 - t;
  return ct(r);
}
function pa(r, t) {
  if (r = ze(r), t = Cn(t), r.type.indexOf("hsl") !== -1)
    r.values[2] += (100 - r.values[2]) * t;
  else if (r.type.indexOf("rgb") !== -1)
    for (var n = 0; n < 3; n += 1)
      r.values[n] += (255 - r.values[n]) * t;
  return ct(r);
}
function wn(r, t) {
  if (r == null)
    return {};
  var n = {};
  for (var e in r)
    if ({}.hasOwnProperty.call(r, e)) {
      if (t.indexOf(e) !== -1)
        continue;
      n[e] = r[e];
    }
  return n;
}
function ke(r, t) {
  if (r == null)
    return {};
  var n, e, i = wn(r, t);
  if (Object.getOwnPropertySymbols) {
    var a = Object.getOwnPropertySymbols(r);
    for (e = 0; e < a.length; e++)
      n = a[e], t.indexOf(n) === -1 && {}.propertyIsEnumerable.call(r, n) && (i[n] = r[n]);
  }
  return i;
}
var Ce = ["xs", "sm", "md", "lg", "xl"];
function ha(r) {
  var t = r.values, n = t === void 0 ? {
    xs: 0,
    sm: 600,
    md: 960,
    lg: 1280,
    xl: 1920
  } : t, e = r.unit, i = e === void 0 ? "px" : e, a = r.step, o = a === void 0 ? 5 : a, s = ke(r, ["values", "unit", "step"]);
  function c(b) {
    var C = typeof n[b] == "number" ? n[b] : b;
    return "@media (min-width:".concat(C).concat(i, ")");
  }
  function l(b) {
    var C = Ce.indexOf(b) + 1, I = n[Ce[C]];
    if (C === Ce.length)
      return c("xs");
    var E = typeof I == "number" && C > 0 ? I : b;
    return "@media (max-width:".concat(E - o / 100).concat(i, ")");
  }
  function f(b, C) {
    var I = Ce.indexOf(C);
    return I === Ce.length - 1 ? c(b) : "@media (min-width:".concat(typeof n[b] == "number" ? n[b] : b).concat(i, ") and ") + "(max-width:".concat((I !== -1 && typeof n[Ce[I + 1]] == "number" ? n[Ce[I + 1]] : C) - o / 100).concat(i, ")");
  }
  function d(b) {
    return f(b, b);
  }
  var m = !1;
  function R(b) {
    return process.env.NODE_ENV !== "production" && (m || (m = !0, console.warn(["Material-UI: The `theme.breakpoints.width` utility is deprecated because it's redundant.", "Use the `theme.breakpoints.values` instead."].join(`
`)))), n[b];
  }
  return B({
    keys: Ce,
    values: n,
    up: c,
    down: l,
    between: f,
    only: d,
    width: R
  }, s);
}
function va(r, t, n) {
  var e;
  return B({
    gutters: function() {
      var a = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {};
      return console.warn(["Material-UI: theme.mixins.gutters() is deprecated.", "You can use the source of the mixin directly:", `
      paddingLeft: theme.spacing(2),
      paddingRight: theme.spacing(2),
      [theme.breakpoints.up('sm')]: {
        paddingLeft: theme.spacing(3),
        paddingRight: theme.spacing(3),
      },
      `].join(`
`)), B({
        paddingLeft: t(2),
        paddingRight: t(2)
      }, a, Ke({}, r.up("sm"), B({
        paddingLeft: t(3),
        paddingRight: t(3)
      }, a[r.up("sm")])));
    },
    toolbar: (e = {
      minHeight: 56
    }, Ke(e, "".concat(r.up("xs"), " and (orientation: landscape)"), {
      minHeight: 48
    }), Ke(e, r.up("sm"), {
      minHeight: 64
    }), e)
  }, n);
}
var ga = {
  black: "#000",
  white: "#fff"
};
const ur = ga;
var ma = {
  50: "#fafafa",
  100: "#f5f5f5",
  200: "#eeeeee",
  300: "#e0e0e0",
  400: "#bdbdbd",
  500: "#9e9e9e",
  600: "#757575",
  700: "#616161",
  800: "#424242",
  900: "#212121",
  A100: "#d5d5d5",
  A200: "#aaaaaa",
  A400: "#303030",
  A700: "#616161"
};
const ft = ma;
var ya = {
  50: "#e8eaf6",
  100: "#c5cae9",
  200: "#9fa8da",
  300: "#7986cb",
  400: "#5c6bc0",
  500: "#3f51b5",
  600: "#3949ab",
  700: "#303f9f",
  800: "#283593",
  900: "#1a237e",
  A100: "#8c9eff",
  A200: "#536dfe",
  A400: "#3d5afe",
  A700: "#304ffe"
};
const Pr = ya;
var ba = {
  50: "#fce4ec",
  100: "#f8bbd0",
  200: "#f48fb1",
  300: "#f06292",
  400: "#ec407a",
  500: "#e91e63",
  600: "#d81b60",
  700: "#c2185b",
  800: "#ad1457",
  900: "#880e4f",
  A100: "#ff80ab",
  A200: "#ff4081",
  A400: "#f50057",
  A700: "#c51162"
};
const _r = ba;
var xa = {
  50: "#ffebee",
  100: "#ffcdd2",
  200: "#ef9a9a",
  300: "#e57373",
  400: "#ef5350",
  500: "#f44336",
  600: "#e53935",
  700: "#d32f2f",
  800: "#c62828",
  900: "#b71c1c",
  A100: "#ff8a80",
  A200: "#ff5252",
  A400: "#ff1744",
  A700: "#d50000"
};
const Tr = xa;
var Ea = {
  50: "#fff3e0",
  100: "#ffe0b2",
  200: "#ffcc80",
  300: "#ffb74d",
  400: "#ffa726",
  500: "#ff9800",
  600: "#fb8c00",
  700: "#f57c00",
  800: "#ef6c00",
  900: "#e65100",
  A100: "#ffd180",
  A200: "#ffab40",
  A400: "#ff9100",
  A700: "#ff6d00"
};
const Or = Ea;
var Ra = {
  50: "#e3f2fd",
  100: "#bbdefb",
  200: "#90caf9",
  300: "#64b5f6",
  400: "#42a5f5",
  500: "#2196f3",
  600: "#1e88e5",
  700: "#1976d2",
  800: "#1565c0",
  900: "#0d47a1",
  A100: "#82b1ff",
  A200: "#448aff",
  A400: "#2979ff",
  A700: "#2962ff"
};
const jr = Ra;
var Sa = {
  50: "#e8f5e9",
  100: "#c8e6c9",
  200: "#a5d6a7",
  300: "#81c784",
  400: "#66bb6a",
  500: "#4caf50",
  600: "#43a047",
  700: "#388e3c",
  800: "#2e7d32",
  900: "#1b5e20",
  A100: "#b9f6ca",
  A200: "#69f0ae",
  A400: "#00e676",
  A700: "#00c853"
};
const Ir = Sa;
var Ft = {
  // The colors used to style the text.
  text: {
    // The most important text.
    primary: "rgba(0, 0, 0, 0.87)",
    // Secondary text.
    secondary: "rgba(0, 0, 0, 0.54)",
    // Disabled text have even lower visual prominence.
    disabled: "rgba(0, 0, 0, 0.38)",
    // Text hints.
    hint: "rgba(0, 0, 0, 0.38)"
  },
  // The color used to divide different elements.
  divider: "rgba(0, 0, 0, 0.12)",
  // The background colors used to style the surfaces.
  // Consistency between these values is important.
  background: {
    paper: ur.white,
    default: ft[50]
  },
  // The colors used to style the action elements.
  action: {
    // The color of an active action like an icon button.
    active: "rgba(0, 0, 0, 0.54)",
    // The color of an hovered action.
    hover: "rgba(0, 0, 0, 0.04)",
    hoverOpacity: 0.04,
    // The color of a selected action.
    selected: "rgba(0, 0, 0, 0.08)",
    selectedOpacity: 0.08,
    // The color of a disabled action.
    disabled: "rgba(0, 0, 0, 0.26)",
    // The background color of a disabled action.
    disabledBackground: "rgba(0, 0, 0, 0.12)",
    disabledOpacity: 0.38,
    focus: "rgba(0, 0, 0, 0.12)",
    focusOpacity: 0.12,
    activatedOpacity: 0.12
  }
}, Ar = {
  text: {
    primary: ur.white,
    secondary: "rgba(255, 255, 255, 0.7)",
    disabled: "rgba(255, 255, 255, 0.5)",
    hint: "rgba(255, 255, 255, 0.5)",
    icon: "rgba(255, 255, 255, 0.5)"
  },
  divider: "rgba(255, 255, 255, 0.12)",
  background: {
    paper: ft[800],
    default: "#303030"
  },
  action: {
    active: ur.white,
    hover: "rgba(255, 255, 255, 0.08)",
    hoverOpacity: 0.08,
    selected: "rgba(255, 255, 255, 0.16)",
    selectedOpacity: 0.16,
    disabled: "rgba(255, 255, 255, 0.3)",
    disabledBackground: "rgba(255, 255, 255, 0.12)",
    disabledOpacity: 0.38,
    focus: "rgba(255, 255, 255, 0.12)",
    focusOpacity: 0.12,
    activatedOpacity: 0.24
  }
};
function qt(r, t, n, e) {
  var i = e.light || e, a = e.dark || e * 1.5;
  r[t] || (r.hasOwnProperty(n) ? r[t] = r[n] : t === "light" ? r.light = pa(r.main, i) : t === "dark" && (r.dark = da(r.main, a)));
}
function Ca(r) {
  var t = r.primary, n = t === void 0 ? {
    light: Pr[300],
    main: Pr[500],
    dark: Pr[700]
  } : t, e = r.secondary, i = e === void 0 ? {
    light: _r.A200,
    main: _r.A400,
    dark: _r.A700
  } : e, a = r.error, o = a === void 0 ? {
    light: Tr[300],
    main: Tr[500],
    dark: Tr[700]
  } : a, s = r.warning, c = s === void 0 ? {
    light: Or[300],
    main: Or[500],
    dark: Or[700]
  } : s, l = r.info, f = l === void 0 ? {
    light: jr[300],
    main: jr[500],
    dark: jr[700]
  } : l, d = r.success, m = d === void 0 ? {
    light: Ir[300],
    main: Ir[500],
    dark: Ir[700]
  } : d, R = r.type, b = R === void 0 ? "light" : R, C = r.contrastThreshold, I = C === void 0 ? 3 : C, E = r.tonalOffset, k = E === void 0 ? 0.2 : E, j = ke(r, ["primary", "secondary", "error", "warning", "info", "success", "type", "contrastThreshold", "tonalOffset"]);
  function O(N) {
    var A = zt(N, Ar.text.primary) >= I ? Ar.text.primary : Ft.text.primary;
    if (process.env.NODE_ENV !== "production") {
      var Q = zt(N, A);
      Q < 3 && console.error(["Material-UI: The contrast ratio of ".concat(Q, ":1 for ").concat(A, " on ").concat(N), "falls below the WCAG recommended absolute minimum contrast ratio of 3:1.", "https://www.w3.org/TR/2008/REC-WCAG20-20081211/#visual-audio-contrast-contrast"].join(`
`));
    }
    return A;
  }
  var h = function(A) {
    var Q = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : 500, ee = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : 300, oe = arguments.length > 3 && arguments[3] !== void 0 ? arguments[3] : 700;
    if (A = B({}, A), !A.main && A[Q] && (A.main = A[Q]), !A.main)
      throw new Error(process.env.NODE_ENV !== "production" ? "Material-UI: The color provided to augmentColor(color) is invalid.\nThe color object needs to have a `main` property or a `".concat(Q, "` property.") : qr(4, Q));
    if (typeof A.main != "string")
      throw new Error(process.env.NODE_ENV !== "production" ? "Material-UI: The color provided to augmentColor(color) is invalid.\n`color.main` should be a string, but `".concat(JSON.stringify(A.main), `\` was provided instead.

Did you intend to use one of the following approaches?

import { green } from "@material-ui/core/colors";

const theme1 = createTheme({ palette: {
  primary: green,
} });

const theme2 = createTheme({ palette: {
  primary: { main: green[500] },
} });`) : qr(5, JSON.stringify(A.main)));
    return qt(A, "light", ee, k), qt(A, "dark", oe, k), A.contrastText || (A.contrastText = O(A.main)), A;
  }, L = {
    dark: Ar,
    light: Ft
  };
  process.env.NODE_ENV !== "production" && (L[b] || console.error("Material-UI: The palette type `".concat(b, "` is not supported.")));
  var K = Ye(B({
    // A collection of common colors.
    common: ur,
    // The palette type, can be light or dark.
    type: b,
    // The colors used to represent primary interface elements for a user.
    primary: h(n),
    // The colors used to represent secondary interface elements for a user.
    secondary: h(i, "A400", "A200", "A700"),
    // The colors used to represent interface elements that the user should be made aware of.
    error: h(o),
    // The colors used to represent potentially dangerous actions or important messages.
    warning: h(c),
    // The colors used to present information to the user that is neutral and not necessarily important.
    info: h(f),
    // The colors used to indicate the successful completion of an action that user triggered.
    success: h(m),
    // The grey colors.
    grey: ft,
    // Used by `getContrastText()` to maximize the contrast between
    // the background and the text.
    contrastThreshold: I,
    // Takes a background color and returns the text color that maximizes the contrast.
    getContrastText: O,
    // Generate a rich color object.
    augmentColor: h,
    // Used by the functions below to shift a color's luminance by approximately
    // two indexes within its tonal palette.
    // E.g., shift from Red 500 to Red 300 or Red 700.
    tonalOffset: k
  }, L[b]), j);
  return K;
}
function Pn(r) {
  return Math.round(r * 1e5) / 1e5;
}
var Gt = !1;
function wa(r) {
  return process.env.NODE_ENV !== "production" && (Gt || (console.warn(["Material-UI: The `theme.typography.round` helper is deprecated.", "Head to https://mui.com/r/migration-v4/#theme for a migration path."].join(`
`)), Gt = !0)), Pn(r);
}
var Ht = {
  textTransform: "uppercase"
}, Jt = '"Roboto", "Helvetica", "Arial", sans-serif';
function Pa(r, t) {
  var n = typeof t == "function" ? t(r) : t, e = n.fontFamily, i = e === void 0 ? Jt : e, a = n.fontSize, o = a === void 0 ? 14 : a, s = n.fontWeightLight, c = s === void 0 ? 300 : s, l = n.fontWeightRegular, f = l === void 0 ? 400 : l, d = n.fontWeightMedium, m = d === void 0 ? 500 : d, R = n.fontWeightBold, b = R === void 0 ? 700 : R, C = n.htmlFontSize, I = C === void 0 ? 16 : C, E = n.allVariants, k = n.pxToRem, j = ke(n, ["fontFamily", "fontSize", "fontWeightLight", "fontWeightRegular", "fontWeightMedium", "fontWeightBold", "htmlFontSize", "allVariants", "pxToRem"]);
  process.env.NODE_ENV !== "production" && (typeof o != "number" && console.error("Material-UI: `fontSize` is required to be a number."), typeof I != "number" && console.error("Material-UI: `htmlFontSize` is required to be a number."));
  var O = o / 14, h = k || function(N) {
    return "".concat(N / I * O, "rem");
  }, L = function(A, Q, ee, oe, y) {
    return B({
      fontFamily: i,
      fontWeight: A,
      fontSize: h(Q),
      // Unitless following https://meyerweb.com/eric/thoughts/2006/02/08/unitless-line-heights/
      lineHeight: ee
    }, i === Jt ? {
      letterSpacing: "".concat(Pn(oe / Q), "em")
    } : {}, y, E);
  }, K = {
    h1: L(c, 96, 1.167, -1.5),
    h2: L(c, 60, 1.2, -0.5),
    h3: L(f, 48, 1.167, 0),
    h4: L(f, 34, 1.235, 0.25),
    h5: L(f, 24, 1.334, 0),
    h6: L(m, 20, 1.6, 0.15),
    subtitle1: L(f, 16, 1.75, 0.15),
    subtitle2: L(m, 14, 1.57, 0.1),
    body1: L(f, 16, 1.5, 0.15),
    body2: L(f, 14, 1.43, 0.15),
    button: L(m, 14, 1.75, 0.4, Ht),
    caption: L(f, 12, 1.66, 0.4),
    overline: L(f, 12, 2.66, 1, Ht)
  };
  return Ye(B({
    htmlFontSize: I,
    pxToRem: h,
    round: wa,
    // TODO v5: remove
    fontFamily: i,
    fontSize: o,
    fontWeightLight: c,
    fontWeightRegular: f,
    fontWeightMedium: m,
    fontWeightBold: b
  }, K), j, {
    clone: !1
    // No need to clone deep
  });
}
var _a = 0.2, Ta = 0.14, Oa = 0.12;
function ae() {
  return ["".concat(arguments.length <= 0 ? void 0 : arguments[0], "px ").concat(arguments.length <= 1 ? void 0 : arguments[1], "px ").concat(arguments.length <= 2 ? void 0 : arguments[2], "px ").concat(arguments.length <= 3 ? void 0 : arguments[3], "px rgba(0,0,0,").concat(_a, ")"), "".concat(arguments.length <= 4 ? void 0 : arguments[4], "px ").concat(arguments.length <= 5 ? void 0 : arguments[5], "px ").concat(arguments.length <= 6 ? void 0 : arguments[6], "px ").concat(arguments.length <= 7 ? void 0 : arguments[7], "px rgba(0,0,0,").concat(Ta, ")"), "".concat(arguments.length <= 8 ? void 0 : arguments[8], "px ").concat(arguments.length <= 9 ? void 0 : arguments[9], "px ").concat(arguments.length <= 10 ? void 0 : arguments[10], "px ").concat(arguments.length <= 11 ? void 0 : arguments[11], "px rgba(0,0,0,").concat(Oa, ")")].join(",");
}
var ja = ["none", ae(0, 2, 1, -1, 0, 1, 1, 0, 0, 1, 3, 0), ae(0, 3, 1, -2, 0, 2, 2, 0, 0, 1, 5, 0), ae(0, 3, 3, -2, 0, 3, 4, 0, 0, 1, 8, 0), ae(0, 2, 4, -1, 0, 4, 5, 0, 0, 1, 10, 0), ae(0, 3, 5, -1, 0, 5, 8, 0, 0, 1, 14, 0), ae(0, 3, 5, -1, 0, 6, 10, 0, 0, 1, 18, 0), ae(0, 4, 5, -2, 0, 7, 10, 1, 0, 2, 16, 1), ae(0, 5, 5, -3, 0, 8, 10, 1, 0, 3, 14, 2), ae(0, 5, 6, -3, 0, 9, 12, 1, 0, 3, 16, 2), ae(0, 6, 6, -3, 0, 10, 14, 1, 0, 4, 18, 3), ae(0, 6, 7, -4, 0, 11, 15, 1, 0, 4, 20, 3), ae(0, 7, 8, -4, 0, 12, 17, 2, 0, 5, 22, 4), ae(0, 7, 8, -4, 0, 13, 19, 2, 0, 5, 24, 4), ae(0, 7, 9, -4, 0, 14, 21, 2, 0, 5, 26, 4), ae(0, 8, 9, -5, 0, 15, 22, 2, 0, 6, 28, 5), ae(0, 8, 10, -5, 0, 16, 24, 2, 0, 6, 30, 5), ae(0, 8, 11, -5, 0, 17, 26, 2, 0, 6, 32, 5), ae(0, 9, 11, -5, 0, 18, 28, 2, 0, 7, 34, 6), ae(0, 9, 12, -6, 0, 19, 29, 2, 0, 7, 36, 6), ae(0, 10, 13, -6, 0, 20, 31, 3, 0, 8, 38, 7), ae(0, 10, 13, -6, 0, 21, 33, 3, 0, 8, 40, 7), ae(0, 10, 14, -6, 0, 22, 35, 3, 0, 8, 42, 7), ae(0, 11, 14, -7, 0, 23, 36, 3, 0, 9, 44, 8), ae(0, 11, 15, -7, 0, 24, 38, 3, 0, 9, 46, 8)];
const Ia = ja;
var Aa = {
  borderRadius: 4
};
const ka = Aa;
var Na = process.env.NODE_ENV !== "production" ? ve.oneOfType([ve.number, ve.string, ve.object, ve.array]) : {};
const Ma = Na;
function Hr(r, t) {
  (t == null || t > r.length) && (t = r.length);
  for (var n = 0, e = Array(t); n < t; n++)
    e[n] = r[n];
  return e;
}
function $a(r) {
  if (Array.isArray(r))
    return Hr(r);
}
function Da(r) {
  if (typeof Symbol < "u" && r[Symbol.iterator] != null || r["@@iterator"] != null)
    return Array.from(r);
}
function La(r, t) {
  if (r) {
    if (typeof r == "string")
      return Hr(r, t);
    var n = {}.toString.call(r).slice(8, -1);
    return n === "Object" && r.constructor && (n = r.constructor.name), n === "Map" || n === "Set" ? Array.from(r) : n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? Hr(r, t) : void 0;
  }
}
function Va() {
  throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function Wa(r) {
  return $a(r) || Da(r) || La(r) || Va();
}
var Ua = ["m", "mt", "mr", "mb", "ml", "mx", "my", "p", "pt", "pr", "pb", "pl", "px", "py", "margin", "marginTop", "marginRight", "marginBottom", "marginLeft", "marginX", "marginY", "padding", "paddingTop", "paddingRight", "paddingBottom", "paddingLeft", "paddingX", "paddingY"];
function Ya(r) {
  var t = r.spacing || 8;
  return typeof t == "number" ? function(n) {
    return process.env.NODE_ENV !== "production" && typeof n != "number" && console.error("Material-UI: Expected spacing argument to be a number, got ".concat(n, ".")), t * n;
  } : Array.isArray(t) ? function(n) {
    return process.env.NODE_ENV !== "production" && n > t.length - 1 && console.error(["Material-UI: The value provided (".concat(n, ") overflows."), "The supported values are: ".concat(JSON.stringify(t), "."), "".concat(n, " > ").concat(t.length - 1, ", you need to add the missing values.")].join(`
`)), t[n];
  } : typeof t == "function" ? t : (process.env.NODE_ENV !== "production" && console.error(["Material-UI: The `theme.spacing` value (".concat(t, ") is invalid."), "It should be a number, an array or a function."].join(`
`)), function() {
  });
}
process.env.NODE_ENV !== "production" && Ua.reduce(function(r, t) {
  return r[t] = Ma, r;
}, {});
var Kt;
function za() {
  var r = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : 8;
  if (r.mui)
    return r;
  var t = Ya({
    spacing: r
  }), n = function() {
    for (var i = arguments.length, a = new Array(i), o = 0; o < i; o++)
      a[o] = arguments[o];
    return process.env.NODE_ENV !== "production" && (a.length <= 4 || console.error("Material-UI: Too many arguments provided, expected between 0 and 4, got ".concat(a.length))), a.length === 0 ? t(1) : a.length === 1 ? t(a[0]) : a.map(function(s) {
      if (typeof s == "string")
        return s;
      var c = t(s);
      return typeof c == "number" ? "".concat(c, "px") : c;
    }).join(" ");
  };
  return Object.defineProperty(n, "unit", {
    get: function() {
      return process.env.NODE_ENV !== "production" && ((!Kt || process.env.NODE_ENV === "test") && console.error(["Material-UI: theme.spacing.unit usage has been deprecated.", "It will be removed in v5.", "You can replace `theme.spacing.unit * y` with `theme.spacing(y)`.", "", "You can use the `https://github.com/mui-org/material-ui/tree/master/packages/material-ui-codemod/README.md#theme-spacing-api` migration helper to make the process smoother."].join(`
`)), Kt = !0), r;
    }
  }), n.mui = !0, n;
}
var Xt = {
  // This is the most common easing curve.
  easeInOut: "cubic-bezier(0.4, 0, 0.2, 1)",
  // Objects enter the screen at full velocity from off-screen and
  // slowly decelerate to a resting point.
  easeOut: "cubic-bezier(0.0, 0, 0.2, 1)",
  // Objects leave the screen at full velocity. They do not decelerate when off-screen.
  easeIn: "cubic-bezier(0.4, 0, 1, 1)",
  // The sharp curve is used by objects that may return to the screen at any time.
  sharp: "cubic-bezier(0.4, 0, 0.6, 1)"
}, Zt = {
  shortest: 150,
  shorter: 200,
  short: 250,
  // most basic recommended timing
  standard: 300,
  // this is to be used in complex animations
  complex: 375,
  // recommended when something is entering screen
  enteringScreen: 225,
  // recommended when something is leaving screen
  leavingScreen: 195
};
function Qt(r) {
  return "".concat(Math.round(r), "ms");
}
const Ba = {
  easing: Xt,
  duration: Zt,
  create: function() {
    var t = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : ["all"], n = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {}, e = n.duration, i = e === void 0 ? Zt.standard : e, a = n.easing, o = a === void 0 ? Xt.easeInOut : a, s = n.delay, c = s === void 0 ? 0 : s, l = ke(n, ["duration", "easing", "delay"]);
    if (process.env.NODE_ENV !== "production") {
      var f = function(R) {
        return typeof R == "string";
      }, d = function(R) {
        return !isNaN(parseFloat(R));
      };
      !f(t) && !Array.isArray(t) && console.error('Material-UI: Argument "props" must be a string or Array.'), !d(i) && !f(i) && console.error('Material-UI: Argument "duration" must be a number or a string but found '.concat(i, ".")), f(o) || console.error('Material-UI: Argument "easing" must be a string.'), !d(c) && !f(c) && console.error('Material-UI: Argument "delay" must be a number or a string.'), Object.keys(l).length !== 0 && console.error("Material-UI: Unrecognized argument(s) [".concat(Object.keys(l).join(","), "]."));
    }
    return (Array.isArray(t) ? t : [t]).map(function(m) {
      return "".concat(m, " ").concat(typeof i == "string" ? i : Qt(i), " ").concat(o, " ").concat(typeof c == "string" ? c : Qt(c));
    }).join(",");
  },
  getAutoHeightDuration: function(t) {
    if (!t)
      return 0;
    var n = t / 36;
    return Math.round((4 + 15 * Math.pow(n, 0.25) + n / 5) * 10);
  }
};
var Fa = {
  mobileStepper: 1e3,
  speedDial: 1050,
  appBar: 1100,
  drawer: 1200,
  modal: 1300,
  snackbar: 1400,
  tooltip: 1500
};
const qa = Fa;
function Ga() {
  for (var r = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {}, t = r.breakpoints, n = t === void 0 ? {} : t, e = r.mixins, i = e === void 0 ? {} : e, a = r.palette, o = a === void 0 ? {} : a, s = r.spacing, c = r.typography, l = c === void 0 ? {} : c, f = ke(r, ["breakpoints", "mixins", "palette", "spacing", "typography"]), d = Ca(o), m = ha(n), R = za(s), b = Ye({
    breakpoints: m,
    direction: "ltr",
    mixins: va(m, R, i),
    overrides: {},
    // Inject custom styles
    palette: d,
    props: {},
    // Provide default props
    shadows: Ia,
    typography: Pa(d, l),
    spacing: R,
    shape: ka,
    transitions: Ba,
    zIndex: qa
  }, f), C = arguments.length, I = new Array(C > 1 ? C - 1 : 0), E = 1; E < C; E++)
    I[E - 1] = arguments[E];
  if (b = I.reduce(function(O, h) {
    return Ye(O, h);
  }, b), process.env.NODE_ENV !== "production") {
    var k = ["checked", "disabled", "error", "focused", "focusVisible", "required", "expanded", "selected"], j = function O(h, L) {
      var K = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : 1, N;
      for (N in h) {
        var A = h[N];
        K === 1 ? N.indexOf("Mui") === 0 && A && O(A, N, K + 1) : k.indexOf(N) !== -1 && Object.keys(A).length > 0 && (process.env.NODE_ENV !== "production" && console.error(["Material-UI: The `".concat(L, "` component increases ") + "the CSS specificity of the `".concat(N, "` internal state."), "You can not override it like this: ", JSON.stringify(h, null, 2), "", "Instead, you need to use the $ruleName syntax:", JSON.stringify({
          root: Ke({}, "&$".concat(N), A)
        }, null, 2), "", "https://mui.com/r/pseudo-classes-guide"].join(`
`)), h[N] = {});
      }
    };
    j(b.overrides);
  }
  return b;
}
var Ha = typeof Symbol == "function" && Symbol.for;
const Ja = Ha ? Symbol.for("mui.nested") : "__THEME_NESTED__";
var Ka = ["checked", "disabled", "error", "focused", "focusVisible", "required", "expanded", "selected"];
function Xa() {
  var r = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {}, t = r.disableGlobal, n = t === void 0 ? !1 : t, e = r.productionPrefix, i = e === void 0 ? "jss" : e, a = r.seed, o = a === void 0 ? "" : a, s = o === "" ? "" : "".concat(o, "-"), c = 0, l = function() {
    return c += 1, process.env.NODE_ENV !== "production" && c >= 1e10 && console.warn(["Material-UI: You might have a memory leak.", "The ruleCounter is not supposed to grow that much."].join("")), c;
  };
  return function(f, d) {
    var m = d.options.name;
    if (m && m.indexOf("Mui") === 0 && !d.options.link && !n) {
      if (Ka.indexOf(f.key) !== -1)
        return "Mui-".concat(f.key);
      var R = "".concat(s).concat(m, "-").concat(f.key);
      return !d.options.theme[Ja] || o !== "" ? R : "".concat(R, "-").concat(l());
    }
    if (process.env.NODE_ENV === "production")
      return "".concat(s).concat(i).concat(l());
    var b = "".concat(f.key, "-").concat(l());
    return d.options.classNamePrefix ? "".concat(s).concat(d.options.classNamePrefix, "-").concat(b) : "".concat(s).concat(b);
  };
}
var Za = process.env.NODE_ENV === "production";
function ye(r, t) {
  if (!Za) {
    if (r)
      return;
    var n = "Warning: " + t;
    typeof console < "u" && console.warn(n);
    try {
      throw Error(n);
    } catch {
    }
  }
}
var en = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(r) {
  return typeof r;
} : function(r) {
  return r && typeof Symbol == "function" && r.constructor === Symbol && r !== Symbol.prototype ? "symbol" : typeof r;
}, er = (typeof window > "u" ? "undefined" : en(window)) === "object" && (typeof document > "u" ? "undefined" : en(document)) === "object" && document.nodeType === 9;
function rn(r, t) {
  for (var n = 0; n < t.length; n++) {
    var e = t[n];
    e.enumerable = e.enumerable || !1, e.configurable = !0, "value" in e && (e.writable = !0), Object.defineProperty(r, Rn(e.key), e);
  }
}
function _n(r, t, n) {
  return t && rn(r.prototype, t), n && rn(r, n), Object.defineProperty(r, "prototype", {
    writable: !1
  }), r;
}
function Jr(r, t) {
  return Jr = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(n, e) {
    return n.__proto__ = e, n;
  }, Jr(r, t);
}
function Tn(r, t) {
  r.prototype = Object.create(t.prototype), r.prototype.constructor = r, Jr(r, t);
}
function tn(r) {
  if (r === void 0)
    throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
  return r;
}
var Qa = {}.constructor;
function Kr(r) {
  if (r == null || typeof r != "object")
    return r;
  if (Array.isArray(r))
    return r.map(Kr);
  if (r.constructor !== Qa)
    return r;
  var t = {};
  for (var n in r)
    t[n] = Kr(r[n]);
  return t;
}
function lt(r, t, n) {
  r === void 0 && (r = "unnamed");
  var e = n.jss, i = Kr(t), a = e.plugins.onCreateRule(r, i, n);
  return a || (r[0] === "@" && process.env.NODE_ENV !== "production" && ye(!1, "[JSS] Unknown rule " + r), null);
}
var nn = function(t, n) {
  for (var e = "", i = 0; i < t.length && t[i] !== "!important"; i++)
    e && (e += n), e += t[i];
  return e;
}, Ae = function(t) {
  if (!Array.isArray(t))
    return t;
  var n = "";
  if (Array.isArray(t[0]))
    for (var e = 0; e < t.length && t[e] !== "!important"; e++)
      n && (n += ", "), n += nn(t[e], " ");
  else
    n = nn(t, ", ");
  return t[t.length - 1] === "!important" && (n += " !important"), n;
};
function Be(r) {
  return r && r.format === !1 ? {
    linebreak: "",
    space: ""
  } : {
    linebreak: `
`,
    space: " "
  };
}
function qe(r, t) {
  for (var n = "", e = 0; e < t; e++)
    n += "  ";
  return n + r;
}
function Qe(r, t, n) {
  n === void 0 && (n = {});
  var e = "";
  if (!t)
    return e;
  var i = n, a = i.indent, o = a === void 0 ? 0 : a, s = t.fallbacks;
  n.format === !1 && (o = -1 / 0);
  var c = Be(n), l = c.linebreak, f = c.space;
  if (r && o++, s)
    if (Array.isArray(s))
      for (var d = 0; d < s.length; d++) {
        var m = s[d];
        for (var R in m) {
          var b = m[R];
          b != null && (e && (e += l), e += qe(R + ":" + f + Ae(b) + ";", o));
        }
      }
    else
      for (var C in s) {
        var I = s[C];
        I != null && (e && (e += l), e += qe(C + ":" + f + Ae(I) + ";", o));
      }
  for (var E in t) {
    var k = t[E];
    k != null && E !== "fallbacks" && (e && (e += l), e += qe(E + ":" + f + Ae(k) + ";", o));
  }
  return !e && !n.allowEmpty || !r ? e : (o--, e && (e = "" + l + e + l), qe("" + r + f + "{" + e, o) + qe("}", o));
}
var eo = /([[\].#*$><+~=|^:(),"'`\s])/g, an = typeof CSS < "u" && CSS.escape, dt = function(r) {
  return an ? an(r) : r.replace(eo, "\\$1");
}, On = /* @__PURE__ */ function() {
  function r(n, e, i) {
    this.type = "style", this.isProcessed = !1;
    var a = i.sheet, o = i.Renderer;
    this.key = n, this.options = i, this.style = e, a ? this.renderer = a.renderer : o && (this.renderer = new o());
  }
  var t = r.prototype;
  return t.prop = function(e, i, a) {
    if (i === void 0)
      return this.style[e];
    var o = a ? a.force : !1;
    if (!o && this.style[e] === i)
      return this;
    var s = i;
    (!a || a.process !== !1) && (s = this.options.jss.plugins.onChangeValue(i, e, this));
    var c = s == null || s === !1, l = e in this.style;
    if (c && !l && !o)
      return this;
    var f = c && l;
    if (f ? delete this.style[e] : this.style[e] = s, this.renderable && this.renderer)
      return f ? this.renderer.removeProperty(this.renderable, e) : this.renderer.setProperty(this.renderable, e, s), this;
    var d = this.options.sheet;
    return d && d.attached && process.env.NODE_ENV !== "production" && ye(!1, '[JSS] Rule is not linked. Missing sheet option "link: true".'), this;
  }, r;
}(), Xr = /* @__PURE__ */ function(r) {
  Tn(t, r);
  function t(e, i, a) {
    var o;
    o = r.call(this, e, i, a) || this;
    var s = a.selector, c = a.scoped, l = a.sheet, f = a.generateId;
    return s ? o.selectorText = s : c !== !1 && (o.id = f(tn(tn(o)), l), o.selectorText = "." + dt(o.id)), o;
  }
  var n = t.prototype;
  return n.applyTo = function(i) {
    var a = this.renderer;
    if (a) {
      var o = this.toJSON();
      for (var s in o)
        a.setProperty(i, s, o[s]);
    }
    return this;
  }, n.toJSON = function() {
    var i = {};
    for (var a in this.style) {
      var o = this.style[a];
      typeof o != "object" ? i[a] = o : Array.isArray(o) && (i[a] = Ae(o));
    }
    return i;
  }, n.toString = function(i) {
    var a = this.options.sheet, o = a ? a.options.link : !1, s = o ? B({}, i, {
      allowEmpty: !0
    }) : i;
    return Qe(this.selectorText, this.style, s);
  }, _n(t, [{
    key: "selector",
    set: function(i) {
      if (i !== this.selectorText) {
        this.selectorText = i;
        var a = this.renderer, o = this.renderable;
        if (!(!o || !a)) {
          var s = a.setSelector(o, i);
          s || a.replaceRule(o, this);
        }
      }
    },
    get: function() {
      return this.selectorText;
    }
  }]), t;
}(On), ro = {
  onCreateRule: function(t, n, e) {
    return t[0] === "@" || e.parent && e.parent.type === "keyframes" ? null : new Xr(t, n, e);
  }
}, kr = {
  indent: 1,
  children: !0
}, to = /@([\w-]+)/, no = /* @__PURE__ */ function() {
  function r(n, e, i) {
    this.type = "conditional", this.isProcessed = !1, this.key = n;
    var a = n.match(to);
    this.at = a ? a[1] : "unknown", this.query = i.name || "@" + this.at, this.options = i, this.rules = new lr(B({}, i, {
      parent: this
    }));
    for (var o in e)
      this.rules.add(o, e[o]);
    this.rules.process();
  }
  var t = r.prototype;
  return t.getRule = function(e) {
    return this.rules.get(e);
  }, t.indexOf = function(e) {
    return this.rules.indexOf(e);
  }, t.addRule = function(e, i, a) {
    var o = this.rules.add(e, i, a);
    return o ? (this.options.jss.plugins.onProcessRule(o), o) : null;
  }, t.replaceRule = function(e, i, a) {
    var o = this.rules.replace(e, i, a);
    return o && this.options.jss.plugins.onProcessRule(o), o;
  }, t.toString = function(e) {
    e === void 0 && (e = kr);
    var i = Be(e), a = i.linebreak;
    if (e.indent == null && (e.indent = kr.indent), e.children == null && (e.children = kr.children), e.children === !1)
      return this.query + " {}";
    var o = this.rules.toString(e);
    return o ? this.query + " {" + a + o + a + "}" : "";
  }, r;
}(), io = /@container|@media|@supports\s+/, ao = {
  onCreateRule: function(t, n, e) {
    return io.test(t) ? new no(t, n, e) : null;
  }
}, Nr = {
  indent: 1,
  children: !0
}, oo = /@keyframes\s+([\w-]+)/, Zr = /* @__PURE__ */ function() {
  function r(n, e, i) {
    this.type = "keyframes", this.at = "@keyframes", this.isProcessed = !1;
    var a = n.match(oo);
    a && a[1] ? this.name = a[1] : (this.name = "noname", process.env.NODE_ENV !== "production" && ye(!1, "[JSS] Bad keyframes name " + n)), this.key = this.type + "-" + this.name, this.options = i;
    var o = i.scoped, s = i.sheet, c = i.generateId;
    this.id = o === !1 ? this.name : dt(c(this, s)), this.rules = new lr(B({}, i, {
      parent: this
    }));
    for (var l in e)
      this.rules.add(l, e[l], B({}, i, {
        parent: this
      }));
    this.rules.process();
  }
  var t = r.prototype;
  return t.toString = function(e) {
    e === void 0 && (e = Nr);
    var i = Be(e), a = i.linebreak;
    if (e.indent == null && (e.indent = Nr.indent), e.children == null && (e.children = Nr.children), e.children === !1)
      return this.at + " " + this.id + " {}";
    var o = this.rules.toString(e);
    return o && (o = "" + a + o + a), this.at + " " + this.id + " {" + o + "}";
  }, r;
}(), so = /@keyframes\s+/, uo = /\$([\w-]+)/g, Qr = function(t, n) {
  return typeof t == "string" ? t.replace(uo, function(e, i) {
    return i in n ? n[i] : (process.env.NODE_ENV !== "production" && ye(!1, '[JSS] Referenced keyframes rule "' + i + '" is not defined.'), e);
  }) : t;
}, on = function(t, n, e) {
  var i = t[n], a = Qr(i, e);
  a !== i && (t[n] = a);
}, co = {
  onCreateRule: function(t, n, e) {
    return typeof t == "string" && so.test(t) ? new Zr(t, n, e) : null;
  },
  // Animation name ref replacer.
  onProcessStyle: function(t, n, e) {
    return n.type !== "style" || !e || ("animation-name" in t && on(t, "animation-name", e.keyframes), "animation" in t && on(t, "animation", e.keyframes)), t;
  },
  onChangeValue: function(t, n, e) {
    var i = e.options.sheet;
    if (!i)
      return t;
    switch (n) {
      case "animation":
        return Qr(t, i.keyframes);
      case "animation-name":
        return Qr(t, i.keyframes);
      default:
        return t;
    }
  }
}, fo = /* @__PURE__ */ function(r) {
  Tn(t, r);
  function t() {
    return r.apply(this, arguments) || this;
  }
  var n = t.prototype;
  return n.toString = function(i) {
    var a = this.options.sheet, o = a ? a.options.link : !1, s = o ? B({}, i, {
      allowEmpty: !0
    }) : i;
    return Qe(this.key, this.style, s);
  }, t;
}(On), lo = {
  onCreateRule: function(t, n, e) {
    return e.parent && e.parent.type === "keyframes" ? new fo(t, n, e) : null;
  }
}, po = /* @__PURE__ */ function() {
  function r(n, e, i) {
    this.type = "font-face", this.at = "@font-face", this.isProcessed = !1, this.key = n, this.style = e, this.options = i;
  }
  var t = r.prototype;
  return t.toString = function(e) {
    var i = Be(e), a = i.linebreak;
    if (Array.isArray(this.style)) {
      for (var o = "", s = 0; s < this.style.length; s++)
        o += Qe(this.at, this.style[s]), this.style[s + 1] && (o += a);
      return o;
    }
    return Qe(this.at, this.style, e);
  }, r;
}(), ho = /@font-face/, vo = {
  onCreateRule: function(t, n, e) {
    return ho.test(t) ? new po(t, n, e) : null;
  }
}, go = /* @__PURE__ */ function() {
  function r(n, e, i) {
    this.type = "viewport", this.at = "@viewport", this.isProcessed = !1, this.key = n, this.style = e, this.options = i;
  }
  var t = r.prototype;
  return t.toString = function(e) {
    return Qe(this.key, this.style, e);
  }, r;
}(), mo = {
  onCreateRule: function(t, n, e) {
    return t === "@viewport" || t === "@-ms-viewport" ? new go(t, n, e) : null;
  }
}, yo = /* @__PURE__ */ function() {
  function r(n, e, i) {
    this.type = "simple", this.isProcessed = !1, this.key = n, this.value = e, this.options = i;
  }
  var t = r.prototype;
  return t.toString = function(e) {
    if (Array.isArray(this.value)) {
      for (var i = "", a = 0; a < this.value.length; a++)
        i += this.key + " " + this.value[a] + ";", this.value[a + 1] && (i += `
`);
      return i;
    }
    return this.key + " " + this.value + ";";
  }, r;
}(), bo = {
  "@charset": !0,
  "@import": !0,
  "@namespace": !0
}, xo = {
  onCreateRule: function(t, n, e) {
    return t in bo ? new yo(t, n, e) : null;
  }
}, sn = [ro, ao, co, lo, vo, mo, xo], Eo = {
  process: !0
}, un = {
  force: !0,
  process: !0
  /**
   * Contains rules objects and allows adding/removing etc.
   * Is used for e.g. by `StyleSheet` or `ConditionalRule`.
   */
}, lr = /* @__PURE__ */ function() {
  function r(n) {
    this.map = {}, this.raw = {}, this.index = [], this.counter = 0, this.options = n, this.classes = n.classes, this.keyframes = n.keyframes;
  }
  var t = r.prototype;
  return t.add = function(e, i, a) {
    var o = this.options, s = o.parent, c = o.sheet, l = o.jss, f = o.Renderer, d = o.generateId, m = o.scoped, R = B({
      classes: this.classes,
      parent: s,
      sheet: c,
      jss: l,
      Renderer: f,
      generateId: d,
      scoped: m,
      name: e,
      keyframes: this.keyframes,
      selector: void 0
    }, a), b = e;
    e in this.raw && (b = e + "-d" + this.counter++), this.raw[b] = i, b in this.classes && (R.selector = "." + dt(this.classes[b]));
    var C = lt(b, i, R);
    if (!C)
      return null;
    this.register(C);
    var I = R.index === void 0 ? this.index.length : R.index;
    return this.index.splice(I, 0, C), C;
  }, t.replace = function(e, i, a) {
    var o = this.get(e), s = this.index.indexOf(o);
    o && this.remove(o);
    var c = a;
    return s !== -1 && (c = B({}, a, {
      index: s
    })), this.add(e, i, c);
  }, t.get = function(e) {
    return this.map[e];
  }, t.remove = function(e) {
    this.unregister(e), delete this.raw[e.key], this.index.splice(this.index.indexOf(e), 1);
  }, t.indexOf = function(e) {
    return this.index.indexOf(e);
  }, t.process = function() {
    var e = this.options.jss.plugins;
    this.index.slice(0).forEach(e.onProcessRule, e);
  }, t.register = function(e) {
    this.map[e.key] = e, e instanceof Xr ? (this.map[e.selector] = e, e.id && (this.classes[e.key] = e.id)) : e instanceof Zr && this.keyframes && (this.keyframes[e.name] = e.id);
  }, t.unregister = function(e) {
    delete this.map[e.key], e instanceof Xr ? (delete this.map[e.selector], delete this.classes[e.key]) : e instanceof Zr && delete this.keyframes[e.name];
  }, t.update = function() {
    var e, i, a;
    if (typeof (arguments.length <= 0 ? void 0 : arguments[0]) == "string" ? (e = arguments.length <= 0 ? void 0 : arguments[0], i = arguments.length <= 1 ? void 0 : arguments[1], a = arguments.length <= 2 ? void 0 : arguments[2]) : (i = arguments.length <= 0 ? void 0 : arguments[0], a = arguments.length <= 1 ? void 0 : arguments[1], e = null), e)
      this.updateOne(this.get(e), i, a);
    else
      for (var o = 0; o < this.index.length; o++)
        this.updateOne(this.index[o], i, a);
  }, t.updateOne = function(e, i, a) {
    a === void 0 && (a = Eo);
    var o = this.options, s = o.jss.plugins, c = o.sheet;
    if (e.rules instanceof r) {
      e.rules.update(i, a);
      return;
    }
    var l = e.style;
    if (s.onUpdate(i, e, c, a), a.process && l && l !== e.style) {
      s.onProcessStyle(e.style, e, c);
      for (var f in e.style) {
        var d = e.style[f], m = l[f];
        d !== m && e.prop(f, d, un);
      }
      for (var R in l) {
        var b = e.style[R], C = l[R];
        b == null && b !== C && e.prop(R, null, un);
      }
    }
  }, t.toString = function(e) {
    for (var i = "", a = this.options.sheet, o = a ? a.options.link : !1, s = Be(e), c = s.linebreak, l = 0; l < this.index.length; l++) {
      var f = this.index[l], d = f.toString(e);
      !d && !o || (i && (i += c), i += d);
    }
    return i;
  }, r;
}(), jn = /* @__PURE__ */ function() {
  function r(n, e) {
    this.attached = !1, this.deployed = !1, this.classes = {}, this.keyframes = {}, this.options = B({}, e, {
      sheet: this,
      parent: this,
      classes: this.classes,
      keyframes: this.keyframes
    }), e.Renderer && (this.renderer = new e.Renderer(this)), this.rules = new lr(this.options);
    for (var i in n)
      this.rules.add(i, n[i]);
    this.rules.process();
  }
  var t = r.prototype;
  return t.attach = function() {
    return this.attached ? this : (this.renderer && this.renderer.attach(), this.attached = !0, this.deployed || this.deploy(), this);
  }, t.detach = function() {
    return this.attached ? (this.renderer && this.renderer.detach(), this.attached = !1, this) : this;
  }, t.addRule = function(e, i, a) {
    var o = this.queue;
    this.attached && !o && (this.queue = []);
    var s = this.rules.add(e, i, a);
    return s ? (this.options.jss.plugins.onProcessRule(s), this.attached ? (this.deployed && (o ? o.push(s) : (this.insertRule(s), this.queue && (this.queue.forEach(this.insertRule, this), this.queue = void 0))), s) : (this.deployed = !1, s)) : null;
  }, t.replaceRule = function(e, i, a) {
    var o = this.rules.get(e);
    if (!o)
      return this.addRule(e, i, a);
    var s = this.rules.replace(e, i, a);
    return s && this.options.jss.plugins.onProcessRule(s), this.attached ? (this.deployed && this.renderer && (s ? o.renderable && this.renderer.replaceRule(o.renderable, s) : this.renderer.deleteRule(o)), s) : (this.deployed = !1, s);
  }, t.insertRule = function(e) {
    this.renderer && this.renderer.insertRule(e);
  }, t.addRules = function(e, i) {
    var a = [];
    for (var o in e) {
      var s = this.addRule(o, e[o], i);
      s && a.push(s);
    }
    return a;
  }, t.getRule = function(e) {
    return this.rules.get(e);
  }, t.deleteRule = function(e) {
    var i = typeof e == "object" ? e : this.rules.get(e);
    return !i || // Style sheet was created without link: true and attached, in this case we
    // won't be able to remove the CSS rule from the DOM.
    this.attached && !i.renderable ? !1 : (this.rules.remove(i), this.attached && i.renderable && this.renderer ? this.renderer.deleteRule(i.renderable) : !0);
  }, t.indexOf = function(e) {
    return this.rules.indexOf(e);
  }, t.deploy = function() {
    return this.renderer && this.renderer.deploy(), this.deployed = !0, this;
  }, t.update = function() {
    var e;
    return (e = this.rules).update.apply(e, arguments), this;
  }, t.updateOne = function(e, i, a) {
    return this.rules.updateOne(e, i, a), this;
  }, t.toString = function(e) {
    return this.rules.toString(e);
  }, r;
}(), Ro = /* @__PURE__ */ function() {
  function r() {
    this.plugins = {
      internal: [],
      external: []
    }, this.registry = {};
  }
  var t = r.prototype;
  return t.onCreateRule = function(e, i, a) {
    for (var o = 0; o < this.registry.onCreateRule.length; o++) {
      var s = this.registry.onCreateRule[o](e, i, a);
      if (s)
        return s;
    }
    return null;
  }, t.onProcessRule = function(e) {
    if (!e.isProcessed) {
      for (var i = e.options.sheet, a = 0; a < this.registry.onProcessRule.length; a++)
        this.registry.onProcessRule[a](e, i);
      e.style && this.onProcessStyle(e.style, e, i), e.isProcessed = !0;
    }
  }, t.onProcessStyle = function(e, i, a) {
    for (var o = 0; o < this.registry.onProcessStyle.length; o++)
      i.style = this.registry.onProcessStyle[o](i.style, i, a);
  }, t.onProcessSheet = function(e) {
    for (var i = 0; i < this.registry.onProcessSheet.length; i++)
      this.registry.onProcessSheet[i](e);
  }, t.onUpdate = function(e, i, a, o) {
    for (var s = 0; s < this.registry.onUpdate.length; s++)
      this.registry.onUpdate[s](e, i, a, o);
  }, t.onChangeValue = function(e, i, a) {
    for (var o = e, s = 0; s < this.registry.onChangeValue.length; s++)
      o = this.registry.onChangeValue[s](o, i, a);
    return o;
  }, t.use = function(e, i) {
    i === void 0 && (i = {
      queue: "external"
    });
    var a = this.plugins[i.queue];
    a.indexOf(e) === -1 && (a.push(e), this.registry = [].concat(this.plugins.external, this.plugins.internal).reduce(function(o, s) {
      for (var c in s)
        c in o ? o[c].push(s[c]) : process.env.NODE_ENV !== "production" && ye(!1, '[JSS] Unknown hook "' + c + '".');
      return o;
    }, {
      onCreateRule: [],
      onProcessRule: [],
      onProcessStyle: [],
      onProcessSheet: [],
      onChangeValue: [],
      onUpdate: []
    }));
  }, r;
}(), So = /* @__PURE__ */ function() {
  function r() {
    this.registry = [];
  }
  var t = r.prototype;
  return t.add = function(e) {
    var i = this.registry, a = e.options.index;
    if (i.indexOf(e) === -1) {
      if (i.length === 0 || a >= this.index) {
        i.push(e);
        return;
      }
      for (var o = 0; o < i.length; o++)
        if (i[o].options.index > a) {
          i.splice(o, 0, e);
          return;
        }
    }
  }, t.reset = function() {
    this.registry = [];
  }, t.remove = function(e) {
    var i = this.registry.indexOf(e);
    this.registry.splice(i, 1);
  }, t.toString = function(e) {
    for (var i = e === void 0 ? {} : e, a = i.attached, o = wn(i, ["attached"]), s = Be(o), c = s.linebreak, l = "", f = 0; f < this.registry.length; f++) {
      var d = this.registry[f];
      a != null && d.attached !== a || (l && (l += c), l += d.toString(o));
    }
    return l;
  }, _n(r, [{
    key: "index",
    /**
     * Current highest index number.
     */
    get: function() {
      return this.registry.length === 0 ? 0 : this.registry[this.registry.length - 1].options.index;
    }
  }]), r;
}(), Xe = new So(), et = typeof globalThis < "u" ? globalThis : typeof window < "u" && window.Math === Math ? window : typeof self < "u" && self.Math === Math ? self : Function("return this")(), rt = "2f1acc6c3a606b082e5eef5e54414ffb";
et[rt] == null && (et[rt] = 0);
var cn = et[rt]++, Co = 1e10, fn = function(t) {
  t === void 0 && (t = {});
  var n = 0, e = function(a, o) {
    n += 1, n > Co && process.env.NODE_ENV !== "production" && ye(!1, "[JSS] You might have a memory leak. Rule counter is at " + n + ".");
    var s = "", c = "";
    return o && (o.options.classNamePrefix && (c = o.options.classNamePrefix), o.options.jss.id != null && (s = String(o.options.jss.id))), t.minify ? "" + (c || "c") + cn + s + n : c + a.key + "-" + cn + (s ? "-" + s : "") + "-" + n;
  };
  return e;
}, In = function(t) {
  var n;
  return function() {
    return n || (n = t()), n;
  };
}, wo = function(t, n) {
  try {
    return t.attributeStyleMap ? t.attributeStyleMap.get(n) : t.style.getPropertyValue(n);
  } catch {
    return "";
  }
}, Po = function(t, n, e) {
  try {
    var i = e;
    if (Array.isArray(e) && (i = Ae(e)), t.attributeStyleMap)
      t.attributeStyleMap.set(n, i);
    else {
      var a = i ? i.indexOf("!important") : -1, o = a > -1 ? i.substr(0, a - 1) : i;
      t.style.setProperty(n, o, a > -1 ? "important" : "");
    }
  } catch {
    return !1;
  }
  return !0;
}, _o = function(t, n) {
  try {
    t.attributeStyleMap ? t.attributeStyleMap.delete(n) : t.style.removeProperty(n);
  } catch (e) {
    process.env.NODE_ENV !== "production" && ye(!1, '[JSS] DOMException "' + e.message + '" was thrown. Tried to remove property "' + n + '".');
  }
}, To = function(t, n) {
  return t.selectorText = n, t.selectorText === n;
}, An = In(function() {
  return document.querySelector("head");
});
function Oo(r, t) {
  for (var n = 0; n < r.length; n++) {
    var e = r[n];
    if (e.attached && e.options.index > t.index && e.options.insertionPoint === t.insertionPoint)
      return e;
  }
  return null;
}
function jo(r, t) {
  for (var n = r.length - 1; n >= 0; n--) {
    var e = r[n];
    if (e.attached && e.options.insertionPoint === t.insertionPoint)
      return e;
  }
  return null;
}
function Io(r) {
  for (var t = An(), n = 0; n < t.childNodes.length; n++) {
    var e = t.childNodes[n];
    if (e.nodeType === 8 && e.nodeValue.trim() === r)
      return e;
  }
  return null;
}
function Ao(r) {
  var t = Xe.registry;
  if (t.length > 0) {
    var n = Oo(t, r);
    if (n && n.renderer)
      return {
        parent: n.renderer.element.parentNode,
        node: n.renderer.element
      };
    if (n = jo(t, r), n && n.renderer)
      return {
        parent: n.renderer.element.parentNode,
        node: n.renderer.element.nextSibling
      };
  }
  var e = r.insertionPoint;
  if (e && typeof e == "string") {
    var i = Io(e);
    if (i)
      return {
        parent: i.parentNode,
        node: i.nextSibling
      };
    process.env.NODE_ENV !== "production" && ye(!1, '[JSS] Insertion point "' + e + '" not found.');
  }
  return !1;
}
function ko(r, t) {
  var n = t.insertionPoint, e = Ao(t);
  if (e !== !1 && e.parent) {
    e.parent.insertBefore(r, e.node);
    return;
  }
  if (n && typeof n.nodeType == "number") {
    var i = n, a = i.parentNode;
    a ? a.insertBefore(r, i.nextSibling) : process.env.NODE_ENV !== "production" && ye(!1, "[JSS] Insertion point is not in the DOM.");
    return;
  }
  An().appendChild(r);
}
var No = In(function() {
  var r = document.querySelector('meta[property="csp-nonce"]');
  return r ? r.getAttribute("content") : null;
}), ln = function(t, n, e) {
  try {
    "insertRule" in t ? t.insertRule(n, e) : "appendRule" in t && t.appendRule(n);
  } catch (i) {
    return process.env.NODE_ENV !== "production" && ye(!1, "[JSS] " + i.message), !1;
  }
  return t.cssRules[e];
}, dn = function(t, n) {
  var e = t.cssRules.length;
  return n === void 0 || n > e ? e : n;
}, Mo = function() {
  var t = document.createElement("style");
  return t.textContent = `
`, t;
}, $o = /* @__PURE__ */ function() {
  function r(n) {
    this.getPropertyValue = wo, this.setProperty = Po, this.removeProperty = _o, this.setSelector = To, this.hasInsertedRules = !1, this.cssRules = [], n && Xe.add(n), this.sheet = n;
    var e = this.sheet ? this.sheet.options : {}, i = e.media, a = e.meta, o = e.element;
    this.element = o || Mo(), this.element.setAttribute("data-jss", ""), i && this.element.setAttribute("media", i), a && this.element.setAttribute("data-meta", a);
    var s = No();
    s && this.element.setAttribute("nonce", s);
  }
  var t = r.prototype;
  return t.attach = function() {
    if (!(this.element.parentNode || !this.sheet)) {
      ko(this.element, this.sheet.options);
      var e = !!(this.sheet && this.sheet.deployed);
      this.hasInsertedRules && e && (this.hasInsertedRules = !1, this.deploy());
    }
  }, t.detach = function() {
    if (this.sheet) {
      var e = this.element.parentNode;
      e && e.removeChild(this.element), this.sheet.options.link && (this.cssRules = [], this.element.textContent = `
`);
    }
  }, t.deploy = function() {
    var e = this.sheet;
    if (e) {
      if (e.options.link) {
        this.insertRules(e.rules);
        return;
      }
      this.element.textContent = `
` + e.toString() + `
`;
    }
  }, t.insertRules = function(e, i) {
    for (var a = 0; a < e.index.length; a++)
      this.insertRule(e.index[a], a, i);
  }, t.insertRule = function(e, i, a) {
    if (a === void 0 && (a = this.element.sheet), e.rules) {
      var o = e, s = a;
      if (e.type === "conditional" || e.type === "keyframes") {
        var c = dn(a, i);
        if (s = ln(a, o.toString({
          children: !1
        }), c), s === !1)
          return !1;
        this.refCssRule(e, c, s);
      }
      return this.insertRules(o.rules, s), s;
    }
    var l = e.toString();
    if (!l)
      return !1;
    var f = dn(a, i), d = ln(a, l, f);
    return d === !1 ? !1 : (this.hasInsertedRules = !0, this.refCssRule(e, f, d), d);
  }, t.refCssRule = function(e, i, a) {
    e.renderable = a, e.options.parent instanceof jn && this.cssRules.splice(i, 0, a);
  }, t.deleteRule = function(e) {
    var i = this.element.sheet, a = this.indexOf(e);
    return a === -1 ? !1 : (i.deleteRule(a), this.cssRules.splice(a, 1), !0);
  }, t.indexOf = function(e) {
    return this.cssRules.indexOf(e);
  }, t.replaceRule = function(e, i) {
    var a = this.indexOf(e);
    return a === -1 ? !1 : (this.element.sheet.deleteRule(a), this.cssRules.splice(a, 1), this.insertRule(i, a));
  }, t.getRules = function() {
    return this.element.sheet.cssRules;
  }, r;
}(), Do = 0, Lo = /* @__PURE__ */ function() {
  function r(n) {
    this.id = Do++, this.version = "10.10.0", this.plugins = new Ro(), this.options = {
      id: {
        minify: !1
      },
      createGenerateId: fn,
      Renderer: er ? $o : null,
      plugins: []
    }, this.generateId = fn({
      minify: !1
    });
    for (var e = 0; e < sn.length; e++)
      this.plugins.use(sn[e], {
        queue: "internal"
      });
    this.setup(n);
  }
  var t = r.prototype;
  return t.setup = function(e) {
    return e === void 0 && (e = {}), e.createGenerateId && (this.options.createGenerateId = e.createGenerateId), e.id && (this.options.id = B({}, this.options.id, e.id)), (e.createGenerateId || e.id) && (this.generateId = this.options.createGenerateId(this.options.id)), e.insertionPoint != null && (this.options.insertionPoint = e.insertionPoint), "Renderer" in e && (this.options.Renderer = e.Renderer), e.plugins && this.use.apply(this, e.plugins), this;
  }, t.createStyleSheet = function(e, i) {
    i === void 0 && (i = {});
    var a = i, o = a.index;
    typeof o != "number" && (o = Xe.index === 0 ? 0 : Xe.index + 1);
    var s = new jn(e, B({}, i, {
      jss: this,
      generateId: i.generateId || this.generateId,
      insertionPoint: this.options.insertionPoint,
      Renderer: this.options.Renderer,
      index: o
    }));
    return this.plugins.onProcessSheet(s), s;
  }, t.removeStyleSheet = function(e) {
    return e.detach(), Xe.remove(e), this;
  }, t.createRule = function(e, i, a) {
    if (i === void 0 && (i = {}), a === void 0 && (a = {}), typeof e == "object")
      return this.createRule(void 0, e, i);
    var o = B({}, a, {
      name: e,
      jss: this,
      Renderer: this.options.Renderer
    });
    o.generateId || (o.generateId = this.generateId), o.classes || (o.classes = {}), o.keyframes || (o.keyframes = {});
    var s = lt(e, i, o);
    return s && this.plugins.onProcessRule(s), s;
  }, t.use = function() {
    for (var e = this, i = arguments.length, a = new Array(i), o = 0; o < i; o++)
      a[o] = arguments[o];
    return a.forEach(function(s) {
      e.plugins.use(s);
    }), this;
  }, r;
}(), pt = function(t) {
  return new Lo(t);
}, ht = typeof CSS == "object" && CSS != null && "number" in CSS;
function kn(r) {
  var t = null;
  for (var n in r) {
    var e = r[n], i = typeof e;
    if (i === "function")
      t || (t = {}), t[n] = e;
    else if (i === "object" && e !== null && !Array.isArray(e)) {
      var a = kn(e);
      a && (t || (t = {}), t[n] = a);
    }
  }
  return t;
}
/**
 * A better abstraction over CSS.
 *
 * @copyright Oleg Isonen (Slobodskoi) / Isonen 2014-present
 * @website https://github.com/cssinjs/jss
 * @license MIT
 */
pt();
var Nn = Date.now(), Mr = "fnValues" + Nn, $r = "fnStyle" + ++Nn, Vo = function() {
  return {
    onCreateRule: function(n, e, i) {
      if (typeof e != "function")
        return null;
      var a = lt(n, {}, i);
      return a[$r] = e, a;
    },
    onProcessStyle: function(n, e) {
      if (Mr in e || $r in e)
        return n;
      var i = {};
      for (var a in n) {
        var o = n[a];
        typeof o == "function" && (delete n[a], i[a] = o);
      }
      return e[Mr] = i, n;
    },
    onUpdate: function(n, e, i, a) {
      var o = e, s = o[$r];
      if (s && (o.style = s(n) || {}, process.env.NODE_ENV === "development")) {
        for (var c in o.style)
          if (typeof o.style[c] == "function") {
            process.env.NODE_ENV !== "production" && ye(!1, "[JSS] Function values inside function rules are not supported.");
            break;
          }
      }
      var l = o[Mr];
      if (l)
        for (var f in l)
          o.prop(f, l[f](n), a);
    }
  };
};
const Wo = Vo;
var Pe = "@global", tt = "@global ", Uo = /* @__PURE__ */ function() {
  function r(n, e, i) {
    this.type = "global", this.at = Pe, this.isProcessed = !1, this.key = n, this.options = i, this.rules = new lr(B({}, i, {
      parent: this
    }));
    for (var a in e)
      this.rules.add(a, e[a]);
    this.rules.process();
  }
  var t = r.prototype;
  return t.getRule = function(e) {
    return this.rules.get(e);
  }, t.addRule = function(e, i, a) {
    var o = this.rules.add(e, i, a);
    return o && this.options.jss.plugins.onProcessRule(o), o;
  }, t.replaceRule = function(e, i, a) {
    var o = this.rules.replace(e, i, a);
    return o && this.options.jss.plugins.onProcessRule(o), o;
  }, t.indexOf = function(e) {
    return this.rules.indexOf(e);
  }, t.toString = function(e) {
    return this.rules.toString(e);
  }, r;
}(), Yo = /* @__PURE__ */ function() {
  function r(n, e, i) {
    this.type = "global", this.at = Pe, this.isProcessed = !1, this.key = n, this.options = i;
    var a = n.substr(tt.length);
    this.rule = i.jss.createRule(a, e, B({}, i, {
      parent: this
    }));
  }
  var t = r.prototype;
  return t.toString = function(e) {
    return this.rule ? this.rule.toString(e) : "";
  }, r;
}(), zo = /\s*,\s*/g;
function Mn(r, t) {
  for (var n = r.split(zo), e = "", i = 0; i < n.length; i++)
    e += t + " " + n[i].trim(), n[i + 1] && (e += ", ");
  return e;
}
function Bo(r, t) {
  var n = r.options, e = r.style, i = e ? e[Pe] : null;
  if (i) {
    for (var a in i)
      t.addRule(a, i[a], B({}, n, {
        selector: Mn(a, r.selector)
      }));
    delete e[Pe];
  }
}
function Fo(r, t) {
  var n = r.options, e = r.style;
  for (var i in e)
    if (!(i[0] !== "@" || i.substr(0, Pe.length) !== Pe)) {
      var a = Mn(i.substr(Pe.length), r.selector);
      t.addRule(a, e[i], B({}, n, {
        selector: a
      })), delete e[i];
    }
}
function qo() {
  function r(n, e, i) {
    if (!n)
      return null;
    if (n === Pe)
      return new Uo(n, e, i);
    if (n[0] === "@" && n.substr(0, tt.length) === tt)
      return new Yo(n, e, i);
    var a = i.parent;
    return a && (a.type === "global" || a.options.parent && a.options.parent.type === "global") && (i.scoped = !1), !i.selector && i.scoped === !1 && (i.selector = n), null;
  }
  function t(n, e) {
    n.type !== "style" || !e || (Bo(n, e), Fo(n, e));
  }
  return {
    onCreateRule: r,
    onProcessRule: t
  };
}
var pn = /\s*,\s*/g, Go = /&/g, Ho = /\$([\w-]+)/g;
function Jo() {
  function r(i, a) {
    return function(o, s) {
      var c = i.getRule(s) || a && a.getRule(s);
      return c ? c.selector : (process.env.NODE_ENV !== "production" && ye(!1, '[JSS] Could not find the referenced rule "' + s + '" in "' + (i.options.meta || i.toString()) + '".'), s);
    };
  }
  function t(i, a) {
    for (var o = a.split(pn), s = i.split(pn), c = "", l = 0; l < o.length; l++)
      for (var f = o[l], d = 0; d < s.length; d++) {
        var m = s[d];
        c && (c += ", "), c += m.indexOf("&") !== -1 ? m.replace(Go, f) : f + " " + m;
      }
    return c;
  }
  function n(i, a, o) {
    if (o)
      return B({}, o, {
        index: o.index + 1
      });
    var s = i.options.nestingLevel;
    s = s === void 0 ? 1 : s + 1;
    var c = B({}, i.options, {
      nestingLevel: s,
      index: a.indexOf(i) + 1
      // We don't need the parent name to be set options for chlid.
    });
    return delete c.name, c;
  }
  function e(i, a, o) {
    if (a.type !== "style")
      return i;
    var s = a, c = s.options.parent, l, f;
    for (var d in i) {
      var m = d.indexOf("&") !== -1, R = d[0] === "@";
      if (!(!m && !R)) {
        if (l = n(s, c, l), m) {
          var b = t(d, s.selector);
          f || (f = r(c, o)), b = b.replace(Ho, f);
          var C = s.key + "-" + d;
          "replaceRule" in c ? c.replaceRule(C, i[d], B({}, l, {
            selector: b
          })) : c.addRule(C, i[d], B({}, l, {
            selector: b
          }));
        } else
          R && c.addRule(d, {}, l).addRule(s.key, i[d], {
            selector: s.selector
          });
        delete i[d];
      }
    }
    return i;
  }
  return {
    onProcessStyle: e
  };
}
var Ko = /[A-Z]/g, Xo = /^ms-/, Dr = {};
function Zo(r) {
  return "-" + r.toLowerCase();
}
function $n(r) {
  if (Dr.hasOwnProperty(r))
    return Dr[r];
  var t = r.replace(Ko, Zo);
  return Dr[r] = Xo.test(t) ? "-" + t : t;
}
function cr(r) {
  var t = {};
  for (var n in r) {
    var e = n.indexOf("--") === 0 ? n : $n(n);
    t[e] = r[n];
  }
  return r.fallbacks && (Array.isArray(r.fallbacks) ? t.fallbacks = r.fallbacks.map(cr) : t.fallbacks = cr(r.fallbacks)), t;
}
function Qo() {
  function r(n) {
    if (Array.isArray(n)) {
      for (var e = 0; e < n.length; e++)
        n[e] = cr(n[e]);
      return n;
    }
    return cr(n);
  }
  function t(n, e, i) {
    if (e.indexOf("--") === 0)
      return n;
    var a = $n(e);
    return e === a ? n : (i.prop(a, n), null);
  }
  return {
    onProcessStyle: r,
    onChangeValue: t
  };
}
var p = ht && CSS ? CSS.px : "px", ir = ht && CSS ? CSS.ms : "ms", De = ht && CSS ? CSS.percent : "%", es = {
  // Animation properties
  "animation-delay": ir,
  "animation-duration": ir,
  // Background properties
  "background-position": p,
  "background-position-x": p,
  "background-position-y": p,
  "background-size": p,
  // Border Properties
  border: p,
  "border-bottom": p,
  "border-bottom-left-radius": p,
  "border-bottom-right-radius": p,
  "border-bottom-width": p,
  "border-left": p,
  "border-left-width": p,
  "border-radius": p,
  "border-right": p,
  "border-right-width": p,
  "border-top": p,
  "border-top-left-radius": p,
  "border-top-right-radius": p,
  "border-top-width": p,
  "border-width": p,
  "border-block": p,
  "border-block-end": p,
  "border-block-end-width": p,
  "border-block-start": p,
  "border-block-start-width": p,
  "border-block-width": p,
  "border-inline": p,
  "border-inline-end": p,
  "border-inline-end-width": p,
  "border-inline-start": p,
  "border-inline-start-width": p,
  "border-inline-width": p,
  "border-start-start-radius": p,
  "border-start-end-radius": p,
  "border-end-start-radius": p,
  "border-end-end-radius": p,
  // Margin properties
  margin: p,
  "margin-bottom": p,
  "margin-left": p,
  "margin-right": p,
  "margin-top": p,
  "margin-block": p,
  "margin-block-end": p,
  "margin-block-start": p,
  "margin-inline": p,
  "margin-inline-end": p,
  "margin-inline-start": p,
  // Padding properties
  padding: p,
  "padding-bottom": p,
  "padding-left": p,
  "padding-right": p,
  "padding-top": p,
  "padding-block": p,
  "padding-block-end": p,
  "padding-block-start": p,
  "padding-inline": p,
  "padding-inline-end": p,
  "padding-inline-start": p,
  // Mask properties
  "mask-position-x": p,
  "mask-position-y": p,
  "mask-size": p,
  // Width and height properties
  height: p,
  width: p,
  "min-height": p,
  "max-height": p,
  "min-width": p,
  "max-width": p,
  // Position properties
  bottom: p,
  left: p,
  top: p,
  right: p,
  inset: p,
  "inset-block": p,
  "inset-block-end": p,
  "inset-block-start": p,
  "inset-inline": p,
  "inset-inline-end": p,
  "inset-inline-start": p,
  // Shadow properties
  "box-shadow": p,
  "text-shadow": p,
  // Column properties
  "column-gap": p,
  "column-rule": p,
  "column-rule-width": p,
  "column-width": p,
  // Font and text properties
  "font-size": p,
  "font-size-delta": p,
  "letter-spacing": p,
  "text-decoration-thickness": p,
  "text-indent": p,
  "text-stroke": p,
  "text-stroke-width": p,
  "word-spacing": p,
  // Motion properties
  motion: p,
  "motion-offset": p,
  // Outline properties
  outline: p,
  "outline-offset": p,
  "outline-width": p,
  // Perspective properties
  perspective: p,
  "perspective-origin-x": De,
  "perspective-origin-y": De,
  // Transform properties
  "transform-origin": De,
  "transform-origin-x": De,
  "transform-origin-y": De,
  "transform-origin-z": De,
  // Transition properties
  "transition-delay": ir,
  "transition-duration": ir,
  // Alignment properties
  "vertical-align": p,
  "flex-basis": p,
  // Some random properties
  "shape-margin": p,
  size: p,
  gap: p,
  // Grid properties
  grid: p,
  "grid-gap": p,
  "row-gap": p,
  "grid-row-gap": p,
  "grid-column-gap": p,
  "grid-template-rows": p,
  "grid-template-columns": p,
  "grid-auto-rows": p,
  "grid-auto-columns": p,
  // Not existing properties.
  // Used to avoid issues with jss-plugin-expand integration.
  "box-shadow-x": p,
  "box-shadow-y": p,
  "box-shadow-blur": p,
  "box-shadow-spread": p,
  "font-line-height": p,
  "text-shadow-x": p,
  "text-shadow-y": p,
  "text-shadow-blur": p
};
function Dn(r) {
  var t = /(-[a-z])/g, n = function(o) {
    return o[1].toUpperCase();
  }, e = {};
  for (var i in r)
    e[i] = r[i], e[i.replace(t, n)] = r[i];
  return e;
}
var rs = Dn(es);
function Ze(r, t, n) {
  if (t == null)
    return t;
  if (Array.isArray(t))
    for (var e = 0; e < t.length; e++)
      t[e] = Ze(r, t[e], n);
  else if (typeof t == "object")
    if (r === "fallbacks")
      for (var i in t)
        t[i] = Ze(i, t[i], n);
    else
      for (var a in t)
        t[a] = Ze(r + "-" + a, t[a], n);
  else if (typeof t == "number" && isNaN(t) === !1) {
    var o = n[r] || rs[r];
    return o && !(t === 0 && o === p) ? typeof o == "function" ? o(t).toString() : "" + t + o : t.toString();
  }
  return t;
}
function ts(r) {
  r === void 0 && (r = {});
  var t = Dn(r);
  function n(i, a) {
    if (a.type !== "style")
      return i;
    for (var o in i)
      i[o] = Ze(o, i[o], t);
    return i;
  }
  function e(i, a) {
    return Ze(a, i, t);
  }
  return {
    onProcessStyle: n,
    onChangeValue: e
  };
}
var Ge = "", nt = "", Ln = "", Vn = "", ns = er && "ontouchstart" in document.documentElement;
if (er) {
  var Lr = {
    Moz: "-moz-",
    ms: "-ms-",
    O: "-o-",
    Webkit: "-webkit-"
  }, is = document.createElement("p"), Vr = is.style, as = "Transform";
  for (var Wr in Lr)
    if (Wr + as in Vr) {
      Ge = Wr, nt = Lr[Wr];
      break;
    }
  Ge === "Webkit" && "msHyphens" in Vr && (Ge = "ms", nt = Lr.ms, Vn = "edge"), Ge === "Webkit" && "-apple-trailing-word" in Vr && (Ln = "apple");
}
var U = {
  js: Ge,
  css: nt,
  vendor: Ln,
  browser: Vn,
  isTouch: ns
};
function os(r) {
  return r[1] === "-" || U.js === "ms" ? r : "@" + U.css + "keyframes" + r.substr(10);
}
var ss = {
  noPrefill: ["appearance"],
  supportedProperty: function(t) {
    return t !== "appearance" ? !1 : U.js === "ms" ? "-webkit-" + t : U.css + t;
  }
}, us = {
  noPrefill: ["color-adjust"],
  supportedProperty: function(t) {
    return t !== "color-adjust" ? !1 : U.js === "Webkit" ? U.css + "print-" + t : t;
  }
}, cs = /[-\s]+(.)?/g;
function fs(r, t) {
  return t ? t.toUpperCase() : "";
}
function vt(r) {
  return r.replace(cs, fs);
}
function Oe(r) {
  return vt("-" + r);
}
var ls = {
  noPrefill: ["mask"],
  supportedProperty: function(t, n) {
    if (!/^mask/.test(t))
      return !1;
    if (U.js === "Webkit") {
      var e = "mask-image";
      if (vt(e) in n)
        return t;
      if (U.js + Oe(e) in n)
        return U.css + t;
    }
    return t;
  }
}, ds = {
  noPrefill: ["text-orientation"],
  supportedProperty: function(t) {
    return t !== "text-orientation" ? !1 : U.vendor === "apple" && !U.isTouch ? U.css + t : t;
  }
}, ps = {
  noPrefill: ["transform"],
  supportedProperty: function(t, n, e) {
    return t !== "transform" ? !1 : e.transform ? t : U.css + t;
  }
}, hs = {
  noPrefill: ["transition"],
  supportedProperty: function(t, n, e) {
    return t !== "transition" ? !1 : e.transition ? t : U.css + t;
  }
}, vs = {
  noPrefill: ["writing-mode"],
  supportedProperty: function(t) {
    return t !== "writing-mode" ? !1 : U.js === "Webkit" || U.js === "ms" && U.browser !== "edge" ? U.css + t : t;
  }
}, gs = {
  noPrefill: ["user-select"],
  supportedProperty: function(t) {
    return t !== "user-select" ? !1 : U.js === "Moz" || U.js === "ms" || U.vendor === "apple" ? U.css + t : t;
  }
}, ms = {
  supportedProperty: function(t, n) {
    if (!/^break-/.test(t))
      return !1;
    if (U.js === "Webkit") {
      var e = "WebkitColumn" + Oe(t);
      return e in n ? U.css + "column-" + t : !1;
    }
    if (U.js === "Moz") {
      var i = "page" + Oe(t);
      return i in n ? "page-" + t : !1;
    }
    return !1;
  }
}, ys = {
  supportedProperty: function(t, n) {
    if (!/^(border|margin|padding)-inline/.test(t))
      return !1;
    if (U.js === "Moz")
      return t;
    var e = t.replace("-inline", "");
    return U.js + Oe(e) in n ? U.css + e : !1;
  }
}, bs = {
  supportedProperty: function(t, n) {
    return vt(t) in n ? t : !1;
  }
}, xs = {
  supportedProperty: function(t, n) {
    var e = Oe(t);
    return t[0] === "-" || t[0] === "-" && t[1] === "-" ? t : U.js + e in n ? U.css + t : U.js !== "Webkit" && "Webkit" + e in n ? "-webkit-" + t : !1;
  }
}, Es = {
  supportedProperty: function(t) {
    return t.substring(0, 11) !== "scroll-snap" ? !1 : U.js === "ms" ? "" + U.css + t : t;
  }
}, Rs = {
  supportedProperty: function(t) {
    return t !== "overscroll-behavior" ? !1 : U.js === "ms" ? U.css + "scroll-chaining" : t;
  }
}, Ss = {
  "flex-grow": "flex-positive",
  "flex-shrink": "flex-negative",
  "flex-basis": "flex-preferred-size",
  "justify-content": "flex-pack",
  order: "flex-order",
  "align-items": "flex-align",
  "align-content": "flex-line-pack"
  // 'align-self' is handled by 'align-self' plugin.
}, Cs = {
  supportedProperty: function(t, n) {
    var e = Ss[t];
    return e && U.js + Oe(e) in n ? U.css + e : !1;
  }
}, Wn = {
  flex: "box-flex",
  "flex-grow": "box-flex",
  "flex-direction": ["box-orient", "box-direction"],
  order: "box-ordinal-group",
  "align-items": "box-align",
  "flex-flow": ["box-orient", "box-direction"],
  "justify-content": "box-pack"
}, ws = Object.keys(Wn), Ps = function(t) {
  return U.css + t;
}, _s = {
  supportedProperty: function(t, n, e) {
    var i = e.multiple;
    if (ws.indexOf(t) > -1) {
      var a = Wn[t];
      if (!Array.isArray(a))
        return U.js + Oe(a) in n ? U.css + a : !1;
      if (!i)
        return !1;
      for (var o = 0; o < a.length; o++)
        if (!(U.js + Oe(a[0]) in n))
          return !1;
      return a.map(Ps);
    }
    return !1;
  }
}, Un = [ss, us, ls, ds, ps, hs, vs, gs, ms, ys, bs, xs, Es, Rs, Cs, _s], hn = Un.filter(function(r) {
  return r.supportedProperty;
}).map(function(r) {
  return r.supportedProperty;
}), Ts = Un.filter(function(r) {
  return r.noPrefill;
}).reduce(function(r, t) {
  return r.push.apply(r, Wa(t.noPrefill)), r;
}, []), He, Ie = {};
if (er) {
  He = document.createElement("p");
  var Ur = window.getComputedStyle(document.documentElement, "");
  for (var Yr in Ur)
    isNaN(Yr) || (Ie[Ur[Yr]] = Ur[Yr]);
  Ts.forEach(function(r) {
    return delete Ie[r];
  });
}
function it(r, t) {
  if (t === void 0 && (t = {}), !He)
    return r;
  if (process.env.NODE_ENV !== "benchmark" && Ie[r] != null)
    return Ie[r];
  (r === "transition" || r === "transform") && (t[r] = r in He.style);
  for (var n = 0; n < hn.length && (Ie[r] = hn[n](r, He.style, t), !Ie[r]); n++)
    ;
  try {
    He.style[r] = "";
  } catch {
    return !1;
  }
  return Ie[r];
}
var Le = {}, Os = {
  transition: 1,
  "transition-property": 1,
  "-webkit-transition": 1,
  "-webkit-transition-property": 1
}, js = /(^\s*[\w-]+)|, (\s*[\w-]+)(?![^()]*\))/g, we;
function Is(r, t, n) {
  if (t === "var")
    return "var";
  if (t === "all")
    return "all";
  if (n === "all")
    return ", all";
  var e = t ? it(t) : ", " + it(n);
  return e || t || n;
}
er && (we = document.createElement("p"));
function vn(r, t) {
  var n = t;
  if (!we || r === "content")
    return t;
  if (typeof n != "string" || !isNaN(parseInt(n, 10)))
    return n;
  var e = r + n;
  if (process.env.NODE_ENV !== "benchmark" && Le[e] != null)
    return Le[e];
  try {
    we.style[r] = n;
  } catch {
    return Le[e] = !1, !1;
  }
  if (Os[r])
    n = n.replace(js, Is);
  else if (we.style[r] === "" && (n = U.css + n, n === "-ms-flex" && (we.style[r] = "-ms-flexbox"), we.style[r] = n, we.style[r] === ""))
    return Le[e] = !1, !1;
  return we.style[r] = "", Le[e] = n, Le[e];
}
function As() {
  function r(i) {
    if (i.type === "keyframes") {
      var a = i;
      a.at = os(a.at);
    }
  }
  function t(i) {
    for (var a in i) {
      var o = i[a];
      if (a === "fallbacks" && Array.isArray(o)) {
        i[a] = o.map(t);
        continue;
      }
      var s = !1, c = it(a);
      c && c !== a && (s = !0);
      var l = !1, f = vn(c, Ae(o));
      f && f !== o && (l = !0), (s || l) && (s && delete i[a], i[c || a] = f || o);
    }
    return i;
  }
  function n(i, a) {
    return a.type !== "style" ? i : t(i);
  }
  function e(i, a) {
    return vn(a, Ae(i)) || i;
  }
  return {
    onProcessRule: r,
    onProcessStyle: n,
    onChangeValue: e
  };
}
function ks() {
  var r = function(n, e) {
    return n.length === e.length ? n > e ? 1 : -1 : n.length - e.length;
  };
  return {
    onProcessStyle: function(n, e) {
      if (e.type !== "style")
        return n;
      for (var i = {}, a = Object.keys(n).sort(r), o = 0; o < a.length; o++)
        i[a[o]] = n[a[o]];
      return i;
    }
  };
}
function Yn() {
  return {
    plugins: [
      Wo(),
      qo(),
      Jo(),
      Qo(),
      ts(),
      // Disable the vendor prefixer server-side, it does nothing.
      // This way, we can get a performance boost.
      // In the documentation, we are using `autoprefixer` to solve this problem.
      typeof window > "u" ? null : As(),
      ks()
    ]
  };
}
function zn() {
  var r = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {}, t = r.baseClasses, n = r.newClasses, e = r.Component;
  if (!n)
    return t;
  var i = B({}, t);
  return process.env.NODE_ENV !== "production" && typeof n == "string" ? (console.error(["Material-UI: The value `".concat(n, "` ") + "provided to the classes prop of ".concat(wr(e), " is incorrect."), "You might want to use the className prop instead."].join(`
`)), t) : (Object.keys(n).forEach(function(a) {
    process.env.NODE_ENV !== "production" && (!t[a] && n[a] && console.error(["Material-UI: The key `".concat(a, "` ") + "provided to the classes prop is not implemented in ".concat(wr(e), "."), "You can only override one of the following: ".concat(Object.keys(t).join(","), ".")].join(`
`)), n[a] && typeof n[a] != "string" && console.error(["Material-UI: The key `".concat(a, "` ") + "provided to the classes prop is not valid for ".concat(wr(e), "."), "You need to provide a non empty string instead of: ".concat(n[a], ".")].join(`
`))), n[a] && (i[a] = "".concat(t[a], " ").concat(n[a]));
  }), i);
}
var Ns = {
  set: function(t, n, e, i) {
    var a = t.get(n);
    a || (a = /* @__PURE__ */ new Map(), t.set(n, a)), a.set(e, i);
  },
  get: function(t, n, e) {
    var i = t.get(n);
    return i ? i.get(e) : void 0;
  },
  delete: function(t, n, e) {
    var i = t.get(n);
    i.delete(e);
  }
};
const We = Ns;
var Bn = ce.createContext(null);
process.env.NODE_ENV !== "production" && (Bn.displayName = "ThemeContext");
const Ms = Bn;
function $s() {
  var r = ce.useContext(Ms);
  return process.env.NODE_ENV !== "production" && ce.useDebugValue(r), r;
}
var Ds = pt(Yn()), Ls = Xa(), Vs = /* @__PURE__ */ new Map(), Ws = {
  disableGeneration: !1,
  generateClassName: Ls,
  jss: Ds,
  sheetsCache: null,
  sheetsManager: Vs,
  sheetsRegistry: null
}, fr = ce.createContext(Ws);
process.env.NODE_ENV !== "production" && (fr.displayName = "StylesContext");
var ar;
function at(r) {
  var t = r.children, n = r.injectFirst, e = n === void 0 ? !1 : n, i = r.disableGeneration, a = i === void 0 ? !1 : i, o = ke(r, ["children", "injectFirst", "disableGeneration"]), s = ce.useContext(fr), c = B({}, s, {
    disableGeneration: a
  }, o);
  if (process.env.NODE_ENV !== "production" && typeof window > "u" && !c.sheetsManager && console.error("Material-UI: You need to use the ServerStyleSheets API when rendering on the server."), process.env.NODE_ENV !== "production" && c.jss.options.insertionPoint && e && console.error("Material-UI: You cannot use a custom insertionPoint and <StylesContext injectFirst> at the same time."), process.env.NODE_ENV !== "production" && e && o.jss && console.error("Material-UI: You cannot use the jss and injectFirst props at the same time."), !c.jss.options.insertionPoint && e && typeof window < "u") {
    if (!ar) {
      var l = document.head;
      ar = document.createComment("mui-inject-first"), l.insertBefore(ar, l.firstChild);
    }
    c.jss = pt({
      plugins: Yn().plugins,
      insertionPoint: ar
    });
  }
  return /* @__PURE__ */ ce.createElement(fr.Provider, {
    value: c
  }, t);
}
process.env.NODE_ENV !== "production" && (at.propTypes = {
  /**
   * Your component tree.
   */
  children: ve.node.isRequired,
  /**
   * You can disable the generation of the styles with this option.
   * It can be useful when traversing the React tree outside of the HTML
   * rendering step on the server.
   * Let's say you are using react-apollo to extract all
   * the queries made by the interface server-side - you can significantly speed up the traversal with this prop.
   */
  disableGeneration: ve.bool,
  /**
   * JSS's class name generator.
   */
  generateClassName: ve.func,
  /**
   * By default, the styles are injected last in the <head> element of the page.
   * As a result, they gain more specificity than any other style sheet.
   * If you want to override Material-UI's styles, set this prop.
   */
  injectFirst: ve.bool,
  /**
   * JSS's instance.
   */
  jss: ve.object,
  /**
   * @ignore
   */
  serverGenerateClassName: ve.func,
  /**
   * @ignore
   *
   * Beta feature.
   *
   * Cache for the sheets.
   */
  sheetsCache: ve.object,
  /**
   * @ignore
   *
   * The sheetsManager is used to deduplicate style sheet injection in the page.
   * It's deduplicating using the (theme, styles) couple.
   * On the server, you should provide a new instance for each request.
   */
  sheetsManager: ve.object,
  /**
   * @ignore
   *
   * Collect the sheets.
   */
  sheetsRegistry: ve.object
});
process.env.NODE_ENV !== "production" && process.env.NODE_ENV !== "production" && (at.propTypes = aa(at.propTypes));
var zr = -1e9;
function Us() {
  return zr += 1, process.env.NODE_ENV !== "production" && zr >= 0 && console.warn(["Material-UI: You might have a memory leak.", "The indexCounter is not supposed to grow that much."].join(`
`)), zr;
}
var Ys = {};
const Fn = Ys;
function zs(r) {
  var t = typeof r == "function";
  return process.env.NODE_ENV !== "production" && Te(r) !== "object" && !t && console.error(["Material-UI: The `styles` argument provided is invalid.", "You need to provide a function generating the styles or a styles object."].join(`
`)), {
    create: function(e, i) {
      var a;
      try {
        a = t ? r(e) : r;
      } catch (c) {
        throw process.env.NODE_ENV !== "production" && t === !0 && e === Fn && console.error(["Material-UI: The `styles` argument provided is invalid.", "You are providing a function without a theme in the context.", "One of the parent elements needs to use a ThemeProvider."].join(`
`)), c;
      }
      if (!i || !e.overrides || !e.overrides[i])
        return a;
      var o = e.overrides[i], s = B({}, a);
      return Object.keys(o).forEach(function(c) {
        process.env.NODE_ENV !== "production" && (s[c] || console.warn(["Material-UI: You are trying to override a style that does not exist.", "Fix the `".concat(c, "` key of `theme.overrides.").concat(i, "`.")].join(`
`))), s[c] = Ye(s[c], o[c]);
      }), s;
    },
    options: {}
  };
}
function Bs(r, t, n) {
  var e = r.state, i = r.stylesOptions;
  if (i.disableGeneration)
    return t || {};
  e.cacheClasses || (e.cacheClasses = {
    // Cache for the finalized classes value.
    value: null,
    // Cache for the last used classes prop pointer.
    lastProp: null,
    // Cache for the last used rendered classes pointer.
    lastJSS: {}
  });
  var a = !1;
  return e.classes !== e.cacheClasses.lastJSS && (e.cacheClasses.lastJSS = e.classes, a = !0), t !== e.cacheClasses.lastProp && (e.cacheClasses.lastProp = t, a = !0), a && (e.cacheClasses.value = zn({
    baseClasses: e.cacheClasses.lastJSS,
    newClasses: t,
    Component: n
  })), e.cacheClasses.value;
}
function Fs(r, t) {
  var n = r.state, e = r.theme, i = r.stylesOptions, a = r.stylesCreator, o = r.name;
  if (!i.disableGeneration) {
    var s = We.get(i.sheetsManager, a, e);
    s || (s = {
      refs: 0,
      staticSheet: null,
      dynamicStyles: null
    }, We.set(i.sheetsManager, a, e, s));
    var c = B({}, a.options, i, {
      theme: e,
      flip: typeof i.flip == "boolean" ? i.flip : e.direction === "rtl"
    });
    c.generateId = c.serverGenerateClassName || c.generateClassName;
    var l = i.sheetsRegistry;
    if (s.refs === 0) {
      var f;
      i.sheetsCache && (f = We.get(i.sheetsCache, a, e));
      var d = a.create(e, o);
      f || (f = i.jss.createStyleSheet(d, B({
        link: !1
      }, c)), f.attach(), i.sheetsCache && We.set(i.sheetsCache, a, e, f)), l && l.add(f), s.staticSheet = f, s.dynamicStyles = kn(d);
    }
    if (s.dynamicStyles) {
      var m = i.jss.createStyleSheet(s.dynamicStyles, B({
        link: !0
      }, c));
      m.update(t), m.attach(), n.dynamicSheet = m, n.classes = zn({
        baseClasses: s.staticSheet.classes,
        newClasses: m.classes
      }), l && l.add(m);
    } else
      n.classes = s.staticSheet.classes;
    s.refs += 1;
  }
}
function qs(r, t) {
  var n = r.state;
  n.dynamicSheet && n.dynamicSheet.update(t);
}
function Gs(r) {
  var t = r.state, n = r.theme, e = r.stylesOptions, i = r.stylesCreator;
  if (!e.disableGeneration) {
    var a = We.get(e.sheetsManager, i, n);
    a.refs -= 1;
    var o = e.sheetsRegistry;
    a.refs === 0 && (We.delete(e.sheetsManager, i, n), e.jss.removeStyleSheet(a.staticSheet), o && o.remove(a.staticSheet)), t.dynamicSheet && (e.jss.removeStyleSheet(t.dynamicSheet), o && o.remove(t.dynamicSheet));
  }
}
function Hs(r, t) {
  var n = ce.useRef([]), e, i = ce.useMemo(function() {
    return {};
  }, t);
  n.current !== i && (n.current = i, e = r()), ce.useEffect(
    function() {
      return function() {
        e && e();
      };
    },
    [i]
    // eslint-disable-line react-hooks/exhaustive-deps
  );
}
function Js(r) {
  var t = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {}, n = t.name, e = t.classNamePrefix, i = t.Component, a = t.defaultTheme, o = a === void 0 ? Fn : a, s = ke(t, ["name", "classNamePrefix", "Component", "defaultTheme"]), c = zs(r), l = n || e || "makeStyles";
  c.options = {
    index: Us(),
    name: n,
    meta: l,
    classNamePrefix: l
  };
  var f = function() {
    var m = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {}, R = $s() || o, b = B({}, ce.useContext(fr), s), C = ce.useRef(), I = ce.useRef();
    Hs(function() {
      var k = {
        name: n,
        state: {},
        stylesCreator: c,
        stylesOptions: b,
        theme: R
      };
      return Fs(k, m), I.current = !1, C.current = k, function() {
        Gs(k);
      };
    }, [R, c]), ce.useEffect(function() {
      I.current && qs(C.current, m), I.current = !0;
    });
    var E = Bs(C.current, m.classes, i);
    return process.env.NODE_ENV !== "production" && ce.useDebugValue(E), E;
  };
  return f;
}
var Ks = Ga();
const Xs = Ks;
function Zs(r) {
  var t = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {};
  return Js(r, B({
    defaultTheme: Xs
  }, t));
}
const Qs = Zs((r) => ({
  drawer: {
    width: (t) => t.collapsed ? 64 : _e,
    flexShrink: 0,
    transition: r.transitions.create("width", {
      easing: r.transitions.easing.sharp,
      duration: r.transitions.duration.enteringScreen
    }),
    [r.breakpoints.down("md")]: {
      width: 0
    }
  },
  drawerPaper: {
    width: (t) => t.collapsed ? 64 : _e,
    backgroundColor: "#ffffff",
    borderRight: "1px solid #e8eaed",
    boxShadow: "2px 0 8px rgba(0,0,0,0.1)",
    transition: r.transitions.create("width", {
      easing: r.transitions.easing.sharp,
      duration: r.transitions.duration.enteringScreen
    }),
    overflowX: "hidden",
    [r.breakpoints.down("md")]: {
      width: "280px"
    },
    [r.breakpoints.down("sm")]: {
      width: "100vw"
    }
  },
  drawerHeader: {
    display: "flex",
    alignItems: "center",
    padding: r.spacing(0, 1),
    ...r.mixins.toolbar,
    justifyContent: "flex-end",
    borderBottom: "1px solid #e8eaed"
  },
  collapseButton: {
    position: "absolute",
    right: r.spacing(1),
    top: "50%",
    transform: "translateY(-50%)",
    zIndex: 1,
    backgroundColor: "#ffffff",
    border: "1px solid #e8eaed",
    boxShadow: "0 2px 4px rgba(0,0,0,0.1)",
    "&:hover": {
      backgroundColor: "#f8f9fa"
    }
  },
  menuSection: {
    padding: (t) => t.collapsed ? r.spacing(0.5) : r.spacing(1.5, 2),
    backgroundColor: "#f8f9fa",
    borderBottom: "1px solid #e8eaed",
    marginBottom: r.spacing(0.5),
    display: (t) => t.collapsed ? "none" : "block"
  },
  menuSectionTitle: {
    fontSize: "0.75rem",
    fontWeight: 700,
    color: "#5f6368",
    textTransform: "uppercase",
    letterSpacing: "0.8px",
    whiteSpace: "nowrap",
    overflow: "hidden"
  },
  listItem: {
    paddingLeft: (t) => t.collapsed ? r.spacing(1) : r.spacing(2),
    paddingRight: (t) => t.collapsed ? r.spacing(1) : r.spacing(2),
    paddingTop: r.spacing(1.25),
    paddingBottom: r.spacing(1.25),
    margin: r.spacing(0.25, 1),
    borderRadius: r.spacing(1),
    transition: "all 0.2s ease-in-out",
    justifyContent: (t) => t.collapsed ? "center" : "flex-start",
    "&:hover": {
      backgroundColor: "#f1f3f4",
      transform: (t) => t.collapsed ? "none" : "translateX(2px)"
    }
  },
  activeListItem: {
    backgroundColor: "#e8f0fe",
    borderLeft: "4px solid #1a73e8",
    fontWeight: 600,
    "&:hover": {
      backgroundColor: "#e8f0fe",
      transform: "none"
    },
    "& .MuiListItemIcon-root": {
      color: "#1a73e8"
    },
    "& .MuiListItemText-primary": {
      color: "#1a73e8",
      fontWeight: 600
    }
  },
  listItemIcon: {
    minWidth: 40,
    color: "#5f6368",
    transition: "color 0.2s ease-in-out"
  },
  activeListItemIcon: {
    color: "#ffffff"
  },
  listItemText: {
    "& .MuiListItemText-primary": {
      fontSize: "0.875rem",
      fontWeight: 500,
      color: "#202124",
      lineHeight: 1.4
    }
  },
  nestedListItem: {
    paddingLeft: r.spacing(4),
    fontSize: "0.875rem",
    position: "relative",
    "&:before": {
      content: '""',
      position: "absolute",
      left: r.spacing(2.5),
      top: "50%",
      width: "4px",
      height: "4px",
      backgroundColor: "#dadce0",
      borderRadius: "50%",
      transform: "translateY(-50%)"
    }
  },
  expandIcon: {
    color: "#5f6368",
    transition: "all 0.2s ease-in-out",
    "&:hover": {
      color: "#1a73e8"
    }
  },
  activeExpandIcon: {
    color: "#1a73e8",
    transform: "scale(1.1)"
  }
})), qn = ({ item: r, level: t = 0, parentKey: n = "", currentPath: e, expandedItems: i, onToggleExpand: a, onNavigate: o, translate: s, classes: c, enabledModules: l, permissions: f, collapsed: d = !1 }) => {
  ce.useRef(null);
  const m = Yi(e, r.path), R = r.children && r.children.length > 0, b = i[r.id] || !1, C = `${n}-${r.id}`;
  if (!bn([r], l, f).length)
    return null;
  const I = [
    c.listItem,
    t > 0 && c.nestedListItem,
    m && c.activeListItem
  ].filter(Boolean).join(" "), E = [
    c.listItemIcon,
    m && c.activeListItemIcon
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ v.jsxs(ce.Fragment, { children: [
    /* @__PURE__ */ v.jsx(Je, { title: d ? s(r.textKey || r.text) : "", placement: "right", disableHoverListener: !d, children: /* @__PURE__ */ v.jsxs(
      Vi,
      {
        button: !0,
        className: I,
        onClick: () => {
          R ? a(r.id) : o(r.path, r);
        },
        role: "menuitem",
        "aria-expanded": R ? b : void 0,
        "aria-current": m ? "page" : void 0,
        tabIndex: 0,
        children: [
          /* @__PURE__ */ v.jsx(sr, { className: E, children: r.icon }),
          !d && /* @__PURE__ */ v.jsx(
            Wi,
            {
              primary: s(r.textKey || r.text),
              className: c.listItemText
            }
          ),
          R && !d && (b ? /* @__PURE__ */ v.jsx(Pi, { className: `${c.expandIcon} ${m ? c.activeExpandIcon : ""}` }) : /* @__PURE__ */ v.jsx(_i, { className: `${c.expandIcon} ${m ? c.activeExpandIcon : ""}` }))
        ]
      }
    ) }),
    R && !d && /* @__PURE__ */ v.jsx(Ui, { in: b, timeout: "auto", unmountOnExit: !0, children: /* @__PURE__ */ v.jsx(yn, { component: "div", disablePadding: !0, role: "menu", "aria-label": `${r.text}子菜单`, children: r.children.map((k) => /* @__PURE__ */ v.jsx(
      qn,
      {
        item: k,
        level: t + 1,
        parentKey: C,
        currentPath: e,
        expandedItems: i,
        onToggleExpand: a,
        onNavigate: o,
        translate: s,
        classes: c,
        enabledModules: l,
        permissions: f,
        collapsed: d
      },
      k.id
    )) }) })
  ] }, C);
}, eu = ({
  // 基础配置
  open: r = !1,
  variant: t = "persistent",
  anchor: n = "left",
  // 样式类
  classes: e = {},
  // 事件处理
  onClose: i,
  onNavigate: a,
  // 数据
  menuItems: o = [],
  adminMenuItems: s = [],
  currentPath: c = "/",
  // 权限和模块控制
  permissions: l = {},
  enabledModules: f = {},
  isAdmin: d = !1,
  // 展开状态
  expandedItems: m = {},
  onToggleExpand: R,
  // 收缩状态
  collapsed: b = !1,
  onToggleCollapse: C,
  // 翻译函数
  translate: I = (E, k) => {
    let O = {
      "menu.home": "首页",
      "menu.api": "API 管理",
      "menu.api.list": "API 列表",
      "menu.api.create": "创建 API",
      "menu.api.catalog": "API 目录",
      "menu.api.docs": "API 文档",
      "menu.users": "用户管理",
      "menu.settings": "系统设置",
      "menu.logs": "日志管理",
      "menu.admin": "管理员功能",
      "menu.general": "常用功能",
      "menu.management": "管理功能"
    }[E] || E;
    return k && Object.keys(k).forEach((h) => {
      O = O.replace(`{{${h}}}`, k[h]);
    }), O;
  }
}) => {
  const E = ot(), k = mn(E.breakpoints.down("sm")), j = Qs({ collapsed: b });
  ({ ...{
    drawer: {
      width: _e,
      flexShrink: 0
    },
    drawerPaper: {
      width: _e,
      backgroundColor: "#f8f9fa",
      borderRight: "1px solid #e0e0e0"
    },
    drawerHeader: {
      display: "flex",
      alignItems: "center",
      padding: E.spacing(0, 1),
      ...E.mixins.toolbar,
      justifyContent: "flex-end"
    },
    menuSection: {
      padding: E.spacing(1, 2),
      backgroundColor: "#f0f0f0",
      borderBottom: "1px solid #e0e0e0"
    },
    menuSectionTitle: {
      fontSize: "0.75rem",
      fontWeight: 600,
      color: "#666",
      textTransform: "uppercase",
      letterSpacing: "0.5px"
    },
    listItem: {
      borderRadius: E.spacing(1),
      margin: E.spacing(0.5, 1),
      "&:hover": {
        backgroundColor: "#e3f2fd"
      }
    },
    activeListItem: {
      backgroundColor: "#1976d2",
      color: "#ffffff",
      "&:hover": {
        backgroundColor: "#1565c0"
      },
      "& .MuiListItemIcon-root": {
        color: "#ffffff"
      },
      "& .MuiListItemText-primary": {
        color: "#ffffff",
        fontWeight: 600
      }
    },
    listItemIcon: {
      minWidth: 40,
      color: "#666"
    },
    activeListItemIcon: {
      color: "#ffffff"
    },
    listItemText: {
      "& .MuiListItemText-primary": {
        fontSize: "0.875rem",
        fontWeight: 500
      }
    },
    nestedListItem: {
      paddingLeft: E.spacing(4)
    },
    expandIcon: {
      color: "#666"
    },
    activeExpandIcon: {
      color: "#ffffff"
    }
  }, ...e });
  const h = (A, Q) => {
    a && a(A, Q), k && i && i();
  }, L = (A) => {
    R && R(A);
  }, K = (A, Q) => {
    const ee = bn(Q, f, l);
    if (ee.length === 0)
      return null;
    const oe = !b || A === "menu.general";
    return /* @__PURE__ */ v.jsxs("div", { children: [
      oe && /* @__PURE__ */ v.jsx(xe, { className: j.menuSection, children: /* @__PURE__ */ v.jsx(me, { variant: "overline", className: j.menuSectionTitle, children: A === "menu.general" ? "" : I(A) }) }),
      /* @__PURE__ */ v.jsx(yn, { role: "menubar", "aria-label": "导航菜单", children: ee.map((y, H) => /* @__PURE__ */ v.jsx(
        qn,
        {
          item: y,
          level: 0,
          parentKey: `${A}-${H}`,
          currentPath: c,
          expandedItems: m,
          onToggleExpand: L,
          onNavigate: h,
          translate: I,
          classes: j,
          enabledModules: f,
          permissions: l,
          collapsed: b
        },
        y.id || H
      )) })
    ] }, A);
  }, N = /* @__PURE__ */ v.jsxs("div", { children: [
    /* @__PURE__ */ v.jsx("div", { className: j.drawerHeader, children: !k && /* @__PURE__ */ v.jsx(Je, { title: b ? "展开侧边栏" : "收缩侧边栏", placement: "right", children: /* @__PURE__ */ v.jsx(
      Ve,
      {
        className: j.collapseButton,
        onClick: C,
        size: "small",
        children: b ? /* @__PURE__ */ v.jsx(Ci, {}) : /* @__PURE__ */ v.jsx(wi, {})
      }
    ) }) }),
    o.length > 0 && K("menu.general", o),
    d && s.length > 0 && /* @__PURE__ */ v.jsxs("div", { children: [
      /* @__PURE__ */ v.jsx(or, {}),
      K("menu.management", s)
    ] }, "admin-section")
  ] });
  return /* @__PURE__ */ v.jsx(
    Li,
    {
      className: j.drawer,
      variant: k ? "temporary" : t,
      anchor: n,
      open: r,
      onClose: i,
      classes: {
        paper: j.drawerPaper
      },
      ModalProps: {
        keepMounted: !0
        // Better open performance on mobile.
      },
      role: "navigation",
      "aria-label": "主导航菜单",
      children: N
    }
  );
}, gu = ({
  // 子组件
  children: r,
  // 基础配置
  title: t = "API 平台",
  subtitle: n = "服务账号: api-service",
  // 样式类
  classes: e = {},
  // 导航数据
  menuItems: i = [],
  adminMenuItems: a = [],
  notifications: o = [],
  // 状态数据
  currentPath: s = "/",
  currentLanguage: c = "zh",
  unseenCount: l = 0,
  permissions: f = {},
  enabledModules: d = {},
  isAdmin: m = !1,
  // 功能开关
  showNotifications: R = !0,
  showLanguageSwitch: b = !0,
  showHelp: C = !0,
  showProfile: I = !0,
  // 事件处理
  onNavigate: E,
  onLanguageChange: k,
  onNotificationClick: j,
  onHelpClick: O,
  onProfileEdit: h,
  onSettingsClick: L,
  onLogout: K,
  // 翻译函数
  translate: N,
  // 初始抽屉状态
  initialDrawerOpen: A = !1,
  // 收缩状态
  initialCollapsed: Q = !1
}) => {
  const ee = ot(), oe = mn(ee.breakpoints.down("sm")), [y, H] = Ue(A), [pe, fe] = Ue({}), [le, ge] = Ue(Q);
  Ti(() => {
    H(oe ? !1 : A);
  }, [oe, A]);
  const g = { ...{
    root: {
      display: "flex"
    },
    content: {
      flexGrow: 1,
      padding: ee.spacing(3),
      transition: ee.transitions.create("margin", {
        easing: ee.transitions.easing.sharp,
        duration: ee.transitions.duration.leavingScreen
      }),
      marginLeft: oe ? 0 : y ? le ? -_e + 64 : 0 : -_e,
      marginTop: 64,
      // AppBar height
      minHeight: "calc(100vh - 64px)",
      backgroundColor: "#fafafa"
    },
    contentShift: {
      transition: ee.transitions.create("margin", {
        easing: ee.transitions.easing.easeOut,
        duration: ee.transitions.duration.enteringScreen
      }),
      marginLeft: 0
    }
  }, ...e }, w = () => {
    H(!y);
  }, V = () => {
    H(!1);
  }, $ = (S) => {
    fe((se) => ({
      ...se,
      [S]: !se[S]
    }));
  }, T = () => {
    ge(!le);
  }, F = (S, se) => {
    E && E(S, se);
  }, D = (S) => {
    k && k(S);
  }, W = () => {
    j && j();
  }, Y = () => {
    O && O();
  }, q = () => {
    h && h();
  }, z = () => {
    L && L();
  }, _ = () => {
    K && K();
  };
  return /* @__PURE__ */ v.jsxs("div", { style: g.root, children: [
    /* @__PURE__ */ v.jsx(
      Hi,
      {
        title: t,
        subtitle: n,
        drawerOpen: y,
        isMobile: oe,
        classes: e.header || {},
        onDrawerToggle: w,
        onLanguageChange: D,
        onNotificationClick: W,
        onHelpClick: Y,
        onProfileEdit: q,
        onSettingsClick: z,
        onLogout: _,
        notifications: o,
        unseenCount: l,
        currentLanguage: c,
        showNotifications: R,
        showLanguageSwitch: b,
        showHelp: C,
        showProfile: I,
        translate: N
      }
    ),
    /* @__PURE__ */ v.jsx(
      eu,
      {
        open: y,
        variant: oe ? "temporary" : "persistent",
        classes: e.sidebar || {},
        onClose: V,
        onNavigate: F,
        menuItems: i,
        adminMenuItems: a,
        currentPath: s,
        permissions: f,
        enabledModules: d,
        isAdmin: m,
        expandedItems: pe,
        onToggleExpand: $,
        collapsed: le,
        onToggleCollapse: T,
        translate: N
      }
    ),
    /* @__PURE__ */ v.jsx(
      "main",
      {
        style: {
          ...g.content,
          ...y && !oe ? g.contentShift : {}
        },
        children: r
      }
    )
  ] });
}, mu = ({ title: r, onDrawerToggle: t, drawerOpen: n }) => ce.createElement("div", {
  style: {
    height: "64px",
    backgroundColor: "#1976d2",
    color: "white",
    display: "flex",
    alignItems: "center",
    padding: "0 16px",
    boxShadow: "0 2px 4px rgba(0,0,0,0.1)"
  }
}, [
  ce.createElement("button", {
    key: "menu-btn",
    onClick: t,
    style: {
      background: "none",
      border: "none",
      color: "white",
      fontSize: "18px",
      marginRight: "16px",
      cursor: "pointer"
    }
  }, "Menu"),
  ce.createElement("h1", {
    key: "title",
    style: { margin: 0, fontSize: "20px" }
  }, r || "API Platform")
]), yu = {
  MenuItem: "MenuItem",
  NotificationItem: "NotificationItem",
  HeaderConfig: "HeaderConfig",
  SidebarConfig: "SidebarConfig",
  NavigationLayoutConfig: "NavigationLayoutConfig",
  LanguageOption: "LanguageOption",
  UserInfo: "UserInfo"
};
export {
  su as ADMIN_MENU_ITEMS,
  Hi as AppHeader,
  ou as DEFAULT_MENU_ITEMS,
  _e as DRAWER_WIDTH,
  uu as HEADER_ACTIONS,
  au as LOCALES,
  cu as NOTIFICATION_TYPES,
  gu as NavigationLayout,
  eu as SideNavigation,
  mu as SimpleAppHeader,
  yu as Types,
  bn as filterMenuItems,
  fu as filterMenuItemsByModule,
  lu as filterMenuItemsByPermission,
  du as generateBreadcrumbs,
  hu as getMenuItemDescription,
  pu as getMenuItemText,
  zi as getNotificationBadgeText,
  vu as handleMobileNavigation,
  Yi as isPathActive
};
//# sourceMappingURL=index.esm.js.map
