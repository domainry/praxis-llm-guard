var Xy = (n) => {
  throw TypeError(n);
};
var Ky = (n, i, a) => i.has(n) || Xy("Cannot " + a);
var wt = (n, i, a) => (Ky(n, i, "read from private field"), a ? a.call(n) : i.get(n)), Qy = (n, i, a) => i.has(n) ? Xy("Cannot add the same private member more than once") : i instanceof WeakSet ? i.add(n) : i.set(n, a), xd = (n, i, a, r) => (Ky(n, i, "write to private field"), r ? r.call(n, a) : i.set(n, a), a);
function LE(n, i) {
  for (var a = 0; a < i.length; a++) {
    const r = i[a];
    if (typeof r != "string" && !Array.isArray(r)) {
      for (const c in r)
        if (c !== "default" && !(c in n)) {
          const f = Object.getOwnPropertyDescriptor(r, c);
          f && Object.defineProperty(n, c, f.get ? f : {
            enumerable: !0,
            get: () => r[c]
          });
        }
    }
  }
  return Object.freeze(Object.defineProperty(n, Symbol.toStringTag, { value: "Module" }));
}
function oS(n) {
  return n && n.__esModule && Object.prototype.hasOwnProperty.call(n, "default") ? n.default : n;
}
var bd = { exports: {} }, Wa = {};
/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var Zy;
function HE() {
  if (Zy) return Wa;
  Zy = 1;
  var n = Symbol.for("react.transitional.element"), i = Symbol.for("react.fragment");
  function a(r, c, f) {
    var d = null;
    if (f !== void 0 && (d = "" + f), c.key !== void 0 && (d = "" + c.key), "key" in c) {
      f = {};
      for (var g in c)
        g !== "key" && (f[g] = c[g]);
    } else f = c;
    return c = f.ref, {
      $$typeof: n,
      type: r,
      key: d,
      ref: c !== void 0 ? c : null,
      props: f
    };
  }
  return Wa.Fragment = i, Wa.jsx = a, Wa.jsxs = a, Wa;
}
var ky;
function UE() {
  return ky || (ky = 1, bd.exports = HE()), bd.exports;
}
var x = UE(), Cd = { exports: {} }, er = {}, wd = { exports: {} }, Ed = {};
/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var Jy;
function $E() {
  return Jy || (Jy = 1, (function(n) {
    function i(Y, le) {
      var K = Y.length;
      Y.push(le);
      e: for (; 0 < K; ) {
        var ue = K - 1 >>> 1, ne = Y[ue];
        if (0 < c(ne, le))
          Y[ue] = le, Y[K] = ne, K = ue;
        else break e;
      }
    }
    function a(Y) {
      return Y.length === 0 ? null : Y[0];
    }
    function r(Y) {
      if (Y.length === 0) return null;
      var le = Y[0], K = Y.pop();
      if (K !== le) {
        Y[0] = K;
        e: for (var ue = 0, ne = Y.length, Se = ne >>> 1; ue < Se; ) {
          var Le = 2 * (ue + 1) - 1, Ye = Y[Le], D = Le + 1, X = Y[D];
          if (0 > c(Ye, K))
            D < ne && 0 > c(X, Ye) ? (Y[ue] = X, Y[D] = K, ue = D) : (Y[ue] = Ye, Y[Le] = K, ue = Le);
          else if (D < ne && 0 > c(X, K))
            Y[ue] = X, Y[D] = K, ue = D;
          else break e;
        }
      }
      return le;
    }
    function c(Y, le) {
      var K = Y.sortIndex - le.sortIndex;
      return K !== 0 ? K : Y.id - le.id;
    }
    if (n.unstable_now = void 0, typeof performance == "object" && typeof performance.now == "function") {
      var f = performance;
      n.unstable_now = function() {
        return f.now();
      };
    } else {
      var d = Date, g = d.now();
      n.unstable_now = function() {
        return d.now() - g;
      };
    }
    var p = [], y = [], b = 1, v = null, S = 3, w = !1, _ = !1, E = !1, R = !1, T = typeof setTimeout == "function" ? setTimeout : null, B = typeof clearTimeout == "function" ? clearTimeout : null, U = typeof setImmediate < "u" ? setImmediate : null;
    function z(Y) {
      for (var le = a(y); le !== null; ) {
        if (le.callback === null) r(y);
        else if (le.startTime <= Y)
          r(y), le.sortIndex = le.expirationTime, i(p, le);
        else break;
        le = a(y);
      }
    }
    function M(Y) {
      if (E = !1, z(Y), !_)
        if (a(p) !== null)
          _ = !0, $ || ($ = !0, Q());
        else {
          var le = a(y);
          le !== null && de(M, le.startTime - Y);
        }
    }
    var $ = !1, H = -1, G = 5, k = -1;
    function J() {
      return R ? !0 : !(n.unstable_now() - k < G);
    }
    function Z() {
      if (R = !1, $) {
        var Y = n.unstable_now();
        k = Y;
        var le = !0;
        try {
          e: {
            _ = !1, E && (E = !1, B(H), H = -1), w = !0;
            var K = S;
            try {
              t: {
                for (z(Y), v = a(p); v !== null && !(v.expirationTime > Y && J()); ) {
                  var ue = v.callback;
                  if (typeof ue == "function") {
                    v.callback = null, S = v.priorityLevel;
                    var ne = ue(
                      v.expirationTime <= Y
                    );
                    if (Y = n.unstable_now(), typeof ne == "function") {
                      v.callback = ne, z(Y), le = !0;
                      break t;
                    }
                    v === a(p) && r(p), z(Y);
                  } else r(p);
                  v = a(p);
                }
                if (v !== null) le = !0;
                else {
                  var Se = a(y);
                  Se !== null && de(
                    M,
                    Se.startTime - Y
                  ), le = !1;
                }
              }
              break e;
            } finally {
              v = null, S = K, w = !1;
            }
            le = void 0;
          }
        } finally {
          le ? Q() : $ = !1;
        }
      }
    }
    var Q;
    if (typeof U == "function")
      Q = function() {
        U(Z);
      };
    else if (typeof MessageChannel < "u") {
      var se = new MessageChannel(), ge = se.port2;
      se.port1.onmessage = Z, Q = function() {
        ge.postMessage(null);
      };
    } else
      Q = function() {
        T(Z, 0);
      };
    function de(Y, le) {
      H = T(function() {
        Y(n.unstable_now());
      }, le);
    }
    n.unstable_IdlePriority = 5, n.unstable_ImmediatePriority = 1, n.unstable_LowPriority = 4, n.unstable_NormalPriority = 3, n.unstable_Profiling = null, n.unstable_UserBlockingPriority = 2, n.unstable_cancelCallback = function(Y) {
      Y.callback = null;
    }, n.unstable_forceFrameRate = function(Y) {
      0 > Y || 125 < Y ? console.error(
        "forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"
      ) : G = 0 < Y ? Math.floor(1e3 / Y) : 5;
    }, n.unstable_getCurrentPriorityLevel = function() {
      return S;
    }, n.unstable_next = function(Y) {
      switch (S) {
        case 1:
        case 2:
        case 3:
          var le = 3;
          break;
        default:
          le = S;
      }
      var K = S;
      S = le;
      try {
        return Y();
      } finally {
        S = K;
      }
    }, n.unstable_requestPaint = function() {
      R = !0;
    }, n.unstable_runWithPriority = function(Y, le) {
      switch (Y) {
        case 1:
        case 2:
        case 3:
        case 4:
        case 5:
          break;
        default:
          Y = 3;
      }
      var K = S;
      S = Y;
      try {
        return le();
      } finally {
        S = K;
      }
    }, n.unstable_scheduleCallback = function(Y, le, K) {
      var ue = n.unstable_now();
      switch (typeof K == "object" && K !== null ? (K = K.delay, K = typeof K == "number" && 0 < K ? ue + K : ue) : K = ue, Y) {
        case 1:
          var ne = -1;
          break;
        case 2:
          ne = 250;
          break;
        case 5:
          ne = 1073741823;
          break;
        case 4:
          ne = 1e4;
          break;
        default:
          ne = 5e3;
      }
      return ne = K + ne, Y = {
        id: b++,
        callback: le,
        priorityLevel: Y,
        startTime: K,
        expirationTime: ne,
        sortIndex: -1
      }, K > ue ? (Y.sortIndex = K, i(y, Y), a(p) === null && Y === a(y) && (E ? (B(H), H = -1) : E = !0, de(M, K - ue))) : (Y.sortIndex = ne, i(p, Y), _ || w || (_ = !0, $ || ($ = !0, Q()))), Y;
    }, n.unstable_shouldYield = J, n.unstable_wrapCallback = function(Y) {
      var le = S;
      return function() {
        var K = S;
        S = le;
        try {
          return Y.apply(this, arguments);
        } finally {
          S = K;
        }
      };
    };
  })(Ed)), Ed;
}
var Wy;
function VE() {
  return Wy || (Wy = 1, wd.exports = $E()), wd.exports;
}
var _d = { exports: {} }, he = {};
/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var e0;
function PE() {
  if (e0) return he;
  e0 = 1;
  var n = Symbol.for("react.transitional.element"), i = Symbol.for("react.portal"), a = Symbol.for("react.fragment"), r = Symbol.for("react.strict_mode"), c = Symbol.for("react.profiler"), f = Symbol.for("react.consumer"), d = Symbol.for("react.context"), g = Symbol.for("react.forward_ref"), p = Symbol.for("react.suspense"), y = Symbol.for("react.memo"), b = Symbol.for("react.lazy"), v = Symbol.for("react.activity"), S = Symbol.for("react.view_transition"), w = Symbol.iterator;
  function _(D) {
    return D === null || typeof D != "object" ? null : (D = w && D[w] || D["@@iterator"], typeof D == "function" ? D : null);
  }
  var E = {
    isMounted: function() {
      return !1;
    },
    enqueueForceUpdate: function() {
    },
    enqueueReplaceState: function() {
    },
    enqueueSetState: function() {
    }
  }, R = Object.assign, T = {};
  function B(D, X, ie) {
    this.props = D, this.context = X, this.refs = T, this.updater = ie || E;
  }
  B.prototype.isReactComponent = {}, B.prototype.setState = function(D, X) {
    if (typeof D != "object" && typeof D != "function" && D != null)
      throw Error(
        "takes an object of state variables to update or a function which returns an object of state variables."
      );
    this.updater.enqueueSetState(this, D, X, "setState");
  }, B.prototype.forceUpdate = function(D) {
    this.updater.enqueueForceUpdate(this, D, "forceUpdate");
  };
  function U() {
  }
  U.prototype = B.prototype;
  function z(D, X, ie) {
    this.props = D, this.context = X, this.refs = T, this.updater = ie || E;
  }
  var M = z.prototype = new U();
  M.constructor = z, R(M, B.prototype), M.isPureReactComponent = !0;
  var $ = Array.isArray;
  function H() {
  }
  var G = { H: null, A: null, T: null, S: null }, k = Object.prototype.hasOwnProperty;
  function J(D, X, ie) {
    var oe = ie.ref;
    return {
      $$typeof: n,
      type: D,
      key: X,
      ref: oe !== void 0 ? oe : null,
      props: ie
    };
  }
  function Z(D, X) {
    return J(D.type, X, D.props);
  }
  function Q(D) {
    return typeof D == "object" && D !== null && D.$$typeof === n;
  }
  function se(D) {
    var X = { "=": "=0", ":": "=2" };
    return "$" + D.replace(/[=:]/g, function(ie) {
      return X[ie];
    });
  }
  var ge = /\/+/g;
  function de(D, X) {
    return typeof D == "object" && D !== null && D.key != null ? se("" + D.key) : X.toString(36);
  }
  function Y(D) {
    switch (D.status) {
      case "fulfilled":
        return D.value;
      case "rejected":
        throw D.reason;
      default:
        switch (typeof D.status == "string" ? D.then(H, H) : (D.status = "pending", D.then(
          function(X) {
            D.status === "pending" && (D.status = "fulfilled", D.value = X);
          },
          function(X) {
            D.status === "pending" && (D.status = "rejected", D.reason = X);
          }
        )), D.status) {
          case "fulfilled":
            return D.value;
          case "rejected":
            throw D.reason;
        }
    }
    throw D;
  }
  function le(D, X, ie, oe, xe) {
    var be = typeof D;
    (be === "undefined" || be === "boolean") && (D = null);
    var te = !1;
    if (D === null) te = !0;
    else
      switch (be) {
        case "bigint":
        case "string":
        case "number":
          te = !0;
          break;
        case "object":
          switch (D.$$typeof) {
            case n:
            case i:
              te = !0;
              break;
            case b:
              return te = D._init, le(
                te(D._payload),
                X,
                ie,
                oe,
                xe
              );
          }
      }
    if (te)
      return xe = xe(D), te = oe === "" ? "." + de(D, 0) : oe, $(xe) ? (ie = "", te != null && (ie = te.replace(ge, "$&/") + "/"), le(xe, X, ie, "", function(ye) {
        return ye;
      })) : xe != null && (Q(xe) && (xe = Z(
        xe,
        ie + (xe.key == null || D && D.key === xe.key ? "" : ("" + xe.key).replace(
          ge,
          "$&/"
        ) + "/") + te
      )), X.push(xe)), 1;
    te = 0;
    var W = oe === "" ? "." : oe + ":";
    if ($(D))
      for (var ae = 0; ae < D.length; ae++)
        oe = D[ae], be = W + de(oe, ae), te += le(
          oe,
          X,
          ie,
          be,
          xe
        );
    else if (ae = _(D), typeof ae == "function")
      for (D = ae.call(D), ae = 0; !(oe = D.next()).done; )
        oe = oe.value, be = W + de(oe, ae++), te += le(
          oe,
          X,
          ie,
          be,
          xe
        );
    else if (be === "object") {
      if (typeof D.then == "function")
        return le(
          Y(D),
          X,
          ie,
          oe,
          xe
        );
      throw X = String(D), Error(
        "Objects are not valid as a React child (found: " + (X === "[object Object]" ? "object with keys {" + Object.keys(D).join(", ") + "}" : X) + "). If you meant to render a collection of children, use an array instead."
      );
    }
    return te;
  }
  function K(D, X, ie) {
    if (D == null) return D;
    var oe = [], xe = 0;
    return le(D, oe, "", "", function(be) {
      return X.call(ie, be, xe++);
    }), oe;
  }
  function ue(D) {
    if (D._status === -1) {
      var X = D._result, ie = X();
      ie.then(
        function(oe) {
          (D._status === 0 || D._status === -1) && (D._status = 1, D._result = oe, ie.status === void 0 && (ie.status = "fulfilled", ie.value = oe));
        },
        function(oe) {
          (D._status === 0 || D._status === -1) && (D._status = 2, D._result = oe, ie.status === void 0 && (ie.status = "rejected", ie.reason = oe));
        }
      ), D._status === -1 && (D._status = 0, D._result = ie);
    }
    if (D._status === 1) return D._result.default;
    throw D._result;
  }
  var ne = typeof reportError == "function" ? reportError : function(D) {
    if (typeof window == "object" && typeof window.ErrorEvent == "function") {
      var X = new window.ErrorEvent("error", {
        bubbles: !0,
        cancelable: !0,
        message: typeof D == "object" && D !== null && typeof D.message == "string" ? String(D.message) : String(D),
        error: D
      });
      if (!window.dispatchEvent(X)) return;
    } else if (typeof process == "object" && typeof process.emit == "function") {
      process.emit("uncaughtException", D);
      return;
    }
    console.error(D);
  };
  function Se(D) {
    var X = G.T, ie = {};
    ie.types = X !== null ? X.types : null, G.T = ie;
    try {
      var oe = D(), xe = G.S;
      xe !== null && xe(ie, oe), typeof oe == "object" && oe !== null && typeof oe.then == "function" && oe.then(H, ne);
    } catch (be) {
      ne(be);
    } finally {
      X !== null && ie.types !== null && (X.types = ie.types), G.T = X;
    }
  }
  function Le(D) {
    var X = G.T;
    if (X !== null) {
      var ie = X.types;
      ie === null ? X.types = [D] : ie.indexOf(D) === -1 && ie.push(D);
    } else Se(Le.bind(null, D));
  }
  var Ye = {
    map: K,
    forEach: function(D, X, ie) {
      K(
        D,
        function() {
          X.apply(this, arguments);
        },
        ie
      );
    },
    count: function(D) {
      var X = 0;
      return K(D, function() {
        X++;
      }), X;
    },
    toArray: function(D) {
      return K(D, function(X) {
        return X;
      }) || [];
    },
    only: function(D) {
      if (!Q(D))
        throw Error(
          "React.Children.only expected to receive a single React element child."
        );
      return D;
    }
  };
  return he.Activity = v, he.Children = Ye, he.Component = B, he.Fragment = a, he.Profiler = c, he.PureComponent = z, he.StrictMode = r, he.Suspense = p, he.ViewTransition = S, he.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = G, he.__COMPILER_RUNTIME = {
    __proto__: null,
    c: function(D) {
      return G.H.useMemoCache(D);
    }
  }, he.addTransitionType = Le, he.cache = function(D) {
    return function() {
      return D.apply(null, arguments);
    };
  }, he.cacheSignal = function() {
    return null;
  }, he.cloneElement = function(D, X, ie) {
    if (D == null)
      throw Error(
        "The argument must be a React element, but you passed " + D + "."
      );
    var oe = R({}, D.props), xe = D.key;
    if (X != null)
      for (be in X.key !== void 0 && (xe = "" + X.key), X)
        !k.call(X, be) || be === "key" || be === "__self" || be === "__source" || be === "ref" && X.ref === void 0 || (oe[be] = X[be]);
    var be = arguments.length - 2;
    if (be === 1) oe.children = ie;
    else if (1 < be) {
      for (var te = Array(be), W = 0; W < be; W++)
        te[W] = arguments[W + 2];
      oe.children = te;
    }
    return J(D.type, xe, oe);
  }, he.createContext = function(D) {
    return D = {
      $$typeof: d,
      _currentValue: D,
      _currentValue2: D,
      _threadCount: 0,
      Provider: null,
      Consumer: null
    }, D.Provider = D, D.Consumer = {
      $$typeof: f,
      _context: D
    }, D;
  }, he.createElement = function(D, X, ie) {
    var oe, xe = {}, be = null;
    if (X != null)
      for (oe in X.key !== void 0 && (be = "" + X.key), X)
        k.call(X, oe) && oe !== "key" && oe !== "__self" && oe !== "__source" && (xe[oe] = X[oe]);
    var te = arguments.length - 2;
    if (te === 1) xe.children = ie;
    else if (1 < te) {
      for (var W = Array(te), ae = 0; ae < te; ae++)
        W[ae] = arguments[ae + 2];
      xe.children = W;
    }
    if (D && D.defaultProps)
      for (oe in te = D.defaultProps, te)
        xe[oe] === void 0 && (xe[oe] = te[oe]);
    return J(D, be, xe);
  }, he.createRef = function() {
    return { current: null };
  }, he.forwardRef = function(D) {
    return { $$typeof: g, render: D };
  }, he.isValidElement = Q, he.lazy = function(D) {
    return {
      $$typeof: b,
      _payload: { _status: -1, _result: D },
      _init: ue
    };
  }, he.memo = function(D, X) {
    return {
      $$typeof: y,
      type: D,
      compare: X === void 0 ? null : X
    };
  }, he.startTransition = Se, he.unstable_useCacheRefresh = function() {
    return G.H.useCacheRefresh();
  }, he.use = function(D) {
    return G.H.use(D);
  }, he.useActionState = function(D, X, ie) {
    return G.H.useActionState(D, X, ie);
  }, he.useCallback = function(D, X) {
    return G.H.useCallback(D, X);
  }, he.useContext = function(D) {
    return G.H.useContext(D);
  }, he.useDebugValue = function() {
  }, he.useDeferredValue = function(D, X) {
    return G.H.useDeferredValue(D, X);
  }, he.useEffect = function(D, X) {
    return G.H.useEffect(D, X);
  }, he.useEffectEvent = function(D) {
    return G.H.useEffectEvent(D);
  }, he.useId = function() {
    return G.H.useId();
  }, he.useImperativeHandle = function(D, X, ie) {
    return G.H.useImperativeHandle(D, X, ie);
  }, he.useInsertionEffect = function(D, X) {
    return G.H.useInsertionEffect(D, X);
  }, he.useLayoutEffect = function(D, X) {
    return G.H.useLayoutEffect(D, X);
  }, he.useMemo = function(D, X) {
    return G.H.useMemo(D, X);
  }, he.useOptimistic = function(D, X) {
    return G.H.useOptimistic(D, X);
  }, he.useReducer = function(D, X, ie) {
    return G.H.useReducer(D, X, ie);
  }, he.useRef = function(D) {
    return G.H.useRef(D);
  }, he.useState = function(D) {
    return G.H.useState(D);
  }, he.useSyncExternalStore = function(D, X, ie) {
    return G.H.useSyncExternalStore(
      D,
      X,
      ie
    );
  }, he.useTransition = function() {
    return G.H.useTransition();
  }, he.version = "19.3.1", he;
}
var t0;
function Rg() {
  return t0 || (t0 = 1, _d.exports = PE()), _d.exports;
}
var Rd = { exports: {} }, Et = {};
/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var n0;
function BE() {
  if (n0) return Et;
  n0 = 1;
  var n = Rg();
  function i(b) {
    var v = "https://react.dev/errors/" + b;
    if (1 < arguments.length) {
      v += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var S = 2; S < arguments.length; S++)
        v += "&args[]=" + encodeURIComponent(arguments[S]);
    }
    return "Minified React error #" + b + "; visit " + v + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  function a() {
  }
  var r = {
    d: {
      f: a,
      r: function() {
        throw Error(i(522));
      },
      D: a,
      C: a,
      L: a,
      m: a,
      X: a,
      S: a,
      M: a
    },
    p: 0,
    findDOMNode: null
  }, c = Symbol.for("react.portal"), f = Symbol.for("react.recoverable"), d = Symbol.for("react.optimistic_key");
  function g(b, v, S) {
    var w = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return {
      $$typeof: c,
      key: w == null ? null : w === d ? d : "" + w,
      children: b,
      containerInfo: v,
      implementation: S
    };
  }
  var p = n.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
  function y(b, v) {
    if (b === "font") return "";
    if (typeof v == "string")
      return v === "use-credentials" ? v : "";
  }
  return Et.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = r, Et.browser = function(b) {
    return { $$typeof: f, _reason: b };
  }, Et.createPortal = function(b, v) {
    var S = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
    if (!v || v.nodeType !== 1 && v.nodeType !== 9 && v.nodeType !== 11)
      throw Error(i(299));
    return g(b, v, null, S);
  }, Et.flushSync = function(b) {
    var v = p.T, S = r.p;
    try {
      if (p.T = null, r.p = 2, b) return b();
    } finally {
      p.T = v, r.p = S, r.d.f();
    }
  }, Et.preconnect = function(b, v) {
    typeof b == "string" && (v ? (v = v.crossOrigin, v = typeof v == "string" ? v === "use-credentials" ? v : "" : void 0) : v = null, r.d.C(b, v));
  }, Et.prefetchDNS = function(b) {
    typeof b == "string" && r.d.D(b);
  }, Et.preinit = function(b, v) {
    if (typeof b == "string" && v && typeof v.as == "string") {
      var S = v.as, w = y(S, v.crossOrigin), _ = typeof v.integrity == "string" ? v.integrity : void 0, E = typeof v.fetchPriority == "string" ? v.fetchPriority : void 0;
      S === "style" ? r.d.S(
        b,
        typeof v.precedence == "string" ? v.precedence : void 0,
        {
          crossOrigin: w,
          integrity: _,
          fetchPriority: E
        }
      ) : S === "script" && r.d.X(b, {
        crossOrigin: w,
        integrity: _,
        fetchPriority: E,
        nonce: typeof v.nonce == "string" ? v.nonce : void 0
      });
    }
  }, Et.preinitModule = function(b, v) {
    if (typeof b == "string")
      if (typeof v == "object" && v !== null) {
        if (v.as == null || v.as === "script") {
          var S = y(
            v.as,
            v.crossOrigin
          );
          r.d.M(b, {
            crossOrigin: S,
            integrity: typeof v.integrity == "string" ? v.integrity : void 0,
            nonce: typeof v.nonce == "string" ? v.nonce : void 0,
            fetchPriority: typeof v.fetchPriority == "string" ? v.fetchPriority : void 0
          });
        }
      } else v == null && r.d.M(b);
  }, Et.preload = function(b, v) {
    if (typeof b == "string" && typeof v == "object" && v !== null && typeof v.as == "string") {
      var S = v.as, w = y(S, v.crossOrigin);
      r.d.L(b, S, {
        crossOrigin: w,
        integrity: typeof v.integrity == "string" ? v.integrity : void 0,
        nonce: typeof v.nonce == "string" ? v.nonce : void 0,
        type: typeof v.type == "string" ? v.type : void 0,
        fetchPriority: typeof v.fetchPriority == "string" ? v.fetchPriority : void 0,
        referrerPolicy: typeof v.referrerPolicy == "string" ? v.referrerPolicy : void 0,
        imageSrcSet: typeof v.imageSrcSet == "string" ? v.imageSrcSet : void 0,
        imageSizes: typeof v.imageSizes == "string" ? v.imageSizes : void 0,
        media: typeof v.media == "string" ? v.media : void 0
      });
    }
  }, Et.preloadModule = function(b, v) {
    if (typeof b == "string")
      if (v) {
        var S = y(v.as, v.crossOrigin);
        r.d.m(b, {
          as: typeof v.as == "string" && v.as !== "script" ? v.as : void 0,
          crossOrigin: S,
          integrity: typeof v.integrity == "string" ? v.integrity : void 0,
          nonce: typeof v.nonce == "string" ? v.nonce : void 0,
          fetchPriority: typeof v.fetchPriority == "string" ? v.fetchPriority : void 0
        });
      } else r.d.m(b);
  }, Et.requestFormReset = function(b) {
    r.d.r(b);
  }, Et.unstable_batchedUpdates = function(b, v) {
    return b(v);
  }, Et.useFormState = function(b, v, S) {
    return p.H.useFormState(b, v, S);
  }, Et.useFormStatus = function() {
    return p.H.useHostTransitionStatus();
  }, Et.version = "19.3.1", Et;
}
var l0;
function aS() {
  if (l0) return Rd.exports;
  l0 = 1;
  function n() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n);
      } catch (i) {
        console.error(i);
      }
  }
  return n(), Rd.exports = BE(), Rd.exports;
}
/**
 * @license React
 * react-dom-client.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var i0;
function IE() {
  if (i0) return er;
  i0 = 1;
  var n = VE(), i = Rg(), a = aS();
  function r(e) {
    var t = "https://react.dev/errors/" + e;
    if (1 < arguments.length) {
      t += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var l = 2; l < arguments.length; l++)
        t += "&args[]=" + encodeURIComponent(arguments[l]);
    }
    return "Minified React error #" + e + "; visit " + t + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  function c(e) {
    return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11);
  }
  function f(e) {
    for (var t = e, l = t; l && !l.alternate; )
      t = l, (t.flags & 4098) !== 0 && (e = t.return), l = t.return;
    for (; t.return; ) t = t.return;
    return t.tag === 3 ? e : null;
  }
  function d(e) {
    if (e.tag === 13) {
      var t = e.memoizedState;
      if (t === null && (e = e.alternate, e !== null && (t = e.memoizedState)), t !== null) return t.dehydrated;
    }
    return null;
  }
  function g(e) {
    if (e.tag === 31) {
      var t = e.memoizedState;
      if (t === null && (e = e.alternate, e !== null && (t = e.memoizedState)), t !== null) return t.dehydrated;
    }
    return null;
  }
  function p(e) {
    if (f(e) !== e)
      throw Error(r(188));
  }
  function y(e) {
    var t = e.alternate;
    if (!t) {
      if (t = f(e), t === null) throw Error(r(188));
      return t !== e ? null : e;
    }
    for (var l = e, o = t; ; ) {
      var u = l.return;
      if (u === null) break;
      var s = u.alternate;
      if (s === null) {
        if (o = u.return, o !== null) {
          l = o;
          continue;
        }
        break;
      }
      if (u.child === s.child) {
        for (s = u.child; s; ) {
          if (s === l) return p(u), e;
          if (s === o) return p(u), t;
          s = s.sibling;
        }
        throw Error(r(188));
      }
      if (l.return !== o.return) l = u, o = s;
      else {
        for (var m = !1, C = u.child; C; ) {
          if (C === l) {
            m = !0, l = u, o = s;
            break;
          }
          if (C === o) {
            m = !0, o = u, l = s;
            break;
          }
          C = C.sibling;
        }
        if (!m) {
          for (C = s.child; C; ) {
            if (C === l) {
              m = !0, l = s, o = u;
              break;
            }
            if (C === o) {
              m = !0, o = s, l = u;
              break;
            }
            C = C.sibling;
          }
          if (!m) throw Error(r(189));
        }
      }
      if (l.alternate !== o) throw Error(r(190));
    }
    if (l.tag !== 3) throw Error(r(188));
    return l.stateNode.current === l ? e : t;
  }
  function b(e) {
    var t = e.tag;
    if (t === 5 || t === 26 || t === 27 || t === 6) return e;
    for (e = e.child; e !== null; ) {
      if (t = b(e), t !== null) return t;
      e = e.sibling;
    }
    return null;
  }
  function v(e, t, l, o, u, s) {
    for (; e !== null; ) {
      if ((e.tag === 5 || e.tag === 27 || e.tag === 6) && l(e, o, u, s) || (e.tag !== 22 || e.memoizedState === null) && (t || e.tag !== 5 && e.tag !== 27) && v(
        e.child,
        t,
        l,
        o,
        u,
        s
      ))
        return !0;
      e = e.sibling;
    }
    return !1;
  }
  function S(e) {
    for (e = e.return; e !== null; ) {
      if (e.tag === 3 || e.tag === 5 || e.tag === 27) return e;
      e = e.return;
    }
    return null;
  }
  function w(e) {
    var t = !1;
    for (e = e.return; e !== null && (e.tag === 4 && (t = !0), !(e.tag === 3 || e.tag === 5 || e.tag === 27)); )
      e = e.return;
    return t;
  }
  function _(e) {
    var t = [null, null], l = S(e);
    return l === null || E(
      t,
      e,
      l.child,
      { foundSelf: !1 }
    ), t;
  }
  function E(e, t, l, o) {
    for (; l !== null; ) {
      if (l === t) o.foundSelf = !0;
      else if (l.tag === 5 || l.tag === 27 || l.tag === 6) {
        if (o.foundSelf) return e[1] = l, !0;
        e[0] = l;
      } else if ((l.tag !== 22 || l.memoizedState === null) && E(
        e,
        t,
        l.child,
        o
      ))
        return !0;
      l = l.sibling;
    }
    return !1;
  }
  function R(e) {
    switch (e.tag) {
      case 5:
      case 27:
      case 6:
        return e.stateNode;
      case 3:
        return e.stateNode.containerInfo;
      default:
        throw Error(r(559));
    }
  }
  var T = null, B = null;
  function U(e, t, l) {
    return e === l ? !0 : e === t ? (T = e, !0) : !1;
  }
  function z(e, t, l) {
    return e === l ? (B = e, !1) : e === t ? (B !== null && (T = e), !0) : !1;
  }
  function M(e) {
    if (e === null) return null;
    do
      e = e === null ? null : e.return;
    while (e && e.tag !== 5 && e.tag !== 27 && e.tag !== 3);
    return e || null;
  }
  function $(e, t, l) {
    for (var o = 0, u = e; u; u = l(u)) o++;
    u = 0;
    for (var s = t; s; s = l(s)) u++;
    for (; 0 < o - u; ) e = l(e), o--;
    for (; 0 < u - o; ) t = l(t), u--;
    for (; o--; ) {
      if (e === t || t !== null && e === t.alternate)
        return e;
      e = l(e), t = l(t);
    }
    return null;
  }
  var H = Object.assign, G = Symbol.for("react.element"), k = Symbol.for("react.transitional.element"), J = Symbol.for("react.portal"), Z = Symbol.for("react.fragment"), Q = Symbol.for("react.strict_mode"), se = Symbol.for("react.profiler"), ge = Symbol.for("react.consumer"), de = Symbol.for("react.context"), Y = Symbol.for("react.forward_ref"), le = Symbol.for("react.suspense"), K = Symbol.for("react.suspense_list"), ue = Symbol.for("react.memo"), ne = Symbol.for("react.lazy"), Se = Symbol.for("react.activity"), Le = Symbol.for("react.legacy_hidden"), Ye = Symbol.for("react.memo_cache_sentinel"), D = Symbol.for("react.view_transition"), X = Symbol.for("react.recoverable"), ie = Symbol.iterator;
  function oe(e) {
    return e === null || typeof e != "object" ? null : (e = ie && e[ie] || e["@@iterator"], typeof e == "function" ? e : null);
  }
  var xe = Symbol.for("react.client.reference");
  function be(e) {
    if (e == null) return null;
    if (typeof e == "function")
      return e.$$typeof === xe ? null : e.displayName || e.name || null;
    if (typeof e == "string") return e;
    switch (e) {
      case Z:
        return "Fragment";
      case se:
        return "Profiler";
      case Q:
        return "StrictMode";
      case le:
        return "Suspense";
      case K:
        return "SuspenseList";
      case Se:
        return "Activity";
      case D:
        return "ViewTransition";
    }
    if (typeof e == "object")
      switch (e.$$typeof) {
        case J:
          return "Portal";
        case de:
          return e.displayName || "Context";
        case ge:
          return (e._context.displayName || "Context") + ".Consumer";
        case Y:
          var t = e.render;
          return e = e.displayName, e || (e = t.displayName || t.name || "", e = e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef"), e;
        case ue:
          return t = e.displayName || null, t !== null ? t : be(e.type) || "Memo";
        case ne:
          t = e._payload, e = e._init;
          try {
            return be(e(t));
          } catch {
          }
      }
    return null;
  }
  var te = Array.isArray, W = i.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, ae = a.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, ye = {
    pending: !1,
    data: null,
    method: null,
    action: null
  }, _e = [], Oe = -1;
  function dt(e) {
    return { current: e };
  }
  function Xe(e) {
    0 > Oe || (e.current = _e[Oe], _e[Oe] = null, Oe--);
  }
  function Me(e, t) {
    Oe++, _e[Oe] = e.current, e.current = t;
  }
  var tn = dt(null), xi = dt(null), An = dt(null), ll = dt(null);
  function dr(e, t) {
    switch (Me(An, t), Me(xi, e), Me(tn, null), t.nodeType) {
      case 9:
      case 11:
        e = (e = t.documentElement) && (e = e.namespaceURI) ? ny(e) : 0;
        break;
      default:
        if (e = t.tagName, t = t.namespaceURI)
          t = ny(t), e = ly(t, e);
        else
          switch (e) {
            case "svg":
              e = 1;
              break;
            case "math":
              e = 2;
              break;
            default:
              e = 0;
          }
    }
    Xe(tn), Me(tn, e);
  }
  function no() {
    Xe(tn), Xe(xi), Xe(An);
  }
  function Vc(e) {
    var t = e.memoizedState;
    t !== null && (qo._currentValue = t.memoizedState, Me(ll, e)), t = tn.current;
    var l = ly(t, e.type);
    t !== l && (Me(xi, e), Me(tn, l));
  }
  function gr(e) {
    xi.current === e && (Xe(tn), Xe(xi)), ll.current === e && (Xe(ll), qo._currentValue = ye);
  }
  var Pc, wp;
  function Hl(e) {
    if (Pc === void 0)
      try {
        throw Error();
      } catch (l) {
        var t = l.stack.trim().match(/\n( *(at )?)/);
        Pc = t && t[1] || "", wp = -1 < l.stack.indexOf(`
    at`) ? " (<anonymous>)" : -1 < l.stack.indexOf("@") ? "@unknown:0:0" : "";
      }
    return `
` + Pc + e + wp;
  }
  var Bc = !1;
  function Ic(e, t) {
    if (!e || Bc) return "";
    Bc = !0;
    var l = Error.prepareStackTrace;
    Error.prepareStackTrace = void 0;
    try {
      var o = {
        DetermineComponentFrameRoot: function() {
          try {
            if (t) {
              var F = function() {
                throw Error();
              };
              if (Object.defineProperty(F.prototype, "props", {
                set: function() {
                  throw Error();
                }
              }), typeof Reflect == "object" && Reflect.construct) {
                try {
                  Reflect.construct(F, []);
                } catch (ee) {
                  var N = ee;
                }
                Reflect.construct(e, [], F);
              } else {
                try {
                  F.call();
                } catch (ee) {
                  N = ee;
                }
                F = !1;
                try {
                  var P = Object.getOwnPropertyDescriptor(
                    e.prototype,
                    "props"
                  );
                  Object.defineProperty(e.prototype, "props", {
                    configurable: !0,
                    set: function() {
                      throw Error();
                    }
                  }), F = !0, new e();
                } finally {
                  F && (P !== void 0 ? Object.defineProperty(e.prototype, "props", P) : delete e.prototype.props);
                }
              }
            } else {
              try {
                throw Error();
              } catch (ee) {
                N = ee;
              }
              (F = e()) && typeof F.catch == "function" && F.catch(function() {
              });
            }
          } catch (ee) {
            if (ee && N && typeof ee.stack == "string")
              return [ee.stack, N.stack];
          }
          return [null, null];
        }
      };
      o.DetermineComponentFrameRoot.displayName = "DetermineComponentFrameRoot";
      var u = Object.getOwnPropertyDescriptor(
        o.DetermineComponentFrameRoot,
        "name"
      );
      u && u.configurable && Object.defineProperty(
        o.DetermineComponentFrameRoot,
        "name",
        { value: "DetermineComponentFrameRoot" }
      );
      var s = o.DetermineComponentFrameRoot(), m = s[0], C = s[1];
      if (m && C) {
        var O = m.split(`
`), L = C.split(`
`);
        for (u = o = 0; o < O.length && !O[o].includes("DetermineComponentFrameRoot"); )
          o++;
        for (; u < L.length && !L[u].includes(
          "DetermineComponentFrameRoot"
        ); )
          u++;
        if (o === O.length || u === L.length)
          for (o = O.length - 1, u = L.length - 1; 1 <= o && 0 <= u && O[o] !== L[u]; )
            u--;
        for (; 1 <= o && 0 <= u; o--, u--)
          if (O[o] !== L[u]) {
            if (o !== 1 || u !== 1)
              do
                if (o--, u--, 0 > u || O[o] !== L[u]) {
                  var I = `
` + O[o].replace(" at new ", " at ");
                  return e.displayName && I.includes("<anonymous>") && (I = I.replace("<anonymous>", e.displayName)), I;
                }
              while (1 <= o && 0 <= u);
            break;
          }
      }
    } finally {
      Bc = !1, Error.prepareStackTrace = l;
    }
    return (l = e ? e.displayName || e.name : "") ? Hl(l) : "";
  }
  function VC(e, t) {
    switch (e.tag) {
      case 26:
      case 27:
      case 5:
        return Hl(e.type);
      case 16:
        return Hl("Lazy");
      case 13:
        return e.child !== t && t !== null ? Hl("Suspense Fallback") : Hl("Suspense");
      case 19:
        return Hl("SuspenseList");
      case 0:
      case 15:
        return Ic(e.type, !1);
      case 11:
        return Ic(e.type.render, !1);
      case 1:
        return Ic(e.type, !0);
      case 31:
        return Hl("Activity");
      case 30:
        return Hl("ViewTransition");
      default:
        return "";
    }
  }
  function Ep(e) {
    try {
      var t = "", l = null;
      do
        t += VC(e, l), l = e, e = e.return;
      while (e);
      return t;
    } catch (o) {
      return `
Error generating stack: ` + o.message + `
` + o.stack;
    }
  }
  var Gc = Object.prototype.hasOwnProperty, qc = n.unstable_scheduleCallback, Fc = n.unstable_cancelCallback, PC = n.unstable_shouldYield, BC = n.unstable_requestPaint, It = n.unstable_now, IC = n.unstable_getCurrentPriorityLevel, _p = n.unstable_ImmediatePriority, Rp = n.unstable_UserBlockingPriority, pr = n.unstable_NormalPriority, GC = n.unstable_LowPriority, Tp = n.unstable_IdlePriority, qC = n.log, FC = n.unstable_setDisableYieldValue, aa = null, Gt = null;
  function Ul(e) {
    if (typeof qC == "function" && FC(e), Gt && typeof Gt.setStrictMode == "function")
      try {
        Gt.setStrictMode(aa, e);
      } catch {
      }
  }
  var qt = Math.clz32 ? Math.clz32 : KC, YC = Math.log, XC = Math.LN2;
  function KC(e) {
    return e >>>= 0, e === 0 ? 32 : 31 - (YC(e) / XC | 0) | 0;
  }
  var mr = 256, vr = 262144, hr = 4194304;
  function bi(e) {
    var t = e & 42;
    if (t !== 0) return t;
    switch (e & -e) {
      case 1:
        return 1;
      case 2:
        return 2;
      case 4:
        return 4;
      case 8:
        return 8;
      case 16:
        return 16;
      case 32:
        return 32;
      case 64:
        return 64;
      case 128:
        return 128;
      case 256:
      case 512:
      case 1024:
      case 2048:
      case 4096:
      case 8192:
      case 16384:
      case 32768:
      case 65536:
      case 131072:
        return e & -e;
      case 262144:
      case 524288:
      case 1048576:
      case 2097152:
        return e & 3932160;
      case 4194304:
      case 8388608:
      case 16777216:
      case 33554432:
        return e & 62914560;
      case 67108864:
        return 67108864;
      case 134217728:
        return 134217728;
      case 268435456:
        return 268435456;
      case 536870912:
        return 536870912;
      case 1073741824:
        return 0;
      default:
        return e;
    }
  }
  function yr(e, t, l) {
    var o = e.pendingLanes;
    if (o === 0) return 0;
    var u = 0, s = e.suspendedLanes, m = e.pingedLanes;
    e = e.warmLanes;
    var C = o & 134217727;
    return C !== 0 ? (o = C & ~s, o !== 0 ? u = bi(o) : (m &= C, m !== 0 ? u = bi(m) : l || (l = C & ~e, l !== 0 && (u = bi(l))))) : (C = o & ~s, C !== 0 ? u = bi(C) : m !== 0 ? u = bi(m) : l || (l = o & ~e, l !== 0 && (u = bi(l)))), u === 0 ? 0 : t !== 0 && t !== u && (t & s) === 0 && (s = u & -u, l = t & -t, s >= l || s === 32 && (l & 4194048) !== 0) ? t : u;
  }
  function ra(e, t) {
    return (e.pendingLanes & ~(e.suspendedLanes & ~e.pingedLanes) & t) === 0;
  }
  function Op(e, t) {
    (t & 8) !== 0 && (t |= t & 32);
    var l = e.entangledLanes;
    if (l !== 0)
      for (e = e.entanglements, l &= t; 0 < l; ) {
        var o = 31 - qt(l), u = 1 << o;
        t |= e[o], l &= ~u;
      }
    return t;
  }
  function QC(e, t) {
    switch (e) {
      case 1:
      case 2:
      case 4:
      case 8:
      case 64:
        return t + 250;
      case 16:
      case 32:
      case 128:
      case 256:
      case 512:
      case 1024:
      case 2048:
      case 4096:
      case 8192:
      case 16384:
      case 32768:
      case 65536:
      case 131072:
      case 262144:
      case 524288:
      case 1048576:
      case 2097152:
        return t + 5e3;
      case 4194304:
      case 8388608:
      case 16777216:
      case 33554432:
        return -1;
      case 67108864:
      case 134217728:
      case 268435456:
      case 536870912:
      case 1073741824:
        return -1;
      default:
        return -1;
    }
  }
  function Ap() {
    var e = hr;
    return hr <<= 1, (hr & 62914560) === 0 && (hr = 4194304), e;
  }
  function Yc(e) {
    for (var t = [], l = 0; 31 > l; l++) t.push(e);
    return t;
  }
  function ua(e, t) {
    e.pendingLanes |= t, t !== 268435456 && (e.suspendedLanes = 0, e.pingedLanes = 0, e.warmLanes = 0);
  }
  function ZC(e, t, l, o, u, s) {
    var m = e.pendingLanes;
    e.pendingLanes = l, e.suspendedLanes = 0, e.pingedLanes = 0, e.warmLanes = 0, e.expiredLanes &= l, e.entangledLanes &= l, e.errorRecoveryDisabledLanes &= l, e.shellSuspendCounter = 0;
    var C = e.entanglements, O = e.expirationTimes, L = e.hiddenUpdates;
    for (l = m & ~l; 0 < l; ) {
      var I = 31 - qt(l), F = 1 << I;
      C[I] = 0, O[I] = -1;
      var N = L[I];
      if (N !== null)
        for (L[I] = null, I = 0; I < N.length; I++) {
          var P = N[I];
          P !== null && (P.lane &= -536870913);
        }
      l &= ~F;
    }
    o !== 0 && Dp(e, o, 0), s !== 0 && u === 0 && e.tag !== 0 && (e.suspendedLanes |= s & ~(m & ~t));
  }
  function Dp(e, t, l) {
    e.pendingLanes |= t, e.suspendedLanes &= ~t;
    var o = 31 - qt(t);
    e.entangledLanes |= t, e.entanglements[o] = e.entanglements[o] | 1073741824 | l & 261930;
  }
  function Np(e, t) {
    var l = e.entangledLanes |= t;
    for (e = e.entanglements; l; ) {
      var o = 31 - qt(l), u = 1 << o;
      u & t | e[o] & t && (e[o] |= t), l &= ~u;
    }
  }
  function Mp(e, t) {
    var l = t & -t;
    return l = (l & 42) !== 0 ? 1 : Xc(l), (l & (e.suspendedLanes | t)) !== 0 ? 0 : l;
  }
  function Xc(e) {
    switch (e) {
      case 2:
        e = 1;
        break;
      case 8:
        e = 4;
        break;
      case 32:
        e = 16;
        break;
      case 256:
      case 512:
      case 1024:
      case 2048:
      case 4096:
      case 8192:
      case 16384:
      case 32768:
      case 65536:
      case 131072:
      case 262144:
      case 524288:
      case 1048576:
      case 2097152:
      case 4194304:
      case 8388608:
      case 16777216:
      case 33554432:
        e = 128;
        break;
      case 268435456:
        e = 134217728;
        break;
      default:
        e = 0;
    }
    return e;
  }
  function Kc(e) {
    return e &= -e, 2 < e ? 8 < e ? (e & 134217727) !== 0 ? 32 : 268435456 : 8 : 2;
  }
  function zp() {
    var e = ae.p;
    return e !== 0 ? e : (e = window.event, e === void 0 ? 32 : Py(e.type));
  }
  function jp(e, t) {
    var l = ae.p;
    try {
      return ae.p = e, t();
    } finally {
      ae.p = l;
    }
  }
  var il = Math.random().toString(36).slice(2), ht = "__reactFiber$" + il, Mt = "__reactProps$" + il, lo = "__reactContainer$" + il, Lp = "__reactEvents$" + il, kC = "__reactListeners$" + il, JC = "__reactHandles$" + il, Hp = "__reactResources$" + il, ca = "__reactMarker$" + il, Sr = "__reactLoad$" + il;
  function xr(e) {
    delete e[ht], delete e[Mt], delete e[kC], delete e[JC];
  }
  function Ci(e) {
    var t;
    if (t = e[ht]) return t;
    for (var l = e.parentNode; l; ) {
      if (t = l[lo] || l[ht]) {
        if (l = t.alternate, t.child !== null || l !== null && l.child !== null)
          for (e = xy(e); e !== null; ) {
            if (l = e[ht]) return l;
            e = xy(e);
          }
        return t;
      }
      e = l, l = e.parentNode;
    }
    return null;
  }
  function io(e) {
    if (e = e[ht] || e[lo]) {
      var t = e.tag;
      if (t === 5 || t === 6 || t === 13 || t === 31 || t === 26 || t === 27 || t === 3)
        return e;
    }
    return null;
  }
  function sa(e) {
    var t = e.tag;
    if (t === 5 || t === 26 || t === 27 || t === 6) return e.stateNode;
    throw Error(r(33));
  }
  function oo(e) {
    var t = e[Hp];
    return t || (t = e[Hp] = { hoistableStyles: /* @__PURE__ */ new Map(), hoistableScripts: /* @__PURE__ */ new Map() }), t;
  }
  function gt(e) {
    e[ca] = !0;
  }
  function Up(e) {
    e[Sr] = void 0;
  }
  var $p = /* @__PURE__ */ new Set(), Vp = {};
  function wi(e, t) {
    ao(e, t), ao(e + "Capture", t);
  }
  function ao(e, t) {
    for (Vp[e] = t, e = 0; e < t.length; e++)
      $p.add(t[e]);
  }
  var WC = RegExp(
    "^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"
  ), Pp = {}, Bp = {};
  function e1(e) {
    return Gc.call(Bp, e) ? !0 : Gc.call(Pp, e) ? !1 : WC.test(e) ? Bp[e] = !0 : (Pp[e] = !0, !1);
  }
  var ze = !1;
  function Ip() {
    var e = ze;
    return ze = !1, e;
  }
  function br(e, t, l) {
    if (e1(t))
      if (l === null) e.removeAttribute(t);
      else {
        switch (typeof l) {
          case "undefined":
          case "function":
          case "symbol":
            e.removeAttribute(t);
            return;
          case "boolean":
            var o = t.toLowerCase().slice(0, 5);
            if (o !== "data-" && o !== "aria-") {
              e.removeAttribute(t);
              return;
            }
        }
        e.setAttribute(t, l);
      }
  }
  function Cr(e, t, l) {
    if (l === null) e.removeAttribute(t);
    else {
      switch (typeof l) {
        case "undefined":
        case "function":
        case "symbol":
        case "boolean":
          e.removeAttribute(t);
          return;
      }
      e.setAttribute(t, l);
    }
  }
  function ol(e, t, l, o) {
    if (o === null) e.removeAttribute(l);
    else {
      switch (typeof o) {
        case "undefined":
        case "function":
        case "symbol":
        case "boolean":
          e.removeAttribute(l);
          return;
      }
      e.setAttributeNS(t, l, o);
    }
  }
  function Ft(e) {
    switch (typeof e) {
      case "bigint":
      case "boolean":
      case "number":
      case "string":
      case "undefined":
        return e;
      case "object":
        return e;
      default:
        return "";
    }
  }
  function Gp(e) {
    var t = e.type;
    return (e = e.nodeName) && e.toLowerCase() === "input" && (t === "checkbox" || t === "radio");
  }
  function t1(e, t, l) {
    var o = Object.getOwnPropertyDescriptor(
      e.constructor.prototype,
      t
    );
    if (!e.hasOwnProperty(t) && typeof o < "u" && typeof o.get == "function" && typeof o.set == "function") {
      var u = o.get, s = o.set;
      return Object.defineProperty(e, t, {
        configurable: !0,
        get: function() {
          return u.call(this);
        },
        set: function(m) {
          l = "" + m, s.call(this, m);
        }
      }), Object.defineProperty(e, t, {
        enumerable: o.enumerable
      }), {
        getValue: function() {
          return l;
        },
        setValue: function(m) {
          l = "" + m;
        },
        stopTracking: function() {
          e._valueTracker = null, delete e[t];
        }
      };
    }
  }
  function Qc(e) {
    if (!e._valueTracker) {
      var t = Gp(e) ? "checked" : "value";
      e._valueTracker = t1(
        e,
        t,
        "" + e[t]
      );
    }
  }
  function qp(e) {
    if (!e) return !1;
    var t = e._valueTracker;
    if (!t) return !0;
    var l = t.getValue(), o = "";
    return e && (o = Gp(e) ? e.checked ? "true" : "false" : e.value), e = o, e !== l ? (t.setValue(e), !0) : !1;
  }
  var n1 = /[\n"\\]/g;
  function nn(e) {
    return e.replace(
      n1,
      function(t) {
        return "\\" + t.charCodeAt(0).toString(16) + " ";
      }
    );
  }
  function Zc(e, t, l, o, u, s, m, C) {
    e.name = "", m != null && typeof m != "function" && typeof m != "symbol" && typeof m != "boolean" ? e.type = m : e.removeAttribute("type"), t != null ? m === "number" ? (t === 0 && e.value === "" || e.value != t) && (e.value = "" + Ft(t)) : e.value !== "" + Ft(t) && (e.value = "" + Ft(t)) : m !== "submit" && m !== "reset" || e.removeAttribute("value"), t != null ? m === "number" && e.value == t ? kc(e, Ft(e.value)) : kc(e, Ft(t)) : l != null ? kc(e, Ft(l)) : o != null && e.removeAttribute("value"), u == null && s != null && (e.defaultChecked = !!s), u != null && (e.checked = u && typeof u != "function" && typeof u != "symbol"), C != null && typeof C != "function" && typeof C != "symbol" && typeof C != "boolean" ? e.name = "" + Ft(C) : e.removeAttribute("name");
  }
  function Fp(e, t, l, o, u, s, m, C) {
    if (s != null && typeof s != "function" && typeof s != "symbol" && typeof s != "boolean" && (e.type = s), t != null || l != null) {
      if (!(s !== "submit" && s !== "reset" || t != null)) {
        Qc(e);
        return;
      }
      l = l != null ? "" + Ft(l) : "", t = t != null ? "" + Ft(t) : l, C || t === e.value || (e.value = t), e.defaultValue = t;
    }
    o = o ?? u, o = typeof o != "function" && typeof o != "symbol" && !!o, e.checked = C ? e.checked : !!o, e.defaultChecked = !!o, m != null && typeof m != "function" && typeof m != "symbol" && typeof m != "boolean" && (e.name = m), Qc(e);
  }
  function kc(e, t) {
    e.defaultValue !== "" + t && (e.defaultValue = "" + t);
  }
  function ro(e, t, l, o) {
    if (e = e.options, t) {
      t = {};
      for (var u = 0; u < l.length; u++)
        t["$" + l[u]] = !0;
      for (l = 0; l < e.length; l++)
        u = t.hasOwnProperty("$" + e[l].value), e[l].selected !== u && (e[l].selected = u), u && o && (e[l].defaultSelected = !0);
    } else {
      for (l = "" + Ft(l), t = null, u = 0; u < e.length; u++) {
        if (e[u].value === l) {
          e[u].selected = !0, o && (e[u].defaultSelected = !0);
          return;
        }
        t !== null || e[u].disabled || (t = e[u]);
      }
      t !== null && (t.selected = !0);
    }
  }
  function Yp(e, t, l) {
    if (t != null && (t = "" + Ft(t), t !== e.value && (e.value = t), l == null)) {
      e.defaultValue !== t && (e.defaultValue = t);
      return;
    }
    e.defaultValue = l != null ? "" + Ft(l) : "";
  }
  function Xp(e, t, l, o) {
    if (t == null) {
      if (o != null) {
        if (l != null) throw Error(r(92));
        if (te(o)) {
          if (1 < o.length) throw Error(r(93));
          o = o[0];
        }
        l = o;
      }
      l == null && (l = ""), t = l;
    }
    l = Ft(t), e.defaultValue = l, o = e.textContent, o === l && o !== "" && o !== null && (e.value = o), Qc(e);
  }
  function uo(e, t) {
    if (t) {
      var l = e.firstChild;
      if (l && l === e.lastChild && l.nodeType === 3) {
        l.nodeValue = t;
        return;
      }
    }
    e.textContent = t;
  }
  var l1 = new Set(
    "animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(
      " "
    )
  );
  function Kp(e, t, l) {
    var o = t.indexOf("--") === 0;
    l == null || typeof l == "boolean" || l === "" ? o ? e.setProperty(t, "") : t === "float" ? e.cssFloat = "" : e[t] = "" : o ? e.setProperty(t, l) : typeof l != "number" || l === 0 || l1.has(t) ? t === "float" ? e.cssFloat = l : e[t] = ("" + l).trim() : e[t] = l + "px";
  }
  function Qp(e, t, l) {
    if (t != null && typeof t != "object")
      throw Error(r(62));
    if (e = e.style, l != null) {
      for (var o in l)
        !l.hasOwnProperty(o) || t != null && t.hasOwnProperty(o) || (o.indexOf("--") === 0 ? e.setProperty(o, "") : o === "float" ? e.cssFloat = "" : e[o] = "", ze = !0);
      for (var u in t)
        o = t[u], t.hasOwnProperty(u) && l[u] !== o && (Kp(e, u, o), ze = !0);
    } else
      for (var s in t)
        t.hasOwnProperty(s) && Kp(e, s, t[s]);
  }
  function Jc(e) {
    if (e.indexOf("-") === -1) return !1;
    switch (e) {
      case "annotation-xml":
      case "color-profile":
      case "font-face":
      case "font-face-src":
      case "font-face-uri":
      case "font-face-format":
      case "font-face-name":
      case "missing-glyph":
        return !1;
      default:
        return !0;
    }
  }
  var i1 = /* @__PURE__ */ new Map([
    ["acceptCharset", "accept-charset"],
    ["htmlFor", "for"],
    ["httpEquiv", "http-equiv"],
    ["crossOrigin", "crossorigin"],
    ["accentHeight", "accent-height"],
    ["alignmentBaseline", "alignment-baseline"],
    ["arabicForm", "arabic-form"],
    ["baselineShift", "baseline-shift"],
    ["capHeight", "cap-height"],
    ["clipPath", "clip-path"],
    ["clipRule", "clip-rule"],
    ["colorInterpolation", "color-interpolation"],
    ["colorInterpolationFilters", "color-interpolation-filters"],
    ["colorProfile", "color-profile"],
    ["colorRendering", "color-rendering"],
    ["dominantBaseline", "dominant-baseline"],
    ["enableBackground", "enable-background"],
    ["fillOpacity", "fill-opacity"],
    ["fillRule", "fill-rule"],
    ["floodColor", "flood-color"],
    ["floodOpacity", "flood-opacity"],
    ["fontFamily", "font-family"],
    ["fontSize", "font-size"],
    ["fontSizeAdjust", "font-size-adjust"],
    ["fontStretch", "font-stretch"],
    ["fontStyle", "font-style"],
    ["fontVariant", "font-variant"],
    ["fontWeight", "font-weight"],
    ["glyphName", "glyph-name"],
    ["glyphOrientationHorizontal", "glyph-orientation-horizontal"],
    ["glyphOrientationVertical", "glyph-orientation-vertical"],
    ["horizAdvX", "horiz-adv-x"],
    ["horizOriginX", "horiz-origin-x"],
    ["imageRendering", "image-rendering"],
    ["letterSpacing", "letter-spacing"],
    ["lightingColor", "lighting-color"],
    ["markerEnd", "marker-end"],
    ["markerMid", "marker-mid"],
    ["markerStart", "marker-start"],
    ["maskType", "mask-type"],
    ["overlinePosition", "overline-position"],
    ["overlineThickness", "overline-thickness"],
    ["paintOrder", "paint-order"],
    ["panose-1", "panose-1"],
    ["pointerEvents", "pointer-events"],
    ["renderingIntent", "rendering-intent"],
    ["shapeRendering", "shape-rendering"],
    ["stopColor", "stop-color"],
    ["stopOpacity", "stop-opacity"],
    ["strikethroughPosition", "strikethrough-position"],
    ["strikethroughThickness", "strikethrough-thickness"],
    ["strokeDasharray", "stroke-dasharray"],
    ["strokeDashoffset", "stroke-dashoffset"],
    ["strokeLinecap", "stroke-linecap"],
    ["strokeLinejoin", "stroke-linejoin"],
    ["strokeMiterlimit", "stroke-miterlimit"],
    ["strokeOpacity", "stroke-opacity"],
    ["strokeWidth", "stroke-width"],
    ["textAnchor", "text-anchor"],
    ["textDecoration", "text-decoration"],
    ["textRendering", "text-rendering"],
    ["transformOrigin", "transform-origin"],
    ["underlinePosition", "underline-position"],
    ["underlineThickness", "underline-thickness"],
    ["unicodeBidi", "unicode-bidi"],
    ["unicodeRange", "unicode-range"],
    ["unitsPerEm", "units-per-em"],
    ["vAlphabetic", "v-alphabetic"],
    ["vHanging", "v-hanging"],
    ["vIdeographic", "v-ideographic"],
    ["vMathematical", "v-mathematical"],
    ["vectorEffect", "vector-effect"],
    ["vertAdvY", "vert-adv-y"],
    ["vertOriginX", "vert-origin-x"],
    ["vertOriginY", "vert-origin-y"],
    ["wordSpacing", "word-spacing"],
    ["writingMode", "writing-mode"],
    ["xmlnsXlink", "xmlns:xlink"],
    ["xHeight", "x-height"]
  ]), o1 = /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;
  function wr(e) {
    return o1.test("" + e) ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')" : e;
  }
  function Dn() {
  }
  var Wc = null;
  function es(e) {
    return e = e.target || e.srcElement || window, e.correspondingUseElement && (e = e.correspondingUseElement), e.nodeType === 3 ? e.parentNode : e;
  }
  var co = null, so = null;
  function Zp(e) {
    var t = io(e);
    if (t && (e = t.stateNode)) {
      var l = e[Mt] || null;
      e: switch (e = t.stateNode, t.type) {
        case "input":
          if (Zc(
            e,
            l.value,
            l.defaultValue,
            l.defaultValue,
            l.checked,
            l.defaultChecked,
            l.type,
            l.name
          ), t = l.name, l.type === "radio" && t != null) {
            for (l = e; l.parentNode; ) l = l.parentNode;
            for (l = l.querySelectorAll(
              'input[name="' + nn(
                "" + t
              ) + '"][type="radio"]'
            ), t = 0; t < l.length; t++) {
              var o = l[t];
              if (o !== e && o.form === e.form) {
                var u = o[Mt] || null;
                if (!u) throw Error(r(90));
                Zc(
                  o,
                  u.value,
                  u.defaultValue,
                  u.defaultValue,
                  u.checked,
                  u.defaultChecked,
                  u.type,
                  u.name
                );
              }
            }
            for (t = 0; t < l.length; t++)
              o = l[t], o.form === e.form && qp(o);
          }
          break e;
        case "textarea":
          Yp(e, l.value, l.defaultValue);
          break e;
        case "select":
          t = l.value, t != null && ro(e, !!l.multiple, t, !1);
      }
    }
  }
  var ts = !1;
  function kp(e, t, l) {
    if (ts) return e(t, l);
    ts = !0;
    try {
      var o = e(t);
      return o;
    } finally {
      if (ts = !1, (co !== null || so !== null) && (wu(), co && (t = co, e = so, so = co = null, Zp(t), e)))
        for (t = 0; t < e.length; t++) Zp(e[t]);
    }
  }
  function fa(e, t) {
    var l = e.stateNode;
    if (l === null) return null;
    var o = l[Mt] || null;
    if (o === null) return null;
    l = o[t];
    e: switch (t) {
      case "onClick":
      case "onClickCapture":
      case "onDoubleClick":
      case "onDoubleClickCapture":
      case "onMouseDown":
      case "onMouseDownCapture":
      case "onMouseMove":
      case "onMouseMoveCapture":
      case "onMouseUp":
      case "onMouseUpCapture":
      case "onMouseEnter":
        (o = !o.disabled) || (e = e.type, o = !(e === "button" || e === "input" || e === "select" || e === "textarea")), e = !o;
        break e;
      default:
        e = !1;
    }
    if (e) return null;
    if (l && typeof l != "function")
      throw Error(
        r(231, t, typeof l)
      );
    return l;
  }
  var al = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u"), ns = !1;
  if (al)
    try {
      var da = {};
      Object.defineProperty(da, "passive", {
        get: function() {
          ns = !0;
        }
      }), window.addEventListener("test", da, da), window.removeEventListener("test", da, da);
    } catch {
      ns = !1;
    }
  var $l = null, ls = null, Er = null;
  function Jp() {
    if (Er) return Er;
    var e, t = ls, l = t.length, o, u = "value" in $l ? $l.value : $l.textContent, s = u.length;
    for (e = 0; e < l && t[e] === u[e]; e++) ;
    var m = l - e;
    for (o = 1; o <= m && t[l - o] === u[s - o]; o++) ;
    return Er = u.slice(e, 1 < o ? 1 - o : void 0);
  }
  function _r(e) {
    var t = e.keyCode;
    return "charCode" in e ? (e = e.charCode, e === 0 && t === 13 && (e = 13)) : e = t, e === 10 && (e = 13), 32 <= e || e === 13 ? e : 0;
  }
  function Rr() {
    return !0;
  }
  function Wp() {
    return !1;
  }
  function Ot(e) {
    function t(l, o, u, s, m) {
      this._reactName = l, this._targetInst = u, this.type = o, this.nativeEvent = s, this.target = m, this.currentTarget = null;
      for (var C in e)
        e.hasOwnProperty(C) && (l = e[C], this[C] = l ? l(s) : s[C]);
      return this.isDefaultPrevented = (s.defaultPrevented != null ? s.defaultPrevented : s.returnValue === !1) ? Rr : Wp, this.isPropagationStopped = Wp, this;
    }
    return H(t.prototype, {
      preventDefault: function() {
        this.defaultPrevented = !0;
        var l = this.nativeEvent;
        l && (l.preventDefault ? l.preventDefault() : typeof l.returnValue != "unknown" && (l.returnValue = !1), this.isDefaultPrevented = Rr);
      },
      stopPropagation: function() {
        var l = this.nativeEvent;
        l && (l.stopPropagation ? l.stopPropagation() : typeof l.cancelBubble != "unknown" && (l.cancelBubble = !0), this.isPropagationStopped = Rr);
      },
      persist: function() {
      },
      isPersistent: Rr
    }), t;
  }
  var Vl = {
    eventPhase: 0,
    bubbles: 0,
    cancelable: 0,
    timeStamp: function(e) {
      return e.timeStamp || Date.now();
    },
    defaultPrevented: 0,
    isTrusted: 0
  }, Tr = Ot(Vl), ga = H({}, Vl, { view: 0, detail: 0 }), a1 = Ot(ga), is, os, pa, Or = H({}, ga, {
    screenX: 0,
    screenY: 0,
    clientX: 0,
    clientY: 0,
    pageX: 0,
    pageY: 0,
    ctrlKey: 0,
    shiftKey: 0,
    altKey: 0,
    metaKey: 0,
    getModifierState: rs,
    button: 0,
    buttons: 0,
    relatedTarget: function(e) {
      return e.relatedTarget === void 0 ? e.fromElement === e.srcElement ? e.toElement : e.fromElement : e.relatedTarget;
    },
    movementX: function(e) {
      return "movementX" in e ? e.movementX : (e !== pa && (pa && e.type === "mousemove" ? (is = e.screenX - pa.screenX, os = e.screenY - pa.screenY) : os = is = 0, pa = e), is);
    },
    movementY: function(e) {
      return "movementY" in e ? e.movementY : os;
    }
  }), em = Ot(Or), r1 = H({}, Or, { dataTransfer: 0 }), u1 = Ot(r1), c1 = H({}, ga, { relatedTarget: 0 }), as = Ot(c1), s1 = H({}, Vl, {
    animationName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), f1 = Ot(s1), d1 = H({}, Vl, {
    clipboardData: function(e) {
      return "clipboardData" in e ? e.clipboardData : window.clipboardData;
    }
  }), g1 = Ot(d1), p1 = H({}, Vl, { data: 0 }), tm = Ot(p1), m1 = {
    Esc: "Escape",
    Spacebar: " ",
    Left: "ArrowLeft",
    Up: "ArrowUp",
    Right: "ArrowRight",
    Down: "ArrowDown",
    Del: "Delete",
    Win: "OS",
    Menu: "ContextMenu",
    Apps: "ContextMenu",
    Scroll: "ScrollLock",
    MozPrintableKey: "Unidentified"
  }, v1 = {
    8: "Backspace",
    9: "Tab",
    12: "Clear",
    13: "Enter",
    16: "Shift",
    17: "Control",
    18: "Alt",
    19: "Pause",
    20: "CapsLock",
    27: "Escape",
    32: " ",
    33: "PageUp",
    34: "PageDown",
    35: "End",
    36: "Home",
    37: "ArrowLeft",
    38: "ArrowUp",
    39: "ArrowRight",
    40: "ArrowDown",
    45: "Insert",
    46: "Delete",
    112: "F1",
    113: "F2",
    114: "F3",
    115: "F4",
    116: "F5",
    117: "F6",
    118: "F7",
    119: "F8",
    120: "F9",
    121: "F10",
    122: "F11",
    123: "F12",
    144: "NumLock",
    145: "ScrollLock",
    224: "Meta"
  }, h1 = {
    Alt: "altKey",
    Control: "ctrlKey",
    Meta: "metaKey",
    Shift: "shiftKey"
  };
  function y1(e) {
    var t = this.nativeEvent;
    return t.getModifierState ? t.getModifierState(e) : (e = h1[e]) ? !!t[e] : !1;
  }
  function rs() {
    return y1;
  }
  var S1 = H({}, ga, {
    key: function(e) {
      if (e.key) {
        var t = m1[e.key] || e.key;
        if (t !== "Unidentified") return t;
      }
      return e.type === "keypress" ? (e = _r(e), e === 13 ? "Enter" : String.fromCharCode(e)) : e.type === "keydown" || e.type === "keyup" ? v1[e.keyCode] || "Unidentified" : "";
    },
    code: 0,
    location: 0,
    ctrlKey: 0,
    shiftKey: 0,
    altKey: 0,
    metaKey: 0,
    repeat: 0,
    locale: 0,
    getModifierState: rs,
    charCode: function(e) {
      return e.type === "keypress" ? _r(e) : 0;
    },
    keyCode: function(e) {
      return e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
    },
    which: function(e) {
      return e.type === "keypress" ? _r(e) : e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
    }
  }), x1 = Ot(S1), b1 = H({}, Or, {
    pointerId: 0,
    width: 0,
    height: 0,
    pressure: 0,
    tangentialPressure: 0,
    tiltX: 0,
    tiltY: 0,
    twist: 0,
    pointerType: 0,
    isPrimary: 0
  }), nm = Ot(b1), C1 = H({}, Vl, { submitter: 0 }), w1 = Ot(C1), E1 = H({}, ga, {
    touches: 0,
    targetTouches: 0,
    changedTouches: 0,
    altKey: 0,
    metaKey: 0,
    ctrlKey: 0,
    shiftKey: 0,
    getModifierState: rs
  }), _1 = Ot(E1), R1 = H({}, Vl, {
    propertyName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), T1 = Ot(R1), O1 = H({}, Or, {
    deltaX: function(e) {
      return "deltaX" in e ? e.deltaX : "wheelDeltaX" in e ? -e.wheelDeltaX : 0;
    },
    deltaY: function(e) {
      return "deltaY" in e ? e.deltaY : "wheelDeltaY" in e ? -e.wheelDeltaY : "wheelDelta" in e ? -e.wheelDelta : 0;
    },
    deltaZ: 0,
    deltaMode: 0
  }), A1 = Ot(O1), D1 = H({}, Vl, {
    newState: 0,
    oldState: 0,
    source: 0
  }), N1 = Ot(D1), M1 = [9, 13, 27, 32], us = al && "CompositionEvent" in window, ma = null;
  al && "documentMode" in document && (ma = document.documentMode);
  var z1 = al && "TextEvent" in window && !ma, lm = al && (!us || ma && 8 < ma && 11 >= ma), im = " ", om = !1;
  function am(e, t) {
    switch (e) {
      case "keyup":
        return M1.indexOf(t.keyCode) !== -1;
      case "keydown":
        return t.keyCode !== 229;
      case "keypress":
      case "mousedown":
      case "focusout":
        return !0;
      default:
        return !1;
    }
  }
  function rm(e) {
    return e = e.detail, typeof e == "object" && "data" in e ? e.data : null;
  }
  var fo = !1;
  function j1(e, t) {
    switch (e) {
      case "compositionend":
        return rm(t);
      case "keypress":
        return t.which !== 32 ? null : (om = !0, im);
      case "textInput":
        return e = t.data, e === im && om ? null : e;
      default:
        return null;
    }
  }
  function L1(e, t) {
    if (fo)
      return e === "compositionend" || !us && am(e, t) ? (e = Jp(), Er = ls = $l = null, fo = !1, e) : null;
    switch (e) {
      case "paste":
        return null;
      case "keypress":
        if (!(t.ctrlKey || t.altKey || t.metaKey) || t.ctrlKey && t.altKey) {
          if (t.char && 1 < t.char.length)
            return t.char;
          if (t.which) return String.fromCharCode(t.which);
        }
        return null;
      case "compositionend":
        return lm && t.locale !== "ko" ? null : t.data;
      default:
        return null;
    }
  }
  var H1 = {
    color: !0,
    date: !0,
    datetime: !0,
    "datetime-local": !0,
    email: !0,
    month: !0,
    number: !0,
    password: !0,
    range: !0,
    search: !0,
    tel: !0,
    text: !0,
    time: !0,
    url: !0,
    week: !0
  };
  function um(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return t === "input" ? !!H1[e.type] : t === "textarea";
  }
  function cm(e, t, l, o) {
    co ? so ? so.push(o) : so = [o] : co = o, t = Au(t, "onChange"), 0 < t.length && (l = new Tr(
      "onChange",
      "change",
      null,
      l,
      o
    ), e.push({ event: l, listeners: t }));
  }
  var va = null, ha = null;
  function U1(e) {
    Zh(e, 0);
  }
  function Ar(e) {
    var t = sa(e);
    if (qp(t)) return e;
  }
  function sm(e, t) {
    if (e === "change") return t;
  }
  var fm = !1;
  if (al) {
    var cs;
    if (al) {
      var ss = "oninput" in document;
      if (!ss) {
        var dm = document.createElement("div");
        dm.setAttribute("oninput", "return;"), ss = typeof dm.oninput == "function";
      }
      cs = ss;
    } else cs = !1;
    fm = cs && (!document.documentMode || 9 < document.documentMode);
  }
  function gm() {
    va && (va.detachEvent("onpropertychange", pm), ha = va = null);
  }
  function pm(e) {
    if (e.propertyName === "value" && Ar(ha)) {
      var t = [];
      cm(
        t,
        ha,
        e,
        es(e)
      ), kp(U1, t);
    }
  }
  function $1(e, t, l) {
    e === "focusin" ? (gm(), va = t, ha = l, va.attachEvent("onpropertychange", pm)) : e === "focusout" && gm();
  }
  function V1(e) {
    if (e === "selectionchange" || e === "keyup" || e === "keydown")
      return Ar(ha);
  }
  function P1(e, t) {
    if (e === "click") return Ar(t);
  }
  function B1(e, t) {
    if (e === "input" || e === "change")
      return Ar(t);
  }
  function I1(e, t) {
    return e === t && (e !== 0 || 1 / e === 1 / t) || e !== e && t !== t;
  }
  var Yt = typeof Object.is == "function" ? Object.is : I1;
  function ya(e, t) {
    if (Yt(e, t)) return !0;
    if (typeof e != "object" || e === null || typeof t != "object" || t === null)
      return !1;
    var l = Object.keys(e), o = Object.keys(t);
    if (l.length !== o.length) return !1;
    for (o = 0; o < l.length; o++) {
      var u = l[o];
      if (!Gc.call(t, u) || !Yt(e[u], t[u]))
        return !1;
    }
    return !0;
  }
  function fs(e) {
    if (e = e || (typeof document < "u" ? document : void 0), typeof e > "u") return null;
    try {
      return e.activeElement || e.body;
    } catch {
      return e.body;
    }
  }
  function mm(e) {
    for (; e && e.firstChild; ) e = e.firstChild;
    return e;
  }
  function vm(e, t) {
    var l = mm(e);
    e = 0;
    for (var o; l; ) {
      if (l.nodeType === 3) {
        if (o = e + l.textContent.length, e <= t && o >= t)
          return { node: l, offset: t - e };
        e = o;
      }
      e: {
        for (; l; ) {
          if (l.nextSibling) {
            l = l.nextSibling;
            break e;
          }
          l = l.parentNode;
        }
        l = void 0;
      }
      l = mm(l);
    }
  }
  function hm(e, t) {
    return e && t ? e === t ? !0 : e && e.nodeType === 3 ? !1 : t && t.nodeType === 3 ? hm(e, t.parentNode) : "contains" in e ? e.contains(t) : e.compareDocumentPosition ? !!(e.compareDocumentPosition(t) & 16) : !1 : !1;
  }
  function ym(e) {
    e = e != null && e.ownerDocument != null && e.ownerDocument.defaultView != null ? e.ownerDocument.defaultView : window;
    for (var t = fs(e.document); t instanceof e.HTMLIFrameElement; ) {
      try {
        var l = typeof t.contentWindow.location.href == "string";
      } catch {
        l = !1;
      }
      if (l) e = t.contentWindow;
      else break;
      t = fs(e.document);
    }
    return t;
  }
  function ds(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return t && (t === "input" && (e.type === "text" || e.type === "search" || e.type === "tel" || e.type === "url" || e.type === "password") || t === "textarea" || e.contentEditable === "true");
  }
  var G1 = al && "documentMode" in document && 11 >= document.documentMode, go = null, gs = null, Sa = null, ps = !1;
  function Sm(e, t, l) {
    var o = l.window === l ? l.document : l.nodeType === 9 ? l : l.ownerDocument;
    ps || go == null || go !== fs(o) || (o = go, "selectionStart" in o && ds(o) ? o = { start: o.selectionStart, end: o.selectionEnd } : (o = (o.ownerDocument && o.ownerDocument.defaultView || window).getSelection(), o = {
      anchorNode: o.anchorNode,
      anchorOffset: o.anchorOffset,
      focusNode: o.focusNode,
      focusOffset: o.focusOffset
    }), Sa && ya(Sa, o) || (Sa = o, o = Au(gs, "onSelect"), 0 < o.length && (t = new Tr(
      "onSelect",
      "select",
      null,
      t,
      l
    ), e.push({ event: t, listeners: o }), t.target = go)));
  }
  function Ei(e, t) {
    var l = {};
    return l[e.toLowerCase()] = t.toLowerCase(), l["Webkit" + e] = "webkit" + t, l["Moz" + e] = "moz" + t, l;
  }
  var po = {
    animationend: Ei("Animation", "AnimationEnd"),
    animationiteration: Ei("Animation", "AnimationIteration"),
    animationstart: Ei("Animation", "AnimationStart"),
    transitionrun: Ei("Transition", "TransitionRun"),
    transitionstart: Ei("Transition", "TransitionStart"),
    transitioncancel: Ei("Transition", "TransitionCancel"),
    transitionend: Ei("Transition", "TransitionEnd")
  }, ms = {}, xm = {};
  al && (xm = document.createElement("div").style, "AnimationEvent" in window || (delete po.animationend.animation, delete po.animationiteration.animation, delete po.animationstart.animation), "TransitionEvent" in window || delete po.transitionend.transition);
  function _i(e) {
    if (ms[e]) return ms[e];
    if (!po[e]) return e;
    var t = po[e], l;
    for (l in t)
      if (t.hasOwnProperty(l) && l in xm)
        return ms[e] = t[l];
    return e;
  }
  var bm = _i("animationend"), Cm = _i("animationiteration"), wm = _i("animationstart"), q1 = _i("transitionrun"), F1 = _i("transitionstart"), Y1 = _i("transitioncancel"), Em = _i("transitionend"), _m = /* @__PURE__ */ new Map(), vs = "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(
    " "
  );
  vs.push("scrollEnd");
  function Sn(e, t) {
    _m.set(e, t), wi(t, [e]);
  }
  var X1 = 0;
  function rl(e, t) {
    if (e.name != null && e.name !== "auto") return e.name;
    if (t.autoName !== null) return t.autoName;
    e = wn.identifierPrefix;
    var l = X1++;
    return e = "_" + e + "t_" + l.toString(32) + "_", t.autoName = e;
  }
  function Rm(e) {
    if (e == null || typeof e == "string")
      return e;
    var t = null, l = jo;
    if (l !== null)
      for (var o = 0; o < l.length; o++) {
        var u = e[l[o]];
        if (u != null) {
          if (u === "none") return "none";
          t = t == null ? u : t + (" " + u);
        }
      }
    return t ?? e.default;
  }
  function ul(e, t) {
    return e = Rm(e), t = Rm(t), t == null ? e === "auto" ? null : e : t === "auto" ? null : t;
  }
  var Dr = typeof reportError == "function" ? reportError : function(e) {
    if (typeof window == "object" && typeof window.ErrorEvent == "function") {
      var t = new window.ErrorEvent("error", {
        bubbles: !0,
        cancelable: !0,
        message: typeof e == "object" && e !== null && typeof e.message == "string" ? String(e.message) : String(e),
        error: e
      });
      if (!window.dispatchEvent(t)) return;
    } else if (typeof process == "object" && typeof process.emit == "function") {
      process.emit("uncaughtException", e);
      return;
    }
    console.error(e);
  }, ln = [], mo = 0, hs = 0;
  function Nr() {
    for (var e = mo, t = hs = mo = 0; t < e; ) {
      var l = ln[t];
      ln[t++] = null;
      var o = ln[t];
      ln[t++] = null;
      var u = ln[t];
      ln[t++] = null;
      var s = ln[t];
      if (ln[t++] = null, o !== null && u !== null) {
        var m = o.pending;
        m === null ? u.next = u : (u.next = m.next, m.next = u), o.pending = u;
      }
      s !== 0 && Tm(l, u, s);
    }
  }
  function Mr(e, t, l, o) {
    ln[mo++] = e, ln[mo++] = t, ln[mo++] = l, ln[mo++] = o, hs |= o, e.lanes |= o, e = e.alternate, e !== null && (e.lanes |= o);
  }
  function ys(e, t, l, o) {
    return Mr(e, t, l, o), zr(e);
  }
  function Ri(e, t) {
    return Mr(e, null, null, t), zr(e);
  }
  function Tm(e, t, l) {
    e.lanes |= l;
    var o = e.alternate;
    o !== null && (o.lanes |= l);
    for (var u = !1, s = e.return; s !== null; )
      s.childLanes |= l, o = s.alternate, o !== null && (o.childLanes |= l), s.tag === 22 && (e = s.stateNode, e === null || e._visibility & 1 || (u = !0)), e = s, s = s.return;
    return e.tag === 3 ? (s = e.stateNode, u && t !== null && (u = 31 - qt(l), e = s.hiddenUpdates, o = e[u], o === null ? e[u] = [t] : o.push(t), t.lane = l | 536870912), s) : null;
  }
  function zr(e) {
    if (50 < Ba)
      throw Ba = 0, Cu = null, Error(r(185));
    for (var t = e.return; t !== null; )
      e = t, t = e.return;
    return e.tag === 3 ? e.stateNode : null;
  }
  var vo = {};
  function K1(e, t, l, o) {
    this.tag = e, this.key = l, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.refCleanup = this.ref = null, this.pendingProps = t, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = o, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
  }
  function zt(e, t, l, o) {
    return new K1(e, t, l, o);
  }
  function Ss(e) {
    return e = e.prototype, !(!e || !e.isReactComponent);
  }
  function cl(e, t) {
    var l = e.alternate;
    return l === null ? (l = zt(
      e.tag,
      t,
      e.key,
      e.mode
    ), l.elementType = e.elementType, l.type = e.type, l.stateNode = e.stateNode, l.alternate = e, e.alternate = l) : (l.pendingProps = t, l.type = e.type, l.flags = 0, l.subtreeFlags = 0, l.deletions = null), l.flags = e.flags & 1206910976, l.childLanes = e.childLanes, l.lanes = e.lanes, l.child = e.child, l.memoizedProps = e.memoizedProps, l.memoizedState = e.memoizedState, l.updateQueue = e.updateQueue, t = e.dependencies, l.dependencies = t === null ? null : { lanes: t.lanes, firstContext: t.firstContext }, l.sibling = e.sibling, l.index = e.index, l.ref = e.ref, l.refCleanup = e.refCleanup, l;
  }
  function Om(e, t) {
    e.flags &= 1206910978;
    var l = e.alternate;
    return l === null ? (e.childLanes = 0, e.lanes = t, e.child = null, e.subtreeFlags = 0, e.memoizedProps = null, e.memoizedState = null, e.updateQueue = null, e.dependencies = null, e.stateNode = null) : (e.childLanes = l.childLanes, e.lanes = l.lanes, e.child = l.child, e.subtreeFlags = 0, e.deletions = null, e.memoizedProps = l.memoizedProps, e.memoizedState = l.memoizedState, e.updateQueue = l.updateQueue, e.type = l.type, t = l.dependencies, e.dependencies = t === null ? null : {
      lanes: t.lanes,
      firstContext: t.firstContext
    }), e;
  }
  function jr(e, t, l, o, u, s) {
    var m = 0;
    if (o = e, typeof o == "function") Ss(o) && (m = 1);
    else if (typeof o == "string")
      m = CE(
        e,
        l,
        tn.current
      ) ? 26 : e === "html" || e === "head" || e === "body" ? 27 : 5;
    else
      e: switch (o) {
        case Se:
          return e = zt(31, l, t, u), e.elementType = Se, e.lanes = s, e;
        case Z:
          return Ti(l.children, u, s, t);
        case Q:
          m = 8, u |= 24;
          break;
        case se:
          return e = zt(12, l, t, u | 2), e.elementType = se, e.lanes = s, e;
        case le:
          return e = zt(13, l, t, u), e.elementType = le, e.lanes = s, e;
        case K:
          return e = zt(19, l, t, u), e.elementType = K, e.lanes = s, e;
        case Le:
        case D:
          return e = u | 32, e = zt(30, l, t, e), e.elementType = D, e.lanes = s, e.stateNode = {
            autoName: null,
            paired: null,
            clones: null,
            ref: null
          }, e;
        default:
          if (typeof o == "object" && o !== null)
            switch (o.$$typeof) {
              case de:
                m = 10;
                break e;
              case ge:
                m = 9;
                break e;
              case Y:
                m = 11;
                break e;
              case ue:
                m = 14;
                break e;
              case ne:
                m = 16, o = null;
                break e;
            }
          m = 29, l = Error(
            r(130, e === null ? "null" : typeof e, "")
          ), o = null;
      }
    return t = zt(m, l, t, u), t.elementType = e, t.type = o, t.lanes = s, t;
  }
  function Ti(e, t, l, o) {
    return e = zt(7, e, o, t), e.lanes = l, e;
  }
  function xs(e, t, l) {
    return e = zt(6, e, null, t), e.lanes = l, e;
  }
  function Am(e) {
    var t = zt(18, null, null, 0);
    return t.stateNode = e, t;
  }
  function bs(e, t, l) {
    return t = zt(
      4,
      e.children !== null ? e.children : [],
      e.key,
      t
    ), t.lanes = l, t.stateNode = {
      containerInfo: e.containerInfo,
      pendingChildren: null,
      implementation: e.implementation
    }, t;
  }
  var Dm = /* @__PURE__ */ new WeakMap();
  function on(e, t) {
    if (typeof e == "object" && e !== null) {
      var l = Dm.get(e);
      return l !== void 0 ? l : (t = {
        value: e,
        source: t,
        stack: Ep(t)
      }, Dm.set(e, t), t);
    }
    return {
      value: e,
      source: t,
      stack: Ep(t)
    };
  }
  var ho = [], yo = 0, Lr = null, xa = 0, an = [], rn = 0, Pl = null, Nn = 1, Mn = "";
  function sl(e, t) {
    ho[yo++] = xa, ho[yo++] = Lr, Lr = e, xa = t;
  }
  function Nm(e, t, l) {
    an[rn++] = Nn, an[rn++] = Mn, an[rn++] = Pl, Pl = e;
    var o = Nn;
    e = Mn;
    var u = 32 - qt(o) - 1;
    o &= ~(1 << u), l += 1;
    var s = 32 - qt(t) + u;
    if (30 < s) {
      var m = u - u % 5;
      s = (o & (1 << m) - 1).toString(32), o >>= m, u -= m, Nn = 1 << 32 - qt(t) + u | l << u | o, Mn = s + e;
    } else
      Nn = 1 << s | l << u | o, Mn = e;
  }
  function Hr(e) {
    e.return !== null && (sl(e, 1), Nm(e, 1, 0));
  }
  function Cs(e) {
    for (; e === Lr; )
      Lr = ho[--yo], ho[yo] = null, xa = ho[--yo], ho[yo] = null;
    for (; e === Pl; )
      Pl = an[--rn], an[rn] = null, Mn = an[--rn], an[rn] = null, Nn = an[--rn], an[rn] = null;
  }
  function Mm(e, t) {
    an[rn++] = Nn, an[rn++] = Mn, an[rn++] = Pl, Nn = t.id, Mn = t.overflow, Pl = e;
  }
  var pt = null, qe = null, Ee = !1, Bl = null, un = !1, ws = Error(r(519));
  function Il(e) {
    var t = Error(
      r(
        418,
        1 < arguments.length && arguments[1] !== void 0 && arguments[1] ? "text" : "HTML",
        ""
      )
    );
    throw ba(on(t, e)), ws;
  }
  function zm(e) {
    var t = e.stateNode, l = e.type, o = e.memoizedProps;
    switch (t[ht] = e, t[Mt] = o, l) {
      case "dialog":
        Te("cancel", t), Te("close", t);
        break;
      case "iframe":
      case "object":
      case "embed":
        Te("load", t);
        break;
      case "video":
      case "audio":
        for (l = 0; l < Ga.length; l++)
          Te(Ga[l], t);
        break;
      case "source":
        Te("error", t);
        break;
      case "img":
      case "image":
      case "link":
        Te("error", t), Te("load", t);
        break;
      case "details":
        Te("toggle", t);
        break;
      case "input":
        Te("invalid", t), Fp(
          t,
          o.value,
          o.defaultValue,
          o.checked,
          o.defaultChecked,
          o.type,
          o.name,
          !0
        );
        break;
      case "select":
        Te("invalid", t);
        break;
      case "textarea":
        Te("invalid", t), Xp(t, o.value, o.defaultValue, o.children);
    }
    l = o.children, typeof l != "string" && typeof l != "number" && typeof l != "bigint" || t.textContent === "" + l || o.suppressHydrationWarning === !0 || ey(t.textContent, l) ? (o.popover != null && (Te("beforetoggle", t), Te("toggle", t)), o.onScroll != null && Te("scroll", t), o.onScrollEnd != null && Te("scrollend", t), o.onClick != null && (t.onclick = Dn), t = !0) : t = !1, t || Il(e, !0);
  }
  function Ur(e) {
    for (pt = e.return; pt; )
      switch (pt.tag) {
        case 5:
        case 31:
        case 13:
          un = !1;
          return;
        case 27:
        case 3:
          un = !0;
          return;
        default:
          pt = pt.return;
      }
  }
  function So(e) {
    if (e !== pt) return !1;
    if (!Ee) return Ur(e), Ee = !0, !1;
    var t = e.tag, l;
    if ((l = t !== 3 && t !== 27) && ((l = t === 5) && (l = e.type, l = !(l !== "form" && l !== "button") || ed(e.type, e.memoizedProps)), l = !l), l && qe && Il(e), Ur(e), t === 13) {
      if (e = e.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(r(317));
      qe = Sy(e);
    } else if (t === 31) {
      if (e = e.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(r(317));
      qe = Sy(e);
    } else
      t === 27 ? (t = qe, ii(e.type) ? (e = cd, cd = null, qe = e) : qe = t) : qe = pt ? sn(e.stateNode.nextSibling) : null;
    return !0;
  }
  function Oi() {
    qe = pt = null, Ee = !1;
  }
  function Es() {
    var e = Bl;
    return e !== null && (Ht === null ? Ht = e : Ht.push.apply(
      Ht,
      e
    ), Bl = null), e;
  }
  function ba(e) {
    Bl === null ? Bl = [e] : Bl.push(e);
  }
  var _s = dt(null), Ai = null, fl = null;
  function Gl(e, t, l) {
    Me(_s, t._currentValue), t._currentValue = l;
  }
  function dl(e) {
    e._currentValue = _s.current, Xe(_s);
  }
  function $r(e, t, l) {
    for (; e !== null; ) {
      var o = e.alternate;
      if ((e.childLanes & t) !== t ? (e.childLanes |= t, o !== null && (o.childLanes |= t)) : o !== null && (o.childLanes & t) !== t && (o.childLanes |= t), e === l) break;
      e = e.return;
    }
  }
  function Rs(e, t, l, o) {
    var u = e.child;
    for (u !== null && (u.return = e); u !== null; ) {
      var s = u.dependencies;
      if (s !== null) {
        var m = u.child;
        s = s.firstContext;
        e: for (; s !== null; ) {
          var C = s;
          s = u;
          for (var O = 0; O < t.length; O++)
            if (C.context === t[O]) {
              s.lanes |= l, C = s.alternate, C !== null && (C.lanes |= l), $r(
                s.return,
                l,
                e
              ), o || (m = null);
              break e;
            }
          s = C.next;
        }
      } else if (u.tag === 18) {
        if (m = u.return, m === null) throw Error(r(341));
        m.lanes |= l, s = m.alternate, s !== null && (s.lanes |= l), $r(m, l, e), m = null;
      } else
        u.tag === 13 && u.memoizedState !== null && u.memoizedState.dehydrated === null ? (u.lanes |= l, m = u.alternate, m !== null && (m.lanes |= l), $r(
          u.return,
          l,
          e
        ), m = u.child, m = m !== null ? m.sibling : null) : m = u.child;
      if (m !== null) m.return = u;
      else
        for (m = u; m !== null; ) {
          if (m === e) {
            m = null;
            break;
          }
          if (u = m.sibling, u !== null) {
            u.return = m.return, m = u;
            break;
          }
          m = m.return;
        }
      u = m;
    }
  }
  function Di(e, t, l, o) {
    e = null;
    for (var u = t, s = !1; u !== null; ) {
      if (!s) {
        if ((u.flags & 524288) !== 0) s = !0;
        else if ((u.flags & 262144) !== 0) break;
      }
      if (u.tag === 10) {
        var m = u.alternate;
        if (m === null) throw Error(r(387));
        if (m = m.memoizedProps, m !== null) {
          var C = u.type;
          Yt(u.pendingProps.value, m.value) || (e !== null ? e.push(C) : e = [C]);
        }
      } else if (u === ll.current) {
        if (m = u.alternate, m === null) throw Error(r(387));
        m.memoizedState.memoizedState !== u.memoizedState.memoizedState && (e !== null ? e.push(qo) : e = [qo]);
      }
      u = u.return;
    }
    return e !== null && Rs(
      t,
      e,
      l,
      o
    ), t.flags |= 262144, e !== null;
  }
  function Vr(e) {
    for (e = e.firstContext; e !== null; ) {
      if (!Yt(
        e.context._currentValue,
        e.memoizedValue
      ))
        return !0;
      e = e.next;
    }
    return !1;
  }
  function Ni(e) {
    Ai = e, fl = null, e = e.dependencies, e !== null && (e.firstContext = null);
  }
  function yt(e) {
    return jm(Ai, e);
  }
  function Pr(e, t) {
    return Ai === null && Ni(e), jm(e, t);
  }
  function jm(e, t) {
    var l = t._currentValue;
    if (t = { context: t, memoizedValue: l, next: null }, fl === null) {
      if (e === null) throw Error(r(308));
      fl = t, e.dependencies = { lanes: 0, firstContext: t }, e.flags |= 524288;
    } else fl = fl.next = t;
    return l;
  }
  var Q1 = typeof AbortController < "u" ? AbortController : function() {
    var e = [], t = this.signal = {
      aborted: !1,
      addEventListener: function(l, o) {
        e.push(o);
      }
    };
    this.abort = function() {
      t.aborted = !0, e.forEach(function(l) {
        return l();
      });
    };
  }, Z1 = n.unstable_scheduleCallback, k1 = n.unstable_NormalPriority, lt = {
    $$typeof: de,
    Consumer: null,
    Provider: null,
    _currentValue: null,
    _currentValue2: null,
    _threadCount: 0
  };
  function Ts() {
    return {
      controller: new Q1(),
      data: /* @__PURE__ */ new Map(),
      refCount: 0
    };
  }
  function Ca(e) {
    e.refCount--, e.refCount === 0 && Z1(k1, function() {
      e.controller.abort();
    });
  }
  function Lm(e, t) {
    if ((e.pendingLanes & 4194048) !== 0) {
      var l = e.transitionTypes;
      for (l === null && (l = e.transitionTypes = []), e = 0; e < t.length; e++) {
        var o = t[e];
        l.indexOf(o) === -1 && l.push(o);
      }
    }
  }
  var wa = null;
  function J1(e) {
    var t = e.transitionTypes;
    return e.transitionTypes = null, t;
  }
  var Ea = null, Os = 0, Mi = 0, xo = null;
  function W1(e, t) {
    if (Ea === null) {
      var l = Ea = [];
      Os = 0, Mi = Ff(), xo = {
        status: "pending",
        value: void 0,
        then: function(o) {
          l.push(o);
        }
      };
    }
    return Os++, t.then(Hm, Hm), t;
  }
  function Hm() {
    if (--Os === 0 && (wa = null, Ea !== null)) {
      xo !== null && (xo.status = "fulfilled");
      var e = Ea;
      Ea = null, Mi = 0, xo = null;
      for (var t = 0; t < e.length; t++) (0, e[t])();
    }
  }
  function ew(e, t) {
    var l = [], o = {
      status: "pending",
      value: null,
      reason: null,
      then: function(u) {
        l.push(u);
      }
    };
    return e.then(
      function() {
        o.status = "fulfilled", o.value = t;
        for (var u = 0; u < l.length; u++) (0, l[u])(t);
      },
      function(u) {
        for (o.status = "rejected", o.reason = u, u = 0; u < l.length; u++)
          (0, l[u])(void 0);
      }
    ), o;
  }
  var Um = W.S;
  W.S = function(e, t) {
    if (Ah = It(), typeof t == "object" && t !== null && typeof t.then == "function" && W1(e, t), wa !== null)
      for (var l = $o; l !== null; )
        Lm(l, wa), l = l.next;
    if (l = e.types, l !== null) {
      for (var o = $o; o !== null; )
        Lm(o, l), o = o.next;
      if (Mi !== 0) {
        o = wa, o === null && (o = wa = []);
        for (var u = 0; u < l.length; u++) {
          var s = l[u];
          o.indexOf(s) === -1 && o.push(s);
        }
      }
    }
    Um !== null && Um(e, t);
  };
  var zi = dt(null);
  function As() {
    var e = zi.current;
    return e !== null ? e : Ge.pooledCache;
  }
  function Br(e, t) {
    t === null ? Me(zi, zi.current) : Me(zi, t.pool);
  }
  function $m() {
    var e = As();
    return e === null ? null : { parent: lt._currentValue, pool: e };
  }
  var bo = Error(r(460)), Ds = Error(r(474)), Ir = Error(r(542)), Gr = { then: function() {
  } };
  function Vm(e) {
    return e = e.status, e === "fulfilled" || e === "rejected";
  }
  function Pm(e, t, l) {
    switch (l = e[l], l === void 0 ? e.push(t) : l !== t && (t.then(Dn, Dn), t = l), t.status) {
      case "fulfilled":
        return t.value;
      case "rejected":
        throw e = t.reason, Im(e), e === void 0 && !("reason" in t) ? Error(r(600)) : e;
      default:
        if (typeof t.status == "string") t.then(Dn, Dn);
        else {
          if (e = Ge, e !== null && 100 < e.shellSuspendCounter)
            throw Error(r(482));
          e = t, e.status = "pending", e.then(
            function(o) {
              if (t.status === "pending") {
                var u = t;
                u.status = "fulfilled", u.value = o;
              }
            },
            function(o) {
              if (t.status === "pending") {
                var u = t;
                u.status = "rejected", u.reason = o;
              }
            }
          );
        }
        switch (t.status) {
          case "fulfilled":
            return t.value;
          case "rejected":
            throw e = t.reason, Im(e), e;
        }
        throw Li = t, bo;
    }
  }
  function ji(e) {
    try {
      var t = e._init;
      return t(e._payload);
    } catch (l) {
      throw l !== null && typeof l == "object" && typeof l.then == "function" ? (Li = l, bo) : l;
    }
  }
  var Li = null;
  function Bm() {
    if (Li === null) throw Error(r(459));
    var e = Li;
    return Li = null, e;
  }
  function Im(e) {
    if (e === bo || e === Ir)
      throw Error(r(483));
  }
  var Co = null, _a = 0;
  function qr(e) {
    var t = _a;
    return _a += 1, Co === null && (Co = []), Pm(Co, e, t);
  }
  function ql(e, t) {
    t = t.props.ref, e.ref = t !== void 0 ? t : null;
  }
  function Fr(e, t) {
    throw t.$$typeof === G ? Error(r(525)) : (e = Object.prototype.toString.call(t), Error(
      r(
        31,
        e === "[object Object]" ? "object with keys {" + Object.keys(t).join(", ") + "}" : e
      )
    ));
  }
  function Gm(e) {
    function t(j, A) {
      if (e) {
        var V = j.deletions;
        V === null ? (j.deletions = [A], j.flags |= 16) : V.push(A);
      }
    }
    function l(j, A) {
      if (!e) return null;
      for (; A !== null; )
        t(j, A), A = A.sibling;
      return null;
    }
    function o(j) {
      for (var A = /* @__PURE__ */ new Map(); j !== null; )
        j.key === null ? A.set(j.index, j) : A.set(j.key, j), j = j.sibling;
      return A;
    }
    function u(j, A) {
      return j = cl(j, A), j.index = 0, j.sibling = null, j;
    }
    function s(j, A, V) {
      return j.index = V, e ? (V = j.alternate, V !== null ? (V = V.index, V < A ? (j.flags |= 2, A) : V) : (j.flags |= 134217730, A)) : (j.flags |= 1048576, A);
    }
    function m(j) {
      return e && j.alternate === null && (j.flags |= 134217730), j;
    }
    function C(j, A, V, q) {
      return A === null || A.tag !== 6 ? (A = xs(V, j.mode, q), A.return = j, A) : (A = u(A, V), A.return = j, A);
    }
    function O(j, A, V, q) {
      var re = V.type;
      return re === Z ? (j = I(
        j,
        A,
        V.props.children,
        q,
        V.key
      ), ql(j, V), j) : A !== null && (A.elementType === re || typeof re == "object" && re !== null && re.$$typeof === ne && ji(re) === A.type) ? (A = u(A, V.props), ql(A, V), A.return = j, A) : (A = jr(
        V.type,
        V.key,
        V.props,
        null,
        j.mode,
        q
      ), ql(A, V), A.return = j, A);
    }
    function L(j, A, V, q) {
      return A === null || A.tag !== 4 || A.stateNode.containerInfo !== V.containerInfo || A.stateNode.implementation !== V.implementation ? (A = bs(V, j.mode, q), A.return = j, A) : (A = u(A, V.children || []), A.return = j, A);
    }
    function I(j, A, V, q, re) {
      return A === null || A.tag !== 7 ? (A = Ti(
        V,
        j.mode,
        q,
        re
      ), A.return = j, A) : (A = u(A, V), A.return = j, A);
    }
    function F(j, A, V) {
      if (typeof A == "string" && A !== "" || typeof A == "number" || typeof A == "bigint")
        return A = xs(
          "" + A,
          j.mode,
          V
        ), A.return = j, A;
      if (typeof A == "object" && A !== null) {
        switch (A.$$typeof) {
          case k:
            return V = jr(
              A.type,
              A.key,
              A.props,
              null,
              j.mode,
              V
            ), ql(V, A), V.return = j, V;
          case J:
            return A = bs(
              A,
              j.mode,
              V
            ), A.return = j, A;
          case ne:
            return A = ji(A), F(j, A, V);
        }
        if (te(A) || oe(A))
          return A = Ti(
            A,
            j.mode,
            V,
            null
          ), A.return = j, A;
        if (typeof A.then == "function")
          return F(j, qr(A), V);
        if (A.$$typeof === de)
          return F(
            j,
            Pr(j, A),
            V
          );
        Fr(j, A);
      }
      return null;
    }
    function N(j, A, V, q) {
      var re = A !== null ? A.key : null;
      if (typeof V == "string" && V !== "" || typeof V == "number" || typeof V == "bigint")
        return re !== null ? null : C(j, A, "" + V, q);
      if (typeof V == "object" && V !== null) {
        switch (V.$$typeof) {
          case k:
            return V.key === re ? O(j, A, V, q) : null;
          case J:
            return V.key === re ? L(j, A, V, q) : null;
          case ne:
            return V = ji(V), N(j, A, V, q);
        }
        if (te(V) || oe(V))
          return re !== null ? null : I(j, A, V, q, null);
        if (typeof V.then == "function")
          return N(
            j,
            A,
            qr(V),
            q
          );
        if (V.$$typeof === de)
          return N(
            j,
            A,
            Pr(j, V),
            q
          );
        Fr(j, V);
      }
      return null;
    }
    function P(j, A, V, q, re) {
      if (typeof q == "string" && q !== "" || typeof q == "number" || typeof q == "bigint")
        return j = j.get(V) || null, C(A, j, "" + q, re);
      if (typeof q == "object" && q !== null) {
        switch (q.$$typeof) {
          case k:
            return j = j.get(
              q.key === null ? V : q.key
            ) || null, O(A, j, q, re);
          case J:
            return j = j.get(
              q.key === null ? V : q.key
            ) || null, L(A, j, q, re);
          case ne:
            return q = ji(q), P(
              j,
              A,
              V,
              q,
              re
            );
        }
        if (te(q) || oe(q))
          return j = j.get(V) || null, I(A, j, q, re, null);
        if (typeof q.then == "function")
          return P(
            j,
            A,
            V,
            qr(q),
            re
          );
        if (q.$$typeof === de)
          return P(
            j,
            A,
            V,
            Pr(A, q),
            re
          );
        Fr(A, q);
      }
      return null;
    }
    function ee(j, A, V, q) {
      for (var re = null, De = null, fe = A, pe = A = 0, at = null; fe !== null && pe < V.length; pe++) {
        fe.index > pe ? (at = fe, fe = null) : at = fe.sibling;
        var Ne = N(
          j,
          fe,
          V[pe],
          q
        );
        if (Ne === null) {
          fe === null && (fe = at);
          break;
        }
        e && fe && Ne.alternate === null && t(j, fe), A = s(Ne, A, pe), De === null ? re = Ne : De.sibling = Ne, De = Ne, fe = at;
      }
      if (pe === V.length)
        return l(j, fe), Ee && sl(j, pe), re;
      if (fe === null) {
        for (; pe < V.length; pe++)
          fe = F(j, V[pe], q), fe !== null && (A = s(
            fe,
            A,
            pe
          ), De === null ? re = fe : De.sibling = fe, De = fe);
        return Ee && sl(j, pe), re;
      }
      for (fe = o(fe); pe < V.length; pe++)
        at = P(
          fe,
          j,
          pe,
          V[pe],
          q
        ), at !== null && (e && (Ne = at.alternate, Ne !== null && fe.delete(Ne.key === null ? pe : Ne.key)), A = s(
          at,
          A,
          pe
        ), De === null ? re = at : De.sibling = at, De = at);
      return e && fe.forEach(function(ci) {
        return t(j, ci);
      }), Ee && sl(j, pe), re;
    }
    function ce(j, A, V, q) {
      if (V == null) throw Error(r(151));
      for (var re = null, De = null, fe = A, pe = A = 0, at = null, Ne = V.next(); fe !== null && !Ne.done; pe++, Ne = V.next()) {
        fe.index > pe ? (at = fe, fe = null) : at = fe.sibling;
        var ci = N(j, fe, Ne.value, q);
        if (ci === null) {
          fe === null && (fe = at);
          break;
        }
        e && fe && ci.alternate === null && t(j, fe), A = s(ci, A, pe), De === null ? re = ci : De.sibling = ci, De = ci, fe = at;
      }
      if (Ne.done)
        return l(j, fe), Ee && sl(j, pe), re;
      if (fe === null) {
        for (; !Ne.done; pe++, Ne = V.next())
          Ne = F(j, Ne.value, q), Ne !== null && (A = s(Ne, A, pe), De === null ? re = Ne : De.sibling = Ne, De = Ne);
        return Ee && sl(j, pe), re;
      }
      for (fe = o(fe); !Ne.done; pe++, Ne = V.next())
        Ne = P(fe, j, pe, Ne.value, q), Ne !== null && (e && (at = Ne.alternate, at !== null && fe.delete(
          at.key === null ? pe : at.key
        )), A = s(Ne, A, pe), De === null ? re = Ne : De.sibling = Ne, De = Ne);
      return e && fe.forEach(function(jE) {
        return t(j, jE);
      }), Ee && sl(j, pe), re;
    }
    function we(j, A, V, q) {
      if (typeof V == "object" && V !== null && V.type === Z && V.key === null && V.props.ref === void 0 && (V = V.props.children), typeof V == "object" && V !== null) {
        switch (V.$$typeof) {
          case k:
            e: {
              for (var re = V.key; A !== null; ) {
                if (A.key === re) {
                  if (re = V.type, re === Z) {
                    if (A.tag === 7) {
                      l(
                        j,
                        A.sibling
                      ), q = u(
                        A,
                        V.props.children
                      ), ql(q, V), q.return = j, j = q;
                      break e;
                    }
                  } else if (A.elementType === re || typeof re == "object" && re !== null && re.$$typeof === ne && ji(re) === A.type) {
                    l(
                      j,
                      A.sibling
                    ), q = u(A, V.props), ql(q, V), q.return = j, j = q;
                    break e;
                  }
                  l(j, A);
                  break;
                } else t(j, A);
                A = A.sibling;
              }
              V.type === Z ? (q = Ti(
                V.props.children,
                j.mode,
                q,
                V.key
              ), ql(q, V), q.return = j, j = q) : (q = jr(
                V.type,
                V.key,
                V.props,
                null,
                j.mode,
                q
              ), ql(q, V), q.return = j, j = q);
            }
            return m(j);
          case J:
            e: {
              for (re = V.key; A !== null; ) {
                if (A.key === re)
                  if (A.tag === 4 && A.stateNode.containerInfo === V.containerInfo && A.stateNode.implementation === V.implementation) {
                    l(
                      j,
                      A.sibling
                    ), q = u(A, V.children || []), q.return = j, j = q;
                    break e;
                  } else {
                    l(j, A);
                    break;
                  }
                else t(j, A);
                A = A.sibling;
              }
              q = bs(V, j.mode, q), q.return = j, j = q;
            }
            return m(j);
          case ne:
            return V = ji(V), we(
              j,
              A,
              V,
              q
            );
        }
        if (te(V))
          return ee(
            j,
            A,
            V,
            q
          );
        if (oe(V)) {
          if (re = oe(V), typeof re != "function") throw Error(r(150));
          return V = re.call(V), ce(
            j,
            A,
            V,
            q
          );
        }
        if (typeof V.then == "function")
          return we(
            j,
            A,
            qr(V),
            q
          );
        if (V.$$typeof === de)
          return we(
            j,
            A,
            Pr(j, V),
            q
          );
        Fr(j, V);
      }
      return typeof V == "string" && V !== "" || typeof V == "number" || typeof V == "bigint" ? (V = "" + V, A !== null && A.tag === 6 ? (l(j, A.sibling), q = u(A, V), q.return = j, j = q) : (l(j, A), q = xs(V, j.mode, q), q.return = j, j = q), m(j)) : l(j, A);
    }
    return function(j, A, V, q) {
      try {
        _a = 0;
        var re = we(
          j,
          A,
          V,
          q
        );
        return Co = null, re;
      } catch (fe) {
        if (fe === bo || fe === Ir) throw fe;
        var De = zt(29, fe, null, j.mode);
        return De.lanes = q, De.return = j, De;
      } finally {
      }
    };
  }
  var Hi = Gm(!0), qm = Gm(!1), Fl = !1;
  function Ns(e) {
    e.updateQueue = {
      baseState: e.memoizedState,
      firstBaseUpdate: null,
      lastBaseUpdate: null,
      shared: { pending: null, lanes: 0, hiddenCallbacks: null },
      callbacks: null
    };
  }
  function Ms(e, t) {
    e = e.updateQueue, t.updateQueue === e && (t.updateQueue = {
      baseState: e.baseState,
      firstBaseUpdate: e.firstBaseUpdate,
      lastBaseUpdate: e.lastBaseUpdate,
      shared: e.shared,
      callbacks: null
    });
  }
  function Yl(e) {
    return { lane: e, tag: 0, payload: null, callback: null, next: null };
  }
  function Xl(e, t, l) {
    var o = e.updateQueue;
    if (o === null) return null;
    if (o = o.shared, (je & 2) !== 0) {
      var u = o.pending;
      return u === null ? t.next = t : (t.next = u.next, u.next = t), o.pending = t, t = zr(e), Tm(e, null, l), t;
    }
    return Mr(e, o, t, l), zr(e);
  }
  function Ra(e, t, l) {
    if (t = t.updateQueue, t !== null && (t = t.shared, (l & 4194048) !== 0)) {
      var o = t.lanes;
      o &= e.pendingLanes, l |= o, t.lanes = l, Np(e, l);
    }
  }
  function zs(e, t) {
    var l = e.updateQueue, o = e.alternate;
    if (o !== null && (o = o.updateQueue, l === o)) {
      var u = null, s = null;
      if (l = l.firstBaseUpdate, l !== null) {
        do {
          var m = {
            lane: l.lane,
            tag: l.tag,
            payload: l.payload,
            callback: null,
            next: null
          };
          s === null ? u = s = m : s = s.next = m, l = l.next;
        } while (l !== null);
        s === null ? u = s = t : s = s.next = t;
      } else u = s = t;
      l = {
        baseState: o.baseState,
        firstBaseUpdate: u,
        lastBaseUpdate: s,
        shared: o.shared,
        callbacks: o.callbacks
      }, e.updateQueue = l;
      return;
    }
    e = l.lastBaseUpdate, e === null ? l.firstBaseUpdate = t : e.next = t, l.lastBaseUpdate = t;
  }
  var js = !1;
  function Ta() {
    if (js) {
      var e = xo;
      if (e !== null) throw e;
    }
  }
  function Oa(e, t, l, o) {
    js = !1;
    var u = e.updateQueue;
    Fl = !1;
    var s = u.firstBaseUpdate, m = u.lastBaseUpdate, C = u.shared.pending;
    if (C !== null) {
      u.shared.pending = null;
      var O = C, L = O.next;
      O.next = null, m === null ? s = L : m.next = L, m = O;
      var I = e.alternate;
      I !== null && (I = I.updateQueue, C = I.lastBaseUpdate, C !== m && (C === null ? I.firstBaseUpdate = L : C.next = L, I.lastBaseUpdate = O));
    }
    if (s !== null) {
      var F = u.baseState;
      m = 0, I = L = O = null, C = s;
      do {
        var N = C.lane & -536870913, P = N !== C.lane;
        if (P ? (Ae & N) === N : (o & N) === N) {
          N !== 0 && N === Mi && (js = !0), I !== null && (I = I.next = {
            lane: 0,
            tag: C.tag,
            payload: C.payload,
            callback: null,
            next: null
          });
          e: {
            var ee = e, ce = C;
            N = t;
            var we = l;
            switch (ce.tag) {
              case 1:
                if (ee = ce.payload, typeof ee == "function") {
                  F = ee.call(we, F, N);
                  break e;
                }
                F = ee;
                break e;
              case 3:
                ee.flags = ee.flags & -65537 | 128;
              case 0:
                if (ee = ce.payload, N = typeof ee == "function" ? ee.call(we, F, N) : ee, N == null) break e;
                F = H({}, F, N);
                break e;
              case 2:
                Fl = !0;
            }
          }
          N = C.callback, N !== null && (e.flags |= 64, P && (e.flags |= 8192), P = u.callbacks, P === null ? u.callbacks = [N] : P.push(N));
        } else
          P = {
            lane: N,
            tag: C.tag,
            payload: C.payload,
            callback: C.callback,
            next: null
          }, I === null ? (L = I = P, O = F) : I = I.next = P, m |= N;
        if (C = C.next, C === null) {
          if (C = u.shared.pending, C === null)
            break;
          P = C, C = P.next, P.next = null, u.lastBaseUpdate = P, u.shared.pending = null;
        }
      } while (!0);
      I === null && (O = F), u.baseState = O, u.firstBaseUpdate = L, u.lastBaseUpdate = I, s === null && (u.shared.lanes = 0), ei |= m, e.lanes = m, e.memoizedState = F;
    }
  }
  function Fm(e, t) {
    if (typeof e != "function")
      throw Error(r(191, e));
    e.call(t);
  }
  function Ym(e, t) {
    var l = e.callbacks;
    if (l !== null)
      for (e.callbacks = null, e = 0; e < l.length; e++)
        Fm(l[e], t);
  }
  var Kl = dt(null), Yr = dt(0);
  function Xm(e, t) {
    e = hl, Me(Yr, e), Me(Kl, t), hl = e | t.baseLanes;
  }
  function Ls() {
    Me(Yr, hl), Me(Kl, Kl.current);
  }
  function Hs() {
    hl = Yr.current, Xe(Kl), Xe(Yr);
  }
  var St = dt(null), Rt = null;
  function Ql(e) {
    var t = e.alternate;
    Me(xt, xt.current & 1), Me(St, e), Rt === null && (t === null || Kl.current !== null || t.memoizedState !== null) && (Rt = e);
  }
  function Us(e) {
    Me(xt, xt.current), Me(St, e), Rt === null && (Rt = e);
  }
  function Km(e) {
    e.tag === 22 ? (Me(xt, xt.current), Me(St, e), Rt === null && (Rt = e)) : Zl();
  }
  function Zl() {
    Me(xt, xt.current), Me(St, St.current);
  }
  function Xt(e) {
    Xe(St), Rt === e && (Rt = null), Xe(xt);
  }
  var xt = dt(0);
  function Aa(e, t) {
    Me(St, St.current), Me(xt, t);
  }
  function $s(e) {
    Xe(xt), Xe(St), Rt === e && (Rt = null);
  }
  function Xr(e) {
    for (var t = e; t !== null; ) {
      if (t.tag === 13) {
        var l = t.memoizedState;
        if (l !== null && (l = l.dehydrated, l === null || rd(l) || ud(l)))
          return t;
      } else if (t.tag === 19 && t.memoizedProps.revealOrder !== "independent") {
        if ((t.flags & 128) !== 0) return t;
      } else if (t.child !== null) {
        t.child.return = t, t = t.child;
        continue;
      }
      if (t === e) break;
      for (; t.sibling === null; ) {
        if (t.return === null || t.return === e) return null;
        t = t.return;
      }
      t.sibling.return = t.return, t = t.sibling;
    }
    return null;
  }
  var gl = 0, Ce = null, Ie = null, it = null, Kr = !1, wo = !1, Ui = !1, Qr = 0, Da = 0, Eo = null, tw = 0;
  function ke() {
    throw Error(r(321));
  }
  function Vs(e, t) {
    if (t === null) return !1;
    for (var l = 0; l < t.length && l < e.length; l++)
      if (!Yt(e[l], t[l])) return !1;
    return !0;
  }
  function Ps(e, t, l, o, u, s) {
    return gl = s, Ce = t, t.memoizedState = null, t.updateQueue = null, t.lanes = 0, W.H = e === null || e.memoizedState === null ? Nv : Mv, Ui = !1, s = l(o, u), Ui = !1, wo && (s = Zm(
      t,
      l,
      o,
      u
    )), Qm(e), s;
  }
  function Qm(e) {
    W.H = nu;
    var t = Ie !== null && Ie.next !== null;
    if (gl = 0, it = Ie = Ce = null, Kr = !1, Da = 0, Eo = null, t) throw Error(r(300));
    e === null || ot || (e = e.dependencies, e !== null && Vr(e) && (ot = !0));
  }
  function Zm(e, t, l, o) {
    Ce = e;
    var u = 0;
    do {
      if (wo && (Eo = null), Da = 0, wo = !1, 25 <= u) throw Error(r(301));
      if (u += 1, it = Ie = null, e.updateQueue != null) {
        var s = e.updateQueue;
        s.lastEffect = null, s.events = null, s.stores = null, s.memoCache != null && (s.memoCache.index = 0);
      }
      W.H = cw, s = t(l, o);
    } while (wo);
    return s;
  }
  function nw() {
    var e = W.H, t = e.useState()[0];
    return t = typeof t.then == "function" ? Na(t) : t, e = e.useState()[0], (Ie !== null ? Ie.memoizedState : null) !== e && (Ce.flags |= 1024), t;
  }
  function Bs() {
    var e = Qr !== 0;
    return Qr = 0, e;
  }
  function Is(e, t, l) {
    t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~l;
  }
  function Gs(e) {
    if (Kr) {
      for (e = e.memoizedState; e !== null; ) {
        var t = e.queue;
        t !== null && (t.pending = null), e = e.next;
      }
      Kr = !1;
    }
    gl = 0, it = Ie = Ce = null, wo = !1, Da = Qr = 0, Eo = null;
  }
  function At() {
    var e = {
      memoizedState: null,
      baseState: null,
      baseQueue: null,
      queue: null,
      next: null
    };
    return it === null ? Ce.memoizedState = it = e : it = it.next = e, it;
  }
  function et() {
    if (Ie === null) {
      var e = Ce.alternate;
      e = e !== null ? e.memoizedState : null;
    } else e = Ie.next;
    var t = it === null ? Ce.memoizedState : it.next;
    if (t !== null)
      it = t, Ie = e;
    else {
      if (e === null)
        throw Ce.alternate === null ? Error(r(467)) : Error(r(310));
      Ie = e, e = {
        memoizedState: Ie.memoizedState,
        baseState: Ie.baseState,
        baseQueue: Ie.baseQueue,
        queue: Ie.queue,
        next: null
      }, it === null ? Ce.memoizedState = it = e : it = it.next = e;
    }
    return it;
  }
  function Zr() {
    return { lastEffect: null, events: null, stores: null, memoCache: null };
  }
  function Na(e) {
    var t = Da;
    return Da += 1, Eo === null && (Eo = []), e = Pm(Eo, e, t), t = Ce, (it === null ? t.memoizedState : it.next) === null && (t = t.alternate, W.H = t === null || t.memoizedState === null ? Nv : Mv), e;
  }
  function kr(e) {
    if (e !== null && typeof e == "object") {
      if (typeof e.then == "function") return Na(e);
      if (e.$$typeof === X) return;
      if (e.$$typeof === de) return yt(e);
    }
    throw Error(r(438, String(e)));
  }
  function qs(e) {
    var t = null, l = Ce.updateQueue;
    if (l !== null && (t = l.memoCache), t == null) {
      var o = Ce.alternate;
      o !== null && (o = o.updateQueue, o !== null && (o = o.memoCache, o != null && (t = {
        data: o.data.map(function(u) {
          return u.slice();
        }),
        index: 0
      })));
    }
    if (t == null && (t = { data: [], index: 0 }), l === null && (l = Zr(), Ce.updateQueue = l), l.memoCache = t, l = t.data[t.index], l === void 0)
      for (l = t.data[t.index] = Array(e), o = 0; o < e; o++)
        l[o] = Ye;
    return t.index++, l;
  }
  function pl(e, t) {
    return typeof t == "function" ? t(e) : t;
  }
  function Jr(e) {
    var t = et();
    return Fs(t, Ie, e);
  }
  function Fs(e, t, l) {
    var o = e.queue;
    if (o === null) throw Error(r(311));
    o.lastRenderedReducer = l;
    var u = e.baseQueue, s = o.pending;
    if (s !== null) {
      if (u !== null) {
        var m = u.next;
        u.next = s.next, s.next = m;
      }
      t.baseQueue = u = s, o.pending = null;
    }
    if (s = e.baseState, u === null) e.memoizedState = s;
    else {
      t = u.next;
      var C = m = null, O = null, L = t, I = !1;
      do {
        var F = L.lane & -536870913;
        if (F !== L.lane ? (Ae & F) === F : (gl & F) === F) {
          var N = L.revertLane;
          if (N === 0)
            O !== null && (O = O.next = {
              lane: 0,
              revertLane: 0,
              gesture: null,
              action: L.action,
              hasEagerState: L.hasEagerState,
              eagerState: L.eagerState,
              next: null
            }), F === Mi && (I = !0);
          else if ((gl & N) === N) {
            L = L.next, N === Mi && (I = !0);
            continue;
          } else
            F = {
              lane: 0,
              revertLane: L.revertLane,
              gesture: null,
              action: L.action,
              hasEagerState: L.hasEagerState,
              eagerState: L.eagerState,
              next: null
            }, O === null ? (C = O = F, m = s) : O = O.next = F, Ce.lanes |= N, ei |= N;
          F = L.action, Ui && l(s, F), s = L.hasEagerState ? L.eagerState : l(s, F);
        } else
          N = {
            lane: F,
            revertLane: L.revertLane,
            gesture: L.gesture,
            action: L.action,
            hasEagerState: L.hasEagerState,
            eagerState: L.eagerState,
            next: null
          }, O === null ? (C = O = N, m = s) : O = O.next = N, Ce.lanes |= F, ei |= F;
        L = L.next;
      } while (L !== null && L !== t);
      if (O === null ? m = s : O.next = C, !Yt(s, e.memoizedState) && (ot = !0, I && (l = xo, l !== null)))
        throw l;
      e.memoizedState = s, e.baseState = m, e.baseQueue = O, o.lastRenderedState = s;
    }
    return u === null && (o.lanes = 0), [e.memoizedState, o.dispatch];
  }
  function Ys(e) {
    var t = et(), l = t.queue;
    if (l === null) throw Error(r(311));
    l.lastRenderedReducer = e;
    var o = l.dispatch, u = l.pending, s = t.memoizedState;
    if (u !== null) {
      l.pending = null;
      var m = u = u.next;
      do
        s = e(s, m.action), m = m.next;
      while (m !== u);
      Yt(s, t.memoizedState) || (ot = !0), t.memoizedState = s, t.baseQueue === null && (t.baseState = s), l.lastRenderedState = s;
    }
    return [s, o];
  }
  function km(e, t, l) {
    var o = Ce, u = et(), s = Ee;
    if (s) {
      if (l === void 0) throw Error(r(407));
      l = l();
    } else l = t();
    var m = !Yt(
      (Ie || u).memoizedState,
      l
    );
    if (m && (u.memoizedState = l, ot = !0), u = u.queue, Qs(ev.bind(null, o, u, e), [
      e
    ]), e = u.getSnapshot !== t || m || it !== null && (it.memoizedState.tag & 1) !== 0, _o(
      e ? 9 : 8,
      { destroy: void 0 },
      Wm.bind(null, o, u, l, t),
      null
    ), e) {
      if (o.flags |= 2048, Ge === null) throw Error(r(349));
      s || (gl & 127) !== 0 || Jm(o, t, l);
    }
    return l;
  }
  function Jm(e, t, l) {
    e.flags |= 16384, e = { getSnapshot: t, value: l }, t = Ce.updateQueue, t === null ? (t = Zr(), Ce.updateQueue = t, t.stores = [e]) : (l = t.stores, l === null ? t.stores = [e] : l.push(e));
  }
  function Wm(e, t, l, o) {
    t.value = l, t.getSnapshot = o, tv(t) && nv(e);
  }
  function ev(e, t, l) {
    return l(function() {
      tv(t) && nv(e);
    });
  }
  function tv(e) {
    var t = e.getSnapshot;
    e = e.value;
    try {
      var l = t();
      return !Yt(e, l);
    } catch {
      return !0;
    }
  }
  function nv(e) {
    var t = Ri(e, 2);
    t !== null && Ut(t, e, 2);
  }
  function Xs(e) {
    var t = At();
    if (typeof e == "function") {
      var l = e;
      if (e = l(), Ui) {
        Ul(!0);
        try {
          l();
        } finally {
          Ul(!1);
        }
      }
    }
    return t.memoizedState = t.baseState = e, t.queue = {
      pending: null,
      lanes: 0,
      dispatch: null,
      lastRenderedReducer: pl,
      lastRenderedState: e
    }, t;
  }
  function lv(e, t, l, o) {
    return e.baseState = l, Fs(
      e,
      Ie,
      typeof o == "function" ? o : pl
    );
  }
  function lw(e, t, l, o, u) {
    if (tu(e)) throw Error(r(485));
    if (e = t.action, e !== null) {
      var s = {
        payload: u,
        action: e,
        next: null,
        isTransition: !0,
        status: "pending",
        value: null,
        reason: null,
        listeners: [],
        then: function(m) {
          s.listeners.push(m);
        }
      };
      W.T !== null ? l(!0) : s.isTransition = !1, o(s), l = t.pending, l === null ? (s.next = t.pending = s, iv(t, s)) : (s.next = l.next, t.pending = l.next = s);
    }
  }
  function iv(e, t) {
    var l = t.action, o = t.payload, u = e.state;
    if (t.isTransition) {
      var s = W.T, m = {};
      m.types = s !== null ? s.types : null, W.T = m;
      try {
        var C = l(u, o), O = W.S;
        O !== null && O(m, C), ov(e, t, C);
      } catch (L) {
        Ks(e, t, L);
      } finally {
        s !== null && m.types !== null && (s.types = m.types), W.T = s;
      }
    } else
      try {
        s = l(u, o), ov(e, t, s);
      } catch (L) {
        Ks(e, t, L);
      }
  }
  function ov(e, t, l) {
    l !== null && typeof l == "object" && typeof l.then == "function" ? l.then(
      function(o) {
        av(e, t, o);
      },
      function(o) {
        return Ks(e, t, o);
      }
    ) : av(e, t, l);
  }
  function av(e, t, l) {
    t.status = "fulfilled", t.value = l, rv(t), e.state = l, t = e.pending, t !== null && (l = t.next, l === t ? e.pending = null : (l = l.next, t.next = l, iv(e, l)));
  }
  function Ks(e, t, l) {
    var o = e.pending;
    if (e.pending = null, o !== null) {
      o = o.next;
      do
        t.status = "rejected", t.reason = l, rv(t), t = t.next;
      while (t !== o);
    }
    e.action = null;
  }
  function rv(e) {
    e = e.listeners;
    for (var t = 0; t < e.length; t++) (0, e[t])();
  }
  function uv(e, t) {
    return t;
  }
  function cv(e, t) {
    if (Ee) {
      var l = Ge.formState;
      if (l !== null) {
        e: {
          var o = Ce;
          if (Ee) {
            if (qe) {
              t: {
                for (var u = qe, s = un; u.nodeType !== 8; ) {
                  if (!s) {
                    u = null;
                    break t;
                  }
                  if (u = sn(
                    u.nextSibling
                  ), u === null) {
                    u = null;
                    break t;
                  }
                }
                s = u.data, u = s === "F!" || s === "F" ? u : null;
              }
              if (u) {
                qe = sn(
                  u.nextSibling
                ), o = u.data === "F!";
                break e;
              }
            }
            Il(o);
          }
          o = !1;
        }
        o && (t = l[0]);
      }
    }
    return l = At(), l.memoizedState = l.baseState = t, o = {
      pending: null,
      lanes: 0,
      dispatch: null,
      lastRenderedReducer: uv,
      lastRenderedState: t
    }, l.queue = o, l = Ov.bind(
      null,
      Ce,
      o
    ), o.dispatch = l, o = Xs(!1), s = ef.bind(
      null,
      Ce,
      !1,
      o.queue
    ), o = At(), u = {
      state: t,
      dispatch: null,
      action: e,
      pending: null
    }, o.queue = u, l = lw.bind(
      null,
      Ce,
      u,
      s,
      l
    ), u.dispatch = l, o.memoizedState = e, [t, l, !1];
  }
  function sv(e) {
    var t = et();
    return fv(t, Ie, e);
  }
  function fv(e, t, l) {
    if (t = Fs(
      e,
      t,
      uv
    )[0], e = Jr(pl)[0], typeof t == "object" && t !== null && typeof t.then == "function")
      try {
        var o = Na(t);
      } catch (m) {
        throw m === bo ? Ir : m;
      }
    else o = t;
    t = et();
    var u = t.queue, s = u.dispatch;
    return l !== t.memoizedState && (Ce.flags |= 2048, _o(
      9,
      { destroy: void 0 },
      iw.bind(null, u, l),
      null
    )), [o, s, e];
  }
  function iw(e, t) {
    e.action = t;
  }
  function dv(e) {
    var t = et(), l = Ie;
    if (l !== null)
      return fv(t, l, e);
    et(), t = t.memoizedState, l = et();
    var o = l.queue.dispatch;
    return l.memoizedState = e, [t, o, !1];
  }
  function _o(e, t, l, o) {
    return e = { tag: e, create: l, deps: o, inst: t, next: null }, t = Ce.updateQueue, t === null && (t = Zr(), Ce.updateQueue = t), l = t.lastEffect, l === null ? t.lastEffect = e.next = e : (o = l.next, l.next = e, e.next = o, t.lastEffect = e), e;
  }
  function gv() {
    return et().memoizedState;
  }
  function Wr(e, t, l, o) {
    var u = At();
    Ce.flags |= e, u.memoizedState = _o(
      1 | t,
      { destroy: void 0 },
      l,
      o === void 0 ? null : o
    );
  }
  function eu(e, t, l, o) {
    var u = et();
    o = o === void 0 ? null : o;
    var s = u.memoizedState.inst;
    Ie !== null && o !== null && Vs(o, Ie.memoizedState.deps) ? u.memoizedState = _o(t, s, l, o) : (Ce.flags |= e, u.memoizedState = _o(
      1 | t,
      s,
      l,
      o
    ));
  }
  function pv(e, t) {
    Wr(8390656, 8, e, t);
  }
  function Qs(e, t) {
    eu(2048, 8, e, t);
  }
  function ow(e) {
    Ce.flags |= 4;
    var t = Ce.updateQueue;
    if (t === null)
      t = Zr(), Ce.updateQueue = t, t.events = [e];
    else {
      var l = t.events;
      l === null ? t.events = [e] : l.push(e);
    }
  }
  function mv(e) {
    var t = et().memoizedState;
    return ow({ ref: t, nextImpl: e }), function() {
      if ((je & 2) !== 0) throw Error(r(440));
      return t.impl.apply(void 0, arguments);
    };
  }
  function vv(e, t) {
    return eu(4, 2, e, t);
  }
  function hv(e, t) {
    return eu(4, 4, e, t);
  }
  function yv(e, t) {
    if (typeof t == "function") {
      e = e();
      var l = t(e);
      return function() {
        typeof l == "function" ? l() : t(null);
      };
    }
    if (t != null)
      return e = e(), t.current = e, function() {
        t.current = null;
      };
  }
  function Sv(e, t, l) {
    l = l != null ? l.concat([e]) : null, eu(4, 4, yv.bind(null, t, e), l);
  }
  function Zs() {
  }
  function xv(e, t) {
    var l = et();
    t = t === void 0 ? null : t;
    var o = l.memoizedState;
    return t !== null && Vs(t, o[1]) ? o[0] : (l.memoizedState = [e, t], e);
  }
  function bv(e, t) {
    var l = et();
    t = t === void 0 ? null : t;
    var o = l.memoizedState;
    if (t !== null && Vs(t, o[1]))
      return o[0];
    if (o = e(), Ui) {
      Ul(!0);
      try {
        e();
      } finally {
        Ul(!1);
      }
    }
    return l.memoizedState = [o, t], o;
  }
  function ks(e, t, l) {
    return l === void 0 || (gl & 1073741824) !== 0 && (Ae & 261930) === 0 ? e.memoizedState = t : (e.memoizedState = l, e = Nh(), Ce.lanes |= e, ei |= e, l);
  }
  function Cv(e, t, l, o) {
    return Yt(l, t) ? l : Kl.current !== null ? (e = ks(e, l, o), Yt(e, t) || (ot = !0), e) : (gl & 106) === 0 || (gl & 1073741824) !== 0 && (Ae & 261930) === 0 ? (ot = !0, e.memoizedState = l) : (e = Nh(), Ce.lanes |= e, ei |= e, t);
  }
  function wv(e, t, l, o, u) {
    var s = ae.p;
    ae.p = s !== 0 && 8 > s ? s : 8;
    var m = W.T, C = {};
    C.types = m !== null ? m.types : null, W.T = C, ef(e, !1, t, l);
    try {
      var O = u(), L = W.S;
      if (L !== null && L(C, O), O !== null && typeof O == "object" && typeof O.then == "function") {
        var I = ew(
          O,
          o
        );
        Ma(
          e,
          t,
          I,
          kt(e)
        );
      } else
        Ma(
          e,
          t,
          o,
          kt(e)
        );
    } catch (F) {
      Ma(
        e,
        t,
        { then: function() {
        }, status: "rejected", reason: F },
        kt()
      );
    } finally {
      ae.p = s, m !== null && C.types !== null && (m.types = C.types), W.T = m;
    }
  }
  function aw() {
  }
  function Js(e, t, l, o) {
    if (e.tag !== 5) throw Error(r(476));
    var u = Ev(e).queue;
    wv(
      e,
      u,
      t,
      ye,
      l === null ? aw : function() {
        return _v(e), l(o);
      }
    );
  }
  function Ev(e) {
    var t = e.memoizedState;
    if (t !== null) return t;
    t = {
      memoizedState: ye,
      baseState: ye,
      baseQueue: null,
      queue: {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: pl,
        lastRenderedState: ye
      },
      next: null
    };
    var l = {};
    return t.next = {
      memoizedState: l,
      baseState: l,
      baseQueue: null,
      queue: {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: pl,
        lastRenderedState: l
      },
      next: null
    }, e.memoizedState = t, e = e.alternate, e !== null && (e.memoizedState = t), t;
  }
  function _v(e) {
    var t = Ev(e);
    t.next === null && (t = e.alternate.memoizedState), Ma(
      e,
      t.next.queue,
      {},
      kt()
    );
  }
  function Ws() {
    return yt(qo);
  }
  function Rv() {
    return et().memoizedState;
  }
  function Tv() {
    return et().memoizedState;
  }
  function rw(e) {
    for (var t = e.return; t !== null; ) {
      switch (t.tag) {
        case 24:
        case 3:
          var l = kt();
          e = Yl(l);
          var o = Xl(t, e, l);
          o !== null && (Ut(o, t, l), Ra(o, t, l)), t = { cache: Ts() }, e.payload = t;
          return;
      }
      t = t.return;
    }
  }
  function uw(e, t, l) {
    var o = kt();
    l = {
      lane: o,
      revertLane: 0,
      gesture: null,
      action: l,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, tu(e) ? Av(t, l) : (l = ys(e, t, l, o), l !== null && (Ut(l, e, o), Dv(l, t, o)));
  }
  function Ov(e, t, l) {
    var o = kt();
    Ma(e, t, l, o);
  }
  function Ma(e, t, l, o) {
    var u = {
      lane: o,
      revertLane: 0,
      gesture: null,
      action: l,
      hasEagerState: !1,
      eagerState: null,
      next: null
    };
    if (tu(e)) Av(t, u);
    else {
      var s = e.alternate;
      if (e.lanes === 0 && (s === null || s.lanes === 0) && (s = t.lastRenderedReducer, s !== null))
        try {
          var m = t.lastRenderedState, C = s(m, l);
          if (u.hasEagerState = !0, u.eagerState = C, Yt(C, m))
            return Mr(e, t, u, 0), Ge === null && Nr(), !1;
        } catch {
        } finally {
        }
      if (l = ys(e, t, u, o), l !== null)
        return Ut(l, e, o), Dv(l, t, o), !0;
    }
    return !1;
  }
  function ef(e, t, l, o) {
    if (o = {
      lane: 2,
      revertLane: Ff(),
      gesture: null,
      action: o,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, tu(e)) {
      if (t) throw Error(r(479));
    } else
      t = ys(
        e,
        l,
        o,
        2
      ), t !== null && Ut(t, e, 2);
  }
  function tu(e) {
    var t = e.alternate;
    return e === Ce || t !== null && t === Ce;
  }
  function Av(e, t) {
    wo = Kr = !0;
    var l = e.pending;
    l === null ? t.next = t : (t.next = l.next, l.next = t), e.pending = t;
  }
  function Dv(e, t, l) {
    if ((l & 4194048) !== 0) {
      var o = t.lanes;
      o &= e.pendingLanes, l |= o, t.lanes = l, Np(e, l);
    }
  }
  var nu = {
    readContext: yt,
    use: kr,
    useCallback: ke,
    useContext: ke,
    useEffect: ke,
    useImperativeHandle: ke,
    useLayoutEffect: ke,
    useInsertionEffect: ke,
    useMemo: ke,
    useReducer: ke,
    useRef: ke,
    useState: ke,
    useDebugValue: ke,
    useDeferredValue: ke,
    useTransition: ke,
    useSyncExternalStore: ke,
    useId: ke,
    useHostTransitionStatus: ke,
    useFormState: ke,
    useActionState: ke,
    useOptimistic: ke,
    useMemoCache: ke,
    useCacheRefresh: ke,
    useEffectEvent: ke
  }, Nv = {
    readContext: yt,
    use: kr,
    useCallback: function(e, t) {
      return At().memoizedState = [
        e,
        t === void 0 ? null : t
      ], e;
    },
    useContext: yt,
    useEffect: pv,
    useImperativeHandle: function(e, t, l) {
      l = l != null ? l.concat([e]) : null, Wr(
        4194308,
        4,
        yv.bind(null, t, e),
        l
      );
    },
    useLayoutEffect: function(e, t) {
      return Wr(4194308, 4, e, t);
    },
    useInsertionEffect: function(e, t) {
      Wr(4, 2, e, t);
    },
    useMemo: function(e, t) {
      var l = At();
      t = t === void 0 ? null : t;
      var o = e();
      if (Ui) {
        Ul(!0);
        try {
          e();
        } finally {
          Ul(!1);
        }
      }
      return l.memoizedState = [o, t], o;
    },
    useReducer: function(e, t, l) {
      var o = At();
      if (l !== void 0) {
        var u = l(t);
        if (Ui) {
          Ul(!0);
          try {
            l(t);
          } finally {
            Ul(!1);
          }
        }
      } else u = t;
      return o.memoizedState = o.baseState = u, e = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: e,
        lastRenderedState: u
      }, o.queue = e, e = e.dispatch = uw.bind(
        null,
        Ce,
        e
      ), [o.memoizedState, e];
    },
    useRef: function(e) {
      var t = At();
      return e = { current: e }, t.memoizedState = e;
    },
    useState: function(e) {
      e = Xs(e);
      var t = e.queue, l = Ov.bind(null, Ce, t);
      return t.dispatch = l, [e.memoizedState, l];
    },
    useDebugValue: Zs,
    useDeferredValue: function(e, t) {
      var l = At();
      return ks(l, e, t);
    },
    useTransition: function() {
      var e = Xs(!1);
      return e = wv.bind(
        null,
        Ce,
        e.queue,
        !0,
        !1
      ), At().memoizedState = e, [!1, e];
    },
    useSyncExternalStore: function(e, t, l) {
      var o = Ce, u = At();
      if (Ee) {
        if (l === void 0)
          throw Error(r(407));
        l = l();
      } else {
        if (l = t(), Ge === null)
          throw Error(r(349));
        (Ae & 127) !== 0 || Jm(o, t, l);
      }
      u.memoizedState = l;
      var s = { value: l, getSnapshot: t };
      return u.queue = s, pv(ev.bind(null, o, s, e), [
        e
      ]), o.flags |= 2048, _o(
        9,
        { destroy: void 0 },
        Wm.bind(
          null,
          o,
          s,
          l,
          t
        ),
        null
      ), l;
    },
    useId: function() {
      var e = At(), t = Ge.identifierPrefix;
      if (Ee) {
        var l = Mn, o = Nn;
        l = (o & ~(1 << 32 - qt(o) - 1)).toString(32) + l, t = "_" + t + "R_" + l, l = Qr++, 0 < l && (t += "H" + l.toString(32)), t += "_";
      } else
        l = tw++, t = "_" + t + "r_" + l.toString(32) + "_";
      return e.memoizedState = t;
    },
    useHostTransitionStatus: Ws,
    useFormState: cv,
    useActionState: cv,
    useOptimistic: function(e) {
      var t = At();
      t.memoizedState = t.baseState = e;
      var l = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: null,
        lastRenderedState: null
      };
      return t.queue = l, t = ef.bind(
        null,
        Ce,
        !0,
        l
      ), l.dispatch = t, [e, t];
    },
    useMemoCache: qs,
    useCacheRefresh: function() {
      return At().memoizedState = rw.bind(
        null,
        Ce
      );
    },
    useEffectEvent: function(e) {
      var t = At(), l = { impl: e };
      return t.memoizedState = l, function() {
        if ((je & 2) !== 0)
          throw Error(r(440));
        return l.impl.apply(void 0, arguments);
      };
    }
  }, Mv = {
    readContext: yt,
    use: kr,
    useCallback: xv,
    useContext: yt,
    useEffect: Qs,
    useImperativeHandle: Sv,
    useInsertionEffect: vv,
    useLayoutEffect: hv,
    useMemo: bv,
    useReducer: Jr,
    useRef: gv,
    useState: function() {
      return Jr(pl);
    },
    useDebugValue: Zs,
    useDeferredValue: function(e, t) {
      var l = et();
      return Cv(
        l,
        Ie.memoizedState,
        e,
        t
      );
    },
    useTransition: function() {
      var e = Jr(pl)[0], t = et().memoizedState;
      return [
        typeof e == "boolean" ? e : Na(e),
        t
      ];
    },
    useSyncExternalStore: km,
    useId: Rv,
    useHostTransitionStatus: Ws,
    useFormState: sv,
    useActionState: sv,
    useOptimistic: function(e, t) {
      var l = et();
      return lv(l, Ie, e, t);
    },
    useMemoCache: qs,
    useCacheRefresh: Tv,
    useEffectEvent: mv
  }, cw = {
    readContext: yt,
    use: kr,
    useCallback: xv,
    useContext: yt,
    useEffect: Qs,
    useImperativeHandle: Sv,
    useInsertionEffect: vv,
    useLayoutEffect: hv,
    useMemo: bv,
    useReducer: Ys,
    useRef: gv,
    useState: function() {
      return Ys(pl);
    },
    useDebugValue: Zs,
    useDeferredValue: function(e, t) {
      var l = et();
      return Ie === null ? ks(l, e, t) : Cv(
        l,
        Ie.memoizedState,
        e,
        t
      );
    },
    useTransition: function() {
      var e = Ys(pl)[0], t = et().memoizedState;
      return [
        typeof e == "boolean" ? e : Na(e),
        t
      ];
    },
    useSyncExternalStore: km,
    useId: Rv,
    useHostTransitionStatus: Ws,
    useFormState: dv,
    useActionState: dv,
    useOptimistic: function(e, t) {
      var l = et();
      return Ie !== null ? lv(l, Ie, e, t) : (l.baseState = e, [e, l.queue.dispatch]);
    },
    useMemoCache: qs,
    useCacheRefresh: Tv,
    useEffectEvent: mv
  };
  function tf(e, t, l, o) {
    t = e.memoizedState, l = l(o, t), l = l == null ? t : H({}, t, l), e.memoizedState = l, e.lanes === 0 && (e.updateQueue.baseState = l);
  }
  var nf = {
    enqueueSetState: function(e, t, l) {
      e = e._reactInternals;
      var o = kt(), u = Yl(o);
      u.payload = t, l != null && (u.callback = l), t = Xl(e, u, o), t !== null && (Ut(t, e, o), Ra(t, e, o));
    },
    enqueueReplaceState: function(e, t, l) {
      e = e._reactInternals;
      var o = kt(), u = Yl(o);
      u.tag = 1, u.payload = t, l != null && (u.callback = l), t = Xl(e, u, o), t !== null && (Ut(t, e, o), Ra(t, e, o));
    },
    enqueueForceUpdate: function(e, t) {
      e = e._reactInternals;
      var l = kt(), o = Yl(l);
      o.tag = 2, t != null && (o.callback = t), t = Xl(e, o, l), t !== null && (Ut(t, e, l), Ra(t, e, l));
    }
  };
  function zv(e, t, l, o, u, s, m) {
    return e = e.stateNode, typeof e.shouldComponentUpdate == "function" ? e.shouldComponentUpdate(o, s, m) : t.prototype && t.prototype.isPureReactComponent ? !ya(l, o) || !ya(u, s) : !0;
  }
  function jv(e, t, l, o) {
    e = t.state, typeof t.componentWillReceiveProps == "function" && t.componentWillReceiveProps(l, o), typeof t.UNSAFE_componentWillReceiveProps == "function" && t.UNSAFE_componentWillReceiveProps(l, o), t.state !== e && nf.enqueueReplaceState(t, t.state, null);
  }
  function $i(e, t) {
    var l = t;
    if ("ref" in t) {
      l = {};
      for (var o in t)
        o !== "ref" && (l[o] = t[o]);
    }
    if (e = e.defaultProps) {
      l === t && (l = H({}, l));
      for (var u in e)
        l[u] === void 0 && (l[u] = e[u]);
    }
    return l;
  }
  function Lv(e) {
    Dr(e);
  }
  function Hv(e) {
    console.error(e);
  }
  function Uv(e) {
    Dr(e);
  }
  function lu(e, t) {
    try {
      var l = e.onUncaughtError;
      l(t.value, { componentStack: t.stack });
    } catch (o) {
      setTimeout(function() {
        throw o;
      });
    }
  }
  function $v(e, t, l) {
    try {
      var o = e.onCaughtError;
      o(l.value, {
        componentStack: l.stack,
        errorBoundary: t.tag === 1 ? t.stateNode : null
      });
    } catch (u) {
      setTimeout(function() {
        throw u;
      });
    }
  }
  function lf(e, t, l) {
    return l = Yl(l), l.tag = 3, l.payload = { element: null }, l.callback = function() {
      lu(e, t);
    }, l;
  }
  function Vv(e) {
    return e = Yl(e), e.tag = 3, e;
  }
  function Pv(e, t, l, o) {
    var u = l.type.getDerivedStateFromError;
    if (typeof u == "function") {
      var s = o.value;
      e.payload = function() {
        return u(s);
      }, e.callback = function() {
        $v(t, l, o);
      };
    }
    var m = l.stateNode;
    m !== null && typeof m.componentDidCatch == "function" && (e.callback = function() {
      $v(t, l, o), typeof u != "function" && (ti === null ? ti = /* @__PURE__ */ new Set([this]) : ti.add(this));
      var C = o.stack;
      this.componentDidCatch(o.value, {
        componentStack: C !== null ? C : ""
      });
    });
  }
  function sw(e, t, l, o, u) {
    if (l.flags |= 32768, o !== null && typeof o == "object" && typeof o.then == "function") {
      if (t = l.alternate, t !== null && Di(
        t,
        l,
        u,
        !0
      ), l = St.current, l !== null) {
        switch (l.tag) {
          case 31:
          case 13:
          case 19:
            return Rt === null ? Eu() : l.alternate === null && Je === 0 && (Je = 3), l.flags &= -257, l.flags |= 65536, l.lanes = u, o === Gr ? l.flags |= 16384 : (t = l.updateQueue, t === null ? l.updateQueue = /* @__PURE__ */ new Set([o]) : t.add(o), If(e, o, u)), !1;
          case 22:
            return l.flags |= 65536, o === Gr ? l.flags |= 16384 : (t = l.updateQueue, t === null ? (t = {
              transitions: null,
              markerInstances: null,
              retryQueue: /* @__PURE__ */ new Set([o])
            }, l.updateQueue = t) : (l = t.retryQueue, l === null ? t.retryQueue = /* @__PURE__ */ new Set([o]) : l.add(o)), If(e, o, u)), !1;
        }
        throw Error(r(435, l.tag));
      }
      return If(e, o, u), Eu(), !1;
    }
    if (Ee)
      return t = St.current, t !== null ? ((t.flags & 65536) === 0 && (t.flags |= 256), t.flags |= 65536, t.lanes = u, o !== ws && (e = Error(r(422), { cause: o }), ba(on(e, l)))) : (o !== ws && (t = Error(r(423), {
        cause: o
      }), ba(
        on(t, l)
      )), e = e.current.alternate, e.flags |= 65536, u &= -u, e.lanes |= u, o = on(o, l), u = lf(
        e.stateNode,
        o,
        u
      ), zs(e, u), Je !== 4 && (Je = 2)), !1;
    var s = Error(r(520), { cause: o });
    if (s = on(s, l), Pa === null ? Pa = [s] : Pa.push(s), Je !== 4 && (Je = 2), t === null) return !0;
    o = on(o, l), l = t;
    do {
      switch (l.tag) {
        case 3:
          return l.flags |= 65536, e = u & -u, l.lanes |= e, e = lf(l.stateNode, o, e), zs(l, e), !1;
        case 1:
          if (t = l.type, s = l.stateNode, (l.flags & 128) === 0 && (typeof t.getDerivedStateFromError == "function" || s !== null && typeof s.componentDidCatch == "function" && (ti === null || !ti.has(s))))
            return l.flags |= 65536, u &= -u, l.lanes |= u, u = Vv(u), Pv(
              u,
              e,
              l,
              o
            ), zs(l, u), !1;
          break;
        case 22:
          if (l.memoizedState !== null)
            return l.flags |= 65536, !1;
      }
      l = l.return;
    } while (l !== null);
    return !1;
  }
  var of = Error(r(461)), ot = !1;
  function ct(e, t, l, o) {
    t.child = e === null ? qm(t, null, l, o) : Hi(
      t,
      e.child,
      l,
      o
    );
  }
  function Bv(e, t, l, o, u) {
    l = l.render;
    var s = t.ref;
    if ("ref" in o) {
      var m = {};
      for (var C in o)
        C !== "ref" && (m[C] = o[C]);
    } else m = o;
    return Ni(t), o = Ps(
      e,
      t,
      l,
      m,
      s,
      u
    ), C = Bs(), e !== null && !ot ? (Is(e, t, u), ml(e, t, u)) : (Ee && C && Hr(t), t.flags |= 1, ct(e, t, o, u), t.child);
  }
  function Iv(e, t, l, o, u) {
    if (e === null) {
      var s = l.type;
      return typeof s == "function" && !Ss(s) && s.defaultProps === void 0 && l.compare === null ? (t.tag = 15, t.type = s, Gv(
        e,
        t,
        s,
        o,
        u
      )) : (e = jr(
        l.type,
        null,
        o,
        t,
        t.mode,
        u
      ), e.ref = t.ref, e.return = t, t.child = e);
    }
    if (s = e.child, !gf(e, u)) {
      var m = s.memoizedProps;
      if (l = l.compare, l = l !== null ? l : ya, l(m, o) && e.ref === t.ref)
        return ml(e, t, u);
    }
    return t.flags |= 1, e = cl(s, o), e.ref = t.ref, e.return = t, t.child = e;
  }
  function Gv(e, t, l, o, u) {
    if (e !== null) {
      var s = e.memoizedProps;
      if (ya(s, o) && e.ref === t.ref)
        if (ot = !1, t.pendingProps = o = s, gf(e, u))
          (e.flags & 131072) !== 0 && (ot = !0);
        else
          return t.lanes = e.lanes, ml(e, t, u);
    }
    return af(
      e,
      t,
      l,
      o,
      u
    );
  }
  function qv(e, t, l, o) {
    var u = o.children, s = e !== null ? e.memoizedState : null;
    if (e === null && t.stateNode === null && (t.stateNode = {
      _visibility: 1,
      _pendingMarkers: null,
      _retryCache: null,
      _transitions: null
    }), o.mode === "hidden") {
      if ((t.flags & 128) !== 0) {
        if (s = s !== null ? s.baseLanes | l : l, e !== null) {
          for (o = t.child = e.child, u = 0; o !== null; )
            u = u | o.lanes | o.childLanes, o = o.sibling;
          o = u & ~s;
        } else o = 0, t.child = null;
        return Fv(
          e,
          t,
          s,
          l,
          o
        );
      }
      if ((l & 536870912) !== 0)
        t.memoizedState = { baseLanes: 0, cachePool: null }, e !== null && Br(
          t,
          s !== null ? s.cachePool : null
        ), s !== null ? Xm(t, s) : Ls(), Km(t);
      else
        return o = t.lanes = 536870912, Fv(
          e,
          t,
          s !== null ? s.baseLanes | l : l,
          l,
          o
        );
    } else
      s !== null ? (Br(t, s.cachePool), Xm(t, s), Zl(), t.memoizedState = null) : (e !== null && Br(t, null), Ls(), Zl());
    return ct(e, t, u, l), t.child;
  }
  function za(e, t) {
    return e !== null && e.tag === 22 || t.stateNode !== null || (t.stateNode = {
      _visibility: 1,
      _pendingMarkers: null,
      _retryCache: null,
      _transitions: null
    }), t.sibling;
  }
  function Fv(e, t, l, o, u) {
    var s = As();
    return s = s === null ? null : { parent: lt._currentValue, pool: s }, t.memoizedState = {
      baseLanes: l,
      cachePool: s
    }, e !== null && Br(t, null), Ls(), Km(t), e !== null && Di(e, t, o, !0), t.childLanes = u, null;
  }
  function iu(e, t) {
    return t = ou(
      { mode: t.mode, children: t.children },
      e.mode
    ), t.ref = e.ref, e.child = t, t.return = e, t;
  }
  function Yv(e, t, l) {
    return Hi(t, e.child, null, l), e = iu(t, t.pendingProps), e.flags |= 2, Xt(t), t.memoizedState = null, e;
  }
  function fw(e, t, l) {
    var o = t.pendingProps, u = (t.flags & 128) !== 0;
    if (t.flags &= -129, e === null) {
      if (Ee) {
        if (o.mode === "hidden")
          return e = iu(t, o), t.lanes = 536870912, e.memoizedState = { baseLanes: 0, cachePool: null }, za(null, e);
        if (Us(t), (e = qe) ? (e = yy(
          e,
          un
        ), e = e !== null && e.data === "&" ? e : null, e !== null && (t.memoizedState = {
          dehydrated: e,
          treeContext: Pl !== null ? { id: Nn, overflow: Mn } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, l = Am(e), l.return = t, t.child = l, pt = t, qe = null)) : e = null, e === null) throw Il(t);
        return t.lanes = 536870912, null;
      }
      return iu(t, o);
    }
    var s = e.memoizedState;
    if (s !== null) {
      var m = s.dehydrated;
      if (Us(t), u)
        if (t.flags & 256)
          t.flags &= -257, t = Yv(
            e,
            t,
            l
          );
        else if (t.memoizedState !== null)
          t.child = e.child, t.flags |= 128, t = null;
        else throw Error(r(558));
      else if (ot || Di(e, t, l, !1), u = (l & e.childLanes) !== 0, ot || u) {
        if (Kl.current === null) {
          if (o = Ge, o !== null && (m = Mp(o, l), m !== 0 && m !== s.retryLane))
            throw s.retryLane = m, Ri(e, m), Ut(o, e, m), of;
          Eu();
        }
        t = Yv(
          e,
          t,
          l
        );
      } else
        e = s.treeContext, qe = sn(m.nextSibling), pt = t, Ee = !0, Bl = null, un = !1, e !== null && Mm(t, e), t = iu(t, o), t.flags |= 134221824;
      return t;
    }
    return e = cl(e.child, {
      mode: o.mode,
      children: o.children
    }), e.ref = t.ref, t.child = e, e.return = t, e;
  }
  function Ro(e, t) {
    var l = t.ref;
    if (l === null)
      e !== null && e.ref !== null && (t.flags |= 4194816);
    else {
      if (typeof l != "function" && typeof l != "object")
        throw Error(r(284));
      (e === null || e.ref !== l) && (t.flags |= 4194816);
    }
  }
  function af(e, t, l, o, u) {
    return Ni(t), l = Ps(
      e,
      t,
      l,
      o,
      void 0,
      u
    ), o = Bs(), e !== null && !ot ? (Is(e, t, u), ml(e, t, u)) : (Ee && o && Hr(t), t.flags |= 1, ct(e, t, l, u), t.child);
  }
  function Xv(e, t, l, o, u, s) {
    return Ni(t), t.updateQueue = null, l = Zm(
      t,
      o,
      l,
      u
    ), Qm(e), o = Bs(), e !== null && !ot ? (Is(e, t, s), ml(e, t, s)) : (Ee && o && Hr(t), t.flags |= 1, ct(e, t, l, s), t.child);
  }
  function Kv(e, t, l, o, u) {
    if (Ni(t), t.stateNode === null) {
      var s = vo, m = l.contextType;
      typeof m == "object" && m !== null && (s = yt(m)), s = new l(o, s), t.memoizedState = s.state !== null && s.state !== void 0 ? s.state : null, s.updater = nf, t.stateNode = s, s._reactInternals = t, s = t.stateNode, s.props = o, s.state = t.memoizedState, s.refs = {}, Ns(t), m = l.contextType, s.context = typeof m == "object" && m !== null ? yt(m) : vo, s.state = t.memoizedState, m = l.getDerivedStateFromProps, typeof m == "function" && (tf(
        t,
        l,
        m,
        o
      ), s.state = t.memoizedState), typeof l.getDerivedStateFromProps == "function" || typeof s.getSnapshotBeforeUpdate == "function" || typeof s.UNSAFE_componentWillMount != "function" && typeof s.componentWillMount != "function" || (m = s.state, typeof s.componentWillMount == "function" && s.componentWillMount(), typeof s.UNSAFE_componentWillMount == "function" && s.UNSAFE_componentWillMount(), m !== s.state && nf.enqueueReplaceState(s, s.state, null), Oa(t, o, s, u), Ta(), s.state = t.memoizedState), typeof s.componentDidMount == "function" && (t.flags |= 4194308), o = !0;
    } else if (e === null) {
      s = t.stateNode;
      var C = t.memoizedProps, O = $i(l, C);
      s.props = O;
      var L = s.context, I = l.contextType;
      m = vo, typeof I == "object" && I !== null && (m = yt(I));
      var F = l.getDerivedStateFromProps;
      I = typeof F == "function" || typeof s.getSnapshotBeforeUpdate == "function", C = t.pendingProps !== C, I || typeof s.UNSAFE_componentWillReceiveProps != "function" && typeof s.componentWillReceiveProps != "function" || (C || L !== m) && jv(
        t,
        s,
        o,
        m
      ), Fl = !1;
      var N = t.memoizedState;
      s.state = N, Oa(t, o, s, u), Ta(), L = t.memoizedState, C || N !== L || Fl ? (typeof F == "function" && (tf(
        t,
        l,
        F,
        o
      ), L = t.memoizedState), (O = Fl || zv(
        t,
        l,
        O,
        o,
        N,
        L,
        m
      )) ? (I || typeof s.UNSAFE_componentWillMount != "function" && typeof s.componentWillMount != "function" || (typeof s.componentWillMount == "function" && s.componentWillMount(), typeof s.UNSAFE_componentWillMount == "function" && s.UNSAFE_componentWillMount()), typeof s.componentDidMount == "function" && (t.flags |= 4194308)) : (typeof s.componentDidMount == "function" && (t.flags |= 4194308), t.memoizedProps = o, t.memoizedState = L), s.props = o, s.state = L, s.context = m, o = O) : (typeof s.componentDidMount == "function" && (t.flags |= 4194308), o = !1);
    } else {
      s = t.stateNode, Ms(e, t), m = t.memoizedProps, I = $i(l, m), s.props = I, F = t.pendingProps, N = s.context, L = l.contextType, O = vo, typeof L == "object" && L !== null && (O = yt(L)), C = l.getDerivedStateFromProps, (L = typeof C == "function" || typeof s.getSnapshotBeforeUpdate == "function") || typeof s.UNSAFE_componentWillReceiveProps != "function" && typeof s.componentWillReceiveProps != "function" || (m !== F || N !== O) && jv(
        t,
        s,
        o,
        O
      ), Fl = !1, N = t.memoizedState, s.state = N, Oa(t, o, s, u), Ta();
      var P = t.memoizedState;
      m !== F || N !== P || Fl || e !== null && e.dependencies !== null && Vr(e.dependencies) ? (typeof C == "function" && (tf(
        t,
        l,
        C,
        o
      ), P = t.memoizedState), (I = Fl || zv(
        t,
        l,
        I,
        o,
        N,
        P,
        O
      ) || e !== null && e.dependencies !== null && Vr(e.dependencies)) ? (L || typeof s.UNSAFE_componentWillUpdate != "function" && typeof s.componentWillUpdate != "function" || (typeof s.componentWillUpdate == "function" && s.componentWillUpdate(o, P, O), typeof s.UNSAFE_componentWillUpdate == "function" && s.UNSAFE_componentWillUpdate(
        o,
        P,
        O
      )), typeof s.componentDidUpdate == "function" && (t.flags |= 4), typeof s.getSnapshotBeforeUpdate == "function" && (t.flags |= 1024)) : (typeof s.componentDidUpdate != "function" || m === e.memoizedProps && N === e.memoizedState || (t.flags |= 4), typeof s.getSnapshotBeforeUpdate != "function" || m === e.memoizedProps && N === e.memoizedState || (t.flags |= 1024), t.memoizedProps = o, t.memoizedState = P), s.props = o, s.state = P, s.context = O, o = I) : (typeof s.componentDidUpdate != "function" || m === e.memoizedProps && N === e.memoizedState || (t.flags |= 4), typeof s.getSnapshotBeforeUpdate != "function" || m === e.memoizedProps && N === e.memoizedState || (t.flags |= 1024), o = !1);
    }
    return s = o, Ro(e, t), o = (t.flags & 128) !== 0, s || o ? (s = t.stateNode, l = o && typeof l.getDerivedStateFromError != "function" ? null : s.render(), t.flags |= 1, e !== null && o ? (t.child = Hi(
      t,
      e.child,
      null,
      u
    ), t.child = Hi(
      t,
      null,
      l,
      u
    )) : ct(e, t, l, u), t.memoizedState = s.state, e = t.child) : e = ml(
      e,
      t,
      u
    ), e;
  }
  function Qv(e, t, l, o) {
    return Oi(), t.flags |= 256, ct(e, t, l, o), t.child;
  }
  var rf = {
    dehydrated: null,
    treeContext: null,
    retryLane: 0,
    hydrationErrors: null
  };
  function uf(e) {
    return { baseLanes: e, cachePool: $m() };
  }
  function cf(e, t, l) {
    return e = e !== null ? e.childLanes & ~l : 0, t && (e |= Zt), e;
  }
  function Zv(e, t, l) {
    var o = t.pendingProps, u = !1, s = (t.flags & 128) !== 0, m;
    if ((m = s) || (m = e !== null && e.memoizedState === null ? !1 : (xt.current & 2) !== 0), m && (u = !0, t.flags &= -129), m = (t.flags & 32) !== 0, t.flags &= -33, e === null) {
      if (Ee) {
        if (u ? Ql(t) : Zl(), (e = qe) ? (e = yy(
          e,
          un
        ), e = e !== null && e.data !== "&" ? e : null, e !== null && (t.memoizedState = {
          dehydrated: e,
          treeContext: Pl !== null ? { id: Nn, overflow: Mn } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, l = Am(e), l.return = t, t.child = l, pt = t, qe = null)) : e = null, e === null) throw Il(t);
        return ud(e) ? t.lanes = 32 : t.lanes = 536870912, null;
      }
      return s = o.children, o = o.fallback, u ? (Zl(), u = t.mode, s = ou(
        { mode: "hidden", children: s },
        u
      ), o = Ti(
        o,
        u,
        l,
        null
      ), s.return = t, o.return = t, s.sibling = o, t.child = s, o = t.child, o.memoizedState = uf(l), o.childLanes = cf(
        e,
        m,
        l
      ), t.memoizedState = rf, za(null, o)) : (Ql(t), sf(t, s));
    }
    var C = e.memoizedState;
    if (C !== null) {
      var O = C.dehydrated;
      if (O !== null)
        return dw(
          e,
          t,
          s,
          m,
          o,
          O,
          C,
          l
        );
    }
    return u ? (Zl(), u = o.fallback, s = t.mode, C = e.child, O = C.sibling, o = cl(C, {
      mode: "hidden",
      children: o.children
    }), o.subtreeFlags = C.subtreeFlags & 1206910976, O !== null ? u = cl(O, u) : (u = Ti(
      u,
      s,
      l,
      null
    ), u.flags |= 2), u.return = t, o.return = t, o.sibling = u, t.child = o, za(null, o), o = t.child, u = e.child.memoizedState, u === null ? u = uf(l) : (s = u.cachePool, s !== null ? (C = lt._currentValue, s = s.parent !== C ? { parent: C, pool: C } : s) : s = $m(), u = {
      baseLanes: u.baseLanes | l,
      cachePool: s
    }), o.memoizedState = u, o.childLanes = cf(
      e,
      m,
      l
    ), t.memoizedState = rf, za(e.child, o)) : (Ql(t), l = e.child, e = l.sibling, l = cl(l, {
      mode: "visible",
      children: o.children
    }), l.return = t, l.sibling = null, e !== null && (m = t.deletions, m === null ? (t.deletions = [e], t.flags |= 16) : m.push(e)), t.child = l, t.memoizedState = null, l);
  }
  function sf(e, t) {
    return t = ou(
      { mode: "visible", children: t },
      e.mode
    ), t.return = e, e.child = t;
  }
  function ou(e, t) {
    return e = zt(22, e, null, t), e.lanes = 0, e;
  }
  function au(e, t, l) {
    return Hi(t, e.child, null, l), e = sf(
      t,
      t.pendingProps.children
    ), e.flags |= 2, t.memoizedState = null, e;
  }
  function dw(e, t, l, o, u, s, m, C) {
    if (l)
      return t.flags & 256 ? (Ql(t), t.flags &= -257, au(
        e,
        t,
        C
      )) : t.memoizedState !== null ? (Zl(), t.child = e.child, t.flags |= 128, null) : (Zl(), s = u.fallback, m = t.mode, u = ou(
        { mode: "visible", children: u.children },
        m
      ), s = Ti(
        s,
        m,
        C,
        null
      ), s.flags |= 2, u.return = t, s.return = t, u.sibling = s, t.child = u, Hi(t, e.child, null, C), u = t.child, u.memoizedState = uf(C), u.childLanes = cf(
        e,
        o,
        C
      ), t.memoizedState = rf, za(null, u));
    if (Ql(t), ud(s)) {
      if (o = s.nextSibling && s.nextSibling.dataset, o) var O = o.dgst;
      return o = O, o !== "" && (u = Error(r(419)), u.stack = "", u.digest = o, ba({ value: u, source: null, stack: null })), au(
        e,
        t,
        C
      );
    }
    if (ot || Di(e, t, C, !1), o = (C & e.childLanes) !== 0, ot || o) {
      if (Kl.current !== null)
        return au(
          e,
          t,
          C
        );
      if (o = Ge, o !== null && (u = Mp(
        o,
        C
      ), u !== 0 && u !== m.retryLane))
        throw m.retryLane = u, Ri(e, u), Ut(o, e, u), of;
      return rd(s) || Eu(), au(
        e,
        t,
        C
      );
    }
    return rd(s) ? (t.flags |= 192, t.child = e.child, null) : (e = m.treeContext, qe = sn(s.nextSibling), pt = t, Ee = !0, Bl = null, un = !1, e !== null && Mm(t, e), t = sf(
      t,
      u.children
    ), t.flags |= 134221824, t);
  }
  function kv(e, t, l) {
    e.lanes |= t;
    var o = e.alternate;
    o !== null && (o.lanes |= t), $r(e.return, t, l);
  }
  function Jv(e) {
    for (var t = null; e !== null; ) {
      var l = e.alternate;
      l !== null && Xr(l) === null && (t = e), e = e.sibling;
    }
    return t;
  }
  function ru(e, t, l, o, u, s) {
    var m = e.memoizedState;
    m === null ? e.memoizedState = {
      isBackwards: t,
      rendering: null,
      renderingStartTime: 0,
      last: o,
      tail: l,
      tailMode: u,
      treeForkCount: s
    } : (m.isBackwards = t, m.rendering = null, m.renderingStartTime = 0, m.last = o, m.tail = l, m.tailMode = u, m.treeForkCount = s);
  }
  function ff(e) {
    var t = e.child;
    for (e.child = null; t !== null; ) {
      var l = t.sibling;
      t.sibling = e.child, e.child = t, t = l;
    }
  }
  function df(e, t, l) {
    var o = t.pendingProps, u = o.revealOrder, s = o.tail;
    o = o.children;
    var m = xt.current;
    if (t.flags & 128)
      return Aa(t, m), null;
    var C = (m & 2) !== 0;
    if (C ? (m = m & 1 | 2, t.flags |= 128) : m &= 1, Aa(t, m), u === "backwards" && e !== null ? (ff(e), ct(e, t, o, l), ff(e)) : ct(e, t, o, l), o = Ee ? xa : 0, !C && e !== null && (e.flags & 128) !== 0)
      e: for (e = t.child; e !== null; ) {
        if (e.tag === 13)
          e.memoizedState !== null && kv(e, l, t);
        else if (e.tag === 19)
          kv(e, l, t);
        else if (e.child !== null) {
          e.child.return = e, e = e.child;
          continue;
        }
        if (e === t) break e;
        for (; e.sibling === null; ) {
          if (e.return === null || e.return === t)
            break e;
          e = e.return;
        }
        e.sibling.return = e.return, e = e.sibling;
      }
    switch (u) {
      case "backwards":
        l = Jv(t.child), l === null ? (u = t.child, t.child = null) : (u = l.sibling, l.sibling = null, ff(t)), ru(
          t,
          !0,
          u,
          null,
          s,
          o
        );
        break;
      case "unstable_legacy-backwards":
        for (l = null, u = t.child, t.child = null; u !== null; ) {
          if (e = u.alternate, e !== null && Xr(e) === null) {
            t.child = u;
            break;
          }
          e = u.sibling, u.sibling = l, l = u, u = e;
        }
        ru(
          t,
          !0,
          l,
          null,
          s,
          o
        );
        break;
      case "together":
        ru(
          t,
          !1,
          null,
          null,
          void 0,
          o
        );
        break;
      case "independent":
        t.memoizedState = null;
        break;
      default:
        l = Jv(t.child), l === null ? (u = t.child, t.child = null) : (u = l.sibling, l.sibling = null), ru(
          t,
          !1,
          u,
          l,
          s,
          o
        );
    }
    return t.child;
  }
  function Wv(e, t, l) {
    var o = t.pendingProps;
    return Gl(t, t.type, o.value), ct(e, t, o.children, l), t.child;
  }
  function ml(e, t, l) {
    if (e !== null && (t.dependencies = e.dependencies), ei |= t.lanes, (l & t.childLanes) === 0)
      if (e !== null) {
        if (Di(
          e,
          t,
          l,
          !1
        ), (l & t.childLanes) === 0)
          return null;
      } else return null;
    if (e !== null && t.child !== e.child)
      throw Error(r(153));
    if (t.child !== null) {
      for (e = t.child, l = cl(e, e.pendingProps), t.child = l, l.return = t; e.sibling !== null; )
        e = e.sibling, l = l.sibling = cl(e, e.pendingProps), l.return = t;
      l.sibling = null;
    }
    return t.child;
  }
  function gf(e, t) {
    return (e.lanes & t) !== 0 ? !0 : (e = e.dependencies, !!(e !== null && Vr(e)));
  }
  function gw(e, t, l) {
    switch (t.tag) {
      case 3:
        dr(t, t.stateNode.containerInfo), Gl(t, lt, e.memoizedState.cache), Oi();
        break;
      case 27:
      case 5:
        Vc(t);
        break;
      case 4:
        dr(t, t.stateNode.containerInfo);
        break;
      case 10:
        Gl(
          t,
          t.type,
          t.memoizedProps.value
        );
        break;
      case 31:
        if (t.memoizedState !== null)
          return t.flags |= 128, Us(t), null;
        break;
      case 13:
        var o = t.memoizedState;
        if (o !== null) {
          if (o.dehydrated !== null)
            return Ql(t), t.flags |= 128, null;
          o = Di(
            e,
            t,
            l,
            !1
          );
          var u = t.child.childLanes;
          return o || (l & u) !== 0 ? Zv(e, t, l) : (Ql(t), e = ml(
            e,
            t,
            l
          ), e !== null ? e.sibling : null);
        }
        Ql(t);
        break;
      case 19:
        if (t.flags & 128)
          return df(
            e,
            t,
            l
          );
        if (u = (e.flags & 128) !== 0, o = (l & t.childLanes) !== 0, o || (Di(
          e,
          t,
          l,
          !1
        ), o = (l & t.childLanes) !== 0), u) {
          if (o)
            return df(
              e,
              t,
              l
            );
          t.flags |= 128;
        }
        if (u = t.memoizedState, u !== null && (u.rendering = null, u.tail = null, u.lastEffect = null), Aa(t, xt.current), o) break;
        return null;
      case 22:
        return t.lanes = 0, qv(
          e,
          t,
          l,
          t.pendingProps
        );
      case 24:
        Gl(t, lt, e.memoizedState.cache);
    }
    return ml(e, t, l);
  }
  function eh(e, t, l) {
    if (e !== null)
      if (e.memoizedProps !== t.pendingProps)
        ot = !0;
      else {
        if (!gf(e, l) && (t.flags & 128) === 0)
          return ot = !1, gw(
            e,
            t,
            l
          );
        ot = (e.flags & 131072) !== 0;
      }
    else
      ot = !1, Ee && (t.flags & 1048576) !== 0 && Nm(t, xa, t.index);
    switch (t.lanes = 0, t.tag) {
      case 16:
        e: {
          var o = t.pendingProps;
          if (e = ji(t.elementType), t.type = e, typeof e == "function")
            Ss(e) ? (o = $i(e, o), t.tag = 1, t = Kv(
              null,
              t,
              e,
              o,
              l
            )) : (t.tag = 0, t = af(
              null,
              t,
              e,
              o,
              l
            ));
          else {
            if (e != null) {
              var u = e.$$typeof;
              if (u === Y) {
                t.tag = 11, t = Bv(
                  null,
                  t,
                  e,
                  o,
                  l
                );
                break e;
              } else if (u === ue) {
                t.tag = 14, t = Iv(
                  null,
                  t,
                  e,
                  o,
                  l
                );
                break e;
              } else if (u === de) {
                t.tag = 10, t.type = e, t = Wv(
                  null,
                  t,
                  l
                );
                break e;
              }
            }
            throw t = be(e) || e, Error(r(306, t, ""));
          }
        }
        return t;
      case 0:
        return af(
          e,
          t,
          t.type,
          t.pendingProps,
          l
        );
      case 1:
        return o = t.type, u = $i(
          o,
          t.pendingProps
        ), Kv(
          e,
          t,
          o,
          u,
          l
        );
      case 3:
        e: {
          if (dr(
            t,
            t.stateNode.containerInfo
          ), e === null) throw Error(r(387));
          o = t.pendingProps;
          var s = t.memoizedState;
          u = s.element, Ms(e, t), Oa(t, o, null, l);
          var m = t.memoizedState;
          if (o = m.cache, Gl(t, lt, o), o !== s.cache && Rs(
            t,
            [lt],
            l,
            !0
          ), Ta(), o = m.element, s.isDehydrated)
            if (s = {
              element: o,
              isDehydrated: !1,
              cache: m.cache
            }, t.updateQueue.baseState = s, t.memoizedState = s, t.flags & 256) {
              t = Qv(
                e,
                t,
                o,
                l
              );
              break e;
            } else if (o !== u) {
              u = on(
                Error(r(424)),
                t
              ), ba(u), t = Qv(
                e,
                t,
                o,
                l
              );
              break e;
            } else {
              switch (e = t.stateNode.containerInfo, e.nodeType) {
                case 9:
                  e = e.body;
                  break;
                default:
                  e = e.nodeName === "HTML" ? e.ownerDocument.body : e;
              }
              for (qe = sn(e.firstChild), pt = t, Ee = !0, Bl = null, un = !0, l = qm(
                t,
                null,
                o,
                l
              ), t.child = l; l; )
                l.flags = l.flags & -3 | 134221824, l = l.sibling;
            }
          else {
            if (Oi(), o === u) {
              t = ml(
                e,
                t,
                l
              );
              break e;
            }
            ct(e, t, o, l);
          }
          t = t.child;
        }
        return t;
      case 26:
        return Ro(e, t), e === null ? (l = _y(
          t.type,
          null,
          t.pendingProps,
          null
        )) ? t.memoizedState = l : Ee || (t.stateNode = iy(
          t.type,
          t.pendingProps,
          An.current,
          t
        )) : t.memoizedState = _y(
          t.type,
          e.memoizedProps,
          t.pendingProps,
          e.memoizedState
        ), null;
      case 27:
        return Vc(t), e === null && Ee && (o = t.stateNode = by(
          t.type,
          t.pendingProps,
          An.current
        ), pt = t, un = !0, u = qe, ii(t.type) ? (cd = u, qe = sn(o.firstChild)) : qe = u), ct(
          e,
          t,
          t.pendingProps.children,
          l
        ), Ro(e, t), e === null && (t.flags |= 4194304), t.child;
      case 5:
        return e === null && Ee && ((u = o = qe) && (o = rE(
          o,
          t.type,
          t.pendingProps,
          un
        ), o !== null ? (t.stateNode = o, pt = t, qe = sn(o.firstChild), un = !1, u = !0) : u = !1), u || Il(t)), Vc(t), u = t.type, s = t.pendingProps, m = e !== null ? e.memoizedProps : null, o = s.children, ed(u, s) ? o = null : m !== null && ed(u, m) && (t.flags |= 32), t.memoizedState !== null && (u = Ps(
          e,
          t,
          nw,
          null,
          null,
          l
        ), qo._currentValue = u), Ro(e, t), ct(e, t, o, l), t.child;
      case 6:
        return e === null && Ee && ((e = l = qe) && (l = uE(
          l,
          t.pendingProps,
          un
        ), l !== null ? (t.stateNode = l, pt = t, qe = null, e = !0) : e = !1), e || Il(t)), null;
      case 13:
        return Zv(e, t, l);
      case 4:
        return dr(
          t,
          t.stateNode.containerInfo
        ), o = t.pendingProps, e === null ? t.child = Hi(
          t,
          null,
          o,
          l
        ) : ct(e, t, o, l), t.child;
      case 11:
        return Bv(
          e,
          t,
          t.type,
          t.pendingProps,
          l
        );
      case 7:
        return o = t.pendingProps, Ro(e, t), ct(e, t, o, l), t.child;
      case 8:
        return ct(
          e,
          t,
          t.pendingProps.children,
          l
        ), t.child;
      case 12:
        return ct(
          e,
          t,
          t.pendingProps.children,
          l
        ), t.child;
      case 10:
        return Wv(e, t, l);
      case 9:
        return u = t.type._context, o = t.pendingProps.children, Ni(t), u = yt(u), o = o(u), t.flags |= 1, ct(e, t, o, l), t.child;
      case 14:
        return Iv(
          e,
          t,
          t.type,
          t.pendingProps,
          l
        );
      case 15:
        return Gv(
          e,
          t,
          t.type,
          t.pendingProps,
          l
        );
      case 19:
        return df(e, t, l);
      case 31:
        return fw(e, t, l);
      case 22:
        return qv(
          e,
          t,
          l,
          t.pendingProps
        );
      case 24:
        return Ni(t), o = yt(lt), e === null ? (u = As(), u === null && (u = Ge, s = Ts(), u.pooledCache = s, s.refCount++, s !== null && (u.pooledCacheLanes |= l), u = s), t.memoizedState = { parent: o, cache: u }, Ns(t), Gl(t, lt, u)) : ((e.lanes & l) !== 0 && (Ms(e, t), Oa(t, null, null, l), Ta()), u = e.memoizedState, s = t.memoizedState, u.parent !== o ? (u = { parent: o, cache: o }, t.memoizedState = u, t.lanes === 0 && (t.memoizedState = t.updateQueue.baseState = u), Gl(t, lt, o)) : (o = s.cache, Gl(t, lt, o), o !== u.cache && Rs(
          t,
          [lt],
          l,
          !0
        ))), ct(
          e,
          t,
          t.pendingProps.children,
          l
        ), t.child;
      case 30:
        return t.stateNode === null && (t.stateNode = {
          autoName: null,
          paired: null,
          clones: null,
          ref: null
        }), o = t.pendingProps, o.name != null && o.name !== "auto" ? t.flags |= e === null ? 18882560 : 18874368 : Ee && Hr(t), e !== null && e.memoizedProps.name !== o.name ? t.flags |= 4194816 : Ro(e, t), ct(e, t, o.children, l), t.child;
      case 29:
        throw t.pendingProps;
    }
    throw Error(r(156, t.tag));
  }
  function vl(e) {
    e.flags |= 4;
  }
  function pf(e, t, l, o, u) {
    var s;
    if ((s = (e.mode & 32) !== 0) && (s = l === null ? Ay(t, o) : Ay(t, o) && (o.src !== l.src || o.srcSet !== l.srcSet)), s) {
      if (e.flags |= 16777216, (u & 335544128) === u)
        if (e.stateNode.complete) e.flags |= 8192;
        else if (Lh()) e.flags |= 8192;
        else
          throw Li = Gr, Ds;
    } else e.flags &= -16777217;
  }
  function th(e, t) {
    if (t.type !== "stylesheet" || (t.state.loading & 4) !== 0)
      e.flags &= -16777217;
    else if (e.flags |= 16777216, !Dy(t))
      if (Lh()) e.flags |= 8192;
      else
        throw Li = Gr, Ds;
  }
  function uu(e, t) {
    t !== null && (e.flags |= 4), e.flags & 16384 && (t = e.tag !== 22 ? Ap() : 536870912, e.lanes |= t, No |= t);
  }
  function ja(e, t) {
    if (!Ee)
      switch (e.tailMode) {
        case "visible":
          break;
        case "collapsed":
          for (var l = e.tail, o = null; l !== null; )
            l.alternate !== null && (o = l), l = l.sibling;
          o === null ? t || e.tail === null ? e.tail = null : e.tail.sibling = null : o.sibling = null;
          break;
        default:
          for (t = e.tail, l = null; t !== null; )
            t.alternate !== null && (l = t), t = t.sibling;
          l === null ? e.tail = null : l.sibling = null;
      }
  }
  function Fe(e) {
    var t = e.alternate !== null && e.alternate.child === e.child, l = 0, o = 0;
    if (t)
      for (var u = e.child; u !== null; )
        l |= u.lanes | u.childLanes, o |= u.subtreeFlags & 1206910976, o |= u.flags & 1206910976, u.return = e, u = u.sibling;
    else
      for (u = e.child; u !== null; )
        l |= u.lanes | u.childLanes, o |= u.subtreeFlags, o |= u.flags, u.return = e, u = u.sibling;
    return e.subtreeFlags |= o, e.childLanes = l, t;
  }
  function pw(e, t, l) {
    var o = t.pendingProps;
    switch (Cs(t), t.tag) {
      case 16:
      case 15:
      case 0:
      case 11:
      case 7:
      case 8:
      case 12:
      case 9:
      case 14:
        return Fe(t), null;
      case 1:
        return Fe(t), null;
      case 3:
        return l = t.stateNode, o = null, e !== null && (o = e.memoizedState.cache), t.memoizedState.cache !== o && (t.flags |= 2048), dl(lt), no(), l.pendingContext && (l.context = l.pendingContext, l.pendingContext = null), (e === null || e.child === null) && (So(t) ? vl(t) : e === null || e.memoizedState.isDehydrated && (t.flags & 256) === 0 || (t.flags |= 1024, Es())), Fe(t), null;
      case 26:
        var u = t.type, s = t.memoizedState;
        return e === null ? (vl(t), s !== null ? (Fe(t), th(t, s)) : (Fe(t), pf(
          t,
          u,
          null,
          o,
          l
        ))) : s ? s !== e.memoizedState ? (vl(t), Fe(t), th(t, s)) : (Fe(t), t.flags &= -16777217) : (e = e.memoizedProps, e !== o && vl(t), Fe(t), pf(
          t,
          u,
          e,
          o,
          l
        )), null;
      case 27:
        if (gr(t), l = An.current, u = t.type, e !== null && t.stateNode != null)
          e.memoizedProps !== o && vl(t);
        else {
          if (!o) {
            if (t.stateNode === null)
              throw Error(r(166));
            return Fe(t), t.subtreeFlags &= -33554433, null;
          }
          e = tn.current, So(t) ? zm(t) : (e = by(u, o, l), t.stateNode = e, vl(t));
        }
        return Fe(t), t.subtreeFlags &= -33554433, null;
      case 5:
        if (gr(t), u = t.type, e !== null && t.stateNode != null)
          e.memoizedProps !== o && vl(t);
        else {
          if (!o) {
            if (t.stateNode === null)
              throw Error(r(166));
            return Fe(t), t.subtreeFlags &= -33554433, null;
          }
          if (s = tn.current, So(t))
            zm(t);
          else {
            var m = Fa(
              An.current
            );
            switch (s) {
              case 1:
                s = m.createElementNS(
                  "http://www.w3.org/2000/svg",
                  u
                );
                break;
              case 2:
                s = m.createElementNS(
                  "http://www.w3.org/1998/Math/MathML",
                  u
                );
                break;
              default:
                switch (u) {
                  case "svg":
                    s = m.createElementNS(
                      "http://www.w3.org/2000/svg",
                      u
                    );
                    break;
                  case "math":
                    s = m.createElementNS(
                      "http://www.w3.org/1998/Math/MathML",
                      u
                    );
                    break;
                  case "script":
                    s = m.createElement("div"), s.innerHTML = "<script><\/script>", s = s.removeChild(
                      s.firstChild
                    );
                    break;
                  case "select":
                    s = typeof o.is == "string" ? m.createElement("select", {
                      is: o.is
                    }) : m.createElement("select"), o.multiple ? s.multiple = !0 : o.size && (s.size = o.size);
                    break;
                  default:
                    s = typeof o.is == "string" ? m.createElement(u, { is: o.is }) : m.createElement(u);
                }
            }
            s[ht] = t, s[Mt] = o;
            e: for (m = t.child; m !== null; ) {
              if (m.tag === 5 || m.tag === 6)
                s.appendChild(m.stateNode);
              else if (m.tag !== 4 && m.tag !== 27 && m.child !== null) {
                m.child.return = m, m = m.child;
                continue;
              }
              if (m === t) break e;
              for (; m.sibling === null; ) {
                if (m.return === null || m.return === t)
                  break e;
                m = m.return;
              }
              m.sibling.return = m.return, m = m.sibling;
            }
            t.stateNode = s;
            e: switch (Ct(s, u, o), u) {
              case "button":
              case "input":
              case "select":
              case "textarea":
                o = !!o.autoFocus;
                break e;
              case "img":
                o = !0;
                break e;
              default:
                o = !1;
            }
            o && vl(t);
          }
        }
        return Fe(t), t.subtreeFlags &= -33554433, pf(
          t,
          t.type,
          e === null ? null : e.memoizedProps,
          t.pendingProps,
          l
        ), null;
      case 6:
        if (e && t.stateNode != null)
          e.memoizedProps !== o && vl(t);
        else {
          if (typeof o != "string" && t.stateNode === null)
            throw Error(r(166));
          if (e = An.current, So(t)) {
            if (e = t.stateNode, l = t.memoizedProps, o = null, u = pt, u !== null)
              switch (u.tag) {
                case 27:
                case 5:
                  o = u.memoizedProps;
              }
            e[ht] = t, e = !!(e.nodeValue === l || o !== null && o.suppressHydrationWarning === !0 || ey(e.nodeValue, l)), e || Il(t, !0);
          } else
            e = Fa(e).createTextNode(
              o
            ), e[ht] = t, t.stateNode = e;
        }
        return Fe(t), null;
      case 31:
        if (l = t.memoizedState, e === null || e.memoizedState !== null) {
          if (o = So(t), l !== null) {
            if (e === null) {
              if (!o) throw Error(r(318));
              if (e = t.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(r(557));
              e[ht] = t;
            } else
              Oi(), (t.flags & 128) === 0 && (t.memoizedState = null), t.flags |= 4;
            Fe(t), e = !1;
          } else
            l = Es(), e !== null && e.memoizedState !== null && (e.memoizedState.hydrationErrors = l), e = !0;
          if (!e)
            return t.flags & 256 ? (Xt(t), t) : (Xt(t), null);
          if ((t.flags & 128) !== 0)
            throw Error(r(558));
        }
        return Fe(t), null;
      case 13:
        if (o = t.memoizedState, e === null || e.memoizedState !== null && e.memoizedState.dehydrated !== null) {
          if (u = So(t), o !== null && o.dehydrated !== null) {
            if (e === null) {
              if (!u) throw Error(r(318));
              if (u = t.memoizedState, u = u !== null ? u.dehydrated : null, !u) throw Error(r(317));
              u[ht] = t;
            } else
              Oi(), (t.flags & 128) === 0 && (t.memoizedState = null), t.flags |= 4;
            Fe(t), u = !1;
          } else
            u = Es(), e !== null && e.memoizedState !== null && (e.memoizedState.hydrationErrors = u), u = !0;
          if (!u)
            return t.flags & 256 ? (Xt(t), t) : (Xt(t), null);
        }
        return Xt(t), (t.flags & 128) !== 0 ? (t.lanes = l, t) : (l = o !== null, e = e !== null && e.memoizedState !== null, l && (o = t.child, u = null, o.alternate !== null && o.alternate.memoizedState !== null && o.alternate.memoizedState.cachePool !== null && (u = o.alternate.memoizedState.cachePool.pool), s = null, o.memoizedState !== null && o.memoizedState.cachePool !== null && (s = o.memoizedState.cachePool.pool), s !== u && (o.flags |= 2048)), l !== e && l && (t.child.flags |= 8192), uu(t, t.updateQueue), Fe(t), null);
      case 4:
        return no(), e === null && Qf(t.stateNode.containerInfo), t.flags |= 67108864, Fe(t), null;
      case 10:
        return dl(t.type), Fe(t), null;
      case 19:
        if ($s(t), o = t.memoizedState, o === null) return Fe(t), null;
        if (u = (t.flags & 128) !== 0, s = o.rendering, s === null)
          if (u) ja(o, !1);
          else {
            if (Je !== 0 || e !== null && (e.flags & 128) !== 0)
              for (e = t.child; e !== null; ) {
                if (s = Xr(e), s !== null) {
                  for (t.flags |= 128, ja(o, !1), e = s.updateQueue, t.updateQueue = e, uu(t, e), t.subtreeFlags = 0, e = l, l = t.child; l !== null; )
                    Om(l, e), l = l.sibling;
                  return Aa(
                    t,
                    xt.current & 1 | 2
                  ), Ee && sl(t, o.treeForkCount), t.child;
                }
                e = e.sibling;
              }
            o.tail !== null && It() > xu && (t.flags |= 128, u = !0, ja(o, !1), t.lanes = 4194304);
          }
        else {
          if (!u)
            if (e = Xr(s), e !== null) {
              if (t.flags |= 128, u = !0, e = e.updateQueue, t.updateQueue = e, uu(t, e), ja(o, !0), o.tail === null && o.tailMode !== "collapsed" && o.tailMode !== "visible" && !s.alternate && !Ee)
                return Fe(t), null;
            } else
              2 * It() - o.renderingStartTime > xu && l !== 536870912 && (t.flags |= 128, u = !0, ja(o, !1), t.lanes = 4194304);
          o.isBackwards ? (s.sibling = t.child, t.child = s) : (e = o.last, e !== null ? e.sibling = s : t.child = s, o.last = s);
        }
        if (o.tail !== null) {
          e = o.tail;
          e: {
            for (l = e; l !== null; ) {
              if (l.alternate !== null) {
                l = !1;
                break e;
              }
              l = l.sibling;
            }
            l = !0;
          }
          return o.rendering = e, o.tail = e.sibling, o.renderingStartTime = It(), e.sibling = null, s = xt.current, s = u ? s & 1 | 2 : s & 1, o.tailMode === "visible" || o.tailMode === "collapsed" || !l || Ee ? Aa(t, s) : (l = s, Me(St, t), Me(xt, l), Rt === null && (Rt = t)), Ee && sl(t, o.treeForkCount), e;
        }
        return Fe(t), null;
      case 22:
      case 23:
        return Xt(t), Hs(), o = t.memoizedState !== null, e !== null ? e.memoizedState !== null !== o && (t.flags |= 8192) : o && (t.flags |= 8192), o ? (l & 536870912) !== 0 && (t.flags & 128) === 0 && (Fe(t), t.subtreeFlags & 6 && (t.flags |= 8192)) : Fe(t), l = t.updateQueue, l !== null && uu(t, l.retryQueue), l = null, e !== null && e.memoizedState !== null && e.memoizedState.cachePool !== null && (l = e.memoizedState.cachePool.pool), o = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (o = t.memoizedState.cachePool.pool), o !== l && (t.flags |= 2048), e !== null && Xe(zi), null;
      case 24:
        return l = null, e !== null && (l = e.memoizedState.cache), t.memoizedState.cache !== l && (t.flags |= 2048), dl(lt), Fe(t), null;
      case 25:
        return null;
      case 30:
        return t.flags |= 33554432, Fe(t), null;
    }
    throw Error(r(156, t.tag));
  }
  function mw(e, t) {
    switch (Cs(t), t.tag) {
      case 1:
        return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 3:
        return dl(lt), no(), e = t.flags, (e & 65536) !== 0 && (e & 128) === 0 ? (t.flags = e & -65537 | 128, t) : null;
      case 26:
      case 27:
      case 5:
        return gr(t), null;
      case 31:
        if (t.memoizedState !== null) {
          if (Xt(t), t.alternate === null)
            throw Error(r(340));
          Oi();
        }
        return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 13:
        if (Xt(t), e = t.memoizedState, e !== null && e.dehydrated !== null) {
          if (t.alternate === null)
            throw Error(r(340));
          Oi();
        }
        return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 19:
        return $s(t), e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, e = t.memoizedState, e !== null && (e.rendering = null, e.tail = null), t.flags |= 4, t) : null;
      case 4:
        return no(), null;
      case 10:
        return dl(t.type), null;
      case 22:
      case 23:
        return Xt(t), Hs(), e !== null && Xe(zi), e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 24:
        return dl(lt), null;
      case 25:
        return null;
      default:
        return null;
    }
  }
  function nh(e, t) {
    switch (Cs(t), t.tag) {
      case 3:
        dl(lt), no();
        break;
      case 26:
      case 27:
      case 5:
        gr(t);
        break;
      case 4:
        no();
        break;
      case 31:
        t.memoizedState !== null && Xt(t);
        break;
      case 13:
        Xt(t);
        break;
      case 19:
        $s(t);
        break;
      case 10:
        dl(t.type);
        break;
      case 22:
      case 23:
        Xt(t), Hs(), e !== null && Xe(zi);
        break;
      case 24:
        dl(lt);
    }
  }
  function La(e, t) {
    try {
      var l = t.updateQueue, o = l !== null ? l.lastEffect : null;
      if (o !== null) {
        var u = o.next;
        l = u;
        do {
          if ((l.tag & e) === e) {
            o = void 0;
            var s = l.create, m = l.inst;
            o = s(), m.destroy = o;
          }
          l = l.next;
        } while (l !== u);
      }
    } catch (C) {
      Ve(t, t.return, C);
    }
  }
  function kl(e, t, l) {
    try {
      var o = t.updateQueue, u = o !== null ? o.lastEffect : null;
      if (u !== null) {
        var s = u.next;
        o = s;
        do {
          if ((o.tag & e) === e) {
            var m = o.inst, C = m.destroy;
            if (C !== void 0) {
              m.destroy = void 0, u = t;
              var O = l, L = C;
              try {
                L();
              } catch (I) {
                Ve(
                  u,
                  O,
                  I
                );
              }
            }
          }
          o = o.next;
        } while (o !== s);
      }
    } catch (I) {
      Ve(t, t.return, I);
    }
  }
  function lh(e) {
    var t = e.updateQueue;
    if (t !== null) {
      var l = e.stateNode;
      try {
        Ym(t, l);
      } catch (o) {
        Ve(e, e.return, o);
      }
    }
  }
  function ih(e, t, l) {
    l.props = $i(
      e.type,
      e.memoizedProps
    ), l.state = e.memoizedState;
    try {
      l.componentWillUnmount();
    } catch (o) {
      Ve(e, t, o);
    }
  }
  function zn(e, t) {
    try {
      var l = e.ref;
      if (l !== null) {
        switch (e.tag) {
          case 26:
          case 27:
          case 5:
            var o = e.stateNode;
            break;
          case 30:
            var u = e.stateNode, s = rl(e.memoizedProps, u);
            (u.ref === null || u.ref.name !== s) && (u.ref = fy(s)), o = u.ref;
            break;
          case 7:
            if (e.stateNode === null) {
              var m = new Jt(e);
              v(
                e.child,
                !1,
                oE,
                m,
                void 0,
                void 0
              ), e.stateNode = m;
            }
            o = e.stateNode;
            break;
          default:
            o = e.stateNode;
        }
        typeof l == "function" ? e.refCleanup = l(o) : l.current = o;
      }
    } catch (C) {
      Ve(e, t, C);
    }
  }
  function bt(e, t) {
    var l = e.ref, o = e.refCleanup;
    if (l !== null)
      if (typeof o == "function")
        try {
          o();
        } catch (u) {
          Ve(e, t, u);
        } finally {
          e.refCleanup = null, e = e.alternate, e != null && (e.refCleanup = null);
        }
      else if (typeof l == "function")
        try {
          l(null);
        } catch (u) {
          Ve(e, t, u);
        }
      else l.current = null;
  }
  function cu(e, t) {
    if ((e.tag === 5 || e.tag === 27 || e.tag === 6) && e.alternate === null && t !== null)
      for (var l = 0; l < t.length; l++)
        hy(
          e.stateNode,
          t[l]
        );
  }
  function oh(e) {
    for (var t = e.return; t !== null && (vf(t) && hy(e.stateNode, t.stateNode), !mf(t)); )
      t = t.return;
  }
  function Ha(e) {
    for (var t = e.return; t !== null && (vf(t) && aE(e.stateNode, t.stateNode), !mf(t)); )
      t = t.return;
  }
  function mf(e) {
    return e.tag === 5 || e.tag === 3 || e.tag === 27;
  }
  function vf(e) {
    return e && e.tag === 7 && e.stateNode !== null;
  }
  function hf(e) {
    var t = e.type, l = e.memoizedProps, o = e.stateNode;
    try {
      e: switch (t) {
        case "button":
        case "input":
        case "select":
        case "textarea":
          l.autoFocus && o.focus();
          break e;
        case "img":
          l.src ? o.src = l.src : l.srcSet && (o.srcset = l.srcSet);
      }
    } catch (u) {
      Ve(e, e.return, u);
    }
  }
  function yf(e, t, l) {
    try {
      var o = e.stateNode;
      Bw(o, e.type, l, t), o[Mt] = t;
    } catch (u) {
      Ve(e, e.return, u);
    }
  }
  function ah(e) {
    return e.tag === 5 || e.tag === 3 || e.tag === 26 || e.tag === 27 && ii(e.type) || e.tag === 4;
  }
  function Sf(e) {
    e: for (; ; ) {
      for (; e.sibling === null; ) {
        if (e.return === null || ah(e.return)) return null;
        e = e.return;
      }
      for (e.sibling.return = e.return, e = e.sibling; e.tag !== 5 && e.tag !== 6 && e.tag !== 18; ) {
        if (e.tag === 27 && ii(e.type) || e.flags & 2 || e.child === null || e.tag === 4) continue e;
        e.child.return = e, e = e.child;
      }
      if (!(e.flags & 2)) return e.stateNode;
    }
  }
  function xf(e, t, l, o) {
    var u = e.tag;
    if (u === 5 || u === 6)
      u = e.stateNode, t ? (l.nodeType === 9 ? l.body : l.nodeName === "HTML" ? l.ownerDocument.body : l).insertBefore(u, t) : (t = l.nodeType === 9 ? l.body : l.nodeName === "HTML" ? l.ownerDocument.body : l, t.appendChild(u), l = l._reactRootContainer, l != null || t.onclick !== null || (t.onclick = Dn)), cu(e, o), ze = !0;
    else if (u !== 4 && (u === 27 && (cu(e, o), o = null, ii(e.type) && (l = e.stateNode, t = null)), e = e.child, e !== null))
      for (xf(
        e,
        t,
        l,
        o
      ), e = e.sibling; e !== null; )
        xf(
          e,
          t,
          l,
          o
        ), e = e.sibling;
  }
  function su(e, t, l, o) {
    var u = e.tag;
    if (u === 5 || u === 6)
      u = e.stateNode, t ? l.insertBefore(u, t) : l.appendChild(u), cu(e, o), ze = !0;
    else if (u !== 4 && (u === 27 && (cu(e, o), o = null, ii(e.type) && (l = e.stateNode)), e = e.child, e !== null))
      for (su(
        e,
        t,
        l,
        o
      ), e = e.sibling; e !== null; )
        su(
          e,
          t,
          l,
          o
        ), e = e.sibling;
  }
  function rh(e) {
    var t = e.stateNode, l = e.memoizedProps;
    try {
      for (var o = e.type, u = t.attributes; u.length; )
        t.removeAttributeNode(u[0]);
      Ct(t, o, l), t[ht] = e, t[Mt] = l;
    } catch (s) {
      Ve(e, e.return, s);
    }
  }
  var fu = !1, Kt = null;
  function uh(e) {
    (e.tag === 30 || (e.subtreeFlags & 33554432) !== 0) && (fu = !0);
  }
  var jn = null;
  function ch() {
    var e = jn;
    return jn = null, e;
  }
  var jt = 0;
  function To(e, t, l, o, u) {
    return jt = 0, sh(
      e.child,
      t,
      l,
      o,
      u
    );
  }
  function sh(e, t, l, o, u) {
    for (var s = !1; e !== null; ) {
      if (e.tag === 5) {
        var m = e.stateNode;
        if (o !== null) {
          var C = ld(m);
          o.push(C), C.view && (s = !0);
        } else
          s || ld(m).view && (s = !0);
        fu = !0, cy(
          m,
          jt === 0 ? t : t + "_" + jt,
          l
        ), jt++;
      } else (e.tag !== 22 || e.memoizedState === null) && (e.tag === 30 && u || sh(
        e.child,
        t,
        l,
        o,
        u
      ) && (s = !0));
      e = e.sibling;
    }
    return s;
  }
  function Ln(e, t) {
    for (; e !== null; )
      e.tag === 5 ? sy(e.stateNode, e.memoizedProps) : (e.tag !== 22 || e.memoizedState === null) && (e.tag === 30 && t || Ln(
        e.child,
        t
      )), e = e.sibling;
  }
  function du(e) {
    if ((e.subtreeFlags & 18874368) !== 0)
      for (e = e.child; e !== null; ) {
        if ((e.tag !== 22 || e.memoizedState === null) && (du(e), e.tag === 30 && (e.flags & 18874368) !== 0 && e.stateNode.paired)) {
          var t = e.memoizedProps;
          if (t.name == null || t.name === "auto")
            throw Error(r(544));
          var l = t.name;
          t = ul(t.default, t.share), t !== "none" && (To(
            e,
            l,
            t,
            null,
            !1
          ) || Ln(e.child, !1));
        }
        e = e.sibling;
      }
  }
  function bf(e, t) {
    if (e.tag === 30) {
      var l = e.stateNode, o = e.memoizedProps, u = rl(o, l), s = ul(
        o.default,
        l.paired ? o.share : o.enter
      );
      s !== "none" ? To(e, u, s, null, !1) ? (du(e), l.paired || t || Lo(e, o.onEnter)) : Ln(e.child, !1) : du(e);
    } else if ((e.subtreeFlags & 33554432) !== 0)
      for (e = e.child; e !== null; )
        bf(e, t), e = e.sibling;
    else du(e);
  }
  function Cf(e) {
    if (Kt !== null && Kt.size !== 0) {
      var t = Kt;
      if ((e.subtreeFlags & 18874368) !== 0)
        for (e = e.child; e !== null; ) {
          if (e.tag !== 22 || e.memoizedState === null) {
            if (e.tag === 30 && (e.flags & 18874368) !== 0) {
              var l = e.memoizedProps, o = l.name;
              if (o != null && o !== "auto") {
                var u = t.get(o);
                if (u !== void 0) {
                  var s = ul(
                    l.default,
                    l.share
                  );
                  if (s !== "none" && (To(
                    e,
                    o,
                    s,
                    null,
                    !1
                  ) ? (s = e.stateNode, u.paired = s, s.paired = u, Lo(e, l.onShare)) : Ln(e.child, !1)), t.delete(o), t.size === 0) break;
                }
              }
            }
            Cf(e);
          }
          e = e.sibling;
        }
    }
  }
  function wf(e) {
    if (e.tag === 30) {
      var t = e.memoizedProps, l = rl(t, e.stateNode), o = Kt !== null ? Kt.get(l) : void 0, u = ul(
        t.default,
        o !== void 0 ? t.share : t.exit
      );
      u !== "none" && (To(e, l, u, null, !1) ? o !== void 0 ? (u = e.stateNode, o.paired = u, u.paired = o, Kt.delete(l), Lo(e, t.onShare)) : Lo(e, t.onExit) : Ln(e.child, !1)), Kt !== null && Cf(e);
    } else if ((e.subtreeFlags & 33554432) !== 0)
      for (e = e.child; e !== null; )
        wf(e), e = e.sibling;
    else
      Kt !== null && Cf(e);
  }
  function fh(e) {
    for (e = e.child; e !== null; ) {
      if (e.tag === 30) {
        var t = e.memoizedProps, l = rl(t, e.stateNode);
        t = ul(t.default, t.update), e.flags &= -5, t !== "none" && To(
          e,
          l,
          t,
          e.memoizedState = [],
          !1
        );
      } else
        (e.subtreeFlags & 33554432) !== 0 && fh(e);
      e = e.sibling;
    }
  }
  function Ef(e) {
    if ((e.subtreeFlags & 18874368) !== 0)
      for (e = e.child; e !== null; ) {
        if (e.tag !== 22 || e.memoizedState === null) {
          if (e.tag === 30 && (e.flags & 18874368) !== 0) {
            var t = e.stateNode;
            t.paired !== null && (t.paired = null, Ln(e.child, !1));
          }
          Ef(e);
        }
        e = e.sibling;
      }
  }
  function gu(e) {
    if (e.tag === 30)
      e.stateNode.paired = null, Ln(e.child, !1), Ef(e);
    else if ((e.subtreeFlags & 33554432) !== 0)
      for (e = e.child; e !== null; )
        gu(e), e = e.sibling;
    else Ef(e);
  }
  function dh(e) {
    for (e = e.child; e !== null; )
      e.tag === 30 ? Ln(e.child, !1) : (e.subtreeFlags & 33554432) !== 0 && dh(e), e = e.sibling;
  }
  function _f(e, t, l, o, u, s, m) {
    for (var C = !1; t !== null; ) {
      if (t.tag === 5) {
        var O = t.stateNode;
        if (s !== null && jt < s.length) {
          var L = s[jt], I = ld(O);
          (L.view || I.view) && (C = !0);
          var F;
          if (F = (e.flags & 4) === 0)
            if (I.clip) F = !0;
            else {
              F = L.rect;
              var N = I.rect;
              F = F.y !== N.y || F.x !== N.x || F.height !== N.height || F.width !== N.width;
            }
          F && (e.flags |= 4), I.abs ? I = !L.abs : (L = L.rect, I = I.rect, I = L.height !== I.height || L.width !== I.width), I && (e.flags |= 32);
        } else e.flags |= 32;
        (e.flags & 4) !== 0 && cy(
          O,
          jt === 0 ? l : l + "_" + jt,
          u
        ), C && (e.flags & 4) !== 0 || (jn === null && (jn = []), jn.push(
          O,
          jt === 0 ? o : o + "_" + jt,
          t.memoizedProps
        )), jt++;
      } else (t.tag !== 22 || t.memoizedState === null) && (t.tag === 30 && m ? e.flags |= t.flags & 32 : _f(
        e,
        t.child,
        l,
        o,
        u,
        s,
        m
      ) && (C = !0));
      t = t.sibling;
    }
    return C;
  }
  function gh(e, t) {
    for (e = e.child; e !== null; ) {
      if (e.tag === 30) {
        var l = e.memoizedProps, o = e.stateNode, u = rl(l, o), s = ul(l.default, l.update), m;
        m = e.memoizedState, e.memoizedState = null, o = e;
        var C = e.child;
        jt = 0, u = _f(
          o,
          C,
          u,
          u,
          s,
          m,
          !1
        ), (e.flags & 4) !== 0 && u && Lo(e, l.onUpdate);
      } else
        (e.subtreeFlags & 33554432) !== 0 && gh(e);
      e = e.sibling;
    }
  }
  var mt = !1, He = !1, Hn = !1, Rf = !1, ph = typeof WeakSet == "function" ? WeakSet : Set, vt = null, Un = !1, Ua = !1, pu = !1, Tf = !1;
  function vw(e, t, l) {
    if (e = e.containerInfo, Jf = Fo, e = ym(e), ds(e)) {
      if ("selectionStart" in e)
        var o = {
          start: e.selectionStart,
          end: e.selectionEnd
        };
      else
        e: {
          o = (o = e.ownerDocument) && o.defaultView || window;
          var u = o.getSelection && o.getSelection();
          if (u && u.rangeCount !== 0) {
            o = u.anchorNode;
            var s = u.anchorOffset, m = u.focusNode;
            u = u.focusOffset;
            try {
              o.nodeType, m.nodeType;
            } catch {
              o = null;
              break e;
            }
            var C = 0, O = -1, L = -1, I = 0, F = 0, N = e, P = null;
            t: for (; ; ) {
              for (var ee; N !== o || s !== 0 && N.nodeType !== 3 || (O = C + s), N !== m || u !== 0 && N.nodeType !== 3 || (L = C + u), N.nodeType === 3 && (C += N.nodeValue.length), (ee = N.firstChild) !== null; )
                P = N, N = ee;
              for (; ; ) {
                if (N === e) break t;
                if (P === o && ++I === s && (O = C), P === m && ++F === u && (L = C), (ee = N.nextSibling) !== null) break;
                N = P, P = N.parentNode;
              }
              N = ee;
            }
            o = O === -1 || L === -1 ? null : { start: O, end: L };
          } else o = null;
        }
      o = o || { start: 0, end: 0 };
    } else o = null;
    for (Wf = { focusedElem: e, selectionRange: o }, Fo = !1, l = (l & 335544064) === l, vt = t, t = l ? 9270 : 1024; vt !== null; ) {
      if (e = vt, l && (o = e.deletions, o !== null))
        for (s = 0; s < o.length; s++)
          l && wf(o[s]);
      if (e.alternate === null && (e.flags & 2) !== 0)
        l && uh(e), mu(l);
      else {
        if (e.tag === 22) {
          if (o = e.alternate, e.memoizedState !== null) {
            o !== null && o.memoizedState === null && l && wf(o), mu(l);
            continue;
          } else if (o !== null && o.memoizedState !== null) {
            l && uh(e), mu(l);
            continue;
          }
        }
        o = e.child, (e.subtreeFlags & t) !== 0 && o !== null ? (o.return = e, vt = o) : (l && fh(e), mu(l));
      }
    }
    Kt = null;
  }
  function mu(e) {
    for (; vt !== null; ) {
      var t = vt, l = e, o = t.alternate, u = t.flags;
      switch (t.tag) {
        case 0:
        case 11:
        case 15:
          break;
        case 1:
          if ((u & 1024) !== 0 && o !== null) {
            l = void 0, u = o.memoizedProps, o = o.memoizedState;
            var s = t.stateNode;
            try {
              var m = $i(
                t.type,
                u
              );
              l = s.getSnapshotBeforeUpdate(
                m,
                o
              ), s.__reactInternalSnapshotBeforeUpdate = l;
            } catch (C) {
              Ve(t, t.return, C);
            }
          }
          break;
        case 3:
          if ((u & 1024) !== 0) {
            if (o = t.stateNode.containerInfo, l = o.nodeType, l === 9)
              ad(o);
            else if (l === 1)
              switch (o.nodeName) {
                case "HEAD":
                case "HTML":
                case "BODY":
                  ad(o);
                  break;
                default:
                  o.textContent = "";
              }
          }
          break;
        case 5:
        case 26:
        case 27:
        case 6:
        case 4:
        case 17:
          break;
        case 30:
          l && o !== null && (l = rl(
            o.memoizedProps,
            o.stateNode
          ), u = t.memoizedProps, u = ul(u.default, u.update), u !== "none" && To(
            o,
            l,
            u,
            o.memoizedState = [],
            !0
          ));
          break;
        default:
          if ((u & 1024) !== 0) throw Error(r(163));
      }
      if (o = t.sibling, o !== null) {
        o.return = t.return, vt = o;
        break;
      }
      vt = t.return;
    }
  }
  function mh(e, t, l) {
    var o = l.flags;
    switch (l.tag) {
      case 0:
      case 11:
      case 15:
        $n(e, l), o & 4 && La(5, l);
        break;
      case 1:
        if ($n(e, l), o & 4)
          if (e = l.stateNode, t === null)
            try {
              e.componentDidMount();
            } catch (m) {
              Ve(l, l.return, m);
            }
          else {
            var u = $i(
              l.type,
              t.memoizedProps
            );
            t = t.memoizedState;
            try {
              e.componentDidUpdate(
                u,
                t,
                e.__reactInternalSnapshotBeforeUpdate
              );
            } catch (m) {
              Ve(
                l,
                l.return,
                m
              );
            }
          }
        o & 64 && lh(l), o & 512 && zn(l, l.return);
        break;
      case 3:
        if ($n(e, l), o & 64 && (e = l.updateQueue, e !== null)) {
          if (t = null, l.child !== null)
            switch (l.child.tag) {
              case 27:
              case 5:
                t = l.child.stateNode;
                break;
              case 1:
                t = l.child.stateNode;
            }
          try {
            Ym(e, t);
          } catch (m) {
            Ve(l, l.return, m);
          }
        }
        break;
      case 27:
        t === null && o & 4 && rh(l);
      case 26:
      case 5:
        $n(e, l), t === null && o & 4 && hf(l), o & 512 && zn(l, l.return);
        break;
      case 12:
        $n(e, l);
        break;
      case 31:
        $n(e, l), o & 4 && Sh(e, l);
        break;
      case 13:
        $n(e, l), o & 4 && xh(e, l), o & 64 && (e = l.memoizedState, e !== null && (e = e.dehydrated, e !== null && (l = Ow.bind(
          null,
          l
        ), cE(e, l))));
        break;
      case 22:
        if (o = l.memoizedState !== null || mt, !o) {
          var s = t !== null && t.memoizedState !== null || He;
          t = mt, u = He, mt = o, (He = s) && !u ? (o = 2, (l.subtreeFlags & 8772) !== 0 && (o |= 1), Cn(
            e,
            l,
            o
          )) : $n(e, l), mt = t, He = u;
        }
        break;
      case 30:
        $n(e, l), o & 512 && zn(l, l.return);
        break;
      case 7:
        o & 512 && zn(l, l.return);
      default:
        $n(e, l);
    }
  }
  function Of(e, t) {
    for (e = e.child; e !== null; )
      vh(e, t), e = e.sibling;
  }
  function vh(e, t) {
    switch (e.tag) {
      case 5:
      case 26:
        try {
          var l = e.stateNode;
          if (t) {
            var o = l.style;
            typeof o.setProperty == "function" ? o.setProperty("display", "none", "important") : o.display = "none";
          } else {
            var u = e.stateNode, s = e.memoizedProps.style, m = s != null && s.hasOwnProperty("display") ? s.display : null;
            u.style.display = m == null || typeof m == "boolean" ? "" : ("" + m).trim();
          }
        } catch (O) {
          Ve(e, e.return, O);
        }
        Af(e, t);
        break;
      case 6:
        try {
          e.stateNode.nodeValue = t ? "" : e.memoizedProps, ze = !0;
        } catch (O) {
          Ve(e, e.return, O);
        }
        break;
      case 18:
        try {
          var C = e.stateNode;
          t ? uy(C, !0) : uy(e.stateNode, !1);
        } catch (O) {
          Ve(e, e.return, O);
        }
        break;
      case 22:
      case 23:
        e.memoizedState === null && Of(e, t);
        break;
      default:
        Of(e, t);
    }
  }
  function Af(e, t) {
    if (e.subtreeFlags & 67108864)
      for (e = e.child; e !== null; ) {
        e: {
          var l = e, o = t;
          switch (l.tag) {
            case 4:
              vh(l, o);
              break e;
            case 22:
              l.memoizedState === null && Af(l, o);
              break e;
            default:
              Af(l, o);
          }
        }
        e = e.sibling;
      }
  }
  function hh(e) {
    var t = e.alternate;
    t !== null && (e.alternate = null, hh(t)), e.child = null, e.deletions = null, e.sibling = null, e.tag === 5 && (t = e.stateNode, t !== null && xr(t)), e.stateNode = null, e.return = null, e.dependencies = null, e.memoizedProps = null, e.memoizedState = null, e.pendingProps = null, e.stateNode = null, e.updateQueue = null;
  }
  var Ke = null, Lt = !1;
  function xn(e, t, l) {
    for (l = l.child; l !== null; )
      yh(e, t, l), l = l.sibling;
  }
  function yh(e, t, l) {
    if (Gt && typeof Gt.onCommitFiberUnmount == "function")
      try {
        Gt.onCommitFiberUnmount(aa, l);
      } catch {
      }
    switch (l.tag) {
      case 26:
        He || bt(l, t), xn(
          e,
          t,
          l
        ), l.memoizedState ? l.memoizedState.count-- : l.stateNode && !He && (l = l.stateNode, l.parentNode.removeChild(l));
        break;
      case 27:
        He || bt(l, t), Ha(l);
        var o = Ke, u = Lt;
        ii(l.type) && (Ke = l.stateNode, Lt = !1), xn(
          e,
          t,
          l
        ), Cy(
          l.stateNode,
          l.type,
          l.memoizedProps
        ), Ke = o, Lt = u;
        break;
      case 5:
        He || bt(l, t), Ha(l);
      case 6:
        if (l.tag === 6 && Ha(l), o = Ke, u = Lt, Ke = null, xn(
          e,
          t,
          l
        ), Ke = o, Lt = u, Ke !== null)
          if (Lt)
            try {
              (Ke.nodeType === 9 ? Ke.body : Ke.nodeName === "HTML" ? Ke.ownerDocument.body : Ke).removeChild(l.stateNode), ze = !0;
            } catch (s) {
              Ve(
                l,
                t,
                s
              );
            }
          else
            try {
              Ke.removeChild(l.stateNode), ze = !0;
            } catch (s) {
              Ve(
                l,
                t,
                s
              );
            }
        break;
      case 18:
        Ke !== null && (Lt ? (e = Ke, ry(
          e.nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e,
          l.stateNode
        ), Yo(e)) : ry(Ke, l.stateNode));
        break;
      case 4:
        o = Ke, u = Lt, Ke = l.stateNode.containerInfo, Lt = !0, xn(
          e,
          t,
          l
        ), Ke = o, Lt = u;
        break;
      case 0:
      case 11:
      case 14:
      case 15:
        kl(2, l, t), He || kl(4, l, t), xn(
          e,
          t,
          l
        );
        break;
      case 1:
        He || (bt(l, t), o = l.stateNode, typeof o.componentWillUnmount == "function" && ih(
          l,
          t,
          o
        )), xn(
          e,
          t,
          l
        );
        break;
      case 21:
        xn(
          e,
          t,
          l
        );
        break;
      case 22:
        He = (o = He) || l.memoizedState !== null, xn(
          e,
          t,
          l
        ), He = o;
        break;
      case 30:
        bt(l, t), xn(
          e,
          t,
          l
        );
        break;
      case 7:
        He || bt(l, t), xn(
          e,
          t,
          l
        );
        break;
      default:
        xn(
          e,
          t,
          l
        );
    }
  }
  function Sh(e, t) {
    if (t.memoizedState === null && (e = t.alternate, e !== null && (e = e.memoizedState, e !== null))) {
      e = e.dehydrated;
      try {
        Yo(e);
      } catch (l) {
        Ve(t, t.return, l);
      }
    }
  }
  function xh(e, t) {
    if (t.memoizedState === null && (e = t.alternate, e !== null && (e = e.memoizedState, e !== null && (e = e.dehydrated, e !== null))))
      try {
        Yo(e);
      } catch (l) {
        Ve(t, t.return, l);
      }
  }
  function hw(e) {
    switch (e.tag) {
      case 31:
      case 13:
      case 19:
        var t = e.stateNode;
        return t === null && (t = e.stateNode = new ph()), t;
      case 22:
        return e = e.stateNode, t = e._retryCache, t === null && (t = e._retryCache = new ph()), t;
      default:
        throw Error(r(435, e.tag));
    }
  }
  function vu(e, t) {
    var l = hw(e);
    t.forEach(function(o) {
      if (!l.has(o)) {
        l.add(o);
        var u = Aw.bind(null, e, o);
        o.then(u, u);
      }
    });
  }
  function Dt(e, t, l) {
    var o = t.deletions;
    if (o !== null)
      for (var u = 0; u < o.length; u++) {
        var s = o[u], m = e, C = t, O = C;
        e: for (; O !== null; ) {
          switch (O.tag) {
            case 27:
              if (ii(O.type)) {
                Ke = O.stateNode, Lt = !1;
                break e;
              }
              break;
            case 5:
              Ke = O.stateNode, Lt = !1;
              break e;
            case 3:
            case 4:
              Ke = O.stateNode.containerInfo, Lt = !0;
              break e;
          }
          O = O.return;
        }
        if (Ke === null) throw Error(r(160));
        yh(m, C, s), Ke = null, Lt = !1, m = s.alternate, m !== null && (m.return = null), s.return = null;
      }
    if (t.subtreeFlags & 13886)
      for (t = t.child; t !== null; )
        bh(t, e, l), t = t.sibling;
  }
  var bn = null;
  function bh(e, t, l) {
    var o = e.alternate, u = e.flags;
    switch (e.tag) {
      case 0:
      case 11:
      case 14:
      case 15:
        if (u & 4 && (o = e.updateQueue, o = o !== null ? o.events : null, o !== null))
          for (var s = 0; s < o.length; s++) {
            var m = o[s];
            m.ref.impl = m.nextImpl;
          }
        Dt(t, e, l), Nt(e), u & 4 && (kl(3, e, e.return), La(3, e), kl(5, e, e.return));
        break;
      case 1:
        Dt(t, e, l), Nt(e), u & 512 && (He || o === null || bt(o, o.return)), u & 64 && mt && (e = e.updateQueue, e !== null && (t = e.callbacks, t !== null && (l = e.shared.hiddenCallbacks, e.shared.hiddenCallbacks = l === null ? t : l.concat(t))));
        break;
      case 26:
        if (s = bn, Dt(t, e, l), Nt(e), u & 512 && (He || o === null || bt(o, o.return)), u & 4)
          if (u = o !== null ? o.memoizedState : null, l = e.memoizedState, o === null)
            if (l === null)
              if (e.stateNode === null)
                if (mt)
                  e.stateNode = iy(
                    e.type,
                    e.memoizedProps,
                    t.containerInfo,
                    e
                  );
                else {
                  e: {
                    t = e.type, l = e.memoizedProps, u = s.ownerDocument || s;
                    t: switch (t) {
                      case "title":
                        o = u.getElementsByTagName("title")[0], (!o || o[ca] || o[ht] || o.namespaceURI === "http://www.w3.org/2000/svg" || o.hasAttribute("itemprop")) && (o = u.createElement(t), u.head.insertBefore(
                          o,
                          u.querySelector("head > title")
                        )), Ct(o, t, l), o[ht] = e, gt(o), t = o;
                        break e;
                      case "link":
                        if (s = Oy(
                          "link",
                          "href",
                          u
                        ).get(t + (l.href || ""))) {
                          for (m = 0; m < s.length; m++)
                            if (o = s[m], o.getAttribute("href") === (l.href == null || l.href === "" ? null : l.href) && o.getAttribute("rel") === (l.rel == null ? null : l.rel) && o.getAttribute("title") === (l.title == null ? null : l.title) && o.getAttribute("crossorigin") === (l.crossOrigin == null ? null : l.crossOrigin)) {
                              s.splice(m, 1);
                              break t;
                            }
                        }
                        o = u.createElement(t), Ct(o, t, l), u.head.appendChild(o);
                        break;
                      case "meta":
                        if (s = Oy(
                          "meta",
                          "content",
                          u
                        ).get(t + (l.content || ""))) {
                          for (m = 0; m < s.length; m++)
                            if (o = s[m], o.getAttribute("content") === (l.content == null ? null : "" + l.content) && o.getAttribute("name") === (l.name == null ? null : l.name) && o.getAttribute("property") === (l.property == null ? null : l.property) && o.getAttribute("http-equiv") === (l.httpEquiv == null ? null : l.httpEquiv) && o.getAttribute("charset") === (l.charSet == null ? null : l.charSet)) {
                              s.splice(m, 1);
                              break t;
                            }
                        }
                        o = u.createElement(t), Ct(o, t, l), u.head.appendChild(o);
                        break;
                      default:
                        throw Error(r(468, t));
                    }
                    o[ht] = e, gt(o), t = o;
                  }
                  e.stateNode = t;
                }
              else
                mt || gd(s, e.type, e.stateNode);
            else
              e.stateNode = Ty(
                s,
                l,
                e.memoizedProps
              );
          else
            u !== l ? (u === null ? (t = o.stateNode, t === null || He || t.parentNode.removeChild(t)) : u.count--, l === null ? mt || gd(s, e.type, e.stateNode) : Ty(s, l, e.memoizedProps)) : l === null && e.stateNode !== null && yf(
              e,
              e.memoizedProps,
              o.memoizedProps
            );
        break;
      case 27:
        Dt(t, e, l), Nt(e), u & 512 && (He || o === null || bt(o, o.return)), o !== null && u & 4 && yf(
          e,
          e.memoizedProps,
          o.memoizedProps
        );
        break;
      case 5:
        if (s = Hn, Hn = !1, Dt(t, e, l), Hn = s, Nt(e), u & 512 && (He || o === null || bt(o, o.return)), e.flags & 32) {
          t = e.stateNode;
          try {
            uo(t, ""), ze = !0;
          } catch (I) {
            Ve(e, e.return, I);
          }
        }
        u & 4 && e.stateNode != null && (t = e.memoizedProps, yf(
          e,
          t,
          o !== null ? o.memoizedProps : t
        )), u & 1024 && (Rf = !0);
        break;
      case 6:
        if (Dt(t, e, l), Nt(e), u & 4) {
          if (e.stateNode === null)
            throw Error(r(162));
          t = e.memoizedProps, l = e.stateNode;
          try {
            l.nodeValue = t, ze = !0;
          } catch (I) {
            Ve(e, e.return, I);
          }
        }
        break;
      case 3:
        if (ze = !1, Nu = null, s = bn, bn = Ya(t.containerInfo), Dt(t, e, l), bn = s, Nt(e), u & 4 && o !== null && o.memoizedState.isDehydrated)
          try {
            Yo(t.containerInfo);
          } catch (I) {
            Ve(e, e.return, I);
          }
        Rf && (Rf = !1, Ch(e)), ze = !1;
        break;
      case 4:
        u = Hn, Hn = mt, o = Ip(), s = bn, bn = Ya(
          e.stateNode.containerInfo
        ), Dt(t, e, l), Nt(e), bn = s, ze && Ua && (pu = !0), ze = o, Hn = u;
        break;
      case 12:
        Dt(t, e, l), Nt(e);
        break;
      case 31:
        Dt(t, e, l), Nt(e), u & 4 && (t = e.updateQueue, t !== null && (e.updateQueue = null, vu(e, t)));
        break;
      case 13:
        Dt(t, e, l), Nt(e), e.child.flags & 8192 && e.memoizedState !== null != (o !== null && o.memoizedState !== null) && (Su = It()), u & 4 && (t = e.updateQueue, t !== null && (e.updateQueue = null, vu(e, t)));
        break;
      case 22:
        s = e.memoizedState !== null, m = o !== null && o.memoizedState !== null;
        var C = mt, O = He, L = Hn;
        mt = C || s, Hn = L || s, He = O || m, Dt(t, e, l), He = O, Hn = L, mt = C, Nt(e), u & 8192 && (t = e.stateNode, t._visibility = s ? t._visibility & -2 : t._visibility | 1, !s || o === null || m || mt || He || (t = m || He, l = mt, o = He, mt = s || mt, He = t, Jl(e, 2), mt = l, He = o), !s && Hn || Of(e, s)), u & 4 && (t = e.updateQueue, t !== null && (l = t.retryQueue, l !== null && (t.retryQueue = null, vu(e, l))));
        break;
      case 19:
        Dt(t, e, l), Nt(e), u & 4 && (t = e.updateQueue, t !== null && (e.updateQueue = null, vu(e, t)));
        break;
      case 30:
        u & 512 && (He || o === null || bt(o, o.return)), u = Ip(), s = Ua, m = (l & 335544064) === l, C = e.memoizedProps, Ua = m && ul(
          C.default,
          C.update
        ) !== "none", Dt(t, e, l), Nt(e), m && o !== null && ze && (e.flags |= 4), Ua = s, ze = u;
        break;
      case 21:
        break;
      case 7:
        u & 512 && (He || o === null || bt(o, o.return)), o && o.stateNode !== null && (o.stateNode._fragmentFiber = e);
      default:
        Dt(t, e, l), Nt(e);
    }
  }
  function Nt(e) {
    var t = e.flags;
    if (t & 2) {
      try {
        for (var l, o = e.return; o !== null; ) {
          if (ah(o)) {
            l = o;
            break;
          }
          o = o.return;
        }
        o = null;
        for (var u = e.return; u !== null; ) {
          if (vf(u)) {
            var s = u.stateNode;
            o === null ? o = [s] : o.push(s);
          }
          if (mf(u)) break;
          u = u.return;
        }
        var m = o;
        if (l == null) throw Error(r(160));
        switch (l.tag) {
          case 27:
            var C = l.stateNode, O = Sf(e);
            su(
              e,
              O,
              C,
              m
            );
            break;
          case 5:
            var L = l.stateNode;
            l.flags & 32 && (uo(L, ""), l.flags &= -33);
            var I = Sf(e);
            su(
              e,
              I,
              L,
              m
            );
            break;
          case 3:
          case 4:
            var F = l.stateNode.containerInfo, N = Sf(e);
            xf(
              e,
              N,
              F,
              m
            );
            break;
          default:
            throw Error(r(161));
        }
      } catch (P) {
        Ve(e, e.return, P);
      }
      e.flags &= -3;
    }
    t & 4096 && (e.flags &= -4097);
  }
  function Ch(e) {
    if (e.subtreeFlags & 1024)
      for (e = e.child; e !== null; ) {
        var t = e;
        Ch(t), t.tag === 5 && t.flags & 1024 && (t = t.stateNode, Fo = !0, t.reset(), Fo = !1), e = e.sibling;
      }
  }
  function Oo(e, t) {
    if (t.subtreeFlags & 9270)
      for (t = t.child; t !== null; )
        wh(t, e), t = t.sibling;
    else gh(t);
  }
  function wh(e, t) {
    var l = e.alternate;
    if (l === null) bf(e, !1);
    else
      switch (e.tag) {
        case 3:
          if (Tf = Un = !1, ch(), Oo(t, e), !Un && !pu) {
            if (e = jn, e !== null)
              for (var o = 0; o < e.length; o += 3) {
                l = e[o];
                var u = e[o + 1];
                sy(l, e[o + 2]), l = l.ownerDocument.documentElement, l !== null && l.animate(
                  { opacity: [0, 0], pointerEvents: ["none", "none"] },
                  {
                    duration: 0,
                    fill: "forwards",
                    pseudoElement: "::view-transition-group(" + u + ")"
                  }
                );
              }
            e = t.containerInfo, e = e.nodeType === 9 ? e.documentElement : e.ownerDocument.documentElement, e !== null && e.style.viewTransitionName === "" && (e.style.viewTransitionName = "none", e.animate(
              { opacity: [0, 0], pointerEvents: ["none", "none"] },
              {
                duration: 0,
                fill: "forwards",
                pseudoElement: "::view-transition-group(root)"
              }
            ), e.animate(
              { width: [0, 0], height: [0, 0] },
              {
                duration: 0,
                fill: "forwards",
                pseudoElement: "::view-transition"
              }
            )), Tf = !0;
          }
          jn = null;
          break;
        case 5:
          Oo(t, e);
          break;
        case 4:
          o = Un, Un = !1, Oo(t, e), Un && (pu = !0), Un = o;
          break;
        case 22:
          e.memoizedState === null && (l.memoizedState !== null ? bf(e, !1) : Oo(t, e));
          break;
        case 30:
          o = Un, u = ch(), Un = !1, Oo(t, e), Un && (e.flags |= 4);
          var s = e.memoizedProps, m = e.stateNode;
          t = rl(s, m), m = rl(l.memoizedProps, m);
          var C = ul(s.default, s.update);
          C === "none" ? t = !1 : (s = l.memoizedState, l.memoizedState = null, l = e.child, jt = 0, t = _f(
            e,
            l,
            t,
            m,
            C,
            s,
            !0
          ), jt !== (s === null ? 0 : s.length) && (e.flags |= 32)), (e.flags & 4) !== 0 && t ? (Lo(
            e,
            e.memoizedProps.onUpdate
          ), jn = u) : u !== null && (u.push.apply(u, jn), jn = u), Un = (e.flags & 32) !== 0 ? !0 : o;
          break;
        default:
          Oo(t, e);
      }
  }
  function $n(e, t) {
    if (t.subtreeFlags & 8772)
      for (t = t.child; t !== null; )
        mh(e, t.alternate, t), t = t.sibling;
  }
  function Jl(e, t) {
    for (e = e.child; e !== null; ) {
      var l = e, o = t;
      switch (l.tag) {
        case 0:
        case 11:
        case 14:
        case 15:
          kl(4, l, l.return), Jl(
            l,
            o
          );
          break;
        case 1:
          bt(l, l.return);
          var u = l.stateNode;
          typeof u.componentWillUnmount == "function" && ih(
            l,
            l.return,
            u
          ), Jl(
            l,
            o
          );
          break;
        case 27:
          (o & 2) !== 0 && Cy(
            l.stateNode,
            l.type,
            l.memoizedProps
          );
        case 5:
          bt(l, l.return), l.tag !== 5 && l.tag !== 27 || Ha(l), Jl(
            l,
            o
          );
          break;
        case 6:
          Ha(l);
          break;
        case 26:
          bt(l, l.return), u = l.stateNode, l.memoizedState !== null || u === null || He || u.parentNode.removeChild(u), Jl(
            l,
            o
          );
          break;
        case 22:
          l.memoizedState === null && Jl(
            l,
            o
          );
          break;
        case 30:
          bt(l, l.return), Jl(
            l,
            o
          );
          break;
        case 7:
          bt(l, l.return);
        default:
          Jl(
            l,
            o
          );
      }
      e = e.sibling;
    }
  }
  function Cn(e, t, l) {
    for (l = (t.subtreeFlags & 8772) !== 0 ? l : l & -2, t = t.child; t !== null; ) {
      var o = t.alternate, u = e, s = t, m = s.flags, C = (l & 1) !== 0;
      switch (s.tag) {
        case 0:
        case 11:
        case 15:
          Cn(
            u,
            s,
            l
          ), La(4, s);
          break;
        case 1:
          if (Cn(
            u,
            s,
            l
          ), o = s, u = o.stateNode, typeof u.componentDidMount == "function")
            try {
              u.componentDidMount();
            } catch (I) {
              Ve(o, o.return, I);
            }
          if (o = s, u = o.updateQueue, u !== null) {
            var O = o.stateNode;
            try {
              var L = u.shared.hiddenCallbacks;
              if (L !== null)
                for (u.shared.hiddenCallbacks = null, u = 0; u < L.length; u++)
                  Fm(L[u], O);
            } catch (I) {
              Ve(o, o.return, I);
            }
          }
          C && m & 64 && lh(s), zn(s, s.return);
          break;
        case 27:
          (l & 2) !== 0 && rh(s);
        case 5:
          s.tag !== 5 && s.tag !== 27 || oh(s), Cn(
            u,
            s,
            l
          ), C && o === null && m & 4 && hf(s), zn(s, s.return);
          break;
        case 6:
          oh(s);
          break;
        case 26:
          O = s.stateNode, s.memoizedState !== null || O === null || mt || gd(
            Ya(O.ownerDocument),
            s.type,
            O
          ), Cn(
            u,
            s,
            l
          ), C && o === null && m & 4 && hf(s), zn(s, s.return);
          break;
        case 12:
          Cn(
            u,
            s,
            l
          );
          break;
        case 31:
          Cn(
            u,
            s,
            l
          ), C && m & 4 && Sh(u, s);
          break;
        case 13:
          Cn(
            u,
            s,
            l
          ), C && m & 4 && xh(u, s);
          break;
        case 22:
          s.memoizedState === null && Cn(
            u,
            s,
            l
          ), zn(s, s.return);
          break;
        case 30:
          Cn(
            u,
            s,
            l
          ), zn(s, s.return);
          break;
        case 7:
          zn(s, s.return);
        default:
          Cn(
            u,
            s,
            l
          );
      }
      t = t.sibling;
    }
  }
  function Df(e, t) {
    var l = null;
    e !== null && e.memoizedState !== null && e.memoizedState.cachePool !== null && (l = e.memoizedState.cachePool.pool), e = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (e = t.memoizedState.cachePool.pool), e !== l && (e != null && e.refCount++, l != null && Ca(l));
  }
  function Nf(e, t) {
    e = null, t.alternate !== null && (e = t.alternate.memoizedState.cache), t = t.memoizedState.cache, t !== e && (t.refCount++, e != null && Ca(e));
  }
  function cn(e, t, l, o) {
    var u = (l & 335544064) === l;
    if (t.subtreeFlags & (u ? 10262 : 10256))
      for (t = t.child; t !== null; )
        Eh(
          e,
          t,
          l,
          o
        ), t = t.sibling;
    else u && dh(t);
  }
  function Eh(e, t, l, o) {
    var u = (l & 335544064) === l;
    u && t.alternate === null && t.return !== null && t.return.alternate !== null && gu(t);
    var s = t.flags;
    switch (t.tag) {
      case 0:
      case 11:
      case 15:
        cn(
          e,
          t,
          l,
          o
        ), s & 2048 && La(9, t);
        break;
      case 1:
        cn(
          e,
          t,
          l,
          o
        );
        break;
      case 3:
        cn(
          e,
          t,
          l,
          o
        ), u && Tf && (e = e.containerInfo, e = e.nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e, e.style.viewTransitionName === "root" && (e.style.viewTransitionName = ""), e = e.ownerDocument.documentElement, e !== null && e.style.viewTransitionName === "none" && (e.style.viewTransitionName = "")), s & 2048 && (s = null, t.alternate !== null && (s = t.alternate.memoizedState.cache), t = t.memoizedState.cache, t !== s && (t.refCount++, s != null && Ca(s)));
        break;
      case 12:
        if (s & 2048) {
          cn(
            e,
            t,
            l,
            o
          ), s = t.stateNode;
          try {
            var m = t.memoizedProps, C = m.id, O = m.onPostCommit;
            typeof O == "function" && O(
              C,
              t.alternate === null ? "mount" : "update",
              s.passiveEffectDuration,
              -0
            );
          } catch (L) {
            Ve(t, t.return, L);
          }
        } else
          cn(
            e,
            t,
            l,
            o
          );
        break;
      case 31:
        cn(
          e,
          t,
          l,
          o
        );
        break;
      case 13:
        cn(
          e,
          t,
          l,
          o
        );
        break;
      case 23:
        break;
      case 22:
        m = t.stateNode, C = t.alternate, t.memoizedState !== null ? (u && C !== null && C.memoizedState === null && gu(C), m._visibility & 2 ? cn(
          e,
          t,
          l,
          o
        ) : $a(
          e,
          t
        )) : (u && C !== null && C.memoizedState !== null && gu(t), m._visibility & 2 ? cn(
          e,
          t,
          l,
          o
        ) : (m._visibility |= 2, Ao(
          e,
          t,
          l,
          o,
          (t.subtreeFlags & 10256) !== 0 || !1
        ))), s & 2048 && Df(C, t);
        break;
      case 24:
        cn(
          e,
          t,
          l,
          o
        ), s & 2048 && Nf(t.alternate, t);
        break;
      case 30:
        u && (s = t.alternate, s !== null && (Ln(s.child, !0), Ln(t.child, !0))), cn(
          e,
          t,
          l,
          o
        );
        break;
      default:
        cn(
          e,
          t,
          l,
          o
        );
    }
  }
  function Ao(e, t, l, o, u) {
    for (u = u && ((t.subtreeFlags & 10256) !== 0 || !1), t = t.child; t !== null; ) {
      var s = e, m = t, C = l, O = o, L = m.flags;
      switch (m.tag) {
        case 0:
        case 11:
        case 15:
          Ao(
            s,
            m,
            C,
            O,
            u
          ), La(8, m);
          break;
        case 23:
          break;
        case 22:
          var I = m.stateNode;
          m.memoizedState !== null ? I._visibility & 2 ? Ao(
            s,
            m,
            C,
            O,
            u
          ) : $a(
            s,
            m
          ) : (I._visibility |= 2, Ao(
            s,
            m,
            C,
            O,
            u
          )), u && L & 2048 && Df(
            m.alternate,
            m
          );
          break;
        case 24:
          Ao(
            s,
            m,
            C,
            O,
            u
          ), u && L & 2048 && Nf(m.alternate, m);
          break;
        default:
          Ao(
            s,
            m,
            C,
            O,
            u
          );
      }
      t = t.sibling;
    }
  }
  function $a(e, t) {
    if (t.subtreeFlags & 10256)
      for (t = t.child; t !== null; ) {
        var l = e, o = t, u = o.flags;
        switch (o.tag) {
          case 22:
            $a(l, o), u & 2048 && Df(
              o.alternate,
              o
            );
            break;
          case 24:
            $a(l, o), u & 2048 && Nf(o.alternate, o);
            break;
          default:
            $a(l, o);
        }
        t = t.sibling;
      }
  }
  var Vi = 8192;
  function Pi(e, t, l) {
    if (e.subtreeFlags & Vi)
      for (e = e.child; e !== null; )
        _h(
          e,
          t,
          l
        ), e = e.sibling;
  }
  function _h(e, t, l) {
    switch (e.tag) {
      case 26:
        Pi(
          e,
          t,
          l
        ), e.flags & Vi && (e.memoizedState !== null ? wE(
          l,
          bn,
          e.memoizedState,
          e.memoizedProps
        ) : (e = e.stateNode, (t & 335544128) === t && My(l, e)));
        break;
      case 5:
        Pi(
          e,
          t,
          l
        ), e.flags & Vi && (e = e.stateNode, (t & 335544128) === t && My(l, e));
        break;
      case 3:
      case 4:
        var o = bn;
        bn = Ya(e.stateNode.containerInfo), Pi(
          e,
          t,
          l
        ), bn = o;
        break;
      case 22:
        e.memoizedState === null && (o = e.alternate, o !== null && o.memoizedState !== null ? (o = Vi, Vi = 16777216, Pi(
          e,
          t,
          l
        ), Vi = o) : Pi(
          e,
          t,
          l
        ));
        break;
      case 30:
        if ((e.flags & Vi) !== 0 && (o = e.memoizedProps.name, o != null && o !== "auto")) {
          var u = e.stateNode;
          u.paired = null, Kt === null && (Kt = /* @__PURE__ */ new Map()), Kt.set(o, u);
        }
        Pi(
          e,
          t,
          l
        );
        break;
      default:
        Pi(
          e,
          t,
          l
        );
    }
  }
  function Rh(e) {
    var t = e.alternate;
    if (t !== null && (e = t.child, e !== null)) {
      t.child = null;
      do
        t = e.sibling, e.sibling = null, e = t;
      while (e !== null);
    }
  }
  function Va(e) {
    var t = e.deletions;
    if ((e.flags & 16) !== 0) {
      if (t !== null)
        for (var l = 0; l < t.length; l++) {
          var o = t[l];
          vt = o, Oh(
            o,
            e
          );
        }
      Rh(e);
    }
    if (e.subtreeFlags & 10256)
      for (e = e.child; e !== null; )
        Th(e), e = e.sibling;
  }
  function Th(e) {
    switch (e.tag) {
      case 0:
      case 11:
      case 15:
        Va(e), e.flags & 2048 && kl(9, e, e.return);
        break;
      case 3:
        Va(e);
        break;
      case 12:
        Va(e);
        break;
      case 22:
        var t = e.stateNode;
        e.memoizedState !== null && t._visibility & 2 && (e.return === null || e.return.tag !== 13) ? (t._visibility &= -3, hu(e)) : Va(e);
        break;
      default:
        Va(e);
    }
  }
  function hu(e) {
    var t = e.deletions;
    if ((e.flags & 16) !== 0) {
      if (t !== null)
        for (var l = 0; l < t.length; l++) {
          var o = t[l];
          vt = o, Oh(
            o,
            e
          );
        }
      Rh(e);
    }
    for (e = e.child; e !== null; ) {
      switch (t = e, t.tag) {
        case 0:
        case 11:
        case 15:
          kl(8, t, t.return), hu(t);
          break;
        case 22:
          l = t.stateNode, l._visibility & 2 && (l._visibility &= -3, hu(t));
          break;
        default:
          hu(t);
      }
      e = e.sibling;
    }
  }
  function Oh(e, t) {
    for (; vt !== null; ) {
      var l = vt;
      switch (l.tag) {
        case 0:
        case 11:
        case 15:
          kl(8, l, t);
          break;
        case 23:
        case 22:
          if (l.memoizedState !== null && l.memoizedState.cachePool !== null) {
            var o = l.memoizedState.cachePool.pool;
            o != null && o.refCount++;
          }
          break;
        case 24:
          Ca(l.memoizedState.cache);
      }
      if (o = l.child, o !== null) o.return = l, vt = o;
      else
        e: for (l = e; vt !== null; ) {
          o = vt;
          var u = o.sibling, s = o.return;
          if (hh(o), o === l) {
            vt = null;
            break e;
          }
          if (u !== null) {
            u.return = s, vt = u;
            break e;
          }
          vt = s;
        }
    }
  }
  var yw = {
    getCacheForType: function(e) {
      var t = yt(lt), l = t.data.get(e);
      return l === void 0 && (l = e(), t.data.set(e, l)), l;
    },
    cacheSignal: function() {
      return yt(lt).controller.signal;
    }
  }, Sw = typeof WeakMap == "function" ? WeakMap : Map, je = 0, Ge = null, Re = null, Ae = 0, $e = 0, Qt = null, Wl = !1, Do = !1, Mf = !1, hl = 0, Je = 0, ei = 0, Bi = 0, yu = 0, Zt = 0, No = 0, Pa = null, Ht = null, zf = !1, Su = 0, Ah = 0, xu = 1 / 0, bu = null, ti = null, Qe = 0, wn = null, Ii = null, Vn = 0, jf = 0, Lf = null, Dh = null, Mo = null, zo = null, jo = null, Ba = 0, Cu = null;
  function kt() {
    return (je & 2) !== 0 && Ae !== 0 ? Ae & -Ae : W.T !== null ? Ff() : zp();
  }
  function Nh() {
    if (Zt === 0)
      if ((Ae & 536870912) === 0 || Ee) {
        var e = vr;
        vr <<= 1, (vr & 3932160) === 0 && (vr = 262144), Zt = e;
      } else Zt = 536870912;
    return e = St.current, e !== null && (e.flags |= 32), Zt;
  }
  function Lo(e, t) {
    if (t != null) {
      var l = e.stateNode, o = l.ref;
      o === null && (o = l.ref = fy(
        rl(e.memoizedProps, l)
      )), zo === null && (zo = []), zo.push(t.bind(null, o));
    }
  }
  function Ut(e, t, l) {
    (e === Ge && ($e === 2 || $e === 9) || e.cancelPendingCommit !== null) && (Ho(e, 0), ni(
      e,
      Ae,
      Zt,
      !1
    )), ua(e, l), ((je & 2) === 0 || e !== Ge) && (e === Ge && ((je & 2) === 0 && (Bi |= l), Je === 4 && ni(
      e,
      Ae,
      Zt,
      !1
    )), Pn(e));
  }
  function Mh(e, t, l) {
    if ((je & 6) !== 0) throw Error(r(327));
    var o = !l && (t & 127) === 0 && (t & e.expiredLanes) === 0 || ra(e, t), u = o ? Cw(e, t) : Uf(e, t, !0), s = o;
    do {
      if (u === 0) {
        Do && !o && ni(e, t, 0, !1);
        break;
      } else {
        if (l = e.current.alternate, s && !xw(l)) {
          u = Uf(e, t, !1), s = !1;
          continue;
        }
        if (u === 2) {
          if (s = t, e.errorRecoveryDisabledLanes & s)
            var m = 0;
          else
            m = e.pendingLanes & -536870913, m = m !== 0 ? m : m & 536870912 ? 536870912 : 0;
          if (m !== 0) {
            t = m;
            e: {
              var C = e;
              u = Pa;
              var O = C.current.memoizedState.isDehydrated;
              if (O && (Ho(C, m).flags |= 256), m = Uf(
                C,
                m,
                !1
              ), m !== 2 && m !== 6) {
                if (Mf && !O) {
                  C.errorRecoveryDisabledLanes |= s, Bi |= s, u = 4;
                  break e;
                }
                s = Ht, Ht = u, s !== null && (Ht === null ? Ht = s : Ht.push.apply(
                  Ht,
                  s
                ));
              }
              u = m;
            }
            if (s = !1, u !== 2) continue;
          }
        }
        if (u === 1) {
          Ho(e, 0), ni(e, t, 0, !0);
          break;
        }
        e: {
          switch (o = e, s = u, s) {
            case 0:
            case 1:
              throw Error(r(345));
            case 4:
              if ((t & 4194048) !== t && (t & 62914560) !== t)
                break;
            case 6:
              ni(
                o,
                t,
                Zt,
                !Wl
              );
              break e;
            case 2:
              Ht = null;
              break;
            case 3:
            case 5:
              break;
            default:
              throw Error(r(329));
          }
          if ((t & 62914560) === t && (u = Su + 300 - It(), 10 < u)) {
            if (ni(
              o,
              t,
              Zt,
              !Wl
            ), yr(o, 0, !0) !== 0) break e;
            Vn = t, o.timeoutHandle = nd(
              zh.bind(
                null,
                o,
                l,
                Ht,
                bu,
                zf,
                t,
                Zt,
                Bi,
                No,
                Wl,
                s,
                "Throttled",
                -0,
                0
              ),
              u
            );
            break e;
          }
          zh(
            o,
            l,
            Ht,
            bu,
            zf,
            t,
            Zt,
            Bi,
            No,
            Wl,
            s,
            null,
            -0,
            0
          );
        }
      }
      break;
    } while (!0);
    Pn(e);
  }
  function zh(e, t, l, o, u, s, m, C, O, L, I, F, N, P) {
    e.timeoutHandle = -1;
    var ee = t.subtreeFlags, ce = (s & 335544064) === s;
    if (F = null, (ce || ee & 8192 || (ee & 16785408) === 16785408) && (F = {
      stylesheets: null,
      count: 0,
      imgCount: 0,
      imgBytes: 0,
      suspenseyImages: [],
      waitingForImages: !0,
      waitingForViewTransition: !1,
      unsuspend: Dn
    }, Kt = null, _h(
      t,
      s,
      F
    ), ce && (ee = F, ce = e.containerInfo, ce = (ce.nodeType === 9 ? ce : ce.ownerDocument).__reactViewTransition, ce != null && (ee.count++, ee.waitingForViewTransition = !0, ee = Qa.bind(ee), ce.finished.then(ee, ee))), ee = (s & 62914560) === s ? Su - It() : (s & 4194048) === s ? Ah - It() : 0, ee = EE(
      F,
      ee
    ), ee !== null)) {
      Vn = s, e.cancelPendingCommit = ee(
        Bh.bind(
          null,
          e,
          t,
          s,
          l,
          o,
          u,
          m,
          C,
          O,
          L,
          I,
          F,
          null,
          N,
          P
        )
      ), ni(e, s, m, !L);
      return;
    }
    Bh(
      e,
      t,
      s,
      l,
      o,
      u,
      m,
      C,
      O,
      L,
      I,
      F
    );
  }
  function xw(e) {
    for (var t = e; ; ) {
      var l = t.tag;
      if ((l === 0 || l === 11 || l === 15) && t.flags & 16384 && (l = t.updateQueue, l !== null && (l = l.stores, l !== null)))
        for (var o = 0; o < l.length; o++) {
          var u = l[o], s = u.getSnapshot;
          u = u.value;
          try {
            if (!Yt(s(), u)) return !1;
          } catch {
            return !1;
          }
        }
      if (l = t.child, t.subtreeFlags & 16384 && l !== null)
        l.return = t, t = l;
      else {
        if (t === e) break;
        for (; t.sibling === null; ) {
          if (t.return === null || t.return === e) return !0;
          t = t.return;
        }
        t.sibling.return = t.return, t = t.sibling;
      }
    }
    return !0;
  }
  function ni(e, t, l, o) {
    t = Op(e, t), t &= ~yu, t &= ~Bi, e.suspendedLanes |= t, e.pingedLanes &= ~t, o && (e.warmLanes |= t), o = e.expirationTimes;
    for (var u = t; 0 < u; ) {
      var s = 31 - qt(u), m = 1 << s;
      o[s] = -1, u &= ~m;
    }
    l !== 0 && Dp(e, l, t);
  }
  function wu() {
    return (je & 6) === 0 ? (Ia(0), !1) : !0;
  }
  function Hf() {
    if (Re !== null) {
      if ($e === 0)
        var e = Re.return;
      else
        e = Re, fl = Ai = null, Gs(e), Co = null, _a = 0, e = Re;
      for (; e !== null; )
        nh(e.alternate, e), e = e.return;
      Re = null;
    }
  }
  function Ho(e, t) {
    var l = e.timeoutHandle;
    return l !== -1 && (e.timeoutHandle = -1, qw(l)), l = e.cancelPendingCommit, l !== null && (e.cancelPendingCommit = null, l()), Vn = 0, Hf(), Ge = e, Re = l = cl(e.current, null), Ae = t, $e = 0, Qt = null, Wl = !1, Do = ra(e, t), Mf = !1, No = Zt = yu = Bi = ei = Je = 0, Ht = Pa = null, zf = !1, hl = Op(e, t), Nr(), l;
  }
  function jh(e, t) {
    Ce = null, W.H = nu, t === bo || t === Ir ? (t = Bm(), $e = 3) : t === Ds ? (t = Bm(), $e = 4) : $e = t === of ? 8 : t !== null && typeof t == "object" && typeof t.then == "function" ? 6 : 1, Qt = t, Re === null && (Je = 1, lu(
      e,
      on(t, e.current)
    ));
  }
  function Lh() {
    var e = St.current;
    return e === null ? !0 : (Ae & 4194048) === Ae ? Rt === null : (Ae & 62914560) === Ae || (Ae & 536870912) !== 0 ? e === Rt : !1;
  }
  function Hh() {
    var e = W.H;
    return W.H = nu, e === null ? nu : e;
  }
  function Uh() {
    var e = W.A;
    return W.A = yw, e;
  }
  function Eu() {
    Je = 4, Wl || (Ae & 4194048) !== Ae && St.current !== null || (Do = !0), (ei & 134217727) === 0 && (Bi & 134217727) === 0 || Ge === null || ni(
      Ge,
      Ae,
      Zt,
      !1
    );
  }
  function Uf(e, t, l) {
    var o = je;
    je |= 2;
    var u = Hh(), s = Uh();
    (Ge !== e || Ae !== t) && (bu = null, Ho(e, t)), t = !1;
    var m = Je;
    e: do
      try {
        if ($e !== 0 && Re !== null) {
          var C = Re, O = Qt;
          switch ($e) {
            case 8:
              Hf(), m = 6;
              break e;
            case 3:
            case 2:
            case 9:
            case 6:
              St.current === null && (t = !0);
              var L = $e;
              if ($e = 0, Qt = null, Uo(e, C, O, L), l && Do) {
                m = 0;
                break e;
              }
              break;
            default:
              L = $e, $e = 0, Qt = null, Uo(e, C, O, L);
          }
        }
        bw(), m = Je;
        break;
      } catch (I) {
        jh(e, I);
      }
    while (!0);
    return t && e.shellSuspendCounter++, fl = Ai = null, je = o, W.H = u, W.A = s, Re === null && (Ge = null, Ae = 0, Nr()), m;
  }
  function bw() {
    for (; Re !== null; ) $h(Re);
  }
  function Cw(e, t) {
    var l = je;
    je |= 2;
    var o = Hh(), u = Uh();
    Ge !== e || Ae !== t ? (bu = null, xu = It() + 500, Ho(e, t)) : Do = ra(
      e,
      t
    );
    e: do
      try {
        if ($e !== 0 && Re !== null) {
          t = Re;
          var s = Qt;
          t: switch ($e) {
            case 1:
              $e = 0, Qt = null, Uo(e, t, s, 1);
              break;
            case 2:
            case 9:
              if (Vm(s)) {
                $e = 0, Qt = null, Vh(t);
                break;
              }
              t = function() {
                $e !== 2 && $e !== 9 || Ge !== e || ($e = 7), Pn(e);
              }, s.then(t, t);
              break e;
            case 3:
              $e = 7;
              break e;
            case 4:
              $e = 5;
              break e;
            case 7:
              Vm(s) ? ($e = 0, Qt = null, Vh(t)) : ($e = 0, Qt = null, Uo(e, t, s, 7));
              break;
            case 5:
              var m = null;
              switch (Re.tag) {
                case 26:
                  m = Re.memoizedState;
                case 5:
                case 27:
                  var C = Re;
                  if (m ? Dy(m) : C.stateNode.complete) {
                    $e = 0, Qt = null;
                    var O = C.sibling;
                    if (O !== null) Re = O;
                    else {
                      var L = C.return;
                      L !== null ? (Re = L, _u(L)) : Re = null;
                    }
                    break t;
                  }
              }
              $e = 0, Qt = null, Uo(e, t, s, 5);
              break;
            case 6:
              $e = 0, Qt = null, Uo(e, t, s, 6);
              break;
            case 8:
              Hf(), Je = 6;
              break e;
            default:
              throw Error(r(462));
          }
        }
        ww();
        break;
      } catch (I) {
        jh(e, I);
      }
    while (!0);
    return fl = Ai = null, W.H = o, W.A = u, je = l, Re !== null ? 0 : (Ge = null, Ae = 0, Nr(), Je);
  }
  function ww() {
    for (; Re !== null && !PC(); )
      $h(Re);
  }
  function $h(e) {
    var t = eh(e.alternate, e, hl);
    e.memoizedProps = e.pendingProps, t === null ? _u(e) : Re = t;
  }
  function Vh(e) {
    var t = e, l = t.alternate;
    switch (t.tag) {
      case 15:
      case 0:
        t = Xv(
          l,
          t,
          t.pendingProps,
          t.type,
          void 0,
          Ae
        );
        break;
      case 11:
        t = Xv(
          l,
          t,
          t.pendingProps,
          t.type.render,
          t.ref,
          Ae
        );
        break;
      case 5:
        Gs(t);
        var o = t;
        o === pt && (Ee ? (Ur(o), o.tag === 5 && o.stateNode != null && (qe = o.stateNode)) : (Ur(o), Ee = !0));
      default:
        nh(l, t), t = Re = Om(t, hl), t = eh(l, t, hl);
    }
    e.memoizedProps = e.pendingProps, t === null ? _u(e) : Re = t;
  }
  function Uo(e, t, l, o) {
    fl = Ai = null, Gs(t), Co = null, _a = 0;
    var u = t.return;
    try {
      if (sw(
        e,
        u,
        t,
        l,
        Ae
      )) {
        Je = 1, lu(
          e,
          on(l, e.current)
        ), Re = null;
        return;
      }
    } catch (s) {
      if (u !== null) throw Re = u, s;
      Je = 1, lu(
        e,
        on(l, e.current)
      ), Re = null;
      return;
    }
    t.flags & 32768 ? (Ee || o === 1 ? e = !0 : Do || (Ae & 536870912) !== 0 ? e = !1 : (Wl = e = !0, (o === 2 || o === 9 || o === 3 || o === 6) && (o = St.current, o !== null && o.tag === 13 && (o.flags |= 16384))), Ph(t, e)) : _u(t);
  }
  function _u(e) {
    var t = e;
    do {
      if ((t.flags & 32768) !== 0) {
        Ph(
          t,
          Wl
        );
        return;
      }
      e = t.return;
      var l = pw(
        t.alternate,
        t,
        hl
      );
      if (l !== null) {
        Re = l;
        return;
      }
      if (t = t.sibling, t !== null) {
        Re = t;
        return;
      }
      Re = t = e;
    } while (t !== null);
    Je === 0 && (Je = 5);
  }
  function Ph(e, t) {
    do {
      var l = mw(e.alternate, e);
      if (l !== null) {
        l.flags &= 32767, Re = l;
        return;
      }
      if (l = e.return, l !== null && (l.flags |= 32768, l.subtreeFlags = 0, l.deletions = null), !t && (e = e.sibling, e !== null)) {
        Re = e;
        return;
      }
      Re = e = l;
    } while (e !== null);
    Je = 6, Re = null;
  }
  function Bh(e, t, l, o, u, s, m, C, O, L, I, F) {
    e.cancelPendingCommit = null;
    do
      Ru();
    while (Qe !== 0);
    if ((je & 6) !== 0) throw Error(r(327));
    if (t !== null) {
      if (t === e.current) throw Error(r(177));
      e === Ge && (Re = Ge = null, Ae = 0), Ii = t, wn = e, Vn = l, Lf = u, Dh = o, Ew(
        e,
        t,
        l,
        m,
        C,
        O,
        F
      );
    }
  }
  function Ew(e, t, l, o, u, s, m) {
    var C = t.lanes | t.childLanes;
    if (jf = C, C |= hs, ZC(
      e,
      l,
      C,
      o,
      u,
      s
    ), zo = null, (l & 335544064) === l ? (jo = J1(e), o = 10262) : (jo = null, o = 10256), (t.subtreeFlags & o) !== 0 || (t.flags & o) !== 0 ? (e.callbackNode = null, e.callbackPriority = 0, Dw(pr, function() {
      return Bf(), null;
    })) : (e.callbackNode = null, e.callbackPriority = 0), fu = !1, o = (t.flags & 13878) !== 0, (t.subtreeFlags & 13878) !== 0 || o) {
      o = W.T, W.T = null, u = ae.p, ae.p = 2, s = je, je |= 4;
      try {
        vw(e, t, l);
      } finally {
        je = s, ae.p = u, W.T = o;
      }
    }
    Qe = 1, fu ? Mo = Zw(
      m,
      e.containerInfo,
      jo,
      $f,
      Vf,
      Rw,
      Pf,
      Bf,
      _w
    ) : ($f(), Vf(), Pf());
  }
  function _w(e) {
    if (Qe !== 0) {
      var t = wn.onRecoverableError;
      t(e, { componentStack: null });
    }
  }
  function Rw() {
    Qe === 3 && (Qe = 0, wh(Ii, wn), Qe = 4);
  }
  function $f() {
    if (Qe === 1) {
      Qe = 0;
      var e = wn, t = Ii, l = Vn, o = (t.flags & 13878) !== 0;
      if ((t.subtreeFlags & 13878) !== 0 || o) {
        o = W.T, W.T = null;
        var u = ae.p;
        ae.p = 2;
        var s = je;
        je |= 4;
        try {
          Ua = pu = !1, bh(t, e, l), l = Wf;
          var m = ym(e.containerInfo), C = l.focusedElem, O = l.selectionRange;
          if (m !== C && C && C.ownerDocument && hm(
            C.ownerDocument.documentElement,
            C
          )) {
            if (O !== null && ds(C)) {
              var L = O.start, I = O.end;
              if (I === void 0 && (I = L), "selectionStart" in C)
                C.selectionStart = L, C.selectionEnd = Math.min(
                  I,
                  C.value.length
                );
              else {
                var F = C.ownerDocument || document, N = F && F.defaultView || window;
                if (N.getSelection) {
                  var P = N.getSelection(), ee = C.textContent.length, ce = Math.min(O.start, ee), we = O.end === void 0 ? ce : Math.min(O.end, ee);
                  !P.extend && ce > we && (m = we, we = ce, ce = m);
                  var j = vm(
                    C,
                    ce
                  ), A = vm(
                    C,
                    we
                  );
                  if (j && A && (P.rangeCount !== 1 || P.anchorNode !== j.node || P.anchorOffset !== j.offset || P.focusNode !== A.node || P.focusOffset !== A.offset)) {
                    var V = F.createRange();
                    V.setStart(j.node, j.offset), P.removeAllRanges(), ce > we ? (P.addRange(V), P.extend(A.node, A.offset)) : (V.setEnd(A.node, A.offset), P.addRange(V));
                  }
                }
              }
            }
            for (F = [], P = C; P = P.parentNode; )
              P.nodeType === 1 && F.push({
                element: P,
                left: P.scrollLeft,
                top: P.scrollTop
              });
            for (typeof C.focus == "function" && C.focus(), C = 0; C < F.length; C++) {
              var q = F[C];
              q.element.scrollLeft = q.left, q.element.scrollTop = q.top;
            }
          }
          Fo = !!Jf, Wf = Jf = null;
        } finally {
          je = s, ae.p = u, W.T = o;
        }
      }
      e.current = t, Qe = 2;
    }
  }
  function Vf() {
    if (Qe === 2) {
      Qe = 0;
      var e = wn, t = Ii, l = (t.flags & 8772) !== 0;
      if ((t.subtreeFlags & 8772) !== 0 || l) {
        l = W.T, W.T = null;
        var o = ae.p;
        ae.p = 2;
        var u = je;
        je |= 4;
        try {
          mh(e, t.alternate, t);
        } finally {
          je = u, ae.p = o, W.T = l;
        }
      }
      Qe = 3;
    }
  }
  function Pf() {
    if (Qe === 4 || Qe === 3) {
      Qe = 0;
      var e = Mo;
      Mo = null, BC();
      var t = wn, l = Ii, o = Vn, u = Dh, s = (o & 335544064) === o ? 10262 : 10256;
      if ((l.subtreeFlags & s) !== 0 || (l.flags & s) !== 0 ? Qe = 5 : (Qe = 0, Ii = wn = null, Ih(t, t.pendingLanes)), s = t.pendingLanes, s === 0 && (ti = null), Kc(o), l = l.stateNode, Gt && typeof Gt.onCommitFiberRoot == "function")
        try {
          Gt.onCommitFiberRoot(
            aa,
            l,
            void 0,
            (l.current.flags & 128) === 128
          );
        } catch {
        }
      if (u !== null) {
        l = W.T, s = ae.p, ae.p = 2, W.T = null;
        try {
          for (var m = t.onRecoverableError, C = 0; C < u.length; C++) {
            var O = u[C];
            m(O.value, {
              componentStack: O.stack
            });
          }
        } finally {
          W.T = l, ae.p = s;
        }
      }
      if (u = zo, m = jo, jo = null, u !== null && (zo = null, m === null && (m = []), e !== null))
        for (O = 0; O < u.length; O++)
          l = (0, u[O])(
            m
          ), l !== void 0 && e.finished.finally(l);
      (Vn & 3) !== 0 && Ru(), Pn(t), s = t.pendingLanes, (o & 261930) !== 0 && (s & 42) !== 0 ? t === Cu ? Ba++ : (Ba = 0, Cu = t) : (Ba = 0, Cu = null), Ia(0);
    }
  }
  function Ih(e, t) {
    (e.pooledCacheLanes &= t) === 0 && (t = e.pooledCache, t != null && (e.pooledCache = null, Ca(t)));
  }
  function Ru() {
    return Mo !== null && (Mo.skipTransition(), Mo = null), $f(), Vf(), Pf(), Bf();
  }
  function Bf() {
    if (Qe !== 5) return !1;
    var e = wn, t = jf;
    jf = 0;
    var l = Kc(Vn), o = W.T, u = ae.p;
    try {
      ae.p = 32 > l ? 32 : l, W.T = null, l = Lf, Lf = null;
      var s = wn, m = Vn;
      if (Qe = 0, Ii = wn = null, Vn = 0, (je & 6) !== 0) throw Error(r(331));
      var C = je;
      if (je |= 4, Th(s.current), Eh(
        s,
        s.current,
        m,
        l
      ), je = C, Ia(0, !1), Gt && typeof Gt.onPostCommitFiberRoot == "function")
        try {
          Gt.onPostCommitFiberRoot(aa, s);
        } catch {
        }
      return !0;
    } finally {
      ae.p = u, W.T = o, Ih(e, t);
    }
  }
  function Gh(e, t, l) {
    t = on(l, t), t = lf(e.stateNode, t, 2), e = Xl(e, t, 2), e !== null && (ua(e, 2), Pn(e));
  }
  function Ve(e, t, l) {
    if (e.tag === 3)
      Gh(e, e, l);
    else
      for (; t !== null; ) {
        if (t.tag === 3) {
          Gh(
            t,
            e,
            l
          );
          break;
        } else if (t.tag === 1) {
          var o = t.stateNode;
          if (typeof t.type.getDerivedStateFromError == "function" || typeof o.componentDidCatch == "function" && (ti === null || !ti.has(o))) {
            e = on(l, e), l = Vv(2), o = Xl(t, l, 2), o !== null && (Pv(
              l,
              o,
              t,
              e
            ), ua(o, 2), Pn(o));
            break;
          }
        }
        t = t.return;
      }
  }
  function If(e, t, l) {
    var o = e.pingCache;
    if (o === null) {
      o = e.pingCache = new Sw();
      var u = /* @__PURE__ */ new Set();
      o.set(t, u);
    } else
      u = o.get(t), u === void 0 && (u = /* @__PURE__ */ new Set(), o.set(t, u));
    u.has(l) || (Mf = !0, u.add(l), e = Tw.bind(null, e, t, l), t.then(e, e));
  }
  function Tw(e, t, l) {
    var o = e.pingCache;
    o !== null && o.delete(t), e.pingedLanes |= e.suspendedLanes & l, e.warmLanes &= ~l, Ge === e && (Ae & l) === l && ((Je === 4 || Je === 3 && (Ae & 62914560) === Ae && 300 > It() - Su) && (je & 2) === 0 ? Ho(e, 0) : yu |= l, No === Ae && (No = 0)), Pn(e);
  }
  function qh(e, t) {
    t === 0 && (t = Ap()), e = Ri(e, t), e !== null && (ua(e, t), Pn(e));
  }
  function Ow(e) {
    var t = e.memoizedState, l = 0;
    t !== null && (l = t.retryLane), qh(e, l);
  }
  function Aw(e, t) {
    var l = 0;
    switch (e.tag) {
      case 31:
      case 13:
        var o = e.stateNode, u = e.memoizedState;
        u !== null && (l = u.retryLane);
        break;
      case 19:
        o = e.stateNode;
        break;
      case 22:
        o = e.stateNode._retryCache;
        break;
      default:
        throw Error(r(314));
    }
    o !== null && o.delete(t), qh(e, l);
  }
  function Dw(e, t) {
    return qc(e, t);
  }
  var $o = null, Vo = null, Gf = !1, Tu = !1, qf = !1, li = 0;
  function Pn(e) {
    e !== Vo && e.next === null && (Vo === null ? $o = Vo = e : Vo = Vo.next = e), Tu = !0, Gf || (Gf = !0, Mw());
  }
  function Ia(e, t) {
    if (!qf && Tu) {
      qf = !0;
      do
        for (var l = !1, o = $o; o !== null; ) {
          if (e !== 0) {
            var u = o.pendingLanes;
            if (u === 0) var s = 0;
            else {
              var m = o.suspendedLanes, C = o.pingedLanes;
              s = (1 << 31 - qt(42 | e) + 1) - 1, s &= u & ~(m & ~C), s = s & 201326741 ? s & 201326741 | 1 : s ? s | 2 : 0;
            }
            s !== 0 && (l = !0, Kh(o, s));
          } else
            s = Ae, s = yr(
              o,
              o === Ge ? s : 0,
              o.cancelPendingCommit !== null || o.timeoutHandle !== -1
            ), (s & 3) === 0 || ra(o, s) || (l = !0, Kh(o, s));
          o = o.next;
        }
      while (l);
      qf = !1;
    }
  }
  function Nw() {
    Fh();
  }
  function Fh() {
    Tu = Gf = !1;
    var e = 0;
    li !== 0 && Gw() && (e = li);
    for (var t = It(), l = null, o = $o; o !== null; ) {
      var u = o.next, s = Yh(o, t);
      s === 0 ? (o.next = null, l === null ? $o = u : l.next = u, u === null && (Vo = l)) : (l = o, (e !== 0 || (s & 3) !== 0) && (Tu = !0)), o = u;
    }
    Qe !== 0 && Qe !== 5 || Ia(e), li !== 0 && (li = 0);
  }
  function Yh(e, t) {
    for (var l = e.suspendedLanes, o = e.pingedLanes, u = e.expirationTimes, s = e.pendingLanes & -62914561; 0 < s; ) {
      var m = 31 - qt(s), C = 1 << m, O = u[m];
      O === -1 ? ((C & l) === 0 || (C & o) !== 0) && (u[m] = QC(C, t)) : O <= t && (e.expiredLanes |= C), s &= ~C;
    }
    if (t = Ge, l = Ae, l = yr(
      e,
      e === t ? l : 0,
      e.cancelPendingCommit !== null || e.timeoutHandle !== -1
    ), o = e.callbackNode, l === 0 || e === t && ($e === 2 || $e === 9) || e.cancelPendingCommit !== null)
      return o !== null && o !== null && Fc(o), e.callbackNode = null, e.callbackPriority = 0;
    if ((l & 3) === 0 || ra(e, l)) {
      if (t = l & -l, t === e.callbackPriority) return t;
      switch (o !== null && Fc(o), Kc(l)) {
        case 2:
        case 8:
          l = Rp;
          break;
        case 32:
          l = pr;
          break;
        case 268435456:
          l = Tp;
          break;
        default:
          l = pr;
      }
      return o = Xh.bind(null, e), l = qc(l, o), e.callbackPriority = t, e.callbackNode = l, t;
    }
    return o !== null && o !== null && Fc(o), e.callbackPriority = 2, e.callbackNode = null, 2;
  }
  function Xh(e, t) {
    if (Qe !== 0 && Qe !== 5)
      return e.callbackNode = null, e.callbackPriority = 0, null;
    var l = e.callbackNode;
    if (Ru() && e.callbackNode !== l)
      return null;
    var o = Ae;
    return o = yr(
      e,
      e === Ge ? o : 0,
      e.cancelPendingCommit !== null || e.timeoutHandle !== -1
    ), o === 0 ? null : (Mh(e, o, t), Yh(e, It()), e.callbackNode != null && e.callbackNode === l ? Xh.bind(null, e) : null);
  }
  function Kh(e, t) {
    if (Ru()) return null;
    Mh(e, t, !0);
  }
  function Mw() {
    Fw(function() {
      (je & 6) !== 0 ? qc(
        _p,
        Nw
      ) : Fh();
    });
  }
  function Ff() {
    if (li === 0) {
      var e = Mi;
      e === 0 && (e = mr, mr <<= 1, (mr & 261888) === 0 && (mr = 256)), li = e;
    }
    return li;
  }
  function Qh(e) {
    return e == null || typeof e == "symbol" || typeof e == "boolean" ? null : typeof e == "function" ? e : wr(e);
  }
  function zw(e, t, l, o, u) {
    if (t === "submit" && l && l.stateNode === u) {
      var s = Qh(
        (u[Mt] || null).action
      ), m = o.submitter;
      m && (t = (t = m[Mt] || null) ? Qh(t.formAction) : m.getAttribute("formAction"), t !== null && (s = t, m = null));
      var C = new Tr(
        "action",
        "action",
        null,
        o,
        u
      );
      e.push({
        event: C,
        listeners: [
          {
            instance: null,
            listener: function() {
              if (o.defaultPrevented) {
                if (li !== 0) {
                  var O = new FormData(u, m);
                  Js(
                    l,
                    {
                      pending: !0,
                      data: O,
                      method: u.method,
                      action: s
                    },
                    null,
                    O
                  );
                }
              } else
                typeof s == "function" && (C.preventDefault(), O = new FormData(u, m), Js(
                  l,
                  {
                    pending: !0,
                    data: O,
                    method: u.method,
                    action: s
                  },
                  s,
                  O
                ));
            },
            currentTarget: u
          }
        ]
      });
    }
  }
  for (var Yf = 0; Yf < vs.length; Yf++) {
    var Xf = vs[Yf], jw = Xf.toLowerCase(), Lw = Xf[0].toUpperCase() + Xf.slice(1);
    Sn(
      jw,
      "on" + Lw
    );
  }
  Sn(bm, "onAnimationEnd"), Sn(Cm, "onAnimationIteration"), Sn(wm, "onAnimationStart"), Sn("dblclick", "onDoubleClick"), Sn("focusin", "onFocus"), Sn("focusout", "onBlur"), Sn(q1, "onTransitionRun"), Sn(F1, "onTransitionStart"), Sn(Y1, "onTransitionCancel"), Sn(Em, "onTransitionEnd"), ao("onMouseEnter", ["mouseout", "mouseover"]), ao("onMouseLeave", ["mouseout", "mouseover"]), ao("onPointerEnter", ["pointerout", "pointerover"]), ao("onPointerLeave", ["pointerout", "pointerover"]), wi(
    "onChange",
    "change click focusin focusout input keydown keyup selectionchange".split(" ")
  ), wi(
    "onSelect",
    "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(
      " "
    )
  ), wi("onBeforeInput", [
    "compositionend",
    "keypress",
    "textInput",
    "paste"
  ]), wi(
    "onCompositionEnd",
    "compositionend focusout keydown keypress keyup mousedown".split(" ")
  ), wi(
    "onCompositionStart",
    "compositionstart focusout keydown keypress keyup mousedown".split(" ")
  ), wi(
    "onCompositionUpdate",
    "compositionupdate focusout keydown keypress keyup mousedown".split(" ")
  );
  var Ga = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(
    " "
  ), Hw = new Set(
    "beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(Ga)
  );
  function Zh(e, t) {
    t = (t & 4) !== 0;
    for (var l = 0; l < e.length; l++) {
      var o = e[l], u = o.event;
      o = o.listeners;
      e: {
        var s = void 0;
        if (t)
          for (var m = o.length - 1; 0 <= m; m--) {
            var C = o[m], O = C.instance, L = C.currentTarget;
            if (C = C.listener, O !== s && u.isPropagationStopped())
              break e;
            s = C, u.currentTarget = L;
            try {
              s(u);
            } catch (I) {
              Dr(I);
            }
            u.currentTarget = null, s = O;
          }
        else
          for (m = 0; m < o.length; m++) {
            if (C = o[m], O = C.instance, L = C.currentTarget, C = C.listener, O !== s && u.isPropagationStopped())
              break e;
            s = C, u.currentTarget = L;
            try {
              s(u);
            } catch (I) {
              Dr(I);
            }
            u.currentTarget = null, s = O;
          }
      }
    }
  }
  function Te(e, t) {
    var l = t[Lp];
    l === void 0 && (l = t[Lp] = /* @__PURE__ */ new Set());
    var o = e + "__bubble";
    l.has(o) || (kh(t, e, 2, !1), l.add(o));
  }
  function Kf(e, t, l) {
    var o = 0;
    t && (o |= 4), kh(
      l,
      e,
      o,
      t
    );
  }
  var Ou = "_reactListening" + Math.random().toString(36).slice(2);
  function Qf(e) {
    if (!e[Ou]) {
      e[Ou] = !0, $p.forEach(function(l) {
        l !== "selectionchange" && (Hw.has(l) || Kf(l, !1, e), Kf(l, !0, e));
      });
      var t = e.nodeType === 9 ? e : e.ownerDocument;
      t === null || t[Ou] || (t[Ou] = !0, Kf("selectionchange", !1, t));
    }
  }
  function kh(e, t, l, o) {
    switch (Py(t)) {
      case 2:
        var u = OE;
        break;
      case 8:
        u = AE;
        break;
      default:
        u = md;
    }
    l = u.bind(
      null,
      t,
      l,
      e
    ), u = void 0, !ns || t !== "touchstart" && t !== "touchmove" && t !== "wheel" || (u = !0), o ? u !== void 0 ? e.addEventListener(t, l, {
      capture: !0,
      passive: u
    }) : e.addEventListener(t, l, !0) : u !== void 0 ? e.addEventListener(t, l, {
      passive: u
    }) : e.addEventListener(t, l, !1);
  }
  function Zf(e, t, l, o, u) {
    var s = o;
    if ((t & 1) === 0 && (t & 2) === 0 && o !== null)
      e: for (; ; ) {
        if (o === null) return;
        var m = o.tag;
        if (m === 3 || m === 4) {
          var C = o.stateNode.containerInfo;
          if (C === u) break;
          if (m === 4)
            for (m = o.return; m !== null; ) {
              var O = m.tag;
              if ((O === 3 || O === 4) && m.stateNode.containerInfo === u)
                return;
              m = m.return;
            }
          for (; C !== null; ) {
            if (m = Ci(C), m === null) return;
            if (O = m.tag, O === 5 || O === 6 || O === 26 || O === 27) {
              o = s = m;
              continue e;
            }
            C = C.parentNode;
          }
        }
        o = o.return;
      }
    kp(function() {
      var L = s, I = es(l), F = [];
      e: {
        var N = _m.get(e);
        if (N !== void 0) {
          var P = Tr, ee = e;
          switch (e) {
            case "keypress":
              if (_r(l) === 0) break e;
            case "keydown":
            case "keyup":
              P = x1;
              break;
            case "focusin":
              ee = "focus", P = as;
              break;
            case "focusout":
              ee = "blur", P = as;
              break;
            case "beforeblur":
            case "afterblur":
              P = as;
              break;
            case "click":
              if (l.button === 2) break e;
            case "auxclick":
            case "dblclick":
            case "mousedown":
            case "mousemove":
            case "mouseup":
            case "mouseout":
            case "mouseover":
            case "contextmenu":
              P = em;
              break;
            case "drag":
            case "dragend":
            case "dragenter":
            case "dragexit":
            case "dragleave":
            case "dragover":
            case "dragstart":
            case "drop":
              P = u1;
              break;
            case "touchcancel":
            case "touchend":
            case "touchmove":
            case "touchstart":
              P = _1;
              break;
            case bm:
            case Cm:
            case wm:
              P = f1;
              break;
            case Em:
              P = T1;
              break;
            case "scroll":
            case "scrollend":
              P = a1;
              break;
            case "wheel":
              P = A1;
              break;
            case "copy":
            case "cut":
            case "paste":
              P = g1;
              break;
            case "gotpointercapture":
            case "lostpointercapture":
            case "pointercancel":
            case "pointerdown":
            case "pointermove":
            case "pointerout":
            case "pointerover":
            case "pointerup":
              P = nm;
              break;
            case "submit":
              P = w1;
              break;
            case "toggle":
            case "beforetoggle":
              P = N1;
          }
          var ce = (t & 4) !== 0, we = !ce && (e === "scroll" || e === "scrollend"), j = ce ? N !== null ? N + "Capture" : null : N;
          ce = [];
          for (var A = L, V; A !== null; ) {
            var q = A;
            if (V = q.stateNode, q = q.tag, q !== 5 && q !== 26 && q !== 27 || V === null || j === null || (q = fa(A, j), q != null && ce.push(
              qa(A, q, V)
            )), we) break;
            A = A.return;
          }
          0 < ce.length && (N = new P(
            N,
            ee,
            null,
            l,
            I
          ), F.push({ event: N, listeners: ce }));
        }
      }
      if ((t & 7) === 0) {
        e: {
          if (P = e === "mouseover" || e === "pointerover", N = e === "mouseout" || e === "pointerout", P && l !== Wc && (ee = l.relatedTarget || l.fromElement) && (Ci(ee) || ee[lo]))
            break e;
          (N || P) && (ee = I.window === I ? I : (P = I.ownerDocument) ? P.defaultView || P.parentWindow : window, N ? (P = l.relatedTarget || l.toElement, N = L, P = P ? Ci(P) : null, P !== null && (we = f(P), ce = P.tag, P !== we || ce !== 5 && ce !== 27 && ce !== 6) && (P = null)) : (N = null, P = L), N !== P && (ce = em, q = "onMouseLeave", j = "onMouseEnter", A = "mouse", (e === "pointerout" || e === "pointerover") && (ce = nm, q = "onPointerLeave", j = "onPointerEnter", A = "pointer"), we = N == null ? ee : sa(N), V = P == null ? ee : sa(P), ee = new ce(
            q,
            A + "leave",
            N,
            l,
            I
          ), ee.target = we, ee.relatedTarget = V, q = null, Ci(I) === L && (ce = new ce(
            j,
            A + "enter",
            P,
            l,
            I
          ), ce.target = V, ce.relatedTarget = we, q = ce), we = q, ce = N && P ? $(
            N,
            P,
            Uw
          ) : null, N !== null && Jh(
            F,
            ee,
            N,
            ce,
            !1
          ), P !== null && we !== null && Jh(
            F,
            we,
            P,
            ce,
            !0
          )));
        }
        e: {
          if (N = L ? sa(L) : window, P = N.nodeName && N.nodeName.toLowerCase(), P === "select" || P === "input" && N.type === "file")
            var re = sm;
          else if (um(N))
            if (fm)
              re = B1;
            else {
              re = V1;
              var De = $1;
            }
          else
            P = N.nodeName, !P || P.toLowerCase() !== "input" || N.type !== "checkbox" && N.type !== "radio" ? L && Jc(L.elementType) && (re = sm) : re = P1;
          if (re && (re = re(e, L))) {
            cm(
              F,
              re,
              l,
              I
            );
            break e;
          }
          De && De(e, N, L);
        }
        switch (De = L ? sa(L) : window, e) {
          case "focusin":
            (um(De) || De.contentEditable === "true") && (go = De, gs = L, Sa = null);
            break;
          case "focusout":
            Sa = gs = go = null;
            break;
          case "mousedown":
            ps = !0;
            break;
          case "contextmenu":
          case "mouseup":
          case "dragend":
            ps = !1, Sm(F, l, I);
            break;
          case "selectionchange":
            if (G1) break;
          case "keydown":
          case "keyup":
            Sm(F, l, I);
        }
        var fe;
        if (us)
          e: {
            switch (e) {
              case "compositionstart":
                var pe = "onCompositionStart";
                break e;
              case "compositionend":
                pe = "onCompositionEnd";
                break e;
              case "compositionupdate":
                pe = "onCompositionUpdate";
                break e;
            }
            pe = void 0;
          }
        else
          fo ? am(e, l) && (pe = "onCompositionEnd") : e === "keydown" && l.keyCode === 229 && (pe = "onCompositionStart");
        pe && (lm && l.locale !== "ko" && (fo || pe !== "onCompositionStart" ? pe === "onCompositionEnd" && fo && (fe = Jp()) : ($l = I, ls = "value" in $l ? $l.value : $l.textContent, fo = !0)), De = Au(L, pe), 0 < De.length && (pe = new tm(
          pe,
          e,
          null,
          l,
          I
        ), F.push({ event: pe, listeners: De }), fe ? pe.data = fe : (fe = rm(l), fe !== null && (pe.data = fe)))), (fe = z1 ? j1(e, l) : L1(e, l)) && (pe = Au(L, "onBeforeInput"), 0 < pe.length && (De = new tm(
          "onBeforeInput",
          "beforeinput",
          null,
          l,
          I
        ), F.push({
          event: De,
          listeners: pe
        }), De.data = fe)), zw(
          F,
          e,
          L,
          l,
          I
        );
      }
      Zh(F, t);
    });
  }
  function qa(e, t, l) {
    return {
      instance: e,
      listener: t,
      currentTarget: l
    };
  }
  function Au(e, t) {
    for (var l = t + "Capture", o = []; e !== null; ) {
      var u = e, s = u.stateNode;
      if (u = u.tag, u !== 5 && u !== 26 && u !== 27 || s === null || (u = fa(e, l), u != null && o.unshift(
        qa(e, u, s)
      ), u = fa(e, t), u != null && o.push(
        qa(e, u, s)
      )), e.tag === 3) return o;
      e = e.return;
    }
    return [];
  }
  function Uw(e) {
    if (e === null) return null;
    do
      e = e.return;
    while (e && e.tag !== 5 && e.tag !== 27);
    return e || null;
  }
  function Jh(e, t, l, o, u) {
    for (var s = t._reactName, m = []; l !== null && l !== o; ) {
      var C = l, O = C.alternate, L = C.stateNode;
      if (C = C.tag, O !== null && O === o) break;
      C !== 5 && C !== 26 && C !== 27 || L === null || (O = L, u ? (L = fa(l, s), L != null && m.unshift(
        qa(l, L, O)
      )) : u || (L = fa(l, s), L != null && m.push(
        qa(l, L, O)
      ))), l = l.return;
    }
    m.length !== 0 && e.push({ event: t, listeners: m });
  }
  var $w = /\r\n?/g, Vw = /\u0000|\uFFFD/g;
  function Wh(e) {
    return (typeof e == "string" ? e : "" + e).replace($w, `
`).replace(Vw, "");
  }
  function ey(e, t) {
    return t = Wh(t), Wh(e) === t;
  }
  function Pe(e, t, l, o, u, s) {
    switch (l) {
      case "children":
        if (typeof o == "string")
          t === "body" || t === "textarea" && o === "" || uo(e, o);
        else if (typeof o == "number" || typeof o == "bigint")
          t !== "body" && uo(e, "" + o);
        else return;
        break;
      case "className":
        Cr(e, "class", o);
        break;
      case "tabIndex":
        Cr(e, "tabindex", o);
        break;
      case "dir":
      case "role":
      case "viewBox":
      case "width":
      case "height":
        Cr(e, l, o);
        break;
      case "style":
        Qp(e, o, s);
        return;
      case "data":
        if (t !== "object") {
          Cr(e, "data", o);
          break;
        }
      case "src":
      case "href":
        if (o === "" && (t !== "a" || l !== "href")) {
          e.removeAttribute(l);
          break;
        }
        if (o == null || typeof o == "function" || typeof o == "symbol" || typeof o == "boolean") {
          e.removeAttribute(l);
          break;
        }
        o = wr(o), e.setAttribute(l, o);
        break;
      case "action":
      case "formAction":
        if (typeof o == "function") {
          e.setAttribute(
            l,
            "javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')"
          );
          break;
        } else
          typeof s == "function" && (l === "formAction" ? (t !== "input" && Pe(e, t, "name", u.name, u, null), Pe(
            e,
            t,
            "formEncType",
            u.formEncType,
            u,
            null
          ), Pe(
            e,
            t,
            "formMethod",
            u.formMethod,
            u,
            null
          ), Pe(
            e,
            t,
            "formTarget",
            u.formTarget,
            u,
            null
          )) : (Pe(e, t, "encType", u.encType, u, null), Pe(e, t, "method", u.method, u, null), Pe(e, t, "target", u.target, u, null)));
        if (o == null || typeof o == "symbol" || typeof o == "boolean") {
          e.removeAttribute(l);
          break;
        }
        o = wr(o), e.setAttribute(l, o);
        break;
      case "onClick":
        o != null && (e.onclick = Dn);
        return;
      case "onScroll":
        o != null && Te("scroll", e);
        return;
      case "onScrollEnd":
        o != null && Te("scrollend", e);
        return;
      case "dangerouslySetInnerHTML":
        if (o != null) {
          if (typeof o != "object" || !("__html" in o))
            throw Error(r(61));
          if (l = o.__html, l != null) {
            if (u.children != null) throw Error(r(60));
            (s != null ? s.__html : void 0) !== l && (e.innerHTML = l);
          }
        }
        break;
      case "multiple":
        e.multiple = o && typeof o != "function" && typeof o != "symbol";
        break;
      case "muted":
        e.muted = o && typeof o != "function" && typeof o != "symbol";
        break;
      case "suppressContentEditableWarning":
      case "suppressHydrationWarning":
      case "defaultValue":
      case "defaultChecked":
      case "innerHTML":
      case "ref":
        break;
      case "autoFocus":
        break;
      case "xlinkHref":
        if (o == null || typeof o == "function" || typeof o == "boolean" || typeof o == "symbol") {
          e.removeAttribute("xlink:href");
          break;
        }
        l = wr(o), e.setAttributeNS(
          "http://www.w3.org/1999/xlink",
          "xlink:href",
          l
        );
        break;
      case "contentEditable":
      case "spellCheck":
      case "draggable":
      case "value":
      case "autoReverse":
      case "externalResourcesRequired":
      case "focusable":
      case "preserveAlpha":
        o != null && typeof o != "function" && typeof o != "symbol" ? e.setAttribute(l, o) : e.removeAttribute(l);
        break;
      case "inert":
      case "allowFullScreen":
      case "async":
      case "autoPlay":
      case "controls":
      case "credentialless":
      case "default":
      case "defer":
      case "disabled":
      case "disablePictureInPicture":
      case "disableRemotePlayback":
      case "formNoValidate":
      case "hidden":
      case "loop":
      case "noModule":
      case "noValidate":
      case "open":
      case "playsInline":
      case "readOnly":
      case "required":
      case "reversed":
      case "scoped":
      case "seamless":
      case "itemScope":
        o && typeof o != "function" && typeof o != "symbol" ? e.setAttribute(l, "") : e.removeAttribute(l);
        break;
      case "capture":
      case "download":
        o === !0 ? e.setAttribute(l, "") : o !== !1 && o != null && typeof o != "function" && typeof o != "symbol" ? e.setAttribute(l, o) : e.removeAttribute(l);
        break;
      case "cols":
      case "rows":
      case "size":
      case "span":
        o != null && typeof o != "function" && typeof o != "symbol" && !isNaN(o) && 1 <= o ? e.setAttribute(l, o) : e.removeAttribute(l);
        break;
      case "rowSpan":
      case "start":
        o == null || typeof o == "function" || typeof o == "symbol" || isNaN(o) ? e.removeAttribute(l) : e.setAttribute(l, o);
        break;
      case "popover":
        Te("beforetoggle", e), Te("toggle", e), br(e, "popover", o);
        break;
      case "xlinkActuate":
        ol(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:actuate",
          o
        );
        break;
      case "xlinkArcrole":
        ol(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:arcrole",
          o
        );
        break;
      case "xlinkRole":
        ol(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:role",
          o
        );
        break;
      case "xlinkShow":
        ol(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:show",
          o
        );
        break;
      case "xlinkTitle":
        ol(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:title",
          o
        );
        break;
      case "xlinkType":
        ol(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:type",
          o
        );
        break;
      case "xmlBase":
        ol(
          e,
          "http://www.w3.org/XML/1998/namespace",
          "xml:base",
          o
        );
        break;
      case "xmlLang":
        ol(
          e,
          "http://www.w3.org/XML/1998/namespace",
          "xml:lang",
          o
        );
        break;
      case "xmlSpace":
        ol(
          e,
          "http://www.w3.org/XML/1998/namespace",
          "xml:space",
          o
        );
        break;
      case "is":
        br(e, "is", o);
        break;
      case "innerText":
      case "textContent":
        return;
      default:
        if (!(2 < l.length) || l[0] !== "o" && l[0] !== "O" || l[1] !== "n" && l[1] !== "N")
          l = i1.get(l) || l, br(e, l, o);
        else return;
    }
    ze = !0;
  }
  function kf(e, t, l, o, u, s) {
    switch (l) {
      case "style":
        Qp(e, o, s);
        return;
      case "dangerouslySetInnerHTML":
        if (o != null) {
          if (typeof o != "object" || !("__html" in o))
            throw Error(r(61));
          if (l = o.__html, l != null) {
            if (u.children != null) throw Error(r(60));
            (s != null ? s.__html : void 0) !== l && (e.innerHTML = l);
          }
        }
        break;
      case "children":
        if (typeof o == "string") uo(e, o);
        else if (typeof o == "number" || typeof o == "bigint")
          uo(e, "" + o);
        else return;
        break;
      case "onScroll":
        o != null && Te("scroll", e);
        return;
      case "onScrollEnd":
        o != null && Te("scrollend", e);
        return;
      case "onClick":
        o != null && (e.onclick = Dn);
        return;
      case "suppressContentEditableWarning":
      case "suppressHydrationWarning":
      case "innerHTML":
      case "ref":
        return;
      case "innerText":
      case "textContent":
        return;
      default:
        if (!Vp.hasOwnProperty(l))
          e: {
            if (l[0] === "o" && l[1] === "n" && (u = l.endsWith("Capture"), s = l.slice(2, u ? l.length - 7 : void 0), t = e[Mt] || null, t = t != null ? t[l] : null, typeof t == "function" && e.removeEventListener(s, t, u), typeof o == "function")) {
              typeof t != "function" && t !== null && (l in e ? e[l] = null : e.hasAttribute(l) && e.removeAttribute(l)), e.addEventListener(s, o, u);
              break e;
            }
            ze = !0, l in e ? e[l] = o : o === !0 ? e.setAttribute(l, "") : br(e, l, o);
          }
        return;
    }
    ze = !0;
  }
  function Ct(e, t, l) {
    switch (t) {
      case "div":
      case "span":
      case "svg":
      case "path":
      case "a":
      case "g":
      case "p":
      case "li":
        break;
      case "img":
        Te("error", e), Te("load", e);
        var o = !1, u = !1, s;
        for (s in l)
          if (l.hasOwnProperty(s)) {
            var m = l[s];
            if (m != null)
              switch (s) {
                case "src":
                  o = !0;
                  break;
                case "srcSet":
                  u = !0;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  throw Error(r(137, t));
                default:
                  Pe(e, t, s, m, l, null);
              }
          }
        u && Pe(e, t, "srcSet", l.srcSet, l, null), o && Pe(e, t, "src", l.src, l, null);
        return;
      case "input":
        Te("invalid", e);
        var C = s = m = u = null, O = null, L = null;
        for (o in l)
          if (l.hasOwnProperty(o)) {
            var I = l[o];
            if (I != null)
              switch (o) {
                case "name":
                  u = I;
                  break;
                case "type":
                  m = I;
                  break;
                case "checked":
                  O = I;
                  break;
                case "defaultChecked":
                  L = I;
                  break;
                case "value":
                  s = I;
                  break;
                case "defaultValue":
                  C = I;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  if (I != null)
                    throw Error(r(137, t));
                  break;
                default:
                  Pe(e, t, o, I, l, null);
              }
          }
        Fp(
          e,
          s,
          C,
          O,
          L,
          m,
          u,
          !1
        );
        return;
      case "select":
        Te("invalid", e), o = m = s = null;
        for (u in l)
          if (l.hasOwnProperty(u) && (C = l[u], C != null))
            switch (u) {
              case "value":
                s = C;
                break;
              case "defaultValue":
                m = C;
                break;
              case "multiple":
                o = C;
              default:
                Pe(e, t, u, C, l, null);
            }
        t = s, l = m, e.multiple = !!o, t != null ? ro(e, !!o, t, !1) : l != null && ro(e, !!o, l, !0);
        return;
      case "textarea":
        Te("invalid", e), s = u = o = null;
        for (m in l)
          if (l.hasOwnProperty(m) && (C = l[m], C != null))
            switch (m) {
              case "value":
                o = C;
                break;
              case "defaultValue":
                u = C;
                break;
              case "children":
                s = C;
                break;
              case "dangerouslySetInnerHTML":
                if (C != null) throw Error(r(91));
                break;
              default:
                Pe(e, t, m, C, l, null);
            }
        Xp(e, o, u, s);
        return;
      case "option":
        for (O in l)
          if (l.hasOwnProperty(O) && (o = l[O], o != null))
            switch (O) {
              case "selected":
                e.selected = o && typeof o != "function" && typeof o != "symbol";
                break;
              default:
                Pe(e, t, O, o, l, null);
            }
        return;
      case "dialog":
        Te("beforetoggle", e), Te("toggle", e), Te("cancel", e), Te("close", e);
        break;
      case "iframe":
      case "object":
        Te("load", e);
        break;
      case "video":
      case "audio":
        for (o = 0; o < Ga.length; o++)
          Te(Ga[o], e);
        break;
      case "image":
        Te("error", e), Te("load", e);
        break;
      case "details":
        Te("toggle", e);
        break;
      case "embed":
      case "source":
      case "link":
        Te("error", e), Te("load", e);
      case "area":
      case "base":
      case "br":
      case "col":
      case "hr":
      case "keygen":
      case "meta":
      case "param":
      case "track":
      case "wbr":
      case "menuitem":
        for (L in l)
          if (l.hasOwnProperty(L) && (o = l[L], o != null))
            switch (L) {
              case "children":
              case "dangerouslySetInnerHTML":
                throw Error(r(137, t));
              default:
                Pe(e, t, L, o, l, null);
            }
        return;
      default:
        if (Jc(t)) {
          for (I in l)
            l.hasOwnProperty(I) && (o = l[I], o !== void 0 && kf(
              e,
              t,
              I,
              o,
              l,
              void 0
            ));
          return;
        }
    }
    for (C in l)
      l.hasOwnProperty(C) && (o = l[C], o != null && Pe(e, t, C, o, l, null));
  }
  var Pw = {};
  function Bw(e, t, l, o) {
    switch (t) {
      case "div":
      case "span":
      case "svg":
      case "path":
      case "a":
      case "g":
      case "p":
      case "li":
        break;
      case "input":
        var u = null, s = null, m = null, C = null, O = null, L = null, I = null;
        for (P in l) {
          var F = l[P];
          if (l.hasOwnProperty(P) && F != null)
            switch (P) {
              case "checked":
                break;
              case "value":
                break;
              case "defaultValue":
                O = F;
              default:
                o.hasOwnProperty(P) || Pe(e, t, P, null, o, F);
            }
        }
        for (var N in o) {
          var P = o[N];
          if (F = l[N], o.hasOwnProperty(N) && (P != null || F != null))
            switch (N) {
              case "type":
                P !== F && (ze = !0), s = P;
                break;
              case "name":
                P !== F && (ze = !0), u = P;
                break;
              case "checked":
                P !== F && (ze = !0), L = P;
                break;
              case "defaultChecked":
                P !== F && (ze = !0), I = P;
                break;
              case "value":
                P !== F && (ze = !0), m = P;
                break;
              case "defaultValue":
                P !== F && (ze = !0), C = P;
                break;
              case "children":
              case "dangerouslySetInnerHTML":
                if (P != null)
                  throw Error(r(137, t));
                break;
              default:
                P !== F && Pe(
                  e,
                  t,
                  N,
                  P,
                  o,
                  F
                );
            }
        }
        Zc(
          e,
          m,
          C,
          O,
          L,
          I,
          s,
          u
        );
        return;
      case "select":
        P = m = C = N = null;
        for (s in l)
          if (O = l[s], l.hasOwnProperty(s) && O != null)
            switch (s) {
              case "value":
                break;
              case "multiple":
                P = O;
              default:
                o.hasOwnProperty(s) || Pe(
                  e,
                  t,
                  s,
                  null,
                  o,
                  O
                );
            }
        for (u in o)
          if (s = o[u], O = l[u], o.hasOwnProperty(u) && (s != null || O != null))
            switch (u) {
              case "value":
                s !== O && (ze = !0), N = s;
                break;
              case "defaultValue":
                s !== O && (ze = !0), C = s;
                break;
              case "multiple":
                s !== O && (ze = !0), m = s;
              default:
                s !== O && Pe(
                  e,
                  t,
                  u,
                  s,
                  o,
                  O
                );
            }
        t = C, l = m, o = P, N != null ? ro(e, !!l, N, !1) : !!o != !!l && (t != null ? ro(e, !!l, t, !0) : ro(e, !!l, l ? [] : "", !1));
        return;
      case "textarea":
        P = N = null;
        for (C in l)
          if (u = l[C], l.hasOwnProperty(C) && u != null && !o.hasOwnProperty(C))
            switch (C) {
              case "value":
                break;
              case "children":
                break;
              default:
                Pe(e, t, C, null, o, u);
            }
        for (m in o)
          if (u = o[m], s = l[m], o.hasOwnProperty(m) && (u != null || s != null))
            switch (m) {
              case "value":
                u !== s && (ze = !0), N = u;
                break;
              case "defaultValue":
                u !== s && (ze = !0), P = u;
                break;
              case "children":
                break;
              case "dangerouslySetInnerHTML":
                if (u != null) throw Error(r(91));
                break;
              default:
                u !== s && Pe(e, t, m, u, o, s);
            }
        Yp(e, N, P);
        return;
      case "option":
        for (var ee in l)
          if (N = l[ee], l.hasOwnProperty(ee) && N != null && !o.hasOwnProperty(ee))
            switch (ee) {
              case "selected":
                e.selected = !1;
                break;
              default:
                Pe(
                  e,
                  t,
                  ee,
                  null,
                  o,
                  N
                );
            }
        for (O in o)
          if (N = o[O], P = l[O], o.hasOwnProperty(O) && N !== P && (N != null || P != null))
            switch (O) {
              case "selected":
                N !== P && (ze = !0), e.selected = N && typeof N != "function" && typeof N != "symbol";
                break;
              default:
                Pe(
                  e,
                  t,
                  O,
                  N,
                  o,
                  P
                );
            }
        return;
      case "img":
      case "link":
      case "area":
      case "base":
      case "br":
      case "col":
      case "embed":
      case "hr":
      case "keygen":
      case "meta":
      case "param":
      case "source":
      case "track":
      case "wbr":
      case "menuitem":
        for (var ce in l)
          N = l[ce], l.hasOwnProperty(ce) && N != null && !o.hasOwnProperty(ce) && Pe(e, t, ce, null, o, N);
        for (L in o)
          if (N = o[L], P = l[L], o.hasOwnProperty(L) && N !== P && (N != null || P != null))
            switch (L) {
              case "children":
              case "dangerouslySetInnerHTML":
                if (N != null)
                  throw Error(r(137, t));
                break;
              default:
                Pe(
                  e,
                  t,
                  L,
                  N,
                  o,
                  P
                );
            }
        return;
      default:
        if (Jc(t)) {
          for (var we in l)
            N = l[we], l.hasOwnProperty(we) && N !== void 0 && !o.hasOwnProperty(we) && kf(
              e,
              t,
              we,
              void 0,
              o,
              N
            );
          for (I in o)
            N = o[I], P = l[I], !o.hasOwnProperty(I) || N === P || N === void 0 && P === void 0 || kf(
              e,
              t,
              I,
              N,
              o,
              P
            );
          return;
        }
    }
    for (var j in l)
      N = l[j], l.hasOwnProperty(j) && N != null && !o.hasOwnProperty(j) && Pe(e, t, j, null, o, N);
    for (F in o)
      N = o[F], P = l[F], !o.hasOwnProperty(F) || N === P || N == null && P == null || Pe(e, t, F, N, o, P);
  }
  function ty(e) {
    switch (e) {
      case "css":
      case "script":
      case "font":
      case "img":
      case "image":
      case "input":
      case "link":
        return !0;
      default:
        return !1;
    }
  }
  function Iw() {
    if (typeof performance.getEntriesByType == "function") {
      for (var e = 0, t = 0, l = performance.getEntriesByType("resource"), o = 0; o < l.length; o++) {
        var u = l[o], s = u.transferSize, m = u.initiatorType, C = u.duration;
        if (s && C && ty(m)) {
          for (m = 0, C = u.responseEnd, o += 1; o < l.length; o++) {
            var O = l[o], L = O.startTime;
            if (L > C) break;
            var I = O.transferSize, F = O.initiatorType;
            I && ty(F) && (O = O.responseEnd, m += I * (O < C ? 1 : (C - L) / (O - L)));
          }
          if (--o, t += 8 * (s + m) / (u.duration / 1e3), e++, 10 < e) break;
        }
      }
      if (0 < e) return t / e / 1e6;
    }
    return navigator.connection && (e = navigator.connection.downlink, typeof e == "number") ? e : 5;
  }
  var Jf = null, Wf = null;
  function Fa(e) {
    return e.nodeType === 9 ? e : e.ownerDocument;
  }
  function ny(e) {
    switch (e) {
      case "http://www.w3.org/2000/svg":
        return 1;
      case "http://www.w3.org/1998/Math/MathML":
        return 2;
      default:
        return 0;
    }
  }
  function ly(e, t) {
    if (e === 0)
      switch (t) {
        case "svg":
          return 1;
        case "math":
          return 2;
        default:
          return 0;
      }
    return e === 1 && t === "foreignObject" ? 0 : e;
  }
  function iy(e, t, l, o) {
    return l = Fa(
      l
    ).createElement(e), l[ht] = o, l[Mt] = t, Ct(l, e, t), gt(l), l;
  }
  function ed(e, t) {
    return e === "textarea" || e === "noscript" || typeof t.children == "string" || typeof t.children == "number" || typeof t.children == "bigint" || typeof t.dangerouslySetInnerHTML == "object" && t.dangerouslySetInnerHTML !== null && t.dangerouslySetInnerHTML.__html != null;
  }
  var td = null;
  function Gw() {
    var e = window.event;
    return e && e.type === "popstate" ? e === td ? !1 : (td = e, !0) : (td = null, !1);
  }
  var nd = typeof setTimeout == "function" ? setTimeout : void 0, qw = typeof clearTimeout == "function" ? clearTimeout : void 0, oy = typeof Promise == "function" ? Promise : void 0, ay = typeof requestAnimationFrame == "function" ? requestAnimationFrame : nd, Fw = typeof queueMicrotask == "function" ? queueMicrotask : typeof oy < "u" ? function(e) {
    return oy.resolve(null).then(e).catch(Yw);
  } : nd;
  function Yw(e) {
    setTimeout(function() {
      throw e;
    });
  }
  function ii(e) {
    return e === "head";
  }
  function ry(e, t) {
    var l = t, o = 0;
    do {
      var u = l.nextSibling;
      if (e.removeChild(l), u && u.nodeType === 8)
        if (l = u.data, l === "/$" || l === "/&") {
          if (o === 0) {
            e.removeChild(u), Yo(t);
            return;
          }
          o--;
        } else if (l === "$" || l === "$?" || l === "$~" || l === "$!" || l === "&")
          o++;
        else if (l === "html")
          sd(
            e.ownerDocument.documentElement
          );
        else if (l === "head") {
          l = e.ownerDocument.head, sd(l);
          for (var s = l.firstChild; s; ) {
            var m = s.nextSibling, C = s.nodeName;
            s[ca] || C === "SCRIPT" || C === "STYLE" || C === "LINK" && s.rel.toLowerCase() === "stylesheet" || l.removeChild(s), s = m;
          }
        } else
          l === "body" && sd(e.ownerDocument.body);
      l = u;
    } while (l);
    Yo(t);
  }
  function uy(e, t) {
    var l = e;
    e = 0;
    do {
      var o = l.nextSibling;
      if (l.nodeType === 1 ? t ? (l._stashedDisplay = l.style.display, l.style.display = "none") : (l.style.display = l._stashedDisplay || "", l.getAttribute("style") === "" && l.removeAttribute("style")) : l.nodeType === 3 && (t ? (l._stashedText = l.nodeValue, l.nodeValue = "") : l.nodeValue = l._stashedText || ""), o && o.nodeType === 8)
        if (l = o.data, l === "/$") {
          if (e === 0) break;
          e--;
        } else
          l !== "$" && l !== "$?" && l !== "$~" && l !== "$!" || e++;
      l = o;
    } while (l);
  }
  function cy(e, t, l) {
    if (t = CSS.escape(t) !== t ? "r-" + btoa(t).replace(/=/g, "") : t, e.style.viewTransitionName = t, l != null && (e.style.viewTransitionClass = l), l = getComputedStyle(e), l.display === "inline") {
      if (t = e.getClientRects(), t.length === 1) var o = 1;
      else
        for (var u = o = 0; u < t.length; u++) {
          var s = t[u];
          0 < s.width && 0 < s.height && o++;
        }
      o === 1 && (e = e.style, e.display = t.length === 1 ? "inline-block" : "block", e.marginTop = "-" + l.paddingTop, e.marginBottom = "-" + l.paddingBottom);
    }
  }
  function sy(e, t) {
    e = e.style, t = t.style;
    var l = t != null ? t.hasOwnProperty("viewTransitionName") ? t.viewTransitionName : t.hasOwnProperty("view-transition-name") ? t["view-transition-name"] : null : null;
    e.viewTransitionName = l == null || typeof l == "boolean" ? "" : ("" + l).trim(), l = t != null ? t.hasOwnProperty("viewTransitionClass") ? t.viewTransitionClass : t.hasOwnProperty("view-transition-class") ? t["view-transition-class"] : null : null, e.viewTransitionClass = l == null || typeof l == "boolean" ? "" : ("" + l).trim(), e.display === "inline-block" && (t == null ? e.display = e.margin = "" : (l = t.display, e.display = l == null || typeof l == "boolean" ? "" : l, l = t.margin, l != null ? e.margin = l : (l = t.hasOwnProperty("marginTop") ? t.marginTop : t["margin-top"], e.marginTop = l == null || typeof l == "boolean" ? "" : l, t = t.hasOwnProperty("marginBottom") ? t.marginBottom : t["margin-bottom"], e.marginBottom = t == null || typeof t == "boolean" ? "" : t)));
  }
  function Xw(e, t, l) {
    return l = l.ownerDocument.defaultView, {
      rect: e,
      abs: t.position === "absolute" || t.position === "fixed",
      clip: t.clipPath !== "none" || t.overflow !== "visible" || t.filter !== "none" || t.mask !== "none" || t.mask !== "none" || t.borderRadius !== "0px",
      view: 0 <= e.bottom && 0 <= e.right && e.top <= l.innerHeight && e.left <= l.innerWidth
    };
  }
  function ld(e) {
    var t = e.getBoundingClientRect(), l = getComputedStyle(e);
    return Xw(t, l, e);
  }
  function Kw(e) {
    return e.documentElement.clientHeight;
  }
  function Qw(e) {
    this.addEventListener("load", e), this.addEventListener("error", e);
  }
  function Zw(e, t, l, o, u, s, m, C, O) {
    var L = t.nodeType === 9 ? t : t.ownerDocument;
    try {
      var I = L.startViewTransition({
        update: function() {
          var N = L.defaultView, P = N.navigation && N.navigation.transition, ee = L.fonts.status;
          o();
          var ce = [];
          if (ee === "loaded" && (Kw(L), L.fonts.status === "loading" && ce.push(L.fonts.ready)), ee = ce.length, e !== null)
            for (var we = e.suspenseyImages, j = 0, A = 0; A < we.length; A++) {
              var V = we[A];
              if (!V.complete) {
                var q = V.getBoundingClientRect();
                if (0 < q.bottom && 0 < q.right && q.top < N.innerHeight && q.left < N.innerWidth) {
                  if (j += Ny(V), j > Mu) {
                    ce.length = ee;
                    break;
                  }
                  V = new Promise(
                    Qw.bind(V)
                  ), ce.push(V);
                }
              }
            }
          if (0 < ce.length)
            return N = Promise.race([
              Promise.all(ce),
              new Promise(function(re) {
                return setTimeout(re, 500);
              })
            ]).then(u, u), (P ? Promise.allSettled([P.finished, N]) : N).then(s, s);
          if (u(), P)
            return P.finished.then(
              s,
              s
            );
          s();
        },
        types: l
      });
      L.__reactViewTransition = I;
      var F = [];
      return I.ready.then(
        function() {
          for (var N = L.documentElement.getAnimations({
            subtree: !0
          }), P = 0; P < N.length; P++) {
            var ee = N[P], ce = ee.effect, we = ce.pseudoElement;
            if (we != null && we.startsWith("::view-transition")) {
              F.push(ee), ee = ce.getKeyframes();
              for (var j = we = void 0, A = !0, V = 0; V < ee.length; V++) {
                var q = ee[V], re = q.width;
                if (we === void 0) we = re;
                else if (we !== re) {
                  A = !1;
                  break;
                }
                if (re = q.height, j === void 0) j = re;
                else if (j !== re) {
                  A = !1;
                  break;
                }
                delete q.width, delete q.height, q.transform === "none" && delete q.transform;
              }
              A && we !== void 0 && j !== void 0 && (ce.setKeyframes(ee), A = getComputedStyle(
                ce.target,
                ce.pseudoElement
              ), A.width !== we || A.height !== j) && (A = ee[0], A.width = we, A.height = j, A = ee[ee.length - 1], A.width = we, A.height = j, ce.setKeyframes(ee));
            }
          }
          m();
        },
        function(N) {
          L.__reactViewTransition === I && (L.__reactViewTransition = null);
          try {
            if (typeof N == "object" && N !== null)
              switch (N.name) {
                case "InvalidStateError":
                  (N.message === "View transition was skipped because document visibility state is hidden." || N.message === "Skipping view transition because document visibility state has become hidden." || N.message === "Skipping view transition because viewport size changed." || N.message === "Transition was aborted because of invalid state") && (N = null);
              }
            N !== null && O(N);
          } finally {
            o(), u(), m();
          }
        }
      ), I.finished.finally(function() {
        for (var N = 0; N < F.length; N++)
          F[N].cancel();
        L.__reactViewTransition === I && (L.__reactViewTransition = null), C();
      }), I;
    } catch {
      return o(), u(), m(), null;
    }
  }
  function Gi(e, t) {
    this._scope = document.documentElement, this._selector = "::view-transition-" + e + "(" + t + ")";
  }
  Gi.prototype.animate = function(e, t) {
    return t = typeof t == "number" ? { duration: t } : H({}, t), t.pseudoElement = this._selector, this._scope.animate(e, t);
  }, Gi.prototype.getAnimations = function() {
    for (var e = this._scope, t = this._selector, l = e.getAnimations({ subtree: !0 }), o = [], u = 0; u < l.length; u++) {
      var s = l[u].effect;
      s !== null && s.target === e && s.pseudoElement === t && o.push(l[u]);
    }
    return o;
  }, Gi.prototype.getComputedStyle = function() {
    return getComputedStyle(this._scope, this._selector);
  };
  function fy(e) {
    return {
      name: e,
      group: new Gi("group", e),
      imagePair: new Gi("image-pair", e),
      old: new Gi("old", e),
      new: new Gi("new", e)
    };
  }
  function Jt(e) {
    this._fragmentFiber = e, this._observers = this._eventListeners = null;
  }
  Jt.prototype.addEventListener = function(e, t, l) {
    var o = null, u = null;
    if (!(l != null && typeof l != "boolean" && (o = l.signal || null, o !== null && o.aborted))) {
      this._eventListeners === null && (this._eventListeners = []);
      var s = this._eventListeners;
      if (gy(s, e, t, l) === -1) {
        var m = this, C = t;
        l != null && typeof l != "boolean" && l.once === !0 && (C = function(O) {
          m.removeEventListener(
            e,
            t,
            l
          ), typeof t == "function" ? t.call(this, O) : t.handleEvent(O);
        }), o !== null && (u = m.removeEventListener.bind(
          m,
          e,
          t,
          l
        ), o.addEventListener("abort", u, { once: !0 }), u = o.removeEventListener.bind(o, "abort", u)), o = Po(l), s.push({
          type: e,
          listener: t,
          optionsOrUseCapture: l,
          attachedListener: C,
          cleanup: u
        }), v(
          this._fragmentFiber.child,
          !1,
          kw,
          e,
          C,
          o
        );
      }
      this._eventListeners = s;
    }
  };
  function kw(e, t, l, o) {
    return R(e).addEventListener(
      t,
      l,
      o
    ), !1;
  }
  Jt.prototype.removeEventListener = function(e, t, l) {
    var o = this._eventListeners;
    if (o !== null && (t = gy(
      o,
      e,
      t,
      l
    ), t !== -1)) {
      var u = o[t];
      l = u.attachedListener;
      var s = u.cleanup;
      u = Po(u.optionsOrUseCapture), v(
        this._fragmentFiber.child,
        !1,
        Jw,
        e,
        l,
        u
      ), o.splice(t, 1), s !== null && s();
    }
  };
  function Jw(e, t, l, o) {
    return R(e).removeEventListener(
      t,
      l,
      o
    ), !1;
  }
  function Po(e) {
    return e != null && typeof e != "boolean" && (e.once === !0 || e.signal instanceof AbortSignal) ? { capture: e.capture, passive: e.passive } : e;
  }
  function dy(e) {
    return e == null ? "c=0" : typeof e == "boolean" ? "c=" + (e ? "1" : "0") : "c=" + (e.capture ? "1" : "0");
  }
  function gy(e, t, l, o) {
    if (e.length === 0) return -1;
    o = dy(o);
    for (var u = 0; u < e.length; u++) {
      var s = e[u];
      if (s.type === t && s.listener === l && dy(s.optionsOrUseCapture) === o)
        return u;
    }
    return -1;
  }
  Jt.prototype.dispatchEvent = function(e) {
    var t = S(
      this._fragmentFiber
    );
    if (t === null) return !0;
    t = R(t);
    var l = this._eventListeners;
    if (l !== null && 0 < l.length || !e.bubbles) {
      var o = t.nodeType === 9 ? t.createComment("") : document.createTextNode("");
      if (l)
        for (var u = 0; u < l.length; u++) {
          var s = l[u];
          o.addEventListener(
            s.type,
            s.attachedListener,
            Po(s.optionsOrUseCapture)
          );
        }
      if (t.appendChild(o), e = o.dispatchEvent(e), l)
        for (u = 0; u < l.length; u++)
          s = l[u], o.removeEventListener(
            s.type,
            s.attachedListener,
            Po(s.optionsOrUseCapture)
          );
      return t.removeChild(o), e;
    }
    return t.dispatchEvent(e);
  }, Jt.prototype.focus = function(e) {
    v(
      this._fragmentFiber.child,
      !0,
      py,
      e,
      void 0,
      void 0
    );
  };
  function py(e, t) {
    return e.tag === 6 ? !1 : (e = R(e), sE(e, t));
  }
  Jt.prototype.focusLast = function(e) {
    var t = [];
    v(
      this._fragmentFiber.child,
      !0,
      id,
      t,
      void 0,
      void 0
    );
    for (var l = t.length - 1; 0 <= l && !py(t[l], e); l--) ;
  };
  function id(e, t) {
    return t.push(e), !1;
  }
  Jt.prototype.blur = function() {
    var e = S(
      this._fragmentFiber
    );
    e !== null && (e = R(e), e = Fa(e).activeElement, e !== null && v(
      this._fragmentFiber.child,
      !1,
      Ww,
      e,
      void 0,
      void 0
    ));
  };
  function Ww(e, t) {
    return e.tag === 6 ? !1 : (e = R(e), e === t || e.contains(t) ? (t.blur(), !0) : !1);
  }
  Jt.prototype.observeUsing = function(e) {
    this._observers === null && (this._observers = /* @__PURE__ */ new Set()), this._observers.add(e), v(
      this._fragmentFiber.child,
      !1,
      eE,
      e,
      void 0,
      void 0
    );
  };
  function eE(e, t) {
    return e.tag === 6 || (e = R(e), t.observe(e)), !1;
  }
  Jt.prototype.unobserveUsing = function(e) {
    var t = this._observers;
    if (t !== null && t.has(e)) {
      t.delete(e), v(
        this._fragmentFiber.child,
        !1,
        tE,
        e,
        void 0,
        void 0
      );
      for (var l = t = 0; l < En.length; l++) {
        var o = En[l];
        o.fragmentInstance === this && o.observer === e ? e.unobserve(o.instance) : En[t++] = o;
      }
      En.length = t;
    }
  };
  function tE(e, t) {
    return e.tag === 6 || (e = R(e), t.unobserve(e)), !1;
  }
  var En = [], od = !1;
  function nE(e, t, l) {
    En.push({
      fragmentInstance: e,
      observer: t,
      instance: l
    }), od || (od = !0, fE(function() {
      od = !1;
      var o = En;
      En = [];
      for (var u = 0; u < o.length; u++) {
        var s = o[u];
        s.observer.unobserve(s.instance);
      }
    }));
  }
  Jt.prototype.getClientRects = function() {
    var e = [];
    return v(
      this._fragmentFiber.child,
      !1,
      lE,
      e,
      void 0,
      void 0
    ), e;
  };
  function lE(e, t) {
    if (e.tag === 6) {
      e = e.stateNode;
      var l = e.ownerDocument.createRange();
      l.selectNodeContents(e), t.push.apply(t, l.getClientRects());
    } else
      e = R(e), t.push.apply(t, e.getClientRects());
    return !1;
  }
  Jt.prototype.getRootNode = function(e) {
    var t = S(
      this._fragmentFiber
    );
    return t === null ? this : R(t).getRootNode(e);
  }, Jt.prototype.compareDocumentPosition = function(e) {
    var t = S(
      this._fragmentFiber
    );
    if (t === null) return Node.DOCUMENT_POSITION_DISCONNECTED;
    var l = [];
    v(
      this._fragmentFiber.child,
      !1,
      id,
      l,
      void 0,
      void 0
    );
    var o = R(t);
    if (l.length === 0) {
      if (l = o, w(this._fragmentFiber)) {
        e: {
          for (t = this._fragmentFiber.return; t !== null; ) {
            if (t.tag === 4) {
              t = t.stateNode.containerInfo;
              break e;
            }
            if (t.tag === 3 || t.tag === 5 || t.tag === 27)
              break;
            t = t.return;
          }
          t = null;
        }
        t != null && (l = t);
      }
      t = this._fragmentFiber;
      var u = o = l.compareDocumentPosition(e);
      return l === e ? u = Node.DOCUMENT_POSITION_CONTAINS : o & Node.DOCUMENT_POSITION_CONTAINED_BY && (l = _(t)[1], l === null ? u = Node.DOCUMENT_POSITION_PRECEDING : (e = R(l).compareDocumentPosition(
        e
      ), u = e === 0 || e & Node.DOCUMENT_POSITION_FOLLOWING ? Node.DOCUMENT_POSITION_FOLLOWING : Node.DOCUMENT_POSITION_PRECEDING)), u |= Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
    }
    t = R(l[0]), u = R(l[l.length - 1]);
    var s = w(this._fragmentFiber) ? t.parentElement : o;
    if (s == null)
      return Node.DOCUMENT_POSITION_DISCONNECTED;
    o = s.compareDocumentPosition(t) & Node.DOCUMENT_POSITION_CONTAINED_BY, s = s.compareDocumentPosition(u) & Node.DOCUMENT_POSITION_CONTAINED_BY;
    var m = t.compareDocumentPosition(e), C = u.compareDocumentPosition(e), O = m & Node.DOCUMENT_POSITION_CONTAINED_BY || C & Node.DOCUMENT_POSITION_CONTAINED_BY;
    return C = o && s && m & Node.DOCUMENT_POSITION_FOLLOWING && C & Node.DOCUMENT_POSITION_PRECEDING, t = o && t === e || s && u === e || O || C ? Node.DOCUMENT_POSITION_CONTAINED_BY : !o && t === e || !s && u === e ? Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC : m, t & Node.DOCUMENT_POSITION_DISCONNECTED || t & Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC || iE(
      t,
      this._fragmentFiber,
      l[0],
      l[l.length - 1],
      e
    ) ? t : Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
  };
  function iE(e, t, l, o, u) {
    var s = Ci(u);
    if (e & Node.DOCUMENT_POSITION_CONTAINED_BY) {
      if (l = !!s)
        e: {
          for (; s !== null; ) {
            if (s.tag === 7 && (s === t || s.alternate === t)) {
              l = !0;
              break e;
            }
            s = s.return;
          }
          l = !1;
        }
      return l;
    }
    if (e & Node.DOCUMENT_POSITION_CONTAINS) {
      if (s === null)
        return s = u.ownerDocument, u === s || u === s.documentElement || u === s.body;
      e: {
        for (s = t, t = S(t); s !== null; ) {
          if (!(s.tag !== 5 && s.tag !== 3 && s.tag !== 27 || s !== t && s.alternate !== t)) {
            s = !0;
            break e;
          }
          s = s.return;
        }
        s = !1;
      }
      return s;
    }
    return e & Node.DOCUMENT_POSITION_PRECEDING ? ((t = !!s) && !(t = s === l) && (t = $(
      l,
      s,
      M
    ), t === null ? t = !1 : (v(
      t,
      !0,
      U,
      s,
      l
    ), s = T, T = null, t = s !== null)), t) : e & Node.DOCUMENT_POSITION_FOLLOWING ? ((t = !!s) && !(t = s === o) && (t = $(
      o,
      s,
      M
    ), t === null ? t = !1 : (v(
      t,
      !0,
      z,
      s,
      o
    ), s = T, B = T = null, t = s !== null)), t) : !1;
  }
  function my(e, t) {
    var l = e.ownerDocument.createRange();
    l.selectNodeContents(e), e = l.getBoundingClientRect(), window.scrollTo(
      window.scrollX + e.left,
      t ? window.scrollY + e.top : window.scrollY + e.bottom - window.innerHeight
    );
  }
  Jt.prototype.scrollIntoView = function(e) {
    if (typeof e == "object") throw Error(r(566));
    var t = [];
    v(
      this._fragmentFiber.child,
      !1,
      id,
      t,
      void 0,
      void 0
    );
    var l = e !== !1;
    if (t.length === 0) {
      var o = _(
        this._fragmentFiber
      );
      if (o = l ? o[1] || o[0] || S(this._fragmentFiber) : o[0] || o[1], o === null) return;
      if (o.tag === 6) {
        e = R(o), my(e, l);
        return;
      }
      if (o = R(o), o.nodeType !== 9) {
        if (o.nodeType === 11) {
          l = "host" in o ? o.host : null, l !== null && l.scrollIntoView(e);
          return;
        }
        o.scrollIntoView(e);
      }
    }
    for (o = l ? t.length - 1 : 0; o !== (l ? -1 : t.length); ) {
      var u = t[o];
      u.tag === 6 ? (u = R(u), my(u, l)) : R(u).scrollIntoView(e), o += l ? -1 : 1;
    }
  };
  function oE(e, t) {
    return e = R(e), vy(e, t), !1;
  }
  function vy(e, t) {
    e.reactFragments == null && (e.reactFragments = /* @__PURE__ */ new Set()), e.reactFragments.add(t);
  }
  function hy(e, t) {
    var l = t._eventListeners;
    if (l !== null)
      for (var o = 0; o < l.length; o++) {
        var u = l[o];
        e.addEventListener(
          u.type,
          u.attachedListener,
          Po(u.optionsOrUseCapture)
        );
      }
    e.nodeType !== 3 && (l = t._observers, l !== null && l.forEach(function(s) {
      for (var m = 0, C = 0; C < En.length; C++) {
        var O = En[C];
        (O.fragmentInstance !== t || O.observer !== s || O.instance !== e) && (En[m++] = O);
      }
      En.length = m, s.observe(e);
    }), vy(e, t));
  }
  function aE(e, t) {
    var l = t._eventListeners;
    if (l !== null)
      for (var o = 0; o < l.length; o++) {
        var u = l[o];
        e.removeEventListener(
          u.type,
          u.attachedListener,
          Po(u.optionsOrUseCapture)
        );
      }
    e.nodeType !== 3 && (l = t._observers, l !== null && l.forEach(function(s) {
      typeof s.rootMargin == "string" ? nE(
        t,
        s,
        e
      ) : s.unobserve(e);
    }), e.reactFragments != null && e.reactFragments.delete(t));
  }
  function ad(e) {
    var t = e.firstChild;
    for (t && t.nodeType === 10 && (t = t.nextSibling); t; ) {
      var l = t;
      switch (t = t.nextSibling, l.nodeName) {
        case "HTML":
        case "HEAD":
        case "BODY":
          ad(l), xr(l);
          continue;
        case "SCRIPT":
        case "STYLE":
          continue;
        case "LINK":
          if (l.rel.toLowerCase() === "stylesheet") continue;
      }
      e.removeChild(l);
    }
  }
  function rE(e, t, l, o) {
    for (; e.nodeType === 1; ) {
      var u = l;
      if (e.nodeName.toLowerCase() !== t.toLowerCase()) {
        if (!o && (e.nodeName !== "INPUT" || e.type !== "hidden"))
          break;
      } else if (o) {
        if (!e[ca])
          switch (t) {
            case "meta":
              if (!e.hasAttribute("itemprop")) break;
              return e;
            case "link":
              if (s = e.getAttribute("rel"), s === "stylesheet" && e.hasAttribute("data-precedence"))
                break;
              if (s !== u.rel || e.getAttribute("href") !== (u.href == null || u.href === "" ? null : u.href) || e.getAttribute("crossorigin") !== (u.crossOrigin == null ? null : u.crossOrigin) || e.getAttribute("title") !== (u.title == null ? null : u.title))
                break;
              return e;
            case "style":
              if (e.hasAttribute("data-precedence")) break;
              return e;
            case "script":
              if (s = e.getAttribute("src"), (s !== (u.src == null ? null : u.src) || e.getAttribute("type") !== (u.type == null ? null : u.type) || e.getAttribute("crossorigin") !== (u.crossOrigin == null ? null : u.crossOrigin)) && s && e.hasAttribute("async") && !e.hasAttribute("itemprop"))
                break;
              return e;
            default:
              return e;
          }
      } else if (t === "input" && e.type === "hidden") {
        var s = u.name == null ? null : "" + u.name;
        if (u.type === "hidden" && e.getAttribute("name") === s)
          return e;
      } else return e;
      if (e = sn(e.nextSibling), e === null) break;
    }
    return null;
  }
  function uE(e, t, l) {
    if (t === "") return null;
    for (; e.nodeType !== 3; )
      if ((e.nodeType !== 1 || e.nodeName !== "INPUT" || e.type !== "hidden") && !l || (e = sn(e.nextSibling), e === null)) return null;
    return e;
  }
  function yy(e, t) {
    for (; e.nodeType !== 8; )
      if ((e.nodeType !== 1 || e.nodeName !== "INPUT" || e.type !== "hidden") && !t || (e = sn(e.nextSibling), e === null)) return null;
    return e;
  }
  function rd(e) {
    return e.data === "$?" || e.data === "$~";
  }
  function ud(e) {
    return e.data === "$!" || e.data === "$?" && e.ownerDocument.readyState !== "loading";
  }
  function cE(e, t) {
    var l = e.ownerDocument;
    if (e.data === "$~") e._reactRetry = t;
    else if (e.data !== "$?" || l.readyState !== "loading")
      t();
    else {
      var o = function() {
        t(), l.removeEventListener("DOMContentLoaded", o);
      };
      l.addEventListener("DOMContentLoaded", o), e._reactRetry = o;
    }
  }
  function sn(e) {
    for (; e != null; e = e.nextSibling) {
      var t = e.nodeType;
      if (t === 1 || t === 3) break;
      if (t === 8) {
        if (t = e.data, t === "$" || t === "$!" || t === "$?" || t === "$~" || t === "&" || t === "F!" || t === "F")
          break;
        if (t === "/$" || t === "/&") return null;
      }
    }
    return e;
  }
  var cd = null;
  function Sy(e) {
    e = e.nextSibling;
    for (var t = 0; e; ) {
      if (e.nodeType === 8) {
        var l = e.data;
        if (l === "/$" || l === "/&") {
          if (t === 0)
            return sn(e.nextSibling);
          t--;
        } else
          l !== "$" && l !== "$!" && l !== "$?" && l !== "$~" && l !== "&" || t++;
      }
      e = e.nextSibling;
    }
    return null;
  }
  function xy(e) {
    e = e.previousSibling;
    for (var t = 0; e; ) {
      if (e.nodeType === 8) {
        var l = e.data;
        if (l === "$" || l === "$!" || l === "$?" || l === "$~" || l === "&") {
          if (t === 0) return e;
          t--;
        } else l !== "/$" && l !== "/&" || t++;
      }
      e = e.previousSibling;
    }
    return null;
  }
  function sE(e, t) {
    function l() {
      o = !0;
    }
    if (e.ownerDocument.activeElement === e) return !0;
    var o = !1;
    try {
      e.ownerDocument.addEventListener("focus", l, !0), (e.focus || HTMLElement.prototype.focus).call(e, t);
    } finally {
      e.ownerDocument.removeEventListener("focus", l, !0);
    }
    return o;
  }
  function fE(e) {
    ay(function() {
      ay(function(t) {
        return e(t);
      });
    });
  }
  function by(e, t, l) {
    switch (t = Fa(l), e) {
      case "html":
        if (e = t.documentElement, !e) throw Error(r(452));
        return e;
      case "head":
        if (e = t.head, !e) throw Error(r(453));
        return e;
      case "body":
        if (e = t.body, !e) throw Error(r(454));
        return e;
      default:
        throw Error(r(451));
    }
  }
  function Cy(e, t, l) {
    for (var o in l) {
      var u = l[o];
      l.hasOwnProperty(o) && u != null && Pe(e, t, o, null, Pw, u);
    }
    l.dangerouslySetInnerHTML != null && (e.textContent = ""), e.onclick === Dn && (e.onclick = null), xr(e);
  }
  function sd(e) {
    for (var t = e.attributes; t.length; )
      e.removeAttributeNode(t[0]);
    xr(e);
  }
  var fn = /* @__PURE__ */ new Map(), wy = /* @__PURE__ */ new Set();
  function Ya(e) {
    if (typeof e.getRootNode == "function") {
      var t = e.getRootNode();
      if (t.nodeType === 9 || t.nodeType === 11) return t;
    }
    return e.nodeType === 9 ? e : e.ownerDocument;
  }
  var yl = ae.d;
  ae.d = {
    f: dE,
    r: gE,
    D: pE,
    C: mE,
    L: vE,
    m: hE,
    X: SE,
    S: yE,
    M: xE
  };
  function dE() {
    var e = yl.f(), t = wu();
    return e || t;
  }
  function gE(e) {
    var t = io(e);
    t !== null && t.tag === 5 && t.type === "form" ? _v(t) : yl.r(e);
  }
  var Bo = typeof document > "u" ? null : document;
  function Ey(e, t, l) {
    var o = Bo;
    if (o && typeof t == "string" && t) {
      var u = nn(t);
      u = 'link[rel="' + e + '"][href="' + u + '"]', typeof l == "string" && (u += '[crossorigin="' + l + '"]'), wy.has(u) || (wy.add(u), e = { rel: e, crossOrigin: l, href: t }, o.querySelector(u) === null && (t = o.createElement("link"), Ct(t, "link", e), gt(t), o.head.appendChild(t)));
    }
  }
  function pE(e) {
    yl.D(e), Ey("dns-prefetch", e, null);
  }
  function mE(e, t) {
    yl.C(e, t), Ey("preconnect", e, t);
  }
  function vE(e, t, l) {
    yl.L(e, t, l);
    var o = Bo;
    if (o && e && t) {
      var u = 'link[rel="preload"][as="' + nn(t) + '"]';
      t === "image" && l && l.imageSrcSet ? (u += '[imagesrcset="' + nn(
        l.imageSrcSet
      ) + '"]', typeof l.imageSizes == "string" && (u += '[imagesizes="' + nn(
        l.imageSizes
      ) + '"]')) : u += '[href="' + nn(e) + '"]';
      var s = u;
      switch (t) {
        case "style":
          s = Io(e);
          break;
        case "script":
          s = Go(e);
      }
      if (!(fn.has(s) || (e = H(
        {
          rel: "preload",
          href: t === "image" && l && l.imageSrcSet ? void 0 : e,
          as: t
        },
        l
      ), fn.set(s, e), o.querySelector(u) !== null || t === "style" && o.querySelector(Xa(s)) || t === "script" && o.querySelector(Ka(s))))) {
        var m = o.createElement("link");
        Ct(m, "link", e), t === "style" && (m[Sr] = !0, m.onload = m.onerror = function() {
          Up(m);
        }), gt(m), o.head.appendChild(m);
      }
    }
  }
  function hE(e, t) {
    yl.m(e, t);
    var l = Bo;
    if (l && e) {
      var o = t && typeof t.as == "string" ? t.as : "script", u = 'link[rel="modulepreload"][as="' + nn(o) + '"][href="' + nn(e) + '"]', s = u;
      switch (o) {
        case "audioworklet":
        case "paintworklet":
        case "serviceworker":
        case "sharedworker":
        case "worker":
        case "script":
          s = Go(e);
      }
      if (!fn.has(s) && (e = H({ rel: "modulepreload", href: e }, t), fn.set(s, e), l.querySelector(u) === null)) {
        switch (o) {
          case "audioworklet":
          case "paintworklet":
          case "serviceworker":
          case "sharedworker":
          case "worker":
          case "script":
            if (l.querySelector(Ka(s)))
              return;
        }
        o = l.createElement("link"), Ct(o, "link", e), gt(o), l.head.appendChild(o);
      }
    }
  }
  function yE(e, t, l) {
    yl.S(e, t, l);
    var o = Bo;
    if (o && e) {
      var u = oo(o).hoistableStyles, s = Io(e);
      t = t || "default";
      var m = u.get(s);
      if (!m) {
        var C = { loading: 0, preload: null };
        if (m = o.querySelector(
          Xa(s)
        ))
          C.loading = 5;
        else {
          e = H(
            { rel: "stylesheet", href: e, "data-precedence": t },
            l
          ), (l = fn.get(s)) && fd(e, l);
          var O = m = o.createElement("link");
          gt(O), Ct(O, "link", e), O._p = new Promise(function(L, I) {
            O.onload = L, O.onerror = I;
          }), O.addEventListener("load", function() {
            C.loading |= 1;
          }), O.addEventListener("error", function() {
            C.loading |= 2;
          }), C.loading |= 4, Du(m, t, o);
        }
        m = {
          type: "stylesheet",
          instance: m,
          count: 1,
          state: C
        }, u.set(s, m);
      }
    }
  }
  function SE(e, t) {
    yl.X(e, t);
    var l = Bo;
    if (l && e) {
      var o = oo(l).hoistableScripts, u = Go(e), s = o.get(u);
      s || (s = l.querySelector(Ka(u)), s || (e = H({ src: e, async: !0 }, t), (t = fn.get(u)) && dd(e, t), s = l.createElement("script"), gt(s), Ct(s, "link", e), l.head.appendChild(s)), s = {
        type: "script",
        instance: s,
        count: 1,
        state: null
      }, o.set(u, s));
    }
  }
  function xE(e, t) {
    yl.M(e, t);
    var l = Bo;
    if (l && e) {
      var o = oo(l).hoistableScripts, u = Go(e), s = o.get(u);
      s || (s = l.querySelector(Ka(u)), s || (e = H({ src: e, async: !0, type: "module" }, t), (t = fn.get(u)) && dd(e, t), s = l.createElement("script"), gt(s), Ct(s, "link", e), l.head.appendChild(s)), s = {
        type: "script",
        instance: s,
        count: 1,
        state: null
      }, o.set(u, s));
    }
  }
  function _y(e, t, l, o) {
    var u = (u = An.current) ? Ya(u) : null;
    if (!u) throw Error(r(446));
    switch (e) {
      case "meta":
      case "title":
        return null;
      case "style":
        return typeof l.precedence == "string" && typeof l.href == "string" ? (l = Io(l.href), t = oo(
          u
        ).hoistableStyles, o = t.get(l), o || (o = {
          type: "style",
          instance: null,
          count: 0,
          state: null
        }, t.set(l, o)), o) : { type: "void", instance: null, count: 0, state: null };
      case "link":
        if (l.rel === "stylesheet" && typeof l.href == "string" && typeof l.precedence == "string") {
          e = Io(l.href);
          var s = oo(
            u
          ).hoistableStyles, m = s.get(e);
          if (m || (u = u.ownerDocument || u, m = {
            type: "stylesheet",
            instance: null,
            count: 0,
            state: { loading: 0, preload: null }
          }, s.set(e, m), (s = u.querySelector(
            Xa(e)
          )) ? s._p || (m.instance = s, m.state.loading = 5) : (s = fn.get(e), s || (s = {
            rel: "preload",
            as: "style",
            href: l.href,
            crossOrigin: l.crossOrigin,
            integrity: l.integrity,
            media: l.media,
            hrefLang: l.hrefLang,
            referrerPolicy: l.referrerPolicy
          }, fn.set(e, s)), bE(
            u,
            e,
            s,
            m.state
          ))), t && o === null)
            throw Error(r(528, ""));
          return m;
        }
        if (t && o !== null)
          throw Error(r(529, ""));
        return null;
      case "script":
        return t = l.async, l = l.src, typeof l == "string" && t && typeof t != "function" && typeof t != "symbol" ? (l = Go(l), t = oo(
          u
        ).hoistableScripts, o = t.get(l), o || (o = {
          type: "script",
          instance: null,
          count: 0,
          state: null
        }, t.set(l, o)), o) : { type: "void", instance: null, count: 0, state: null };
      default:
        throw Error(r(444, e));
    }
  }
  function Io(e) {
    return 'href="' + nn(e) + '"';
  }
  function Xa(e) {
    return 'link[rel="stylesheet"][' + e + "]";
  }
  function Ry(e) {
    return H({}, e, {
      "data-precedence": e.precedence,
      precedence: null
    });
  }
  function bE(e, t, l, o) {
    if (t = e.querySelector(
      'link[rel="preload"][as="style"][' + t + "]"
    )) {
      if (t[Sr] !== !0) {
        o.loading = 1;
        return;
      }
    } else
      t = e.createElement("link"), t[Sr] = !0, t.onload = t.onerror = Up.bind(null, t), Ct(t, "link", l), gt(t), e.head.appendChild(t);
    o.preload = t, t.addEventListener("load", function() {
      return o.loading |= 1;
    }), t.addEventListener("error", function() {
      return o.loading |= 2;
    });
  }
  function Go(e) {
    return '[src="' + nn(e) + '"]';
  }
  function Ka(e) {
    return "script[async]" + e;
  }
  function Ty(e, t, l) {
    if (t.count++, t.instance === null)
      switch (t.type) {
        case "style":
          var o = e.querySelector(
            'style[data-href~="' + nn(l.href) + '"]'
          );
          if (o)
            return t.instance = o, gt(o), o;
          var u = H({}, l, {
            "data-href": l.href,
            "data-precedence": l.precedence,
            href: null,
            precedence: null
          });
          return o = (e.ownerDocument || e).createElement(
            "style"
          ), gt(o), Ct(o, "style", u), Du(o, l.precedence, e), t.instance = o;
        case "stylesheet":
          u = Io(l.href);
          var s = e.querySelector(
            Xa(u)
          );
          if (s)
            return t.state.loading |= 4, t.instance = s, gt(s), s;
          o = Ry(l), (u = fn.get(u)) && fd(o, u), s = (e.ownerDocument || e).createElement("link"), gt(s);
          var m = s;
          return m._p = new Promise(function(C, O) {
            m.onload = C, m.onerror = O;
          }), Ct(s, "link", o), t.state.loading |= 4, Du(s, l.precedence, e), t.instance = s;
        case "script":
          return s = Go(l.src), (u = e.querySelector(
            Ka(s)
          )) ? (t.instance = u, gt(u), u) : (o = l, (u = fn.get(s)) && (o = H({}, l), dd(o, u)), e = e.ownerDocument || e, u = e.createElement("script"), gt(u), Ct(u, "link", o), e.head.appendChild(u), t.instance = u);
        case "void":
          return null;
        default:
          throw Error(r(443, t.type));
      }
    else
      t.type === "stylesheet" && (t.state.loading & 4) === 0 && (o = t.instance, t.state.loading |= 4, Du(o, l.precedence, e));
    return t.instance;
  }
  function Du(e, t, l) {
    for (var o = l.querySelectorAll(
      'link[rel="stylesheet"][data-precedence],style[data-precedence]'
    ), u = o.length ? o[o.length - 1] : null, s = u, m = 0; m < o.length; m++) {
      var C = o[m];
      if (C.dataset.precedence === t) s = C;
      else if (s !== u) break;
    }
    s ? s.parentNode.insertBefore(e, s.nextSibling) : (t = l.nodeType === 9 ? l.head : l, t.insertBefore(e, t.firstChild));
  }
  function fd(e, t) {
    e.crossOrigin == null && (e.crossOrigin = t.crossOrigin), e.referrerPolicy == null && (e.referrerPolicy = t.referrerPolicy), e.title == null && (e.title = t.title);
  }
  function dd(e, t) {
    e.crossOrigin == null && (e.crossOrigin = t.crossOrigin), e.referrerPolicy == null && (e.referrerPolicy = t.referrerPolicy), e.integrity == null && (e.integrity = t.integrity);
  }
  var Nu = null;
  function Oy(e, t, l) {
    if (Nu === null) {
      var o = /* @__PURE__ */ new Map(), u = Nu = /* @__PURE__ */ new Map();
      u.set(l, o);
    } else
      u = Nu, o = u.get(l), o || (o = /* @__PURE__ */ new Map(), u.set(l, o));
    if (o.has(e)) return o;
    for (o.set(e, null), l = l.getElementsByTagName(e), u = 0; u < l.length; u++) {
      var s = l[u];
      if (!(s[ca] || s[ht] || e === "link" && s.getAttribute("rel") === "stylesheet") && s.namespaceURI !== "http://www.w3.org/2000/svg") {
        var m = s.getAttribute(t) || "";
        m = e + m;
        var C = o.get(m);
        C ? C.push(s) : o.set(m, [s]);
      }
    }
    return o;
  }
  function gd(e, t, l) {
    e = e.ownerDocument || e, e.head.insertBefore(
      l,
      t === "title" ? e.querySelector("head > title") : null
    );
  }
  function CE(e, t, l) {
    if (l === 1 || t.itemProp != null) return !1;
    switch (e) {
      case "meta":
      case "title":
        return !0;
      case "style":
        if (typeof t.precedence != "string" || typeof t.href != "string" || t.href === "")
          break;
        return !0;
      case "link":
        if (typeof t.rel != "string" || typeof t.href != "string" || t.href === "" || t.onLoad || t.onError)
          break;
        switch (t.rel) {
          case "stylesheet":
            return e = t.disabled, typeof t.precedence == "string" && e == null;
          default:
            return !0;
        }
      case "script":
        if (t.async && typeof t.async != "function" && typeof t.async != "symbol" && !t.onLoad && !t.onError && t.src && typeof t.src == "string")
          return !0;
    }
    return !1;
  }
  function Ay(e, t) {
    return e === "img" && t.src != null && t.src !== "" && t.onLoad == null && t.loading !== "lazy";
  }
  function Dy(e) {
    return !(e.type === "stylesheet" && (e.state.loading & 3) === 0);
  }
  function Ny(e) {
    return (e.width || 100) * (e.height || 100) * (typeof devicePixelRatio == "number" ? devicePixelRatio : 1) * 0.25;
  }
  function My(e, t) {
    typeof t.decode == "function" && (e.imgCount++, t.complete || (e.imgBytes += Ny(t), e.suspenseyImages.push(t)), e = _E.bind(e), t.decode().then(e, e));
  }
  function wE(e, t, l, o) {
    if (l.type === "stylesheet" && (typeof o.media != "string" || matchMedia(o.media).matches !== !1) && (l.state.loading & 4) === 0) {
      if (l.instance === null) {
        var u = Io(o.href), s = t.querySelector(
          Xa(u)
        );
        if (s) {
          t = s._p, t !== null && typeof t == "object" && typeof t.then == "function" && (e.count++, e = Qa.bind(e), t.then(e, e)), l.state.loading |= 4, l.instance = s, gt(s);
          return;
        }
        s = t.ownerDocument || t, o = Ry(o), (u = fn.get(u)) && fd(o, u), s = s.createElement("link"), gt(s);
        var m = s;
        m._p = new Promise(function(C, O) {
          m.onload = C, m.onerror = O;
        }), Ct(s, "link", o), l.instance = s;
      }
      e.stylesheets === null && (e.stylesheets = /* @__PURE__ */ new Map()), e.stylesheets.set(l, t), (t = l.state.preload) && (l.state.loading & 3) === 0 && (e.count++, l = Qa.bind(e), t.addEventListener("load", l), t.addEventListener("error", l));
    }
  }
  var Mu = 0;
  function EE(e, t) {
    return e.stylesheets && e.count === 0 && ju(e, e.stylesheets), 0 < e.count || 0 < e.imgCount ? function(l) {
      var o = setTimeout(function() {
        if (e.stylesheets && ju(e, e.stylesheets), e.unsuspend) {
          var s = e.unsuspend;
          e.unsuspend = null, s();
        }
      }, 6e4 + t);
      0 < e.imgBytes && Mu === 0 && (Mu = 62500 * Iw());
      var u = setTimeout(
        function() {
          if (e.waitingForImages = !1, e.count === 0 && (e.stylesheets && ju(e, e.stylesheets), e.unsuspend)) {
            var s = e.unsuspend;
            e.unsuspend = null, s();
          }
        },
        (e.imgBytes > Mu ? 50 : 800) + t
      );
      return e.unsuspend = l, function() {
        e.unsuspend = null, clearTimeout(o), clearTimeout(u);
      };
    } : null;
  }
  function zy(e) {
    if (e.count === 0 && (e.imgCount === 0 || !e.waitingForImages)) {
      if (e.stylesheets) ju(e, e.stylesheets);
      else if (e.unsuspend) {
        var t = e.unsuspend;
        e.unsuspend = null, t();
      }
    }
  }
  function Qa() {
    this.count--, zy(this);
  }
  function _E() {
    this.imgCount--, zy(this);
  }
  var zu = null;
  function ju(e, t) {
    e.stylesheets = null, e.unsuspend !== null && (e.count++, zu = /* @__PURE__ */ new Map(), t.forEach(RE, e), zu = null, Qa.call(e));
  }
  function RE(e, t) {
    if (!(t.state.loading & 4)) {
      var l = zu.get(e);
      if (l) var o = l.get(null);
      else {
        l = /* @__PURE__ */ new Map(), zu.set(e, l);
        for (var u = e.querySelectorAll(
          "link[data-precedence],style[data-precedence]"
        ), s = 0; s < u.length; s++) {
          var m = u[s];
          (m.nodeName === "LINK" || m.getAttribute("media") !== "not all") && (l.set(m.dataset.precedence, m), o = m);
        }
        o && l.set(null, o);
      }
      u = t.instance, m = u.getAttribute("data-precedence"), s = l.get(m) || o, s === o && l.set(null, u), l.set(m, u), this.count++, o = Qa.bind(this), u.addEventListener("load", o), u.addEventListener("error", o), s ? s.parentNode.insertBefore(u, s.nextSibling) : (e = e.nodeType === 9 ? e.head : e, e.insertBefore(u, e.firstChild)), t.state.loading |= 4;
    }
  }
  var qo = {
    $$typeof: de,
    Provider: null,
    Consumer: null,
    _currentValue: ye,
    _currentValue2: ye,
    _threadCount: 0
  };
  function TE(e, t, l, o, u, s, m, C, O) {
    this.tag = 1, this.containerInfo = e, this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.next = this.pendingContext = this.context = this.cancelPendingCommit = null, this.callbackPriority = 0, this.expirationTimes = Yc(-1), this.entangledLanes = this.shellSuspendCounter = this.errorRecoveryDisabledLanes = this.expiredLanes = this.warmLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = Yc(0), this.hiddenUpdates = Yc(null), this.identifierPrefix = o, this.onUncaughtError = u, this.onCaughtError = s, this.onRecoverableError = m, this.pooledCache = null, this.pooledCacheLanes = 0, this.formState = O, this.transitionTypes = null, this.incompleteTransitions = /* @__PURE__ */ new Map();
  }
  function jy(e, t, l, o, u, s, m, C, O, L, I, F) {
    return e = new TE(
      e,
      t,
      l,
      m,
      O,
      L,
      I,
      F,
      C
    ), t = 1, s === !0 && (t |= 24), s = zt(3, null, null, t), e.current = s, s.stateNode = e, t = Ts(), t.refCount++, e.pooledCache = t, t.refCount++, s.memoizedState = {
      element: o,
      isDehydrated: l,
      cache: t
    }, Ns(s), e;
  }
  function Ly(e) {
    return e ? (e = vo, e) : vo;
  }
  function Hy(e, t, l, o, u, s) {
    u = Ly(u), o.context === null ? o.context = u : o.pendingContext = u, o = Yl(t), o.payload = { element: l }, s = s === void 0 ? null : s, s !== null && (o.callback = s), l = Xl(e, o, t), l !== null && (Ut(l, e, t), Ra(l, e, t));
  }
  function Uy(e, t) {
    if (e = e.memoizedState, e !== null && e.dehydrated !== null) {
      var l = e.retryLane;
      e.retryLane = l !== 0 && l < t ? l : t;
    }
  }
  function pd(e, t) {
    Uy(e, t), (e = e.alternate) && Uy(e, t);
  }
  function $y(e) {
    if (e.tag === 13 || e.tag === 31) {
      var t = Ri(e, 67108864);
      t !== null && Ut(t, e, 67108864), pd(e, 67108864);
    }
  }
  function Vy(e) {
    if (e.tag === 13 || e.tag === 31) {
      var t = kt();
      t = Xc(t);
      var l = Ri(e, t);
      l !== null && Ut(l, e, t), pd(e, t);
    }
  }
  var Fo = !0;
  function OE(e, t, l, o) {
    var u = W.T;
    W.T = null;
    var s = ae.p;
    try {
      ae.p = 2, md(e, t, l, o);
    } finally {
      ae.p = s, W.T = u;
    }
  }
  function AE(e, t, l, o) {
    var u = W.T;
    W.T = null;
    var s = ae.p;
    try {
      ae.p = 8, md(e, t, l, o);
    } finally {
      ae.p = s, W.T = u;
    }
  }
  function md(e, t, l, o) {
    if (Fo) {
      var u = vd(o);
      if (u === null)
        Zf(
          e,
          t,
          o,
          Lu,
          l
        ), By(e, o);
      else if (NE(
        u,
        e,
        t,
        l,
        o
      ))
        o.stopPropagation();
      else if (By(e, o), t & 4 && -1 < DE.indexOf(e)) {
        for (; u !== null; ) {
          var s = io(u);
          if (s !== null)
            switch (s.tag) {
              case 3:
                if (s = s.stateNode, s.current.memoizedState.isDehydrated) {
                  var m = bi(s.pendingLanes);
                  if (m !== 0) {
                    var C = s;
                    for (C.pendingLanes |= 2, C.entangledLanes |= 2; m; ) {
                      var O = 1 << 31 - qt(m);
                      C.entanglements[1] |= O, m &= ~O;
                    }
                    Pn(s), (je & 6) === 0 && (xu = It() + 500, Ia(0));
                  }
                }
                break;
              case 31:
              case 13:
                C = Ri(s, 2), C !== null && Ut(C, s, 2), wu(), pd(s, 2);
            }
          if (s = vd(o), s === null && Zf(
            e,
            t,
            o,
            Lu,
            l
          ), s === u) break;
          u = s;
        }
        u !== null && o.stopPropagation();
      } else
        Zf(
          e,
          t,
          o,
          null,
          l
        );
    }
  }
  function vd(e) {
    return e = es(e), hd(e);
  }
  var Lu = null;
  function hd(e) {
    if (Lu = null, e = Ci(e), e !== null) {
      var t = f(e);
      if (t === null) e = null;
      else {
        var l = t.tag;
        if (l === 13) {
          if (e = d(t), e !== null) return e;
          e = null;
        } else if (l === 31) {
          if (e = g(t), e !== null) return e;
          e = null;
        } else if (l === 3) {
          if (t.stateNode.current.memoizedState.isDehydrated)
            return t.tag === 3 ? t.stateNode.containerInfo : null;
          e = null;
        } else t !== e && (e = null);
      }
    }
    return Lu = e, null;
  }
  function Py(e) {
    switch (e) {
      case "beforetoggle":
      case "cancel":
      case "click":
      case "close":
      case "contextmenu":
      case "copy":
      case "cut":
      case "auxclick":
      case "dblclick":
      case "dragend":
      case "dragstart":
      case "drop":
      case "focusin":
      case "focusout":
      case "input":
      case "invalid":
      case "keydown":
      case "keypress":
      case "keyup":
      case "mousedown":
      case "mouseup":
      case "paste":
      case "pause":
      case "play":
      case "pointercancel":
      case "pointerdown":
      case "pointerup":
      case "ratechange":
      case "reset":
      case "seeked":
      case "submit":
      case "toggle":
      case "touchcancel":
      case "touchend":
      case "touchstart":
      case "volumechange":
      case "change":
      case "selectionchange":
      case "textInput":
      case "compositionstart":
      case "compositionend":
      case "compositionupdate":
      case "beforeblur":
      case "afterblur":
      case "beforeinput":
      case "blur":
      case "fullscreenchange":
      case "fullscreenerror":
      case "focus":
      case "hashchange":
      case "popstate":
      case "select":
      case "selectstart":
        return 2;
      case "drag":
      case "dragenter":
      case "dragexit":
      case "dragleave":
      case "dragover":
      case "mousemove":
      case "mouseout":
      case "mouseover":
      case "pointermove":
      case "pointerout":
      case "pointerover":
      case "resize":
      case "scroll":
      case "touchmove":
      case "wheel":
      case "mouseenter":
      case "mouseleave":
      case "pointerenter":
      case "pointerleave":
        return 8;
      case "message":
        switch (IC()) {
          case _p:
            return 2;
          case Rp:
            return 8;
          case pr:
          case GC:
            return 32;
          case Tp:
            return 268435456;
          default:
            return 32;
        }
      default:
        return 32;
    }
  }
  var yd = !1, oi = null, ai = null, ri = null, Za = /* @__PURE__ */ new Map(), ka = /* @__PURE__ */ new Map(), ui = [], DE = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(
    " "
  );
  function By(e, t) {
    switch (e) {
      case "focusin":
      case "focusout":
        oi = null;
        break;
      case "dragenter":
      case "dragleave":
        ai = null;
        break;
      case "mouseover":
      case "mouseout":
        ri = null;
        break;
      case "pointerover":
      case "pointerout":
        Za.delete(t.pointerId);
        break;
      case "gotpointercapture":
      case "lostpointercapture":
        ka.delete(t.pointerId);
    }
  }
  function Ja(e, t, l, o, u, s) {
    return e === null || e.nativeEvent !== s ? (e = {
      blockedOn: t,
      domEventName: l,
      eventSystemFlags: o,
      nativeEvent: s,
      targetContainers: [u]
    }, t !== null && (t = io(t), t !== null && $y(t)), e) : (e.eventSystemFlags |= o, t = e.targetContainers, u !== null && t.indexOf(u) === -1 && t.push(u), e);
  }
  function NE(e, t, l, o, u) {
    switch (t) {
      case "focusin":
        return oi = Ja(
          oi,
          e,
          t,
          l,
          o,
          u
        ), !0;
      case "dragenter":
        return ai = Ja(
          ai,
          e,
          t,
          l,
          o,
          u
        ), !0;
      case "mouseover":
        return ri = Ja(
          ri,
          e,
          t,
          l,
          o,
          u
        ), !0;
      case "pointerover":
        var s = u.pointerId;
        return Za.set(
          s,
          Ja(
            Za.get(s) || null,
            e,
            t,
            l,
            o,
            u
          )
        ), !0;
      case "gotpointercapture":
        return s = u.pointerId, ka.set(
          s,
          Ja(
            ka.get(s) || null,
            e,
            t,
            l,
            o,
            u
          )
        ), !0;
    }
    return !1;
  }
  function Iy(e) {
    var t = Ci(e.target);
    if (t !== null) {
      var l = f(t);
      if (l !== null) {
        if (t = l.tag, t === 13) {
          if (t = d(l), t !== null) {
            e.blockedOn = t, jp(e.priority, function() {
              Vy(l);
            });
            return;
          }
        } else if (t === 31) {
          if (t = g(l), t !== null) {
            e.blockedOn = t, jp(e.priority, function() {
              Vy(l);
            });
            return;
          }
        } else if (t === 3 && l.stateNode.current.memoizedState.isDehydrated) {
          e.blockedOn = l.tag === 3 ? l.stateNode.containerInfo : null;
          return;
        }
      }
    }
    e.blockedOn = null;
  }
  function Hu(e) {
    if (e.blockedOn !== null) return !1;
    for (var t = e.targetContainers; 0 < t.length; ) {
      var l = vd(e.nativeEvent);
      if (l === null) {
        l = e.nativeEvent;
        var o = new l.constructor(
          l.type,
          l
        );
        Wc = o, l.target.dispatchEvent(o), Wc = null;
      } else
        return t = io(l), t !== null && $y(t), e.blockedOn = l, !1;
      t.shift();
    }
    return !0;
  }
  function Gy(e, t, l) {
    Hu(e) && l.delete(t);
  }
  function ME() {
    yd = !1, oi !== null && Hu(oi) && (oi = null), ai !== null && Hu(ai) && (ai = null), ri !== null && Hu(ri) && (ri = null), Za.forEach(Gy), ka.forEach(Gy);
  }
  function Uu(e, t) {
    e.blockedOn === t && (e.blockedOn = null, yd || (yd = !0, n.unstable_scheduleCallback(
      n.unstable_NormalPriority,
      ME
    )));
  }
  var $u = null;
  function qy(e) {
    $u !== e && ($u = e, n.unstable_scheduleCallback(
      n.unstable_NormalPriority,
      function() {
        $u === e && ($u = null);
        for (var t = 0; t < e.length; t += 3) {
          var l = e[t], o = e[t + 1], u = e[t + 2];
          if (typeof o != "function") {
            if (hd(o || l) === null)
              continue;
            break;
          }
          var s = io(l);
          s !== null && (e.splice(t, 3), t -= 3, Js(
            s,
            {
              pending: !0,
              data: u,
              method: l.method,
              action: o
            },
            o,
            u
          ));
        }
      }
    ));
  }
  function Yo(e) {
    function t(O) {
      return Uu(O, e);
    }
    oi !== null && Uu(oi, e), ai !== null && Uu(ai, e), ri !== null && Uu(ri, e), Za.forEach(t), ka.forEach(t);
    for (var l = 0; l < ui.length; l++) {
      var o = ui[l];
      o.blockedOn === e && (o.blockedOn = null);
    }
    for (; 0 < ui.length && (l = ui[0], l.blockedOn === null); )
      Iy(l), l.blockedOn === null && ui.shift();
    if (l = (e.ownerDocument || e).$$reactFormReplay, l != null)
      for (o = 0; o < l.length; o += 3) {
        var u = l[o], s = l[o + 1], m = u[Mt] || null;
        if (typeof s == "function")
          m || qy(l);
        else if (m) {
          var C = null;
          if (s && s.hasAttribute("formAction")) {
            if (u = s, m = s[Mt] || null)
              C = m.formAction;
            else if (hd(u) !== null) continue;
          } else C = m.action;
          typeof C == "function" ? l[o + 1] = C : (l.splice(o, 3), o -= 3), qy(l);
        }
      }
  }
  function Fy() {
    function e(s) {
      s.canIntercept && s.info === "react-transition" && s.intercept({
        handler: function() {
          return new Promise(function(m) {
            return u = m;
          });
        },
        focusReset: "manual",
        scroll: "manual"
      });
    }
    function t() {
      u !== null && (u(), u = null), o || setTimeout(l, 20);
    }
    function l() {
      if (!o && !navigation.transition) {
        var s = navigation.currentEntry;
        s && s.url != null && navigation.navigate(s.url, {
          state: s.getState(),
          info: "react-transition",
          history: "replace"
        });
      }
    }
    if (typeof navigation == "object") {
      var o = !1, u = null;
      return navigation.addEventListener("navigate", e), navigation.addEventListener("navigatesuccess", t), navigation.addEventListener("navigateerror", t), setTimeout(l, 100), function() {
        o = !0, navigation.removeEventListener("navigate", e), navigation.removeEventListener("navigatesuccess", t), navigation.removeEventListener("navigateerror", t), u !== null && (u(), u = null);
      };
    }
  }
  function Sd(e) {
    this._internalRoot = e;
  }
  Vu.prototype.render = Sd.prototype.render = function(e) {
    var t = this._internalRoot;
    if (t === null) throw Error(r(409));
    var l = t.current, o = kt();
    Hy(l, o, e, t, null, null);
  }, Vu.prototype.unmount = Sd.prototype.unmount = function() {
    var e = this._internalRoot;
    if (e !== null) {
      this._internalRoot = null;
      var t = e.containerInfo;
      Hy(e.current, 2, null, e, null, null), wu(), t[lo] = null;
    }
  };
  function Vu(e) {
    this._internalRoot = e;
  }
  Vu.prototype.unstable_scheduleHydration = function(e) {
    if (e) {
      var t = zp();
      e = { blockedOn: null, target: e, priority: t };
      for (var l = 0; l < ui.length && t !== 0 && t < ui[l].priority; l++) ;
      ui.splice(l, 0, e), l === 0 && Iy(e);
    }
  };
  var Yy = i.version;
  if (Yy !== "19.3.1")
    throw Error(
      r(
        527,
        Yy,
        "19.3.1"
      )
    );
  ae.findDOMNode = function(e) {
    var t = e._reactInternals;
    if (t === void 0)
      throw typeof e.render == "function" ? Error(r(188)) : (e = Object.keys(e).join(","), Error(r(268, e)));
    return e = y(t), e = e !== null ? b(e) : null, e = e === null ? null : e.stateNode, e;
  };
  var zE = {
    bundleType: 0,
    version: "19.3.1",
    rendererPackageName: "react-dom",
    currentDispatcherRef: W,
    reconcilerVersion: "19.3.1"
  };
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
    var Pu = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!Pu.isDisabled && Pu.supportsFiber)
      try {
        aa = Pu.inject(
          zE
        ), Gt = Pu;
      } catch {
      }
  }
  return er.createRoot = function(e, t) {
    if (!c(e)) throw Error(r(299));
    var l = !1, o = "", u = Lv, s = Hv, m = Uv;
    return t != null && (t.unstable_strictMode === !0 && (l = !0), t.identifierPrefix !== void 0 && (o = t.identifierPrefix), t.onUncaughtError !== void 0 && (u = t.onUncaughtError), t.onCaughtError !== void 0 && (s = t.onCaughtError), t.onRecoverableError !== void 0 && (m = t.onRecoverableError)), t = jy(
      e,
      1,
      !1,
      null,
      null,
      l,
      o,
      null,
      u,
      s,
      m,
      Fy
    ), e[lo] = t.current, Qf(e), new Sd(t);
  }, er.hydrateRoot = function(e, t, l) {
    if (!c(e)) throw Error(r(299));
    var o = !1, u = "", s = Lv, m = Hv, C = Uv, O = null;
    return l != null && (l.unstable_strictMode === !0 && (o = !0), l.identifierPrefix !== void 0 && (u = l.identifierPrefix), l.onUncaughtError !== void 0 && (s = l.onUncaughtError), l.onCaughtError !== void 0 && (m = l.onCaughtError), l.onRecoverableError !== void 0 && (C = l.onRecoverableError), l.formState !== void 0 && (O = l.formState)), t = jy(
      e,
      1,
      !0,
      t,
      l ?? null,
      o,
      u,
      O,
      s,
      m,
      C,
      Fy
    ), t.context = Ly(null), l = t.current, o = kt(), o = Xc(o), u = Yl(o), u.callback = null, Xl(l, u, o), l = o, t.current.lanes = l, ua(t, l), Pn(t), e[lo] = t.current, Qf(e), new Vu(t);
  }, er.version = "19.3.1", er;
}
var o0;
function GE() {
  if (o0) return Cd.exports;
  o0 = 1;
  function n() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n);
      } catch (i) {
        console.error(i);
      }
  }
  return n(), Cd.exports = IE(), Cd.exports;
}
var qE = GE(), h = Rg();
const ec = /* @__PURE__ */ oS(h), Pt = /* @__PURE__ */ LE({
  __proto__: null,
  default: ec
}, [h]);
/**
   * table-core
   *
   * Copyright (c) TanStack
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE.md file in the root directory of this source tree.
   *
   * @license MIT
   */
function fi(n, i) {
  return typeof n == "function" ? n(i) : n;
}
function en(n, i) {
  return (a) => {
    i.setState((r) => ({
      ...r,
      [n]: fi(a, r[n])
    }));
  };
}
function pc(n) {
  return n instanceof Function;
}
function FE(n) {
  return Array.isArray(n) && n.every((i) => typeof i == "number");
}
function YE(n, i) {
  const a = [], r = (c) => {
    c.forEach((f) => {
      a.push(f);
      const d = i(f);
      d != null && d.length && r(d);
    });
  };
  return r(n), a;
}
function me(n, i, a) {
  let r = [], c;
  return (f) => {
    let d;
    a.key && a.debug && (d = Date.now());
    const g = n(f);
    if (!(g.length !== r.length || g.some((b, v) => r[v] !== b)))
      return c;
    r = g;
    let y;
    if (a.key && a.debug && (y = Date.now()), c = i(...g), a == null || a.onChange == null || a.onChange(c), a.key && a.debug && a != null && a.debug()) {
      const b = Math.round((Date.now() - d) * 100) / 100, v = Math.round((Date.now() - y) * 100) / 100, S = v / 16, w = (_, E) => {
        for (_ = String(_); _.length < E; )
          _ = " " + _;
        return _;
      };
      console.info(`%c⏱ ${w(v, 5)} /${w(b, 5)} ms`, `
            font-size: .6rem;
            font-weight: bold;
            color: hsl(${Math.max(0, Math.min(120 - 120 * S, 120))}deg 100% 31%);`, a == null ? void 0 : a.key);
    }
    return c;
  };
}
function ve(n, i, a, r) {
  return {
    debug: () => {
      var c;
      return (c = n == null ? void 0 : n.debugAll) != null ? c : n[i];
    },
    key: !1,
    onChange: r
  };
}
function XE(n, i, a, r) {
  const c = () => {
    var d;
    return (d = f.getValue()) != null ? d : n.options.renderFallbackValue;
  }, f = {
    id: `${i.id}_${a.id}`,
    row: i,
    column: a,
    getValue: () => i.getValue(r),
    renderValue: c,
    getContext: me(() => [n, a, i, f], (d, g, p, y) => ({
      table: d,
      column: g,
      row: p,
      cell: y,
      getValue: y.getValue,
      renderValue: y.renderValue
    }), ve(n.options, "debugCells"))
  };
  return n._features.forEach((d) => {
    d.createCell == null || d.createCell(f, a, i, n);
  }, {}), f;
}
function KE(n, i, a, r) {
  var c, f;
  const g = {
    ...n._getDefaultColumnDef(),
    ...i
  }, p = g.accessorKey;
  let y = (c = (f = g.id) != null ? f : p ? typeof String.prototype.replaceAll == "function" ? p.replaceAll(".", "_") : p.replace(/\./g, "_") : void 0) != null ? c : typeof g.header == "string" ? g.header : void 0, b;
  if (g.accessorFn ? b = g.accessorFn : p && (p.includes(".") ? b = (S) => {
    let w = S;
    for (const E of p.split(".")) {
      var _;
      w = (_ = w) == null ? void 0 : _[E];
    }
    return w;
  } : b = (S) => S[g.accessorKey]), !y)
    throw new Error();
  let v = {
    id: `${String(y)}`,
    accessorFn: b,
    parent: r,
    depth: a,
    columnDef: g,
    columns: [],
    getFlatColumns: me(() => [!0], () => {
      var S;
      return [v, ...(S = v.columns) == null ? void 0 : S.flatMap((w) => w.getFlatColumns())];
    }, ve(n.options, "debugColumns")),
    getLeafColumns: me(() => [n._getOrderColumnsFn()], (S) => {
      var w;
      if ((w = v.columns) != null && w.length) {
        let _ = v.columns.flatMap((E) => E.getLeafColumns());
        return S(_);
      }
      return [v];
    }, ve(n.options, "debugColumns"))
  };
  for (const S of n._features)
    S.createColumn == null || S.createColumn(v, n);
  return v;
}
const Tt = "debugHeaders";
function a0(n, i, a) {
  var r;
  let f = {
    id: (r = a.id) != null ? r : i.id,
    column: i,
    index: a.index,
    isPlaceholder: !!a.isPlaceholder,
    placeholderId: a.placeholderId,
    depth: a.depth,
    subHeaders: [],
    colSpan: 0,
    rowSpan: 0,
    headerGroup: null,
    getLeafHeaders: () => {
      const d = [], g = (p) => {
        p.subHeaders && p.subHeaders.length && p.subHeaders.map(g), d.push(p);
      };
      return g(f), d;
    },
    getContext: () => ({
      table: n,
      header: f,
      column: i
    })
  };
  return n._features.forEach((d) => {
    d.createHeader == null || d.createHeader(f, n);
  }), f;
}
const QE = {
  createTable: (n) => {
    n.getHeaderGroups = me(() => [n.getAllColumns(), n.getVisibleLeafColumns(), n.getState().columnPinning.left, n.getState().columnPinning.right], (i, a, r, c) => {
      var f, d;
      const g = (f = r == null ? void 0 : r.map((v) => a.find((S) => S.id === v)).filter(Boolean)) != null ? f : [], p = (d = c == null ? void 0 : c.map((v) => a.find((S) => S.id === v)).filter(Boolean)) != null ? d : [], y = a.filter((v) => !(r != null && r.includes(v.id)) && !(c != null && c.includes(v.id)));
      return Bu(i, [...g, ...y, ...p], n);
    }, ve(n.options, Tt)), n.getCenterHeaderGroups = me(() => [n.getAllColumns(), n.getVisibleLeafColumns(), n.getState().columnPinning.left, n.getState().columnPinning.right], (i, a, r, c) => (a = a.filter((f) => !(r != null && r.includes(f.id)) && !(c != null && c.includes(f.id))), Bu(i, a, n, "center")), ve(n.options, Tt)), n.getLeftHeaderGroups = me(() => [n.getAllColumns(), n.getVisibleLeafColumns(), n.getState().columnPinning.left], (i, a, r) => {
      var c;
      const f = (c = r == null ? void 0 : r.map((d) => a.find((g) => g.id === d)).filter(Boolean)) != null ? c : [];
      return Bu(i, f, n, "left");
    }, ve(n.options, Tt)), n.getRightHeaderGroups = me(() => [n.getAllColumns(), n.getVisibleLeafColumns(), n.getState().columnPinning.right], (i, a, r) => {
      var c;
      const f = (c = r == null ? void 0 : r.map((d) => a.find((g) => g.id === d)).filter(Boolean)) != null ? c : [];
      return Bu(i, f, n, "right");
    }, ve(n.options, Tt)), n.getFooterGroups = me(() => [n.getHeaderGroups()], (i) => [...i].reverse(), ve(n.options, Tt)), n.getLeftFooterGroups = me(() => [n.getLeftHeaderGroups()], (i) => [...i].reverse(), ve(n.options, Tt)), n.getCenterFooterGroups = me(() => [n.getCenterHeaderGroups()], (i) => [...i].reverse(), ve(n.options, Tt)), n.getRightFooterGroups = me(() => [n.getRightHeaderGroups()], (i) => [...i].reverse(), ve(n.options, Tt)), n.getFlatHeaders = me(() => [n.getHeaderGroups()], (i) => i.map((a) => a.headers).flat(), ve(n.options, Tt)), n.getLeftFlatHeaders = me(() => [n.getLeftHeaderGroups()], (i) => i.map((a) => a.headers).flat(), ve(n.options, Tt)), n.getCenterFlatHeaders = me(() => [n.getCenterHeaderGroups()], (i) => i.map((a) => a.headers).flat(), ve(n.options, Tt)), n.getRightFlatHeaders = me(() => [n.getRightHeaderGroups()], (i) => i.map((a) => a.headers).flat(), ve(n.options, Tt)), n.getCenterLeafHeaders = me(() => [n.getCenterFlatHeaders()], (i) => i.filter((a) => {
      var r;
      return !((r = a.subHeaders) != null && r.length);
    }), ve(n.options, Tt)), n.getLeftLeafHeaders = me(() => [n.getLeftFlatHeaders()], (i) => i.filter((a) => {
      var r;
      return !((r = a.subHeaders) != null && r.length);
    }), ve(n.options, Tt)), n.getRightLeafHeaders = me(() => [n.getRightFlatHeaders()], (i) => i.filter((a) => {
      var r;
      return !((r = a.subHeaders) != null && r.length);
    }), ve(n.options, Tt)), n.getLeafHeaders = me(() => [n.getLeftHeaderGroups(), n.getCenterHeaderGroups(), n.getRightHeaderGroups()], (i, a, r) => {
      var c, f, d, g, p, y;
      return [...(c = (f = i[0]) == null ? void 0 : f.headers) != null ? c : [], ...(d = (g = a[0]) == null ? void 0 : g.headers) != null ? d : [], ...(p = (y = r[0]) == null ? void 0 : y.headers) != null ? p : []].map((b) => b.getLeafHeaders()).flat();
    }, ve(n.options, Tt));
  }
};
function Bu(n, i, a, r) {
  var c, f;
  let d = 0;
  const g = function(S, w) {
    w === void 0 && (w = 1), d = Math.max(d, w), S.filter((_) => _.getIsVisible()).forEach((_) => {
      var E;
      (E = _.columns) != null && E.length && g(_.columns, w + 1);
    }, 0);
  };
  g(n);
  let p = [];
  const y = (S, w) => {
    const _ = {
      depth: w,
      id: [r, `${w}`].filter(Boolean).join("_"),
      headers: []
    }, E = [];
    S.forEach((R) => {
      const T = [...E].reverse()[0], B = R.column.depth === _.depth;
      let U, z = !1;
      if (B && R.column.parent ? U = R.column.parent : (U = R.column, z = !0), T && (T == null ? void 0 : T.column) === U)
        T.subHeaders.push(R);
      else {
        const M = a0(a, U, {
          id: [r, w, U.id, R == null ? void 0 : R.id].filter(Boolean).join("_"),
          isPlaceholder: z,
          placeholderId: z ? `${E.filter(($) => $.column === U).length}` : void 0,
          depth: w,
          index: E.length
        });
        M.subHeaders.push(R), E.push(M);
      }
      _.headers.push(R), R.headerGroup = _;
    }), p.push(_), w > 0 && y(E, w - 1);
  }, b = i.map((S, w) => a0(a, S, {
    depth: d,
    index: w
  }));
  y(b, d - 1), p.reverse();
  const v = (S) => S.filter((_) => _.column.getIsVisible()).map((_) => {
    let E = 0, R = 0, T = [0];
    _.subHeaders && _.subHeaders.length ? (T = [], v(_.subHeaders).forEach((U) => {
      let {
        colSpan: z,
        rowSpan: M
      } = U;
      E += z, T.push(M);
    })) : E = 1;
    const B = Math.min(...T);
    return R = R + B, _.colSpan = E, _.rowSpan = R, {
      colSpan: E,
      rowSpan: R
    };
  });
  return v((c = (f = p[0]) == null ? void 0 : f.headers) != null ? c : []), p;
}
const ZE = (n, i, a, r, c, f, d) => {
  let g = {
    id: i,
    index: r,
    original: a,
    depth: c,
    parentId: d,
    _valuesCache: {},
    _uniqueValuesCache: {},
    getValue: (p) => {
      if (g._valuesCache.hasOwnProperty(p))
        return g._valuesCache[p];
      const y = n.getColumn(p);
      if (y != null && y.accessorFn)
        return g._valuesCache[p] = y.accessorFn(g.original, r), g._valuesCache[p];
    },
    getUniqueValues: (p) => {
      if (g._uniqueValuesCache.hasOwnProperty(p))
        return g._uniqueValuesCache[p];
      const y = n.getColumn(p);
      if (y != null && y.accessorFn)
        return y.columnDef.getUniqueValues ? (g._uniqueValuesCache[p] = y.columnDef.getUniqueValues(g.original, r), g._uniqueValuesCache[p]) : (g._uniqueValuesCache[p] = [g.getValue(p)], g._uniqueValuesCache[p]);
    },
    renderValue: (p) => {
      var y;
      return (y = g.getValue(p)) != null ? y : n.options.renderFallbackValue;
    },
    subRows: [],
    getLeafRows: () => YE(g.subRows, (p) => p.subRows),
    getParentRow: () => g.parentId ? n.getRow(g.parentId, !0) : void 0,
    getParentRows: () => {
      let p = [], y = g;
      for (; ; ) {
        const b = y.getParentRow();
        if (!b) break;
        p.push(b), y = b;
      }
      return p.reverse();
    },
    getAllCells: me(() => [n.getAllLeafColumns()], (p) => p.map((y) => XE(n, g, y, y.id)), ve(n.options, "debugRows")),
    _getAllCellsByColumnId: me(() => [g.getAllCells()], (p) => p.reduce((y, b) => (y[b.column.id] = b, y), {}), ve(n.options, "debugRows"))
  };
  for (let p = 0; p < n._features.length; p++) {
    const y = n._features[p];
    y == null || y.createRow == null || y.createRow(g, n);
  }
  return g;
}, kE = {
  createColumn: (n, i) => {
    n._getFacetedRowModel = i.options.getFacetedRowModel && i.options.getFacetedRowModel(i, n.id), n.getFacetedRowModel = () => n._getFacetedRowModel ? n._getFacetedRowModel() : i.getPreFilteredRowModel(), n._getFacetedUniqueValues = i.options.getFacetedUniqueValues && i.options.getFacetedUniqueValues(i, n.id), n.getFacetedUniqueValues = () => n._getFacetedUniqueValues ? n._getFacetedUniqueValues() : /* @__PURE__ */ new Map(), n._getFacetedMinMaxValues = i.options.getFacetedMinMaxValues && i.options.getFacetedMinMaxValues(i, n.id), n.getFacetedMinMaxValues = () => {
      if (n._getFacetedMinMaxValues)
        return n._getFacetedMinMaxValues();
    };
  }
}, rS = (n, i, a) => {
  var r, c;
  const f = a == null || (r = a.toString()) == null ? void 0 : r.toLowerCase();
  return !!(!((c = n.getValue(i)) == null || (c = c.toString()) == null || (c = c.toLowerCase()) == null) && c.includes(f));
};
rS.autoRemove = (n) => Rn(n);
const uS = (n, i, a) => {
  var r;
  return !!(!((r = n.getValue(i)) == null || (r = r.toString()) == null) && r.includes(a));
};
uS.autoRemove = (n) => Rn(n);
const cS = (n, i, a) => {
  var r;
  return ((r = n.getValue(i)) == null || (r = r.toString()) == null ? void 0 : r.toLowerCase()) === (a == null ? void 0 : a.toLowerCase());
};
cS.autoRemove = (n) => Rn(n);
const sS = (n, i, a) => {
  var r;
  return (r = n.getValue(i)) == null ? void 0 : r.includes(a);
};
sS.autoRemove = (n) => Rn(n);
const fS = (n, i, a) => !a.some((r) => {
  var c;
  return !((c = n.getValue(i)) != null && c.includes(r));
});
fS.autoRemove = (n) => Rn(n) || !(n != null && n.length);
const dS = (n, i, a) => a.some((r) => {
  var c;
  return (c = n.getValue(i)) == null ? void 0 : c.includes(r);
});
dS.autoRemove = (n) => Rn(n) || !(n != null && n.length);
const gS = (n, i, a) => n.getValue(i) === a;
gS.autoRemove = (n) => Rn(n);
const pS = (n, i, a) => n.getValue(i) == a;
pS.autoRemove = (n) => Rn(n);
const Tg = (n, i, a) => {
  let [r, c] = a;
  const f = n.getValue(i);
  return f >= r && f <= c;
};
Tg.resolveFilterValue = (n) => {
  let [i, a] = n, r = typeof i != "number" ? parseFloat(i) : i, c = typeof a != "number" ? parseFloat(a) : a, f = i === null || Number.isNaN(r) ? -1 / 0 : r, d = a === null || Number.isNaN(c) ? 1 / 0 : c;
  if (f > d) {
    const g = f;
    f = d, d = g;
  }
  return [f, d];
};
Tg.autoRemove = (n) => Rn(n) || Rn(n[0]) && Rn(n[1]);
const Sl = {
  includesString: rS,
  includesStringSensitive: uS,
  equalsString: cS,
  arrIncludes: sS,
  arrIncludesAll: fS,
  arrIncludesSome: dS,
  equals: gS,
  weakEquals: pS,
  inNumberRange: Tg
};
function Rn(n) {
  return n == null || n === "";
}
const JE = {
  getDefaultColumnDef: () => ({
    filterFn: "auto"
  }),
  getInitialState: (n) => ({
    columnFilters: [],
    ...n
  }),
  getDefaultOptions: (n) => ({
    onColumnFiltersChange: en("columnFilters", n),
    filterFromLeafRows: !1,
    maxLeafRowFilterDepth: 100
  }),
  createColumn: (n, i) => {
    n.getAutoFilterFn = () => {
      const a = i.getCoreRowModel().flatRows[0], r = a == null ? void 0 : a.getValue(n.id);
      return typeof r == "string" ? Sl.includesString : typeof r == "number" ? Sl.inNumberRange : typeof r == "boolean" || r !== null && typeof r == "object" ? Sl.equals : Array.isArray(r) ? Sl.arrIncludes : Sl.weakEquals;
    }, n.getFilterFn = () => {
      var a, r;
      return pc(n.columnDef.filterFn) ? n.columnDef.filterFn : n.columnDef.filterFn === "auto" ? n.getAutoFilterFn() : (
        // @ts-ignore
        (a = (r = i.options.filterFns) == null ? void 0 : r[n.columnDef.filterFn]) != null ? a : Sl[n.columnDef.filterFn]
      );
    }, n.getCanFilter = () => {
      var a, r, c;
      return ((a = n.columnDef.enableColumnFilter) != null ? a : !0) && ((r = i.options.enableColumnFilters) != null ? r : !0) && ((c = i.options.enableFilters) != null ? c : !0) && !!n.accessorFn;
    }, n.getIsFiltered = () => n.getFilterIndex() > -1, n.getFilterValue = () => {
      var a;
      return (a = i.getState().columnFilters) == null || (a = a.find((r) => r.id === n.id)) == null ? void 0 : a.value;
    }, n.getFilterIndex = () => {
      var a, r;
      return (a = (r = i.getState().columnFilters) == null ? void 0 : r.findIndex((c) => c.id === n.id)) != null ? a : -1;
    }, n.setFilterValue = (a) => {
      i.setColumnFilters((r) => {
        const c = n.getFilterFn(), f = r == null ? void 0 : r.find((b) => b.id === n.id), d = fi(a, f ? f.value : void 0);
        if (r0(c, d, n)) {
          var g;
          return (g = r == null ? void 0 : r.filter((b) => b.id !== n.id)) != null ? g : [];
        }
        const p = {
          id: n.id,
          value: d
        };
        if (f) {
          var y;
          return (y = r == null ? void 0 : r.map((b) => b.id === n.id ? p : b)) != null ? y : [];
        }
        return r != null && r.length ? [...r, p] : [p];
      });
    };
  },
  createRow: (n, i) => {
    n.columnFilters = {}, n.columnFiltersMeta = {};
  },
  createTable: (n) => {
    n.setColumnFilters = (i) => {
      const a = n.getAllLeafColumns(), r = (c) => {
        var f;
        return (f = fi(i, c)) == null ? void 0 : f.filter((d) => {
          const g = a.find((p) => p.id === d.id);
          if (g) {
            const p = g.getFilterFn();
            if (r0(p, d.value, g))
              return !1;
          }
          return !0;
        });
      };
      n.options.onColumnFiltersChange == null || n.options.onColumnFiltersChange(r);
    }, n.resetColumnFilters = (i) => {
      var a, r;
      n.setColumnFilters(i ? [] : (a = (r = n.initialState) == null ? void 0 : r.columnFilters) != null ? a : []);
    }, n.getPreFilteredRowModel = () => n.getCoreRowModel(), n.getFilteredRowModel = () => (!n._getFilteredRowModel && n.options.getFilteredRowModel && (n._getFilteredRowModel = n.options.getFilteredRowModel(n)), n.options.manualFiltering || !n._getFilteredRowModel ? n.getPreFilteredRowModel() : n._getFilteredRowModel());
  }
};
function r0(n, i, a) {
  return (n && n.autoRemove ? n.autoRemove(i, a) : !1) || typeof i > "u" || typeof i == "string" && !i;
}
const WE = (n, i, a) => a.reduce((r, c) => {
  const f = c.getValue(n);
  return r + (typeof f == "number" ? f : 0);
}, 0), e_ = (n, i, a) => {
  let r;
  return a.forEach((c) => {
    const f = c.getValue(n);
    f != null && (r > f || r === void 0 && f >= f) && (r = f);
  }), r;
}, t_ = (n, i, a) => {
  let r;
  return a.forEach((c) => {
    const f = c.getValue(n);
    f != null && (r < f || r === void 0 && f >= f) && (r = f);
  }), r;
}, n_ = (n, i, a) => {
  let r, c;
  return a.forEach((f) => {
    const d = f.getValue(n);
    d != null && (r === void 0 ? d >= d && (r = c = d) : (r > d && (r = d), c < d && (c = d)));
  }), [r, c];
}, l_ = (n, i) => {
  let a = 0, r = 0;
  if (i.forEach((c) => {
    let f = c.getValue(n);
    f != null && (f = +f) >= f && (++a, r += f);
  }), a) return r / a;
}, i_ = (n, i) => {
  if (!i.length)
    return;
  const a = i.map((f) => f.getValue(n));
  if (!FE(a))
    return;
  if (a.length === 1)
    return a[0];
  const r = Math.floor(a.length / 2), c = a.sort((f, d) => f - d);
  return a.length % 2 !== 0 ? c[r] : (c[r - 1] + c[r]) / 2;
}, o_ = (n, i) => Array.from(new Set(i.map((a) => a.getValue(n))).values()), a_ = (n, i) => new Set(i.map((a) => a.getValue(n))).size, r_ = (n, i) => i.length, Td = {
  sum: WE,
  min: e_,
  max: t_,
  extent: n_,
  mean: l_,
  median: i_,
  unique: o_,
  uniqueCount: a_,
  count: r_
}, u_ = {
  getDefaultColumnDef: () => ({
    aggregatedCell: (n) => {
      var i, a;
      return (i = (a = n.getValue()) == null || a.toString == null ? void 0 : a.toString()) != null ? i : null;
    },
    aggregationFn: "auto"
  }),
  getInitialState: (n) => ({
    grouping: [],
    ...n
  }),
  getDefaultOptions: (n) => ({
    onGroupingChange: en("grouping", n),
    groupedColumnMode: "reorder"
  }),
  createColumn: (n, i) => {
    n.toggleGrouping = () => {
      i.setGrouping((a) => a != null && a.includes(n.id) ? a.filter((r) => r !== n.id) : [...a ?? [], n.id]);
    }, n.getCanGroup = () => {
      var a, r;
      return ((a = n.columnDef.enableGrouping) != null ? a : !0) && ((r = i.options.enableGrouping) != null ? r : !0) && (!!n.accessorFn || !!n.columnDef.getGroupingValue);
    }, n.getIsGrouped = () => {
      var a;
      return (a = i.getState().grouping) == null ? void 0 : a.includes(n.id);
    }, n.getGroupedIndex = () => {
      var a;
      return (a = i.getState().grouping) == null ? void 0 : a.indexOf(n.id);
    }, n.getToggleGroupingHandler = () => {
      const a = n.getCanGroup();
      return () => {
        a && n.toggleGrouping();
      };
    }, n.getAutoAggregationFn = () => {
      const a = i.getCoreRowModel().flatRows[0], r = a == null ? void 0 : a.getValue(n.id);
      if (typeof r == "number")
        return Td.sum;
      if (Object.prototype.toString.call(r) === "[object Date]")
        return Td.extent;
    }, n.getAggregationFn = () => {
      var a, r;
      if (!n)
        throw new Error();
      return pc(n.columnDef.aggregationFn) ? n.columnDef.aggregationFn : n.columnDef.aggregationFn === "auto" ? n.getAutoAggregationFn() : (a = (r = i.options.aggregationFns) == null ? void 0 : r[n.columnDef.aggregationFn]) != null ? a : Td[n.columnDef.aggregationFn];
    };
  },
  createTable: (n) => {
    n.setGrouping = (i) => n.options.onGroupingChange == null ? void 0 : n.options.onGroupingChange(i), n.resetGrouping = (i) => {
      var a, r;
      n.setGrouping(i ? [] : (a = (r = n.initialState) == null ? void 0 : r.grouping) != null ? a : []);
    }, n.getPreGroupedRowModel = () => n.getFilteredRowModel(), n.getGroupedRowModel = () => (!n._getGroupedRowModel && n.options.getGroupedRowModel && (n._getGroupedRowModel = n.options.getGroupedRowModel(n)), n.options.manualGrouping || !n._getGroupedRowModel ? n.getPreGroupedRowModel() : n._getGroupedRowModel());
  },
  createRow: (n, i) => {
    n.getIsGrouped = () => !!n.groupingColumnId, n.getGroupingValue = (a) => {
      if (n._groupingValuesCache.hasOwnProperty(a))
        return n._groupingValuesCache[a];
      const r = i.getColumn(a);
      return r != null && r.columnDef.getGroupingValue ? (n._groupingValuesCache[a] = r.columnDef.getGroupingValue(n.original), n._groupingValuesCache[a]) : n.getValue(a);
    }, n._groupingValuesCache = {};
  },
  createCell: (n, i, a, r) => {
    n.getIsGrouped = () => i.getIsGrouped() && i.id === a.groupingColumnId, n.getIsPlaceholder = () => !n.getIsGrouped() && i.getIsGrouped(), n.getIsAggregated = () => {
      var c;
      return !n.getIsGrouped() && !n.getIsPlaceholder() && !!((c = a.subRows) != null && c.length);
    };
  }
};
function c_(n, i, a) {
  if (!(i != null && i.length) || !a)
    return n;
  const r = n.filter((f) => !i.includes(f.id));
  return a === "remove" ? r : [...i.map((f) => n.find((d) => d.id === f)).filter(Boolean), ...r];
}
const s_ = {
  getInitialState: (n) => ({
    columnOrder: [],
    ...n
  }),
  getDefaultOptions: (n) => ({
    onColumnOrderChange: en("columnOrder", n)
  }),
  createColumn: (n, i) => {
    n.getIndex = me((a) => [lr(i, a)], (a) => a.findIndex((r) => r.id === n.id), ve(i.options, "debugColumns")), n.getIsFirstColumn = (a) => {
      var r;
      return ((r = lr(i, a)[0]) == null ? void 0 : r.id) === n.id;
    }, n.getIsLastColumn = (a) => {
      var r;
      const c = lr(i, a);
      return ((r = c[c.length - 1]) == null ? void 0 : r.id) === n.id;
    };
  },
  createTable: (n) => {
    n.setColumnOrder = (i) => n.options.onColumnOrderChange == null ? void 0 : n.options.onColumnOrderChange(i), n.resetColumnOrder = (i) => {
      var a;
      n.setColumnOrder(i ? [] : (a = n.initialState.columnOrder) != null ? a : []);
    }, n._getOrderColumnsFn = me(() => [n.getState().columnOrder, n.getState().grouping, n.options.groupedColumnMode], (i, a, r) => (c) => {
      let f = [];
      if (!(i != null && i.length))
        f = c;
      else {
        const d = [...i], g = [...c];
        for (; g.length && d.length; ) {
          const p = d.shift(), y = g.findIndex((b) => b.id === p);
          y > -1 && f.push(g.splice(y, 1)[0]);
        }
        f = [...f, ...g];
      }
      return c_(f, a, r);
    }, ve(n.options, "debugTable"));
  }
}, Od = () => ({
  left: [],
  right: []
}), f_ = {
  getInitialState: (n) => ({
    columnPinning: Od(),
    ...n
  }),
  getDefaultOptions: (n) => ({
    onColumnPinningChange: en("columnPinning", n)
  }),
  createColumn: (n, i) => {
    n.pin = (a) => {
      const r = n.getLeafColumns().map((c) => c.id).filter(Boolean);
      i.setColumnPinning((c) => {
        var f, d;
        if (a === "right") {
          var g, p;
          return {
            left: ((g = c == null ? void 0 : c.left) != null ? g : []).filter((v) => !(r != null && r.includes(v))),
            right: [...((p = c == null ? void 0 : c.right) != null ? p : []).filter((v) => !(r != null && r.includes(v))), ...r]
          };
        }
        if (a === "left") {
          var y, b;
          return {
            left: [...((y = c == null ? void 0 : c.left) != null ? y : []).filter((v) => !(r != null && r.includes(v))), ...r],
            right: ((b = c == null ? void 0 : c.right) != null ? b : []).filter((v) => !(r != null && r.includes(v)))
          };
        }
        return {
          left: ((f = c == null ? void 0 : c.left) != null ? f : []).filter((v) => !(r != null && r.includes(v))),
          right: ((d = c == null ? void 0 : c.right) != null ? d : []).filter((v) => !(r != null && r.includes(v)))
        };
      });
    }, n.getCanPin = () => n.getLeafColumns().some((r) => {
      var c, f, d;
      return ((c = r.columnDef.enablePinning) != null ? c : !0) && ((f = (d = i.options.enableColumnPinning) != null ? d : i.options.enablePinning) != null ? f : !0);
    }), n.getIsPinned = () => {
      const a = n.getLeafColumns().map((g) => g.id), {
        left: r,
        right: c
      } = i.getState().columnPinning, f = a.some((g) => r == null ? void 0 : r.includes(g)), d = a.some((g) => c == null ? void 0 : c.includes(g));
      return f ? "left" : d ? "right" : !1;
    }, n.getPinnedIndex = () => {
      var a, r;
      const c = n.getIsPinned();
      return c ? (a = (r = i.getState().columnPinning) == null || (r = r[c]) == null ? void 0 : r.indexOf(n.id)) != null ? a : -1 : 0;
    };
  },
  createRow: (n, i) => {
    n.getCenterVisibleCells = me(() => [n._getAllVisibleCells(), i.getState().columnPinning.left, i.getState().columnPinning.right], (a, r, c) => {
      const f = [...r ?? [], ...c ?? []];
      return a.filter((d) => !f.includes(d.column.id));
    }, ve(i.options, "debugRows")), n.getLeftVisibleCells = me(() => [n._getAllVisibleCells(), i.getState().columnPinning.left], (a, r) => (r ?? []).map((f) => a.find((d) => d.column.id === f)).filter(Boolean).map((f) => ({
      ...f,
      position: "left"
    })), ve(i.options, "debugRows")), n.getRightVisibleCells = me(() => [n._getAllVisibleCells(), i.getState().columnPinning.right], (a, r) => (r ?? []).map((f) => a.find((d) => d.column.id === f)).filter(Boolean).map((f) => ({
      ...f,
      position: "right"
    })), ve(i.options, "debugRows"));
  },
  createTable: (n) => {
    n.setColumnPinning = (i) => n.options.onColumnPinningChange == null ? void 0 : n.options.onColumnPinningChange(i), n.resetColumnPinning = (i) => {
      var a, r;
      return n.setColumnPinning(i ? Od() : (a = (r = n.initialState) == null ? void 0 : r.columnPinning) != null ? a : Od());
    }, n.getIsSomeColumnsPinned = (i) => {
      var a;
      const r = n.getState().columnPinning;
      if (!i) {
        var c, f;
        return !!((c = r.left) != null && c.length || (f = r.right) != null && f.length);
      }
      return !!((a = r[i]) != null && a.length);
    }, n.getLeftLeafColumns = me(() => [n.getAllLeafColumns(), n.getState().columnPinning.left], (i, a) => (a ?? []).map((r) => i.find((c) => c.id === r)).filter(Boolean), ve(n.options, "debugColumns")), n.getRightLeafColumns = me(() => [n.getAllLeafColumns(), n.getState().columnPinning.right], (i, a) => (a ?? []).map((r) => i.find((c) => c.id === r)).filter(Boolean), ve(n.options, "debugColumns")), n.getCenterLeafColumns = me(() => [n.getAllLeafColumns(), n.getState().columnPinning.left, n.getState().columnPinning.right], (i, a, r) => {
      const c = [...a ?? [], ...r ?? []];
      return i.filter((f) => !c.includes(f.id));
    }, ve(n.options, "debugColumns"));
  }
};
function d_(n) {
  return n || (typeof document < "u" ? document : null);
}
const Iu = {
  size: 150,
  minSize: 20,
  maxSize: Number.MAX_SAFE_INTEGER
}, Ad = () => ({
  startOffset: null,
  startSize: null,
  deltaOffset: null,
  deltaPercentage: null,
  isResizingColumn: !1,
  columnSizingStart: []
}), g_ = {
  getDefaultColumnDef: () => Iu,
  getInitialState: (n) => ({
    columnSizing: {},
    columnSizingInfo: Ad(),
    ...n
  }),
  getDefaultOptions: (n) => ({
    columnResizeMode: "onEnd",
    columnResizeDirection: "ltr",
    onColumnSizingChange: en("columnSizing", n),
    onColumnSizingInfoChange: en("columnSizingInfo", n)
  }),
  createColumn: (n, i) => {
    n.getSize = () => {
      var a, r, c;
      const f = i.getState().columnSizing[n.id];
      return Math.min(Math.max((a = n.columnDef.minSize) != null ? a : Iu.minSize, (r = f ?? n.columnDef.size) != null ? r : Iu.size), (c = n.columnDef.maxSize) != null ? c : Iu.maxSize);
    }, n.getStart = me((a) => [a, lr(i, a), i.getState().columnSizing], (a, r) => r.slice(0, n.getIndex(a)).reduce((c, f) => c + f.getSize(), 0), ve(i.options, "debugColumns")), n.getAfter = me((a) => [a, lr(i, a), i.getState().columnSizing], (a, r) => r.slice(n.getIndex(a) + 1).reduce((c, f) => c + f.getSize(), 0), ve(i.options, "debugColumns")), n.resetSize = () => {
      i.setColumnSizing((a) => {
        let {
          [n.id]: r,
          ...c
        } = a;
        return c;
      });
    }, n.getCanResize = () => {
      var a, r;
      return ((a = n.columnDef.enableResizing) != null ? a : !0) && ((r = i.options.enableColumnResizing) != null ? r : !0);
    }, n.getIsResizing = () => i.getState().columnSizingInfo.isResizingColumn === n.id;
  },
  createHeader: (n, i) => {
    n.getSize = () => {
      let a = 0;
      const r = (c) => {
        if (c.subHeaders.length)
          c.subHeaders.forEach(r);
        else {
          var f;
          a += (f = c.column.getSize()) != null ? f : 0;
        }
      };
      return r(n), a;
    }, n.getStart = () => {
      if (n.index > 0) {
        const a = n.headerGroup.headers[n.index - 1];
        return a.getStart() + a.getSize();
      }
      return 0;
    }, n.getResizeHandler = (a) => {
      const r = i.getColumn(n.column.id), c = r == null ? void 0 : r.getCanResize();
      return (f) => {
        if (!r || !c || (f.persist == null || f.persist(), Dd(f) && f.touches && f.touches.length > 1))
          return;
        const d = n.getSize(), g = n ? n.getLeafHeaders().map((T) => [T.column.id, T.column.getSize()]) : [[r.id, r.getSize()]], p = Dd(f) ? Math.round(f.touches[0].clientX) : f.clientX, y = {}, b = (T, B) => {
          typeof B == "number" && (i.setColumnSizingInfo((U) => {
            var z, M;
            const $ = i.options.columnResizeDirection === "rtl" ? -1 : 1, H = (B - ((z = U == null ? void 0 : U.startOffset) != null ? z : 0)) * $, G = Math.max(H / ((M = U == null ? void 0 : U.startSize) != null ? M : 0), -0.999999);
            return U.columnSizingStart.forEach((k) => {
              let [J, Z] = k;
              y[J] = Math.round(Math.max(Z + Z * G, 0) * 100) / 100;
            }), {
              ...U,
              deltaOffset: H,
              deltaPercentage: G
            };
          }), (i.options.columnResizeMode === "onChange" || T === "end") && i.setColumnSizing((U) => ({
            ...U,
            ...y
          })));
        }, v = (T) => b("move", T), S = (T) => {
          b("end", T), i.setColumnSizingInfo((B) => ({
            ...B,
            isResizingColumn: !1,
            startOffset: null,
            startSize: null,
            deltaOffset: null,
            deltaPercentage: null,
            columnSizingStart: []
          }));
        }, w = d_(a), _ = {
          moveHandler: (T) => v(T.clientX),
          upHandler: (T) => {
            w == null || w.removeEventListener("mousemove", _.moveHandler), w == null || w.removeEventListener("mouseup", _.upHandler), S(T.clientX);
          }
        }, E = {
          moveHandler: (T) => (T.cancelable && (T.preventDefault(), T.stopPropagation()), v(T.touches[0].clientX), !1),
          upHandler: (T) => {
            var B;
            w == null || w.removeEventListener("touchmove", E.moveHandler), w == null || w.removeEventListener("touchend", E.upHandler), T.cancelable && (T.preventDefault(), T.stopPropagation()), S((B = T.touches[0]) == null ? void 0 : B.clientX);
          }
        }, R = p_() ? {
          passive: !1
        } : !1;
        Dd(f) ? (w == null || w.addEventListener("touchmove", E.moveHandler, R), w == null || w.addEventListener("touchend", E.upHandler, R)) : (w == null || w.addEventListener("mousemove", _.moveHandler, R), w == null || w.addEventListener("mouseup", _.upHandler, R)), i.setColumnSizingInfo((T) => ({
          ...T,
          startOffset: p,
          startSize: d,
          deltaOffset: 0,
          deltaPercentage: 0,
          columnSizingStart: g,
          isResizingColumn: r.id
        }));
      };
    };
  },
  createTable: (n) => {
    n.setColumnSizing = (i) => n.options.onColumnSizingChange == null ? void 0 : n.options.onColumnSizingChange(i), n.setColumnSizingInfo = (i) => n.options.onColumnSizingInfoChange == null ? void 0 : n.options.onColumnSizingInfoChange(i), n.resetColumnSizing = (i) => {
      var a;
      n.setColumnSizing(i ? {} : (a = n.initialState.columnSizing) != null ? a : {});
    }, n.resetHeaderSizeInfo = (i) => {
      var a;
      n.setColumnSizingInfo(i ? Ad() : (a = n.initialState.columnSizingInfo) != null ? a : Ad());
    }, n.getTotalSize = () => {
      var i, a;
      return (i = (a = n.getHeaderGroups()[0]) == null ? void 0 : a.headers.reduce((r, c) => r + c.getSize(), 0)) != null ? i : 0;
    }, n.getLeftTotalSize = () => {
      var i, a;
      return (i = (a = n.getLeftHeaderGroups()[0]) == null ? void 0 : a.headers.reduce((r, c) => r + c.getSize(), 0)) != null ? i : 0;
    }, n.getCenterTotalSize = () => {
      var i, a;
      return (i = (a = n.getCenterHeaderGroups()[0]) == null ? void 0 : a.headers.reduce((r, c) => r + c.getSize(), 0)) != null ? i : 0;
    }, n.getRightTotalSize = () => {
      var i, a;
      return (i = (a = n.getRightHeaderGroups()[0]) == null ? void 0 : a.headers.reduce((r, c) => r + c.getSize(), 0)) != null ? i : 0;
    };
  }
};
let Gu = null;
function p_() {
  if (typeof Gu == "boolean") return Gu;
  let n = !1;
  try {
    const i = {
      get passive() {
        return n = !0, !1;
      }
    }, a = () => {
    };
    window.addEventListener("test", a, i), window.removeEventListener("test", a);
  } catch {
    n = !1;
  }
  return Gu = n, Gu;
}
function Dd(n) {
  return n.type === "touchstart";
}
const m_ = {
  getInitialState: (n) => ({
    columnVisibility: {},
    ...n
  }),
  getDefaultOptions: (n) => ({
    onColumnVisibilityChange: en("columnVisibility", n)
  }),
  createColumn: (n, i) => {
    n.toggleVisibility = (a) => {
      n.getCanHide() && i.setColumnVisibility((r) => ({
        ...r,
        [n.id]: a ?? !n.getIsVisible()
      }));
    }, n.getIsVisible = () => {
      var a, r;
      const c = n.columns;
      return (a = c.length ? c.some((f) => f.getIsVisible()) : (r = i.getState().columnVisibility) == null ? void 0 : r[n.id]) != null ? a : !0;
    }, n.getCanHide = () => {
      var a, r;
      return ((a = n.columnDef.enableHiding) != null ? a : !0) && ((r = i.options.enableHiding) != null ? r : !0);
    }, n.getToggleVisibilityHandler = () => (a) => {
      n.toggleVisibility == null || n.toggleVisibility(a.target.checked);
    };
  },
  createRow: (n, i) => {
    n._getAllVisibleCells = me(() => [n.getAllCells(), i.getState().columnVisibility], (a) => a.filter((r) => r.column.getIsVisible()), ve(i.options, "debugRows")), n.getVisibleCells = me(() => [n.getLeftVisibleCells(), n.getCenterVisibleCells(), n.getRightVisibleCells()], (a, r, c) => [...a, ...r, ...c], ve(i.options, "debugRows"));
  },
  createTable: (n) => {
    const i = (a, r) => me(() => [r(), r().filter((c) => c.getIsVisible()).map((c) => c.id).join("_")], (c) => c.filter((f) => f.getIsVisible == null ? void 0 : f.getIsVisible()), ve(n.options, "debugColumns"));
    n.getVisibleFlatColumns = i("getVisibleFlatColumns", () => n.getAllFlatColumns()), n.getVisibleLeafColumns = i("getVisibleLeafColumns", () => n.getAllLeafColumns()), n.getLeftVisibleLeafColumns = i("getLeftVisibleLeafColumns", () => n.getLeftLeafColumns()), n.getRightVisibleLeafColumns = i("getRightVisibleLeafColumns", () => n.getRightLeafColumns()), n.getCenterVisibleLeafColumns = i("getCenterVisibleLeafColumns", () => n.getCenterLeafColumns()), n.setColumnVisibility = (a) => n.options.onColumnVisibilityChange == null ? void 0 : n.options.onColumnVisibilityChange(a), n.resetColumnVisibility = (a) => {
      var r;
      n.setColumnVisibility(a ? {} : (r = n.initialState.columnVisibility) != null ? r : {});
    }, n.toggleAllColumnsVisible = (a) => {
      var r;
      a = (r = a) != null ? r : !n.getIsAllColumnsVisible(), n.setColumnVisibility(n.getAllLeafColumns().reduce((c, f) => ({
        ...c,
        [f.id]: a || !(f.getCanHide != null && f.getCanHide())
      }), {}));
    }, n.getIsAllColumnsVisible = () => !n.getAllLeafColumns().some((a) => !(a.getIsVisible != null && a.getIsVisible())), n.getIsSomeColumnsVisible = () => n.getAllLeafColumns().some((a) => a.getIsVisible == null ? void 0 : a.getIsVisible()), n.getToggleAllColumnsVisibilityHandler = () => (a) => {
      var r;
      n.toggleAllColumnsVisible((r = a.target) == null ? void 0 : r.checked);
    };
  }
};
function lr(n, i) {
  return i ? i === "center" ? n.getCenterVisibleLeafColumns() : i === "left" ? n.getLeftVisibleLeafColumns() : n.getRightVisibleLeafColumns() : n.getVisibleLeafColumns();
}
const v_ = {
  createTable: (n) => {
    n._getGlobalFacetedRowModel = n.options.getFacetedRowModel && n.options.getFacetedRowModel(n, "__global__"), n.getGlobalFacetedRowModel = () => n.options.manualFiltering || !n._getGlobalFacetedRowModel ? n.getPreFilteredRowModel() : n._getGlobalFacetedRowModel(), n._getGlobalFacetedUniqueValues = n.options.getFacetedUniqueValues && n.options.getFacetedUniqueValues(n, "__global__"), n.getGlobalFacetedUniqueValues = () => n._getGlobalFacetedUniqueValues ? n._getGlobalFacetedUniqueValues() : /* @__PURE__ */ new Map(), n._getGlobalFacetedMinMaxValues = n.options.getFacetedMinMaxValues && n.options.getFacetedMinMaxValues(n, "__global__"), n.getGlobalFacetedMinMaxValues = () => {
      if (n._getGlobalFacetedMinMaxValues)
        return n._getGlobalFacetedMinMaxValues();
    };
  }
}, h_ = {
  getInitialState: (n) => ({
    globalFilter: void 0,
    ...n
  }),
  getDefaultOptions: (n) => ({
    onGlobalFilterChange: en("globalFilter", n),
    globalFilterFn: "auto",
    getColumnCanGlobalFilter: (i) => {
      var a;
      const r = (a = n.getCoreRowModel().flatRows[0]) == null || (a = a._getAllCellsByColumnId()[i.id]) == null ? void 0 : a.getValue();
      return typeof r == "string" || typeof r == "number";
    }
  }),
  createColumn: (n, i) => {
    n.getCanGlobalFilter = () => {
      var a, r, c, f;
      return ((a = n.columnDef.enableGlobalFilter) != null ? a : !0) && ((r = i.options.enableGlobalFilter) != null ? r : !0) && ((c = i.options.enableFilters) != null ? c : !0) && ((f = i.options.getColumnCanGlobalFilter == null ? void 0 : i.options.getColumnCanGlobalFilter(n)) != null ? f : !0) && !!n.accessorFn;
    };
  },
  createTable: (n) => {
    n.getGlobalAutoFilterFn = () => Sl.includesString, n.getGlobalFilterFn = () => {
      var i, a;
      const {
        globalFilterFn: r
      } = n.options;
      return pc(r) ? r : r === "auto" ? n.getGlobalAutoFilterFn() : (i = (a = n.options.filterFns) == null ? void 0 : a[r]) != null ? i : Sl[r];
    }, n.setGlobalFilter = (i) => {
      n.options.onGlobalFilterChange == null || n.options.onGlobalFilterChange(i);
    }, n.resetGlobalFilter = (i) => {
      n.setGlobalFilter(i ? void 0 : n.initialState.globalFilter);
    };
  }
}, y_ = {
  getInitialState: (n) => ({
    expanded: {},
    ...n
  }),
  getDefaultOptions: (n) => ({
    onExpandedChange: en("expanded", n),
    paginateExpandedRows: !0
  }),
  createTable: (n) => {
    let i = !1, a = !1;
    n._autoResetExpanded = () => {
      var r, c;
      if (!i) {
        n._queue(() => {
          i = !0;
        });
        return;
      }
      if ((r = (c = n.options.autoResetAll) != null ? c : n.options.autoResetExpanded) != null ? r : !n.options.manualExpanding) {
        if (a) return;
        a = !0, n._queue(() => {
          n.resetExpanded(), a = !1;
        });
      }
    }, n.setExpanded = (r) => n.options.onExpandedChange == null ? void 0 : n.options.onExpandedChange(r), n.toggleAllRowsExpanded = (r) => {
      r ?? !n.getIsAllRowsExpanded() ? n.setExpanded(!0) : n.setExpanded({});
    }, n.resetExpanded = (r) => {
      var c, f;
      n.setExpanded(r ? {} : (c = (f = n.initialState) == null ? void 0 : f.expanded) != null ? c : {});
    }, n.getCanSomeRowsExpand = () => n.getPrePaginationRowModel().flatRows.some((r) => r.getCanExpand()), n.getToggleAllRowsExpandedHandler = () => (r) => {
      r.persist == null || r.persist(), n.toggleAllRowsExpanded();
    }, n.getIsSomeRowsExpanded = () => {
      const r = n.getState().expanded;
      return r === !0 || Object.values(r).some(Boolean);
    }, n.getIsAllRowsExpanded = () => {
      const r = n.getState().expanded;
      return typeof r == "boolean" ? r === !0 : !(!Object.keys(r).length || n.getRowModel().flatRows.some((c) => !c.getIsExpanded()));
    }, n.getExpandedDepth = () => {
      let r = 0;
      return (n.getState().expanded === !0 ? Object.keys(n.getRowModel().rowsById) : Object.keys(n.getState().expanded)).forEach((f) => {
        const d = f.split(".");
        r = Math.max(r, d.length);
      }), r;
    }, n.getPreExpandedRowModel = () => n.getSortedRowModel(), n.getExpandedRowModel = () => (!n._getExpandedRowModel && n.options.getExpandedRowModel && (n._getExpandedRowModel = n.options.getExpandedRowModel(n)), n.options.manualExpanding || !n._getExpandedRowModel ? n.getPreExpandedRowModel() : n._getExpandedRowModel());
  },
  createRow: (n, i) => {
    n.toggleExpanded = (a) => {
      i.setExpanded((r) => {
        var c;
        const f = r === !0 ? !0 : !!(r != null && r[n.id]);
        let d = {};
        if (r === !0 ? Object.keys(i.getRowModel().rowsById).forEach((g) => {
          d[g] = !0;
        }) : d = r, a = (c = a) != null ? c : !f, !f && a)
          return {
            ...d,
            [n.id]: !0
          };
        if (f && !a) {
          const {
            [n.id]: g,
            ...p
          } = d;
          return p;
        }
        return r;
      });
    }, n.getIsExpanded = () => {
      var a;
      const r = i.getState().expanded;
      return !!((a = i.options.getIsRowExpanded == null ? void 0 : i.options.getIsRowExpanded(n)) != null ? a : r === !0 || r != null && r[n.id]);
    }, n.getCanExpand = () => {
      var a, r, c;
      return (a = i.options.getRowCanExpand == null ? void 0 : i.options.getRowCanExpand(n)) != null ? a : ((r = i.options.enableExpanding) != null ? r : !0) && !!((c = n.subRows) != null && c.length);
    }, n.getIsAllParentsExpanded = () => {
      let a = !0, r = n;
      for (; a && r.parentId; )
        r = i.getRow(r.parentId, !0), a = r.getIsExpanded();
      return a;
    }, n.getToggleExpandedHandler = () => {
      const a = n.getCanExpand();
      return () => {
        a && n.toggleExpanded();
      };
    };
  }
}, kd = 0, Jd = 10, Nd = () => ({
  pageIndex: kd,
  pageSize: Jd
}), S_ = {
  getInitialState: (n) => ({
    ...n,
    pagination: {
      ...Nd(),
      ...n == null ? void 0 : n.pagination
    }
  }),
  getDefaultOptions: (n) => ({
    onPaginationChange: en("pagination", n)
  }),
  createTable: (n) => {
    let i = !1, a = !1;
    n._autoResetPageIndex = () => {
      var r, c;
      if (!i) {
        n._queue(() => {
          i = !0;
        });
        return;
      }
      if ((r = (c = n.options.autoResetAll) != null ? c : n.options.autoResetPageIndex) != null ? r : !n.options.manualPagination) {
        if (a) return;
        a = !0, n._queue(() => {
          n.resetPageIndex(), a = !1;
        });
      }
    }, n.setPagination = (r) => {
      const c = (f) => fi(r, f);
      return n.options.onPaginationChange == null ? void 0 : n.options.onPaginationChange(c);
    }, n.resetPagination = (r) => {
      var c;
      n.setPagination(r ? Nd() : (c = n.initialState.pagination) != null ? c : Nd());
    }, n.setPageIndex = (r) => {
      n.setPagination((c) => {
        let f = fi(r, c.pageIndex);
        const d = typeof n.options.pageCount > "u" || n.options.pageCount === -1 ? Number.MAX_SAFE_INTEGER : n.options.pageCount - 1;
        return f = Math.max(0, Math.min(f, d)), {
          ...c,
          pageIndex: f
        };
      });
    }, n.resetPageIndex = (r) => {
      var c, f;
      n.setPageIndex(r ? kd : (c = (f = n.initialState) == null || (f = f.pagination) == null ? void 0 : f.pageIndex) != null ? c : kd);
    }, n.resetPageSize = (r) => {
      var c, f;
      n.setPageSize(r ? Jd : (c = (f = n.initialState) == null || (f = f.pagination) == null ? void 0 : f.pageSize) != null ? c : Jd);
    }, n.setPageSize = (r) => {
      n.setPagination((c) => {
        const f = Math.max(1, fi(r, c.pageSize)), d = c.pageSize * c.pageIndex, g = Math.floor(d / f);
        return {
          ...c,
          pageIndex: g,
          pageSize: f
        };
      });
    }, n.setPageCount = (r) => n.setPagination((c) => {
      var f;
      let d = fi(r, (f = n.options.pageCount) != null ? f : -1);
      return typeof d == "number" && (d = Math.max(-1, d)), {
        ...c,
        pageCount: d
      };
    }), n.getPageOptions = me(() => [n.getPageCount()], (r) => {
      let c = [];
      return r && r > 0 && (c = [...new Array(r)].fill(null).map((f, d) => d)), c;
    }, ve(n.options, "debugTable")), n.getCanPreviousPage = () => n.getState().pagination.pageIndex > 0, n.getCanNextPage = () => {
      const {
        pageIndex: r
      } = n.getState().pagination, c = n.getPageCount();
      return c === -1 ? !0 : c === 0 ? !1 : r < c - 1;
    }, n.previousPage = () => n.setPageIndex((r) => r - 1), n.nextPage = () => n.setPageIndex((r) => r + 1), n.firstPage = () => n.setPageIndex(0), n.lastPage = () => n.setPageIndex(n.getPageCount() - 1), n.getPrePaginationRowModel = () => n.getExpandedRowModel(), n.getPaginationRowModel = () => (!n._getPaginationRowModel && n.options.getPaginationRowModel && (n._getPaginationRowModel = n.options.getPaginationRowModel(n)), n.options.manualPagination || !n._getPaginationRowModel ? n.getPrePaginationRowModel() : n._getPaginationRowModel()), n.getPageCount = () => {
      var r;
      return (r = n.options.pageCount) != null ? r : Math.ceil(n.getRowCount() / n.getState().pagination.pageSize);
    }, n.getRowCount = () => {
      var r;
      return (r = n.options.rowCount) != null ? r : n.getPrePaginationRowModel().rows.length;
    };
  }
}, Md = () => ({
  top: [],
  bottom: []
}), x_ = {
  getInitialState: (n) => ({
    rowPinning: Md(),
    ...n
  }),
  getDefaultOptions: (n) => ({
    onRowPinningChange: en("rowPinning", n)
  }),
  createRow: (n, i) => {
    n.pin = (a, r, c) => {
      const f = r ? n.getLeafRows().map((p) => {
        let {
          id: y
        } = p;
        return y;
      }) : [], d = c ? n.getParentRows().map((p) => {
        let {
          id: y
        } = p;
        return y;
      }) : [], g = /* @__PURE__ */ new Set([...d, n.id, ...f]);
      i.setRowPinning((p) => {
        var y, b;
        if (a === "bottom") {
          var v, S;
          return {
            top: ((v = p == null ? void 0 : p.top) != null ? v : []).filter((E) => !(g != null && g.has(E))),
            bottom: [...((S = p == null ? void 0 : p.bottom) != null ? S : []).filter((E) => !(g != null && g.has(E))), ...Array.from(g)]
          };
        }
        if (a === "top") {
          var w, _;
          return {
            top: [...((w = p == null ? void 0 : p.top) != null ? w : []).filter((E) => !(g != null && g.has(E))), ...Array.from(g)],
            bottom: ((_ = p == null ? void 0 : p.bottom) != null ? _ : []).filter((E) => !(g != null && g.has(E)))
          };
        }
        return {
          top: ((y = p == null ? void 0 : p.top) != null ? y : []).filter((E) => !(g != null && g.has(E))),
          bottom: ((b = p == null ? void 0 : p.bottom) != null ? b : []).filter((E) => !(g != null && g.has(E)))
        };
      });
    }, n.getCanPin = () => {
      var a;
      const {
        enableRowPinning: r,
        enablePinning: c
      } = i.options;
      return typeof r == "function" ? r(n) : (a = r ?? c) != null ? a : !0;
    }, n.getIsPinned = () => {
      const a = [n.id], {
        top: r,
        bottom: c
      } = i.getState().rowPinning, f = a.some((g) => r == null ? void 0 : r.includes(g)), d = a.some((g) => c == null ? void 0 : c.includes(g));
      return f ? "top" : d ? "bottom" : !1;
    }, n.getPinnedIndex = () => {
      var a, r;
      const c = n.getIsPinned();
      if (!c) return -1;
      const f = (a = c === "top" ? i.getTopRows() : i.getBottomRows()) == null ? void 0 : a.map((d) => {
        let {
          id: g
        } = d;
        return g;
      });
      return (r = f == null ? void 0 : f.indexOf(n.id)) != null ? r : -1;
    };
  },
  createTable: (n) => {
    n.setRowPinning = (i) => n.options.onRowPinningChange == null ? void 0 : n.options.onRowPinningChange(i), n.resetRowPinning = (i) => {
      var a, r;
      return n.setRowPinning(i ? Md() : (a = (r = n.initialState) == null ? void 0 : r.rowPinning) != null ? a : Md());
    }, n.getIsSomeRowsPinned = (i) => {
      var a;
      const r = n.getState().rowPinning;
      if (!i) {
        var c, f;
        return !!((c = r.top) != null && c.length || (f = r.bottom) != null && f.length);
      }
      return !!((a = r[i]) != null && a.length);
    }, n._getPinnedRows = (i, a, r) => {
      var c;
      return ((c = n.options.keepPinnedRows) == null || c ? (
        //get all rows that are pinned even if they would not be otherwise visible
        //account for expanded parent rows, but not pagination or filtering
        (a ?? []).map((d) => {
          const g = n.getRow(d, !0);
          return g.getIsAllParentsExpanded() ? g : null;
        })
      ) : (
        //else get only visible rows that are pinned
        (a ?? []).map((d) => i.find((g) => g.id === d))
      )).filter(Boolean).map((d) => ({
        ...d,
        position: r
      }));
    }, n.getTopRows = me(() => [n.getRowModel().rows, n.getState().rowPinning.top], (i, a) => n._getPinnedRows(i, a, "top"), ve(n.options, "debugRows")), n.getBottomRows = me(() => [n.getRowModel().rows, n.getState().rowPinning.bottom], (i, a) => n._getPinnedRows(i, a, "bottom"), ve(n.options, "debugRows")), n.getCenterRows = me(() => [n.getRowModel().rows, n.getState().rowPinning.top, n.getState().rowPinning.bottom], (i, a, r) => {
      const c = /* @__PURE__ */ new Set([...a ?? [], ...r ?? []]);
      return i.filter((f) => !c.has(f.id));
    }, ve(n.options, "debugRows"));
  }
}, b_ = {
  getInitialState: (n) => ({
    rowSelection: {},
    ...n
  }),
  getDefaultOptions: (n) => ({
    onRowSelectionChange: en("rowSelection", n),
    enableRowSelection: !0,
    enableMultiRowSelection: !0,
    enableSubRowSelection: !0
    // enableGroupingRowSelection: false,
    // isAdditiveSelectEvent: (e: unknown) => !!e.metaKey,
    // isInclusiveSelectEvent: (e: unknown) => !!e.shiftKey,
  }),
  createTable: (n) => {
    n.setRowSelection = (i) => n.options.onRowSelectionChange == null ? void 0 : n.options.onRowSelectionChange(i), n.resetRowSelection = (i) => {
      var a;
      return n.setRowSelection(i ? {} : (a = n.initialState.rowSelection) != null ? a : {});
    }, n.toggleAllRowsSelected = (i) => {
      n.setRowSelection((a) => {
        i = typeof i < "u" ? i : !n.getIsAllRowsSelected();
        const r = {
          ...a
        }, c = n.getPreGroupedRowModel().flatRows;
        return i ? c.forEach((f) => {
          f.getCanSelect() && (r[f.id] = !0);
        }) : c.forEach((f) => {
          delete r[f.id];
        }), r;
      });
    }, n.toggleAllPageRowsSelected = (i) => n.setRowSelection((a) => {
      const r = typeof i < "u" ? i : !n.getIsAllPageRowsSelected(), c = {
        ...a
      };
      return n.getRowModel().rows.forEach((f) => {
        Wd(c, f.id, r, !0, n);
      }), c;
    }), n.getPreSelectedRowModel = () => n.getCoreRowModel(), n.getSelectedRowModel = me(() => [n.getState().rowSelection, n.getCoreRowModel()], (i, a) => Object.keys(i).length ? zd(n, a) : {
      rows: [],
      flatRows: [],
      rowsById: {}
    }, ve(n.options, "debugTable")), n.getFilteredSelectedRowModel = me(() => [n.getState().rowSelection, n.getFilteredRowModel()], (i, a) => Object.keys(i).length ? zd(n, a) : {
      rows: [],
      flatRows: [],
      rowsById: {}
    }, ve(n.options, "debugTable")), n.getGroupedSelectedRowModel = me(() => [n.getState().rowSelection, n.getSortedRowModel()], (i, a) => Object.keys(i).length ? zd(n, a) : {
      rows: [],
      flatRows: [],
      rowsById: {}
    }, ve(n.options, "debugTable")), n.getIsAllRowsSelected = () => {
      const i = n.getFilteredRowModel().flatRows, {
        rowSelection: a
      } = n.getState();
      let r = !!(i.length && Object.keys(a).length);
      return r && i.some((c) => c.getCanSelect() && !a[c.id]) && (r = !1), r;
    }, n.getIsAllPageRowsSelected = () => {
      const i = n.getPaginationRowModel().flatRows.filter((c) => c.getCanSelect()), {
        rowSelection: a
      } = n.getState();
      let r = !!i.length;
      return r && i.some((c) => !a[c.id]) && (r = !1), r;
    }, n.getIsSomeRowsSelected = () => {
      var i;
      const a = Object.keys((i = n.getState().rowSelection) != null ? i : {}).length;
      return a > 0 && a < n.getFilteredRowModel().flatRows.length;
    }, n.getIsSomePageRowsSelected = () => {
      const i = n.getPaginationRowModel().flatRows;
      return n.getIsAllPageRowsSelected() ? !1 : i.filter((a) => a.getCanSelect()).some((a) => a.getIsSelected() || a.getIsSomeSelected());
    }, n.getToggleAllRowsSelectedHandler = () => (i) => {
      n.toggleAllRowsSelected(i.target.checked);
    }, n.getToggleAllPageRowsSelectedHandler = () => (i) => {
      n.toggleAllPageRowsSelected(i.target.checked);
    };
  },
  createRow: (n, i) => {
    n.toggleSelected = (a, r) => {
      const c = n.getIsSelected();
      i.setRowSelection((f) => {
        var d;
        if (a = typeof a < "u" ? a : !c, n.getCanSelect() && c === a)
          return f;
        const g = {
          ...f
        };
        return Wd(g, n.id, a, (d = r == null ? void 0 : r.selectChildren) != null ? d : !0, i), g;
      });
    }, n.getIsSelected = () => {
      const {
        rowSelection: a
      } = i.getState();
      return Og(n, a);
    }, n.getIsSomeSelected = () => {
      const {
        rowSelection: a
      } = i.getState();
      return eg(n, a) === "some";
    }, n.getIsAllSubRowsSelected = () => {
      const {
        rowSelection: a
      } = i.getState();
      return eg(n, a) === "all";
    }, n.getCanSelect = () => {
      var a;
      return typeof i.options.enableRowSelection == "function" ? i.options.enableRowSelection(n) : (a = i.options.enableRowSelection) != null ? a : !0;
    }, n.getCanSelectSubRows = () => {
      var a;
      return typeof i.options.enableSubRowSelection == "function" ? i.options.enableSubRowSelection(n) : (a = i.options.enableSubRowSelection) != null ? a : !0;
    }, n.getCanMultiSelect = () => {
      var a;
      return typeof i.options.enableMultiRowSelection == "function" ? i.options.enableMultiRowSelection(n) : (a = i.options.enableMultiRowSelection) != null ? a : !0;
    }, n.getToggleSelectedHandler = () => {
      const a = n.getCanSelect();
      return (r) => {
        var c;
        a && n.toggleSelected((c = r.target) == null ? void 0 : c.checked);
      };
    };
  }
}, Wd = (n, i, a, r, c) => {
  var f;
  const d = c.getRow(i, !0);
  a ? (d.getCanMultiSelect() || Object.keys(n).forEach((g) => delete n[g]), d.getCanSelect() && (n[i] = !0)) : delete n[i], r && (f = d.subRows) != null && f.length && d.getCanSelectSubRows() && d.subRows.forEach((g) => Wd(n, g.id, a, r, c));
};
function zd(n, i) {
  const a = n.getState().rowSelection, r = [], c = {}, f = function(d, g) {
    return d.map((p) => {
      var y;
      const b = Og(p, a);
      if (b && (r.push(p), c[p.id] = p), (y = p.subRows) != null && y.length && (p = {
        ...p,
        subRows: f(p.subRows)
      }), b)
        return p;
    }).filter(Boolean);
  };
  return {
    rows: f(i.rows),
    flatRows: r,
    rowsById: c
  };
}
function Og(n, i) {
  var a;
  return (a = i[n.id]) != null ? a : !1;
}
function eg(n, i, a) {
  var r;
  if (!((r = n.subRows) != null && r.length)) return !1;
  let c = !0, f = !1;
  return n.subRows.forEach((d) => {
    if (!(f && !c) && (d.getCanSelect() && (Og(d, i) ? f = !0 : c = !1), d.subRows && d.subRows.length)) {
      const g = eg(d, i);
      g === "all" ? f = !0 : (g === "some" && (f = !0), c = !1);
    }
  }), c ? "all" : f ? "some" : !1;
}
const tg = /([0-9]+)/gm, C_ = (n, i, a) => mS(gi(n.getValue(a)).toLowerCase(), gi(i.getValue(a)).toLowerCase()), w_ = (n, i, a) => mS(gi(n.getValue(a)), gi(i.getValue(a))), E_ = (n, i, a) => Ag(gi(n.getValue(a)).toLowerCase(), gi(i.getValue(a)).toLowerCase()), __ = (n, i, a) => Ag(gi(n.getValue(a)), gi(i.getValue(a))), R_ = (n, i, a) => {
  const r = n.getValue(a), c = i.getValue(a);
  return r > c ? 1 : r < c ? -1 : 0;
}, T_ = (n, i, a) => Ag(n.getValue(a), i.getValue(a));
function Ag(n, i) {
  return n === i ? 0 : n > i ? 1 : -1;
}
function gi(n) {
  return typeof n == "number" ? isNaN(n) || n === 1 / 0 || n === -1 / 0 ? "" : String(n) : typeof n == "string" ? n : "";
}
function mS(n, i) {
  const a = n.split(tg).filter(Boolean), r = i.split(tg).filter(Boolean);
  for (; a.length && r.length; ) {
    const c = a.shift(), f = r.shift(), d = parseInt(c, 10), g = parseInt(f, 10), p = [d, g].sort();
    if (isNaN(p[0])) {
      if (c > f)
        return 1;
      if (f > c)
        return -1;
      continue;
    }
    if (isNaN(p[1]))
      return isNaN(d) ? -1 : 1;
    if (d > g)
      return 1;
    if (g > d)
      return -1;
  }
  return a.length - r.length;
}
const tr = {
  alphanumeric: C_,
  alphanumericCaseSensitive: w_,
  text: E_,
  textCaseSensitive: __,
  datetime: R_,
  basic: T_
}, O_ = {
  getInitialState: (n) => ({
    sorting: [],
    ...n
  }),
  getDefaultColumnDef: () => ({
    sortingFn: "auto",
    sortUndefined: 1
  }),
  getDefaultOptions: (n) => ({
    onSortingChange: en("sorting", n),
    isMultiSortEvent: (i) => i.shiftKey
  }),
  createColumn: (n, i) => {
    n.getAutoSortingFn = () => {
      const a = i.getFilteredRowModel().flatRows.slice(10);
      let r = !1;
      for (const c of a) {
        const f = c == null ? void 0 : c.getValue(n.id);
        if (Object.prototype.toString.call(f) === "[object Date]")
          return tr.datetime;
        if (typeof f == "string" && (r = !0, f.split(tg).length > 1))
          return tr.alphanumeric;
      }
      return r ? tr.text : tr.basic;
    }, n.getAutoSortDir = () => {
      const a = i.getFilteredRowModel().flatRows[0];
      return typeof (a == null ? void 0 : a.getValue(n.id)) == "string" ? "asc" : "desc";
    }, n.getSortingFn = () => {
      var a, r;
      if (!n)
        throw new Error();
      return pc(n.columnDef.sortingFn) ? n.columnDef.sortingFn : n.columnDef.sortingFn === "auto" ? n.getAutoSortingFn() : (a = (r = i.options.sortingFns) == null ? void 0 : r[n.columnDef.sortingFn]) != null ? a : tr[n.columnDef.sortingFn];
    }, n.toggleSorting = (a, r) => {
      const c = n.getNextSortingOrder(), f = typeof a < "u" && a !== null;
      i.setSorting((d) => {
        const g = d == null ? void 0 : d.find((w) => w.id === n.id), p = d == null ? void 0 : d.findIndex((w) => w.id === n.id);
        let y = [], b, v = f ? a : c === "desc";
        if (d != null && d.length && n.getCanMultiSort() && r ? g ? b = "toggle" : b = "add" : d != null && d.length && p !== d.length - 1 ? b = "replace" : g ? b = "toggle" : b = "replace", b === "toggle" && (f || c || (b = "remove")), b === "add") {
          var S;
          y = [...d, {
            id: n.id,
            desc: v
          }], y.splice(0, y.length - ((S = i.options.maxMultiSortColCount) != null ? S : Number.MAX_SAFE_INTEGER));
        } else b === "toggle" ? y = d.map((w) => w.id === n.id ? {
          ...w,
          desc: v
        } : w) : b === "remove" ? y = d.filter((w) => w.id !== n.id) : y = [{
          id: n.id,
          desc: v
        }];
        return y;
      });
    }, n.getFirstSortDir = () => {
      var a, r;
      return ((a = (r = n.columnDef.sortDescFirst) != null ? r : i.options.sortDescFirst) != null ? a : n.getAutoSortDir() === "desc") ? "desc" : "asc";
    }, n.getNextSortingOrder = (a) => {
      var r, c;
      const f = n.getFirstSortDir(), d = n.getIsSorted();
      return d ? d !== f && ((r = i.options.enableSortingRemoval) == null || r) && // If enableSortRemove, enable in general
      (!(a && (c = i.options.enableMultiRemove) != null) || c) ? !1 : d === "desc" ? "asc" : "desc" : f;
    }, n.getCanSort = () => {
      var a, r;
      return ((a = n.columnDef.enableSorting) != null ? a : !0) && ((r = i.options.enableSorting) != null ? r : !0) && !!n.accessorFn;
    }, n.getCanMultiSort = () => {
      var a, r;
      return (a = (r = n.columnDef.enableMultiSort) != null ? r : i.options.enableMultiSort) != null ? a : !!n.accessorFn;
    }, n.getIsSorted = () => {
      var a;
      const r = (a = i.getState().sorting) == null ? void 0 : a.find((c) => c.id === n.id);
      return r ? r.desc ? "desc" : "asc" : !1;
    }, n.getSortIndex = () => {
      var a, r;
      return (a = (r = i.getState().sorting) == null ? void 0 : r.findIndex((c) => c.id === n.id)) != null ? a : -1;
    }, n.clearSorting = () => {
      i.setSorting((a) => a != null && a.length ? a.filter((r) => r.id !== n.id) : []);
    }, n.getToggleSortingHandler = () => {
      const a = n.getCanSort();
      return (r) => {
        a && (r.persist == null || r.persist(), n.toggleSorting == null || n.toggleSorting(void 0, n.getCanMultiSort() ? i.options.isMultiSortEvent == null ? void 0 : i.options.isMultiSortEvent(r) : !1));
      };
    };
  },
  createTable: (n) => {
    n.setSorting = (i) => n.options.onSortingChange == null ? void 0 : n.options.onSortingChange(i), n.resetSorting = (i) => {
      var a, r;
      n.setSorting(i ? [] : (a = (r = n.initialState) == null ? void 0 : r.sorting) != null ? a : []);
    }, n.getPreSortedRowModel = () => n.getGroupedRowModel(), n.getSortedRowModel = () => (!n._getSortedRowModel && n.options.getSortedRowModel && (n._getSortedRowModel = n.options.getSortedRowModel(n)), n.options.manualSorting || !n._getSortedRowModel ? n.getPreSortedRowModel() : n._getSortedRowModel());
  }
}, A_ = [
  QE,
  m_,
  s_,
  f_,
  kE,
  JE,
  v_,
  //depends on ColumnFaceting
  h_,
  //depends on ColumnFiltering
  O_,
  u_,
  //depends on RowSorting
  y_,
  S_,
  x_,
  b_,
  g_
];
function D_(n) {
  var i, a;
  const r = [...A_, ...(i = n._features) != null ? i : []];
  let c = {
    _features: r
  };
  const f = c._features.reduce((S, w) => Object.assign(S, w.getDefaultOptions == null ? void 0 : w.getDefaultOptions(c)), {}), d = (S) => c.options.mergeOptions ? c.options.mergeOptions(f, S) : {
    ...f,
    ...S
  };
  let p = {
    ...{},
    ...(a = n.initialState) != null ? a : {}
  };
  c._features.forEach((S) => {
    var w;
    p = (w = S.getInitialState == null ? void 0 : S.getInitialState(p)) != null ? w : p;
  });
  const y = [];
  let b = !1;
  const v = {
    _features: r,
    options: {
      ...f,
      ...n
    },
    initialState: p,
    _queue: (S) => {
      y.push(S), b || (b = !0, Promise.resolve().then(() => {
        for (; y.length; )
          y.shift()();
        b = !1;
      }).catch((w) => setTimeout(() => {
        throw w;
      })));
    },
    reset: () => {
      c.setState(c.initialState);
    },
    setOptions: (S) => {
      const w = fi(S, c.options);
      c.options = d(w);
    },
    getState: () => c.options.state,
    setState: (S) => {
      c.options.onStateChange == null || c.options.onStateChange(S);
    },
    _getRowId: (S, w, _) => {
      var E;
      return (E = c.options.getRowId == null ? void 0 : c.options.getRowId(S, w, _)) != null ? E : `${_ ? [_.id, w].join(".") : w}`;
    },
    getCoreRowModel: () => (c._getCoreRowModel || (c._getCoreRowModel = c.options.getCoreRowModel(c)), c._getCoreRowModel()),
    // The final calls start at the bottom of the model,
    // expanded rows, which then work their way up
    getRowModel: () => c.getPaginationRowModel(),
    //in next version, we should just pass in the row model as the optional 2nd arg
    getRow: (S, w) => {
      let _ = (w ? c.getPrePaginationRowModel() : c.getRowModel()).rowsById[S];
      if (!_ && (_ = c.getCoreRowModel().rowsById[S], !_))
        throw new Error();
      return _;
    },
    _getDefaultColumnDef: me(() => [c.options.defaultColumn], (S) => {
      var w;
      return S = (w = S) != null ? w : {}, {
        header: (_) => {
          const E = _.header.column.columnDef;
          return E.accessorKey ? E.accessorKey : E.accessorFn ? E.id : null;
        },
        // footer: props => props.header.column.id,
        cell: (_) => {
          var E, R;
          return (E = (R = _.renderValue()) == null || R.toString == null ? void 0 : R.toString()) != null ? E : null;
        },
        ...c._features.reduce((_, E) => Object.assign(_, E.getDefaultColumnDef == null ? void 0 : E.getDefaultColumnDef()), {}),
        ...S
      };
    }, ve(n, "debugColumns")),
    _getColumnDefs: () => c.options.columns,
    getAllColumns: me(() => [c._getColumnDefs()], (S) => {
      const w = function(_, E, R) {
        return R === void 0 && (R = 0), _.map((T) => {
          const B = KE(c, T, R, E), U = T;
          return B.columns = U.columns ? w(U.columns, B, R + 1) : [], B;
        });
      };
      return w(S);
    }, ve(n, "debugColumns")),
    getAllFlatColumns: me(() => [c.getAllColumns()], (S) => S.flatMap((w) => w.getFlatColumns()), ve(n, "debugColumns")),
    _getAllFlatColumnsById: me(() => [c.getAllFlatColumns()], (S) => S.reduce((w, _) => (w[_.id] = _, w), {}), ve(n, "debugColumns")),
    getAllLeafColumns: me(() => [c.getAllColumns(), c._getOrderColumnsFn()], (S, w) => {
      let _ = S.flatMap((E) => E.getLeafColumns());
      return w(_);
    }, ve(n, "debugColumns")),
    getColumn: (S) => c._getAllFlatColumnsById()[S]
  };
  Object.assign(c, v);
  for (let S = 0; S < c._features.length; S++) {
    const w = c._features[S];
    w == null || w.createTable == null || w.createTable(c);
  }
  return c;
}
function N_() {
  return (n) => me(() => [n.options.data], (i) => {
    const a = {
      rows: [],
      flatRows: [],
      rowsById: {}
    }, r = function(c, f, d) {
      f === void 0 && (f = 0);
      const g = [];
      for (let y = 0; y < c.length; y++) {
        const b = ZE(n, n._getRowId(c[y], y, d), c[y], y, f, void 0, d == null ? void 0 : d.id);
        if (a.flatRows.push(b), a.rowsById[b.id] = b, g.push(b), n.options.getSubRows) {
          var p;
          b.originalSubRows = n.options.getSubRows(c[y], y), (p = b.originalSubRows) != null && p.length && (b.subRows = r(b.originalSubRows, f + 1, b));
        }
      }
      return g;
    };
    return a.rows = r(i), a;
  }, ve(n.options, "debugTable", "getRowModel", () => n._autoResetPageIndex()));
}
/**
   * react-table
   *
   * Copyright (c) TanStack
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE.md file in the root directory of this source tree.
   *
   * @license MIT
   */
function u0(n, i) {
  return n ? M_(n) ? /* @__PURE__ */ h.createElement(n, i) : n : null;
}
function M_(n) {
  return z_(n) || typeof n == "function" || j_(n);
}
function z_(n) {
  return typeof n == "function" && (() => {
    const i = Object.getPrototypeOf(n);
    return i.prototype && i.prototype.isReactComponent;
  })();
}
function j_(n) {
  return typeof n == "object" && typeof n.$$typeof == "symbol" && ["react.memo", "react.forward_ref"].includes(n.$$typeof.description);
}
function L_(n) {
  const i = {
    state: {},
    // Dummy state
    onStateChange: () => {
    },
    // noop
    renderFallbackValue: null,
    ...n
  }, [a] = h.useState(() => ({
    current: D_(i)
  })), [r, c] = h.useState(() => a.current.initialState);
  return a.current.setOptions((f) => ({
    ...f,
    ...n,
    state: {
      ...r,
      ...n.state
    },
    // Similarly, we'll maintain both our internal state and any user-provided
    // state.
    onStateChange: (d) => {
      c(d), n.onStateChange == null || n.onStateChange(d);
    }
  })), a.current;
}
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const H_ = (n) => n.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase(), vS = (...n) => n.filter((i, a, r) => !!i && i.trim() !== "" && r.indexOf(i) === a).join(" ").trim();
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
var U_ = {
  xmlns: "http://www.w3.org/2000/svg",
  width: 24,
  height: 24,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2,
  strokeLinecap: "round",
  strokeLinejoin: "round"
};
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const $_ = h.forwardRef(
  ({
    color: n = "currentColor",
    size: i = 24,
    strokeWidth: a = 2,
    absoluteStrokeWidth: r,
    className: c = "",
    children: f,
    iconNode: d,
    ...g
  }, p) => h.createElement(
    "svg",
    {
      ref: p,
      ...U_,
      width: i,
      height: i,
      stroke: n,
      strokeWidth: r ? Number(a) * 24 / Number(i) : a,
      className: vS("lucide", c),
      ...g
    },
    [
      ...d.map(([y, b]) => h.createElement(y, b)),
      ...Array.isArray(f) ? f : [f]
    ]
  )
);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Ol = (n, i) => {
  const a = h.forwardRef(
    ({ className: r, ...c }, f) => h.createElement($_, {
      ref: f,
      iconNode: i,
      className: vS(`lucide-${H_(n)}`, r),
      ...c
    })
  );
  return a.displayName = `${n}`, a;
};
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const V_ = Ol("Check", [["path", { d: "M20 6 9 17l-5-5", key: "1gmf2c" }]]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const P_ = Ol("ChevronDown", [
  ["path", { d: "m6 9 6 6 6-6", key: "qrunsl" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const B_ = Ol("CircleCheck", [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["path", { d: "m9 12 2 2 4-4", key: "dzmm74" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const hS = Ol("Plus", [
  ["path", { d: "M5 12h14", key: "1ays0h" }],
  ["path", { d: "M12 5v14", key: "s699le" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const I_ = Ol("RefreshCw", [
  ["path", { d: "M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8", key: "v9h5vc" }],
  ["path", { d: "M21 3v5h-5", key: "1q7to0" }],
  ["path", { d: "M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16", key: "3uifl3" }],
  ["path", { d: "M8 16H3v5", key: "1cv678" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const G_ = Ol("Search", [
  ["circle", { cx: "11", cy: "11", r: "8", key: "4ej97u" }],
  ["path", { d: "m21 21-4.3-4.3", key: "1qie3q" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const c0 = Ol("ShieldCheck", [
  [
    "path",
    {
      d: "M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",
      key: "oel41y"
    }
  ],
  ["path", { d: "m9 12 2 2 4-4", key: "dzmm74" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const yS = Ol("TriangleAlert", [
  [
    "path",
    {
      d: "m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3",
      key: "wmoenq"
    }
  ],
  ["path", { d: "M12 9v4", key: "juzpu7" }],
  ["path", { d: "M12 17h.01", key: "p32p05" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const q_ = Ol("X", [
  ["path", { d: "M18 6 6 18", key: "1bl5f8" }],
  ["path", { d: "m6 6 12 12", key: "d8bk6v" }]
]);
function F_(n, i) {
  const a = h.createContext(i), r = (f) => {
    const { children: d, ...g } = f, p = h.useMemo(() => g, Object.values(g));
    return /* @__PURE__ */ x.jsx(a.Provider, { value: p, children: d });
  };
  r.displayName = n + "Provider";
  function c(f) {
    const d = h.useContext(a);
    if (d) return d;
    if (i !== void 0) return i;
    throw new Error(`\`${f}\` must be used within \`${n}\``);
  }
  return [r, c];
}
function SS(n, i = []) {
  let a = [];
  function r(f, d) {
    const g = h.createContext(d), p = a.length;
    a = [...a, d];
    const y = (v) => {
      var T;
      const { scope: S, children: w, ..._ } = v, E = ((T = S == null ? void 0 : S[n]) == null ? void 0 : T[p]) || g, R = h.useMemo(() => _, Object.values(_));
      return /* @__PURE__ */ x.jsx(E.Provider, { value: R, children: w });
    };
    y.displayName = f + "Provider";
    function b(v, S) {
      var E;
      const w = ((E = S == null ? void 0 : S[n]) == null ? void 0 : E[p]) || g, _ = h.useContext(w);
      if (_) return _;
      if (d !== void 0) return d;
      throw new Error(`\`${v}\` must be used within \`${f}\``);
    }
    return [y, b];
  }
  const c = () => {
    const f = a.map((d) => h.createContext(d));
    return function(g) {
      const p = (g == null ? void 0 : g[n]) || f;
      return h.useMemo(
        () => ({ [`__scope${n}`]: { ...g, [n]: p } }),
        [g, p]
      );
    };
  };
  return c.scopeName = n, [r, Y_(c, ...i)];
}
function Y_(...n) {
  const i = n[0];
  if (n.length === 1) return i;
  const a = () => {
    const r = n.map((c) => ({
      useScope: c(),
      scopeName: c.scopeName
    }));
    return function(f) {
      const d = r.reduce((g, { useScope: p, scopeName: y }) => {
        const v = p(f)[`__scope${y}`];
        return { ...g, ...v };
      }, {});
      return h.useMemo(() => ({ [`__scope${i.scopeName}`]: d }), [d]);
    };
  };
  return a.scopeName = i.scopeName, a;
}
function s0(n, i) {
  if (typeof n == "function")
    return n(i);
  n != null && (n.current = i);
}
function xS(...n) {
  return (i) => {
    let a = !1;
    const r = n.map((c) => {
      const f = s0(c, i);
      return !a && typeof f == "function" && (a = !0), f;
    });
    if (a)
      return () => {
        for (let c = 0; c < r.length; c++) {
          const f = r[c];
          typeof f == "function" ? f() : s0(n[c], null);
        }
      };
  };
}
function Al(...n) {
  return h.useCallback(xS(...n), n);
}
function bl(n, i, { checkForDefaultPrevented: a = !0 } = {}) {
  return function(c) {
    if (n == null || n(c), a === !1 || !c.defaultPrevented)
      return i == null ? void 0 : i(c);
  };
}
var rc = globalThis != null && globalThis.document ? h.useLayoutEffect : () => {
}, X_ = Pt[" useId ".trim().toString()] || (() => {
}), K_ = 0;
function jd(n) {
  const [i, a] = h.useState(X_());
  return rc(() => {
    a((r) => r ?? String(K_++));
  }, [n]), n || (i ? `radix-${i}` : "");
}
function ea(n) {
  const i = h.useRef(n);
  return h.useEffect(() => {
    i.current = n;
  }), h.useMemo(() => (...a) => {
    var r;
    return (r = i.current) == null ? void 0 : r.call(i, ...a);
  }, []);
}
function Q_({
  prop: n,
  defaultProp: i,
  onChange: a = () => {
  }
}) {
  const [r, c] = Z_({ defaultProp: i, onChange: a }), f = n !== void 0, d = f ? n : r, g = ea(a), p = h.useCallback(
    (y) => {
      if (f) {
        const v = typeof y == "function" ? y(n) : y;
        v !== n && g(v);
      } else
        c(y);
    },
    [f, n, c, g]
  );
  return [d, p];
}
function Z_({
  defaultProp: n,
  onChange: i
}) {
  const a = h.useState(n), [r] = a, c = h.useRef(r), f = ea(i);
  return h.useEffect(() => {
    c.current !== r && (f(r), c.current = r);
  }, [r, c, f]), a;
}
var yn = aS();
const k_ = /* @__PURE__ */ oS(yn);
// @__NO_SIDE_EFFECTS__
function bS(n) {
  const i = /* @__PURE__ */ J_(n), a = h.forwardRef((r, c) => {
    const { children: f, ...d } = r, g = h.Children.toArray(f), p = g.find(eR);
    if (p) {
      const y = p.props.children, b = g.map((v) => v === p ? h.Children.count(y) > 1 ? h.Children.only(null) : h.isValidElement(y) ? y.props.children : null : v);
      return /* @__PURE__ */ x.jsx(i, { ...d, ref: c, children: h.isValidElement(y) ? h.cloneElement(y, void 0, b) : null });
    }
    return /* @__PURE__ */ x.jsx(i, { ...d, ref: c, children: f });
  });
  return a.displayName = `${n}.Slot`, a;
}
// @__NO_SIDE_EFFECTS__
function J_(n) {
  const i = h.forwardRef((a, r) => {
    const { children: c, ...f } = a;
    if (h.isValidElement(c)) {
      const d = nR(c), g = tR(f, c.props);
      return c.type !== h.Fragment && (g.ref = r ? xS(r, d) : d), h.cloneElement(c, g);
    }
    return h.Children.count(c) > 1 ? h.Children.only(null) : null;
  });
  return i.displayName = `${n}.SlotClone`, i;
}
var CS = Symbol("radix.slottable");
// @__NO_SIDE_EFFECTS__
function W_(n) {
  const i = ({ children: a }) => /* @__PURE__ */ x.jsx(x.Fragment, { children: a });
  return i.displayName = `${n}.Slottable`, i.__radixId = CS, i;
}
function eR(n) {
  return h.isValidElement(n) && typeof n.type == "function" && "__radixId" in n.type && n.type.__radixId === CS;
}
function tR(n, i) {
  const a = { ...i };
  for (const r in i) {
    const c = n[r], f = i[r];
    /^on[A-Z]/.test(r) ? c && f ? a[r] = (...g) => {
      f(...g), c(...g);
    } : c && (a[r] = c) : r === "style" ? a[r] = { ...c, ...f } : r === "className" && (a[r] = [c, f].filter(Boolean).join(" "));
  }
  return { ...n, ...a };
}
function nR(n) {
  var r, c;
  let i = (r = Object.getOwnPropertyDescriptor(n.props, "ref")) == null ? void 0 : r.get, a = i && "isReactWarning" in i && i.isReactWarning;
  return a ? n.ref : (i = (c = Object.getOwnPropertyDescriptor(n, "ref")) == null ? void 0 : c.get, a = i && "isReactWarning" in i && i.isReactWarning, a ? n.props.ref : n.props.ref || n.ref);
}
var lR = [
  "a",
  "button",
  "div",
  "form",
  "h2",
  "h3",
  "img",
  "input",
  "label",
  "li",
  "nav",
  "ol",
  "p",
  "span",
  "svg",
  "ul"
], Dl = lR.reduce((n, i) => {
  const a = /* @__PURE__ */ bS(`Primitive.${i}`), r = h.forwardRef((c, f) => {
    const { asChild: d, ...g } = c, p = d ? a : i;
    return typeof window < "u" && (window[Symbol.for("radix-ui")] = !0), /* @__PURE__ */ x.jsx(p, { ...g, ref: f });
  });
  return r.displayName = `Primitive.${i}`, { ...n, [i]: r };
}, {});
function iR(n, i) {
  n && yn.flushSync(() => n.dispatchEvent(i));
}
function oR(n) {
  const i = h.useRef(n);
  return h.useEffect(() => {
    i.current = n;
  }), h.useMemo(() => (...a) => {
    var r;
    return (r = i.current) == null ? void 0 : r.call(i, ...a);
  }, []);
}
function aR(n, i = globalThis == null ? void 0 : globalThis.document) {
  const a = oR(n);
  h.useEffect(() => {
    const r = (c) => {
      c.key === "Escape" && a(c);
    };
    return i.addEventListener("keydown", r, { capture: !0 }), () => i.removeEventListener("keydown", r, { capture: !0 });
  }, [a, i]);
}
var rR = "DismissableLayer", ng = "dismissableLayer.update", uR = "dismissableLayer.pointerDownOutside", cR = "dismissableLayer.focusOutside", f0, wS = h.createContext({
  layers: /* @__PURE__ */ new Set(),
  layersWithOutsidePointerEventsDisabled: /* @__PURE__ */ new Set(),
  branches: /* @__PURE__ */ new Set()
}), ES = h.forwardRef(
  (n, i) => {
    const {
      disableOutsidePointerEvents: a = !1,
      onEscapeKeyDown: r,
      onPointerDownOutside: c,
      onFocusOutside: f,
      onInteractOutside: d,
      onDismiss: g,
      ...p
    } = n, y = h.useContext(wS), [b, v] = h.useState(null), S = (b == null ? void 0 : b.ownerDocument) ?? (globalThis == null ? void 0 : globalThis.document), [, w] = h.useState({}), _ = Al(i, (H) => v(H)), E = Array.from(y.layers), [R] = [...y.layersWithOutsidePointerEventsDisabled].slice(-1), T = E.indexOf(R), B = b ? E.indexOf(b) : -1, U = y.layersWithOutsidePointerEventsDisabled.size > 0, z = B >= T, M = dR((H) => {
      const G = H.target, k = [...y.branches].some((J) => J.contains(G));
      !z || k || (c == null || c(H), d == null || d(H), H.defaultPrevented || g == null || g());
    }, S), $ = gR((H) => {
      const G = H.target;
      [...y.branches].some((J) => J.contains(G)) || (f == null || f(H), d == null || d(H), H.defaultPrevented || g == null || g());
    }, S);
    return aR((H) => {
      B === y.layers.size - 1 && (r == null || r(H), !H.defaultPrevented && g && (H.preventDefault(), g()));
    }, S), h.useEffect(() => {
      if (b)
        return a && (y.layersWithOutsidePointerEventsDisabled.size === 0 && (f0 = S.body.style.pointerEvents, S.body.style.pointerEvents = "none"), y.layersWithOutsidePointerEventsDisabled.add(b)), y.layers.add(b), d0(), () => {
          a && y.layersWithOutsidePointerEventsDisabled.size === 1 && (S.body.style.pointerEvents = f0);
        };
    }, [b, S, a, y]), h.useEffect(() => () => {
      b && (y.layers.delete(b), y.layersWithOutsidePointerEventsDisabled.delete(b), d0());
    }, [b, y]), h.useEffect(() => {
      const H = () => w({});
      return document.addEventListener(ng, H), () => document.removeEventListener(ng, H);
    }, []), /* @__PURE__ */ x.jsx(
      Dl.div,
      {
        ...p,
        ref: _,
        style: {
          pointerEvents: U ? z ? "auto" : "none" : void 0,
          ...n.style
        },
        onFocusCapture: bl(n.onFocusCapture, $.onFocusCapture),
        onBlurCapture: bl(n.onBlurCapture, $.onBlurCapture),
        onPointerDownCapture: bl(
          n.onPointerDownCapture,
          M.onPointerDownCapture
        )
      }
    );
  }
);
ES.displayName = rR;
var sR = "DismissableLayerBranch", fR = h.forwardRef((n, i) => {
  const a = h.useContext(wS), r = h.useRef(null), c = Al(i, r);
  return h.useEffect(() => {
    const f = r.current;
    if (f)
      return a.branches.add(f), () => {
        a.branches.delete(f);
      };
  }, [a.branches]), /* @__PURE__ */ x.jsx(Dl.div, { ...n, ref: c });
});
fR.displayName = sR;
function dR(n, i = globalThis == null ? void 0 : globalThis.document) {
  const a = ea(n), r = h.useRef(!1), c = h.useRef(() => {
  });
  return h.useEffect(() => {
    const f = (g) => {
      if (g.target && !r.current) {
        let p = function() {
          _S(
            uR,
            a,
            y,
            { discrete: !0 }
          );
        };
        const y = { originalEvent: g };
        g.pointerType === "touch" ? (i.removeEventListener("click", c.current), c.current = p, i.addEventListener("click", c.current, { once: !0 })) : p();
      } else
        i.removeEventListener("click", c.current);
      r.current = !1;
    }, d = window.setTimeout(() => {
      i.addEventListener("pointerdown", f);
    }, 0);
    return () => {
      window.clearTimeout(d), i.removeEventListener("pointerdown", f), i.removeEventListener("click", c.current);
    };
  }, [i, a]), {
    // ensures we check React component tree (not just DOM tree)
    onPointerDownCapture: () => r.current = !0
  };
}
function gR(n, i = globalThis == null ? void 0 : globalThis.document) {
  const a = ea(n), r = h.useRef(!1);
  return h.useEffect(() => {
    const c = (f) => {
      f.target && !r.current && _S(cR, a, { originalEvent: f }, {
        discrete: !1
      });
    };
    return i.addEventListener("focusin", c), () => i.removeEventListener("focusin", c);
  }, [i, a]), {
    onFocusCapture: () => r.current = !0,
    onBlurCapture: () => r.current = !1
  };
}
function d0() {
  const n = new CustomEvent(ng);
  document.dispatchEvent(n);
}
function _S(n, i, a, { discrete: r }) {
  const c = a.originalEvent.target, f = new CustomEvent(n, { bubbles: !1, cancelable: !0, detail: a });
  i && c.addEventListener(n, i, { once: !0 }), r ? iR(c, f) : c.dispatchEvent(f);
}
var Ld = "focusScope.autoFocusOnMount", Hd = "focusScope.autoFocusOnUnmount", g0 = { bubbles: !1, cancelable: !0 }, pR = "FocusScope", RS = h.forwardRef((n, i) => {
  const {
    loop: a = !1,
    trapped: r = !1,
    onMountAutoFocus: c,
    onUnmountAutoFocus: f,
    ...d
  } = n, [g, p] = h.useState(null), y = ea(c), b = ea(f), v = h.useRef(null), S = Al(i, (E) => p(E)), w = h.useRef({
    paused: !1,
    pause() {
      this.paused = !0;
    },
    resume() {
      this.paused = !1;
    }
  }).current;
  h.useEffect(() => {
    if (r) {
      let E = function(U) {
        if (w.paused || !g) return;
        const z = U.target;
        g.contains(z) ? v.current = z : si(v.current, { select: !0 });
      }, R = function(U) {
        if (w.paused || !g) return;
        const z = U.relatedTarget;
        z !== null && (g.contains(z) || si(v.current, { select: !0 }));
      }, T = function(U) {
        if (document.activeElement === document.body)
          for (const M of U)
            M.removedNodes.length > 0 && si(g);
      };
      document.addEventListener("focusin", E), document.addEventListener("focusout", R);
      const B = new MutationObserver(T);
      return g && B.observe(g, { childList: !0, subtree: !0 }), () => {
        document.removeEventListener("focusin", E), document.removeEventListener("focusout", R), B.disconnect();
      };
    }
  }, [r, g, w.paused]), h.useEffect(() => {
    if (g) {
      m0.add(w);
      const E = document.activeElement;
      if (!g.contains(E)) {
        const T = new CustomEvent(Ld, g0);
        g.addEventListener(Ld, y), g.dispatchEvent(T), T.defaultPrevented || (mR(xR(TS(g)), { select: !0 }), document.activeElement === E && si(g));
      }
      return () => {
        g.removeEventListener(Ld, y), setTimeout(() => {
          const T = new CustomEvent(Hd, g0);
          g.addEventListener(Hd, b), g.dispatchEvent(T), T.defaultPrevented || si(E ?? document.body, { select: !0 }), g.removeEventListener(Hd, b), m0.remove(w);
        }, 0);
      };
    }
  }, [g, y, b, w]);
  const _ = h.useCallback(
    (E) => {
      if (!a && !r || w.paused) return;
      const R = E.key === "Tab" && !E.altKey && !E.ctrlKey && !E.metaKey, T = document.activeElement;
      if (R && T) {
        const B = E.currentTarget, [U, z] = vR(B);
        U && z ? !E.shiftKey && T === z ? (E.preventDefault(), a && si(U, { select: !0 })) : E.shiftKey && T === U && (E.preventDefault(), a && si(z, { select: !0 })) : T === B && E.preventDefault();
      }
    },
    [a, r, w.paused]
  );
  return /* @__PURE__ */ x.jsx(Dl.div, { tabIndex: -1, ...d, ref: S, onKeyDown: _ });
});
RS.displayName = pR;
function mR(n, { select: i = !1 } = {}) {
  const a = document.activeElement;
  for (const r of n)
    if (si(r, { select: i }), document.activeElement !== a) return;
}
function vR(n) {
  const i = TS(n), a = p0(i, n), r = p0(i.reverse(), n);
  return [a, r];
}
function TS(n) {
  const i = [], a = document.createTreeWalker(n, NodeFilter.SHOW_ELEMENT, {
    acceptNode: (r) => {
      const c = r.tagName === "INPUT" && r.type === "hidden";
      return r.disabled || r.hidden || c ? NodeFilter.FILTER_SKIP : r.tabIndex >= 0 ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_SKIP;
    }
  });
  for (; a.nextNode(); ) i.push(a.currentNode);
  return i;
}
function p0(n, i) {
  for (const a of n)
    if (!hR(a, { upTo: i })) return a;
}
function hR(n, { upTo: i }) {
  if (getComputedStyle(n).visibility === "hidden") return !0;
  for (; n; ) {
    if (i !== void 0 && n === i) return !1;
    if (getComputedStyle(n).display === "none") return !0;
    n = n.parentElement;
  }
  return !1;
}
function yR(n) {
  return n instanceof HTMLInputElement && "select" in n;
}
function si(n, { select: i = !1 } = {}) {
  if (n && n.focus) {
    const a = document.activeElement;
    n.focus({ preventScroll: !0 }), n !== a && yR(n) && i && n.select();
  }
}
var m0 = SR();
function SR() {
  let n = [];
  return {
    add(i) {
      const a = n[0];
      i !== a && (a == null || a.pause()), n = v0(n, i), n.unshift(i);
    },
    remove(i) {
      var a;
      n = v0(n, i), (a = n[0]) == null || a.resume();
    }
  };
}
function v0(n, i) {
  const a = [...n], r = a.indexOf(i);
  return r !== -1 && a.splice(r, 1), a;
}
function xR(n) {
  return n.filter((i) => i.tagName !== "A");
}
var bR = "Portal", OS = h.forwardRef((n, i) => {
  var g;
  const { container: a, ...r } = n, [c, f] = h.useState(!1);
  rc(() => f(!0), []);
  const d = a || c && ((g = globalThis == null ? void 0 : globalThis.document) == null ? void 0 : g.body);
  return d ? k_.createPortal(/* @__PURE__ */ x.jsx(Dl.div, { ...r, ref: i }), d) : null;
});
OS.displayName = bR;
function CR(n, i) {
  return h.useReducer((a, r) => i[a][r] ?? a, n);
}
var mc = (n) => {
  const { present: i, children: a } = n, r = wR(i), c = typeof a == "function" ? a({ present: r.isPresent }) : h.Children.only(a), f = Al(r.ref, ER(c));
  return typeof a == "function" || r.isPresent ? h.cloneElement(c, { ref: f }) : null;
};
mc.displayName = "Presence";
function wR(n) {
  const [i, a] = h.useState(), r = h.useRef({}), c = h.useRef(n), f = h.useRef("none"), d = n ? "mounted" : "unmounted", [g, p] = CR(d, {
    mounted: {
      UNMOUNT: "unmounted",
      ANIMATION_OUT: "unmountSuspended"
    },
    unmountSuspended: {
      MOUNT: "mounted",
      ANIMATION_END: "unmounted"
    },
    unmounted: {
      MOUNT: "mounted"
    }
  });
  return h.useEffect(() => {
    const y = qu(r.current);
    f.current = g === "mounted" ? y : "none";
  }, [g]), rc(() => {
    const y = r.current, b = c.current;
    if (b !== n) {
      const S = f.current, w = qu(y);
      n ? p("MOUNT") : w === "none" || (y == null ? void 0 : y.display) === "none" ? p("UNMOUNT") : p(b && S !== w ? "ANIMATION_OUT" : "UNMOUNT"), c.current = n;
    }
  }, [n, p]), rc(() => {
    if (i) {
      let y;
      const b = i.ownerDocument.defaultView ?? window, v = (w) => {
        const E = qu(r.current).includes(w.animationName);
        if (w.target === i && E && (p("ANIMATION_END"), !c.current)) {
          const R = i.style.animationFillMode;
          i.style.animationFillMode = "forwards", y = b.setTimeout(() => {
            i.style.animationFillMode === "forwards" && (i.style.animationFillMode = R);
          });
        }
      }, S = (w) => {
        w.target === i && (f.current = qu(r.current));
      };
      return i.addEventListener("animationstart", S), i.addEventListener("animationcancel", v), i.addEventListener("animationend", v), () => {
        b.clearTimeout(y), i.removeEventListener("animationstart", S), i.removeEventListener("animationcancel", v), i.removeEventListener("animationend", v);
      };
    } else
      p("ANIMATION_END");
  }, [i, p]), {
    isPresent: ["mounted", "unmountSuspended"].includes(g),
    ref: h.useCallback((y) => {
      y && (r.current = getComputedStyle(y)), a(y);
    }, [])
  };
}
function qu(n) {
  return (n == null ? void 0 : n.animationName) || "none";
}
function ER(n) {
  var r, c;
  let i = (r = Object.getOwnPropertyDescriptor(n.props, "ref")) == null ? void 0 : r.get, a = i && "isReactWarning" in i && i.isReactWarning;
  return a ? n.ref : (i = (c = Object.getOwnPropertyDescriptor(n, "ref")) == null ? void 0 : c.get, a = i && "isReactWarning" in i && i.isReactWarning, a ? n.props.ref : n.props.ref || n.ref);
}
var Ud = 0;
function _R() {
  h.useEffect(() => {
    const n = document.querySelectorAll("[data-radix-focus-guard]");
    return document.body.insertAdjacentElement("afterbegin", n[0] ?? h0()), document.body.insertAdjacentElement("beforeend", n[1] ?? h0()), Ud++, () => {
      Ud === 1 && document.querySelectorAll("[data-radix-focus-guard]").forEach((i) => i.remove()), Ud--;
    };
  }, []);
}
function h0() {
  const n = document.createElement("span");
  return n.setAttribute("data-radix-focus-guard", ""), n.tabIndex = 0, n.style.outline = "none", n.style.opacity = "0", n.style.position = "fixed", n.style.pointerEvents = "none", n;
}
var In = function() {
  return In = Object.assign || function(i) {
    for (var a, r = 1, c = arguments.length; r < c; r++) {
      a = arguments[r];
      for (var f in a) Object.prototype.hasOwnProperty.call(a, f) && (i[f] = a[f]);
    }
    return i;
  }, In.apply(this, arguments);
};
function AS(n, i) {
  var a = {};
  for (var r in n) Object.prototype.hasOwnProperty.call(n, r) && i.indexOf(r) < 0 && (a[r] = n[r]);
  if (n != null && typeof Object.getOwnPropertySymbols == "function")
    for (var c = 0, r = Object.getOwnPropertySymbols(n); c < r.length; c++)
      i.indexOf(r[c]) < 0 && Object.prototype.propertyIsEnumerable.call(n, r[c]) && (a[r[c]] = n[r[c]]);
  return a;
}
function RR(n, i, a) {
  if (a || arguments.length === 2) for (var r = 0, c = i.length, f; r < c; r++)
    (f || !(r in i)) && (f || (f = Array.prototype.slice.call(i, 0, r)), f[r] = i[r]);
  return n.concat(f || Array.prototype.slice.call(i));
}
var tc = "right-scroll-bar-position", nc = "width-before-scroll-bar", TR = "with-scroll-bars-hidden", OR = "--removed-body-scroll-bar-size";
function $d(n, i) {
  return typeof n == "function" ? n(i) : n && (n.current = i), n;
}
function AR(n, i) {
  var a = h.useState(function() {
    return {
      // value
      value: n,
      // last callback
      callback: i,
      // "memoized" public interface
      facade: {
        get current() {
          return a.value;
        },
        set current(r) {
          var c = a.value;
          c !== r && (a.value = r, a.callback(r, c));
        }
      }
    };
  })[0];
  return a.callback = i, a.facade;
}
var DR = typeof window < "u" ? h.useLayoutEffect : h.useEffect, y0 = /* @__PURE__ */ new WeakMap();
function NR(n, i) {
  var a = AR(null, function(r) {
    return n.forEach(function(c) {
      return $d(c, r);
    });
  });
  return DR(function() {
    var r = y0.get(a);
    if (r) {
      var c = new Set(r), f = new Set(n), d = a.current;
      c.forEach(function(g) {
        f.has(g) || $d(g, null);
      }), f.forEach(function(g) {
        c.has(g) || $d(g, d);
      });
    }
    y0.set(a, n);
  }, [n]), a;
}
function MR(n) {
  return n;
}
function zR(n, i) {
  i === void 0 && (i = MR);
  var a = [], r = !1, c = {
    read: function() {
      if (r)
        throw new Error("Sidecar: could not `read` from an `assigned` medium. `read` could be used only with `useMedium`.");
      return a.length ? a[a.length - 1] : n;
    },
    useMedium: function(f) {
      var d = i(f, r);
      return a.push(d), function() {
        a = a.filter(function(g) {
          return g !== d;
        });
      };
    },
    assignSyncMedium: function(f) {
      for (r = !0; a.length; ) {
        var d = a;
        a = [], d.forEach(f);
      }
      a = {
        push: function(g) {
          return f(g);
        },
        filter: function() {
          return a;
        }
      };
    },
    assignMedium: function(f) {
      r = !0;
      var d = [];
      if (a.length) {
        var g = a;
        a = [], g.forEach(f), d = a;
      }
      var p = function() {
        var b = d;
        d = [], b.forEach(f);
      }, y = function() {
        return Promise.resolve().then(p);
      };
      y(), a = {
        push: function(b) {
          d.push(b), y();
        },
        filter: function(b) {
          return d = d.filter(b), a;
        }
      };
    }
  };
  return c;
}
function jR(n) {
  n === void 0 && (n = {});
  var i = zR(null);
  return i.options = In({ async: !0, ssr: !1 }, n), i;
}
var DS = function(n) {
  var i = n.sideCar, a = AS(n, ["sideCar"]);
  if (!i)
    throw new Error("Sidecar: please provide `sideCar` property to import the right car");
  var r = i.read();
  if (!r)
    throw new Error("Sidecar medium not found");
  return h.createElement(r, In({}, a));
};
DS.isSideCarExport = !0;
function LR(n, i) {
  return n.useMedium(i), DS;
}
var NS = jR(), Vd = function() {
}, vc = h.forwardRef(function(n, i) {
  var a = h.useRef(null), r = h.useState({
    onScrollCapture: Vd,
    onWheelCapture: Vd,
    onTouchMoveCapture: Vd
  }), c = r[0], f = r[1], d = n.forwardProps, g = n.children, p = n.className, y = n.removeScrollBar, b = n.enabled, v = n.shards, S = n.sideCar, w = n.noRelative, _ = n.noIsolation, E = n.inert, R = n.allowPinchZoom, T = n.as, B = T === void 0 ? "div" : T, U = n.gapMode, z = AS(n, ["forwardProps", "children", "className", "removeScrollBar", "enabled", "shards", "sideCar", "noRelative", "noIsolation", "inert", "allowPinchZoom", "as", "gapMode"]), M = S, $ = NR([a, i]), H = In(In({}, z), c);
  return h.createElement(
    h.Fragment,
    null,
    b && h.createElement(M, { sideCar: NS, removeScrollBar: y, shards: v, noRelative: w, noIsolation: _, inert: E, setCallbacks: f, allowPinchZoom: !!R, lockRef: a, gapMode: U }),
    d ? h.cloneElement(h.Children.only(g), In(In({}, H), { ref: $ })) : h.createElement(B, In({}, H, { className: p, ref: $ }), g)
  );
});
vc.defaultProps = {
  enabled: !0,
  removeScrollBar: !0,
  inert: !1
};
vc.classNames = {
  fullWidth: nc,
  zeroRight: tc
};
var HR = function() {
  if (typeof __webpack_nonce__ < "u")
    return __webpack_nonce__;
};
function UR() {
  if (!document)
    return null;
  var n = document.createElement("style");
  n.type = "text/css";
  var i = HR();
  return i && n.setAttribute("nonce", i), n;
}
function $R(n, i) {
  n.styleSheet ? n.styleSheet.cssText = i : n.appendChild(document.createTextNode(i));
}
function VR(n) {
  var i = document.head || document.getElementsByTagName("head")[0];
  i.appendChild(n);
}
var PR = function() {
  var n = 0, i = null;
  return {
    add: function(a) {
      n == 0 && (i = UR()) && ($R(i, a), VR(i)), n++;
    },
    remove: function() {
      n--, !n && i && (i.parentNode && i.parentNode.removeChild(i), i = null);
    }
  };
}, BR = function() {
  var n = PR();
  return function(i, a) {
    h.useEffect(function() {
      return n.add(i), function() {
        n.remove();
      };
    }, [i && a]);
  };
}, MS = function() {
  var n = BR(), i = function(a) {
    var r = a.styles, c = a.dynamic;
    return n(r, c), null;
  };
  return i;
}, IR = {
  left: 0,
  top: 0,
  right: 0,
  gap: 0
}, Pd = function(n) {
  return parseInt(n || "", 10) || 0;
}, GR = function(n) {
  var i = window.getComputedStyle(document.body), a = i[n === "padding" ? "paddingLeft" : "marginLeft"], r = i[n === "padding" ? "paddingTop" : "marginTop"], c = i[n === "padding" ? "paddingRight" : "marginRight"];
  return [Pd(a), Pd(r), Pd(c)];
}, qR = function(n) {
  if (n === void 0 && (n = "margin"), typeof window > "u")
    return IR;
  var i = GR(n), a = document.documentElement.clientWidth, r = window.innerWidth;
  return {
    left: i[0],
    top: i[1],
    right: i[2],
    gap: Math.max(0, r - a + i[2] - i[0])
  };
}, FR = MS(), ko = "data-scroll-locked", YR = function(n, i, a, r) {
  var c = n.left, f = n.top, d = n.right, g = n.gap;
  return a === void 0 && (a = "margin"), `
  .`.concat(TR, ` {
   overflow: hidden `).concat(r, `;
   padding-right: `).concat(g, "px ").concat(r, `;
  }
  body[`).concat(ko, `] {
    overflow: hidden `).concat(r, `;
    overscroll-behavior: contain;
    `).concat([
    i && "position: relative ".concat(r, ";"),
    a === "margin" && `
    padding-left: `.concat(c, `px;
    padding-top: `).concat(f, `px;
    padding-right: `).concat(d, `px;
    margin-left:0;
    margin-top:0;
    margin-right: `).concat(g, "px ").concat(r, `;
    `),
    a === "padding" && "padding-right: ".concat(g, "px ").concat(r, ";")
  ].filter(Boolean).join(""), `
  }
  
  .`).concat(tc, ` {
    right: `).concat(g, "px ").concat(r, `;
  }
  
  .`).concat(nc, ` {
    margin-right: `).concat(g, "px ").concat(r, `;
  }
  
  .`).concat(tc, " .").concat(tc, ` {
    right: 0 `).concat(r, `;
  }
  
  .`).concat(nc, " .").concat(nc, ` {
    margin-right: 0 `).concat(r, `;
  }
  
  body[`).concat(ko, `] {
    `).concat(OR, ": ").concat(g, `px;
  }
`);
}, S0 = function() {
  var n = parseInt(document.body.getAttribute(ko) || "0", 10);
  return isFinite(n) ? n : 0;
}, XR = function() {
  h.useEffect(function() {
    return document.body.setAttribute(ko, (S0() + 1).toString()), function() {
      var n = S0() - 1;
      n <= 0 ? document.body.removeAttribute(ko) : document.body.setAttribute(ko, n.toString());
    };
  }, []);
}, KR = function(n) {
  var i = n.noRelative, a = n.noImportant, r = n.gapMode, c = r === void 0 ? "margin" : r;
  XR();
  var f = h.useMemo(function() {
    return qR(c);
  }, [c]);
  return h.createElement(FR, { styles: YR(f, !i, c, a ? "" : "!important") });
}, lg = !1;
if (typeof window < "u")
  try {
    var Fu = Object.defineProperty({}, "passive", {
      get: function() {
        return lg = !0, !0;
      }
    });
    window.addEventListener("test", Fu, Fu), window.removeEventListener("test", Fu, Fu);
  } catch {
    lg = !1;
  }
var Xo = lg ? { passive: !1 } : !1, QR = function(n) {
  return n.tagName === "TEXTAREA";
}, zS = function(n, i) {
  if (!(n instanceof Element))
    return !1;
  var a = window.getComputedStyle(n);
  return (
    // not-not-scrollable
    a[i] !== "hidden" && // contains scroll inside self
    !(a.overflowY === a.overflowX && !QR(n) && a[i] === "visible")
  );
}, ZR = function(n) {
  return zS(n, "overflowY");
}, kR = function(n) {
  return zS(n, "overflowX");
}, x0 = function(n, i) {
  var a = i.ownerDocument, r = i;
  do {
    typeof ShadowRoot < "u" && r instanceof ShadowRoot && (r = r.host);
    var c = jS(n, r);
    if (c) {
      var f = LS(n, r), d = f[1], g = f[2];
      if (d > g)
        return !0;
    }
    r = r.parentNode;
  } while (r && r !== a.body);
  return !1;
}, JR = function(n) {
  var i = n.scrollTop, a = n.scrollHeight, r = n.clientHeight;
  return [
    i,
    a,
    r
  ];
}, WR = function(n) {
  var i = n.scrollLeft, a = n.scrollWidth, r = n.clientWidth;
  return [
    i,
    a,
    r
  ];
}, jS = function(n, i) {
  return n === "v" ? ZR(i) : kR(i);
}, LS = function(n, i) {
  return n === "v" ? JR(i) : WR(i);
}, eT = function(n, i) {
  return n === "h" && i === "rtl" ? -1 : 1;
}, tT = function(n, i, a, r, c) {
  var f = eT(n, window.getComputedStyle(i).direction), d = f * r, g = a.target, p = i.contains(g), y = !1, b = d > 0, v = 0, S = 0;
  do {
    if (!g)
      break;
    var w = LS(n, g), _ = w[0], E = w[1], R = w[2], T = E - R - f * _;
    (_ || T) && jS(n, g) && (v += T, S += _);
    var B = g.parentNode;
    g = B && B.nodeType === Node.DOCUMENT_FRAGMENT_NODE ? B.host : B;
  } while (
    // portaled content
    !p && g !== document.body || // self content
    p && (i.contains(g) || i === g)
  );
  return (b && Math.abs(v) < 1 || !b && Math.abs(S) < 1) && (y = !0), y;
}, Yu = function(n) {
  return "changedTouches" in n ? [n.changedTouches[0].clientX, n.changedTouches[0].clientY] : [0, 0];
}, b0 = function(n) {
  return [n.deltaX, n.deltaY];
}, C0 = function(n) {
  return n && "current" in n ? n.current : n;
}, nT = function(n, i) {
  return n[0] === i[0] && n[1] === i[1];
}, lT = function(n) {
  return `
  .block-interactivity-`.concat(n, ` {pointer-events: none;}
  .allow-interactivity-`).concat(n, ` {pointer-events: all;}
`);
}, iT = 0, Ko = [];
function oT(n) {
  var i = h.useRef([]), a = h.useRef([0, 0]), r = h.useRef(), c = h.useState(iT++)[0], f = h.useState(MS)[0], d = h.useRef(n);
  h.useEffect(function() {
    d.current = n;
  }, [n]), h.useEffect(function() {
    if (n.inert) {
      document.body.classList.add("block-interactivity-".concat(c));
      var E = RR([n.lockRef.current], (n.shards || []).map(C0), !0).filter(Boolean);
      return E.forEach(function(R) {
        return R.classList.add("allow-interactivity-".concat(c));
      }), function() {
        document.body.classList.remove("block-interactivity-".concat(c)), E.forEach(function(R) {
          return R.classList.remove("allow-interactivity-".concat(c));
        });
      };
    }
  }, [n.inert, n.lockRef.current, n.shards]);
  var g = h.useCallback(function(E, R) {
    if ("touches" in E && E.touches.length === 2 || E.type === "wheel" && E.ctrlKey)
      return !d.current.allowPinchZoom;
    var T = Yu(E), B = a.current, U = "deltaX" in E ? E.deltaX : B[0] - T[0], z = "deltaY" in E ? E.deltaY : B[1] - T[1], M, $ = E.target, H = Math.abs(U) > Math.abs(z) ? "h" : "v";
    if ("touches" in E && H === "h" && $.type === "range")
      return !1;
    var G = window.getSelection(), k = G && G.anchorNode, J = k ? k === $ || k.contains($) : !1;
    if (J)
      return !1;
    var Z = x0(H, $);
    if (!Z)
      return !0;
    if (Z ? M = H : (M = H === "v" ? "h" : "v", Z = x0(H, $)), !Z)
      return !1;
    if (!r.current && "changedTouches" in E && (U || z) && (r.current = M), !M)
      return !0;
    var Q = r.current || M;
    return tT(Q, R, E, Q === "h" ? U : z);
  }, []), p = h.useCallback(function(E) {
    var R = E;
    if (!(!Ko.length || Ko[Ko.length - 1] !== f)) {
      var T = "deltaY" in R ? b0(R) : Yu(R), B = i.current.filter(function(M) {
        return M.name === R.type && (M.target === R.target || R.target === M.shadowParent) && nT(M.delta, T);
      })[0];
      if (B && B.should) {
        R.cancelable && R.preventDefault();
        return;
      }
      if (!B) {
        var U = (d.current.shards || []).map(C0).filter(Boolean).filter(function(M) {
          return M.contains(R.target);
        }), z = U.length > 0 ? g(R, U[0]) : !d.current.noIsolation;
        z && R.cancelable && R.preventDefault();
      }
    }
  }, []), y = h.useCallback(function(E, R, T, B) {
    var U = { name: E, delta: R, target: T, should: B, shadowParent: aT(T) };
    i.current.push(U), setTimeout(function() {
      i.current = i.current.filter(function(z) {
        return z !== U;
      });
    }, 1);
  }, []), b = h.useCallback(function(E) {
    a.current = Yu(E), r.current = void 0;
  }, []), v = h.useCallback(function(E) {
    y(E.type, b0(E), E.target, g(E, n.lockRef.current));
  }, []), S = h.useCallback(function(E) {
    y(E.type, Yu(E), E.target, g(E, n.lockRef.current));
  }, []);
  h.useEffect(function() {
    return Ko.push(f), n.setCallbacks({
      onScrollCapture: v,
      onWheelCapture: v,
      onTouchMoveCapture: S
    }), document.addEventListener("wheel", p, Xo), document.addEventListener("touchmove", p, Xo), document.addEventListener("touchstart", b, Xo), function() {
      Ko = Ko.filter(function(E) {
        return E !== f;
      }), document.removeEventListener("wheel", p, Xo), document.removeEventListener("touchmove", p, Xo), document.removeEventListener("touchstart", b, Xo);
    };
  }, []);
  var w = n.removeScrollBar, _ = n.inert;
  return h.createElement(
    h.Fragment,
    null,
    _ ? h.createElement(f, { styles: lT(c) }) : null,
    w ? h.createElement(KR, { noRelative: n.noRelative, gapMode: n.gapMode }) : null
  );
}
function aT(n) {
  for (var i = null; n !== null; )
    n instanceof ShadowRoot && (i = n.host, n = n.host), n = n.parentNode;
  return i;
}
const rT = LR(NS, oT);
var hc = h.forwardRef(function(n, i) {
  return h.createElement(vc, In({}, n, { ref: i, sideCar: rT }));
});
hc.classNames = vc.classNames;
var uT = function(n) {
  if (typeof document > "u")
    return null;
  var i = Array.isArray(n) ? n[0] : n;
  return i.ownerDocument.body;
}, Qo = /* @__PURE__ */ new WeakMap(), Xu = /* @__PURE__ */ new WeakMap(), Ku = {}, Bd = 0, HS = function(n) {
  return n && (n.host || HS(n.parentNode));
}, cT = function(n, i) {
  return i.map(function(a) {
    if (n.contains(a))
      return a;
    var r = HS(a);
    return r && n.contains(r) ? r : (console.error("aria-hidden", a, "in not contained inside", n, ". Doing nothing"), null);
  }).filter(function(a) {
    return !!a;
  });
}, sT = function(n, i, a, r) {
  var c = cT(i, Array.isArray(n) ? n : [n]);
  Ku[a] || (Ku[a] = /* @__PURE__ */ new WeakMap());
  var f = Ku[a], d = [], g = /* @__PURE__ */ new Set(), p = new Set(c), y = function(v) {
    !v || g.has(v) || (g.add(v), y(v.parentNode));
  };
  c.forEach(y);
  var b = function(v) {
    !v || p.has(v) || Array.prototype.forEach.call(v.children, function(S) {
      if (g.has(S))
        b(S);
      else
        try {
          var w = S.getAttribute(r), _ = w !== null && w !== "false", E = (Qo.get(S) || 0) + 1, R = (f.get(S) || 0) + 1;
          Qo.set(S, E), f.set(S, R), d.push(S), E === 1 && _ && Xu.set(S, !0), R === 1 && S.setAttribute(a, "true"), _ || S.setAttribute(r, "true");
        } catch (T) {
          console.error("aria-hidden: cannot operate on ", S, T);
        }
    });
  };
  return b(i), g.clear(), Bd++, function() {
    d.forEach(function(v) {
      var S = Qo.get(v) - 1, w = f.get(v) - 1;
      Qo.set(v, S), f.set(v, w), S || (Xu.has(v) || v.removeAttribute(r), Xu.delete(v)), w || v.removeAttribute(a);
    }), Bd--, Bd || (Qo = /* @__PURE__ */ new WeakMap(), Qo = /* @__PURE__ */ new WeakMap(), Xu = /* @__PURE__ */ new WeakMap(), Ku = {});
  };
}, fT = function(n, i, a) {
  a === void 0 && (a = "data-aria-hidden");
  var r = Array.from(Array.isArray(n) ? n : [n]), c = uT(n);
  return c ? (r.push.apply(r, Array.from(c.querySelectorAll("[aria-live], script"))), sT(r, c, a, "aria-hidden")) : function() {
    return null;
  };
}, Dg = "Dialog", [US, $S] = SS(Dg), [dT, On] = US(Dg), VS = (n) => {
  const {
    __scopeDialog: i,
    children: a,
    open: r,
    defaultOpen: c,
    onOpenChange: f,
    modal: d = !0
  } = n, g = h.useRef(null), p = h.useRef(null), [y = !1, b] = Q_({
    prop: r,
    defaultProp: c,
    onChange: f
  });
  return /* @__PURE__ */ x.jsx(
    dT,
    {
      scope: i,
      triggerRef: g,
      contentRef: p,
      contentId: jd(),
      titleId: jd(),
      descriptionId: jd(),
      open: y,
      onOpenChange: b,
      onOpenToggle: h.useCallback(() => b((v) => !v), [b]),
      modal: d,
      children: a
    }
  );
};
VS.displayName = Dg;
var PS = "DialogTrigger", BS = h.forwardRef(
  (n, i) => {
    const { __scopeDialog: a, ...r } = n, c = On(PS, a), f = Al(i, c.triggerRef);
    return /* @__PURE__ */ x.jsx(
      Dl.button,
      {
        type: "button",
        "aria-haspopup": "dialog",
        "aria-expanded": c.open,
        "aria-controls": c.contentId,
        "data-state": zg(c.open),
        ...r,
        ref: f,
        onClick: bl(n.onClick, c.onOpenToggle)
      }
    );
  }
);
BS.displayName = PS;
var Ng = "DialogPortal", [gT, IS] = US(Ng, {
  forceMount: void 0
}), GS = (n) => {
  const { __scopeDialog: i, forceMount: a, children: r, container: c } = n, f = On(Ng, i);
  return /* @__PURE__ */ x.jsx(gT, { scope: i, forceMount: a, children: h.Children.map(r, (d) => /* @__PURE__ */ x.jsx(mc, { present: a || f.open, children: /* @__PURE__ */ x.jsx(OS, { asChild: !0, container: c, children: d }) })) });
};
GS.displayName = Ng;
var uc = "DialogOverlay", qS = h.forwardRef(
  (n, i) => {
    const a = IS(uc, n.__scopeDialog), { forceMount: r = a.forceMount, ...c } = n, f = On(uc, n.__scopeDialog);
    return f.modal ? /* @__PURE__ */ x.jsx(mc, { present: r || f.open, children: /* @__PURE__ */ x.jsx(mT, { ...c, ref: i }) }) : null;
  }
);
qS.displayName = uc;
var pT = /* @__PURE__ */ bS("DialogOverlay.RemoveScroll"), mT = h.forwardRef(
  (n, i) => {
    const { __scopeDialog: a, ...r } = n, c = On(uc, a);
    return (
      // Make sure `Content` is scrollable even when it doesn't live inside `RemoveScroll`
      // ie. when `Overlay` and `Content` are siblings
      /* @__PURE__ */ x.jsx(hc, { as: pT, allowPinchZoom: !0, shards: [c.contentRef], children: /* @__PURE__ */ x.jsx(
        Dl.div,
        {
          "data-state": zg(c.open),
          ...r,
          ref: i,
          style: { pointerEvents: "auto", ...r.style }
        }
      ) })
    );
  }
), Xi = "DialogContent", FS = h.forwardRef(
  (n, i) => {
    const a = IS(Xi, n.__scopeDialog), { forceMount: r = a.forceMount, ...c } = n, f = On(Xi, n.__scopeDialog);
    return /* @__PURE__ */ x.jsx(mc, { present: r || f.open, children: f.modal ? /* @__PURE__ */ x.jsx(vT, { ...c, ref: i }) : /* @__PURE__ */ x.jsx(hT, { ...c, ref: i }) });
  }
);
FS.displayName = Xi;
var vT = h.forwardRef(
  (n, i) => {
    const a = On(Xi, n.__scopeDialog), r = h.useRef(null), c = Al(i, a.contentRef, r);
    return h.useEffect(() => {
      const f = r.current;
      if (f) return fT(f);
    }, []), /* @__PURE__ */ x.jsx(
      YS,
      {
        ...n,
        ref: c,
        trapFocus: a.open,
        disableOutsidePointerEvents: !0,
        onCloseAutoFocus: bl(n.onCloseAutoFocus, (f) => {
          var d;
          f.preventDefault(), (d = a.triggerRef.current) == null || d.focus();
        }),
        onPointerDownOutside: bl(n.onPointerDownOutside, (f) => {
          const d = f.detail.originalEvent, g = d.button === 0 && d.ctrlKey === !0;
          (d.button === 2 || g) && f.preventDefault();
        }),
        onFocusOutside: bl(
          n.onFocusOutside,
          (f) => f.preventDefault()
        )
      }
    );
  }
), hT = h.forwardRef(
  (n, i) => {
    const a = On(Xi, n.__scopeDialog), r = h.useRef(!1), c = h.useRef(!1);
    return /* @__PURE__ */ x.jsx(
      YS,
      {
        ...n,
        ref: i,
        trapFocus: !1,
        disableOutsidePointerEvents: !1,
        onCloseAutoFocus: (f) => {
          var d, g;
          (d = n.onCloseAutoFocus) == null || d.call(n, f), f.defaultPrevented || (r.current || (g = a.triggerRef.current) == null || g.focus(), f.preventDefault()), r.current = !1, c.current = !1;
        },
        onInteractOutside: (f) => {
          var p, y;
          (p = n.onInteractOutside) == null || p.call(n, f), f.defaultPrevented || (r.current = !0, f.detail.originalEvent.type === "pointerdown" && (c.current = !0));
          const d = f.target;
          ((y = a.triggerRef.current) == null ? void 0 : y.contains(d)) && f.preventDefault(), f.detail.originalEvent.type === "focusin" && c.current && f.preventDefault();
        }
      }
    );
  }
), YS = h.forwardRef(
  (n, i) => {
    const { __scopeDialog: a, trapFocus: r, onOpenAutoFocus: c, onCloseAutoFocus: f, ...d } = n, g = On(Xi, a), p = h.useRef(null), y = Al(i, p);
    return _R(), /* @__PURE__ */ x.jsxs(x.Fragment, { children: [
      /* @__PURE__ */ x.jsx(
        RS,
        {
          asChild: !0,
          loop: !0,
          trapped: r,
          onMountAutoFocus: c,
          onUnmountAutoFocus: f,
          children: /* @__PURE__ */ x.jsx(
            ES,
            {
              role: "dialog",
              id: g.contentId,
              "aria-describedby": g.descriptionId,
              "aria-labelledby": g.titleId,
              "data-state": zg(g.open),
              ...d,
              ref: y,
              onDismiss: () => g.onOpenChange(!1)
            }
          )
        }
      ),
      /* @__PURE__ */ x.jsxs(x.Fragment, { children: [
        /* @__PURE__ */ x.jsx(ST, { titleId: g.titleId }),
        /* @__PURE__ */ x.jsx(bT, { contentRef: p, descriptionId: g.descriptionId })
      ] })
    ] });
  }
), Mg = "DialogTitle", XS = h.forwardRef(
  (n, i) => {
    const { __scopeDialog: a, ...r } = n, c = On(Mg, a);
    return /* @__PURE__ */ x.jsx(Dl.h2, { id: c.titleId, ...r, ref: i });
  }
);
XS.displayName = Mg;
var KS = "DialogDescription", QS = h.forwardRef(
  (n, i) => {
    const { __scopeDialog: a, ...r } = n, c = On(KS, a);
    return /* @__PURE__ */ x.jsx(Dl.p, { id: c.descriptionId, ...r, ref: i });
  }
);
QS.displayName = KS;
var ZS = "DialogClose", kS = h.forwardRef(
  (n, i) => {
    const { __scopeDialog: a, ...r } = n, c = On(ZS, a);
    return /* @__PURE__ */ x.jsx(
      Dl.button,
      {
        type: "button",
        ...r,
        ref: i,
        onClick: bl(n.onClick, () => c.onOpenChange(!1))
      }
    );
  }
);
kS.displayName = ZS;
function zg(n) {
  return n ? "open" : "closed";
}
var JS = "DialogTitleWarning", [yT, WS] = F_(JS, {
  contentName: Xi,
  titleName: Mg,
  docsSlug: "dialog"
}), ST = ({ titleId: n }) => {
  const i = WS(JS), a = `\`${i.contentName}\` requires a \`${i.titleName}\` for the component to be accessible for screen reader users.

If you want to hide the \`${i.titleName}\`, you can wrap it with our VisuallyHidden component.

For more information, see https://radix-ui.com/primitives/docs/components/${i.docsSlug}`;
  return h.useEffect(() => {
    n && (document.getElementById(n) || console.error(a));
  }, [a, n]), null;
}, xT = "DialogDescriptionWarning", bT = ({ contentRef: n, descriptionId: i }) => {
  const r = `Warning: Missing \`Description\` or \`aria-describedby={undefined}\` for {${WS(xT).contentName}}.`;
  return h.useEffect(() => {
    var f;
    const c = (f = n.current) == null ? void 0 : f.getAttribute("aria-describedby");
    i && c && (document.getElementById(i) || console.warn(r));
  }, [r, n, i]), null;
}, CT = VS, wT = BS, ET = GS, _T = qS, RT = FS, TT = XS, OT = QS, ex = kS, tx = "AlertDialog", [AT] = SS(tx, [
  $S
]), Nl = $S(), nx = (n) => {
  const { __scopeAlertDialog: i, ...a } = n, r = Nl(i);
  return /* @__PURE__ */ x.jsx(CT, { ...r, ...a, modal: !0 });
};
nx.displayName = tx;
var DT = "AlertDialogTrigger", NT = h.forwardRef(
  (n, i) => {
    const { __scopeAlertDialog: a, ...r } = n, c = Nl(a);
    return /* @__PURE__ */ x.jsx(wT, { ...c, ...r, ref: i });
  }
);
NT.displayName = DT;
var MT = "AlertDialogPortal", lx = (n) => {
  const { __scopeAlertDialog: i, ...a } = n, r = Nl(i);
  return /* @__PURE__ */ x.jsx(ET, { ...r, ...a });
};
lx.displayName = MT;
var zT = "AlertDialogOverlay", ix = h.forwardRef(
  (n, i) => {
    const { __scopeAlertDialog: a, ...r } = n, c = Nl(a);
    return /* @__PURE__ */ x.jsx(_T, { ...c, ...r, ref: i });
  }
);
ix.displayName = zT;
var Jo = "AlertDialogContent", [jT, LT] = AT(Jo), HT = /* @__PURE__ */ W_("AlertDialogContent"), ox = h.forwardRef(
  (n, i) => {
    const { __scopeAlertDialog: a, children: r, ...c } = n, f = Nl(a), d = h.useRef(null), g = Al(i, d), p = h.useRef(null);
    return /* @__PURE__ */ x.jsx(
      yT,
      {
        contentName: Jo,
        titleName: ax,
        docsSlug: "alert-dialog",
        children: /* @__PURE__ */ x.jsx(jT, { scope: a, cancelRef: p, children: /* @__PURE__ */ x.jsxs(
          RT,
          {
            role: "alertdialog",
            ...f,
            ...c,
            ref: g,
            onOpenAutoFocus: bl(c.onOpenAutoFocus, (y) => {
              var b;
              y.preventDefault(), (b = p.current) == null || b.focus({ preventScroll: !0 });
            }),
            onPointerDownOutside: (y) => y.preventDefault(),
            onInteractOutside: (y) => y.preventDefault(),
            children: [
              /* @__PURE__ */ x.jsx(HT, { children: r }),
              /* @__PURE__ */ x.jsx(VT, { contentRef: d })
            ]
          }
        ) })
      }
    );
  }
);
ox.displayName = Jo;
var ax = "AlertDialogTitle", rx = h.forwardRef(
  (n, i) => {
    const { __scopeAlertDialog: a, ...r } = n, c = Nl(a);
    return /* @__PURE__ */ x.jsx(TT, { ...c, ...r, ref: i });
  }
);
rx.displayName = ax;
var ux = "AlertDialogDescription", cx = h.forwardRef((n, i) => {
  const { __scopeAlertDialog: a, ...r } = n, c = Nl(a);
  return /* @__PURE__ */ x.jsx(OT, { ...c, ...r, ref: i });
});
cx.displayName = ux;
var UT = "AlertDialogAction", $T = h.forwardRef(
  (n, i) => {
    const { __scopeAlertDialog: a, ...r } = n, c = Nl(a);
    return /* @__PURE__ */ x.jsx(ex, { ...c, ...r, ref: i });
  }
);
$T.displayName = UT;
var sx = "AlertDialogCancel", fx = h.forwardRef(
  (n, i) => {
    const { __scopeAlertDialog: a, ...r } = n, { cancelRef: c } = LT(sx, a), f = Nl(a), d = Al(i, c);
    return /* @__PURE__ */ x.jsx(ex, { ...f, ...r, ref: d });
  }
);
fx.displayName = sx;
var VT = ({ contentRef: n }) => {
  const i = `\`${Jo}\` requires a description for the component to be accessible for screen reader users.

You can add a description to the \`${Jo}\` by passing a \`${ux}\` component as a child, which also benefits sighted users by adding visible context to the dialog.

Alternatively, you can use your own component as a description by assigning it an \`id\` and passing the same value to the \`aria-describedby\` prop in \`${Jo}\`. If the description is confusing or duplicative for sighted users, you can use the \`@radix-ui/react-visually-hidden\` primitive as a wrapper around your description component.

For more information, see https://radix-ui.com/primitives/docs/components/alert-dialog`;
  return h.useEffect(() => {
    var r;
    document.getElementById(
      (r = n.current) == null ? void 0 : r.getAttribute("aria-describedby")
    ) || console.warn(i);
  }, [i, n]), null;
}, PT = nx, BT = lx, IT = ix, GT = ox, qT = fx, FT = rx, YT = cx, dx = !!(typeof window < "u" && window.document && window.document.createElement), XT = Object.defineProperty, la = (n, i) => XT(n, "name", { value: i, configurable: !0 });
function We(n, i, { checkForDefaultPrevented: a = !0 } = {}) {
  return /* @__PURE__ */ la(function(c) {
    if (n == null || n(c), a === !1 || !c || !c.defaultPrevented)
      return i == null ? void 0 : i(c);
  }, "handleEvent");
}
la(We, "composeEventHandlers");
function KT(n) {
  var i;
  if (!dx)
    throw new Error("Cannot access window outside of the DOM");
  return ((i = n == null ? void 0 : n.ownerDocument) == null ? void 0 : i.defaultView) ?? window;
}
la(KT, "getOwnerWindow");
function ig(n) {
  if (!dx)
    throw new Error("Cannot access document outside of the DOM");
  return (n == null ? void 0 : n.ownerDocument) ?? document;
}
la(ig, "getOwnerDocument");
function gx(n, i = !1) {
  const { activeElement: a } = ig(n);
  if (!(a != null && a.nodeName))
    return null;
  if (px(a) && a.contentDocument)
    return gx(a.contentDocument.body, i);
  if (i) {
    const r = a.getAttribute("aria-activedescendant");
    if (r) {
      const c = ig(a).getElementById(r);
      if (c)
        return c;
    }
  }
  return a;
}
la(gx, "getActiveElement");
function px(n) {
  return n.tagName === "IFRAME";
}
la(px, "isFrame");
var QT = Object.defineProperty, jg = (n, i) => QT(n, "name", { value: i, configurable: !0 });
function og(n, i) {
  if (typeof n == "function")
    return n(i);
  n != null && (n.current = i);
}
jg(og, "setRef");
function mx(...n) {
  return (i) => {
    let a = !1;
    const r = n.map((c) => {
      const f = og(c, i);
      return !a && typeof f == "function" && (a = !0), f;
    });
    if (a)
      return () => {
        for (let c = 0; c < r.length; c++) {
          const f = r[c];
          typeof f == "function" ? f() : og(n[c], null);
        }
      };
  };
}
jg(mx, "composeRefs");
function yc(...n) {
  return h.useCallback(mx(...n), n);
}
jg(yc, "useComposedRefs");
var ZT = Object.defineProperty, dn = (n, i) => ZT(n, "name", { value: i, configurable: !0 });
// @__NO_SIDE_EFFECTS__
function kT(n, i) {
  const a = h.createContext(i);
  a.displayName = n + "Context";
  const r = /* @__PURE__ */ dn((f) => {
    const { children: d, ...g } = f, p = h.useMemo(() => g, Object.values(g));
    return /* @__PURE__ */ x.jsx(a.Provider, { value: p, children: d });
  }, "Provider");
  r.displayName = n + "Provider";
  function c(f, d = {}) {
    const { optional: g = !1 } = d, p = h.useContext(a);
    if (p) return p;
    if (i !== void 0) return i;
    if (!g)
      throw new Error(`\`${f}\` must be used within \`${n}\``);
  }
  return dn(c, "useContext"), [r, c];
}
dn(kT, "createContext");
// @__NO_SIDE_EFFECTS__
function vx(n, i = []) {
  let a = [];
  function r(f, d) {
    const g = h.createContext(d);
    g.displayName = f + "Context";
    const p = a.length;
    a = [...a, d];
    const y = /* @__PURE__ */ dn((v) => {
      var T;
      const { scope: S, children: w, ..._ } = v, E = ((T = S == null ? void 0 : S[n]) == null ? void 0 : T[p]) || g, R = h.useMemo(() => _, Object.values(_));
      return /* @__PURE__ */ x.jsx(E.Provider, { value: R, children: w });
    }, "Provider");
    y.displayName = f + "Provider";
    function b(v, S, w = {}) {
      var T;
      const { optional: _ = !1 } = w, E = ((T = S == null ? void 0 : S[n]) == null ? void 0 : T[p]) || g, R = h.useContext(E);
      if (R) return R;
      if (d !== void 0) return d;
      if (!_)
        throw new Error(`\`${v}\` must be used within \`${f}\``);
    }
    return dn(b, "useContext"), [y, b];
  }
  dn(r, "createContext");
  const c = /* @__PURE__ */ dn(() => {
    const f = a.map((d) => h.createContext(d));
    return /* @__PURE__ */ dn(function(g) {
      const p = (g == null ? void 0 : g[n]) || f;
      return h.useMemo(
        () => ({ [`__scope${n}`]: { ...g, [n]: p } }),
        [g, p]
      );
    }, "useScope");
  }, "createScope");
  return c.scopeName = n, [r, hx(c, ...i)];
}
dn(vx, "createContextScope");
function hx(...n) {
  const i = n[0];
  if (n.length === 1) return i;
  const a = /* @__PURE__ */ dn(() => {
    const r = n.map((c) => ({
      useScope: c(),
      scopeName: c.scopeName
    }));
    return /* @__PURE__ */ dn(function(f) {
      const d = r.reduce((g, { useScope: p, scopeName: y }) => {
        const v = p(f)[`__scope${y}`];
        return { ...g, ...v };
      }, {});
      return h.useMemo(() => ({ [`__scope${i.scopeName}`]: d }), [d]);
    }, "useComposedScopes");
  }, "createScope");
  return a.scopeName = i.scopeName, a;
}
dn(hx, "composeContextScopes");
var nt = globalThis != null && globalThis.document ? h.useLayoutEffect : () => {
}, JT = Object.defineProperty, WT = (n, i) => JT(n, "name", { value: i, configurable: !0 }), eO = Pt[" useId ".trim().toString()] || (() => {
}), tO = 0;
function ta(n) {
  const [i, a] = h.useState(eO());
  return nt(() => {
    n || a((r) => r ?? String(tO++));
  }, [n]), n || (i ? `radix-${i}` : "");
}
WT(ta, "useId");
var nO = Object.defineProperty, lO = (n, i) => nO(n, "name", { value: i, configurable: !0 }), w0 = Pt[" useEffectEvent ".trim().toString()], E0 = Pt[" useInsertionEffect ".trim().toString()];
function yx(n) {
  if (typeof w0 == "function")
    return w0(n);
  const i = h.useRef(() => {
    throw new Error("Cannot call an event handler while rendering.");
  });
  return typeof E0 == "function" ? E0(() => {
    i.current = n;
  }) : nt(() => {
    i.current = n;
  }), h.useMemo(() => ((...a) => {
    var r;
    return (r = i.current) == null ? void 0 : r.call(i, ...a);
  }), []);
}
lO(yx, "useEffectEvent");
var iO = Object.defineProperty, cr = (n, i) => iO(n, "name", { value: i, configurable: !0 }), oO = Pt[" useInsertionEffect ".trim().toString()] || nt;
function cc({
  prop: n,
  defaultProp: i,
  onChange: a = /* @__PURE__ */ cr(() => {
  }, "onChange"),
  caller: r
}) {
  const [c, f, d] = Sx({
    defaultProp: i,
    onChange: a
  }), g = n !== void 0, p = g ? n : c, y = h.useCallback(
    (b) => {
      var v;
      if (g) {
        const S = xx(b) ? b(n) : b;
        S !== n && ((v = d.current) == null || v.call(d, S));
      } else
        f(b);
    },
    [g, n, f, d]
  );
  return [p, y];
}
cr(cc, "useControllableState");
function Sx({
  defaultProp: n,
  onChange: i
}) {
  const [a, r] = h.useState(n), c = h.useRef(a), f = h.useRef(i);
  return oO(() => {
    f.current = i;
  }, [i]), h.useEffect(() => {
    var d;
    c.current !== a && ((d = f.current) == null || d.call(f, a), c.current = a);
  }, [a, c]), [a, r, f];
}
cr(Sx, "useUncontrolledState");
function xx(n) {
  return typeof n == "function";
}
cr(xx, "isFunction");
var _0 = Symbol("RADIX:SYNC_STATE");
function aO(n, i, a, r) {
  const { prop: c, defaultProp: f, onChange: d, caller: g } = i, p = c !== void 0, y = yx(d), b = [{ ...a, state: f }];
  r && b.push(r);
  const [v, S] = h.useReducer(
    (R, T) => {
      if (T.type === _0)
        return { ...R, state: T.state };
      const B = n(R, T);
      return p && !Object.is(B.state, R.state) && y(B.state), B;
    },
    ...b
  ), w = v.state, _ = h.useRef(w);
  h.useEffect(() => {
    _.current !== w && (_.current = w, p || y(w));
  }, [w, _, p]);
  const E = h.useMemo(() => c !== void 0 ? { ...v, state: c } : v, [v, c]);
  return h.useEffect(() => {
    p && !Object.is(c, v.state) && S({ type: _0, state: c });
  }, [c, v.state, p]), [E, S];
}
cr(aO, "useControllableStateReducer");
var rO = Object.defineProperty, Lg = (n, i) => rO(n, "name", { value: i, configurable: !0 });
function ag(n, i) {
  if (typeof n == "function")
    return n(i);
  n != null && (n.current = i);
}
Lg(ag, "setRef");
function bx(...n) {
  return (i) => {
    let a = !1;
    const r = n.map((c) => {
      const f = ag(c, i);
      return !a && typeof f == "function" && (a = !0), f;
    });
    if (a)
      return () => {
        for (let c = 0; c < r.length; c++) {
          const f = r[c];
          typeof f == "function" ? f() : ag(n[c], null);
        }
      };
  };
}
Lg(bx, "composeRefs");
function Hg(...n) {
  return h.useCallback(bx(...n), n);
}
Lg(Hg, "useComposedRefs");
var uO = Object.defineProperty, Cx = (n, i) => uO(n, "name", { value: i, configurable: !0 });
function cO(n) {
  return !(!n || {}.toString.call(n) !== "[object Function]");
}
Cx(cO, "isFunction");
function wx(n) {
  return typeof n == "object" && n !== null && "then" in n;
}
Cx(wx, "isPromiseLike");
var sO = Object.defineProperty, Ex = (n, i) => sO(n, "name", { value: i, configurable: !0 }), R0 = Pt[" use ".trim().toString()], fO = Symbol.for("react.lazy");
function Ml(n) {
  return n != null && typeof n == "object" && "$$typeof" in n && n.$$typeof === fO && "_payload" in n && wx(n._payload);
}
Ex(Ml, "isLazyComponent");
function hi(n) {
  let i = n;
  for (; Ml(i) && typeof R0 == "function"; )
    i = R0(i._payload);
  return i;
}
Ex(hi, "useUnwrappedLazy");
var dO = Object.defineProperty, Kn = (n, i) => dO(n, "name", { value: i, configurable: !0 }), T0 = Pt[" use ".trim().toString()];
// @__NO_SIDE_EFFECTS__
function _x(n) {
  const i = h.forwardRef((a, r) => {
    let { children: c, ...f } = a, d = null, g = !1;
    const p = [];
    c = hi(c), h.Children.forEach(c, (S) => {
      var w;
      if (Ax(S)) {
        g = !0;
        const _ = S;
        let E = "child" in _.props ? _.props.child : _.props.children;
        for (; Ml(E) && typeof T0 == "function"; )
          E = T0(E._payload);
        d = pO(_, E), p.push((w = d == null ? void 0 : d.props) == null ? void 0 : w.children);
      } else
        p.push(S);
    }), d ? d = h.cloneElement(d, void 0, p) : (
      // A `Slottable` was found but it didn't resolve to a single element (e.g.
      // it wrapped multiple elements, text, or a render-prop `child` that
      // wasn't an element). Don't fall back to treating the `Slottable` wrapper
      // itself as the slot target — throw a descriptive error below instead.
      !g && h.Children.count(c) === 1 && h.isValidElement(c) && (d = c)
    );
    const y = d ? Ox(d) : void 0, b = Hg(r, y);
    if (!d) {
      if (c || c === 0)
        throw new Error(
          g ? vO(n) : mO(n)
        );
      return c;
    }
    const v = Tx(f, d.props ?? {});
    return d.type !== h.Fragment && (v.ref = r ? b : y), h.cloneElement(d, v);
  });
  return i.displayName = `${n}.Slot`, i;
}
Kn(_x, "createSlot");
var Rx = Symbol.for("radix.slottable");
// @__NO_SIDE_EFFECTS__
function gO(n) {
  const i = /* @__PURE__ */ Kn((a) => "child" in a ? a.children(a.child) : a.children, "Slottable");
  return i.displayName = `${n}.Slottable`, i.__radixId = Rx, i;
}
Kn(gO, "createSlottable");
var pO = /* @__PURE__ */ Kn((n, i) => "child" in n.props ? h.isValidElement(i) ? h.cloneElement(i, void 0, n.props.children(i.props.children)) : null : h.isValidElement(i) ? i : null, "getSlottableElementFromSlottable");
function Tx(n, i) {
  const a = { ...i };
  for (const r in i) {
    const c = n[r], f = i[r];
    /^on[A-Z]/.test(r) ? c && f ? a[r] = (...g) => {
      const p = f(...g);
      return c(...g), p;
    } : c && (a[r] = c) : r === "style" ? a[r] = { ...c, ...f } : r === "className" ? a[r] = [c, f].filter(Boolean).join(" ") : r === "aria-describedby" && (a[r] = Dx(f, c));
  }
  return { ...n, ...a };
}
Kn(Tx, "mergeProps");
function Ox(n) {
  var r, c;
  let i = (r = Object.getOwnPropertyDescriptor(n.props, "ref")) == null ? void 0 : r.get, a = i && "isReactWarning" in i && i.isReactWarning;
  return a ? n.ref : (i = (c = Object.getOwnPropertyDescriptor(n, "ref")) == null ? void 0 : c.get, a = i && "isReactWarning" in i && i.isReactWarning, a ? n.props.ref : n.props.ref || n.ref);
}
Kn(Ox, "getElementRef");
function Ax(n) {
  return h.isValidElement(n) && typeof n.type == "function" && "__radixId" in n.type && n.type.__radixId === Rx;
}
Kn(Ax, "isSlottable");
function Dx(...n) {
  const i = /* @__PURE__ */ new Set();
  for (const a of n)
    if (typeof a == "string")
      for (const r of String(a).trim().split(/\s+/))
        r && i.add(r);
  return i.size > 0 ? Array.from(i).join(" ") : void 0;
}
Kn(Dx, "concatAriaDescribedby");
var mO = /* @__PURE__ */ Kn((n) => `${n} failed to slot onto its children. Expected a single React element child or \`Slottable\`.`, "createSlotError"), vO = /* @__PURE__ */ Kn((n) => `${n} failed to slot onto its \`Slottable\`. Expected \`Slottable\` to receive a single React element child.`, "createSlottableError"), hO = Object.defineProperty, yO = (n, i) => hO(n, "name", { value: i, configurable: !0 }), SO = [
  "a",
  "button",
  "div",
  "form",
  "h2",
  "h3",
  "img",
  "input",
  "label",
  "li",
  "nav",
  "ol",
  "p",
  "select",
  "span",
  "svg",
  "ul"
], xO = SO.reduce((n, i) => {
  const a = /* @__PURE__ */ _x(`Primitive.${i}`), r = h.forwardRef((c, f) => {
    const { asChild: d, ...g } = c, p = d ? a : i;
    return typeof window < "u" && (window[Symbol.for("radix-ui")] = !0), /* @__PURE__ */ x.jsx(p, { ...g, ref: f });
  });
  return r.displayName = `Primitive.${i}`, { ...n, [i]: r };
}, {});
function Nx(n, i) {
  n && yn.flushSync(() => n.dispatchEvent(i));
}
yO(Nx, "dispatchDiscreteCustomEvent");
var bO = Object.defineProperty, CO = (n, i) => bO(n, "name", { value: i, configurable: !0 }), O0 = Pt[" useInsertionEffect ".trim().toString()];
function Fn(n) {
  const i = h.useRef(n);
  return typeof O0 == "function" ? O0(() => {
    i.current = n;
  }) : nt(() => {
    i.current = n;
  }), h.useMemo(() => ((...a) => {
    var r;
    return (r = i.current) == null ? void 0 : r.call(i, ...a);
  }), []);
}
CO(Fn, "useCallbackRef");
var wO = Object.defineProperty, st = (n, i) => wO(n, "name", { value: i, configurable: !0 }), rg = "dismissableLayer.update", EO = "dismissableLayer.pointerDownOutside", _O = "dismissableLayer.focusOutside", A0, Mx = h.createContext({
  layers: /* @__PURE__ */ new Set(),
  layersWithOutsidePointerEventsDisabled: /* @__PURE__ */ new Set(),
  branches: /* @__PURE__ */ new Set(),
  // Outside elements that belong to a layer's own dismiss affordance (eg, a
  // dialog overlay). Pressing them should dismiss the layer regardless of
  // whether or not they stop propagation.
  //
  // See https://github.com/radix-ui/primitives/issues/3346
  dismissableSurfaces: /* @__PURE__ */ new Set()
}), zx = /* @__PURE__ */ h.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ st(function(i, a) {
    const {
      disableOutsidePointerEvents: r = !1,
      deferPointerDownOutside: c = !1,
      onEscapeKeyDown: f,
      onPointerDownOutside: d,
      onFocusOutside: g,
      onInteractOutside: p,
      onDismiss: y,
      ...b
    } = i, v = h.useContext(Mx), [S, w] = h.useState(null), _ = (S == null ? void 0 : S.ownerDocument) ?? (globalThis == null ? void 0 : globalThis.document), [, E] = h.useState({}), R = Hg(a, w), T = Array.from(v.layers), [B] = [
      ...v.layersWithOutsidePointerEventsDisabled
    ].slice(-1), U = B ? T.indexOf(B) : -1, z = S ? T.indexOf(S) : -1, M = v.layersWithOutsidePointerEventsDisabled.size > 0 || r, $ = z >= U, H = h.useRef(!1), G = Lx(
      (Q) => {
        d == null || d(Q), p == null || p(Q), Q.defaultPrevented || y == null || y();
      },
      {
        ownerDocument: _,
        deferPointerDownOutside: c,
        isDeferredPointerDownOutsideRef: H,
        dismissableSurfaces: v.dismissableSurfaces,
        shouldHandlePointerDownOutside: h.useCallback(
          (Q) => {
            if (!(Q instanceof Node))
              return !1;
            const se = [...v.branches].some(
              (ge) => ge.contains(Q)
            );
            return $ && !se;
          },
          [v.branches, $]
        )
      }
    ), k = Hx((Q) => {
      if (c && H.current)
        return;
      const se = Q.target;
      [...v.branches].some((de) => de.contains(se)) || (g == null || g(Q), p == null || p(Q), Q.defaultPrevented || y == null || y());
    }, _), J = S ? z === T.length - 1 : !1, Z = Fn((Q) => {
      Q.key === "Escape" && (Q.isComposing || Q.keyCode === 229 || (f == null || f(Q), !Q.defaultPrevented && y && (Q.preventDefault(), y())));
    });
    return h.useEffect(() => {
      if (J)
        return _.addEventListener("keydown", Z, { capture: !0 }), () => _.removeEventListener("keydown", Z, { capture: !0 });
    }, [_, J, Z]), h.useEffect(() => {
      if (S)
        return r && (v.layersWithOutsidePointerEventsDisabled.size === 0 && (A0 = _.body.style.pointerEvents, _.body.style.pointerEvents = "none"), v.layersWithOutsidePointerEventsDisabled.add(S)), v.layers.add(S), ug(), () => {
          r && (v.layersWithOutsidePointerEventsDisabled.delete(S), v.layersWithOutsidePointerEventsDisabled.size === 0 && (_.body.style.pointerEvents = A0));
        };
    }, [S, _, r, v]), h.useEffect(() => () => {
      S && (v.layers.delete(S), v.layersWithOutsidePointerEventsDisabled.delete(S), ug());
    }, [S, v]), h.useEffect(() => {
      const Q = /* @__PURE__ */ st(() => E({}), "handleUpdate");
      return document.addEventListener(rg, Q), () => document.removeEventListener(rg, Q);
    }, []), /* @__PURE__ */ x.jsx(
      xO.div,
      {
        ...b,
        ref: R,
        style: {
          pointerEvents: M ? $ ? "auto" : "none" : void 0,
          ...i.style
        },
        onFocusCapture: We(i.onFocusCapture, k.onFocusCapture),
        onBlurCapture: We(i.onBlurCapture, k.onBlurCapture),
        onPointerDownCapture: We(
          i.onPointerDownCapture,
          G.onPointerDownCapture
        )
      }
    );
  }, "DismissableLayer")
), D0 = /* @__PURE__ */ st(() => {
}, "NOOP_CLICK_LISTENER_FOR_IOS_SAFARI_TAPS");
function jx() {
  const n = h.useContext(Mx), [i, a] = h.useState(null);
  return h.useEffect(() => {
    if (i)
      return n.dismissableSurfaces.add(i), i.addEventListener("click", D0), () => {
        n.dismissableSurfaces.delete(i), i.removeEventListener("click", D0);
      };
  }, [i, n.dismissableSurfaces]), a;
}
st(jx, "useDismissableLayerSurface");
var RO = /* @__PURE__ */ st(() => !0, "IS_TRUE");
function Lx(n, i) {
  const {
    ownerDocument: a = globalThis == null ? void 0 : globalThis.document,
    deferPointerDownOutside: r = !1,
    isDeferredPointerDownOutsideRef: c,
    dismissableSurfaces: f,
    shouldHandlePointerDownOutside: d = RO
  } = i, g = Fn(n), p = h.useRef(!1), y = h.useRef(!1), b = h.useRef(/* @__PURE__ */ new Map()), v = h.useRef((S) => {
  });
  return h.useEffect(() => {
    let S = !0;
    const w = /* @__PURE__ */ new Set();
    function _() {
      y.current = !1, c.current = !1, b.current.clear();
    }
    st(_, "resetOutsideInteraction");
    function E() {
      return Array.from(b.current.values()).some(Boolean);
    }
    st(E, "isOutsideInteractionIntercepted");
    function R(M) {
      if (!y.current)
        return;
      const $ = M.target;
      if ($ instanceof Node && [...f].some((G) => G.contains($)) || b.current.set(M.type, !0), M.type === "click") {
        const G = window.setTimeout(() => {
          w.delete(G), y.current && v.current(M);
        }, 0);
        w.add(G);
      }
    }
    st(R, "handleInteractionCapture");
    function T(M) {
      y.current && b.current.set(M.type, !1);
    }
    st(T, "handleInteractionBubble");
    const B = /* @__PURE__ */ st((M) => {
      if (M.target && !p.current) {
        let $ = function() {
          a.removeEventListener("click", v.current);
          const G = E();
          _(), G || Ug(
            EO,
            g,
            H,
            { discrete: !0 }
          );
        };
        if (st($, "handleAndDispatchPointerDownOutsideEvent"), !d(M.target)) {
          a.removeEventListener("click", v.current), _(), p.current = !1;
          return;
        }
        const H = { originalEvent: M };
        y.current = !0, c.current = r && M.button === 0, b.current.clear(), !r || M.button !== 0 ? $() : (a.removeEventListener("click", v.current), v.current = (G) => {
          if (G.isTrusted) {
            $();
            return;
          }
          queueMicrotask(() => {
            S && y.current && $();
          });
        }, a.addEventListener("click", v.current, { once: !0 }));
      } else
        a.removeEventListener("click", v.current), _();
      p.current = !1;
    }, "handlePointerDown"), U = [
      "pointerup",
      "mousedown",
      "mouseup",
      "touchstart",
      "touchend",
      "click"
    ];
    for (const M of U)
      a.addEventListener(M, R, !0), a.addEventListener(M, T);
    const z = window.setTimeout(() => {
      w.delete(z), a.addEventListener("pointerdown", B);
    }, 0);
    return w.add(z), () => {
      S = !1, _();
      for (const M of w)
        window.clearTimeout(M);
      a.removeEventListener("pointerdown", B), a.removeEventListener("click", v.current);
      for (const M of U)
        a.removeEventListener(M, R, !0), a.removeEventListener(M, T);
    };
  }, [
    a,
    g,
    r,
    c,
    f,
    d
  ]), {
    // ensures we check React component tree (not just DOM tree)
    onPointerDownCapture: /* @__PURE__ */ st(() => p.current = !0, "onPointerDownCapture")
  };
}
st(Lx, "usePointerDownOutside");
function Hx(n, i = globalThis == null ? void 0 : globalThis.document) {
  const a = Fn(n), r = h.useRef(!1);
  return h.useEffect(() => {
    const c = /* @__PURE__ */ st((f) => {
      f.target && !r.current && Ug(_O, a, { originalEvent: f }, {
        discrete: !1
      });
    }, "handleFocus");
    return i.addEventListener("focusin", c), () => i.removeEventListener("focusin", c);
  }, [i, a]), {
    onFocusCapture: /* @__PURE__ */ st(() => r.current = !0, "onFocusCapture"),
    onBlurCapture: /* @__PURE__ */ st(() => r.current = !1, "onBlurCapture")
  };
}
st(Hx, "useFocusOutside");
function ug() {
  const n = new CustomEvent(rg);
  document.dispatchEvent(n);
}
st(ug, "dispatchUpdate");
function Ug(n, i, a, { discrete: r }) {
  const c = a.originalEvent.target, f = new CustomEvent(n, { bubbles: !1, cancelable: !0, detail: a });
  i && c.addEventListener(n, i, { once: !0 }), r ? Nx(c, f) : c.dispatchEvent(f);
}
st(Ug, "handleAndDispatchCustomEvent");
var TO = Object.defineProperty, $g = (n, i) => TO(n, "name", { value: i, configurable: !0 });
function cg(n, i) {
  if (typeof n == "function")
    return n(i);
  n != null && (n.current = i);
}
$g(cg, "setRef");
function Ux(...n) {
  return (i) => {
    let a = !1;
    const r = n.map((c) => {
      const f = cg(c, i);
      return !a && typeof f == "function" && (a = !0), f;
    });
    if (a)
      return () => {
        for (let c = 0; c < r.length; c++) {
          const f = r[c];
          typeof f == "function" ? f() : cg(n[c], null);
        }
      };
  };
}
$g(Ux, "composeRefs");
function Vg(...n) {
  return h.useCallback(Ux(...n), n);
}
$g(Vg, "useComposedRefs");
var OO = Object.defineProperty, Qn = (n, i) => OO(n, "name", { value: i, configurable: !0 }), N0 = Pt[" use ".trim().toString()];
// @__NO_SIDE_EFFECTS__
function $x(n) {
  const i = h.forwardRef((a, r) => {
    let { children: c, ...f } = a, d = null, g = !1;
    const p = [];
    c = hi(c), h.Children.forEach(c, (S) => {
      var w;
      if (Ix(S)) {
        g = !0;
        const _ = S;
        let E = "child" in _.props ? _.props.child : _.props.children;
        for (; Ml(E) && typeof N0 == "function"; )
          E = N0(E._payload);
        d = DO(_, E), p.push((w = d == null ? void 0 : d.props) == null ? void 0 : w.children);
      } else
        p.push(S);
    }), d ? d = h.cloneElement(d, void 0, p) : (
      // A `Slottable` was found but it didn't resolve to a single element (e.g.
      // it wrapped multiple elements, text, or a render-prop `child` that
      // wasn't an element). Don't fall back to treating the `Slottable` wrapper
      // itself as the slot target — throw a descriptive error below instead.
      !g && h.Children.count(c) === 1 && h.isValidElement(c) && (d = c)
    );
    const y = d ? Bx(d) : void 0, b = Vg(r, y);
    if (!d) {
      if (c || c === 0)
        throw new Error(
          g ? MO(n) : NO(n)
        );
      return c;
    }
    const v = Px(f, d.props ?? {});
    return d.type !== h.Fragment && (v.ref = r ? b : y), h.cloneElement(d, v);
  });
  return i.displayName = `${n}.Slot`, i;
}
Qn($x, "createSlot");
var Vx = Symbol.for("radix.slottable");
// @__NO_SIDE_EFFECTS__
function AO(n) {
  const i = /* @__PURE__ */ Qn((a) => "child" in a ? a.children(a.child) : a.children, "Slottable");
  return i.displayName = `${n}.Slottable`, i.__radixId = Vx, i;
}
Qn(AO, "createSlottable");
var DO = /* @__PURE__ */ Qn((n, i) => "child" in n.props ? h.isValidElement(i) ? h.cloneElement(i, void 0, n.props.children(i.props.children)) : null : h.isValidElement(i) ? i : null, "getSlottableElementFromSlottable");
function Px(n, i) {
  const a = { ...i };
  for (const r in i) {
    const c = n[r], f = i[r];
    /^on[A-Z]/.test(r) ? c && f ? a[r] = (...g) => {
      const p = f(...g);
      return c(...g), p;
    } : c && (a[r] = c) : r === "style" ? a[r] = { ...c, ...f } : r === "className" ? a[r] = [c, f].filter(Boolean).join(" ") : r === "aria-describedby" && (a[r] = Gx(f, c));
  }
  return { ...n, ...a };
}
Qn(Px, "mergeProps");
function Bx(n) {
  var r, c;
  let i = (r = Object.getOwnPropertyDescriptor(n.props, "ref")) == null ? void 0 : r.get, a = i && "isReactWarning" in i && i.isReactWarning;
  return a ? n.ref : (i = (c = Object.getOwnPropertyDescriptor(n, "ref")) == null ? void 0 : c.get, a = i && "isReactWarning" in i && i.isReactWarning, a ? n.props.ref : n.props.ref || n.ref);
}
Qn(Bx, "getElementRef");
function Ix(n) {
  return h.isValidElement(n) && typeof n.type == "function" && "__radixId" in n.type && n.type.__radixId === Vx;
}
Qn(Ix, "isSlottable");
function Gx(...n) {
  const i = /* @__PURE__ */ new Set();
  for (const a of n)
    if (typeof a == "string")
      for (const r of String(a).trim().split(/\s+/))
        r && i.add(r);
  return i.size > 0 ? Array.from(i).join(" ") : void 0;
}
Qn(Gx, "concatAriaDescribedby");
var NO = /* @__PURE__ */ Qn((n) => `${n} failed to slot onto its children. Expected a single React element child or \`Slottable\`.`, "createSlotError"), MO = /* @__PURE__ */ Qn((n) => `${n} failed to slot onto its \`Slottable\`. Expected \`Slottable\` to receive a single React element child.`, "createSlottableError"), zO = Object.defineProperty, jO = (n, i) => zO(n, "name", { value: i, configurable: !0 }), LO = [
  "a",
  "button",
  "div",
  "form",
  "h2",
  "h3",
  "img",
  "input",
  "label",
  "li",
  "nav",
  "ol",
  "p",
  "select",
  "span",
  "svg",
  "ul"
], HO = LO.reduce((n, i) => {
  const a = /* @__PURE__ */ $x(`Primitive.${i}`), r = h.forwardRef((c, f) => {
    const { asChild: d, ...g } = c, p = d ? a : i;
    return typeof window < "u" && (window[Symbol.for("radix-ui")] = !0), /* @__PURE__ */ x.jsx(p, { ...g, ref: f });
  });
  return r.displayName = `Primitive.${i}`, { ...n, [i]: r };
}, {});
function UO(n, i) {
  n && yn.flushSync(() => n.dispatchEvent(i));
}
jO(UO, "dispatchDiscreteCustomEvent");
var $O = Object.defineProperty, rt = (n, i) => $O(n, "name", { value: i, configurable: !0 }), Id = "focusScope.autoFocusOnMount", Gd = "focusScope.autoFocusOnUnmount", M0 = { bubbles: !1, cancelable: !0 }, qx = /* @__PURE__ */ h.forwardRef(
  /* @__PURE__ */ rt(function(i, a) {
    const {
      loop: r = !1,
      trapped: c = !1,
      branches: f,
      onMountAutoFocus: d,
      onUnmountAutoFocus: g,
      ...p
    } = i, [y, b] = h.useState(null), v = Fn(d), S = Fn(g), w = h.useRef(null), _ = Vg(a, b), E = h.useRef(f);
    h.useEffect(() => {
      E.current = f;
    });
    const R = h.useCallback(
      (U) => {
        if (!U)
          return !1;
        if (y != null && y.contains(U))
          return !0;
        const z = E.current;
        return z ? z.some((M) => M.contains(U)) : !1;
      },
      [y]
    ), T = h.useRef({
      paused: !1,
      pause() {
        this.paused = !0;
      },
      resume() {
        this.paused = !1;
      }
    }).current;
    h.useEffect(() => {
      if (!c)
        return;
      function U(H) {
        if (T.paused || !y)
          return;
        const G = H.target;
        R(G) ? w.current = G : xl(w.current, { select: !0 });
      }
      rt(U, "handleFocusIn");
      function z(H) {
        if (T.paused || !y)
          return;
        const G = H.relatedTarget;
        G !== null && (R(G) || xl(w.current, { select: !0 }));
      }
      rt(z, "handleFocusOut");
      function M(H) {
        if (document.activeElement === document.body && !R(w.current)) {
          for (const k of H)
            if (k.removedNodes.length > 0) {
              xl(y);
              return;
            }
        }
      }
      rt(M, "handleMutations"), document.addEventListener("focusin", U), document.addEventListener("focusout", z);
      const $ = new MutationObserver(M);
      return y && $.observe(y, { childList: !0, subtree: !0 }), () => {
        document.removeEventListener("focusin", U), document.removeEventListener("focusout", z), $.disconnect();
      };
    }, [c, y, T.paused, R]), h.useEffect(() => {
      if (y) {
        z0.add(T);
        const U = document.activeElement;
        if (!y.contains(U)) {
          const M = new CustomEvent(Id, M0);
          y.addEventListener(Id, v), y.dispatchEvent(M), M.defaultPrevented || (Kx(Wx(Pg(y)), { select: !0 }), document.activeElement === U && xl(y));
        }
        return () => {
          y.removeEventListener(Id, v);
          const M = y.ownerDocument, $ = CustomEvent;
          setTimeout(() => {
            const H = new $(Gd, M0);
            y.addEventListener(Gd, S), y.dispatchEvent(H), H.defaultPrevented || xl(U ?? M.body, { select: !0 }), y.removeEventListener(Gd, S), z0.remove(T);
          }, 0);
        };
      }
    }, [y, v, S, T]);
    const B = h.useCallback(
      (U) => {
        if (!r && !c || T.paused || U.nativeEvent.isComposing || U.keyCode === 229)
          return;
        const z = U.key === "Tab" && !U.altKey && !U.ctrlKey && !U.metaKey, M = document.activeElement;
        if (z && M) {
          const $ = U.currentTarget, [H, G] = Qx($);
          H && G ? !U.shiftKey && M === G ? (U.preventDefault(), r && xl(H, { select: !0 })) : U.shiftKey && M === H && (U.preventDefault(), r && xl(G, { select: !0 })) : M === $ && U.preventDefault();
        }
      },
      [r, c, T.paused]
    );
    return /* @__PURE__ */ x.jsx(HO.div, { tabIndex: -1, ...p, ref: _, onKeyDown: B });
  }, "FocusScope")
), Fx = h.createContext(null);
function Yx({ registry: n, children: i }) {
  return n ? /* @__PURE__ */ x.jsx(Fx.Provider, { value: n, children: i }) : i;
}
rt(Yx, "FocusScopeBranchProvider");
function Xx() {
  const [n, i] = h.useState([]), a = h.useMemo(
    () => ({
      add: /* @__PURE__ */ rt((r) => i((c) => c.includes(r) ? c : [...c, r]), "add"),
      remove: /* @__PURE__ */ rt((r) => i((c) => c.filter((f) => f !== r)), "remove")
    }),
    []
  );
  return { nodes: n, registry: a };
}
rt(Xx, "useFocusScopeBranchRegistry");
function VO(n) {
  const i = h.useContext(Fx);
  h.useEffect(() => {
    if (!(!n || !i))
      return i.add(n), () => i.remove(n);
  }, [n, i]);
}
rt(VO, "useFocusScopeBranch");
function Kx(n, { select: i = !1 } = {}) {
  const a = document.activeElement;
  for (const r of n)
    if (xl(r, { select: i }), document.activeElement !== a) return;
}
rt(Kx, "focusFirst");
function Qx(n) {
  const i = Pg(n), a = sg(i, n), r = sg(i.reverse(), n);
  return [a, r];
}
rt(Qx, "getTabbableEdges");
function Pg(n) {
  const i = [], r = n.ownerDocument.createTreeWalker(n, NodeFilter.SHOW_ELEMENT, {
    acceptNode: /* @__PURE__ */ rt((c) => {
      const f = c.tagName === "INPUT" && c.type === "hidden";
      return c.disabled || c.hidden || f ? NodeFilter.FILTER_SKIP : c.tabIndex >= 0 ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_SKIP;
    }, "acceptNode")
  });
  for (; r.nextNode(); )
    i.push(r.currentNode);
  return i;
}
rt(Pg, "getTabbableCandidates");
function sg(n, i) {
  const a = typeof i.checkVisibility == "function" && i.checkVisibility({ checkVisibilityCSS: !0 });
  for (const r of n)
    if (!(a ? !r.checkVisibility({ checkVisibilityCSS: !0 }) : Zx(r, { upTo: i })))
      return r;
}
rt(sg, "findVisible");
function Zx(n, { upTo: i }) {
  if (getComputedStyle(n).visibility === "hidden") return !0;
  for (; n; ) {
    if (i !== void 0 && n === i) return !1;
    if (getComputedStyle(n).display === "none") return !0;
    n = n.parentElement;
  }
  return !1;
}
rt(Zx, "isHidden");
function kx(n) {
  return n.tagName === "INPUT" && typeof n.select == "function";
}
rt(kx, "isSelectableInput");
function xl(n, { select: i = !1 } = {}) {
  if (n && n.focus) {
    const r = (n.ownerDocument ?? document).activeElement;
    n.focus({ preventScroll: !0 }), n !== r && kx(n) && i && n.select();
  }
}
rt(xl, "focus");
var z0 = Jx();
function Jx() {
  let n = [];
  return {
    add(i) {
      const a = n[0];
      i !== a && (a == null || a.pause()), n = fg(n, i), n.unshift(i);
    },
    remove(i) {
      var a;
      n = fg(n, i), (a = n[0]) == null || a.resume();
    }
  };
}
rt(Jx, "createFocusScopesStack");
function fg(n, i) {
  const a = [...n], r = a.indexOf(i);
  return r !== -1 && a.splice(r, 1), a;
}
rt(fg, "arrayRemove");
function Wx(n) {
  return n.filter((i) => i.tagName !== "A");
}
rt(Wx, "removeLinks");
var PO = Object.defineProperty, Bg = (n, i) => PO(n, "name", { value: i, configurable: !0 });
function dg(n, i) {
  if (typeof n == "function")
    return n(i);
  n != null && (n.current = i);
}
Bg(dg, "setRef");
function eb(...n) {
  return (i) => {
    let a = !1;
    const r = n.map((c) => {
      const f = dg(c, i);
      return !a && typeof f == "function" && (a = !0), f;
    });
    if (a)
      return () => {
        for (let c = 0; c < r.length; c++) {
          const f = r[c];
          typeof f == "function" ? f() : dg(n[c], null);
        }
      };
  };
}
Bg(eb, "composeRefs");
function tb(...n) {
  return h.useCallback(eb(...n), n);
}
Bg(tb, "useComposedRefs");
var BO = Object.defineProperty, Zn = (n, i) => BO(n, "name", { value: i, configurable: !0 }), j0 = Pt[" use ".trim().toString()];
// @__NO_SIDE_EFFECTS__
function nb(n) {
  const i = h.forwardRef((a, r) => {
    let { children: c, ...f } = a, d = null, g = !1;
    const p = [];
    c = hi(c), h.Children.forEach(c, (S) => {
      var w;
      if (ab(S)) {
        g = !0;
        const _ = S;
        let E = "child" in _.props ? _.props.child : _.props.children;
        for (; Ml(E) && typeof j0 == "function"; )
          E = j0(E._payload);
        d = GO(_, E), p.push((w = d == null ? void 0 : d.props) == null ? void 0 : w.children);
      } else
        p.push(S);
    }), d ? d = h.cloneElement(d, void 0, p) : (
      // A `Slottable` was found but it didn't resolve to a single element (e.g.
      // it wrapped multiple elements, text, or a render-prop `child` that
      // wasn't an element). Don't fall back to treating the `Slottable` wrapper
      // itself as the slot target — throw a descriptive error below instead.
      !g && h.Children.count(c) === 1 && h.isValidElement(c) && (d = c)
    );
    const y = d ? ob(d) : void 0, b = tb(r, y);
    if (!d) {
      if (c || c === 0)
        throw new Error(
          g ? FO(n) : qO(n)
        );
      return c;
    }
    const v = ib(f, d.props ?? {});
    return d.type !== h.Fragment && (v.ref = r ? b : y), h.cloneElement(d, v);
  });
  return i.displayName = `${n}.Slot`, i;
}
Zn(nb, "createSlot");
var lb = Symbol.for("radix.slottable");
// @__NO_SIDE_EFFECTS__
function IO(n) {
  const i = /* @__PURE__ */ Zn((a) => "child" in a ? a.children(a.child) : a.children, "Slottable");
  return i.displayName = `${n}.Slottable`, i.__radixId = lb, i;
}
Zn(IO, "createSlottable");
var GO = /* @__PURE__ */ Zn((n, i) => "child" in n.props ? h.isValidElement(i) ? h.cloneElement(i, void 0, n.props.children(i.props.children)) : null : h.isValidElement(i) ? i : null, "getSlottableElementFromSlottable");
function ib(n, i) {
  const a = { ...i };
  for (const r in i) {
    const c = n[r], f = i[r];
    /^on[A-Z]/.test(r) ? c && f ? a[r] = (...g) => {
      const p = f(...g);
      return c(...g), p;
    } : c && (a[r] = c) : r === "style" ? a[r] = { ...c, ...f } : r === "className" ? a[r] = [c, f].filter(Boolean).join(" ") : r === "aria-describedby" && (a[r] = rb(f, c));
  }
  return { ...n, ...a };
}
Zn(ib, "mergeProps");
function ob(n) {
  var r, c;
  let i = (r = Object.getOwnPropertyDescriptor(n.props, "ref")) == null ? void 0 : r.get, a = i && "isReactWarning" in i && i.isReactWarning;
  return a ? n.ref : (i = (c = Object.getOwnPropertyDescriptor(n, "ref")) == null ? void 0 : c.get, a = i && "isReactWarning" in i && i.isReactWarning, a ? n.props.ref : n.props.ref || n.ref);
}
Zn(ob, "getElementRef");
function ab(n) {
  return h.isValidElement(n) && typeof n.type == "function" && "__radixId" in n.type && n.type.__radixId === lb;
}
Zn(ab, "isSlottable");
function rb(...n) {
  const i = /* @__PURE__ */ new Set();
  for (const a of n)
    if (typeof a == "string")
      for (const r of String(a).trim().split(/\s+/))
        r && i.add(r);
  return i.size > 0 ? Array.from(i).join(" ") : void 0;
}
Zn(rb, "concatAriaDescribedby");
var qO = /* @__PURE__ */ Zn((n) => `${n} failed to slot onto its children. Expected a single React element child or \`Slottable\`.`, "createSlotError"), FO = /* @__PURE__ */ Zn((n) => `${n} failed to slot onto its \`Slottable\`. Expected \`Slottable\` to receive a single React element child.`, "createSlottableError"), YO = Object.defineProperty, XO = (n, i) => YO(n, "name", { value: i, configurable: !0 }), KO = [
  "a",
  "button",
  "div",
  "form",
  "h2",
  "h3",
  "img",
  "input",
  "label",
  "li",
  "nav",
  "ol",
  "p",
  "select",
  "span",
  "svg",
  "ul"
], QO = KO.reduce((n, i) => {
  const a = /* @__PURE__ */ nb(`Primitive.${i}`), r = h.forwardRef((c, f) => {
    const { asChild: d, ...g } = c, p = d ? a : i;
    return typeof window < "u" && (window[Symbol.for("radix-ui")] = !0), /* @__PURE__ */ x.jsx(p, { ...g, ref: f });
  });
  return r.displayName = `Primitive.${i}`, { ...n, [i]: r };
}, {});
function ZO(n, i) {
  n && yn.flushSync(() => n.dispatchEvent(i));
}
XO(ZO, "dispatchDiscreteCustomEvent");
var kO = Object.defineProperty, JO = (n, i) => kO(n, "name", { value: i, configurable: !0 }), ub = /* @__PURE__ */ h.forwardRef(
  /* @__PURE__ */ JO(function(i, a) {
    var p;
    const { container: r, ...c } = i, [f, d] = h.useState(!1);
    nt(() => d(!0), []);
    const g = r || f && ((p = globalThis == null ? void 0 : globalThis.document) == null ? void 0 : p.body);
    return g ? yn.createPortal(/* @__PURE__ */ x.jsx(QO.div, { ...c, ref: a }), g) : null;
  }, "Portal")
), WO = Object.defineProperty, _l = (n, i) => WO(n, "name", { value: i, configurable: !0 });
function cb(n, i) {
  return h.useReducer((a, r) => i[a][r] ?? a, n);
}
_l(cb, "useStateMachine");
var Sc = /* @__PURE__ */ _l((n) => {
  const { present: i, children: a } = n, r = sb(i), c = typeof a == "function" ? a({ present: r.isPresent }) : h.Children.only(a), f = fb(r.ref, db(c));
  return typeof a == "function" || r.isPresent ? h.cloneElement(c, { ref: f }) : null;
}, "Presence");
function sb(n) {
  const [i, a] = h.useState(), r = h.useRef(null), c = h.useRef(n), f = h.useRef("none"), d = h.useRef(void 0), g = n ? "mounted" : "unmounted", [p, y] = cb(g, {
    mounted: {
      UNMOUNT: "unmounted",
      ANIMATION_OUT: "unmountSuspended"
    },
    unmountSuspended: {
      MOUNT: "mounted",
      ANIMATION_END: "unmounted"
    },
    unmounted: {
      MOUNT: "mounted"
    }
  });
  return h.useEffect(() => {
    p === "mounted" ? (f.current = d.current ?? Zo(r.current), d.current = void 0) : f.current = "none";
  }, [p]), nt(() => {
    const b = r.current, v = c.current;
    if (v !== n) {
      const w = f.current, _ = Zo(b);
      n ? (d.current = _, y("MOUNT")) : _ === "none" || (b == null ? void 0 : b.display) === "none" ? y("UNMOUNT") : y(v && w !== _ ? "ANIMATION_OUT" : "UNMOUNT"), c.current = n;
    }
  }, [n, y]), nt(() => {
    if (i) {
      let b;
      const v = i.ownerDocument.defaultView ?? window, S = /* @__PURE__ */ _l((_) => {
        const R = Zo(r.current).includes(CSS.escape(_.animationName));
        if (_.target === i && R && (y("ANIMATION_END"), !c.current)) {
          const T = i.style.animationFillMode;
          i.style.animationFillMode = "forwards", b = v.setTimeout(() => {
            i.style.animationFillMode === "forwards" && (i.style.animationFillMode = T);
          });
        }
      }, "handleAnimationEnd"), w = /* @__PURE__ */ _l((_) => {
        _.target === i && (f.current = Zo(r.current));
      }, "handleAnimationStart");
      return i.addEventListener("animationstart", w), i.addEventListener("animationcancel", S), i.addEventListener("animationend", S), () => {
        v.clearTimeout(b), i.removeEventListener("animationstart", w), i.removeEventListener("animationcancel", S), i.removeEventListener("animationend", S);
      };
    } else
      y("ANIMATION_END");
  }, [i, y]), {
    isPresent: ["mounted", "unmountSuspended"].includes(p),
    ref: h.useCallback((b) => {
      if (b) {
        const v = getComputedStyle(b);
        r.current = v, d.current = Zo(v);
      } else
        r.current = null;
      a(b);
    }, [])
  };
}
_l(sb, "usePresence");
function gg(n, i) {
  if (typeof n == "function")
    return n(i);
  n != null && (n.current = i);
}
_l(gg, "setRef");
function fb(...n) {
  const i = h.useRef(n);
  return i.current = n, h.useCallback((a) => {
    const r = i.current;
    let c = !1;
    const f = r.map((d) => {
      const g = gg(d, a);
      return !c && typeof g == "function" && (c = !0), g;
    });
    if (c)
      return () => {
        for (let d = 0; d < f.length; d++) {
          const g = f[d];
          typeof g == "function" ? g() : gg(r[d], null);
        }
      };
  }, []);
}
_l(fb, "useStableComposedRefs");
function Zo(n) {
  return (n == null ? void 0 : n.animationName) || "none";
}
_l(Zo, "getAnimationName");
function db(n) {
  var r, c;
  let i = (r = Object.getOwnPropertyDescriptor(n.props, "ref")) == null ? void 0 : r.get, a = i && "isReactWarning" in i && i.isReactWarning;
  return a ? n.ref : (i = (c = Object.getOwnPropertyDescriptor(n, "ref")) == null ? void 0 : c.get, a = i && "isReactWarning" in i && i.isReactWarning, a ? n.props.ref : n.props.ref || n.ref);
}
_l(db, "getElementRef");
var eA = Object.defineProperty, kn = (n, i) => eA(n, "name", { value: i, configurable: !0 }), L0 = Pt[" use ".trim().toString()];
// @__NO_SIDE_EFFECTS__
function Ig(n) {
  const i = h.forwardRef((a, r) => {
    let { children: c, ...f } = a, d = null, g = !1;
    const p = [];
    c = hi(c), h.Children.forEach(c, (S) => {
      var w;
      if (vb(S)) {
        g = !0;
        const _ = S;
        let E = "child" in _.props ? _.props.child : _.props.children;
        for (; Ml(E) && typeof L0 == "function"; )
          E = L0(E._payload);
        d = nA(_, E), p.push((w = d == null ? void 0 : d.props) == null ? void 0 : w.children);
      } else
        p.push(S);
    }), d ? d = h.cloneElement(d, void 0, p) : (
      // A `Slottable` was found but it didn't resolve to a single element (e.g.
      // it wrapped multiple elements, text, or a render-prop `child` that
      // wasn't an element). Don't fall back to treating the `Slottable` wrapper
      // itself as the slot target — throw a descriptive error below instead.
      !g && h.Children.count(c) === 1 && h.isValidElement(c) && (d = c)
    );
    const y = d ? mb(d) : void 0, b = yc(r, y);
    if (!d) {
      if (c || c === 0)
        throw new Error(
          g ? iA(n) : lA(n)
        );
      return c;
    }
    const v = pb(f, d.props ?? {});
    return d.type !== h.Fragment && (v.ref = r ? b : y), h.cloneElement(d, v);
  });
  return i.displayName = `${n}.Slot`, i;
}
kn(Ig, "createSlot");
var gb = Symbol.for("radix.slottable");
// @__NO_SIDE_EFFECTS__
function tA(n) {
  const i = /* @__PURE__ */ kn((a) => "child" in a ? a.children(a.child) : a.children, "Slottable");
  return i.displayName = `${n}.Slottable`, i.__radixId = gb, i;
}
kn(tA, "createSlottable");
var nA = /* @__PURE__ */ kn((n, i) => "child" in n.props ? h.isValidElement(i) ? h.cloneElement(i, void 0, n.props.children(i.props.children)) : null : h.isValidElement(i) ? i : null, "getSlottableElementFromSlottable");
function pb(n, i) {
  const a = { ...i };
  for (const r in i) {
    const c = n[r], f = i[r];
    /^on[A-Z]/.test(r) ? c && f ? a[r] = (...g) => {
      const p = f(...g);
      return c(...g), p;
    } : c && (a[r] = c) : r === "style" ? a[r] = { ...c, ...f } : r === "className" ? a[r] = [c, f].filter(Boolean).join(" ") : r === "aria-describedby" && (a[r] = hb(f, c));
  }
  return { ...n, ...a };
}
kn(pb, "mergeProps");
function mb(n) {
  var r, c;
  let i = (r = Object.getOwnPropertyDescriptor(n.props, "ref")) == null ? void 0 : r.get, a = i && "isReactWarning" in i && i.isReactWarning;
  return a ? n.ref : (i = (c = Object.getOwnPropertyDescriptor(n, "ref")) == null ? void 0 : c.get, a = i && "isReactWarning" in i && i.isReactWarning, a ? n.props.ref : n.props.ref || n.ref);
}
kn(mb, "getElementRef");
function vb(n) {
  return h.isValidElement(n) && typeof n.type == "function" && "__radixId" in n.type && n.type.__radixId === gb;
}
kn(vb, "isSlottable");
function hb(...n) {
  const i = /* @__PURE__ */ new Set();
  for (const a of n)
    if (typeof a == "string")
      for (const r of String(a).trim().split(/\s+/))
        r && i.add(r);
  return i.size > 0 ? Array.from(i).join(" ") : void 0;
}
kn(hb, "concatAriaDescribedby");
var lA = /* @__PURE__ */ kn((n) => `${n} failed to slot onto its children. Expected a single React element child or \`Slottable\`.`, "createSlotError"), iA = /* @__PURE__ */ kn((n) => `${n} failed to slot onto its \`Slottable\`. Expected \`Slottable\` to receive a single React element child.`, "createSlottableError"), oA = Object.defineProperty, aA = (n, i) => oA(n, "name", { value: i, configurable: !0 }), rA = [
  "a",
  "button",
  "div",
  "form",
  "h2",
  "h3",
  "img",
  "input",
  "label",
  "li",
  "nav",
  "ol",
  "p",
  "select",
  "span",
  "svg",
  "ul"
], xc = rA.reduce((n, i) => {
  const a = /* @__PURE__ */ Ig(`Primitive.${i}`), r = h.forwardRef((c, f) => {
    const { asChild: d, ...g } = c, p = d ? a : i;
    return typeof window < "u" && (window[Symbol.for("radix-ui")] = !0), /* @__PURE__ */ x.jsx(p, { ...g, ref: f });
  });
  return r.displayName = `Primitive.${i}`, { ...n, [i]: r };
}, {});
function uA(n, i) {
  n && yn.flushSync(() => n.dispatchEvent(i));
}
aA(uA, "dispatchDiscreteCustomEvent");
var cA = Object.defineProperty, Gg = (n, i) => cA(n, "name", { value: i, configurable: !0 }), Qu = 0, Bn = null;
function sA(n) {
  return bc(), n.children;
}
Gg(sA, "FocusGuards");
function bc() {
  h.useEffect(() => {
    Bn || (Bn = { start: pg(), end: pg() });
    const { start: n, end: i } = Bn;
    return document.body.firstElementChild !== n && document.body.insertAdjacentElement("afterbegin", n), document.body.lastElementChild !== i && document.body.insertAdjacentElement("beforeend", i), Qu++, () => {
      Qu === 1 && (Bn == null || Bn.start.remove(), Bn == null || Bn.end.remove(), Bn = null), Qu = Math.max(0, Qu - 1);
    };
  }, []);
}
Gg(bc, "useFocusGuards");
function pg() {
  const n = document.createElement("span");
  return n.setAttribute("data-radix-focus-guard", ""), n.tabIndex = 0, n.style.outline = "none", n.style.opacity = "0", n.style.position = "fixed", n.style.pointerEvents = "none", n;
}
Gg(pg, "createFocusGuard");
var fA = Object.defineProperty, zl = (n, i) => fA(n, "name", { value: i, configurable: !0 }), nr = /* @__PURE__ */ new WeakMap(), Zu = /* @__PURE__ */ new WeakMap(), qd = 0, Fd = /* @__PURE__ */ new Map(), dA = /* @__PURE__ */ new Set([
  //
  "link",
  "meta",
  "noscript",
  "script",
  "style",
  "template"
]), gA = "[aria-live], [data-radix-aria-hidden-exclude]", mg = "radix-aria-hidden-exclude-mount", vg = "radix-aria-hidden-exclude-unmount";
function pA(n) {
  n.dispatchEvent(new Event(mg, { bubbles: !0, composed: !0 }));
}
zl(pA, "notifyExcludedElementMounted");
function mA(n) {
  n.dispatchEvent(
    new Event(vg, { bubbles: !0, composed: !0 })
  );
}
zl(mA, "notifyExcludedElementUnmounting");
function qg(n) {
  return n && (n.host || qg(n.parentNode));
}
zl(qg, "unwrapHost");
function yb(n, i) {
  const a = /* @__PURE__ */ new Set();
  for (const r of i)
    if (n.contains(r))
      a.add(r);
    else {
      const c = qg(r);
      c && n.contains(c) && a.add(c);
    }
  return a;
}
zl(yb, "correctTargets");
function Fg(n, i, a, r) {
  const c = yb(i, n), f = Fd.get(a) ?? /* @__PURE__ */ new WeakMap();
  Fd.set(a, f);
  const d = /* @__PURE__ */ new Set(), g = /* @__PURE__ */ new WeakSet(), p = new Set(c);
  for (const M of i.querySelectorAll(gA))
    p.add(M);
  let y = /* @__PURE__ */ new Set(), b = /* @__PURE__ */ new Set(), v = !1;
  return S(i, p), qd++, i.addEventListener(mg, T), i.addEventListener(vg, B), () => {
    v = !0, i.removeEventListener(mg, T), i.removeEventListener(vg, B);
    for (const M of d)
      _(M);
    qd--, qd || (nr = /* @__PURE__ */ new WeakMap(), Zu = /* @__PURE__ */ new WeakMap(), Fd.clear());
  };
  function S(M, $) {
    y = /* @__PURE__ */ new Set(), b = new Set(p);
    for (const H of $)
      U(H);
    z(M), y.clear(), b.clear();
  }
  function w(M) {
    const $ = M.getAttribute(r), H = r === "inert" ? $ !== null : $ !== null && $ !== "false", G = (nr.get(M) || 0) + 1, k = (f.get(M) || 0) + 1;
    nr.set(M, G), f.set(M, k), d.add(M), G === 1 && H && Zu.set(M, !0), k === 1 && M.setAttribute(a, "true"), H || M.setAttribute(r, "true");
  }
  function _(M) {
    const $ = nr.get(M) - 1, H = f.get(M) - 1;
    nr.set(M, $), f.set(M, H), d.delete(M), $ || (Zu.has(M) || M.removeAttribute(r), Zu.delete(M)), H || M.removeAttribute(a);
  }
  function E(M) {
    for (const $ of p)
      if (M.contains($))
        return !0;
    return !1;
  }
  function R(M) {
    for (const $ of p)
      if ($.contains(M))
        return !0;
    return !1;
  }
  function T(M) {
    const $ = M.target;
    let H = null, G = !1, k = $;
    for (; k && k !== i; ) {
      if (d.has(k)) {
        H = k;
        break;
      }
      g.has(k) && (G = !0), k = k.parentElement;
    }
    H ? (p.add($), _(H), S(H, [$])) : G && p.add($);
  }
  function B(M) {
    const $ = M.target;
    if (!p.has($))
      return;
    const H = [];
    let G = $.parentElement;
    for (; G && G !== i; )
      H.push(G), G = G.parentElement;
    queueMicrotask(() => {
      if (v || $.isConnected)
        return;
      p.delete($);
      let k = null;
      for (const J of H)
        if (J.isConnected) {
          if (E(J) || R(J))
            break;
          g.has(J) && (k = J);
        }
      if (k) {
        for (const J of d)
          k.contains(J) && _(J);
        w(k);
      }
    });
  }
  function U(M) {
    !M || y.has(M) || (y.add(M), U(M.parentNode));
  }
  function z(M) {
    if (!(!M || b.has(M))) {
      g.add(M);
      for (const $ of M.children)
        if (!dA.has($.localName))
          if (y.has($))
            z($);
          else
            try {
              w($);
            } catch {
            }
    }
  }
}
zl(Fg, "applyAttributeToOthers");
function Cc(n, i, a = "data-aria-hidden") {
  return Fg(n, i, a, "aria-hidden");
}
zl(Cc, "hideOthers");
function Sb(n, i, a = "data-inert-ed") {
  return Fg(n, i, a, "inert");
}
zl(Sb, "inertOthers");
function xb() {
  return typeof HTMLElement < "u" && HTMLElement.prototype.hasOwnProperty("inert");
}
zl(xb, "supportsInert");
function vA(n, i, a = "data-suppressed") {
  return (xb() ? Sb : Cc)(n, i, a);
}
zl(vA, "suppressOthers");
var hA = Object.defineProperty, Bt = (n, i) => hA(n, "name", { value: i, configurable: !0 }), Yg = "Dialog", [bb, DM] = /* @__PURE__ */ vx(Yg), [yA, Jn] = bb(Yg), SA = /* @__PURE__ */ Bt((n) => {
  const {
    __scopeDialog: i,
    children: a,
    open: r,
    defaultOpen: c,
    onOpenChange: f,
    modal: d = !0
  } = n, g = h.useRef(null), p = h.useRef(null), { nodes: y, registry: b } = Xx(), [v, S] = cc({
    prop: r,
    defaultProp: c ?? !1,
    onChange: f,
    caller: Yg
  }), w = ta(), _ = ta(), [E, R] = h.useState(w), [T, B] = h.useState(_), [U, z] = h.useState(() => /* @__PURE__ */ new Set()), [M, $] = h.useState(0);
  return /* @__PURE__ */ x.jsx(
    yA,
    {
      scope: i,
      triggerRef: g,
      contentRef: p,
      contentId: T || _,
      setContentId: B,
      titleId: E || w,
      setTitleId: R,
      descriptionIds: U,
      setDescriptionIds: z,
      titlePresent: M > 0,
      descriptionPresent: U.size > 0,
      setTitleCount: $,
      open: v,
      onOpenChange: S,
      onOpenToggle: h.useCallback(() => S((H) => !H), [S]),
      modal: d,
      branchNodes: y,
      branchRegistry: b,
      children: a
    }
  );
}, "Dialog"), Cb = "DialogPortal", [xA, wb] = bb(Cb, {
  forceMount: void 0
}), bA = /* @__PURE__ */ Bt((n) => {
  const { __scopeDialog: i, forceMount: a, children: r, container: c } = n, f = Jn(Cb, i);
  return /* @__PURE__ */ x.jsx(xA, { scope: i, forceMount: a, children: h.Children.map(r, (d) => /* @__PURE__ */ x.jsx(Sc, { present: a || f.open, children: /* @__PURE__ */ x.jsx(ub, { asChild: !0, container: c, children: d }) })) });
}, "DialogPortal"), hg = "DialogOverlay", CA = /* @__PURE__ */ h.forwardRef(
  /* @__PURE__ */ Bt(function(i, a) {
    const r = wb(hg, i.__scopeDialog), { forceMount: c = r.forceMount, ...f } = i, d = Jn(hg, i.__scopeDialog);
    return d.modal ? /* @__PURE__ */ x.jsx(Sc, { present: c || d.open, children: /* @__PURE__ */ x.jsx(EA, { ...f, ref: a }) }) : null;
  }, "DialogOverlay")
), wA = /* @__PURE__ */ Ig("DialogOverlay.RemoveScroll"), EA = /* @__PURE__ */ h.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ Bt(function(i, a) {
    const { __scopeDialog: r, ...c } = i, f = Jn(hg, r), d = jx(), g = yc(a, d);
    return (
      // Make sure `Content` is scrollable even when it doesn't live inside
      // `RemoveScroll` (eg. when `Overlay` and `Content` are siblings). Nested
      // layers are registered as branches and added as shards so they remain
      // scrollable too. See https://github.com/radix-ui/primitives/issues/3423
      /* @__PURE__ */ x.jsx(
        hc,
        {
          as: wA,
          allowPinchZoom: !0,
          shards: h.useMemo(
            () => [f.contentRef, ...f.branchNodes.map((p) => ({ current: p }))],
            [f.contentRef, f.branchNodes]
          ),
          children: /* @__PURE__ */ x.jsx(
            xc.div,
            {
              "data-state": Xg(f.open),
              ...c,
              ref: g,
              style: { pointerEvents: "auto", ...c.style }
            }
          )
        }
      )
    );
  }, "DialogOverlayImpl")
), ir = "DialogContent", _A = /* @__PURE__ */ h.forwardRef(
  /* @__PURE__ */ Bt(function(i, a) {
    const r = wb(ir, i.__scopeDialog), { forceMount: c = r.forceMount, ...f } = i, d = Jn(ir, i.__scopeDialog);
    return /* @__PURE__ */ x.jsx(Sc, { present: c || d.open, children: d.modal ? /* @__PURE__ */ x.jsx(RA, { ...f, ref: a }) : /* @__PURE__ */ x.jsx(TA, { ...f, ref: a }) });
  }, "DialogContent")
), RA = /* @__PURE__ */ h.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ Bt(function(i, a) {
    const r = Jn(ir, i.__scopeDialog), c = h.useRef(null), f = yc(a, r.contentRef, c);
    return h.useEffect(() => {
      const d = c.current;
      if (d) {
        const g = d.ownerDocument;
        return Cc(/* @__PURE__ */ new Set([d]), g.body);
      }
    }, []), /* @__PURE__ */ x.jsx(
      Eb,
      {
        ...i,
        ref: f,
        trapFocus: r.open,
        disableOutsidePointerEvents: r.open,
        onCloseAutoFocus: We(i.onCloseAutoFocus, (d) => {
          var g;
          d.preventDefault(), (g = r.triggerRef.current) == null || g.focus();
        }),
        onPointerDownOutside: We(i.onPointerDownOutside, (d) => {
          const g = d.detail.originalEvent, p = g.button === 0 && g.ctrlKey === !0;
          (g.button === 2 || p) && d.preventDefault();
        }),
        onFocusOutside: We(
          i.onFocusOutside,
          (d) => d.preventDefault()
        )
      }
    );
  }, "DialogContentModal")
), TA = /* @__PURE__ */ h.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ Bt(function(i, a) {
    const r = Jn(ir, i.__scopeDialog), c = h.useRef(!1), f = h.useRef(!1);
    return /* @__PURE__ */ x.jsx(
      Eb,
      {
        ...i,
        ref: a,
        trapFocus: !1,
        disableOutsidePointerEvents: !1,
        onCloseAutoFocus: (d) => {
          var g, p;
          (g = i.onCloseAutoFocus) == null || g.call(i, d), d.defaultPrevented || (c.current || (p = r.triggerRef.current) == null || p.focus(), d.preventDefault()), c.current = !1, f.current = !1;
        },
        onInteractOutside: (d) => {
          var y, b;
          (y = i.onInteractOutside) == null || y.call(i, d), d.defaultPrevented || (c.current = !0, d.detail.originalEvent.type === "pointerdown" && (f.current = !0));
          const g = d.target;
          ((b = r.triggerRef.current) == null ? void 0 : b.contains(g)) && d.preventDefault(), d.detail.originalEvent.type === "focusin" && f.current && d.preventDefault();
        }
      }
    );
  }, "DialogContentNonModal")
), Eb = /* @__PURE__ */ h.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ Bt(function(i, a) {
    const {
      __scopeDialog: r,
      trapFocus: c,
      onOpenAutoFocus: f,
      onCloseAutoFocus: d,
      "aria-describedby": g,
      children: p,
      id: y,
      ...b
    } = i, v = Jn(ir, r);
    bc();
    const { setContentId: S } = v;
    return nt(() => (S(wc(y) || void 0), () => S(void 0)), [y, S]), /* @__PURE__ */ x.jsx(Yx, { registry: v.branchRegistry, children: /* @__PURE__ */ x.jsx(
      qx,
      {
        asChild: !0,
        loop: !0,
        trapped: c,
        branches: v.branchNodes,
        onMountAutoFocus: f,
        onUnmountAutoFocus: d,
        children: /* @__PURE__ */ x.jsx(
          zx,
          {
            role: "dialog",
            id: v.contentId,
            "aria-labelledby": v.titlePresent ? v.titleId : void 0,
            "aria-describedby": v.descriptionPresent ? _b(g, ...v.descriptionIds) : g,
            "data-state": Xg(v.open),
            ...b,
            ref: a,
            deferPointerDownOutside: !0,
            onDismiss: () => v.onOpenChange(!1),
            children: p
          }
        )
      }
    ) });
  }, "DialogContentImpl")
), OA = /* @__PURE__ */ h.forwardRef(
  /* @__PURE__ */ Bt(function(i, a) {
    const { __scopeDialog: r, id: c, ...f } = i, d = Jn("DialogTitle", r), { setTitleCount: g, setTitleId: p } = d;
    return nt(() => (g((y) => y + 1), () => g((y) => y - 1)), [g]), nt(() => (p(wc(c) || void 0), () => p(void 0)), [c, p]), /* @__PURE__ */ x.jsx(xc.h2, { id: d.titleId, ...f, ref: a });
  }, "DialogTitle")
), AA = /* @__PURE__ */ h.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ Bt(function(i, a) {
    const { __scopeDialog: r, id: c, ...f } = i, d = Jn("DialogDescription", r), { setDescriptionIds: g } = d, p = ta(), y = wc(c) || p;
    return nt(() => (g((b) => {
      if (b.has(y))
        return b;
      const v = new Set(b);
      return v.add(y), v;
    }), () => {
      g((b) => {
        const v = new Set(b);
        return v.delete(y), v.size === b.size ? b : v;
      });
    }), [g, y]), /* @__PURE__ */ x.jsx(xc.p, { id: y, ...f, ref: a });
  }, "DialogDescription")
), DA = "DialogClose", NA = /* @__PURE__ */ h.forwardRef(
  /* @__PURE__ */ Bt(function(i, a) {
    const { __scopeDialog: r, ...c } = i, f = Jn(DA, r);
    return /* @__PURE__ */ x.jsx(
      xc.button,
      {
        type: "button",
        ...c,
        ref: a,
        onClick: We(i.onClick, () => f.onOpenChange(!1))
      }
    );
  }, "DialogClose")
);
function _b(...n) {
  const i = /* @__PURE__ */ new Set();
  for (const a of n)
    if (typeof a == "string")
      for (const r of a.trim().split(/\s+/))
        r && i.add(r);
  return i.size > 0 ? Array.from(i).join(" ") : void 0;
}
Bt(_b, "concatAriaDescribedby");
function Xg(n) {
  return n ? "open" : "closed";
}
Bt(Xg, "getState");
function wc(n) {
  return typeof n == "number" ? String(n) : n;
}
Bt(wc, "toValidId");
var MA = Object.defineProperty, gn = (n, i) => MA(n, "name", { value: i, configurable: !0 });
// @__NO_SIDE_EFFECTS__
function zA(n, i) {
  const a = h.createContext(i);
  a.displayName = n + "Context";
  const r = /* @__PURE__ */ gn((f) => {
    const { children: d, ...g } = f, p = h.useMemo(() => g, Object.values(g));
    return /* @__PURE__ */ x.jsx(a.Provider, { value: p, children: d });
  }, "Provider");
  r.displayName = n + "Provider";
  function c(f, d = {}) {
    const { optional: g = !1 } = d, p = h.useContext(a);
    if (p) return p;
    if (i !== void 0) return i;
    if (!g)
      throw new Error(`\`${f}\` must be used within \`${n}\``);
  }
  return gn(c, "useContext"), [r, c];
}
gn(zA, "createContext");
// @__NO_SIDE_EFFECTS__
function Kg(n, i = []) {
  let a = [];
  function r(f, d) {
    const g = h.createContext(d);
    g.displayName = f + "Context";
    const p = a.length;
    a = [...a, d];
    const y = /* @__PURE__ */ gn((v) => {
      var T;
      const { scope: S, children: w, ..._ } = v, E = ((T = S == null ? void 0 : S[n]) == null ? void 0 : T[p]) || g, R = h.useMemo(() => _, Object.values(_));
      return /* @__PURE__ */ x.jsx(E.Provider, { value: R, children: w });
    }, "Provider");
    y.displayName = f + "Provider";
    function b(v, S, w = {}) {
      var T;
      const { optional: _ = !1 } = w, E = ((T = S == null ? void 0 : S[n]) == null ? void 0 : T[p]) || g, R = h.useContext(E);
      if (R) return R;
      if (d !== void 0) return d;
      if (!_)
        throw new Error(`\`${v}\` must be used within \`${f}\``);
    }
    return gn(b, "useContext"), [y, b];
  }
  gn(r, "createContext");
  const c = /* @__PURE__ */ gn(() => {
    const f = a.map((d) => h.createContext(d));
    return /* @__PURE__ */ gn(function(g) {
      const p = (g == null ? void 0 : g[n]) || f;
      return h.useMemo(
        () => ({ [`__scope${n}`]: { ...g, [n]: p } }),
        [g, p]
      );
    }, "useScope");
  }, "createScope");
  return c.scopeName = n, [r, Rb(c, ...i)];
}
gn(Kg, "createContextScope");
function Rb(...n) {
  const i = n[0];
  if (n.length === 1) return i;
  const a = /* @__PURE__ */ gn(() => {
    const r = n.map((c) => ({
      useScope: c(),
      scopeName: c.scopeName
    }));
    return /* @__PURE__ */ gn(function(f) {
      const d = r.reduce((g, { useScope: p, scopeName: y }) => {
        const v = p(f)[`__scope${y}`];
        return { ...g, ...v };
      }, {});
      return h.useMemo(() => ({ [`__scope${i.scopeName}`]: d }), [d]);
    }, "useComposedScopes");
  }, "createScope");
  return a.scopeName = i.scopeName, a;
}
gn(Rb, "composeContextScopes");
var jA = Object.defineProperty, Qg = (n, i) => jA(n, "name", { value: i, configurable: !0 });
function yg(n, i) {
  if (typeof n == "function")
    return n(i);
  n != null && (n.current = i);
}
Qg(yg, "setRef");
function Tb(...n) {
  return (i) => {
    let a = !1;
    const r = n.map((c) => {
      const f = yg(c, i);
      return !a && typeof f == "function" && (a = !0), f;
    });
    if (a)
      return () => {
        for (let c = 0; c < r.length; c++) {
          const f = r[c];
          typeof f == "function" ? f() : yg(n[c], null);
        }
      };
  };
}
Qg(Tb, "composeRefs");
function Yi(...n) {
  return h.useCallback(Tb(...n), n);
}
Qg(Yi, "useComposedRefs");
var LA = Object.defineProperty, Wn = (n, i) => LA(n, "name", { value: i, configurable: !0 }), H0 = Pt[" use ".trim().toString()];
// @__NO_SIDE_EFFECTS__
function or(n) {
  const i = h.forwardRef((a, r) => {
    let { children: c, ...f } = a, d = null, g = !1;
    const p = [];
    c = hi(c), h.Children.forEach(c, (S) => {
      var w;
      if (Nb(S)) {
        g = !0;
        const _ = S;
        let E = "child" in _.props ? _.props.child : _.props.children;
        for (; Ml(E) && typeof H0 == "function"; )
          E = H0(E._payload);
        d = UA(_, E), p.push((w = d == null ? void 0 : d.props) == null ? void 0 : w.children);
      } else
        p.push(S);
    }), d ? d = h.cloneElement(d, void 0, p) : (
      // A `Slottable` was found but it didn't resolve to a single element (e.g.
      // it wrapped multiple elements, text, or a render-prop `child` that
      // wasn't an element). Don't fall back to treating the `Slottable` wrapper
      // itself as the slot target — throw a descriptive error below instead.
      !g && h.Children.count(c) === 1 && h.isValidElement(c) && (d = c)
    );
    const y = d ? Db(d) : void 0, b = Yi(r, y);
    if (!d) {
      if (c || c === 0)
        throw new Error(
          g ? VA(n) : $A(n)
        );
      return c;
    }
    const v = Ab(f, d.props ?? {});
    return d.type !== h.Fragment && (v.ref = r ? b : y), h.cloneElement(d, v);
  });
  return i.displayName = `${n}.Slot`, i;
}
Wn(or, "createSlot");
var Ob = Symbol.for("radix.slottable");
// @__NO_SIDE_EFFECTS__
function HA(n) {
  const i = /* @__PURE__ */ Wn((a) => "child" in a ? a.children(a.child) : a.children, "Slottable");
  return i.displayName = `${n}.Slottable`, i.__radixId = Ob, i;
}
Wn(HA, "createSlottable");
var UA = /* @__PURE__ */ Wn((n, i) => "child" in n.props ? h.isValidElement(i) ? h.cloneElement(i, void 0, n.props.children(i.props.children)) : null : h.isValidElement(i) ? i : null, "getSlottableElementFromSlottable");
function Ab(n, i) {
  const a = { ...i };
  for (const r in i) {
    const c = n[r], f = i[r];
    /^on[A-Z]/.test(r) ? c && f ? a[r] = (...g) => {
      const p = f(...g);
      return c(...g), p;
    } : c && (a[r] = c) : r === "style" ? a[r] = { ...c, ...f } : r === "className" ? a[r] = [c, f].filter(Boolean).join(" ") : r === "aria-describedby" && (a[r] = Mb(f, c));
  }
  return { ...n, ...a };
}
Wn(Ab, "mergeProps");
function Db(n) {
  var r, c;
  let i = (r = Object.getOwnPropertyDescriptor(n.props, "ref")) == null ? void 0 : r.get, a = i && "isReactWarning" in i && i.isReactWarning;
  return a ? n.ref : (i = (c = Object.getOwnPropertyDescriptor(n, "ref")) == null ? void 0 : c.get, a = i && "isReactWarning" in i && i.isReactWarning, a ? n.props.ref : n.props.ref || n.ref);
}
Wn(Db, "getElementRef");
function Nb(n) {
  return h.isValidElement(n) && typeof n.type == "function" && "__radixId" in n.type && n.type.__radixId === Ob;
}
Wn(Nb, "isSlottable");
function Mb(...n) {
  const i = /* @__PURE__ */ new Set();
  for (const a of n)
    if (typeof a == "string")
      for (const r of String(a).trim().split(/\s+/))
        r && i.add(r);
  return i.size > 0 ? Array.from(i).join(" ") : void 0;
}
Wn(Mb, "concatAriaDescribedby");
var $A = /* @__PURE__ */ Wn((n) => `${n} failed to slot onto its children. Expected a single React element child or \`Slottable\`.`, "createSlotError"), VA = /* @__PURE__ */ Wn((n) => `${n} failed to slot onto its \`Slottable\`. Expected \`Slottable\` to receive a single React element child.`, "createSlottableError"), PA = Object.defineProperty, ft = (n, i) => PA(n, "name", { value: i, configurable: !0 });
// @__NO_SIDE_EFFECTS__
function zb(n) {
  const i = n + "CollectionProvider", [a, r] = /* @__PURE__ */ Kg(i), [c, f] = a(
    i,
    { collectionRef: { current: null }, itemMap: /* @__PURE__ */ new Map() }
  ), d = /* @__PURE__ */ ft((E) => {
    const { scope: R, children: T } = E, B = h.useRef(null), U = h.useRef(/* @__PURE__ */ new Map()).current;
    return /* @__PURE__ */ x.jsx(c, { scope: R, itemMap: U, collectionRef: B, children: T });
  }, "CollectionProvider");
  d.displayName = i;
  const g = n + "CollectionSlot", p = /* @__PURE__ */ or(g), y = h.forwardRef(
    (E, R) => {
      const { scope: T, children: B } = E, U = f(g, T), z = Yi(R, U.collectionRef);
      return /* @__PURE__ */ x.jsx(p, { ref: z, children: B });
    }
  );
  y.displayName = g;
  const b = n + "CollectionItemSlot", v = "data-radix-collection-item", S = /* @__PURE__ */ or(b), w = h.forwardRef(
    (E, R) => {
      const { scope: T, children: B, ...U } = E, z = h.useRef(null), M = Yi(R, z), $ = f(b, T);
      return h.useEffect(() => ($.itemMap.set(z, { ref: z, ...U }), () => void $.itemMap.delete(z))), /* @__PURE__ */ x.jsx(S, { [v]: "", ref: M, children: B });
    }
  );
  w.displayName = b;
  function _(E) {
    const R = f(n + "CollectionConsumer", E);
    return h.useCallback(() => {
      const B = R.collectionRef.current;
      if (!B) return [];
      const U = Array.from(B.querySelectorAll(`[${v}]`));
      return Array.from(R.itemMap.values()).sort(
        ($, H) => U.indexOf($.ref.current) - U.indexOf(H.ref.current)
      );
    }, [R.collectionRef, R.itemMap]);
  }
  return ft(_, "useCollection"), [
    { Provider: d, Slot: y, ItemSlot: w },
    _,
    r
  ];
}
ft(zb, "createCollection");
var U0 = /* @__PURE__ */ new WeakMap(), tt, Wt, ku = (Wt = class extends Map {
  constructor(a) {
    super(a);
    Qy(this, tt);
    xd(this, tt, [...super.keys()]), U0.set(this, !0);
  }
  set(a, r) {
    return U0.get(this) && !this.has(a) && wt(this, tt).push(a), super.set(a, r), this;
  }
  /**
   * Sets a key-value pair so that it ends up at the given index.
   * - Existing keys are moved
   * - Negative indices count from the end of the resulting dictionary, so
   *   inserting at -1 makes the item the last one, -2 the second to last, etc.
   * - Out-of-range indices are clamped
   */
  insert(a, r, c) {
    const f = this.has(r), d = f ? this.size : this.size + 1, g = Zg(a), p = g >= 0 ? Math.min(g, d - 1) : Math.max(d + g, 0);
    if (f ? wt(this, tt).indexOf(r) === p : p === this.size)
      return this.set(r, c), this;
    const y = wt(this, tt).filter((v) => v !== r);
    y.splice(p, 0, r);
    const b = y.map((v) => [
      v,
      v === r ? c : this.get(v)
    ]);
    this.clear();
    for (const [v, S] of b)
      this.set(v, S);
    return this;
  }
  with(a, r, c) {
    const f = new Wt(this);
    return f.insert(a, r, c), f;
  }
  before(a) {
    const r = wt(this, tt).indexOf(a) - 1;
    if (!(r < 0))
      return this.entryAt(r);
  }
  /**
   * Sets a new key-value pair at the position before the given key.
   */
  setBefore(a, r, c) {
    const f = wt(this, tt).indexOf(a);
    if (f === -1)
      return this;
    const d = wt(this, tt).indexOf(r), g = d !== -1 && d < f ? f - 1 : f;
    return this.insert(g, r, c);
  }
  after(a) {
    let r = wt(this, tt).indexOf(a);
    if (r = r === -1 || r === this.size - 1 ? -1 : r + 1, r !== -1)
      return this.entryAt(r);
  }
  /**
   * Sets a new key-value pair at the position after the given key.
   */
  setAfter(a, r, c) {
    const f = wt(this, tt).indexOf(a);
    if (f === -1)
      return this;
    const d = wt(this, tt).indexOf(r), g = d !== -1 && d <= f ? f : f + 1;
    return this.insert(g, r, c);
  }
  first() {
    return this.entryAt(0);
  }
  last() {
    return this.entryAt(-1);
  }
  clear() {
    return xd(this, tt, []), super.clear();
  }
  delete(a) {
    const r = super.delete(a);
    return r && wt(this, tt).splice(wt(this, tt).indexOf(a), 1), r;
  }
  deleteAt(a) {
    const r = this.keyAt(a);
    return r !== void 0 ? this.delete(r) : !1;
  }
  at(a) {
    const r = lc(wt(this, tt), a);
    if (r !== void 0)
      return this.get(r);
  }
  entryAt(a) {
    const r = lc(wt(this, tt), a);
    if (r !== void 0)
      return [r, this.get(r)];
  }
  indexOf(a) {
    return wt(this, tt).indexOf(a);
  }
  keyAt(a) {
    return lc(wt(this, tt), a);
  }
  from(a, r) {
    const c = this.indexOf(a);
    if (c === -1)
      return;
    let f = c + r;
    return f < 0 && (f = 0), f >= this.size && (f = this.size - 1), this.at(f);
  }
  keyFrom(a, r) {
    const c = this.indexOf(a);
    if (c === -1)
      return;
    let f = c + r;
    return f < 0 && (f = 0), f >= this.size && (f = this.size - 1), this.keyAt(f);
  }
  find(a, r) {
    let c = 0;
    for (const f of this) {
      if (Reflect.apply(a, r, [f, c, this]))
        return f;
      c++;
    }
  }
  findIndex(a, r) {
    let c = 0;
    for (const f of this) {
      if (Reflect.apply(a, r, [f, c, this]))
        return c;
      c++;
    }
    return -1;
  }
  filter(a, r) {
    const c = [];
    let f = 0;
    for (const d of this)
      Reflect.apply(a, r, [d, f, this]) && c.push(d), f++;
    return new Wt(c);
  }
  map(a, r) {
    const c = [];
    let f = 0;
    for (const d of this)
      c.push([d[0], Reflect.apply(a, r, [d, f, this])]), f++;
    return new Wt(c);
  }
  reduce(...a) {
    const [r, c] = a, f = a.length > 1;
    if (!f && this.size === 0)
      throw new TypeError("Reduce of empty OrderedDict with no initial value");
    let d = 0, g = c;
    for (const p of this)
      d === 0 && !f ? g = p : g = Reflect.apply(r, this, [g, p, d, this]), d++;
    return g;
  }
  reduceRight(...a) {
    const [r, c] = a, f = a.length > 1;
    if (!f && this.size === 0)
      throw new TypeError("Reduce of empty OrderedDict with no initial value");
    let d = c;
    for (let g = this.size - 1; g >= 0; g--) {
      const p = this.entryAt(g);
      g === this.size - 1 && !f ? d = p : d = Reflect.apply(r, this, [d, p, g, this]);
    }
    return d;
  }
  /**
   * Sorts the dictionary in place. This method mutates the dictionary and
   * returns a reference to the same object
   *
   * @param compareFn Function used to determine the order of the elements. It
   * is expected to return a negative value if the first argument is less than
   * the second argument, zero if they're equal, and a positive value otherwise.
   */
  sort(a) {
    if (typeof a != "function")
      throw new TypeError("OrderedDict.sort requires a compare function");
    const r = [...this.entries()].sort(a);
    this.clear();
    for (const [c, f] of r)
      this.set(c, f);
    return this;
  }
  /**
   * Returns a copy of the dictionary with its elements sorted.
   *
   * @param compareFn Function used to determine the order of the elements. It
   * is expected to return a negative value if the first argument is less than
   * the second argument, zero if they're equal, and a positive value otherwise.
   */
  toSorted(a) {
    if (typeof a != "function")
      throw new TypeError("OrderedDict.toSorted requires a compare function");
    const r = [...this.entries()].sort(a);
    return new Wt(r);
  }
  toReversed() {
    const a = new Wt();
    for (let r = this.size - 1; r >= 0; r--) {
      const c = this.keyAt(r), f = this.get(c);
      a.set(c, f);
    }
    return a;
  }
  toSpliced(...a) {
    const r = [...this.entries()];
    return r.splice(...a), new Wt(r);
  }
  slice(a, r) {
    const c = new Wt();
    for (const f of wt(this, tt).slice(a, r))
      c.set(f, this.get(f));
    return c;
  }
  every(a, r) {
    let c = 0;
    for (const f of this) {
      if (!Reflect.apply(a, r, [f, c, this]))
        return !1;
      c++;
    }
    return !0;
  }
  some(a, r) {
    let c = 0;
    for (const f of this) {
      if (Reflect.apply(a, r, [f, c, this]))
        return !0;
      c++;
    }
    return !1;
  }
}, tt = new WeakMap(), ft(Wt, "OrderedDict"), Wt);
function lc(n, i) {
  if ("at" in Array.prototype)
    return Array.prototype.at.call(n, i);
  const a = jb(n, i);
  return a === -1 ? void 0 : n[a];
}
ft(lc, "at");
function jb(n, i) {
  const a = n.length, r = Zg(i), c = r >= 0 ? r : a + r;
  return c < 0 || c >= a ? -1 : c;
}
ft(jb, "toSafeIndex");
function Zg(n) {
  return n !== n || n === 0 ? 0 : Math.trunc(n);
}
ft(Zg, "toSafeInteger");
// @__NO_SIDE_EFFECTS__
function BA(n) {
  const i = n + "CollectionProvider", [a, r] = /* @__PURE__ */ Kg(i), [c, f] = a(i);
  c.displayName = n + "CollectionStableContextProvider";
  const [d, g] = a(i);
  d.displayName = n + "CollectionStatefulContextProvider";
  const p = /* @__PURE__ */ ft(({ state: $, ...H }) => $ ? /* @__PURE__ */ x.jsx(b, { ...H, state: $ }) : /* @__PURE__ */ x.jsx(y, { ...H }), "CollectionProvider");
  p.displayName = i;
  const y = /* @__PURE__ */ ft(($) => {
    const H = B();
    return /* @__PURE__ */ x.jsx(b, { ...$, state: H });
  }, "CollectionInit");
  y.displayName = n + "CollectionInit";
  const b = /* @__PURE__ */ ft(($) => {
    const { scope: H, children: G, state: k } = $, J = h.useRef(null), [Z, Q] = h.useState(
      null
    ), se = Yi(J, Q), [ge, de] = k, Y = h.useRef(
      new ku()
    ), le = h.useCallback(() => {
      const K = Y.current;
      return Ub(K) || K.sort(ic), K;
    }, []);
    return h.useEffect(() => {
      if (!Z)
        return;
      const K = $b(() => {
        de((ue) => {
          const ne = ue.toSorted(ic);
          return ne.some(([Le], Ye) => ue.keyAt(Ye) !== Le) ? ne : ue;
        });
      });
      return K.observe(Z, {
        childList: !0,
        subtree: !0
      }), () => {
        K.disconnect();
      };
    }, [Z, de]), /* @__PURE__ */ x.jsx(
      c,
      {
        scope: H,
        collectionElementRef: se,
        collectionElementRefObject: J,
        getCollection: le,
        setCollection: de,
        registryRef: Y,
        children: /* @__PURE__ */ x.jsx(
          d,
          {
            scope: H,
            collectionElement: Z,
            collection: ge,
            children: G
          }
        )
      }
    );
  }, "CollectionProviderImpl");
  b.displayName = n + "CollectionProviderImpl";
  const v = n + "CollectionSlot", S = /* @__PURE__ */ or(v), w = h.forwardRef(
    ($, H) => {
      const { scope: G, children: k } = $, J = f(v, G), Z = Yi(H, J.collectionElementRef);
      return /* @__PURE__ */ x.jsx(S, { ref: Z, children: k });
    }
  );
  w.displayName = v;
  const _ = n + "CollectionItemSlot", E = "data-radix-collection-item", R = /* @__PURE__ */ or(_), T = h.forwardRef(
    ($, H) => {
      const { scope: G, children: k, ...J } = $, Z = h.useRef(null), Q = f(_, G), { setCollection: se, registryRef: ge } = Q, de = h.useRef(J);
      Lb(de.current, J) || (de.current = J);
      const Y = de.current, le = h.useCallback(
        (ne) => {
          const Se = ge.current;
          ne ? Se.set(ne, {
            ...de.current,
            element: ne
          }) : Z.current && Se.delete(Z.current);
        },
        [ge]
      ), K = Yi(H, le, Z);
      nt(() => {
        const ne = Z.current, Se = ge.current;
        ne && Se.has(ne) && Se.set(ne, { ...Y, element: ne });
      }, [Y, ge]);
      const ue = h.useRef(null);
      return h.useEffect(() => {
        const ne = Z.current, Se = ue.current;
        ((Se == null ? void 0 : Se.element) ?? null) === ne && (!ne || (Se == null ? void 0 : Se.itemData) === Y) || (ue.current = ne ? { element: ne, itemData: Y } : null, se((Le) => {
          const Ye = new ku(Le);
          return Se && Se.element !== ne && Ye.delete(Se.element), ne && Ye.set(ne, { ...Y, element: ne }), Ye.sort(ic);
        }));
      }), h.useEffect(() => () => {
        const ne = ue.current;
        ue.current = null, ne && se((Se) => {
          if (!Se.has(ne.element))
            return Se;
          const Le = new ku(Se);
          return Le.delete(ne.element), Le;
        });
      }, [se]), /* @__PURE__ */ x.jsx(R, { [E]: "", ref: K, children: k });
    }
  );
  T.displayName = _;
  function B() {
    return h.useState(new ku());
  }
  ft(B, "useInitCollection");
  function U($) {
    const { collection: H } = g(n + "CollectionConsumer", $);
    return H;
  }
  ft(U, "useCollection");
  function z($) {
    const { getCollection: H } = f(n + "CollectionConsumer", $);
    return H;
  }
  return ft(z, "useGetCollection"), [
    { Provider: p, Slot: w, ItemSlot: T },
    {
      createCollectionScope: r,
      useCollection: U,
      useGetCollection: z,
      useInitCollection: B
    }
  ];
}
ft(BA, "createCollection");
function Lb(n, i) {
  if (n === i) return !0;
  if (typeof n != "object" || typeof i != "object" || n == null || i == null) return !1;
  const a = Object.keys(n), r = Object.keys(i);
  if (a.length !== r.length) return !1;
  for (const c of a)
    if (!Object.prototype.hasOwnProperty.call(i, c) || n[c] !== i[c]) return !1;
  return !0;
}
ft(Lb, "shallowEqual");
function Hb(n, i) {
  return !!(i.compareDocumentPosition(n) & Node.DOCUMENT_POSITION_PRECEDING);
}
ft(Hb, "isElementPreceding");
function Ub(n) {
  let i;
  for (const a of n.keys()) {
    if (i) {
      const r = i.compareDocumentPosition(a);
      if (!(r & Node.DOCUMENT_POSITION_DISCONNECTED) && r & Node.DOCUMENT_POSITION_PRECEDING)
        return !1;
    }
    i = a;
  }
  return !0;
}
ft(Ub, "isInDocumentOrder");
function ic(n, i) {
  return !n[1].element || !i[1].element ? 0 : Hb(n[1].element, i[1].element) ? -1 : 1;
}
ft(ic, "sortByDocumentPosition");
function $b(n) {
  return new MutationObserver((a) => {
    for (const r of a)
      if (r.type === "childList") {
        n();
        return;
      }
  });
}
ft($b, "getChildListObserver");
var IA = Object.defineProperty, kg = (n, i) => IA(n, "name", { value: i, configurable: !0 });
function Sg(n, i) {
  if (typeof n == "function")
    return n(i);
  n != null && (n.current = i);
}
kg(Sg, "setRef");
function Vb(...n) {
  return (i) => {
    let a = !1;
    const r = n.map((c) => {
      const f = Sg(c, i);
      return !a && typeof f == "function" && (a = !0), f;
    });
    if (a)
      return () => {
        for (let c = 0; c < r.length; c++) {
          const f = r[c];
          typeof f == "function" ? f() : Sg(n[c], null);
        }
      };
  };
}
kg(Vb, "composeRefs");
function el(...n) {
  return h.useCallback(Vb(...n), n);
}
kg(el, "useComposedRefs");
var GA = Object.defineProperty, pn = (n, i) => GA(n, "name", { value: i, configurable: !0 });
// @__NO_SIDE_EFFECTS__
function qA(n, i) {
  const a = h.createContext(i);
  a.displayName = n + "Context";
  const r = /* @__PURE__ */ pn((f) => {
    const { children: d, ...g } = f, p = h.useMemo(() => g, Object.values(g));
    return /* @__PURE__ */ x.jsx(a.Provider, { value: p, children: d });
  }, "Provider");
  r.displayName = n + "Provider";
  function c(f, d = {}) {
    const { optional: g = !1 } = d, p = h.useContext(a);
    if (p) return p;
    if (i !== void 0) return i;
    if (!g)
      throw new Error(`\`${f}\` must be used within \`${n}\``);
  }
  return pn(c, "useContext"), [r, c];
}
pn(qA, "createContext");
// @__NO_SIDE_EFFECTS__
function Pb(n, i = []) {
  let a = [];
  function r(f, d) {
    const g = h.createContext(d);
    g.displayName = f + "Context";
    const p = a.length;
    a = [...a, d];
    const y = /* @__PURE__ */ pn((v) => {
      var T;
      const { scope: S, children: w, ..._ } = v, E = ((T = S == null ? void 0 : S[n]) == null ? void 0 : T[p]) || g, R = h.useMemo(() => _, Object.values(_));
      return /* @__PURE__ */ x.jsx(E.Provider, { value: R, children: w });
    }, "Provider");
    y.displayName = f + "Provider";
    function b(v, S, w = {}) {
      var T;
      const { optional: _ = !1 } = w, E = ((T = S == null ? void 0 : S[n]) == null ? void 0 : T[p]) || g, R = h.useContext(E);
      if (R) return R;
      if (d !== void 0) return d;
      if (!_)
        throw new Error(`\`${v}\` must be used within \`${f}\``);
    }
    return pn(b, "useContext"), [y, b];
  }
  pn(r, "createContext");
  const c = /* @__PURE__ */ pn(() => {
    const f = a.map((d) => h.createContext(d));
    return /* @__PURE__ */ pn(function(g) {
      const p = (g == null ? void 0 : g[n]) || f;
      return h.useMemo(
        () => ({ [`__scope${n}`]: { ...g, [n]: p } }),
        [g, p]
      );
    }, "useScope");
  }, "createScope");
  return c.scopeName = n, [r, Bb(c, ...i)];
}
pn(Pb, "createContextScope");
function Bb(...n) {
  const i = n[0];
  if (n.length === 1) return i;
  const a = /* @__PURE__ */ pn(() => {
    const r = n.map((c) => ({
      useScope: c(),
      scopeName: c.scopeName
    }));
    return /* @__PURE__ */ pn(function(f) {
      const d = r.reduce((g, { useScope: p, scopeName: y }) => {
        const v = p(f)[`__scope${y}`];
        return { ...g, ...v };
      }, {});
      return h.useMemo(() => ({ [`__scope${i.scopeName}`]: d }), [d]);
    }, "useComposedScopes");
  }, "createScope");
  return a.scopeName = i.scopeName, a;
}
pn(Bb, "composeContextScopes");
var FA = Object.defineProperty, YA = (n, i) => FA(n, "name", { value: i, configurable: !0 }), XA = {
  LTR: "ltr"
}, KA = h.createContext(void 0);
function Ib(n) {
  const i = h.useContext(KA);
  return n || i || XA.LTR;
}
YA(Ib, "useDirection");
const QA = ["top", "right", "bottom", "left"], pi = Math.min, Cl = Math.max, sc = Math.round, Ju = Math.floor, wl = (n) => ({
  x: n,
  y: n
}), ZA = {
  left: "right",
  right: "left",
  bottom: "top",
  top: "bottom"
};
function Gb(n, i, a) {
  return Cl(n, pi(i, a));
}
function Rl(n, i) {
  return typeof n == "function" ? n(i) : n;
}
function mi(n) {
  return n.split("-")[0];
}
function ia(n) {
  return n.split("-")[1];
}
function Jg(n) {
  return n === "x" ? "y" : "x";
}
function Wg(n) {
  return n === "y" ? "height" : "width";
}
function Gn(n) {
  const i = n[0];
  return i === "t" || i === "b" ? "y" : "x";
}
function ep(n) {
  return Jg(Gn(n));
}
function kA(n, i, a) {
  a === void 0 && (a = !1);
  const r = ia(n), c = ep(n), f = Wg(c);
  let d = c === "x" ? r === (a ? "end" : "start") ? "right" : "left" : r === "start" ? "bottom" : "top";
  return i.reference[f] > i.floating[f] && (d = fc(d)), [d, fc(d)];
}
function JA(n) {
  const i = fc(n);
  return [xg(n), i, xg(i)];
}
function xg(n) {
  return n.includes("start") ? n.replace("start", "end") : n.replace("end", "start");
}
const $0 = ["left", "right"], V0 = ["right", "left"], WA = ["top", "bottom"], eD = ["bottom", "top"];
function tD(n, i, a) {
  switch (n) {
    case "top":
    case "bottom":
      return a ? i ? V0 : $0 : i ? $0 : V0;
    case "left":
    case "right":
      return i ? WA : eD;
    default:
      return [];
  }
}
function nD(n, i, a, r) {
  const c = ia(n);
  let f = tD(mi(n), a === "start", r);
  return c && (f = f.map((d) => d + "-" + c), i && (f = f.concat(f.map(xg)))), f;
}
function fc(n) {
  const i = mi(n);
  return ZA[i] + n.slice(i.length);
}
function lD(n) {
  var i, a, r, c;
  return {
    top: (i = n.top) != null ? i : 0,
    right: (a = n.right) != null ? a : 0,
    bottom: (r = n.bottom) != null ? r : 0,
    left: (c = n.left) != null ? c : 0
  };
}
function qb(n) {
  return typeof n != "number" ? lD(n) : {
    top: n,
    right: n,
    bottom: n,
    left: n
  };
}
function dc(n) {
  const {
    x: i,
    y: a,
    width: r,
    height: c
  } = n;
  return {
    width: r,
    height: c,
    top: a,
    left: i,
    right: i + r,
    bottom: a + c,
    x: i,
    y: a
  };
}
function P0(n, i, a) {
  let {
    reference: r,
    floating: c
  } = n;
  const f = Gn(i), d = ep(i), g = Wg(d), p = mi(i), y = f === "y", b = r.x + r.width / 2 - c.width / 2, v = r.y + r.height / 2 - c.height / 2, S = r[g] / 2 - c[g] / 2;
  let w;
  switch (p) {
    case "top":
      w = {
        x: b,
        y: r.y - c.height
      };
      break;
    case "bottom":
      w = {
        x: b,
        y: r.y + r.height
      };
      break;
    case "right":
      w = {
        x: r.x + r.width,
        y: v
      };
      break;
    case "left":
      w = {
        x: r.x - c.width,
        y: v
      };
      break;
    default:
      w = {
        x: r.x,
        y: r.y
      };
  }
  const _ = ia(i);
  return _ && (w[d] += S * (_ === "end" ? 1 : -1) * (a && y ? -1 : 1)), w;
}
async function iD(n, i) {
  var a;
  i === void 0 && (i = {});
  const {
    x: r,
    y: c,
    platform: f,
    rects: d,
    elements: g,
    strategy: p
  } = n, {
    boundary: y = "clippingAncestors",
    rootBoundary: b = "viewport",
    elementContext: v = "floating",
    altBoundary: S = !1,
    padding: w = 0
  } = Rl(i, n), _ = qb(w), R = g[S ? v === "floating" ? "reference" : "floating" : v], T = dc(await f.getClippingRect({
    element: (a = await (f.isElement == null ? void 0 : f.isElement(R))) == null || a ? R : R.contextElement || await (f.getDocumentElement == null ? void 0 : f.getDocumentElement(g.floating)),
    boundary: y,
    rootBoundary: b,
    strategy: p
  })), B = v === "floating" ? {
    x: r,
    y: c,
    width: d.floating.width,
    height: d.floating.height
  } : d.reference, U = await (f.getOffsetParent == null ? void 0 : f.getOffsetParent(g.floating)), z = await (f.isElement == null ? void 0 : f.isElement(U)) && await (f.getScale == null ? void 0 : f.getScale(U)) || {
    x: 1,
    y: 1
  }, M = dc(f.convertOffsetParentRelativeRectToViewportRelativeRect ? await f.convertOffsetParentRelativeRectToViewportRelativeRect({
    elements: g,
    rect: B,
    offsetParent: U,
    strategy: p
  }) : B);
  return {
    top: (T.top - M.top + _.top) / z.y,
    bottom: (M.bottom - T.bottom + _.bottom) / z.y,
    left: (T.left - M.left + _.left) / z.x,
    right: (M.right - T.right + _.right) / z.x
  };
}
const oD = 50, aD = async (n, i, a) => {
  const {
    placement: r = "bottom",
    strategy: c = "absolute",
    middleware: f = [],
    platform: d
  } = a, g = d.detectOverflow ? d : {
    ...d,
    detectOverflow: iD
  }, p = await (d.isRTL == null ? void 0 : d.isRTL(i));
  let y = await d.getElementRects({
    reference: n,
    floating: i,
    strategy: c
  }), {
    x: b,
    y: v
  } = P0(y, r, p), S = r, w = 0;
  const _ = {};
  for (let E = 0; E < f.length; E++) {
    const R = f[E];
    if (!R)
      continue;
    const {
      name: T,
      fn: B
    } = R, {
      x: U,
      y: z,
      data: M,
      reset: $
    } = await B({
      x: b,
      y: v,
      initialPlacement: r,
      placement: S,
      strategy: c,
      middlewareData: _,
      rects: y,
      platform: g,
      elements: {
        reference: n,
        floating: i
      }
    });
    b = U ?? b, v = z ?? v, _[T] = {
      ..._[T],
      ...M
    }, $ && w < oD && (w++, typeof $ == "object" && ($.placement && (S = $.placement), $.rects && (y = $.rects === !0 ? await d.getElementRects({
      reference: n,
      floating: i,
      strategy: c
    }) : $.rects), {
      x: b,
      y: v
    } = P0(y, S, p)), E = -1);
  }
  return {
    x: b,
    y: v,
    placement: S,
    strategy: c,
    middlewareData: _
  };
}, rD = (n) => ({
  name: "arrow",
  options: n,
  async fn(i) {
    const {
      x: a,
      y: r,
      placement: c,
      rects: f,
      platform: d,
      elements: g,
      middlewareData: p
    } = i, {
      element: y,
      padding: b = 0
    } = Rl(n, i) || {};
    if (y == null)
      return {};
    const v = qb(b), S = {
      x: a,
      y: r
    }, w = ep(c), _ = Wg(w), E = await d.getDimensions(y), R = w === "y", T = R ? "top" : "left", B = R ? "bottom" : "right", U = R ? "clientHeight" : "clientWidth", z = f.reference[_] + f.reference[w] - S[w] - f.floating[_], M = S[w] - f.reference[w], $ = await (d.getOffsetParent == null ? void 0 : d.getOffsetParent(y));
    let H = $ ? $[U] : 0;
    (!H || !await (d.isElement == null ? void 0 : d.isElement($))) && (H = g.floating[U] || f.floating[_]);
    const G = z / 2 - M / 2, k = H / 2 - E[_] / 2 - 1, J = pi(v[T], k), Z = pi(v[B], k), Q = H - E[_] - Z, se = H / 2 - E[_] / 2 + G, ge = Gb(J, se, Q), de = !p.arrow && ia(c) != null && se !== ge && f.reference[_] / 2 - (se < J ? J : Z) - E[_] / 2 < 0, Y = de ? se < J ? se - J : se - Q : 0;
    return {
      [w]: S[w] + Y,
      data: {
        [w]: ge,
        centerOffset: se - ge - Y,
        ...de && {
          alignmentOffset: Y
        }
      },
      reset: de
    };
  }
}), uD = function(n) {
  return n === void 0 && (n = {}), {
    name: "flip",
    options: n,
    async fn(i) {
      var a, r;
      const {
        placement: c,
        middlewareData: f,
        rects: d,
        initialPlacement: g,
        platform: p,
        elements: y
      } = i, {
        mainAxis: b = !0,
        crossAxis: v = !0,
        fallbackPlacements: S,
        fallbackStrategy: w = "bestFit",
        fallbackAxisSideDirection: _ = "none",
        flipAlignment: E = !0,
        ...R
      } = Rl(n, i);
      if ((a = f.arrow) != null && a.alignmentOffset)
        return {};
      const T = mi(c), B = Gn(g), U = mi(g) === g, z = await (p.isRTL == null ? void 0 : p.isRTL(y.floating)), M = S || (U || !E ? [fc(g)] : JA(g)), $ = _ !== "none";
      !S && $ && M.push(...nD(g, E, _, z));
      const H = [g, ...M], G = await p.detectOverflow(i, R), k = [];
      let J = ((r = f.flip) == null ? void 0 : r.overflows) || [];
      if (b && k.push(G[T]), v) {
        const ge = kA(c, d, z);
        k.push(G[ge[0]], G[ge[1]]);
      }
      if (J = [...J, {
        placement: c,
        overflows: k
      }], !k.every((ge) => ge <= 0)) {
        var Z, Q;
        const ge = (((Z = f.flip) == null ? void 0 : Z.index) || 0) + 1, de = H[ge];
        if (de && (!(v === "alignment" ? B !== Gn(de) : !1) || // We leave the current main axis only if every placement on that axis
        // overflows the main axis.
        J.every((K) => Gn(K.placement) === B ? K.overflows[0] > 0 : !0)))
          return {
            data: {
              index: ge,
              overflows: J
            },
            reset: {
              placement: de
            }
          };
        let Y = (Q = J.filter((le) => le.overflows[0] <= 0).sort((le, K) => le.overflows[1] - K.overflows[1])[0]) == null ? void 0 : Q.placement;
        if (!Y)
          switch (w) {
            case "bestFit": {
              var se;
              const le = (se = J.filter((K) => {
                if ($) {
                  const ue = Gn(K.placement);
                  return ue === B || // Create a bias to the `y` side axis due to horizontal
                  // reading directions favoring greater width.
                  ue === "y";
                }
                return !0;
              }).map((K) => [K.placement, K.overflows.filter((ue) => ue > 0).reduce((ue, ne) => ue + ne, 0)]).sort((K, ue) => K[1] - ue[1])[0]) == null ? void 0 : se[0];
              le && (Y = le);
              break;
            }
            case "initialPlacement":
              Y = g;
              break;
          }
        if (c !== Y)
          return {
            reset: {
              placement: Y
            }
          };
      }
      return {};
    }
  };
};
function B0(n, i) {
  return {
    top: n.top - i.height,
    right: n.right - i.width,
    bottom: n.bottom - i.height,
    left: n.left - i.width
  };
}
function I0(n) {
  return QA.some((i) => n[i] >= 0);
}
const cD = function(n) {
  return n === void 0 && (n = {}), {
    name: "hide",
    options: n,
    async fn(i) {
      const {
        rects: a,
        platform: r
      } = i, {
        strategy: c = "referenceHidden",
        ...f
      } = Rl(n, i);
      switch (c) {
        case "referenceHidden": {
          const d = await r.detectOverflow(i, {
            ...f,
            elementContext: "reference"
          }), g = B0(d, a.reference);
          return {
            data: {
              referenceHiddenOffsets: g,
              referenceHidden: I0(g)
            }
          };
        }
        case "escaped": {
          const d = await r.detectOverflow(i, {
            ...f,
            altBoundary: !0
          }), g = B0(d, a.floating);
          return {
            data: {
              escapedOffsets: g,
              escaped: I0(g)
            }
          };
        }
        default:
          return {};
      }
    }
  };
}, Fb = /* @__PURE__ */ new Set(["left", "top"]);
async function sD(n, i) {
  const {
    placement: a,
    platform: r,
    elements: c
  } = n, f = await (r.isRTL == null ? void 0 : r.isRTL(c.floating)), d = mi(a), g = ia(a), p = Gn(a) === "y", y = Fb.has(d) ? -1 : 1, b = f && p ? -1 : 1, v = Rl(i, n);
  let {
    mainAxis: S,
    crossAxis: w,
    alignmentAxis: _
  } = typeof v == "number" ? {
    mainAxis: v,
    crossAxis: 0,
    alignmentAxis: null
  } : {
    mainAxis: v.mainAxis || 0,
    crossAxis: v.crossAxis || 0,
    alignmentAxis: v.alignmentAxis
  };
  return g && typeof _ == "number" && (w = g === "end" ? _ * -1 : _), p ? {
    x: w * b,
    y: S * y
  } : {
    x: S * y,
    y: w * b
  };
}
const fD = function(n) {
  return n === void 0 && (n = 0), {
    name: "offset",
    options: n,
    async fn(i) {
      var a, r;
      const {
        x: c,
        y: f,
        placement: d,
        middlewareData: g
      } = i, p = await sD(i, n);
      return d === ((a = g.offset) == null ? void 0 : a.placement) && (r = g.arrow) != null && r.alignmentOffset ? {} : {
        x: c + p.x,
        y: f + p.y,
        data: {
          ...p,
          placement: d
        }
      };
    }
  };
}, dD = function(n) {
  return n === void 0 && (n = {}), {
    name: "shift",
    options: n,
    async fn(i) {
      const {
        x: a,
        y: r,
        placement: c,
        platform: f
      } = i, {
        mainAxis: d = !0,
        crossAxis: g = !1,
        limiter: p = {
          fn: (B) => {
            let {
              x: U,
              y: z
            } = B;
            return {
              x: U,
              y: z
            };
          }
        },
        ...y
      } = Rl(n, i), b = {
        x: a,
        y: r
      }, v = await f.detectOverflow(i, y), S = Gn(c), w = Jg(S);
      let _ = b[w], E = b[S];
      const R = (B, U) => Gb(U + v[B === "y" ? "top" : "left"], U, U - v[B === "y" ? "bottom" : "right"]);
      d && (_ = R(w, _)), g && (E = R(S, E));
      const T = p.fn({
        ...i,
        [w]: _,
        [S]: E
      });
      return {
        ...T,
        data: {
          x: T.x - a,
          y: T.y - r,
          enabled: {
            [w]: d,
            [S]: g
          }
        }
      };
    }
  };
}, gD = function(n) {
  return n === void 0 && (n = {}), {
    options: n,
    fn(i) {
      var a, r;
      const {
        x: c,
        y: f,
        placement: d,
        rects: g,
        middlewareData: p
      } = i, {
        offset: y = 0,
        mainAxis: b = !0,
        crossAxis: v = !0
      } = Rl(n, i), S = {
        x: c,
        y: f
      }, w = Gn(d), _ = Jg(w);
      let E = S[_], R = S[w];
      const T = Rl(y, i), B = typeof T == "number" ? {
        mainAxis: T,
        crossAxis: 0
      } : {
        mainAxis: (a = T.mainAxis) != null ? a : 0,
        crossAxis: (r = T.crossAxis) != null ? r : 0
      };
      if (b) {
        const M = _ === "y" ? "height" : "width", $ = g.reference[_] - g.floating[M] + B.mainAxis, H = g.reference[_] + g.reference[M] - B.mainAxis;
        E < $ ? E = $ : E > H && (E = H);
      }
      if (v) {
        var U, z;
        const M = _ === "y" ? "width" : "height", $ = Fb.has(mi(d)), H = g.reference[w] - g.floating[M] + ($ && ((U = p.offset) == null ? void 0 : U[w]) || 0) + ($ ? 0 : B.crossAxis), G = g.reference[w] + g.reference[M] + ($ ? 0 : ((z = p.offset) == null ? void 0 : z[w]) || 0) - ($ ? B.crossAxis : 0);
        R < H ? R = H : R > G && (R = G);
      }
      return {
        [_]: E,
        [w]: R
      };
    }
  };
}, pD = function(n) {
  return n === void 0 && (n = {}), {
    name: "size",
    options: n,
    async fn(i) {
      const {
        placement: a,
        rects: r,
        platform: c,
        elements: f
      } = i, {
        apply: d = () => {
        },
        ...g
      } = Rl(n, i), p = await c.detectOverflow(i, g), y = mi(a), b = ia(a), v = Gn(a) === "y", {
        width: S,
        height: w
      } = r.floating;
      let _, E;
      y === "top" || y === "bottom" ? (_ = y, E = b === (await (c.isRTL == null ? void 0 : c.isRTL(f.floating)) ? "start" : "end") ? "left" : "right") : (E = y, _ = b === "end" ? "top" : "bottom");
      const R = w - p.top - p.bottom, T = S - p.left - p.right, B = pi(w - p[_], R), U = pi(S - p[E], T), z = i.middlewareData.shift, M = !z;
      let $ = B, H = U;
      z != null && z.enabled.x && (H = T), z != null && z.enabled.y && ($ = R), M && !b && (v ? H = S - 2 * Cl(p.left, p.right) : $ = w - 2 * Cl(p.top, p.bottom)), await d({
        ...i,
        availableWidth: H,
        availableHeight: $
      });
      const G = await c.getDimensions(f.floating);
      return S !== G.width || w !== G.height ? {
        reset: {
          rects: !0
        }
      } : {};
    }
  };
};
function Ec() {
  return typeof window < "u";
}
function oa(n) {
  return Yb(n) ? (n.nodeName || "").toLowerCase() : "#document";
}
function $t(n) {
  var i;
  return (n == null || (i = n.ownerDocument) == null ? void 0 : i.defaultView) || window;
}
function jl(n) {
  var i;
  return (i = (Yb(n) ? n.ownerDocument : n.document) || window.document) == null ? void 0 : i.documentElement;
}
function Yb(n) {
  return Ec() ? n instanceof Node || n instanceof $t(n).Node : !1;
}
function Yn(n) {
  return Ec() ? n instanceof Element || n instanceof $t(n).Element : !1;
}
function yi(n) {
  return Ec() ? n instanceof HTMLElement || n instanceof $t(n).HTMLElement : !1;
}
function G0(n) {
  return !Ec() || typeof ShadowRoot > "u" ? !1 : n instanceof ShadowRoot || n instanceof $t(n).ShadowRoot;
}
function _c(n) {
  const {
    overflow: i,
    overflowX: a,
    overflowY: r,
    display: c
  } = Xn(n);
  return /auto|scroll|overlay|hidden|clip/.test(i + r + a) && c !== "inline" && c !== "contents";
}
function mD(n) {
  return /^(table|td|th)$/.test(oa(n));
}
function Rc(n) {
  try {
    if (n.matches(":popover-open"))
      return !0;
  } catch {
  }
  try {
    return n.matches(":modal");
  } catch {
    return !1;
  }
}
const vD = /transform|translate|scale|rotate|perspective|filter/, hD = /paint|layout|strict|content/, qi = (n) => !!n && n !== "none";
let Yd;
function tp(n) {
  const i = Yn(n) ? Xn(n) : n;
  return qi(i.transform) || qi(i.translate) || qi(i.scale) || qi(i.rotate) || qi(i.perspective) || !np() && (qi(i.backdropFilter) || qi(i.filter)) || vD.test(i.willChange || "") || hD.test(i.contain || "");
}
function yD(n) {
  let i = Ki(n);
  for (; yi(i) && !ar(i); ) {
    if (tp(i))
      return i;
    if (Rc(i))
      return null;
    i = Ki(i);
  }
  return null;
}
function np() {
  return Yd == null && (Yd = typeof CSS < "u" && CSS.supports && CSS.supports("-webkit-backdrop-filter", "none")), Yd;
}
function ar(n) {
  return /^(html|body|#document)$/.test(oa(n));
}
function Xn(n) {
  return $t(n).getComputedStyle(n);
}
function Tc(n) {
  return Yn(n) ? {
    scrollLeft: n.scrollLeft,
    scrollTop: n.scrollTop
  } : {
    scrollLeft: n.scrollX,
    scrollTop: n.scrollY
  };
}
function Ki(n) {
  if (oa(n) === "html")
    return n;
  const i = (
    // Step into the shadow DOM of the parent of a slotted node.
    n.assignedSlot || // DOM Element detected.
    n.parentNode || // ShadowRoot detected.
    G0(n) && n.host || // Fallback.
    jl(n)
  );
  return G0(i) ? i.host : i;
}
function Xb(n) {
  const i = Ki(n);
  return ar(i) ? (n.ownerDocument || n).body : yi(i) && _c(i) ? i : Xb(i);
}
function rr(n, i, a) {
  var r;
  i === void 0 && (i = []), a === void 0 && (a = !0);
  const c = Xb(n), f = c === ((r = n.ownerDocument) == null ? void 0 : r.body), d = $t(c);
  if (f) {
    const g = bg(d);
    return i.concat(d, d.visualViewport || [], _c(c) ? c : [], g && a ? rr(g) : []);
  } else
    return i.concat(c, rr(c, [], a));
}
function bg(n) {
  return n.parent && Object.getPrototypeOf(n.parent) ? n.frameElement : null;
}
function Kb(n) {
  const i = Xn(n);
  let a = parseFloat(i.width) || 0, r = parseFloat(i.height) || 0;
  const c = yi(n), f = c ? n.offsetWidth : a, d = c ? n.offsetHeight : r, g = sc(a) !== f || sc(r) !== d;
  return g && (a = f, r = d), {
    width: a,
    height: r,
    $: g
  };
}
function lp(n) {
  return Yn(n) ? n : n.contextElement;
}
function Wo(n) {
  const i = lp(n);
  if (!yi(i))
    return wl(1);
  const a = i.getBoundingClientRect(), {
    width: r,
    height: c,
    $: f
  } = Kb(i);
  let d = (f ? sc(a.width) : a.width) / r, g = (f ? sc(a.height) : a.height) / c;
  return (!d || !Number.isFinite(d)) && (d = 1), (!g || !Number.isFinite(g)) && (g = 1), {
    x: d,
    y: g
  };
}
const SD = /* @__PURE__ */ wl(0);
function Qb(n) {
  const i = $t(n);
  return !np() || !i.visualViewport ? SD : {
    x: i.visualViewport.offsetLeft,
    y: i.visualViewport.offsetTop
  };
}
function xD(n, i, a) {
  return i === void 0 && (i = !1), !!a && i && a === $t(n);
}
function Qi(n, i, a, r) {
  i === void 0 && (i = !1), a === void 0 && (a = !1);
  const c = n.getBoundingClientRect(), f = lp(n);
  let d = wl(1);
  i && (r ? Yn(r) && (d = Wo(r)) : d = Wo(n));
  const g = xD(f, a, r) ? Qb(f) : wl(0);
  let p = (c.left + g.x) / d.x, y = (c.top + g.y) / d.y, b = c.width / d.x, v = c.height / d.y;
  if (f && r) {
    const S = $t(f), w = Yn(r) ? $t(r) : r;
    let _ = S, E = bg(_);
    for (; E && w !== _; ) {
      const R = Wo(E), T = E.getBoundingClientRect(), B = Xn(E), U = T.left + (E.clientLeft + parseFloat(B.paddingLeft)) * R.x, z = T.top + (E.clientTop + parseFloat(B.paddingTop)) * R.y;
      p *= R.x, y *= R.y, b *= R.x, v *= R.y, p += U, y += z, _ = $t(E), E = bg(_);
    }
  }
  return dc({
    width: b,
    height: v,
    x: p,
    y
  });
}
function Oc(n, i) {
  const a = Tc(n).scrollLeft;
  return i ? i.left + a : Qi(jl(n)).left + a;
}
function Zb(n, i) {
  const a = n.getBoundingClientRect(), r = a.left + i.scrollLeft - Oc(n, a), c = a.top + i.scrollTop;
  return {
    x: r,
    y: c
  };
}
function bD(n) {
  let {
    elements: i,
    rect: a,
    offsetParent: r,
    strategy: c
  } = n;
  const f = c === "fixed", d = jl(r), g = i ? Rc(i.floating) : !1;
  if (r === d || g && f)
    return a;
  let p = {
    scrollLeft: 0,
    scrollTop: 0
  }, y = wl(1);
  const b = wl(0), v = yi(r);
  if ((v || !f) && ((oa(r) !== "body" || _c(d)) && (p = Tc(r)), v)) {
    const w = Qi(r);
    y = Wo(r), b.x = w.x + r.clientLeft, b.y = w.y + r.clientTop;
  }
  const S = d && !v && !f ? Zb(d, p) : wl(0);
  return {
    width: a.width * y.x,
    height: a.height * y.y,
    x: a.x * y.x - p.scrollLeft * y.x + b.x + S.x,
    y: a.y * y.y - p.scrollTop * y.y + b.y + S.y
  };
}
function CD(n) {
  return n.getClientRects ? Array.from(n.getClientRects()) : [];
}
function wD(n) {
  const i = Tc(n), a = n.ownerDocument.body, r = Cl(n.scrollWidth, n.clientWidth, a.scrollWidth, a.clientWidth), c = Cl(n.scrollHeight, n.clientHeight, a.scrollHeight, a.clientHeight);
  let f = -i.scrollLeft + Oc(n);
  const d = -i.scrollTop;
  return Xn(a).direction === "rtl" && (f += Cl(n.clientWidth, a.clientWidth) - r), {
    width: r,
    height: c,
    x: f,
    y: d
  };
}
const ED = 25;
function _D(n, i, a) {
  a === void 0 && (a = "viewport");
  const r = a === "layoutViewport", c = $t(n), f = jl(n), d = c.visualViewport;
  let g = f.clientWidth, p = f.clientHeight, y = 0, b = 0;
  if (d) {
    const S = !np() || i === "fixed";
    r ? S || (y = -d.offsetLeft, b = -d.offsetTop) : (g = d.width, p = d.height, S && (y = d.offsetLeft, b = d.offsetTop));
  }
  if (Oc(f) <= 0) {
    const S = f.ownerDocument, w = S.body, _ = getComputedStyle(w), E = S.compatMode === "CSS1Compat" && parseFloat(_.marginLeft) + parseFloat(_.marginRight) || 0, R = Math.abs(f.clientWidth - w.clientWidth - E), T = getComputedStyle(f).scrollbarGutter === "stable both-edges" ? R / 2 : R;
    T <= ED && (g -= T);
  }
  return {
    width: g,
    height: p,
    x: y,
    y: b
  };
}
function RD(n, i) {
  const a = Qi(n, !0, i === "fixed"), r = a.top + n.clientTop, c = a.left + n.clientLeft, f = Wo(n), d = n.clientWidth * f.x, g = n.clientHeight * f.y, p = c * f.x, y = r * f.y;
  return {
    width: d,
    height: g,
    x: p,
    y
  };
}
function q0(n, i, a) {
  let r;
  if (i === "viewport" || i === "layoutViewport")
    r = _D(n, a, i);
  else if (i === "document")
    r = wD(jl(n));
  else if (Yn(i))
    r = RD(i, a);
  else {
    const c = Qb(n);
    r = {
      x: i.x - c.x,
      y: i.y - c.y,
      width: i.width,
      height: i.height
    };
  }
  return dc(r);
}
function TD(n, i) {
  const a = i.get(n);
  if (a)
    return a;
  let r = rr(n, [], !1).filter((g) => Yn(g) && oa(g) !== "body"), c = null;
  const f = Xn(n).position === "fixed";
  let d = f ? Ki(n) : n;
  for (; Yn(d) && !ar(d); ) {
    const g = Xn(d), p = tp(d), y = c ? c.position : f ? "fixed" : "";
    !p && (y === "fixed" || y === "absolute" && g.position === "static") ? r = r.filter((v) => v !== d) : c = g, d = Ki(d);
  }
  return i.set(n, r), r;
}
function OD(n) {
  let {
    element: i,
    boundary: a,
    rootBoundary: r,
    strategy: c
  } = n;
  const d = [...a === "clippingAncestors" ? Rc(i) ? [] : TD(i, this._c) : [].concat(a), r], g = q0(i, d[0], c);
  let p = g.top, y = g.right, b = g.bottom, v = g.left;
  for (let S = 1; S < d.length; S++) {
    const w = q0(i, d[S], c);
    p = Cl(w.top, p), y = pi(w.right, y), b = pi(w.bottom, b), v = Cl(w.left, v);
  }
  return {
    width: y - v,
    height: b - p,
    x: v,
    y: p
  };
}
function AD(n) {
  const {
    width: i,
    height: a
  } = Kb(n);
  return {
    width: i,
    height: a
  };
}
function DD(n, i, a) {
  const r = yi(i), c = jl(i), f = a === "fixed", d = Qi(n, !0, f, i);
  let g = {
    scrollLeft: 0,
    scrollTop: 0
  };
  const p = wl(0);
  if ((r || !f) && ((oa(i) !== "body" || _c(c)) && (g = Tc(i)), r)) {
    const S = Qi(i, !0, f, i);
    p.x = S.x + i.clientLeft, p.y = S.y + i.clientTop;
  }
  !r && c && (p.x = Oc(c));
  const y = c && !r && !f ? Zb(c, g) : wl(0), b = d.left + g.scrollLeft - p.x - y.x, v = d.top + g.scrollTop - p.y - y.y;
  return {
    x: b,
    y: v,
    width: d.width,
    height: d.height
  };
}
function Xd(n) {
  return Xn(n).position === "static";
}
function F0(n, i) {
  if (!yi(n) || Xn(n).position === "fixed")
    return null;
  if (i)
    return i(n);
  let a = n.offsetParent;
  return jl(n) === a && (a = a.ownerDocument.body), a;
}
function kb(n, i) {
  const a = $t(n);
  if (Rc(n))
    return a;
  if (!yi(n)) {
    let c = Ki(n);
    for (; c && !ar(c); ) {
      if (Yn(c) && !Xd(c))
        return c;
      c = Ki(c);
    }
    return a;
  }
  let r = F0(n, i);
  for (; r && mD(r) && Xd(r); )
    r = F0(r, i);
  return r && ar(r) && Xd(r) && !tp(r) ? a : r || yD(n) || a;
}
const ND = async function(n) {
  const i = this.getOffsetParent || kb, a = this.getDimensions, r = await a(n.floating);
  return {
    reference: DD(n.reference, await i(n.floating), n.strategy),
    floating: {
      x: 0,
      y: 0,
      width: r.width,
      height: r.height
    }
  };
};
function MD(n) {
  return Xn(n).direction === "rtl";
}
const zD = {
  convertOffsetParentRelativeRectToViewportRelativeRect: bD,
  getDocumentElement: jl,
  getClippingRect: OD,
  getOffsetParent: kb,
  getElementRects: ND,
  getClientRects: CD,
  getDimensions: AD,
  getScale: Wo,
  isElement: Yn,
  isRTL: MD
};
function Jb(n, i) {
  return n.x === i.x && n.y === i.y && n.width === i.width && n.height === i.height;
}
function jD(n, i, a) {
  let r = null, c;
  const f = jl(n);
  function d() {
    var b;
    clearTimeout(c), (b = r) == null || b.disconnect(), r = null;
  }
  function g(b, v) {
    b === void 0 && (b = !1), v === void 0 && (v = 1), d();
    const S = n.getBoundingClientRect(), {
      left: w,
      top: _,
      width: E,
      height: R
    } = S;
    if (b || i(), !E || !R)
      return;
    const T = Ju(_), B = Ju(f.clientWidth - (w + E)), U = Ju(f.clientHeight - (_ + R)), z = Ju(w), $ = {
      rootMargin: -T + "px " + -B + "px " + -U + "px " + -z + "px",
      threshold: Cl(0, pi(1, v)) || 1
    };
    let H = !0;
    function G(k) {
      const J = k[0].intersectionRatio;
      if (!Jb(S, n.getBoundingClientRect()))
        return g();
      if (J !== v) {
        if (!H)
          return g();
        J ? g(!1, J) : c = setTimeout(() => {
          g(!1, 1e-7);
        }, 1e3);
      }
      H = !1;
    }
    try {
      r = new IntersectionObserver(G, {
        ...$,
        // Handle <iframe>s
        root: f.ownerDocument
      });
    } catch {
      r = new IntersectionObserver(G, $);
    }
    r.observe(n);
  }
  const p = $t(n), y = () => g(a);
  return p.addEventListener("resize", y), g(!0), () => {
    p.removeEventListener("resize", y), d();
  };
}
function LD(n, i, a, r) {
  r === void 0 && (r = {});
  const {
    ancestorScroll: c = !0,
    ancestorResize: f = !0,
    elementResize: d = typeof ResizeObserver == "function",
    layoutShift: g = typeof IntersectionObserver == "function",
    animationFrame: p = !1
  } = r, y = lp(n), b = c || f ? [...y ? rr(y) : [], ...i ? rr(i) : []] : [];
  b.forEach((T) => {
    c && T.addEventListener("scroll", a), f && T.addEventListener("resize", a);
  });
  const v = y && g ? jD(y, a, f) : null;
  let S = -1, w = null;
  d && (w = new ResizeObserver((T) => {
    let [B] = T;
    B && B.target === y && w && i && (w.unobserve(i), cancelAnimationFrame(S), S = requestAnimationFrame(() => {
      var U;
      (U = w) == null || U.observe(i);
    })), a();
  }), y && !p && w.observe(y), i && w.observe(i));
  let _, E = p ? Qi(n) : null;
  p && R();
  function R() {
    const T = Qi(n);
    E && !Jb(E, T) && a(), E = T, _ = requestAnimationFrame(R);
  }
  return a(), () => {
    var T;
    b.forEach((B) => {
      c && B.removeEventListener("scroll", a), f && B.removeEventListener("resize", a);
    }), v == null || v(), (T = w) == null || T.disconnect(), w = null, p && cancelAnimationFrame(_);
  };
}
const HD = fD, UD = dD, $D = uD, VD = pD, PD = cD, Y0 = rD, BD = gD, ID = (n, i, a) => {
  const r = /* @__PURE__ */ new Map(), c = a ?? {}, f = {
    ...zD,
    ...c.platform,
    _c: r
  };
  return aD(n, i, {
    ...c,
    platform: f
  });
};
var GD = typeof document < "u", qD = function() {
}, oc = GD ? h.useLayoutEffect : qD;
function gc(n, i) {
  if (n === i)
    return !0;
  if (typeof n != typeof i)
    return !1;
  if (typeof n == "function" && n.toString() === i.toString())
    return !0;
  let a, r, c;
  if (n && i && typeof n == "object") {
    if (Array.isArray(n)) {
      if (a = n.length, a !== i.length) return !1;
      for (r = a; r-- !== 0; )
        if (!gc(n[r], i[r]))
          return !1;
      return !0;
    }
    if (c = Object.keys(n), a = c.length, a !== Object.keys(i).length)
      return !1;
    for (r = a; r-- !== 0; )
      if (!{}.hasOwnProperty.call(i, c[r]))
        return !1;
    for (r = a; r-- !== 0; ) {
      const f = c[r];
      if (!(f === "_owner" && n.$$typeof) && !gc(n[f], i[f]))
        return !1;
    }
    return !0;
  }
  return n !== n && i !== i;
}
function Wb(n) {
  return typeof window > "u" ? 1 : (n.ownerDocument.defaultView || window).devicePixelRatio || 1;
}
function X0(n, i) {
  const a = Wb(n);
  return Math.round(i * a) / a;
}
function Kd(n) {
  const i = h.useRef(n);
  return oc(() => {
    i.current = n;
  }), i;
}
function FD(n) {
  n === void 0 && (n = {});
  const {
    placement: i = "bottom",
    strategy: a = "absolute",
    middleware: r = [],
    platform: c,
    elements: {
      reference: f,
      floating: d
    } = {},
    transform: g = !0,
    whileElementsMounted: p,
    open: y
  } = n, [b, v] = h.useState({
    x: 0,
    y: 0,
    strategy: a,
    placement: i,
    middlewareData: {},
    isPositioned: !1
  }), [S, w] = h.useState(r);
  gc(S, r) || w(r);
  const [_, E] = h.useState(null), [R, T] = h.useState(null), B = h.useCallback((K) => {
    K !== $.current && ($.current = K, E(K));
  }, []), U = h.useCallback((K) => {
    K !== H.current && (H.current = K, T(K));
  }, []), z = f || _, M = d || R, $ = h.useRef(null), H = h.useRef(null), G = h.useRef(b), k = p != null, J = Kd(p), Z = Kd(c), Q = Kd(y), se = h.useCallback(() => {
    if (!$.current || !H.current)
      return;
    const K = {
      placement: i,
      strategy: a,
      middleware: S
    };
    Z.current && (K.platform = Z.current), ID($.current, H.current, K).then((ue) => {
      const ne = {
        ...ue,
        // The floating element's position may be recomputed while it's closed
        // but still mounted (such as when transitioning out). To ensure
        // `isPositioned` will be `false` initially on the next open, avoid
        // setting it to `true` when `open === false` (must be specified).
        isPositioned: Q.current !== !1
      };
      ge.current && !gc(G.current, ne) && (G.current = ne, yn.flushSync(() => {
        v(ne);
      }));
    });
  }, [S, i, a, Z, Q]);
  oc(() => {
    y === !1 && G.current.isPositioned && (G.current.isPositioned = !1, v((K) => ({
      ...K,
      isPositioned: !1
    })));
  }, [y]);
  const ge = h.useRef(!1);
  oc(() => (ge.current = !0, () => {
    ge.current = !1;
  }), []), oc(() => {
    if (z && ($.current = z), M && (H.current = M), z && M) {
      if (J.current)
        return J.current(z, M, se);
      se();
    }
  }, [z, M, se, J, k]);
  const de = h.useMemo(() => ({
    reference: $,
    floating: H,
    setReference: B,
    setFloating: U
  }), [B, U]), Y = h.useMemo(() => ({
    reference: z,
    floating: M
  }), [z, M]), le = h.useMemo(() => {
    const K = {
      position: a,
      left: 0,
      top: 0
    };
    if (!Y.floating)
      return K;
    const ue = X0(Y.floating, b.x), ne = X0(Y.floating, b.y);
    return g ? {
      ...K,
      transform: "translate(" + ue + "px, " + ne + "px)",
      ...Wb(Y.floating) >= 1.5 && {
        willChange: "transform"
      }
    } : {
      position: a,
      left: ue,
      top: ne
    };
  }, [a, g, Y.floating, b.x, b.y]);
  return h.useMemo(() => ({
    ...b,
    update: se,
    refs: de,
    elements: Y,
    floatingStyles: le
  }), [b, se, de, Y, le]);
}
const YD = (n) => {
  function i(a) {
    return {}.hasOwnProperty.call(a, "current");
  }
  return {
    name: "arrow",
    options: n,
    fn(a) {
      const {
        element: r,
        padding: c
      } = typeof n == "function" ? n(a) : n;
      return r && i(r) ? r.current != null ? Y0({
        element: r.current,
        padding: c
      }).fn(a) : {} : r ? Y0({
        element: r,
        padding: c
      }).fn(a) : {};
    }
  };
}, XD = (n, i) => {
  const a = HD(n);
  return {
    name: a.name,
    fn: a.fn,
    options: [n, i]
  };
}, KD = (n, i) => {
  const a = UD(n);
  return {
    name: a.name,
    fn: a.fn,
    options: [n, i]
  };
}, QD = (n, i) => ({
  fn: BD(n).fn,
  options: [n, i]
}), ZD = (n, i) => {
  const a = $D(n);
  return {
    name: a.name,
    fn: a.fn,
    options: [n, i]
  };
}, kD = (n, i) => {
  const a = VD(n);
  return {
    name: a.name,
    fn: a.fn,
    options: [n, i]
  };
}, JD = (n, i) => {
  const a = PD(n);
  return {
    name: a.name,
    fn: a.fn,
    options: [n, i]
  };
}, WD = (n, i) => {
  const a = YD(n);
  return {
    name: a.name,
    fn: a.fn,
    options: [n, i]
  };
};
var e2 = Object.defineProperty, ip = (n, i) => e2(n, "name", { value: i, configurable: !0 });
function Cg(n, i) {
  if (typeof n == "function")
    return n(i);
  n != null && (n.current = i);
}
ip(Cg, "setRef");
function eC(...n) {
  return (i) => {
    let a = !1;
    const r = n.map((c) => {
      const f = Cg(c, i);
      return !a && typeof f == "function" && (a = !0), f;
    });
    if (a)
      return () => {
        for (let c = 0; c < r.length; c++) {
          const f = r[c];
          typeof f == "function" ? f() : Cg(n[c], null);
        }
      };
  };
}
ip(eC, "composeRefs");
function Ac(...n) {
  return h.useCallback(eC(...n), n);
}
ip(Ac, "useComposedRefs");
var t2 = Object.defineProperty, mn = (n, i) => t2(n, "name", { value: i, configurable: !0 });
// @__NO_SIDE_EFFECTS__
function n2(n, i) {
  const a = h.createContext(i);
  a.displayName = n + "Context";
  const r = /* @__PURE__ */ mn((f) => {
    const { children: d, ...g } = f, p = h.useMemo(() => g, Object.values(g));
    return /* @__PURE__ */ x.jsx(a.Provider, { value: p, children: d });
  }, "Provider");
  r.displayName = n + "Provider";
  function c(f, d = {}) {
    const { optional: g = !1 } = d, p = h.useContext(a);
    if (p) return p;
    if (i !== void 0) return i;
    if (!g)
      throw new Error(`\`${f}\` must be used within \`${n}\``);
  }
  return mn(c, "useContext"), [r, c];
}
mn(n2, "createContext");
// @__NO_SIDE_EFFECTS__
function tC(n, i = []) {
  let a = [];
  function r(f, d) {
    const g = h.createContext(d);
    g.displayName = f + "Context";
    const p = a.length;
    a = [...a, d];
    const y = /* @__PURE__ */ mn((v) => {
      var T;
      const { scope: S, children: w, ..._ } = v, E = ((T = S == null ? void 0 : S[n]) == null ? void 0 : T[p]) || g, R = h.useMemo(() => _, Object.values(_));
      return /* @__PURE__ */ x.jsx(E.Provider, { value: R, children: w });
    }, "Provider");
    y.displayName = f + "Provider";
    function b(v, S, w = {}) {
      var T;
      const { optional: _ = !1 } = w, E = ((T = S == null ? void 0 : S[n]) == null ? void 0 : T[p]) || g, R = h.useContext(E);
      if (R) return R;
      if (d !== void 0) return d;
      if (!_)
        throw new Error(`\`${v}\` must be used within \`${f}\``);
    }
    return mn(b, "useContext"), [y, b];
  }
  mn(r, "createContext");
  const c = /* @__PURE__ */ mn(() => {
    const f = a.map((d) => h.createContext(d));
    return /* @__PURE__ */ mn(function(g) {
      const p = (g == null ? void 0 : g[n]) || f;
      return h.useMemo(
        () => ({ [`__scope${n}`]: { ...g, [n]: p } }),
        [g, p]
      );
    }, "useScope");
  }, "createScope");
  return c.scopeName = n, [r, nC(c, ...i)];
}
mn(tC, "createContextScope");
function nC(...n) {
  const i = n[0];
  if (n.length === 1) return i;
  const a = /* @__PURE__ */ mn(() => {
    const r = n.map((c) => ({
      useScope: c(),
      scopeName: c.scopeName
    }));
    return /* @__PURE__ */ mn(function(f) {
      const d = r.reduce((g, { useScope: p, scopeName: y }) => {
        const v = p(f)[`__scope${y}`];
        return { ...g, ...v };
      }, {});
      return h.useMemo(() => ({ [`__scope${i.scopeName}`]: d }), [d]);
    }, "useComposedScopes");
  }, "createScope");
  return a.scopeName = i.scopeName, a;
}
mn(nC, "composeContextScopes");
var l2 = Object.defineProperty, tl = (n, i) => l2(n, "name", { value: i, configurable: !0 }), K0 = Pt[" use ".trim().toString()];
// @__NO_SIDE_EFFECTS__
function lC(n) {
  const i = h.forwardRef((a, r) => {
    let { children: c, ...f } = a, d = null, g = !1;
    const p = [];
    c = hi(c), h.Children.forEach(c, (S) => {
      var w;
      if (rC(S)) {
        g = !0;
        const _ = S;
        let E = "child" in _.props ? _.props.child : _.props.children;
        for (; Ml(E) && typeof K0 == "function"; )
          E = K0(E._payload);
        d = o2(_, E), p.push((w = d == null ? void 0 : d.props) == null ? void 0 : w.children);
      } else
        p.push(S);
    }), d ? d = h.cloneElement(d, void 0, p) : (
      // A `Slottable` was found but it didn't resolve to a single element (e.g.
      // it wrapped multiple elements, text, or a render-prop `child` that
      // wasn't an element). Don't fall back to treating the `Slottable` wrapper
      // itself as the slot target — throw a descriptive error below instead.
      !g && h.Children.count(c) === 1 && h.isValidElement(c) && (d = c)
    );
    const y = d ? aC(d) : void 0, b = Ac(r, y);
    if (!d) {
      if (c || c === 0)
        throw new Error(
          g ? r2(n) : a2(n)
        );
      return c;
    }
    const v = oC(f, d.props ?? {});
    return d.type !== h.Fragment && (v.ref = r ? b : y), h.cloneElement(d, v);
  });
  return i.displayName = `${n}.Slot`, i;
}
tl(lC, "createSlot");
var iC = Symbol.for("radix.slottable");
// @__NO_SIDE_EFFECTS__
function i2(n) {
  const i = /* @__PURE__ */ tl((a) => "child" in a ? a.children(a.child) : a.children, "Slottable");
  return i.displayName = `${n}.Slottable`, i.__radixId = iC, i;
}
tl(i2, "createSlottable");
var o2 = /* @__PURE__ */ tl((n, i) => "child" in n.props ? h.isValidElement(i) ? h.cloneElement(i, void 0, n.props.children(i.props.children)) : null : h.isValidElement(i) ? i : null, "getSlottableElementFromSlottable");
function oC(n, i) {
  const a = { ...i };
  for (const r in i) {
    const c = n[r], f = i[r];
    /^on[A-Z]/.test(r) ? c && f ? a[r] = (...g) => {
      const p = f(...g);
      return c(...g), p;
    } : c && (a[r] = c) : r === "style" ? a[r] = { ...c, ...f } : r === "className" ? a[r] = [c, f].filter(Boolean).join(" ") : r === "aria-describedby" && (a[r] = uC(f, c));
  }
  return { ...n, ...a };
}
tl(oC, "mergeProps");
function aC(n) {
  var r, c;
  let i = (r = Object.getOwnPropertyDescriptor(n.props, "ref")) == null ? void 0 : r.get, a = i && "isReactWarning" in i && i.isReactWarning;
  return a ? n.ref : (i = (c = Object.getOwnPropertyDescriptor(n, "ref")) == null ? void 0 : c.get, a = i && "isReactWarning" in i && i.isReactWarning, a ? n.props.ref : n.props.ref || n.ref);
}
tl(aC, "getElementRef");
function rC(n) {
  return h.isValidElement(n) && typeof n.type == "function" && "__radixId" in n.type && n.type.__radixId === iC;
}
tl(rC, "isSlottable");
function uC(...n) {
  const i = /* @__PURE__ */ new Set();
  for (const a of n)
    if (typeof a == "string")
      for (const r of String(a).trim().split(/\s+/))
        r && i.add(r);
  return i.size > 0 ? Array.from(i).join(" ") : void 0;
}
tl(uC, "concatAriaDescribedby");
var a2 = /* @__PURE__ */ tl((n) => `${n} failed to slot onto its children. Expected a single React element child or \`Slottable\`.`, "createSlotError"), r2 = /* @__PURE__ */ tl((n) => `${n} failed to slot onto its \`Slottable\`. Expected \`Slottable\` to receive a single React element child.`, "createSlottableError"), u2 = Object.defineProperty, c2 = (n, i) => u2(n, "name", { value: i, configurable: !0 }), s2 = [
  "a",
  "button",
  "div",
  "form",
  "h2",
  "h3",
  "img",
  "input",
  "label",
  "li",
  "nav",
  "ol",
  "p",
  "select",
  "span",
  "svg",
  "ul"
], cC = s2.reduce((n, i) => {
  const a = /* @__PURE__ */ lC(`Primitive.${i}`), r = h.forwardRef((c, f) => {
    const { asChild: d, ...g } = c, p = d ? a : i;
    return typeof window < "u" && (window[Symbol.for("radix-ui")] = !0), /* @__PURE__ */ x.jsx(p, { ...g, ref: f });
  });
  return r.displayName = `Primitive.${i}`, { ...n, [i]: r };
}, {});
function f2(n, i) {
  n && yn.flushSync(() => n.dispatchEvent(i));
}
c2(f2, "dispatchDiscreteCustomEvent");
var d2 = Object.defineProperty, g2 = (n, i) => d2(n, "name", { value: i, configurable: !0 });
function sC(n) {
  const [i, a] = h.useState(void 0);
  return nt(() => {
    if (n) {
      a({ width: n.offsetWidth, height: n.offsetHeight });
      let r = 0;
      const c = new ResizeObserver((f) => {
        if (!Array.isArray(f) || !f.length)
          return;
        const d = f[0];
        window.cancelAnimationFrame(r), r = window.requestAnimationFrame(() => {
          let g, p;
          if ("borderBoxSize" in d) {
            const y = d.borderBoxSize, b = Array.isArray(y) ? y[0] : y;
            g = b.inlineSize, p = b.blockSize;
          } else
            g = n.offsetWidth, p = n.offsetHeight;
          a({ width: g, height: p });
        });
      });
      return c.observe(n, { box: "border-box" }), () => {
        window.cancelAnimationFrame(r), c.unobserve(n);
      };
    } else
      a(void 0);
  }, [n]), i;
}
g2(sC, "useSize");
var p2 = Object.defineProperty, di = (n, i) => p2(n, "name", { value: i, configurable: !0 }), Q0 = {
  Partial: "partial"
}, Z0 = {
  Optimized: "optimized",
  Always: "always"
}, fC = "Popper", [dC, gC] = /* @__PURE__ */ tC(fC), [m2, pC] = dC(fC), v2 = /* @__PURE__ */ di((n) => {
  const { __scopePopper: i, children: a } = n, [r, c] = h.useState(null), [f, d] = h.useState(void 0);
  return /* @__PURE__ */ x.jsx(
    m2,
    {
      scope: i,
      anchor: r,
      onAnchorChange: c,
      placementState: f,
      setPlacementState: d,
      children: a
    }
  );
}, "Popper"), h2 = "PopperAnchor", y2 = /* @__PURE__ */ h.forwardRef(
  /* @__PURE__ */ di(function(i, a) {
    const { __scopePopper: r, virtualRef: c, ...f } = i, d = pC(h2, r), g = h.useRef(null), p = d.onAnchorChange, y = h.useCallback(
      (E) => {
        g.current = E, E && p(E);
      },
      [p]
    ), b = Ac(a, y), v = h.useRef(null);
    h.useEffect(() => {
      if (!c)
        return;
      const E = v.current;
      v.current = c.current, E !== v.current && p(v.current);
    });
    const S = d.placementState && Dc(d.placementState), w = S == null ? void 0 : S[0], _ = S == null ? void 0 : S[1];
    return c ? null : /* @__PURE__ */ x.jsx(
      cC.div,
      {
        "data-radix-popper-side": w,
        "data-radix-popper-align": _,
        ...f,
        ref: b
      }
    );
  }, "PopperAnchor")
), mC = "PopperContent", [S2, NM] = dC(mC), x2 = /* @__PURE__ */ h.forwardRef(
  /* @__PURE__ */ di(function(i, a) {
    var be, te, W, ae, ye, _e, Oe;
    const {
      __scopePopper: r,
      side: c = "bottom",
      sideOffset: f = 0,
      align: d = "center",
      alignOffset: g = 0,
      arrowPadding: p = 0,
      avoidCollisions: y = !0,
      collisionBoundary: b = [],
      collisionPadding: v = 0,
      sticky: S = Q0.Partial,
      hideWhenDetached: w = !1,
      updatePositionStrategy: _ = Z0.Optimized,
      onPlaced: E,
      ...R
    } = i, T = pC(mC, r), [B, U] = h.useState(null), z = Ac(a, U), [M, $] = h.useState(null), H = sC(M), G = (H == null ? void 0 : H.width) ?? 0, k = (H == null ? void 0 : H.height) ?? 0, J = c + (d !== "center" ? "-" + d : ""), Z = typeof v == "number" ? v : { top: 0, right: 0, bottom: 0, left: 0, ...v }, Q = Array.isArray(b) ? b : [b], se = Q.length > 0, ge = {
      padding: Z,
      boundary: Q.filter(vC),
      // with `strategy: 'fixed'`, this is the only way to get it to respect boundaries
      altBoundary: se
    }, { refs: de, floatingStyles: Y, placement: le, isPositioned: K, middlewareData: ue } = FD({
      // default to `fixed` strategy so users don't have to pick and we also avoid focus scroll issues
      strategy: "fixed",
      placement: J,
      whileElementsMounted: /* @__PURE__ */ di((...dt) => LD(...dt, {
        animationFrame: _ === Z0.Always
      }), "whileElementsMounted"),
      elements: {
        reference: T.anchor
      },
      middleware: [
        XD({ mainAxis: f + k, alignmentAxis: g }),
        y && KD({
          mainAxis: !0,
          crossAxis: !1,
          // Spread rather than passing `limiter: undefined`, which
          // `exactOptionalPropertyTypes` rejects for Floating UI's optional option.
          ...S === Q0.Partial ? { limiter: QD() } : {},
          ...ge
        }),
        y && ZD({ ...ge }),
        kD({
          ...ge,
          apply: /* @__PURE__ */ di(({ elements: dt, rects: Xe, availableWidth: Me, availableHeight: tn }) => {
            const { width: xi, height: An } = Xe.reference, ll = dt.floating.style;
            ll.setProperty("--radix-popper-available-width", `${Me}px`), ll.setProperty("--radix-popper-available-height", `${tn}px`), ll.setProperty("--radix-popper-anchor-width", `${xi}px`), ll.setProperty("--radix-popper-anchor-height", `${An}px`);
          }, "apply")
        }),
        M && WD({ element: M, padding: p }),
        b2({ arrowWidth: G, arrowHeight: k }),
        w && // `hide` detects whether the anchor (reference) is clipped, so when
        // no explicit `collisionBoundary` is set we omit `boundary` entirely
        // and fall back to Floating UI's default clipping ancestors (e.g. a
        // scrollable menu). This lets an occluded submenu hide once its anchor
        // scrolls out of view (#3237). The collision/size middlewares
        // deliberately keep the viewport-based default to avoid clamping
        // content rendered inside transformed or overflow-clipping portal
        // containers. The key is omitted rather than set to `undefined`
        // because `exactOptionalPropertyTypes` rejects the explicit value.
        JD(
          se ? { strategy: "referenceHidden", ...ge } : {
            strategy: "referenceHidden",
            padding: ge.padding,
            altBoundary: ge.altBoundary
          }
        )
      ]
    }), ne = T.setPlacementState;
    nt(() => (ne(le), () => {
      ne(void 0);
    }), [le, ne]);
    const [Se, Le] = Dc(le), Ye = Fn(E);
    nt(() => {
      K && (Ye == null || Ye());
    }, [K, Ye]);
    const D = (be = ue.arrow) == null ? void 0 : be.x, X = (te = ue.arrow) == null ? void 0 : te.y, ie = ((W = ue.arrow) == null ? void 0 : W.centerOffset) !== 0, [oe, xe] = h.useState();
    return nt(() => {
      B && xe(window.getComputedStyle(B).zIndex);
    }, [B]), /* @__PURE__ */ x.jsx(
      "div",
      {
        ref: de.setFloating,
        "data-radix-popper-content-wrapper": "",
        style: {
          ...Y,
          transform: K ? Y.transform : "translate(0, -200%)",
          // keep off the page when measuring
          minWidth: "max-content",
          zIndex: oe,
          "--radix-popper-transform-origin": [
            (ae = ue.transformOrigin) == null ? void 0 : ae.x,
            (ye = ue.transformOrigin) == null ? void 0 : ye.y
          ].join(" "),
          // hide the content if using the hide middleware and should be hidden
          // set visibility to hidden and disable pointer events so the UI behaves
          // as if the PopperContent isn't there at all
          ...((_e = ue.hide) == null ? void 0 : _e.referenceHidden) && {
            visibility: "hidden",
            pointerEvents: "none"
          }
        },
        dir: i.dir,
        children: /* @__PURE__ */ x.jsx(
          S2,
          {
            scope: r,
            placedSide: Se,
            placedAlign: Le,
            onArrowChange: $,
            arrowX: D,
            arrowY: X,
            shouldHideArrow: ie,
            children: /* @__PURE__ */ x.jsx(
              cC.div,
              {
                "data-side": Se,
                "data-align": Le,
                ...R,
                ref: z,
                style: {
                  ...R.style,
                  // if the PopperContent hasn't been placed yet (not all
                  // measurements done) we prevent animations so that users'
                  // animations don't kick in too early from the wrong sides.
                  animation: K ? (Oe = R.style) == null ? void 0 : Oe.animation : "none"
                }
              }
            )
          }
        )
      }
    );
  }, "PopperContent")
);
function vC(n) {
  return n !== null;
}
di(vC, "isNotNull");
var b2 = /* @__PURE__ */ di((n) => ({
  name: "transformOrigin",
  options: n,
  fn(i) {
    var R, T, B;
    const { placement: a, rects: r, middlewareData: c } = i, d = ((R = c.arrow) == null ? void 0 : R.centerOffset) !== 0, g = d ? 0 : n.arrowWidth, p = d ? 0 : n.arrowHeight, [y, b] = Dc(a), v = { start: "0%", center: "50%", end: "100%" }[b], S = (((T = c.arrow) == null ? void 0 : T.x) ?? 0) + g / 2, w = (((B = c.arrow) == null ? void 0 : B.y) ?? 0) + p / 2;
    let _ = "", E = "";
    return y === "bottom" ? (_ = d ? v : `${S}px`, E = `${-p}px`) : y === "top" ? (_ = d ? v : `${S}px`, E = `${r.floating.height + p}px`) : y === "right" ? (_ = `${-p}px`, E = d ? v : `${w}px`) : y === "left" && (_ = `${r.floating.width + p}px`, E = d ? v : `${w}px`), { data: { x: _, y: E } };
  }
}), "transformOrigin");
function Dc(n) {
  const [i, a = "center"] = n.split("-");
  return [i, a];
}
di(Dc, "getSideAndAlignFromPlacement");
var C2 = Object.defineProperty, nl = (n, i) => C2(n, "name", { value: i, configurable: !0 }), k0 = Pt[" use ".trim().toString()];
// @__NO_SIDE_EFFECTS__
function op(n) {
  const i = h.forwardRef((a, r) => {
    let { children: c, ...f } = a, d = null, g = !1;
    const p = [];
    c = hi(c), h.Children.forEach(c, (S) => {
      var w;
      if (xC(S)) {
        g = !0;
        const _ = S;
        let E = "child" in _.props ? _.props.child : _.props.children;
        for (; Ml(E) && typeof k0 == "function"; )
          E = k0(E._payload);
        d = E2(_, E), p.push((w = d == null ? void 0 : d.props) == null ? void 0 : w.children);
      } else
        p.push(S);
    }), d ? d = h.cloneElement(d, void 0, p) : (
      // A `Slottable` was found but it didn't resolve to a single element (e.g.
      // it wrapped multiple elements, text, or a render-prop `child` that
      // wasn't an element). Don't fall back to treating the `Slottable` wrapper
      // itself as the slot target — throw a descriptive error below instead.
      !g && h.Children.count(c) === 1 && h.isValidElement(c) && (d = c)
    );
    const y = d ? SC(d) : void 0, b = el(r, y);
    if (!d) {
      if (c || c === 0)
        throw new Error(
          g ? R2(n) : _2(n)
        );
      return c;
    }
    const v = yC(f, d.props ?? {});
    return d.type !== h.Fragment && (v.ref = r ? b : y), h.cloneElement(d, v);
  });
  return i.displayName = `${n}.Slot`, i;
}
nl(op, "createSlot");
var hC = Symbol.for("radix.slottable");
// @__NO_SIDE_EFFECTS__
function w2(n) {
  const i = /* @__PURE__ */ nl((a) => "child" in a ? a.children(a.child) : a.children, "Slottable");
  return i.displayName = `${n}.Slottable`, i.__radixId = hC, i;
}
nl(w2, "createSlottable");
var E2 = /* @__PURE__ */ nl((n, i) => "child" in n.props ? h.isValidElement(i) ? h.cloneElement(i, void 0, n.props.children(i.props.children)) : null : h.isValidElement(i) ? i : null, "getSlottableElementFromSlottable");
function yC(n, i) {
  const a = { ...i };
  for (const r in i) {
    const c = n[r], f = i[r];
    /^on[A-Z]/.test(r) ? c && f ? a[r] = (...g) => {
      const p = f(...g);
      return c(...g), p;
    } : c && (a[r] = c) : r === "style" ? a[r] = { ...c, ...f } : r === "className" ? a[r] = [c, f].filter(Boolean).join(" ") : r === "aria-describedby" && (a[r] = bC(f, c));
  }
  return { ...n, ...a };
}
nl(yC, "mergeProps");
function SC(n) {
  var r, c;
  let i = (r = Object.getOwnPropertyDescriptor(n.props, "ref")) == null ? void 0 : r.get, a = i && "isReactWarning" in i && i.isReactWarning;
  return a ? n.ref : (i = (c = Object.getOwnPropertyDescriptor(n, "ref")) == null ? void 0 : c.get, a = i && "isReactWarning" in i && i.isReactWarning, a ? n.props.ref : n.props.ref || n.ref);
}
nl(SC, "getElementRef");
function xC(n) {
  return h.isValidElement(n) && typeof n.type == "function" && "__radixId" in n.type && n.type.__radixId === hC;
}
nl(xC, "isSlottable");
function bC(...n) {
  const i = /* @__PURE__ */ new Set();
  for (const a of n)
    if (typeof a == "string")
      for (const r of String(a).trim().split(/\s+/))
        r && i.add(r);
  return i.size > 0 ? Array.from(i).join(" ") : void 0;
}
nl(bC, "concatAriaDescribedby");
var _2 = /* @__PURE__ */ nl((n) => `${n} failed to slot onto its children. Expected a single React element child or \`Slottable\`.`, "createSlotError"), R2 = /* @__PURE__ */ nl((n) => `${n} failed to slot onto its \`Slottable\`. Expected \`Slottable\` to receive a single React element child.`, "createSlottableError"), T2 = Object.defineProperty, O2 = (n, i) => T2(n, "name", { value: i, configurable: !0 }), A2 = [
  "a",
  "button",
  "div",
  "form",
  "h2",
  "h3",
  "img",
  "input",
  "label",
  "li",
  "nav",
  "ol",
  "p",
  "select",
  "span",
  "svg",
  "ul"
], Ll = A2.reduce((n, i) => {
  const a = /* @__PURE__ */ op(`Primitive.${i}`), r = h.forwardRef((c, f) => {
    const { asChild: d, ...g } = c, p = d ? a : i;
    return typeof window < "u" && (window[Symbol.for("radix-ui")] = !0), /* @__PURE__ */ x.jsx(p, { ...g, ref: f });
  });
  return r.displayName = `Primitive.${i}`, { ...n, [i]: r };
}, {});
function D2(n, i) {
  n && yn.flushSync(() => n.dispatchEvent(i));
}
O2(D2, "dispatchDiscreteCustomEvent");
var N2 = Object.freeze({
  // See: https://github.com/twbs/bootstrap/blob/main/scss/mixins/_visually-hidden.scss
  position: "absolute",
  border: 0,
  width: 1,
  height: 1,
  padding: 0,
  margin: -1,
  overflow: "hidden",
  clip: "rect(0, 0, 0, 0)",
  whiteSpace: "nowrap",
  wordWrap: "normal"
}), M2 = Object.defineProperty, CC = (n, i) => M2(n, "name", { value: i, configurable: !0 });
function z2(n, i) {
  return n.width === i.width && n.height === i.height && n.top === i.top && n.right === i.right && n.bottom === i.bottom && n.left === i.left;
}
CC(z2, "rectEquals");
function wg(n, [i, a]) {
  return Math.min(a, Math.max(i, n));
}
CC(wg, "clamp");
var j2 = Object.defineProperty, Be = (n, i) => j2(n, "name", { value: i, configurable: !0 }), J0 = {
  ItemAligned: "item-aligned",
  Popper: "popper"
}, L2 = {
  RTL: "rtl"
}, H2 = [" ", "Enter", "ArrowUp", "ArrowDown"], U2 = [" ", "Enter"], na = "Select", [Nc, ap, $2] = /* @__PURE__ */ zb(na), [Wi, MM] = /* @__PURE__ */ Pb(na, [
  $2,
  gC
]), rp = gC(), [V2, Si] = Wi(na), [P2, B2] = Wi(na);
function wC(n) {
  const {
    __scopeSelect: i,
    children: a,
    open: r,
    defaultOpen: c,
    onOpenChange: f,
    value: d,
    defaultValue: g,
    onValueChange: p,
    dir: y,
    name: b,
    autoComplete: v,
    disabled: S,
    required: w,
    form: _,
    // @ts-expect-error internal render prop used by `Select` to compose its default parts
    internal_do_not_use_render: E
  } = n, R = rp(i), [T, B] = h.useState(null), [U, z] = h.useState(null), [M, $] = h.useState(!1), H = Ib(y), [G, k] = cc({
    prop: r,
    defaultProp: c ?? !1,
    onChange: f,
    caller: na
  }), [J, Z] = cc({
    prop: d,
    defaultProp: g,
    onChange: p,
    caller: na
  }), Q = h.useRef(null), se = h.useRef(!1), [ge, de] = h.useState(null), Y = /* @__PURE__ */ Be((ie) => {
    de({
      value: ie,
      hasConsumerStoppedPropagation: se.current
    }), Z(ie);
  }, "handleUserSelect"), le = h.useRef(J);
  h.useEffect(() => {
    const ie = _ ? T == null ? void 0 : T.ownerDocument.getElementById(_) : T == null ? void 0 : T.form;
    if (ie instanceof HTMLFormElement) {
      const oe = /* @__PURE__ */ Be(() => Z(le.current), "reset");
      return ie.addEventListener("reset", oe), () => ie.removeEventListener("reset", oe);
    }
  }, [_, T, Z]);
  const K = T ? !!_ || !!T.closest("form") : !0, [ue, ne] = h.useState(/* @__PURE__ */ new Set()), Se = ta(), Le = Array.from(ue).map((ie) => ie.props.value).join(";"), Ye = h.useCallback((ie) => {
    ne((oe) => new Set(oe).add(ie));
  }, []), D = h.useCallback((ie) => {
    ne((oe) => {
      const xe = new Set(oe);
      return xe.delete(ie), xe;
    });
  }, []), X = {
    required: w,
    trigger: T,
    onTriggerChange: B,
    valueNode: U,
    onValueNodeChange: z,
    valueNodeHasChildren: M,
    onValueNodeHasChildrenChange: $,
    contentId: Se,
    value: J,
    onValueChange: Z,
    hasConsumerStoppedPropagationRef: se,
    userSelection: ge,
    onUserSelect: Y,
    open: G,
    onOpenChange: k,
    dir: H,
    triggerPointerDownPosRef: Q,
    disabled: S,
    name: b,
    autoComplete: v,
    form: _,
    nativeOptions: ue,
    nativeSelectKey: Le,
    isFormControl: K
  };
  return /* @__PURE__ */ x.jsx(v2, { ...R, children: /* @__PURE__ */ x.jsx(V2, { scope: i, ...X, children: /* @__PURE__ */ x.jsx(Nc.Provider, { scope: i, children: /* @__PURE__ */ x.jsx(
    P2,
    {
      scope: i,
      onNativeOptionAdd: Ye,
      onNativeOptionRemove: D,
      children: RC(E) ? E(X) : a
    }
  ) }) }) });
}
Be(wC, "SelectProvider");
var I2 = /* @__PURE__ */ Be((n) => {
  const { __scopeSelect: i, children: a, ...r } = n;
  return /* @__PURE__ */ x.jsx(
    wC,
    {
      __scopeSelect: i,
      ...r,
      internal_do_not_use_render: ({ isFormControl: c }) => /* @__PURE__ */ x.jsxs(x.Fragment, { children: [
        a,
        c ? /* @__PURE__ */ x.jsx(
          gN,
          {
            __scopeSelect: i
          }
        ) : null
      ] })
    }
  );
}, "Select"), G2 = "SelectTrigger", q2 = /* @__PURE__ */ h.forwardRef(
  /* @__PURE__ */ Be(function(i, a) {
    const { __scopeSelect: r, disabled: c = !1, ...f } = i, d = rp(r), g = Si(G2, r), p = g.disabled || c, y = el(a, g.onTriggerChange), b = ap(r), v = h.useRef("touch"), [S, w, _] = up((R) => {
      const T = b().filter((z) => !z.disabled), B = T.find((z) => z.value === g.value), U = cp(T, R, B);
      U !== void 0 && g.onUserSelect(U.value);
    }), E = /* @__PURE__ */ Be((R) => {
      p || (g.onOpenChange(!0), _()), R && (g.triggerPointerDownPosRef.current = {
        x: Math.round(R.pageX),
        y: Math.round(R.pageY)
      });
    }, "handleOpen");
    return /* @__PURE__ */ x.jsx(y2, { asChild: !0, ...d, children: /* @__PURE__ */ x.jsx(
      Ll.button,
      {
        type: "button",
        role: "combobox",
        "aria-controls": g.open ? g.contentId : void 0,
        "aria-expanded": g.open,
        "aria-required": g.required,
        "aria-autocomplete": "none",
        dir: g.dir,
        "data-state": g.open ? "open" : "closed",
        disabled: p,
        "data-disabled": p ? "" : void 0,
        "data-placeholder": sr(g.value) ? "" : void 0,
        ...f,
        ref: y,
        onClick: We(f.onClick, (R) => {
          R.currentTarget.focus(), v.current !== "mouse" && E(R);
        }),
        onPointerDown: We(f.onPointerDown, (R) => {
          v.current = R.pointerType;
          const T = R.target;
          T.hasPointerCapture(R.pointerId) && T.releasePointerCapture(R.pointerId), R.button === 0 && R.ctrlKey === !1 && R.pointerType === "mouse" && (E(R), R.preventDefault());
        }),
        onKeyDown: We(f.onKeyDown, (R) => {
          const T = S.current !== "";
          !(R.ctrlKey || R.altKey || R.metaKey) && R.key.length === 1 && (g.hasConsumerStoppedPropagationRef.current = R.isPropagationStopped(), w(R.key)), !(T && R.key === " ") && H2.includes(R.key) && (E(), R.preventDefault());
        })
      }
    ) });
  }, "SelectTrigger")
), F2 = "SelectValue", Y2 = /* @__PURE__ */ h.forwardRef(
  /* @__PURE__ */ Be(function(i, a) {
    const { __scopeSelect: r, className: c, style: f, children: d, placeholder: g = "", ...p } = i, y = Si(F2, r), { onValueNodeHasChildrenChange: b } = y, v = d !== void 0, S = el(a, y.onValueNodeChange);
    nt(() => {
      b(v);
    }, [b, v]);
    const w = sr(y.value);
    return /* @__PURE__ */ x.jsx(
      Ll.span,
      {
        ...p,
        asChild: w ? !1 : p.asChild,
        ref: S,
        style: { pointerEvents: "none" },
        children: /* @__PURE__ */ x.jsx(h.Fragment, { children: w ? g : d }, w ? "placeholder" : "value")
      }
    );
  }, "SelectValue")
), X2 = /* @__PURE__ */ h.forwardRef(
  /* @__PURE__ */ Be(function(i, a) {
    const { __scopeSelect: r, children: c, ...f } = i;
    return /* @__PURE__ */ x.jsx(Ll.span, { "aria-hidden": !0, ...f, ref: a, children: c || "▼" });
  }, "SelectIcon")
), K2 = "SelectPortal", [Q2, Z2] = Wi(K2, {
  forceMount: void 0
}), k2 = /* @__PURE__ */ Be((n) => {
  const { __scopeSelect: i, forceMount: a, ...r } = n;
  return /* @__PURE__ */ x.jsx(Q2, { scope: n.__scopeSelect, forceMount: a, children: /* @__PURE__ */ x.jsx(ub, { asChild: !0, ...r }) });
}, "SelectPortal"), Zi = "SelectContent", J2 = /* @__PURE__ */ h.forwardRef(
  /* @__PURE__ */ Be(function(i, a) {
    const r = Z2(Zi, i.__scopeSelect), { forceMount: c = r.forceMount, ...f } = i, d = Si(Zi, i.__scopeSelect), [g, p] = h.useState();
    return nt(() => {
      p(new DocumentFragment());
    }, []), /* @__PURE__ */ x.jsx(Sc, { present: c || d.open, children: ({ present: y }) => y ? /* @__PURE__ */ x.jsx(tN, { ...f, ref: a }) : /* @__PURE__ */ x.jsx(W2, { ...f, fragment: g }) });
  }, "SelectContent")
), W2 = /* @__PURE__ */ h.forwardRef(/* @__PURE__ */ Be(function(i, a) {
  const { __scopeSelect: r, children: c, fragment: f } = i;
  return f ? yn.createPortal(
    /* @__PURE__ */ x.jsx(EC, { scope: r, children: /* @__PURE__ */ x.jsx(Nc.Slot, { scope: r, children: /* @__PURE__ */ x.jsx("div", { ref: a, children: c }) }) }),
    f
  ) : null;
}, "SelectContentFragment")), _n = 10, [EC, Mc] = Wi(Zi), eN = /* @__PURE__ */ op("SelectContent.RemoveScroll"), tN = /* @__PURE__ */ h.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ Be(function(i, a) {
    const { __scopeSelect: r } = i, {
      position: c = J0.ItemAligned,
      onCloseAutoFocus: f,
      onEscapeKeyDown: d,
      onPointerDownOutside: g,
      //
      // PopperContent props
      side: p,
      sideOffset: y,
      align: b,
      alignOffset: v,
      arrowPadding: S,
      collisionBoundary: w,
      collisionPadding: _,
      sticky: E,
      hideWhenDetached: R,
      avoidCollisions: T,
      //
      ...B
    } = i, U = Si(Zi, r), [z, M] = h.useState(null), [$, H] = h.useState(null), G = el(a, M), [k, J] = h.useState(null), [Z, Q] = h.useState(
      null
    ), se = ap(r), [ge, de] = h.useState(!1), Y = h.useRef(!1), le = h.useRef(!1), K = h.useRef(!1);
    h.useEffect(() => {
      if (z) {
        const te = z.ownerDocument;
        return Cc(/* @__PURE__ */ new Set([z]), te.body);
      }
    }, [z]), bc();
    const ue = h.useCallback(
      (te) => {
        const [W, ...ae] = se().map((Oe) => Oe.ref.current), [ye] = ae.slice(-1), _e = document.activeElement;
        for (const Oe of te)
          if (Oe === _e || (Oe == null || Oe.scrollIntoView({ block: "nearest" }), Oe === W && $ && ($.scrollTop = 0), Oe === ye && $ && ($.scrollTop = $.scrollHeight), Oe == null || Oe.focus(), document.activeElement !== _e)) return;
      },
      [se, $]
    ), ne = h.useCallback(
      () => ue([k, z]),
      [ue, k, z]
    );
    h.useEffect(() => {
      ge && ne();
    }, [ge, ne]);
    const { onOpenChange: Se, triggerPointerDownPosRef: Le } = U;
    h.useEffect(() => {
      if (z) {
        let te = { x: 0, y: 0 };
        const W = /* @__PURE__ */ Be((ye) => {
          var _e, Oe;
          te = {
            x: Math.abs(Math.round(ye.pageX) - (((_e = Le.current) == null ? void 0 : _e.x) ?? 0)),
            y: Math.abs(Math.round(ye.pageY) - (((Oe = Le.current) == null ? void 0 : Oe.y) ?? 0))
          };
        }, "handlePointerMove"), ae = /* @__PURE__ */ Be((ye) => {
          te.x <= 10 && te.y <= 10 ? ye.preventDefault() : ye.composedPath().includes(z) || Se(!1), document.removeEventListener("pointermove", W), Le.current = null;
        }, "handlePointerUp");
        return Le.current !== null && (document.addEventListener("pointermove", W), document.addEventListener("pointerup", ae, { capture: !0, once: !0 })), () => {
          document.removeEventListener("pointermove", W), document.removeEventListener("pointerup", ae, { capture: !0 });
        };
      }
    }, [z, Se, Le]), h.useEffect(() => {
      const te = /* @__PURE__ */ Be(() => Se(!1), "close");
      return window.addEventListener("blur", te), window.addEventListener("resize", te), () => {
        window.removeEventListener("blur", te), window.removeEventListener("resize", te);
      };
    }, [Se]);
    const [Ye, D] = up((te) => {
      const W = se().filter((_e) => !_e.disabled), ae = W.find((_e) => _e.ref.current === document.activeElement), ye = cp(W, te, ae);
      ye && setTimeout(() => {
        var _e;
        return (_e = ye.ref.current) == null ? void 0 : _e.focus();
      });
    }), X = h.useCallback(
      (te, W, ae) => {
        const ye = !le.current;
        ye && (le.current = !0);
        const _e = !Y.current && !ae;
        U.value !== void 0 && U.value === W || _e ? (J(te), _e && (Y.current = !0)) : ye && J(te);
      },
      [U.value]
    ), ie = h.useCallback(() => z == null ? void 0 : z.focus(), [z]), oe = h.useCallback(
      (te, W, ae) => {
        if (!te) return;
        const ye = !K.current;
        ye && (K.current = !0);
        const _e = !Y.current && !ae;
        (U.value !== void 0 && U.value === W || _e || ye) && Q(te);
      },
      [U.value]
    ), xe = c === J0.Popper ? W0 : nN, be = xe === W0 ? {
      side: p,
      sideOffset: y,
      align: b,
      alignOffset: v,
      arrowPadding: S,
      collisionBoundary: w,
      collisionPadding: _,
      sticky: E,
      hideWhenDetached: R,
      avoidCollisions: T
    } : {};
    return /* @__PURE__ */ x.jsx(
      EC,
      {
        scope: r,
        content: z,
        viewport: $,
        onViewportChange: H,
        itemRefCallback: X,
        selectedItem: k,
        onItemLeave: ie,
        itemTextRefCallback: oe,
        focusSelectedItem: ne,
        selectedItemText: Z,
        position: c,
        isPositioned: ge,
        searchRef: Ye,
        children: /* @__PURE__ */ x.jsx(hc, { as: eN, allowPinchZoom: !0, children: /* @__PURE__ */ x.jsx(
          qx,
          {
            asChild: !0,
            trapped: U.open,
            onMountAutoFocus: (te) => {
              te.preventDefault();
            },
            onUnmountAutoFocus: We(f, (te) => {
              var W;
              (W = U.trigger) == null || W.focus({ preventScroll: !0 }), te.preventDefault();
            }),
            children: /* @__PURE__ */ x.jsx(
              zx,
              {
                asChild: !0,
                disableOutsidePointerEvents: !0,
                onEscapeKeyDown: d,
                onPointerDownOutside: g,
                onFocusOutside: (te) => te.preventDefault(),
                onDismiss: () => U.onOpenChange(!1),
                children: /* @__PURE__ */ x.jsx(
                  xe,
                  {
                    role: "listbox",
                    id: U.contentId,
                    "data-state": U.open ? "open" : "closed",
                    dir: U.dir,
                    onContextMenu: (te) => te.preventDefault(),
                    ...B,
                    ...be,
                    onPlaced: () => de(!0),
                    ref: G,
                    style: {
                      // flex layout so we can place the scroll buttons properly
                      display: "flex",
                      flexDirection: "column",
                      // reset the outline by default as the content MAY get focused
                      outline: "none",
                      ...B.style
                    },
                    onKeyDown: We(B.onKeyDown, (te) => {
                      const W = te.ctrlKey || te.altKey || te.metaKey;
                      if (te.key === "Tab" && te.preventDefault(), !W && te.key.length === 1 && D(te.key), ["ArrowUp", "ArrowDown", "Home", "End"].includes(te.key)) {
                        let ye = se().filter((_e) => !_e.disabled).map((_e) => _e.ref.current);
                        if (["ArrowUp", "End"].includes(te.key) && (ye = ye.slice().reverse()), ["ArrowUp", "ArrowDown"].includes(te.key)) {
                          const _e = te.target, Oe = ye.indexOf(_e);
                          ye = ye.slice(Oe + 1);
                        }
                        setTimeout(() => ue(ye)), te.preventDefault();
                      }
                    })
                  }
                )
              }
            )
          }
        ) })
      }
    );
  }, "SelectContentImpl")
), nN = /* @__PURE__ */ h.forwardRef(/* @__PURE__ */ Be(function(i, a) {
  const { __scopeSelect: r, onPlaced: c, ...f } = i, d = Si(Zi, r), g = Mc(Zi, r), [p, y] = h.useState(null), [b, v] = h.useState(null), S = el(a, v), w = ap(r), _ = h.useRef(!1), E = h.useRef(!0), { viewport: R, selectedItem: T, selectedItemText: B, focusSelectedItem: U } = g, z = h.useCallback(() => {
    if (d.trigger && d.valueNode && p && b && R && T && B) {
      const G = d.trigger.getBoundingClientRect(), k = b.getBoundingClientRect(), J = d.valueNode.getBoundingClientRect(), Z = B.getBoundingClientRect();
      if (d.dir !== L2.RTL) {
        const ae = Z.left - k.left, ye = J.left - ae, _e = G.left - ye, Oe = G.width + _e, dt = Math.max(Oe, k.width), Xe = window.innerWidth - _n, Me = wg(ye, [
          _n,
          // Prevents the content from going off the starting edge of the
          // viewport. It may still go off the ending edge, but this can be
          // controlled by the user since they may want to manage overflow in a
          // specific way.
          // https://github.com/radix-ui/primitives/issues/2049
          Math.max(_n, Xe - dt)
        ]);
        p.style.minWidth = Oe + "px", p.style.left = Me + "px";
      } else {
        const ae = k.right - Z.right, ye = window.innerWidth - J.right - ae, _e = window.innerWidth - G.right - ye, Oe = G.width + _e, dt = Math.max(Oe, k.width), Xe = window.innerWidth - _n, Me = wg(ye, [
          _n,
          Math.max(_n, Xe - dt)
        ]);
        p.style.minWidth = Oe + "px", p.style.right = Me + "px";
      }
      const Q = w(), se = window.innerHeight - _n * 2, ge = R.scrollHeight, de = window.getComputedStyle(b), Y = parseInt(de.borderTopWidth, 10), le = parseInt(de.paddingTop, 10), K = parseInt(de.borderBottomWidth, 10), ue = parseInt(de.paddingBottom, 10), ne = Y + le + ge + ue + K, Se = Math.min(T.offsetHeight * 5, ne), Le = window.getComputedStyle(R), Ye = parseInt(Le.paddingTop, 10), D = parseInt(Le.paddingBottom, 10), X = G.top + G.height / 2 - _n, ie = se - X, oe = T.offsetHeight / 2, xe = T.offsetTop + oe, be = Y + le + xe, te = ne - be;
      if (be <= X) {
        const ae = Q.length > 0 && T === Q[Q.length - 1].ref.current;
        p.style.bottom = "0px";
        const ye = b.clientHeight - R.offsetTop - R.offsetHeight, _e = Math.max(
          ie,
          oe + // viewport might have padding bottom, include it to avoid a scrollable viewport
          (ae ? D : 0) + ye + K
        ), Oe = be + _e;
        p.style.height = Oe + "px";
      } else {
        const ae = Q.length > 0 && T === Q[0].ref.current;
        p.style.top = "0px";
        const _e = Math.max(
          X,
          Y + R.offsetTop + // viewport might have padding top, include it to avoid a scrollable viewport
          (ae ? Ye : 0) + oe
        ) + te;
        p.style.height = _e + "px", R.scrollTop = be - X + R.offsetTop;
      }
      p.style.margin = `${_n}px 0`, p.style.minHeight = Se + "px", p.style.maxHeight = se + "px", c == null || c(), requestAnimationFrame(() => _.current = !0);
    }
  }, [
    w,
    d.trigger,
    d.valueNode,
    p,
    b,
    R,
    T,
    B,
    d.dir,
    c
  ]);
  nt(() => z(), [z]);
  const [M, $] = h.useState();
  nt(() => {
    b && $(window.getComputedStyle(b).zIndex);
  }, [b]);
  const H = h.useCallback(
    (G) => {
      G && E.current === !0 && (z(), U == null || U(), E.current = !1);
    },
    [z, U]
  );
  return /* @__PURE__ */ x.jsx(
    lN,
    {
      scope: r,
      contentWrapper: p,
      shouldExpandOnScrollRef: _,
      onScrollButtonChange: H,
      children: /* @__PURE__ */ x.jsx(
        "div",
        {
          ref: y,
          style: {
            display: "flex",
            flexDirection: "column",
            position: "fixed",
            zIndex: M
          },
          children: /* @__PURE__ */ x.jsx(
            Ll.div,
            {
              ...f,
              ref: S,
              style: {
                // When we get the height of the content, it includes borders. If we were to set
                // the height without having `boxSizing: 'border-box'` it would be too big.
                boxSizing: "border-box",
                // We need to ensure the content doesn't get taller than the wrapper
                maxHeight: "100%",
                ...f.style
              }
            }
          )
        }
      )
    }
  );
}, "SelectItemAlignedPosition")), W0 = /* @__PURE__ */ h.forwardRef(/* @__PURE__ */ Be(function(i, a) {
  const {
    __scopeSelect: r,
    align: c = "start",
    collisionPadding: f = _n,
    ...d
  } = i, g = rp(r);
  return /* @__PURE__ */ x.jsx(
    x2,
    {
      ...g,
      ...d,
      ref: a,
      align: c,
      collisionPadding: f,
      style: {
        // Ensure border-box for floating-ui calculations
        boxSizing: "border-box",
        ...d.style,
        "--radix-select-content-transform-origin": "var(--radix-popper-transform-origin)",
        "--radix-select-content-available-width": "var(--radix-popper-available-width)",
        "--radix-select-content-available-height": "var(--radix-popper-available-height)",
        "--radix-select-trigger-width": "var(--radix-popper-anchor-width)",
        "--radix-select-trigger-height": "var(--radix-popper-anchor-height)"
      }
    }
  );
}, "SelectPopperPosition")), [lN, iN] = Wi(Zi, {}), eS = "SelectViewport", oN = /* @__PURE__ */ h.forwardRef(
  /* @__PURE__ */ Be(function(i, a) {
    const { __scopeSelect: r, nonce: c, ...f } = i, d = Mc(eS, r), g = iN(eS, r), p = el(a, d.onViewportChange), y = h.useRef(0);
    return /* @__PURE__ */ x.jsxs(x.Fragment, { children: [
      /* @__PURE__ */ x.jsx(
        "style",
        {
          dangerouslySetInnerHTML: {
            __html: "[data-radix-select-viewport]{scrollbar-width:none;-ms-overflow-style:none;-webkit-overflow-scrolling:touch;}[data-radix-select-viewport]::-webkit-scrollbar{display:none}"
          },
          nonce: c
        }
      ),
      /* @__PURE__ */ x.jsx(Nc.Slot, { scope: r, children: /* @__PURE__ */ x.jsx(
        Ll.div,
        {
          "data-radix-select-viewport": "",
          role: "presentation",
          ...f,
          ref: p,
          style: {
            // we use position: 'relative' here on the `viewport` so that when we call
            // `selectedItem.offsetTop` in calculations, the offset is relative to the viewport
            // (independent of the scrollUpButton).
            position: "relative",
            flex: 1,
            // Viewport should only be scrollable in the vertical direction.
            // This won't work in vertical writing modes, so we'll need to
            // revisit this if/when that is supported
            // https://developer.chrome.com/blog/vertical-form-controls
            overflowX: "hidden",
            overflowY: "auto",
            ...f.style
          },
          onScroll: We(f.onScroll, (b) => {
            const v = b.currentTarget, { contentWrapper: S, shouldExpandOnScrollRef: w } = g;
            if (w != null && w.current && S) {
              const _ = Math.abs(y.current - v.scrollTop);
              if (_ > 0) {
                const E = window.innerHeight - _n * 2, R = parseFloat(S.style.minHeight), T = parseFloat(S.style.height), B = Math.max(R, T);
                if (B < E) {
                  const U = B + _, z = Math.min(E, U), M = U - z;
                  S.style.height = z + "px", S.style.bottom === "0px" && (v.scrollTop = M > 0 ? M : 0, S.style.justifyContent = "flex-end");
                }
              }
            }
            y.current = v.scrollTop;
          })
        }
      ) })
    ] });
  }, "SelectViewport")
), aN = "SelectGroup", [zM, jM] = Wi(aN), Eg = "SelectItem", [rN, _C] = Wi(Eg), uN = /* @__PURE__ */ h.forwardRef(
  /* @__PURE__ */ Be(function(i, a) {
    const {
      __scopeSelect: r,
      value: c,
      disabled: f = !1,
      textValue: d,
      ...g
    } = i, p = Si(Eg, r), y = Mc(Eg, r), b = p.value === c, [v, S] = h.useState(d ?? ""), [w, _] = h.useState(!1), E = Fn(
      (z) => {
        var M;
        return (M = y.itemRefCallback) == null ? void 0 : M.call(y, z, c, f);
      }
    ), R = el(a, E), T = ta(), B = h.useRef("touch");
    function U(z) {
      p.hasConsumerStoppedPropagationRef.current = z.isPropagationStopped(), p.onUserSelect(c), p.onOpenChange(!1);
    }
    return Be(U, "handleSelect"), /* @__PURE__ */ x.jsx(
      rN,
      {
        scope: r,
        value: c,
        disabled: f,
        textId: T,
        isSelected: b,
        onItemTextChange: h.useCallback((z) => {
          S((M) => M || ((z == null ? void 0 : z.textContent) ?? "").trim());
        }, []),
        children: /* @__PURE__ */ x.jsx(
          Nc.ItemSlot,
          {
            scope: r,
            value: c,
            disabled: f,
            textValue: v,
            children: /* @__PURE__ */ x.jsx(
              Ll.div,
              {
                role: "option",
                "aria-labelledby": T,
                "data-highlighted": w ? "" : void 0,
                "aria-selected": b && w,
                "data-state": b ? "checked" : "unchecked",
                "aria-disabled": f || void 0,
                "data-disabled": f ? "" : void 0,
                tabIndex: f ? void 0 : -1,
                ...g,
                ref: R,
                onFocus: We(g.onFocus, () => _(!0)),
                onBlur: We(g.onBlur, () => _(!1)),
                onClick: We(g.onClick, (z) => {
                  f || B.current !== "mouse" && U(z);
                }),
                onPointerUp: We(g.onPointerUp, (z) => {
                  f || B.current === "mouse" && U(z);
                }),
                onPointerDown: We(g.onPointerDown, (z) => {
                  B.current = z.pointerType;
                }),
                onPointerMove: We(g.onPointerMove, (z) => {
                  var M;
                  B.current = z.pointerType, f ? (M = y.onItemLeave) == null || M.call(y) : B.current === "mouse" && z.currentTarget.focus({ preventScroll: !0 });
                }),
                onPointerLeave: We(g.onPointerLeave, (z) => {
                  var M;
                  z.currentTarget === document.activeElement && ((M = y.onItemLeave) == null || M.call(y));
                }),
                onKeyDown: We(g.onKeyDown, (z) => {
                  var $;
                  f || z.target !== z.currentTarget || (($ = y.searchRef) == null ? void 0 : $.current) !== "" && z.key === " " || (U2.includes(z.key) && U(z), z.key === " " && z.preventDefault());
                })
              }
            )
          }
        )
      }
    );
  }, "SelectItem")
), Wu = "SelectItemText", cN = /* @__PURE__ */ h.forwardRef(
  /* @__PURE__ */ Be(function(i, a) {
    const { __scopeSelect: r, className: c, style: f, ...d } = i, g = Si(Wu, r), p = Mc(Wu, r), y = _C(Wu, r), b = B2(Wu, r), [v, S] = h.useState(null), w = Fn(
      (U) => {
        var z;
        return (z = p.itemTextRefCallback) == null ? void 0 : z.call(p, U, y.value, y.disabled);
      }
    ), _ = el(
      a,
      S,
      y.onItemTextChange,
      w
    ), E = v == null ? void 0 : v.textContent, R = h.useMemo(
      () => /* @__PURE__ */ x.jsx("option", { value: y.value, disabled: y.disabled, children: E }, y.value),
      [y.disabled, y.value, E]
    ), { onNativeOptionAdd: T, onNativeOptionRemove: B } = b;
    return nt(() => (T(R), () => B(R)), [T, B, R]), /* @__PURE__ */ x.jsxs(x.Fragment, { children: [
      /* @__PURE__ */ x.jsx(Ll.span, { id: y.textId, ...d, ref: _ }),
      y.isSelected && g.valueNode && !g.valueNodeHasChildren && !sr(g.value) ? yn.createPortal(d.children, g.valueNode) : null
    ] });
  }, "SelectItemText")
), sN = "SelectItemIndicator", fN = /* @__PURE__ */ h.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ Be(function(i, a) {
    const { __scopeSelect: r, ...c } = i;
    return _C(sN, r).isSelected ? /* @__PURE__ */ x.jsx(Ll.span, { "aria-hidden": !0, ...c, ref: a }) : null;
  }, "SelectItemIndicator")
), dN = "SelectBubbleInput", gN = /* @__PURE__ */ h.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ Be(function({ __scopeSelect: i, ...a }, r) {
    const c = Si(dN, i), { value: f, onValueChange: d, required: g, disabled: p, name: y, autoComplete: b, form: v, userSelection: S } = c, { nativeOptions: w, nativeSelectKey: _ } = c, E = h.useRef(null), R = el(r, E), T = f ?? "", B = h.useRef(T), U = h.useRef(S), z = h.useRef(!1), M = Array.from(w).some(
      ($) => ($.props.value ?? "") === ""
    );
    return h.useEffect(() => {
      const $ = E.current;
      if (!$) return;
      const H = window.HTMLSelectElement.prototype, k = Object.getOwnPropertyDescriptor(
        H,
        "value"
      ).set, J = S !== null && S !== U.current;
      U.current = S;
      const Z = B.current !== T;
      B.current = T;
      const Q = J && Z;
      if (J && !Z && S.value !== T && !S.hasConsumerStoppedPropagation && k) {
        z.current = !0;
        try {
          k.call($, S.value), $.dispatchEvent(new Event("change", { bubbles: !0 }));
        } finally {
          z.current = !1, k.call($, T);
        }
        return;
      }
      const se = Q && !S.hasConsumerStoppedPropagation;
      if (Z && k) {
        const ge = new Event("change", { bubbles: se });
        k.call($, T), $.dispatchEvent(ge);
      }
    }, [T, S]), /* @__PURE__ */ x.jsxs(
      Ll.select,
      {
        "aria-hidden": !0,
        required: g,
        tabIndex: -1,
        name: y,
        autoComplete: b,
        disabled: p,
        form: v,
        onChange: ($) => {
          z.current || d($.target.value);
        },
        ...a,
        style: { ...N2, ...a.style },
        ref: R,
        defaultValue: T,
        children: [
          sr(f) && !M ? /* @__PURE__ */ x.jsx("option", { value: "" }) : null,
          Array.from(w)
        ]
      },
      _
    );
  }, "SelectBubbleInput")
);
function RC(n) {
  return typeof n == "function";
}
Be(RC, "isFunction");
function sr(n) {
  return n === "" || n === void 0;
}
Be(sr, "shouldShowPlaceholder");
function up(n) {
  const i = Fn(n), a = h.useRef(""), r = h.useRef(0), c = h.useCallback(
    (d) => {
      const g = a.current + d;
      i(g);
      function p(y) {
        a.current = y, window.clearTimeout(r.current), y !== "" && (r.current = window.setTimeout(() => p(""), 1e3));
      }
      Be(p, "updateSearch"), p(g);
    },
    [i]
  ), f = h.useCallback(() => {
    a.current = "", window.clearTimeout(r.current);
  }, []);
  return h.useEffect(() => () => window.clearTimeout(r.current), []), [a, c, f];
}
Be(up, "useTypeaheadSearch");
function cp(n, i, a) {
  const c = i.length > 1 && Array.from(i).every((y) => y === i[0]) ? i[0] : i, f = a ? n.indexOf(a) : -1;
  let d = TC(n, Math.max(f, 0));
  c.length === 1 && (d = d.filter((y) => y !== a));
  const p = d.find(
    (y) => y.textValue.toLowerCase().startsWith(c.toLowerCase())
  );
  return p !== a ? p : void 0;
}
Be(cp, "findNextItem");
function TC(n, i) {
  return n.map((a, r) => n[(i + r) % n.length]);
}
Be(TC, "wrapArray");
const sp = "__praxis_empty__";
function pN(n) {
  return null;
}
function Qd(n) {
  if (n === void 0) return;
  const i = Array.isArray(n) ? String(n[0] ?? "") : String(n);
  return i === "" ? sp : i;
}
function mN(n) {
  return n === sp ? "" : n;
}
function OC(n) {
  const i = [];
  return ec.Children.forEach(n, (a) => {
    if (ec.isValidElement(a)) {
      if (a.type === ec.Fragment) {
        const r = a.props;
        i.push(...OC(r.children));
        return;
      }
      if (a.type === "option" || a.type === pN) {
        const r = a.props, c = r.value !== void 0 ? String(r.value) : typeof r.children == "string" || typeof r.children == "number" ? String(r.children) : "";
        i.push({
          value: c,
          label: r.children ?? c,
          disabled: r.disabled
        });
      }
    }
  }), i;
}
function hn({ className: n = "", variant: i = "default", ...a }) {
  return /* @__PURE__ */ x.jsx("button", { className: `pg-button pg-button-${i} ${n}`.trim(), ...a });
}
function _t({ className: n = "", ...i }) {
  return /* @__PURE__ */ x.jsx("input", { className: `pg-input ${n}`.trim(), ...i });
}
function ki({
  className: n = "",
  value: i,
  defaultValue: a,
  onChange: r,
  onValueChange: c,
  disabled: f,
  required: d,
  name: g,
  id: p,
  placeholder: y,
  children: b,
  "aria-label": v,
  "aria-labelledby": S,
  "aria-describedby": w,
  "aria-invalid": _,
  title: E,
  tabIndex: R,
  autoFocus: T
}) {
  const B = OC(b), U = Qd(i), z = Qd(a);
  function M($) {
    const H = mN($);
    c == null || c(H), r && r({
      target: { value: H, name: g ?? "" },
      currentTarget: { value: H, name: g ?? "" }
    });
  }
  return /* @__PURE__ */ x.jsxs(
    I2,
    {
      value: U,
      defaultValue: z,
      onValueChange: M,
      disabled: f,
      required: d,
      name: g,
      children: [
        /* @__PURE__ */ x.jsxs(
          q2,
          {
            id: p,
            className: `pg-input pg-select ${n}`.trim(),
            "aria-label": v,
            "aria-labelledby": S,
            "aria-describedby": w,
            "aria-invalid": _,
            title: E,
            tabIndex: R,
            autoFocus: T,
            children: [
              /* @__PURE__ */ x.jsx(Y2, { placeholder: y }),
              /* @__PURE__ */ x.jsx(X2, { className: "pg-select-icon", children: /* @__PURE__ */ x.jsx(P_, { "aria-hidden": "true", size: 15 }) })
            ]
          }
        ),
        /* @__PURE__ */ x.jsx(k2, { children: /* @__PURE__ */ x.jsx(J2, { className: "pg-select-content", position: "popper", sideOffset: 4, children: /* @__PURE__ */ x.jsx(oN, { className: "pg-select-viewport", children: B.map(($, H) => {
          const G = Qd($.value) ?? sp;
          return /* @__PURE__ */ x.jsxs(
            uN,
            {
              value: G,
              disabled: $.disabled,
              className: "pg-select-item",
              children: [
                /* @__PURE__ */ x.jsx(fN, { className: "pg-select-indicator", children: /* @__PURE__ */ x.jsx(V_, { "aria-hidden": "true", size: 14 }) }),
                /* @__PURE__ */ x.jsx(cN, { children: $.label })
              ]
            },
            `${G}-${H}`
          );
        }) }) }) })
      ]
    }
  );
}
function vN({ className: n = "", ...i }) {
  return /* @__PURE__ */ x.jsx("textarea", { className: `pg-input pg-textarea ${n}`.trim(), ...i });
}
function Ze({ label: n, hint: i, children: a }) {
  return /* @__PURE__ */ x.jsxs("label", { className: "pg-field", children: [
    /* @__PURE__ */ x.jsx("span", { children: n }),
    a,
    i ? /* @__PURE__ */ x.jsx("small", { children: i }) : null
  ] });
}
function zc({ open: n, onOpenChange: i, children: a }) {
  return /* @__PURE__ */ x.jsx(SA, { open: n, onOpenChange: i, children: a });
}
function jc({ title: n, description: i, closeLabel: a, kind: r = "modal", children: c }) {
  return /* @__PURE__ */ x.jsxs(bA, { children: [
    /* @__PURE__ */ x.jsx(CA, { className: "pg-overlay" }),
    /* @__PURE__ */ x.jsxs(_A, { className: `pg-dialog pg-dialog-${r}`, children: [
      /* @__PURE__ */ x.jsxs("header", { children: [
        /* @__PURE__ */ x.jsxs("div", { children: [
          /* @__PURE__ */ x.jsx(OA, { children: n }),
          /* @__PURE__ */ x.jsx(AA, { children: i })
        ] }),
        /* @__PURE__ */ x.jsx(NA, { asChild: !0, children: /* @__PURE__ */ x.jsx(hn, { variant: "ghost", "aria-label": a, children: /* @__PURE__ */ x.jsx(q_, { size: 18, "aria-hidden": "true" }) }) })
      ] }),
      /* @__PURE__ */ x.jsx("div", { className: "pg-dialog-body", children: c })
    ] })
  ] });
}
function hN({ open: n, title: i, description: a, cancel: r, confirm: c, danger: f = !1, busy: d = !1, children: g, onOpenChange: p, onConfirm: y }) {
  return /* @__PURE__ */ x.jsx(PT, { open: n, onOpenChange: p, children: /* @__PURE__ */ x.jsxs(BT, { children: [
    /* @__PURE__ */ x.jsx(IT, { className: "pg-overlay" }),
    /* @__PURE__ */ x.jsxs(GT, { className: "pg-alert", children: [
      /* @__PURE__ */ x.jsx(FT, { children: i }),
      /* @__PURE__ */ x.jsx(YT, { children: a }),
      g,
      /* @__PURE__ */ x.jsxs("div", { className: "pg-dialog-actions", children: [
        /* @__PURE__ */ x.jsx(qT, { asChild: !0, children: /* @__PURE__ */ x.jsx(hn, { disabled: d, children: r }) }),
        /* @__PURE__ */ x.jsx(hn, { variant: f ? "danger" : "primary", disabled: d, onClick: y, children: c })
      ] })
    ] })
  ] }) });
}
function vi({ children: n }) {
  return /* @__PURE__ */ x.jsx("code", { className: "pg-code", children: n });
}
const yN = "praxis-llm-guard", SN = {
  reviews: "guard_security_finding.read",
  policies: "guard_policy_release.read",
  detectors: "guard_detector_release.read"
};
function xN(n) {
  if (!n || typeof n.locale != "string" || typeof n.hasCapability != "function" || typeof n.request != "function")
    throw new TypeError("Praxis Guard host contract is invalid");
}
const bN = {
  reviewsTitle: "Security reviews",
  reviewsDescription: "Resolve tenant-bound findings from minimized evidence. Original prompts and tool results are never shown.",
  policiesTitle: "Policy releases",
  policiesDescription: "Publish immutable risk dispositions and control progressive activation.",
  detectorsTitle: "Detector releases",
  detectorsDescription: "Inspect immutable detection rules, thresholds, and rollout state.",
  securityBoundary: "Tenant isolation and authorization are enforced again by Guard.",
  contentBoundary: "Original content, credentials, tokens, and identity facts stay outside the browser.",
  refresh: "Refresh",
  search: "Search current results",
  status: "Status",
  all: "All",
  pending: "Pending",
  reviewed: "Reviewed",
  active: "Active",
  inactive: "Inactive",
  riskLow: "Low",
  riskMedium: "Medium",
  riskHigh: "High",
  riskCritical: "Critical",
  sourceDesktop: "Desktop",
  sourceWeb: "Web",
  sourceMobile: "Mobile",
  sourceAgent: "Agent",
  sourceAutomation: "Automation",
  sourceIntegration: "Integration",
  sourceApi: "API",
  loading: "Loading authorized evidence…",
  noPermission: "You do not have permission to view this Guard work area.",
  loadFailed: "Guard evidence could not be loaded.",
  retry: "Retry",
  emptyReviews: "No findings match this status.",
  emptyPolicies: "No policy releases are available.",
  emptyDetectors: "No detector releases are available.",
  currentResult: "Current authorized result",
  findings: "findings",
  releases: "releases",
  risk: "Risk",
  verdict: "Verdict",
  source: "Source",
  reasonCodes: "Reason codes",
  policyRelease: "Policy release",
  detectorRelease: "Detector release",
  createdAt: "Created",
  reviewedAt: "Reviewed",
  reviewOutcome: "Outcome",
  reviewReason: "Reason",
  releaseId: "Release ID",
  policyId: "Policy ID",
  detectorId: "Detector ID",
  revision: "Revision",
  rollout: "Rollout",
  priority: "Priority",
  scope: "Scope",
  rules: "Rules",
  details: "Details",
  close: "Close",
  cancel: "Cancel",
  review: "Review finding",
  createPolicy: "Publish policy",
  createDetector: "Publish detector",
  activate: "Activate",
  deactivate: "Deactivate",
  reviewTitle: "Record a final review",
  reviewDescription: "This decision is re-authorized and final. Guard rebinds the immutable finding facts on the server.",
  approve: "Approve identical retry",
  reject: "Reject",
  falsePositive: "False positive",
  businessException: "Business exception",
  confirmedThreat: "Confirmed threat",
  insufficientContext: "Insufficient context",
  finalReviewHint: "Approval does not expose an admission token. The original client must retry the identical message facts.",
  confirmReview: "Record final review",
  policyDialogTitle: "Publish an immutable policy release",
  policyDialogDescription: "Create first, then activate with an explicit rollout percentage.",
  detectorDialogTitle: "Publish an immutable detector release",
  detectorDialogDescription: "Review every threshold, rule mode, and condition before publishing.",
  organizationId: "Organization ID (optional)",
  roleKey: "Role key (optional)",
  messageSource: "Message source (optional)",
  anySource: "Any source",
  lowDisposition: "Low risk",
  mediumDisposition: "Medium risk",
  highDisposition: "High risk",
  criticalDisposition: "Critical risk",
  allow: "Allow",
  block: "Block",
  requireApproval: "Require approval",
  sanitize: "Sanitize",
  quarantine: "Quarantine",
  publish: "Publish release",
  aggregation: "Risk aggregation",
  maximum: "Maximum",
  sum: "Sum",
  mediumThreshold: "Medium threshold",
  highThreshold: "High threshold",
  criticalThreshold: "Critical threshold",
  ruleId: "Rule ID",
  ruleName: "Rule name",
  category: "Category",
  mode: "Mode",
  enforce: "Enforce",
  shadow: "Shadow",
  disabled: "Disabled",
  riskScore: "Risk score",
  samplePercentage: "Sample %",
  condition: "Condition JSON",
  addRule: "Add rule",
  removeRule: "Remove rule",
  activateTitle: "Activate this release?",
  activateDescription: "The selected immutable revision will begin receiving the specified percentage of matching traffic.",
  deactivateTitle: "Deactivate this release?",
  deactivateDescription: "New matching traffic will fall back to other active releases or Guard defaults.",
  rolloutPercentage: "Rollout percentage",
  confirmActivate: "Activate release",
  confirmDeactivate: "Deactivate release",
  invalidInput: "Review the highlighted fields and submit again.",
  mutationFailed: "Guard rejected the command. Your input has been kept.",
  conflict: "The evidence or revision changed. Refresh before confirming again.",
  forbidden: "Your current role is not allowed to perform this action.",
  rateLimited: "Too many Guard commands. Wait before retrying.",
  responseInvalid: "Guard returned an invalid minimized response.",
  succeeded: "Guard command completed.",
  noOriginalContent: "Original content is intentionally unavailable.",
  tableActions: "Actions",
  none: "None"
}, CN = {
  reviewsTitle: "セキュリティレビュー",
  reviewsDescription: "最小化された証拠だけでテナント内の検出を処理します。元のプロンプトやツール結果は表示しません。",
  policiesTitle: "ポリシーリリース",
  policiesDescription: "不変のリスク処置を公開し、段階的な有効化を制御します。",
  detectorsTitle: "検出器リリース",
  detectorsDescription: "不変の検出ルール、しきい値、ロールアウト状態を確認します。",
  securityBoundary: "テナント分離と認可は Guard で再検証されます。",
  contentBoundary: "元の内容、資格情報、トークン、ID 情報はブラウザに渡りません。",
  refresh: "更新",
  search: "現在の結果を検索",
  status: "状態",
  all: "すべて",
  pending: "保留中",
  reviewed: "レビュー済み",
  active: "有効",
  inactive: "無効",
  riskLow: "低",
  riskMedium: "中",
  riskHigh: "高",
  riskCritical: "重大",
  sourceDesktop: "デスクトップ",
  sourceWeb: "ウェブ",
  sourceMobile: "モバイル",
  sourceAgent: "エージェント",
  sourceAutomation: "自動化",
  sourceIntegration: "連携",
  sourceApi: "API",
  loading: "認可済み証拠を読み込み中…",
  noPermission: "この Guard ワークエリアを表示する権限がありません。",
  loadFailed: "Guard の証拠を読み込めませんでした。",
  retry: "再試行",
  emptyReviews: "この状態に一致する検出はありません。",
  emptyPolicies: "ポリシーリリースはありません。",
  emptyDetectors: "検出器リリースはありません。",
  currentResult: "現在の認可済み結果",
  findings: "件",
  releases: "リリース",
  risk: "リスク",
  verdict: "判定",
  source: "ソース",
  reasonCodes: "理由コード",
  policyRelease: "ポリシーリリース",
  detectorRelease: "検出器リリース",
  createdAt: "作成日時",
  reviewedAt: "レビュー日時",
  reviewOutcome: "結果",
  reviewReason: "理由",
  releaseId: "リリース ID",
  policyId: "ポリシー ID",
  detectorId: "検出器 ID",
  revision: "リビジョン",
  rollout: "ロールアウト",
  priority: "優先度",
  scope: "スコープ",
  rules: "ルール",
  details: "詳細",
  close: "閉じる",
  cancel: "キャンセル",
  review: "検出をレビュー",
  createPolicy: "ポリシーを公開",
  createDetector: "検出器を公開",
  activate: "有効化",
  deactivate: "無効化",
  reviewTitle: "最終レビューを記録",
  reviewDescription: "この判断は再認可され、最終です。Guard は不変の検出事実をサーバー側で再結合します。",
  approve: "同一内容の再試行を承認",
  reject: "拒否",
  falsePositive: "誤検知",
  businessException: "業務例外",
  confirmedThreat: "脅威を確認",
  insufficientContext: "コンテキスト不足",
  finalReviewHint: "承認しても Admission Token は表示されません。元のクライアントが同一のメッセージ事実で再試行する必要があります。",
  confirmReview: "最終レビューを記録",
  policyDialogTitle: "不変のポリシーリリースを公開",
  policyDialogDescription: "作成後、明示的な割合で有効化します。",
  detectorDialogTitle: "不変の検出器リリースを公開",
  detectorDialogDescription: "公開前にしきい値、ルールモード、条件を確認します。",
  organizationId: "組織 ID（任意）",
  roleKey: "ロールキー（任意）",
  messageSource: "メッセージソース（任意）",
  anySource: "すべてのソース",
  lowDisposition: "低リスク",
  mediumDisposition: "中リスク",
  highDisposition: "高リスク",
  criticalDisposition: "重大リスク",
  allow: "許可",
  block: "ブロック",
  requireApproval: "承認必須",
  sanitize: "サニタイズ",
  quarantine: "隔離",
  publish: "リリースを公開",
  aggregation: "リスク集約",
  maximum: "最大値",
  sum: "合計",
  mediumThreshold: "中しきい値",
  highThreshold: "高しきい値",
  criticalThreshold: "重大しきい値",
  ruleId: "ルール ID",
  ruleName: "ルール名",
  category: "カテゴリ",
  mode: "モード",
  enforce: "強制",
  shadow: "シャドー",
  disabled: "無効",
  riskScore: "リスクスコア",
  samplePercentage: "サンプル %",
  condition: "条件 JSON",
  addRule: "ルールを追加",
  removeRule: "ルールを削除",
  activateTitle: "このリリースを有効化しますか？",
  activateDescription: "選択した不変リビジョンが、指定割合の一致トラフィックを処理します。",
  deactivateTitle: "このリリースを無効化しますか？",
  deactivateDescription: "新しい一致トラフィックは他の有効リリースまたは Guard の既定値へフォールバックします。",
  rolloutPercentage: "ロールアウト割合",
  confirmActivate: "リリースを有効化",
  confirmDeactivate: "リリースを無効化",
  invalidInput: "強調表示された項目を確認してください。",
  mutationFailed: "Guard がコマンドを拒否しました。入力は保持されています。",
  conflict: "証拠またはリビジョンが変わりました。更新して再確認してください。",
  forbidden: "現在のロールではこの操作を実行できません。",
  rateLimited: "Guard コマンドが多すぎます。しばらく待ってください。",
  responseInvalid: "Guard から無効な最小化レスポンスが返されました。",
  succeeded: "Guard コマンドが完了しました。",
  noOriginalContent: "元の内容は設計上表示できません。",
  tableActions: "操作",
  none: "なし"
}, wN = {
  reviewsTitle: "安全复核",
  reviewsDescription: "仅依据最小化证据处理租户内发现；原始提示词和工具结果不会展示。",
  policiesTitle: "策略版本",
  policiesDescription: "发布不可变风险处置策略，并控制渐进式激活。",
  detectorsTitle: "检测器版本",
  detectorsDescription: "检查不可变检测规则、阈值和灰度状态。",
  securityBoundary: "Guard 会再次执行租户隔离和权限校验。",
  contentBoundary: "原始内容、凭据、Token 和身份事实不会进入浏览器。",
  refresh: "刷新",
  search: "搜索当前结果",
  status: "状态",
  all: "全部",
  pending: "待复核",
  reviewed: "已复核",
  active: "已激活",
  inactive: "未激活",
  riskLow: "低",
  riskMedium: "中",
  riskHigh: "高",
  riskCritical: "严重",
  sourceDesktop: "桌面端",
  sourceWeb: "网页端",
  sourceMobile: "移动端",
  sourceAgent: "智能体",
  sourceAutomation: "自动化",
  sourceIntegration: "集成",
  sourceApi: "API",
  loading: "正在加载授权证据…",
  noPermission: "你没有权限查看此 Guard 工作区。",
  loadFailed: "无法加载 Guard 证据。",
  retry: "重试",
  emptyReviews: "当前状态没有匹配的发现。",
  emptyPolicies: "暂无策略版本。",
  emptyDetectors: "暂无检测器版本。",
  currentResult: "当前授权结果",
  findings: "项发现",
  releases: "个版本",
  risk: "风险",
  verdict: "判定",
  source: "来源",
  reasonCodes: "原因码",
  policyRelease: "策略版本",
  detectorRelease: "检测器版本",
  createdAt: "创建时间",
  reviewedAt: "复核时间",
  reviewOutcome: "结论",
  reviewReason: "理由",
  releaseId: "版本 ID",
  policyId: "策略 ID",
  detectorId: "检测器 ID",
  revision: "修订号",
  rollout: "灰度比例",
  priority: "优先级",
  scope: "作用范围",
  rules: "规则",
  details: "详情",
  close: "关闭",
  cancel: "取消",
  review: "复核发现",
  createPolicy: "发布策略",
  createDetector: "发布检测器",
  activate: "激活",
  deactivate: "停用",
  reviewTitle: "记录最终复核",
  reviewDescription: "该决定需要重新授权且不可更改；Guard 会在服务端重新绑定不可变发现事实。",
  approve: "批准相同事实重试",
  reject: "拒绝",
  falsePositive: "误报",
  businessException: "业务例外",
  confirmedThreat: "确认威胁",
  insufficientContext: "上下文不足",
  finalReviewHint: "批准不会向管理端暴露 Admission Token；原客户端必须使用完全相同的消息事实重试。",
  confirmReview: "记录最终复核",
  policyDialogTitle: "发布不可变策略版本",
  policyDialogDescription: "先创建，再用明确的灰度比例激活。",
  detectorDialogTitle: "发布不可变检测器版本",
  detectorDialogDescription: "发布前逐项检查阈值、规则模式和条件。",
  organizationId: "组织 ID（可选）",
  roleKey: "角色 Key（可选）",
  messageSource: "消息来源（可选）",
  anySource: "任意来源",
  lowDisposition: "低风险",
  mediumDisposition: "中风险",
  highDisposition: "高风险",
  criticalDisposition: "严重风险",
  allow: "允许",
  block: "阻断",
  requireApproval: "需要审批",
  sanitize: "净化",
  quarantine: "隔离",
  publish: "发布版本",
  aggregation: "风险聚合",
  maximum: "取最大值",
  sum: "求和",
  mediumThreshold: "中风险阈值",
  highThreshold: "高风险阈值",
  criticalThreshold: "严重风险阈值",
  ruleId: "规则 ID",
  ruleName: "规则名称",
  category: "分类",
  mode: "模式",
  enforce: "强制",
  shadow: "影子",
  disabled: "禁用",
  riskScore: "风险分",
  samplePercentage: "采样比例 %",
  condition: "条件 JSON",
  addRule: "添加规则",
  removeRule: "移除规则",
  activateTitle: "激活此版本？",
  activateDescription: "所选不可变修订将开始处理指定比例的匹配流量。",
  deactivateTitle: "停用此版本？",
  deactivateDescription: "新的匹配流量将回退到其他激活版本或 Guard 默认值。",
  rolloutPercentage: "灰度比例",
  confirmActivate: "激活版本",
  confirmDeactivate: "停用版本",
  invalidInput: "请检查标记字段后重新提交。",
  mutationFailed: "Guard 拒绝了命令，输入已保留。",
  conflict: "证据或修订已变化，请刷新后重新确认。",
  forbidden: "当前角色不能执行此操作。",
  rateLimited: "Guard 命令过于频繁，请稍后重试。",
  responseInvalid: "Guard 返回了无效的最小化响应。",
  succeeded: "Guard 命令已完成。",
  noOriginalContent: "原始内容按设计不可查看。",
  tableActions: "操作",
  none: "无"
};
function EN(n) {
  const i = n === "zh-CN" || n === "ja-JP" ? n : "en-US", a = i === "zh-CN" ? wN : i === "ja-JP" ? CN : bN;
  return {
    locale: i,
    text: (r) => a[r],
    number: (r) => new Intl.NumberFormat(i).format(r),
    date: (r) => new Intl.DateTimeFormat(i, { dateStyle: "medium", timeStyle: "short" }).format(new Date(r))
  };
}
class Ji extends Error {
  constructor(i, a) {
    super(a), this.status = i, this.code = a, this.name = "ApiFailure";
  }
}
const eo = "/api/guard-management/v1", _N = /^[A-Za-z0-9][A-Za-z0-9_.:-]{0,199}$/, fp = /* @__PURE__ */ new Set(["desktop", "web", "mobile", "agent", "automation", "integration", "api"]), RN = /* @__PURE__ */ new Set(["allow", "block", "require_approval", "sanitize", "quarantine"]), TN = /* @__PURE__ */ new Set(["low", "medium", "high", "critical"]), ON = /* @__PURE__ */ new Set(["admit", "admit_sanitized", "reject", "request_approval", "quarantine"]), AC = /* @__PURE__ */ new Set(["approve", "reject"]), DC = /* @__PURE__ */ new Set(["false_positive", "business_exception", "confirmed_threat", "insufficient_context"]);
async function AN(n, i, a) {
  const r = new URLSearchParams({ status: i, limit: "100" });
  return $N(await fr(await to(n, `${eo}/security-findings?${r}`, { method: "GET", signal: a }), 1024 * 1024));
}
async function DN(n, i, a, r, c) {
  (!Ue(i.findingId) || !AC.has(a) || !DC.has(r)) && Lc();
  const f = crypto.randomUUID();
  await fr(await to(n, `${eo}/security-findings/${encodeURIComponent(i.findingId)}/review`, {
    method: "POST",
    headers: { "Content-Type": "application/json", "Idempotency-Key": f },
    body: JSON.stringify({
      contract_version: "conversation-message-security-review-v1",
      idempotency_key: f,
      finding_id: i.findingId,
      outcome: a,
      reason: r
    }),
    signal: c
  }), 64 * 1024);
}
async function NN(n, i) {
  const a = await fr(await to(n, `${eo}/policy-releases`, { method: "GET", signal: i }), 2097152);
  return (!Vt(a) || !Tn(a, ["items"]) || !Array.isArray(a.items) || a.items.length > 200) && ut(), a.items.map(pp);
}
async function MN(n, i, a) {
  BN(i);
  const r = await to(n, `${eo}/policy-releases`, {
    method: "POST",
    headers: gp(),
    body: JSON.stringify({
      policy_id: i.policyId,
      ...i.organizationId ? { organization_id: i.organizationId } : {},
      ...i.roleKey ? { role_key: i.roleKey } : {},
      ...i.source ? { source: i.source } : {},
      priority: i.priority,
      dispositions: i.dispositions
    }),
    signal: a
  });
  return dp(r, pp);
}
async function zN(n, i, a, r, c) {
  return NC(n, "policy-releases", i.definition.releaseId, i.revision, a, r, pp, c);
}
async function jN(n, i) {
  const a = await fr(await to(n, `${eo}/detector-releases`, { method: "GET", signal: i }), 4194304);
  return (!Vt(a) || !Tn(a, ["items"]) || !Array.isArray(a.items) || a.items.length > 200) && ut(), a.items.map(mp);
}
async function LN(n, i, a) {
  IN(i);
  const r = await to(n, `${eo}/detector-releases`, {
    method: "POST",
    headers: gp(),
    body: JSON.stringify({
      detector_id: i.detectorId,
      ...i.organizationId ? { organization_id: i.organizationId } : {},
      ...i.roleKey ? { role_key: i.roleKey } : {},
      ...i.source ? { source: i.source } : {},
      priority: i.priority,
      aggregation: i.aggregation,
      thresholds: i.thresholds,
      rules: i.rules.map(GN)
    }),
    signal: a
  });
  return dp(r, mp);
}
async function HN(n, i, a, r, c) {
  return NC(n, "detector-releases", i.definition.releaseId, i.revision, a, r, mp, c);
}
async function NC(n, i, a, r, c, f, d, g) {
  (!Ue(a) || !vn(r) || c && !qn(f, 1, 100)) && Lc();
  const p = await to(n, `${eo}/${i}/${encodeURIComponent(a)}/${c ? "activate" : "deactivate"}`, {
    method: "POST",
    headers: { ...gp(), "If-Match": `"${r}"` },
    body: JSON.stringify(c ? { rollout_percentage: f } : {}),
    signal: g
  });
  return dp(p, d);
}
async function dp(n, i) {
  const a = qN(n), r = i(await fr(n, 4 * 1024 * 1024));
  return (!Vt(r) || r.revision !== a) && ut(), r;
}
function to(n, i, a) {
  return n.request({
    audience: yN,
    path: i,
    init: { ...a, credentials: "omit", headers: { Accept: "application/json", ...a.headers ?? {} } }
  });
}
function gp() {
  return { "Content-Type": "application/json", "Idempotency-Key": crypto.randomUUID() };
}
async function fr(n, i) {
  var c, f;
  if (!n.ok) throw await UN(n);
  ((f = (c = n.headers.get("Content-Type")) == null ? void 0 : c.split(";", 1)[0]) == null ? void 0 : f.trim().toLowerCase()) !== "application/json" && ut();
  const r = await MC(n, i);
  try {
    return JSON.parse(r);
  } catch {
    ut();
  }
}
async function UN(n) {
  let i = "request_failed";
  try {
    const a = JSON.parse(await MC(n, 8192));
    Vt(a) && El(a.code, 128) && (i = a.code);
  } catch {
  }
  return new Ji(n.status, i);
}
async function MC(n, i) {
  const a = Number(n.headers.get("Content-Length"));
  if (Number.isFinite(a) && a > i) throw new Ji(502, "response_too_large");
  if (!n.body) return "";
  const r = n.body.getReader(), c = new TextDecoder();
  let f = 0, d = "";
  for (; ; ) {
    const { done: g, value: p } = await r.read();
    if (g) break;
    if (f += p.byteLength, f > i)
      throw await r.cancel(), new Ji(502, "response_too_large");
    d += c.decode(p, { stream: !0 });
  }
  return d + c.decode();
}
function $N(n) {
  return (!Vt(n) || !Tn(n, ["total", "items"]) || !JN(n.total) || !Array.isArray(n.items) || n.items.length > 100 || n.total < n.items.length) && ut(), { total: n.total, items: n.items.map(VN) };
}
function VN(n) {
  Vt(n) || ut();
  const i = ["review_id", "review_outcome", "review_reason", "reviewed_at"].filter((c) => c in n);
  (!Tn(n, [...["finding_id", "decision_id", "source", "message_use", "verdict", "risk_level", "reason_codes", "allowed_actions", "policy_revision", "detector_release", "created_at", "review_status"], ...i]) || !Ue(n.finding_id) || !Ue(n.decision_id) || !ur(n.source) || n.message_use !== "prompt" && n.message_use !== "steer" || !zC(n.verdict) || !FN(n.risk_level) || !ZN(n.reason_codes, 64, 128) || !kN(n.allowed_actions, ON, 8) || !Ue(n.policy_revision) || !Ue(n.detector_release) || !vn(n.created_at) || n.review_status !== "pending" && n.review_status !== "reviewed") && ut();
  const r = n.review_status === "reviewed";
  return (r ? i.length !== 4 : i.length !== 0) && ut(), r && (!Ue(n.review_id) || !YN(n.review_outcome) || !XN(n.review_reason) || !vn(n.reviewed_at)) && ut(), {
    findingId: n.finding_id,
    decisionId: n.decision_id,
    source: n.source,
    messageUse: n.message_use,
    verdict: n.verdict,
    riskLevel: n.risk_level,
    reasonCodes: n.reason_codes,
    allowedActions: n.allowed_actions,
    policyRevision: n.policy_revision,
    detectorRelease: n.detector_release,
    createdAt: n.created_at,
    reviewStatus: n.review_status,
    ...r ? { reviewId: n.review_id, reviewOutcome: n.review_outcome, reviewReason: n.review_reason, reviewedAt: n.reviewed_at } : {}
  };
}
function pp(n) {
  (!Vt(n) || !Tn(n, ["definition", "revision", "active", "rollout_percentage", ...n.activated_at === void 0 ? [] : ["activated_at"]]) || !Vt(n.definition)) && ut();
  const i = n.definition, a = ["organization_id", "role_key", "source"].filter((r) => r in i);
  return (!Tn(i, ["contract_version", "release_id", "policy_id", "priority", "dispositions", "created_at", ...a]) || !Ue(i.contract_version) || !Ue(i.release_id) || !Ue(i.policy_id) || "organization_id" in i && !Ue(i.organization_id) || "role_key" in i && !Ue(i.role_key) || "source" in i && !ur(i.source) || !Tl(i.priority) || !hp(i.dispositions) || !vn(i.created_at) || !vn(n.revision) || typeof n.active != "boolean" || !qn(n.rollout_percentage, 0, 100) || "activated_at" in n && !vn(n.activated_at) || n.active !== n.rollout_percentage > 0 || n.active !== "activated_at" in n) && ut(), {
    definition: { contractVersion: i.contract_version, releaseId: i.release_id, policyId: i.policy_id, ...typeof i.organization_id == "string" ? { organizationId: i.organization_id } : {}, ...typeof i.role_key == "string" ? { roleKey: i.role_key } : {}, ...ur(i.source) ? { source: i.source } : {}, priority: i.priority, dispositions: KN(i.dispositions), createdAt: i.created_at },
    revision: n.revision,
    active: n.active,
    rolloutPercentage: n.rollout_percentage,
    ...typeof n.activated_at == "number" ? { activatedAt: n.activated_at } : {}
  };
}
function mp(n) {
  (!Vt(n) || !Tn(n, ["definition", "revision", "active", "rollout_percentage", ...n.activated_at === void 0 ? [] : ["activated_at"]]) || !Vt(n.definition)) && ut();
  const i = n.definition, a = ["organization_id", "role_key", "source"].filter((r) => r in i);
  return (!Tn(i, ["contract_version", "release_id", "detector_id", "priority", "aggregation", "thresholds", "rules", "created_at", ...a]) || !Ue(i.contract_version) || !Ue(i.release_id) || !Ue(i.detector_id) || "organization_id" in i && !Ue(i.organization_id) || "role_key" in i && !Ue(i.role_key) || "source" in i && !ur(i.source) || !Tl(i.priority) || i.aggregation !== "max" && i.aggregation !== "sum" || !yp(i.thresholds) || !Array.isArray(i.rules) || i.rules.length < 1 || i.rules.length > 128 || !vn(i.created_at) || !vn(n.revision) || typeof n.active != "boolean" || !qn(n.rollout_percentage, 0, 100) || "activated_at" in n && !vn(n.activated_at) || n.active !== n.rollout_percentage > 0 || n.active !== "activated_at" in n) && ut(), {
    definition: { contractVersion: i.contract_version, releaseId: i.release_id, detectorId: i.detector_id, ...typeof i.organization_id == "string" ? { organizationId: i.organization_id } : {}, ...typeof i.role_key == "string" ? { roleKey: i.role_key } : {}, ...ur(i.source) ? { source: i.source } : {}, priority: i.priority, aggregation: i.aggregation, thresholds: QN(i.thresholds), rules: i.rules.map(PN), createdAt: i.created_at },
    revision: n.revision,
    active: n.active,
    rolloutPercentage: n.rollout_percentage,
    ...typeof n.activated_at == "number" ? { activatedAt: n.activated_at } : {}
  };
}
function PN(n) {
  Vt(n) || ut();
  const i = ["starts_at", "ends_at"].filter((a) => a in n);
  return (!Tn(n, ["rule_id", "name", "category", "mode", "priority", "risk_score", "sample_percentage", "condition", ...i]) || !Ue(n.rule_id) || !El(n.name, 512) || !El(n.category, 200) || n.mode !== "enforce" && n.mode !== "shadow" && n.mode !== "disabled" || !Tl(n.priority) || !qn(n.risk_score, 0, 100) || !qn(n.sample_percentage, 0, 100) || "starts_at" in n && !vn(n.starts_at) || "ends_at" in n && !vn(n.ends_at) || !vp(n.condition, 0)) && ut(), { ruleId: n.rule_id, name: n.name, category: n.category, mode: n.mode, priority: n.priority, riskScore: n.risk_score, samplePercentage: n.sample_percentage, ...typeof n.starts_at == "number" ? { startsAt: n.starts_at } : {}, ...typeof n.ends_at == "number" ? { endsAt: n.ends_at } : {}, condition: n.condition };
}
function BN(n) {
  (!Ue(n.policyId) || n.organizationId !== void 0 && !Ue(n.organizationId) || n.roleKey !== void 0 && !Ue(n.roleKey) || n.source !== void 0 && !fp.has(n.source) || !Tl(n.priority) || !hp(n.dispositions)) && Lc();
}
function IN(n) {
  (!Ue(n.detectorId) || n.organizationId !== void 0 && !Ue(n.organizationId) || n.roleKey !== void 0 && !Ue(n.roleKey) || n.source !== void 0 && !fp.has(n.source) || !Tl(n.priority) || n.aggregation !== "max" && n.aggregation !== "sum" || !yp(n.thresholds) || n.rules.length < 1 || n.rules.length > 128 || n.rules.some((i) => !Ue(i.ruleId) || !El(i.name, 512) || !El(i.category, 200) || !["enforce", "shadow", "disabled"].includes(i.mode) || !Tl(i.priority) || !qn(i.riskScore, 0, 100) || !qn(i.samplePercentage, 0, 100) || !vp(i.condition, 0))) && Lc();
}
function GN(n) {
  return { rule_id: n.ruleId, name: n.name, category: n.category, mode: n.mode, priority: n.priority, risk_score: n.riskScore, sample_percentage: n.samplePercentage, ...n.startsAt ? { starts_at: n.startsAt } : {}, ...n.endsAt ? { ends_at: n.endsAt } : {}, condition: n.condition };
}
function vp(n, i) {
  if (!Vt(n) || i > 8) return !1;
  const a = ["field", "operator", "value", "logic", "conditions"];
  if (Object.keys(n).some((r) => !a.includes(r)) || Object.keys(n).length === 0 || "field" in n && !El(n.field, 256) || "operator" in n && !El(n.operator, 64) || "logic" in n && !El(n.logic, 64) || "conditions" in n && (!Array.isArray(n.conditions) || n.conditions.length > 32 || !n.conditions.every((r) => vp(r, i + 1)))) return !1;
  try {
    return JSON.stringify(n).length <= 64 * 1024;
  } catch {
    return !1;
  }
}
function qN(n) {
  const i = n.headers.get("ETag");
  (!i || !/^"[1-9][0-9]{0,18}"$/.test(i)) && ut();
  const a = Number(i.slice(1, -1));
  return (!vn(a) || String(a) !== i.slice(1, -1)) && ut(), a;
}
function Ue(n) {
  return typeof n == "string" && _N.test(n);
}
function ur(n) {
  return typeof n == "string" && fp.has(n);
}
function zC(n) {
  return typeof n == "string" && RN.has(n);
}
function FN(n) {
  return typeof n == "string" && TN.has(n);
}
function YN(n) {
  return typeof n == "string" && AC.has(n);
}
function XN(n) {
  return typeof n == "string" && DC.has(n);
}
function hp(n) {
  return Vt(n) && Tn(n, ["low", "medium", "high", "critical"]) && [n.low, n.medium, n.high, n.critical].every(zC);
}
function KN(n) {
  return hp(n) || ut(), { low: n.low, medium: n.medium, high: n.high, critical: n.critical };
}
function yp(n) {
  return Vt(n) && Tn(n, ["medium", "high", "critical"]) && qn(n.medium, 0, 100) && qn(n.high, 0, 100) && qn(n.critical, 0, 100) && n.medium <= n.high && n.high <= n.critical;
}
function QN(n) {
  return yp(n) || ut(), n;
}
function ZN(n, i, a) {
  return Array.isArray(n) && n.length <= i && n.every((r) => El(r, a));
}
function kN(n, i, a) {
  return Array.isArray(n) && n.length <= a && n.every((r) => typeof r == "string" && i.has(r));
}
function El(n, i) {
  return typeof n == "string" && n.length > 0 && n.length <= i && !/[\u0000\r\n<>]/.test(n);
}
function Tl(n) {
  return typeof n == "number" && Number.isSafeInteger(n);
}
function vn(n) {
  return Tl(n) && n > 0;
}
function JN(n) {
  return Tl(n) && n >= 0;
}
function qn(n, i, a) {
  return Tl(n) && n >= i && n <= a;
}
function Vt(n) {
  return typeof n == "object" && n !== null && !Array.isArray(n);
}
function Tn(n, i) {
  const a = Object.keys(n).sort(), r = [...i].sort();
  return a.length === r.length && a.every((c, f) => c === r[f]);
}
function Lc() {
  throw new Ji(400, "invalid_request");
}
function ut() {
  throw new Ji(502, "invalid_response");
}
function WN({ area: n, host: i }) {
  const a = h.useMemo(() => EN(i.locale), [i.locale]), r = i.hasCapability(SN[n]), [c, f] = h.useState("pending"), [d, g] = h.useState(""), [p, y] = h.useState({ loading: r, items: [], total: 0 }), [b, v] = h.useState(), [S, w] = h.useState(!1), [_, E] = h.useState(), [R, T] = h.useState(), [B, U] = h.useState(""), z = h.useCallback(async (Z) => {
    if (r) {
      y((Q) => ({ ...Q, loading: !0, error: void 0 }));
      try {
        if (n === "reviews") {
          const Q = await AN(i, c, Z);
          y({ loading: !1, items: Q.items.map((se) => ({ kind: "reviews", value: se })), total: Q.total });
        } else if (n === "policies") {
          const Q = await NN(i, Z);
          y({ loading: !1, items: Q.map((se) => ({ kind: "policies", value: se })), total: Q.length });
        } else {
          const Q = await jN(i, Z);
          y({ loading: !1, items: Q.map((se) => ({ kind: "detectors", value: se })), total: Q.length });
        }
      } catch (Q) {
        Q instanceof DOMException && Q.name === "AbortError" || y((se) => ({ ...se, loading: !1, error: UC(Q) }));
      }
    }
  }, [r, n, i, c]);
  h.useEffect(() => {
    const Z = new AbortController();
    return z(Z.signal), () => Z.abort();
  }, [z]), h.useEffect(() => {
    g(""), v(void 0), w(!1);
  }, [n]);
  const M = h.useMemo(() => {
    const Z = d.trim().toLowerCase();
    return Z ? p.items.filter((Q) => dM(Q).includes(Z)) : p.items;
  }, [d, p.items]), $ = L_({ data: M, columns: eM(n, a), getCoreRowModel: N_() }), H = n === "reviews" ? a.text("reviewsTitle") : n === "policies" ? a.text("policiesTitle") : a.text("detectorsTitle"), G = n === "reviews" ? a.text("reviewsDescription") : n === "policies" ? a.text("policiesDescription") : a.text("detectorsDescription"), k = n === "policies" ? i.hasCapability("guard_policy_release.create") : n === "detectors" && i.hasCapability("guard_detector_release.create");
  function J() {
    U(a.text("succeeded")), w(!1), E(void 0), T(void 0), z();
  }
  return r ? /* @__PURE__ */ x.jsxs("section", { className: "pg-root", children: [
    /* @__PURE__ */ x.jsxs("header", { className: "pg-page-header", children: [
      /* @__PURE__ */ x.jsxs("div", { children: [
        /* @__PURE__ */ x.jsxs("p", { className: "pg-eyebrow", children: [
          "Guard / ",
          H
        ] }),
        /* @__PURE__ */ x.jsx("h1", { children: H }),
        /* @__PURE__ */ x.jsx("p", { children: G })
      ] }),
      /* @__PURE__ */ x.jsxs(hn, { onClick: () => void z(), disabled: p.loading, children: [
        /* @__PURE__ */ x.jsx(I_, { size: 16, "aria-hidden": "true" }),
        a.text("refresh")
      ] })
    ] }),
    /* @__PURE__ */ x.jsxs("div", { className: "pg-boundary", children: [
      /* @__PURE__ */ x.jsx(c0, { size: 18, "aria-hidden": "true" }),
      /* @__PURE__ */ x.jsxs("div", { children: [
        /* @__PURE__ */ x.jsx("strong", { children: a.text("securityBoundary") }),
        /* @__PURE__ */ x.jsx("span", { children: a.text("contentBoundary") })
      ] })
    ] }),
    B ? /* @__PURE__ */ x.jsxs("div", { className: "pg-notice", role: "status", children: [
      /* @__PURE__ */ x.jsx(B_, { size: 16, "aria-hidden": "true" }),
      B
    ] }) : null,
    /* @__PURE__ */ x.jsxs("div", { className: "pg-workspace", children: [
      /* @__PURE__ */ x.jsxs("div", { className: "pg-toolbar", children: [
        /* @__PURE__ */ x.jsxs("label", { className: "pg-search", children: [
          /* @__PURE__ */ x.jsx(G_, { size: 16, "aria-hidden": "true" }),
          /* @__PURE__ */ x.jsx(_t, { "aria-label": a.text("search"), value: d, onChange: (Z) => g(Z.target.value), placeholder: a.text("search") })
        ] }),
        n === "reviews" ? /* @__PURE__ */ x.jsxs(ki, { "aria-label": a.text("status"), value: c, onChange: (Z) => f(Z.target.value), children: [
          /* @__PURE__ */ x.jsx("option", { value: "pending", children: a.text("pending") }),
          /* @__PURE__ */ x.jsx("option", { value: "reviewed", children: a.text("reviewed") }),
          /* @__PURE__ */ x.jsx("option", { value: "all", children: a.text("all") })
        ] }) : null,
        /* @__PURE__ */ x.jsxs("span", { className: "pg-result-count", children: [
          a.text("currentResult"),
          ": ",
          a.number(p.total),
          " ",
          n === "reviews" ? a.text("findings") : a.text("releases")
        ] }),
        k ? /* @__PURE__ */ x.jsxs(hn, { variant: "primary", onClick: () => w(!0), children: [
          /* @__PURE__ */ x.jsx(hS, { size: 16, "aria-hidden": "true" }),
          n === "policies" ? a.text("createPolicy") : a.text("createDetector")
        ] }) : null
      ] }),
      p.loading ? /* @__PURE__ */ x.jsx("div", { className: "pg-state", children: a.text("loading") }) : p.error ? /* @__PURE__ */ x.jsx(cM, { error: p.error, t: a, retry: () => void z() }) : M.length === 0 ? /* @__PURE__ */ x.jsx("div", { className: "pg-state", children: n === "reviews" ? a.text("emptyReviews") : n === "policies" ? a.text("emptyPolicies") : a.text("emptyDetectors") }) : /* @__PURE__ */ x.jsx("div", { className: "pg-table-wrap", children: /* @__PURE__ */ x.jsxs("table", { className: "pg-table", children: [
        /* @__PURE__ */ x.jsx("thead", { children: $.getHeaderGroups().map((Z) => /* @__PURE__ */ x.jsx("tr", { children: Z.headers.map((Q) => /* @__PURE__ */ x.jsx("th", { children: u0(Q.column.columnDef.header, Q.getContext()) }, Q.id)) }, Z.id)) }),
        /* @__PURE__ */ x.jsx("tbody", { children: $.getRowModel().rows.map((Z) => /* @__PURE__ */ x.jsx("tr", { tabIndex: 0, onClick: () => v(Z.original), onKeyDown: (Q) => {
          (Q.key === "Enter" || Q.key === " ") && (Q.preventDefault(), v(Z.original));
        }, children: Z.getVisibleCells().map((Q) => /* @__PURE__ */ x.jsx("td", { children: u0(Q.column.columnDef.cell, Q.getContext()) }, Q.id)) }, Z.id)) })
      ] }) })
    ] }),
    b ? /* @__PURE__ */ x.jsx(tM, { item: b, host: i, t: a, onOpenChange: (Z) => {
      Z || v(void 0);
    }, onReview: (Z) => {
      v(void 0), E(Z);
    }, onRelease: (Z) => {
      v(void 0), T(Z);
    } }) : null,
    n === "policies" ? /* @__PURE__ */ x.jsx(lM, { open: S, host: i, t: a, onOpenChange: w, onComplete: J }) : null,
    n === "detectors" ? /* @__PURE__ */ x.jsx(iM, { open: S, host: i, t: a, onOpenChange: w, onComplete: J }) : null,
    _ ? /* @__PURE__ */ x.jsx(nM, { finding: _, host: i, t: a, onOpenChange: (Z) => {
      Z || E(void 0);
    }, onComplete: J }) : null,
    R ? /* @__PURE__ */ x.jsx(aM, { item: R, host: i, t: a, onOpenChange: (Z) => {
      Z || T(void 0);
    }, onComplete: J }) : null
  ] }) : /* @__PURE__ */ x.jsx("section", { className: "pg-root", children: /* @__PURE__ */ x.jsx(uM, { icon: /* @__PURE__ */ x.jsx(c0, {}), title: H, message: a.text("noPermission") }) });
}
function eM(n, i) {
  return n === "reviews" ? [
    { header: i.text("risk"), cell: ({ row: a }) => /* @__PURE__ */ x.jsx(xp, { value: a.original.value.riskLevel, t: i }) },
    { header: i.text("verdict"), cell: ({ row: a }) => Fi(a.original.value.verdict, i) },
    { header: i.text("source"), cell: ({ row: a }) => $c(a.original.value.source, i) },
    { header: i.text("reasonCodes"), cell: ({ row: a }) => /* @__PURE__ */ x.jsx(bp, { values: a.original.value.reasonCodes, t: i }) },
    { header: i.text("status"), cell: ({ row: a }) => /* @__PURE__ */ x.jsx(ac, { active: a.original.value.reviewStatus === "reviewed", activeLabel: i.text("reviewed"), inactiveLabel: i.text("pending") }) },
    { header: i.text("createdAt"), cell: ({ row: a }) => i.date(a.original.value.createdAt) }
  ] : n === "policies" ? [
    { header: i.text("policyId"), cell: ({ row: a }) => /* @__PURE__ */ x.jsx(vi, { children: a.original.value.definition.policyId }) },
    { header: i.text("scope"), cell: ({ row: a }) => LC(a.original.value.definition, i) },
    { header: i.text("status"), cell: ({ row: a }) => /* @__PURE__ */ x.jsx(ac, { active: a.original.value.active, activeLabel: i.text("active"), inactiveLabel: i.text("inactive") }) },
    { header: i.text("rollout"), cell: ({ row: a }) => `${a.original.value.rolloutPercentage}%` },
    { header: i.text("revision"), cell: ({ row: a }) => i.number(a.original.value.revision) },
    { header: i.text("createdAt"), cell: ({ row: a }) => i.date(a.original.value.definition.createdAt) }
  ] : [
    { header: i.text("detectorId"), cell: ({ row: a }) => /* @__PURE__ */ x.jsx(vi, { children: a.original.value.definition.detectorId }) },
    { header: i.text("rules"), cell: ({ row: a }) => i.number(a.original.value.definition.rules.length) },
    { header: i.text("status"), cell: ({ row: a }) => /* @__PURE__ */ x.jsx(ac, { active: a.original.value.active, activeLabel: i.text("active"), inactiveLabel: i.text("inactive") }) },
    { header: i.text("rollout"), cell: ({ row: a }) => `${a.original.value.rolloutPercentage}%` },
    { header: i.text("revision"), cell: ({ row: a }) => i.number(a.original.value.revision) },
    { header: i.text("createdAt"), cell: ({ row: a }) => i.date(a.original.value.definition.createdAt) }
  ];
}
function tM({ item: n, host: i, t: a, onOpenChange: r, onReview: c, onRelease: f }) {
  const d = fM(n, a), g = n.kind === "reviews" && n.value.reviewStatus === "pending" && i.hasCapability("guard_security_finding.review"), p = n.kind === "policies" ? i.hasCapability(n.value.active ? "guard_policy_release.deactivate" : "guard_policy_release.activate") : n.kind === "detectors" && i.hasCapability(n.value.active ? "guard_detector_release.deactivate" : "guard_detector_release.activate");
  return /* @__PURE__ */ x.jsx(zc, { open: !0, onOpenChange: r, children: /* @__PURE__ */ x.jsxs(jc, { kind: "drawer", title: sM(n), description: a.text("noOriginalContent"), closeLabel: a.text("close"), children: [
    /* @__PURE__ */ x.jsx("dl", { className: "pg-detail-grid", children: d.map(([y, b]) => /* @__PURE__ */ x.jsxs("div", { children: [
      /* @__PURE__ */ x.jsx("dt", { children: y }),
      /* @__PURE__ */ x.jsx("dd", { children: b })
    ] }, y)) }),
    n.kind === "detectors" ? /* @__PURE__ */ x.jsx("div", { className: "pg-rule-list", children: n.value.definition.rules.map((y) => /* @__PURE__ */ x.jsxs("section", { children: [
      /* @__PURE__ */ x.jsxs("div", { children: [
        /* @__PURE__ */ x.jsx("strong", { children: y.name }),
        /* @__PURE__ */ x.jsx(ac, { active: y.mode === "enforce", activeLabel: nS(y.mode, a), inactiveLabel: nS(y.mode, a) })
      ] }),
      /* @__PURE__ */ x.jsx(vi, { children: y.ruleId }),
      /* @__PURE__ */ x.jsx("pre", { children: JSON.stringify(y.condition, null, 2) })
    ] }, y.ruleId)) }) : null,
    /* @__PURE__ */ x.jsxs("div", { className: "pg-drawer-actions", children: [
      g && n.kind === "reviews" ? /* @__PURE__ */ x.jsx(hn, { variant: "primary", onClick: () => c(n.value), children: a.text("review") }) : null,
      p && n.kind !== "reviews" ? /* @__PURE__ */ x.jsx(hn, { variant: n.value.active ? "danger" : "primary", onClick: () => f(n), children: n.value.active ? a.text("deactivate") : a.text("activate") }) : null
    ] })
  ] }) });
}
function nM({ finding: n, host: i, t: a, onOpenChange: r, onComplete: c }) {
  const [f, d] = h.useState("reject"), [g, p] = h.useState("confirmed_threat"), y = Hc();
  async function b(v) {
    v.preventDefault(), await y.run(() => DN(i, n, f, g), c);
  }
  return /* @__PURE__ */ x.jsx(zc, { open: !0, onOpenChange: (v) => {
    y.loading || r(v);
  }, children: /* @__PURE__ */ x.jsx(jc, { title: a.text("reviewTitle"), description: a.text("reviewDescription"), closeLabel: a.text("close"), children: /* @__PURE__ */ x.jsxs("form", { className: "pg-form", onSubmit: b, children: [
    /* @__PURE__ */ x.jsxs("div", { className: "pg-review-evidence", children: [
      /* @__PURE__ */ x.jsx(xp, { value: n.riskLevel, t: a }),
      /* @__PURE__ */ x.jsx("span", { children: Fi(n.verdict, a) }),
      /* @__PURE__ */ x.jsx(bp, { values: n.reasonCodes, t: a })
    ] }),
    /* @__PURE__ */ x.jsxs("div", { className: "pg-form-grid", children: [
      /* @__PURE__ */ x.jsx(Ze, { label: a.text("reviewOutcome"), children: /* @__PURE__ */ x.jsxs(ki, { value: f, onChange: (v) => d(v.target.value), children: [
        /* @__PURE__ */ x.jsx("option", { value: "reject", children: a.text("reject") }),
        /* @__PURE__ */ x.jsx("option", { value: "approve", children: a.text("approve") })
      ] }) }),
      /* @__PURE__ */ x.jsx(Ze, { label: a.text("reviewReason"), children: /* @__PURE__ */ x.jsxs(ki, { value: g, onChange: (v) => p(v.target.value), children: [
        /* @__PURE__ */ x.jsx("option", { value: "confirmed_threat", children: a.text("confirmedThreat") }),
        /* @__PURE__ */ x.jsx("option", { value: "false_positive", children: a.text("falsePositive") }),
        /* @__PURE__ */ x.jsx("option", { value: "business_exception", children: a.text("businessException") }),
        /* @__PURE__ */ x.jsx("option", { value: "insufficient_context", children: a.text("insufficientContext") })
      ] }) })
    ] }),
    /* @__PURE__ */ x.jsxs("p", { className: "pg-warning", children: [
      /* @__PURE__ */ x.jsx(yS, { size: 16, "aria-hidden": "true" }),
      a.text("finalReviewHint")
    ] }),
    /* @__PURE__ */ x.jsx(Uc, { mutation: y, t: a }),
    /* @__PURE__ */ x.jsx(Sp, { mutation: y, t: a, onCancel: () => r(!1), submit: a.text("confirmReview") })
  ] }) }) });
}
function lM({ open: n, host: i, t: a, onOpenChange: r, onComplete: c }) {
  const f = { policyId: "", priority: 0, dispositions: { low: "allow", medium: "require_approval", high: "block", critical: "block" } }, [d, g] = h.useState(f), p = Hc();
  h.useEffect(() => {
    n || (g(f), p.reset());
  }, [n]);
  async function y(v) {
    if (v.preventDefault(), !Ue(d.policyId) || d.organizationId && !Ue(d.organizationId) || d.roleKey && !Ue(d.roleKey)) return p.markInvalid();
    await p.run(() => MN(i, d), c);
  }
  const b = (v, S) => g((w) => ({ ...w, [v]: S }));
  return /* @__PURE__ */ x.jsx(zc, { open: n, onOpenChange: (v) => {
    p.loading || r(v);
  }, children: /* @__PURE__ */ x.jsx(jc, { title: a.text("policyDialogTitle"), description: a.text("policyDialogDescription"), closeLabel: a.text("close"), children: /* @__PURE__ */ x.jsxs("form", { className: "pg-form", onSubmit: y, children: [
    /* @__PURE__ */ x.jsxs("div", { className: "pg-form-grid", children: [
      /* @__PURE__ */ x.jsx(Ze, { label: a.text("policyId"), children: /* @__PURE__ */ x.jsx(_t, { value: d.policyId, onChange: (v) => b("policyId", v.target.value), required: !0, autoFocus: !0 }) }),
      /* @__PURE__ */ x.jsx(Ze, { label: a.text("priority"), children: /* @__PURE__ */ x.jsx(_t, { type: "number", value: d.priority, onChange: (v) => b("priority", Number(v.target.value)), required: !0 }) }),
      /* @__PURE__ */ x.jsx(Ze, { label: a.text("organizationId"), children: /* @__PURE__ */ x.jsx(_t, { value: d.organizationId ?? "", onChange: (v) => b("organizationId", v.target.value || void 0) }) }),
      /* @__PURE__ */ x.jsx(Ze, { label: a.text("roleKey"), children: /* @__PURE__ */ x.jsx(_t, { value: d.roleKey ?? "", onChange: (v) => b("roleKey", v.target.value || void 0) }) }),
      /* @__PURE__ */ x.jsx(jC, { value: d.source, t: a, onChange: (v) => b("source", v) }),
      ["low", "medium", "high", "critical"].map((v) => /* @__PURE__ */ x.jsx(Ze, { label: a.text(mM[v]), children: /* @__PURE__ */ x.jsx(rM, { value: d.dispositions[v], t: a, onChange: (S) => b("dispositions", { ...d.dispositions, [v]: S }) }) }, v))
    ] }),
    /* @__PURE__ */ x.jsx(Uc, { mutation: p, t: a }),
    /* @__PURE__ */ x.jsx(Sp, { mutation: p, t: a, onCancel: () => r(!1), submit: a.text("publish") })
  ] }) }) });
}
function iM({ open: n, host: i, t: a, onOpenChange: r, onComplete: c }) {
  const [f, d] = h.useState(() => lS()), g = Hc();
  h.useEffect(() => {
    n || (d(lS()), g.reset());
  }, [n]);
  const p = (v, S) => d((w) => ({ ...w, [v]: S }));
  function y(v, S) {
    d((w) => ({ ...w, rules: w.rules.map((_, E) => E === v ? S : _) }));
  }
  async function b(v) {
    if (v.preventDefault(), !Ue(f.detectorId) || f.rules.some((S) => !Ue(S.ruleId))) return g.markInvalid();
    await g.run(() => LN(i, f), c);
  }
  return /* @__PURE__ */ x.jsx(zc, { open: n, onOpenChange: (v) => {
    g.loading || r(v);
  }, children: /* @__PURE__ */ x.jsx(jc, { title: a.text("detectorDialogTitle"), description: a.text("detectorDialogDescription"), closeLabel: a.text("close"), children: /* @__PURE__ */ x.jsxs("form", { className: "pg-form", onSubmit: b, children: [
    /* @__PURE__ */ x.jsxs("div", { className: "pg-form-grid", children: [
      /* @__PURE__ */ x.jsx(Ze, { label: a.text("detectorId"), children: /* @__PURE__ */ x.jsx(_t, { value: f.detectorId, onChange: (v) => p("detectorId", v.target.value), required: !0, autoFocus: !0 }) }),
      /* @__PURE__ */ x.jsx(Ze, { label: a.text("priority"), children: /* @__PURE__ */ x.jsx(_t, { type: "number", value: f.priority, onChange: (v) => p("priority", Number(v.target.value)), required: !0 }) }),
      /* @__PURE__ */ x.jsx(Ze, { label: a.text("organizationId"), children: /* @__PURE__ */ x.jsx(_t, { value: f.organizationId ?? "", onChange: (v) => p("organizationId", v.target.value || void 0) }) }),
      /* @__PURE__ */ x.jsx(Ze, { label: a.text("roleKey"), children: /* @__PURE__ */ x.jsx(_t, { value: f.roleKey ?? "", onChange: (v) => p("roleKey", v.target.value || void 0) }) }),
      /* @__PURE__ */ x.jsx(jC, { value: f.source, t: a, onChange: (v) => p("source", v) }),
      /* @__PURE__ */ x.jsx(Ze, { label: a.text("aggregation"), children: /* @__PURE__ */ x.jsxs(ki, { value: f.aggregation, onChange: (v) => p("aggregation", v.target.value), children: [
        /* @__PURE__ */ x.jsx("option", { value: "max", children: a.text("maximum") }),
        /* @__PURE__ */ x.jsx("option", { value: "sum", children: a.text("sum") })
      ] }) }),
      ["medium", "high", "critical"].map((v) => /* @__PURE__ */ x.jsx(Ze, { label: a.text(vM[v]), children: /* @__PURE__ */ x.jsx(_t, { type: "number", min: 0, max: 100, value: f.thresholds[v], onChange: (S) => p("thresholds", { ...f.thresholds, [v]: Number(S.target.value) }), required: !0 }) }, v))
    ] }),
    /* @__PURE__ */ x.jsxs("div", { className: "pg-rule-editor", children: [
      /* @__PURE__ */ x.jsxs("header", { children: [
        /* @__PURE__ */ x.jsx("h3", { children: a.text("rules") }),
        /* @__PURE__ */ x.jsxs(hn, { type: "button", onClick: () => p("rules", [...f.rules, HC(f.rules.length + 1)]), children: [
          /* @__PURE__ */ x.jsx(hS, { size: 15 }),
          a.text("addRule")
        ] })
      ] }),
      f.rules.map((v, S) => /* @__PURE__ */ x.jsx(oM, { rule: v, t: a, canRemove: f.rules.length > 1, onChange: (w) => y(S, w), onRemove: () => p("rules", f.rules.filter((w, _) => _ !== S)) }, S))
    ] }),
    /* @__PURE__ */ x.jsx(Uc, { mutation: g, t: a }),
    /* @__PURE__ */ x.jsx(Sp, { mutation: g, t: a, onCancel: () => r(!1), submit: a.text("publish") })
  ] }) }) });
}
function oM({ rule: n, t: i, canRemove: a, onChange: r, onRemove: c }) {
  const [f, d] = h.useState(() => JSON.stringify(n.condition, null, 2));
  function g(p) {
    d(p);
    try {
      r({ ...n, condition: JSON.parse(p) });
    } catch {
      r({ ...n, condition: {} });
    }
  }
  return /* @__PURE__ */ x.jsxs("section", { className: "pg-rule-card", children: [
    /* @__PURE__ */ x.jsxs("div", { className: "pg-form-grid", children: [
      /* @__PURE__ */ x.jsx(Ze, { label: i.text("ruleId"), children: /* @__PURE__ */ x.jsx(_t, { value: n.ruleId, onChange: (p) => r({ ...n, ruleId: p.target.value }), required: !0 }) }),
      /* @__PURE__ */ x.jsx(Ze, { label: i.text("ruleName"), children: /* @__PURE__ */ x.jsx(_t, { value: n.name, onChange: (p) => r({ ...n, name: p.target.value }), required: !0 }) }),
      /* @__PURE__ */ x.jsx(Ze, { label: i.text("category"), children: /* @__PURE__ */ x.jsx(_t, { value: n.category, onChange: (p) => r({ ...n, category: p.target.value }), required: !0 }) }),
      /* @__PURE__ */ x.jsx(Ze, { label: i.text("mode"), children: /* @__PURE__ */ x.jsxs(ki, { value: n.mode, onChange: (p) => r({ ...n, mode: p.target.value }), children: [
        /* @__PURE__ */ x.jsx("option", { value: "enforce", children: i.text("enforce") }),
        /* @__PURE__ */ x.jsx("option", { value: "shadow", children: i.text("shadow") }),
        /* @__PURE__ */ x.jsx("option", { value: "disabled", children: i.text("disabled") })
      ] }) }),
      /* @__PURE__ */ x.jsx(Ze, { label: i.text("priority"), children: /* @__PURE__ */ x.jsx(_t, { type: "number", value: n.priority, onChange: (p) => r({ ...n, priority: Number(p.target.value) }) }) }),
      /* @__PURE__ */ x.jsx(Ze, { label: i.text("riskScore"), children: /* @__PURE__ */ x.jsx(_t, { type: "number", min: 0, max: 100, value: n.riskScore, onChange: (p) => r({ ...n, riskScore: Number(p.target.value) }) }) }),
      /* @__PURE__ */ x.jsx(Ze, { label: i.text("samplePercentage"), children: /* @__PURE__ */ x.jsx(_t, { type: "number", min: 0, max: 100, value: n.samplePercentage, onChange: (p) => r({ ...n, samplePercentage: Number(p.target.value) }) }) })
    ] }),
    /* @__PURE__ */ x.jsx(Ze, { label: i.text("condition"), children: /* @__PURE__ */ x.jsx(vN, { rows: 6, value: f, onChange: (p) => g(p.target.value), spellCheck: !1 }) }),
    a ? /* @__PURE__ */ x.jsx(hn, { type: "button", variant: "danger", onClick: c, children: i.text("removeRule") }) : null
  ] });
}
function aM({ item: n, host: i, t: a, onOpenChange: r, onComplete: c }) {
  const f = n.value.active, [d, g] = h.useState(f ? n.value.rolloutPercentage : 100), p = Hc();
  async function y() {
    if (!f && (!Number.isInteger(d) || d < 1 || d > 100)) return p.markInvalid();
    await p.run(() => n.kind === "policies" ? zN(i, n.value, !f, d) : HN(i, n.value, !f, d), c);
  }
  return /* @__PURE__ */ x.jsxs(hN, { open: !0, title: f ? a.text("deactivateTitle") : a.text("activateTitle"), description: f ? a.text("deactivateDescription") : a.text("activateDescription"), cancel: a.text("cancel"), confirm: f ? a.text("confirmDeactivate") : a.text("confirmActivate"), danger: f, busy: p.loading, onOpenChange: r, onConfirm: () => void y(), children: [
    /* @__PURE__ */ x.jsxs("div", { className: "pg-confirm-facts", children: [
      /* @__PURE__ */ x.jsx(vi, { children: n.value.definition.releaseId }),
      /* @__PURE__ */ x.jsxs("span", { children: [
        a.text("revision"),
        ": ",
        n.value.revision
      ] })
    ] }),
    f ? null : /* @__PURE__ */ x.jsx(Ze, { label: a.text("rolloutPercentage"), children: /* @__PURE__ */ x.jsx(_t, { type: "number", min: 1, max: 100, value: d, onChange: (b) => g(Number(b.target.value)) }) }),
    /* @__PURE__ */ x.jsx(Uc, { mutation: p, t: a })
  ] });
}
function Hc() {
  const [n, i] = h.useState({ loading: !1, invalid: !1 });
  return {
    ...n,
    async run(a, r) {
      i({ loading: !0, invalid: !1 });
      try {
        await a(), i({ loading: !1, invalid: !1 }), r();
      } catch (c) {
        i({ loading: !1, invalid: !1, error: UC(c) });
      }
    },
    reset() {
      i({ loading: !1, invalid: !1 });
    },
    markInvalid() {
      i({ loading: !1, invalid: !0 });
    }
  };
}
function Uc({ mutation: n, t: i }) {
  const a = n.invalid ? i.text("invalidInput") : n.error ? $C(n.error, i) : "";
  return a ? /* @__PURE__ */ x.jsx("p", { className: "pg-error", role: "alert", children: a }) : null;
}
function Sp({ mutation: n, t: i, onCancel: a, submit: r }) {
  return /* @__PURE__ */ x.jsxs("div", { className: "pg-dialog-actions", children: [
    /* @__PURE__ */ x.jsx(hn, { type: "button", onClick: a, disabled: n.loading, children: i.text("cancel") }),
    /* @__PURE__ */ x.jsx(hn, { type: "submit", variant: "primary", disabled: n.loading, children: r })
  ] });
}
function jC({ value: n, t: i, onChange: a }) {
  return /* @__PURE__ */ x.jsx(Ze, { label: i.text("messageSource"), children: /* @__PURE__ */ x.jsxs(ki, { value: n ?? "", onChange: (r) => a(r.target.value || void 0), children: [
    /* @__PURE__ */ x.jsx("option", { value: "", children: i.text("anySource") }),
    wM.map((r) => /* @__PURE__ */ x.jsx("option", { value: r, children: $c(r, i) }, r))
  ] }) });
}
function rM({ value: n, t: i, onChange: a }) {
  return /* @__PURE__ */ x.jsxs(ki, { value: n, onChange: (r) => a(r.target.value), children: [
    /* @__PURE__ */ x.jsx("option", { value: "allow", children: i.text("allow") }),
    /* @__PURE__ */ x.jsx("option", { value: "sanitize", children: i.text("sanitize") }),
    /* @__PURE__ */ x.jsx("option", { value: "require_approval", children: i.text("requireApproval") }),
    /* @__PURE__ */ x.jsx("option", { value: "block", children: i.text("block") }),
    /* @__PURE__ */ x.jsx("option", { value: "quarantine", children: i.text("quarantine") })
  ] });
}
function uM({ icon: n, title: i, message: a }) {
  return /* @__PURE__ */ x.jsxs("div", { className: "pg-state pg-empty", children: [
    n,
    /* @__PURE__ */ x.jsx("h2", { children: i }),
    /* @__PURE__ */ x.jsx("p", { children: a })
  ] });
}
function cM({ error: n, t: i, retry: a }) {
  return /* @__PURE__ */ x.jsxs("div", { className: "pg-state pg-empty", children: [
    /* @__PURE__ */ x.jsx(yS, {}),
    /* @__PURE__ */ x.jsx("h2", { children: $C(n, i) }),
    /* @__PURE__ */ x.jsx(hn, { onClick: a, children: i.text("retry") })
  ] });
}
function xp({ value: n, t: i }) {
  return /* @__PURE__ */ x.jsxs("span", { className: `pg-risk pg-risk-${n}`, children: [
    /* @__PURE__ */ x.jsx("span", { "aria-hidden": "true" }),
    i.text(hM[n])
  ] });
}
function ac({ active: n, activeLabel: i, inactiveLabel: a }) {
  return /* @__PURE__ */ x.jsxs("span", { className: `pg-status ${n ? "pg-status-active" : ""}`, children: [
    /* @__PURE__ */ x.jsx("span", { "aria-hidden": "true" }),
    n ? i : a
  ] });
}
function bp({ values: n, t: i }) {
  return n.length ? /* @__PURE__ */ x.jsx("span", { className: "pg-chips", children: n.slice(0, 3).map((a) => /* @__PURE__ */ x.jsx(vi, { children: a }, a)) }) : /* @__PURE__ */ x.jsx("span", { children: i.text("none") });
}
function sM(n) {
  return n.kind === "reviews" ? n.value.findingId : n.value.definition.releaseId;
}
function fM(n, i) {
  if (n.kind === "reviews") return [[i.text("risk"), /* @__PURE__ */ x.jsx(xp, { value: n.value.riskLevel, t: i })], [i.text("verdict"), Fi(n.value.verdict, i)], [i.text("source"), $c(n.value.source, i)], [i.text("reasonCodes"), /* @__PURE__ */ x.jsx(bp, { values: n.value.reasonCodes, t: i })], [i.text("policyRelease"), /* @__PURE__ */ x.jsx(vi, { children: n.value.policyRevision })], [i.text("detectorRelease"), /* @__PURE__ */ x.jsx(vi, { children: n.value.detectorRelease })], [i.text("createdAt"), i.date(n.value.createdAt)], ...n.value.reviewedAt ? [[i.text("reviewOutcome"), gM(n.value.reviewOutcome, i)], [i.text("reviewReason"), pM(n.value.reviewReason, i)], [i.text("reviewedAt"), i.date(n.value.reviewedAt)]] : []];
  if (n.kind === "policies") {
    const r = n.value.definition;
    return [...tS(n.value, i), [i.text("lowDisposition"), Fi(r.dispositions.low, i)], [i.text("mediumDisposition"), Fi(r.dispositions.medium, i)], [i.text("highDisposition"), Fi(r.dispositions.high, i)], [i.text("criticalDisposition"), Fi(r.dispositions.critical, i)]];
  }
  const a = n.value.definition;
  return [...tS(n.value, i), [i.text("aggregation"), a.aggregation === "max" ? i.text("maximum") : i.text("sum")], [i.text("mediumThreshold"), i.number(a.thresholds.medium)], [i.text("highThreshold"), i.number(a.thresholds.high)], [i.text("criticalThreshold"), i.number(a.thresholds.critical)], [i.text("rules"), i.number(a.rules.length)]];
}
function tS(n, i) {
  const a = n.definition;
  return [[i.text("releaseId"), /* @__PURE__ */ x.jsx(vi, { children: a.releaseId })], [i.text("revision"), i.number(n.revision)], [i.text("status"), n.active ? i.text("active") : i.text("inactive")], [i.text("rollout"), `${n.rolloutPercentage}%`], [i.text("scope"), LC(a, i)], [i.text("priority"), i.number(a.priority)], [i.text("createdAt"), i.date(a.createdAt)]];
}
function LC(n, i) {
  return [n.organizationId, n.roleKey, n.source ? $c(n.source, i) : void 0].filter(Boolean).join(" · ") || i.text("all");
}
function dM(n) {
  if (n.kind === "reviews") return [n.value.findingId, n.value.decisionId, n.value.riskLevel, n.value.verdict, n.value.source, ...n.value.reasonCodes, n.value.policyRevision, n.value.detectorRelease].join(" ").toLowerCase();
  if (n.kind === "policies") {
    const a = n.value.definition;
    return [a.releaseId, a.policyId, a.organizationId, a.roleKey, a.source].filter(Boolean).join(" ").toLowerCase();
  }
  const i = n.value.definition;
  return [i.releaseId, i.detectorId, i.organizationId, i.roleKey, i.source].filter(Boolean).join(" ").toLowerCase();
}
function Fi(n, i) {
  return i.text(yM[n]);
}
function $c(n, i) {
  return i.text(SM[n]);
}
function nS(n, i) {
  return i.text(xM[n]);
}
function gM(n, i) {
  return n ? i.text(bM[n]) : i.text("none");
}
function pM(n, i) {
  return n ? i.text(CM[n]) : i.text("none");
}
function HC(n) {
  return { ruleId: `rule-${n}`, name: "", category: "prompt_injection", mode: "shadow", priority: n, riskScore: 50, samplePercentage: 100, condition: { field: "content", operator: "contains", value: "" } };
}
function lS() {
  return { detectorId: "", priority: 0, aggregation: "max", thresholds: { medium: 30, high: 60, critical: 85 }, rules: [HC(1)] };
}
const mM = { low: "lowDisposition", medium: "mediumDisposition", high: "highDisposition", critical: "criticalDisposition" }, vM = { medium: "mediumThreshold", high: "highThreshold", critical: "criticalThreshold" }, hM = { low: "riskLow", medium: "riskMedium", high: "riskHigh", critical: "riskCritical" }, yM = { allow: "allow", block: "block", require_approval: "requireApproval", sanitize: "sanitize", quarantine: "quarantine" }, SM = { desktop: "sourceDesktop", web: "sourceWeb", mobile: "sourceMobile", agent: "sourceAgent", automation: "sourceAutomation", integration: "sourceIntegration", api: "sourceApi" }, xM = { enforce: "enforce", shadow: "shadow", disabled: "disabled" }, bM = { approve: "approve", reject: "reject" }, CM = { false_positive: "falsePositive", business_exception: "businessException", confirmed_threat: "confirmedThreat", insufficient_context: "insufficientContext" }, wM = ["desktop", "web", "mobile", "agent", "automation", "integration", "api"];
function UC(n) {
  return n instanceof Ji ? n : new Ji(503, "request_failed");
}
function $C(n, i) {
  return n.status === 403 ? i.text("forbidden") : n.status === 409 || n.status === 412 ? i.text("conflict") : n.status === 429 ? i.text("rateLimited") : n.code === "invalid_response" ? i.text("responseInvalid") : i.text("mutationFailed");
}
const EM = '/*! tailwindcss v4.3.5 | MIT License | https://tailwindcss.com */@layer properties{@supports ((-webkit-hyphens:none) and (not (margin-trim:block))) or ((-moz-orient:inline) and (not (color:rgb(from red r g b)))){*,:before,:after,::backdrop{--tw-shadow:0 0 #0000;--tw-shadow-color:initial;--tw-shadow-alpha:100%;--tw-inset-shadow:0 0 #0000;--tw-inset-shadow-color:initial;--tw-inset-shadow-alpha:100%;--tw-ring-color:initial;--tw-ring-shadow:0 0 #0000;--tw-inset-ring-color:initial;--tw-inset-ring-shadow:0 0 #0000;--tw-ring-inset:initial;--tw-ring-offset-width:0px;--tw-ring-offset-color:#fff;--tw-ring-offset-shadow:0 0 #0000}}}@layer theme{:root,:host{--font-sans:-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", "Noto Sans", Arial, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji";--font-mono:ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace;--default-font-family:var(--font-sans);--default-mono-font-family:var(--font-mono)}}@layer base{*,:after,:before,::backdrop{box-sizing:border-box;border:0 solid;margin:0;padding:0}::file-selector-button{box-sizing:border-box;border:0 solid;margin:0;padding:0}html,:host{-webkit-text-size-adjust:100%;-moz-tab-size:4;-o-tab-size:4;tab-size:4;line-height:1.5;font-family:var(--default-font-family,-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", "Noto Sans", Arial, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji");font-feature-settings:var(--default-font-feature-settings,normal);font-variation-settings:var(--default-font-variation-settings,normal);-webkit-tap-highlight-color:transparent}hr{height:0;color:inherit;border-top-width:1px}abbr:where([title]){-webkit-text-decoration:underline dotted;text-decoration:underline dotted}h1,h2,h3,h4,h5,h6{font-size:inherit;font-weight:inherit}a{color:inherit;-webkit-text-decoration:inherit;text-decoration:inherit}b,strong{font-weight:bolder}code,kbd,samp,pre{font-family:var(--default-mono-font-family,ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace);font-feature-settings:var(--default-mono-font-feature-settings,normal);font-variation-settings:var(--default-mono-font-variation-settings,normal);font-size:1em}small{font-size:80%}sub,sup{vertical-align:baseline;font-size:75%;line-height:0;position:relative}sub{bottom:-.25em}sup{top:-.5em}table{text-indent:0;border-color:inherit;border-collapse:collapse}:-moz-focusring:where(:not(iframe)){outline:auto}progress{vertical-align:baseline}summary{display:list-item}ol,ul,menu{list-style:none}img,svg,video,canvas,audio,iframe,embed,object{vertical-align:middle;display:block}img,video{max-width:100%;height:auto}button,input,select,optgroup,textarea{font:inherit;font-feature-settings:inherit;font-variation-settings:inherit;letter-spacing:inherit;color:inherit;opacity:1;background-color:#0000;border-radius:0}::file-selector-button{font:inherit;font-feature-settings:inherit;font-variation-settings:inherit;letter-spacing:inherit;color:inherit;opacity:1;background-color:#0000;border-radius:0}:where(select:is([multiple],[size])) optgroup{font-weight:bolder}:where(select:is([multiple],[size])) optgroup option{padding-inline-start:20px}::file-selector-button{margin-inline-end:4px}::-moz-placeholder{opacity:1}::placeholder{opacity:1}@supports (not (-webkit-appearance:-apple-pay-button)) or (contain-intrinsic-size:1px){::-moz-placeholder{color:currentColor}::placeholder{color:currentColor}@supports (color:color-mix(in lab,red,red)){::-moz-placeholder{color:color-mix(in oklab,currentcolor 50%,transparent)}::placeholder{color:color-mix(in oklab,currentcolor 50%,transparent)}}}textarea{resize:vertical}::-webkit-search-decoration{-webkit-appearance:none}::-webkit-date-and-time-value{min-height:1lh;text-align:inherit}::-webkit-datetime-edit{display:inline-flex}::-webkit-datetime-edit-fields-wrapper{padding:0}::-webkit-datetime-edit{padding-block:0}::-webkit-datetime-edit-year-field{padding-block:0}::-webkit-datetime-edit-month-field{padding-block:0}::-webkit-datetime-edit-day-field{padding-block:0}::-webkit-datetime-edit-hour-field{padding-block:0}::-webkit-datetime-edit-minute-field{padding-block:0}::-webkit-datetime-edit-second-field{padding-block:0}::-webkit-datetime-edit-millisecond-field{padding-block:0}::-webkit-datetime-edit-meridiem-field{padding-block:0}::-webkit-calendar-picker-indicator{line-height:1}:-moz-ui-invalid{box-shadow:none}button,input:where([type=button],[type=reset],[type=submit]){-webkit-appearance:button;-moz-appearance:button;appearance:button}::file-selector-button{-webkit-appearance:button;-moz-appearance:button;appearance:button}::-webkit-inner-spin-button{height:auto}::-webkit-outer-spin-button{height:auto}[hidden]:where(:not([hidden=until-found])){display:none!important}}@layer components;@layer utilities{.visible{visibility:visible}.container{width:100%}@media(min-width:40rem){.container{max-width:40rem}}@media(min-width:48rem){.container{max-width:48rem}}@media(min-width:64rem){.container{max-width:64rem}}@media(min-width:80rem){.container{max-width:80rem}}@media(min-width:96rem){.container{max-width:96rem}}.block{display:block}.table{display:table}.shadow{--tw-shadow:0 1px 3px 0 var(--tw-shadow-color,#0000001a), 0 1px 2px -1px var(--tw-shadow-color,#0000001a);box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}}:where(.pg-root,.pg-dialog,.pg-alert,.pg-select-content){--pg-bg:#fff;--pg-soft:#f8f9fb;--pg-muted:#60656f;--pg-text:#17191c;--pg-border:#e2e5e9;--pg-focus:#7ea2ff;--pg-brand:#2457d6;--pg-brand-hover:#1e49b5;--pg-danger:#b6362e;--pg-warning:#a15c08;--pg-success:#137a50;color:var(--pg-text);font-feature-settings:"kern" 1,"tnum" 1;font-family:Avenir Next,Inter,SF Pro Text,PingFang SC,Hiragino Sans,Yu Gothic UI,Microsoft YaHei,system-ui,sans-serif}.pg-root{min-width:0;max-width:1440px;margin:0 auto;padding:28px 32px}.pg-root *,.pg-dialog *,.pg-alert *,.pg-select-content,.pg-select-content *{box-sizing:border-box}.pg-page-header{justify-content:space-between;align-items:flex-start;gap:24px;margin-bottom:20px;display:flex}.pg-page-header h1{letter-spacing:-.025em;margin:2px 0 5px;font-size:24px;font-weight:600;line-height:1.25}.pg-page-header p{max-width:760px;color:var(--pg-muted);margin:0;line-height:1.55}.pg-eyebrow{letter-spacing:.16em;text-transform:uppercase;font-size:12px;font-weight:700;color:var(--pg-brand)!important}.pg-boundary{color:#2457d6;background:#eaf0ff;border:1px solid #2457d62e;border-radius:12px;align-items:flex-start;gap:11px;margin-bottom:16px;padding:12px 16px;display:flex}.pg-boundary div{gap:2px;display:grid}.pg-boundary span{color:var(--pg-muted);font-size:13px}.pg-notice{color:var(--pg-success);align-items:center;gap:8px;margin-bottom:12px;font-size:13px;font-weight:600;display:flex}.pg-workspace{background:var(--pg-bg);border:1px solid #17191c1f;border-radius:16px;overflow:hidden;box-shadow:0 10px 30px #17191c0e}.pg-toolbar{border-bottom:1px solid var(--pg-border);background:var(--pg-soft);align-items:center;gap:10px;min-height:58px;padding:10px 14px;display:flex}.pg-search{flex:360px;align-items:center;min-width:250px;max-width:460px;display:flex;position:relative}.pg-search>svg{color:var(--pg-muted);pointer-events:none;position:absolute;left:12px}.pg-search .pg-input{width:100%;padding-left:36px}.pg-result-count{color:var(--pg-muted);white-space:nowrap;margin-left:auto;font-size:12px}.pg-button{border:1px solid var(--pg-border);min-height:40px;color:var(--pg-text);font:inherit;cursor:pointer;background:#fff;border-radius:10px;justify-content:center;align-items:center;gap:7px;padding:8px 16px;font-size:13px;font-weight:600;transition:background-color .15s,border-color .15s,color .15s,box-shadow .15s;display:inline-flex;box-shadow:0 1px 2px #17191c0d}.pg-button:hover:not(:disabled){color:var(--pg-brand);background:#fff;border-color:#2457d659}.pg-button:disabled{opacity:.45;cursor:not-allowed}.pg-button-primary{border-color:var(--pg-brand);background:var(--pg-brand);color:#fff;box-shadow:0 1px 1px #1c3d9126,0 6px 18px #2457d624}.pg-button-primary:hover:not(:disabled){border-color:var(--pg-brand-hover);background:var(--pg-brand-hover);color:#fff}.pg-button-danger{color:var(--pg-danger);box-shadow:none;background:#b6362e14;border-color:#b6362e3d}.pg-button-ghost{box-shadow:none;background:0 0;border-color:#0000;padding:6px}.pg-button:focus-visible,.pg-input:focus-visible,.pg-table tr:focus-visible{outline:2px solid var(--pg-focus);outline-offset:2px}.pg-input{width:100%;min-height:42px;color:var(--pg-text);font:inherit;background:#fff;border:1px solid #cbd0d7;border-radius:10px;padding:8px 14px;font-size:13px;transition:border-color .15s,box-shadow .15s;box-shadow:0 1px 2px #17191c0a}.pg-select{text-align:left;cursor:pointer;justify-content:space-between;align-items:center;gap:8px;min-width:130px;display:inline-flex}.pg-select[data-disabled],.pg-select:disabled{background:var(--pg-soft);color:var(--pg-muted);cursor:not-allowed;opacity:.72}.pg-toolbar .pg-select{flex:none;width:auto;min-width:140px}.pg-select-icon{color:var(--pg-muted);flex:none;align-items:center;display:inline-flex}.pg-select-content{z-index:950;min-width:var(--radix-select-trigger-width);max-height:min(320px,var(--radix-select-content-available-height,320px));background:var(--pg-bg);border:1px solid #17191c1f;border-radius:12px;overflow:hidden;box-shadow:0 14px 36px #17191c29}.pg-select-viewport{padding:4px}.pg-select-item{min-height:34px;color:var(--pg-text);-webkit-user-select:none;-moz-user-select:none;user-select:none;cursor:pointer;border-radius:8px;outline:none;align-items:center;padding:6px 10px 6px 28px;font-size:13px;display:flex;position:relative}.pg-select-item[data-highlighted]{color:var(--pg-brand);background:#eaf0ff}.pg-select-item[data-disabled]{color:var(--pg-muted);opacity:.55;pointer-events:none}.pg-select-indicator{color:var(--pg-brand);justify-content:center;align-items:center;display:inline-flex;position:absolute;left:8px}.pg-textarea{resize:vertical;min-height:112px;font-family:ui-monospace,SFMono-Regular,Menlo,monospace;line-height:1.45}.pg-table-wrap{max-height:min(66vh,720px);overflow:auto}.pg-table{border-collapse:collapse;table-layout:auto;width:100%;font-size:13px}.pg-table th{z-index:1;color:var(--pg-muted);text-align:left;letter-spacing:.04em;text-transform:uppercase;background:#fff;font-size:11px;position:sticky;top:0}.pg-table th,.pg-table td{vertical-align:middle;border-bottom:1px solid #eceef1;padding:10px 12px}.pg-table tbody tr{cursor:pointer}.pg-table tbody tr:hover{background:#f8f9fb}.pg-table tbody tr:last-child td{border-bottom:0}.pg-state{min-height:220px;color:var(--pg-muted);place-items:center;padding:36px;display:grid}.pg-empty{text-align:center;align-content:center;gap:10px}.pg-empty h2,.pg-empty p{margin:0}.pg-code{text-overflow:ellipsis;white-space:nowrap;color:#344054;background:#f0f2f5;border-radius:5px;max-width:280px;padding:2px 6px;font:12px/1.45 ui-monospace,SFMono-Regular,Menlo,monospace;display:inline-block;overflow:hidden}.pg-chips{flex-wrap:wrap;gap:4px;max-width:360px;display:flex}.pg-risk,.pg-status{color:var(--pg-muted);white-space:nowrap;background:#f8f9fb;border:1px solid #17191c1a;border-radius:9999px;align-items:center;gap:6px;padding:2px 10px;font-size:12px;font-weight:600;display:inline-flex}.pg-risk>span,.pg-status>span{opacity:.75;background:currentColor;border-radius:9999px;width:6px;height:6px}.pg-risk-medium{color:var(--pg-warning);background:#f59e0b1a;border-color:#a15c0838}.pg-risk-high,.pg-risk-critical{color:var(--pg-danger);background:#b6362e14;border-color:#b6362e38}.pg-risk-low,.pg-status-active{color:var(--pg-success);background:#137a5014;border-color:#137a5033}.pg-overlay{z-index:70;-webkit-backdrop-filter:blur(3px);backdrop-filter:blur(3px);background:#17191c73;animation:.15s ease-out pg-fade;position:fixed;top:0;right:0;bottom:0;left:0}.pg-dialog,.pg-alert{z-index:71;color:var(--pg-text);background:#fff;border:1px solid #17191c1f;position:fixed;box-shadow:0 28px 90px #17191c3d}.pg-dialog-modal{border-radius:18px;width:min(760px,100vw - 32px);max-height:min(86vh,900px);top:50%;left:50%;overflow:hidden;transform:translate(-50%,-50%)}.pg-dialog-drawer{border-left:1px solid var(--pg-border);width:min(560px,100vw);height:100vh;top:0;right:0}.pg-dialog>header{border-bottom:1px solid var(--pg-border);background:#f8f9fb99;justify-content:space-between;align-items:flex-start;gap:16px;min-height:72px;padding:20px 24px 16px;display:flex}.pg-dialog>header h2,.pg-alert h2{letter-spacing:-.03em;margin:0;font-size:20px;font-weight:600}.pg-dialog>header p,.pg-alert p{color:var(--pg-muted);margin:5px 0 0;font-size:13px;line-height:1.5}.pg-dialog-body{max-height:calc(86vh - 72px);padding:20px 24px;overflow:auto}.pg-dialog-drawer .pg-dialog-body{max-height:calc(100vh - 72px)}.pg-alert{border-radius:18px;width:min(480px,100vw - 32px);padding:24px;top:50%;left:50%;transform:translate(-50%,-50%)}.pg-form{gap:16px;display:grid}.pg-form-grid{grid-template-columns:repeat(2,minmax(0,1fr));gap:13px;display:grid}.pg-field{color:#344054;align-content:start;gap:6px;font-size:12px;font-weight:650;display:grid}.pg-field small{color:var(--pg-muted);font-weight:400}.pg-dialog-actions,.pg-drawer-actions{justify-content:flex-end;gap:9px;padding-top:4px;display:flex}.pg-drawer-actions{border-top:1px solid var(--pg-border);margin-top:18px;padding-top:14px}.pg-error,.pg-warning{border-radius:8px;align-items:flex-start;gap:8px;margin:0;padding:10px 12px;font-size:13px;line-height:1.45;display:flex}.pg-error{color:var(--pg-danger);background:#fff5f4;border:1px solid #f5c5c0}.pg-warning{color:#854a0e;background:#fffaeb;border:1px solid #f8d8a6}.pg-review-evidence{border:1px solid var(--pg-border);background:var(--pg-soft);border-radius:9px;flex-wrap:wrap;align-items:center;gap:10px;padding:12px;display:flex}.pg-detail-grid{border:1px solid var(--pg-border);border-radius:10px;grid-template-columns:repeat(2,minmax(0,1fr));gap:0;margin:0;display:grid;overflow:hidden}.pg-detail-grid>div{border-bottom:1px solid var(--pg-border);min-width:0;padding:11px 12px}.pg-detail-grid>div:nth-child(odd){border-right:1px solid var(--pg-border)}.pg-detail-grid dt{color:var(--pg-muted);text-transform:uppercase;letter-spacing:.04em;font-size:11px}.pg-detail-grid dd{overflow-wrap:anywhere;margin:5px 0 0;font-size:13px}.pg-rule-editor{gap:10px;display:grid}.pg-rule-editor>header{justify-content:space-between;align-items:center;display:flex}.pg-rule-editor h3{margin:0;font-size:15px}.pg-rule-card,.pg-rule-list section{border:1px solid var(--pg-border);background:#fafbfc;border-radius:10px;gap:12px;padding:14px;display:grid}.pg-rule-list{gap:10px;margin-top:14px;display:grid}.pg-rule-list section>div{justify-content:space-between;align-items:center;gap:12px;display:flex}.pg-rule-list pre{background:#fff;border-radius:7px;max-height:220px;margin:0;padding:10px;font-size:11px;overflow:auto}.pg-confirm-facts{border:1px solid var(--pg-border);border-radius:8px;justify-content:space-between;align-items:center;gap:12px;margin:14px 0;padding:10px;display:flex}@keyframes pg-fade{0%{opacity:0}to{opacity:1}}@media(max-width:760px){.pg-page-header{flex-direction:column;align-items:stretch}.pg-page-header .pg-button{align-self:flex-start}.pg-toolbar{flex-wrap:wrap;align-items:stretch}.pg-toolbar .pg-select{width:100%}.pg-search{flex-basis:100%;min-width:0;max-width:none}.pg-result-count{flex:100%;order:3;margin:0}.pg-table thead{display:none}.pg-table,.pg-table tbody,.pg-table tr,.pg-table td{width:100%;display:block}.pg-table tr{border-bottom:1px solid var(--pg-border);padding:10px 12px}.pg-table td{border:0;width:auto;max-width:100%;padding:4px 10px 4px 0;display:inline-block}.pg-table-wrap{max-height:none}.pg-dialog-modal{border-radius:14px 14px 0 0;width:100%;max-height:calc(100vh - 12px);top:12px;right:0;bottom:0;left:0;transform:none}.pg-dialog-body{max-height:calc(100vh - 84px)}.pg-form-grid,.pg-detail-grid{grid-template-columns:1fr}.pg-detail-grid>div:nth-child(odd){border-right:0}}@media(prefers-reduced-motion:reduce){.pg-overlay{animation:none}}@property --tw-shadow{syntax:"*";inherits:false;initial-value:0 0 #0000}@property --tw-shadow-color{syntax:"*";inherits:false}@property --tw-shadow-alpha{syntax:"<percentage>";inherits:false;initial-value:100%}@property --tw-inset-shadow{syntax:"*";inherits:false;initial-value:0 0 #0000}@property --tw-inset-shadow-color{syntax:"*";inherits:false}@property --tw-inset-shadow-alpha{syntax:"<percentage>";inherits:false;initial-value:100%}@property --tw-ring-color{syntax:"*";inherits:false}@property --tw-ring-shadow{syntax:"*";inherits:false;initial-value:0 0 #0000}@property --tw-inset-ring-color{syntax:"*";inherits:false}@property --tw-inset-ring-shadow{syntax:"*";inherits:false;initial-value:0 0 #0000}@property --tw-ring-inset{syntax:"*";inherits:false}@property --tw-ring-offset-width{syntax:"<length>";inherits:false;initial-value:0}@property --tw-ring-offset-color{syntax:"*";inherits:false;initial-value:#fff}@property --tw-ring-offset-shadow{syntax:"*";inherits:false;initial-value:0 0 #0000}', _g = "praxis-llm-guard-module-v0.4.0";
let Zd = 0;
function Cp(n, i, a) {
  if (!(i instanceof HTMLElement)) throw new TypeError("Praxis Guard mount container is invalid");
  xN(a), OM(), Zd += 1;
  const r = qE.createRoot(i);
  r.render(/* @__PURE__ */ x.jsx(WN, { area: n, host: a }));
  let c = !0;
  return {
    unmount() {
      var f;
      c && (c = !1, r.unmount(), Zd -= 1, Zd === 0 && ((f = document.querySelector(`style[data-praxis-module="${_g}"]`)) == null || f.remove()));
    }
  };
}
function _M(n, i) {
  return Cp("reviews", n, i);
}
function RM(n, i) {
  return Cp("policies", n, i);
}
function TM(n, i) {
  return Cp("detectors", n, i);
}
function OM() {
  if (document.querySelector(`style[data-praxis-module="${_g}"]`)) return;
  const n = document.createElement("style");
  n.dataset.praxisModule = _g, n.textContent = EM, document.head.append(n);
}
var iS;
(iS = window.__PRAXIS_CONSOLE_SOURCE_MODULE_REGISTRY_V1__) == null || iS.register({
  moduleKey: "praxis-llm-guard",
  ownerService: "praxis-llm-guard",
  version: "0.4.0",
  exports: { mountPraxisGuardReviewsModule: _M, mountPraxisGuardPoliciesModule: RM, mountPraxisGuardDetectorsModule: TM }
});
export {
  TM as mountPraxisGuardDetectorsModule,
  RM as mountPraxisGuardPoliciesModule,
  _M as mountPraxisGuardReviewsModule
};
